import re, sys
src = sys.argv[1] if len(sys.argv) > 1 else 'app/revista-plano-vacinal/revista.module.css'
css = open(src).read()
marker = '/* ===== TEMA MENSAL (gerado) ===== */'
if marker in css:
    css = css[:css.index(marker)].rstrip() + '\n'

MAP = [
    (r'#0d2b3a', '#2b1626'), (r'#0b2230', '#231120'), (r'#0a3a45', '#3a1b31'),
    (r'#12303f', '#31192c'), (r'#0a1c26', '#1e0f1b'),
    (r'rgba\(\s*9,\s*28,\s*38', 'rgba(34, 16, 30'),
    (r'rgba\(\s*13,\s*43,\s*58', 'rgba(43, 22, 38'),
    (r'rgba\(\s*6,\s*46,\s*56', 'rgba(52, 24, 44'),
]

import colorsys
def _plum(r, g, b):
    h, l, sat = colorsys.rgb_to_hls(r / 255, g / 255, b / 255)
    if 0.45 < h < 0.66 and l < 0.36 and sat > 0.25:
        nr, ng, nb = colorsys.hls_to_rgb(318 / 360, l * 1.05, min(0.42, sat * 0.75))
        return round(nr * 255), round(ng * 255), round(nb * 255)
    return None

def troca(v):
    def hx(m):
        k = m.group(0)
        r, g, b = [int(k[i:i + 2], 16) for i in (1, 3, 5)]
        n = _plum(r, g, b)
        return '#%02x%02x%02x' % n if n else k
    def rg(m):
        r, g, b = int(m.group(2)), int(m.group(3)), int(m.group(4))
        n = _plum(r, g, b)
        return f'{m.group(1)}({n[0]}, {n[1]}, {n[2]}' if n else m.group(0)
    v = re.sub(r'#[0-9a-fA-F]{6}\b', hx, v)
    v = re.sub(r'(rgba?)\(\s*(\d+),\s*(\d+),\s*(\d+)', rg, v)
    return v

def strip_comments(s):
    return re.sub(r'/\*.*?\*/', '', s, flags=re.S)

body = strip_comments(css)

def parse(s, i=0):
    """returns list of (kind, header, content) until closing brace"""
    out = []
    buf = ''
    while i < len(s):
        c = s[i]
        if c == '{':
            header = buf.strip(); buf = ''
            if header.startswith('@media') or header.startswith('@supports') or header.startswith('@container'):
                kids, i = parse(s, i + 1)
                out.append(('at', header, kids))
            else:
                depth = 1; j = i + 1
                while depth:
                    if s[j] == '{': depth += 1
                    elif s[j] == '}': depth -= 1
                    j += 1
                out.append(('rule', header, s[i + 1:j - 1]))
                i = j
                continue
        elif c == '}':
            return out, i + 1
        else:
            buf += c
        i += 1
    return out, i

tree, _ = parse(body)

def prefixa(sel):
    partes = []
    for p in sel.split(','):
        p = p.strip()
        if not p or p.startswith((':root', 'html', 'body', ':where', '@', 'from', 'to')) or re.match(r'^\d+%$', p):
            return None
        if p.startswith('.pagina'):
            partes.append('.pagina.temaMensal' + p[len('.pagina'):])
        else:
            partes.append('.temaMensal ' + p)
    return ', '.join(partes)

def gera(nodes, ind=''):
    out = []
    for k, h, c in nodes:
        if k == 'at':
            inner = gera(c, ind + '  ')
            if inner:
                out.append(f'{ind}{h} {{\n' + '\n'.join(inner) + f'\n{ind}}}')
        else:
            if h.startswith('@'):
                continue
            decls = []
            for d in c.split(';'):
                if ':' not in d:
                    continue
                prop, val = d.split(':', 1)
                prop = prop.strip()
                if prop.startswith('background') or prop in ('border-color', 'box-shadow', 'outline'):
                    nv = troca(val)
                    if nv != val:
                        decls.append(f'{prop}: {nv.strip().replace("!important", "").strip()} !important')
            if decls:
                sel = prefixa(h)
                if sel:
                    out.append(f'{ind}{sel} {{ ' + '; '.join(decls) + '; }')
    return out

linhas = gera(tree)
css += '\n' + marker + '\n/* 11/12, pedido do master: "quero tão bonito quanto o de plano, porém ainda está muito igual". O Pacote Mensal\n   troca o azul-noite da revista dos planos por um vinho/ameixa com o mesmo dourado. Gerado por scripts/tema.py (rode de novo se mudar as cores da revista dos planos). */\n' + '\n'.join(linhas) + '\n'
open(src, 'w').write(css)
print(len(linhas))
