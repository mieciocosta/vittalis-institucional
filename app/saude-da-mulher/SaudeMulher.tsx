import Image from "next/image";
import Link from "next/link";
import { BRAND } from "@/lib/brand";
import { Perguntas } from "../campanhas/_componentes/Perguntas";
import { LinkWhatsOrigem } from "../_landing-vacinas/LinkWhatsOrigem";
import { VideoVacina } from "../vacinas/VideoVacina";
import { Flutuantes } from "../vacinas/Flutuantes";
import { BotaoCarrinho, Catalogo, LojaProvider, PrecoAdicionar } from "../vacinas/Loja";
import { CelularVideos } from "./CelularVideos";
import { ConviteWhats, TitulosParaWhats } from "../_landing-vacinas/WhatsExtras";
import s from "../vacinas/vacinas.module.css";
import m from "./mulher.module.css";

// ═══════════════════════════════════════════════════════════════
// SAÚDE DA MULHER (15/12, pedido do master: "landing page saúde da mulher, onde tenha as vacinas,
// os combos, onde posso colocar no carrinho também e ser levado ao WhatsApp"; a 2ª que mais sai).
// Mesma loja e carrinho da /vacinas (preços em lib/content/lojaVacinas.ts); o carrinho vai pro
// WhatsApp dizendo que veio da página Saúde da Mulher. Sem nome comercial de vacina, nem em
// foto (vac_hpv e vac_zoster mostram a caixa da marca: não usar aqui).
// ═══════════════════════════════════════════════════════════════

const SLUG = "saude-da-mulher";
const NOME = "Saúde da Mulher";
const ORIGEM = { slug: SLUG, nome: "página Saúde da Mulher" };
const MENSAGEM = "Olá! Vi a página Saúde da Mulher no site e quero mais informações sobre as vacinas.";

type Vac = { nome: string; para: string; loja?: string };
type Fase = { inteira?: boolean; id: string; rotulo: string; icone: string; titulo: string; faixa: string; texto: string; imagem: string; alt: string; frase: string; grupos: { titulo: string; vacinas: Vac[] }[]; mensagem: string; botao: string };

const FASES: Fase[] = [
  {
    id: "adulta",
    rotulo: "Mulher adulta",
    icone: "🌸",
    titulo: "Proteção em dia, do trabalho à família",
    faixa: "De 20 a 49 anos",
    texto: "A maioria das mulheres adultas tem alguma vacina atrasada desde a adolescência. O HPV previne cânceres, a dTpa e as hepatites precisam de reforço e a gripe protege você e quem mora com você, todo ano.",
    imagem: "/images/otim/mulher_adulta.webp",
    inteira: true,
    alt: "Três mulheres adultas sorrindo juntas num sofá",
    frase: "Cuidar de você também é cuidar de quem você ama.",
    grupos: [{
      titulo: "Vacinas indicadas",
      vacinas: [
        { nome: "HPV", para: "Até os 45 anos, com avaliação", loja: "hpv" },
        { nome: "dTpa", para: "Reforço a cada 10 anos", loja: "dtpa" },
        { nome: "Hepatites A e B", para: "Para quem não tem o esquema", loja: "hepab" },
        { nome: "Gripe", para: "Todo ano", loja: "gripe" },
        { nome: "Meningocócica ACWY", para: "Com avaliação", loja: "menacwy" },
        { nome: "Meningocócica B", para: "Com avaliação", loja: "menb" },
        { nome: "Febre amarela", para: "Conforme orientação", loja: "febre-amarela" },
        { nome: "Dengue", para: "Com avaliação", loja: "dengue" },
      ],
    }],
    mensagem: "Olá! Vi a página Saúde da Mulher no site e quero saber quais vacinas eu preciso.",
    botao: "Quero saber o que me falta",
  },
  {
    id: "gestante",
    rotulo: "Gestante",
    icone: "🤰",
    titulo: "Proteja você e o bebê desde a barriga",
    faixa: "Quem planeja engravidar e gestantes",
    texto: "Algumas vacinas precisam ser feitas antes de engravidar, outras durante a gestação. Os anticorpos passam para o bebê e protegem nos primeiros meses, antes de ele poder ser vacinado.",
    imagem: "/images/otim/mulher_gestante.webp",
    inteira: true,
    alt: "Gestante sorrindo com a mão na barriga, sentada num sofá",
    frase: "A primeira proteção do bebê começa com a mãe.",
    grupos: [
      {
        titulo: "Antes de engravidar",
        vacinas: [
          { nome: "Tríplice viral", para: "Sarampo, caxumba e rubéola, se faltar dose", loja: "triplice-viral" },
          { nome: "Hepatites A e B", para: "Para quem não tem o esquema", loja: "hepab" },
          { nome: "HPV", para: "Antes da gestação, com avaliação", loja: "hpv" },
        ],
      },
      {
        titulo: "Durante a gestação",
        vacinas: [
          { nome: "dTpa", para: "Em toda gestação, a partir da 20ª semana", loja: "dtpa" },
          { nome: "Gripe", para: "Em qualquer fase da gestação", loja: "gripe" },
          { nome: "VSR para gestantes", para: "No fim da gestação, conforme a indicação", loja: "vsr" },
        ],
      },
    ],
    mensagem: "Olá! Vi a página Saúde da Mulher no site e quero saber das vacinas da gestação.",
    botao: "Quero as vacinas da gestação",
  },
  {
    id: "50mais",
    rotulo: "Mulher 50+",
    icone: "🌷",
    titulo: "Mais saúde para viver bem cada fase",
    faixa: "A partir dos 50 anos",
    texto: "Com o passar dos anos, a imunidade natural diminui. O herpes zóster, a pneumonia e a gripe ficam mais perigosos, e as vacinas certas evitam internações e muita dor.",
    imagem: "/images/otim/mulher_capa.webp",
    inteira: true,
    alt: "Quatro mulheres de idades diferentes sorrindo juntas, a mais velha de cabelos grisalhos",
    frase: "Saúde para aproveitar o que vem pela frente.",
    grupos: [{
      titulo: "Vacinas indicadas",
      vacinas: [
        { nome: "Herpes zóster", para: "A partir dos 50 anos, 2 doses", loja: "herpes" },
        { nome: "Pneumocócica 20", para: "Pneumonia, com avaliação", loja: "pneumo20" },
        { nome: "Gripe", para: "Todo ano", loja: "gripe" },
        { nome: "Gripe alta dose", para: "Mais proteção a partir dos 60 anos", loja: "gripe-alta" },
        { nome: "VSR", para: "A partir dos 60 anos", loja: "vsr" },
        { nome: "dTpa", para: "Reforço a cada 10 anos", loja: "dtpa" },
      ],
    }],
    mensagem: "Olá! Vi a página Saúde da Mulher no site e quero saber das vacinas a partir dos 50 anos.",
    botao: "Quero me proteger",
  },
];

/** Combos e esquemas completos que a mulher mais procura (preços da loja). */
const COMBOS = ["combo-hpv-3", "combo-herpes", "combo-dengue", "pac-dengue-fa", "pac-gripe-dengue", "pac-gripe-2"];
/** Todas as vacinas da mulher, na loja desta página. */
const LOJA = ["hpv", "dtpa", "hepab", "hepa-adulto", "triplice-viral", "gripe", "gripe-alta", "vsr", "herpes", "pneumo20", "menacwy", "menb", "febre-amarela", "dengue", ...COMBOS];

const PERGUNTAS = [
  { pergunta: "Posso tomar vacina grávida?", resposta: "Pode e deve: a dTpa, a gripe e a vacina do VSR são indicadas na gestação e protegem também o bebê. Algumas vacinas não são feitas na gravidez, por isso a nossa Enfermagem confere o mês da gestação e a caderneta antes de cada dose." },
  { pergunta: "Até que idade posso tomar a vacina do HPV?", resposta: "Na clínica particular, mulheres até os 45 anos podem se vacinar, com avaliação. A partir dos 15 anos o esquema é de 3 doses." },
  { pergunta: "Quem pode tomar a vacina do herpes zóster?", resposta: "Pessoas a partir dos 50 anos, e adultos com a imunidade baixa, com avaliação. São 2 doses, com intervalo de 2 a 6 meses." },
  { pergunta: "Vocês vacinam em casa?", resposta: "Sim. A equipe vai até a sua casa em São Luís, São José de Ribamar e Paço do Lumiar, com duas vacinadoras e as vacinas em caixa térmica." },
  { pergunta: "Como funciona o carrinho?", resposta: "Escolha as vacinas, coloque no carrinho e toque em Agendar com a Enfermagem. O seu pedido chega no nosso WhatsApp, a Enfermagem confere a caderneta e marca o dia. À vista no Pix tem 10% de desconto." },
];

function Whats({ mensagem, nome, children, className }: { mensagem: string; nome: string; children: React.ReactNode; className?: string }) {
  return (
    <LinkWhatsOrigem mensagem={mensagem} slug={SLUG} nomeCampanha={`${NOME}: ${nome}`} className={className ?? s.botaoWhats}>
      <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3Z" /></svg>
      {children}
    </LinkWhatsOrigem>
  );
}

function SecaoFase({ f, i }: { f: Fase; i: number }) {
  return (
    <section id={f.id} className={`${s.fase} ${i % 2 ? s.faseInvertida : ""}`} aria-labelledby={`t-${f.id}`}>
      <div className={s.faseMidia}>
        <Image src={f.imagem} alt={f.alt} width={1200} height={900} className={`${s.faseImagem} ${f.inteira ? m.fotoInteira : ""}`} sizes="(max-width: 900px) 100vw, 520px" />
        <p className={s.faseFrase}><span>{f.frase}</span></p>
      </div>
      <div className={s.faseTexto}>
        <h2 id={`t-${f.id}`} className={s.faseNome}>{f.rotulo}</h2>
        <p className={s.faseChamada}>{f.titulo}</p>
        <p className={s.faixa}>{f.faixa}</p>
        <p className={s.faseDescricao}>{f.texto}</p>
        {f.grupos.map((g) => (
          <div key={g.titulo}>
            <h3 className={s.listaTitulo}>{g.titulo}</h3>
            <ul className={s.vacinas}>
              {g.vacinas.map((v) => (
                <li key={v.nome}>
                  <strong>{v.nome}</strong>
                  <span>{v.para}</span>
                  {v.loja ? <PrecoAdicionar id={v.loja} /> : <span className={s.valorEnfermagem}>Valor com a enfermagem no WhatsApp</span>}
                </li>
              ))}
            </ul>
          </div>
        ))}
        <Whats mensagem={f.mensagem} nome={f.rotulo}>{f.botao}</Whats>
      </div>
    </section>
  );
}

export function SaudeMulher() {
  return (
    <LojaProvider origem={ORIGEM}>
    <div className={`${s.pagina} ${m.premium}`}>
      <meta name="color-scheme" content="only light" />
      <header className={s.topo}>
        <div className={s.topoInterno}>
          <Link href="/" aria-label="Vittalis Saúde, página inicial">
            <Image src="/images/otim/logo-vertical.webp" alt="Vittalis Saúde" width={900} height={273} className={s.logo} unoptimized priority />
          </Link>
          <a href="#combos" className={s.topoLink}>Combos</a>
          <a href="#loja" className={`${s.topoLink} ${s.topoLink2}`}>Todas as vacinas</a>
          <BotaoCarrinho />
          <Whats mensagem={MENSAGEM} nome="topo" className={s.topoBotao}>Agendar vacina</Whats>
        </div>
      </header>

      <main>
        <section className={m.hero} aria-labelledby="titulo-capa">
          <div className={m.heroFoto}>
            <picture>
              {/* 15/12, pedido do master: no celular e no tablet só 3 mulheres (a foto fica maior) */}
              <source media="(max-width: 1199px)" srcSet="/images/otim/mulher_capa3.webp" width={1242} height={941} />
              <img src="/images/otim/mulher_capa2.webp" alt="Mulheres sorrindo juntas num sofá, num ambiente elegante" width={1672} height={941} fetchPriority="high" className={m.heroImg} />
            </picture>
            <span className={m.heroFade} aria-hidden />
            <CelularVideos />
          </div>
          <div className={m.heroTexto}>
            <span className={m.heroSelo}>Saúde da Mulher · Vittalis Saúde</span>
            <h1 id="titulo-capa" className={m.heroTitulo}>Cuidado completo para a sua saúde <em className={m.inline}>em todas as fases da vida.</em></h1>
            <p className={m.heroLinha}>Cuidamos de todas as fases da sua vida por meio da vacinação: da mulher adulta à gestante e à mulher 50+, na clínica ou no conforto da sua casa.</p>
            <ul className={m.heroChecks}>
              <li>2 vacinadoras, menos dor</li>
              <li>Em casa ou na clínica</li>
              <li>Desde 2019 em São Luís</li>
              <li>4,9 no Google</li>
            </ul>
            <div className={m.heroAcoes}>
              <Whats mensagem={MENSAGEM} nome="capa">Quero mais informações</Whats>
              <a href="#combos" className={m.heroBotaoClaro}>Ver combos e preços</a>
            </div>
          </div>
        </section>

        <section id="hpv" className={m.hpv} aria-labelledby="t-hpv">
          <div className={m.hpvInterno}>
            <figure className={m.hpvFig}>
              <Image src="/images/otim/hpv_colo_utero.webp" alt="Ilustração do útero com o colo do útero ampliado mostrando uma lesão causada pelo HPV" width={1536} height={1024} sizes="(max-width: 900px) 100vw, 560px" className={m.hpvImg} />
              <figcaption>Ilustração: lesão causada pelo HPV no colo do útero. Ela não dói e só aparece no exame preventivo.</figcaption>
            </figure>
            <div className={m.hpvTexto}>
              <p className={m.hpvKicker}>Matéria especial</p>
              <h2 id="t-hpv" className={m.hpvTitulo}>HPV: o vírus que quase todo mundo vai encontrar</h2>
              <p>O HPV (papilomavírus humano) é a infecção sexualmente transmissível mais comum do mundo. Na maioria das vezes ele não dá nenhum sinal e pode causar lesões no colo do útero que, com os anos, viram câncer. Por isso a proteção começa antes.</p>
              <ul className={m.hpvNumeros}>
                <li><strong>8 em 10</strong><span>pessoas sexualmente ativas terão contato com o HPV em algum momento da vida</span></li>
                <li><strong>3º câncer</strong><span>mais frequente nas mulheres brasileiras é o do colo do útero, sem contar o de pele</span></li>
              </ul>
              <h3 className={m.hpvSub}>Como se proteger</h3>
              <ul className={m.hpvLista}>
                <li><strong>Vacina HPV nonavalente:</strong> protege contra os 9 tipos do vírus ligados à maioria dos cânceres do colo do útero e das verrugas genitais.</li>
                <li><strong>Preventivo em dia:</strong> o Papanicolau encontra as lesões no começo, quando o tratamento é simples.</li>
                <li><strong>Preservativo:</strong> diminui o risco, mas não protege 100%, porque o vírus também passa pelo contato com a pele.</li>
              </ul>
              <p className={m.hpvQuem}><strong>Quem pode tomar:</strong> de 9 a 45 anos, com avaliação. De 9 a 14 anos são 2 doses; a partir dos 15, 3 doses. Quem já teve contato com o vírus também pode tomar.</p>
              <div className={m.hpvPreco}><span>Vacina HPV nonavalente</span><PrecoAdicionar id="hpv" /></div>
              <Whats mensagem="Olá! Vi a página Saúde da Mulher no site e quero mais informações sobre a vacina do HPV." nome="HPV">Quero mais informações sobre o HPV</Whats>
              <p className={m.hpvFonte}>Fontes: Ministério da Saúde e Instituto Nacional de Câncer (INCA). A indicação depende de avaliação profissional.</p>
            </div>
          </div>
        </section>

        <nav id="fases" className={s.fasesNav} aria-label="Escolha a sua fase">
          <h2 className={s.secaoTitulo}>Qual é a sua fase?</h2>
          <p className={s.secaoSub}>Toque na sua fase e veja as vacinas indicadas, com o preço de cada uma.</p>
          <div className={s.fasesGrade}>
            {FASES.map((f) => (
              <a key={f.id} href={`#${f.id}`} className={s.faseAtalho}>
                <span className={s.faseAtalhoIcone} aria-hidden>{f.icone}</span>
                <span className={s.faseAtalhoTexto}><strong>{f.rotulo}</strong><small>{f.faixa}</small></span>
              </a>
            ))}
          </div>
        </nav>

        {FASES.map((f, i) => <SecaoFase key={f.id} f={f} i={i} />)}

        <div id="combos">
          <Catalogo ids={COMBOS} rotulo="Combos da mulher" titulo="Combos e esquemas completos" sub="Feche o esquema todo de uma vez e fique protegida. Na clínica ou em casa, com 10% de desconto à vista no Pix." semIdade semFiltros />
        </div>

        <section className={s.videos} aria-labelledby="t-videos">
          <h2 id="t-videos" className={s.secaoTitulo}>Veja como é vacinar na Vittalis</h2>
          <p className={s.secaoSub}>Gente de verdade, na nossa clínica, com a nossa equipe.</p>
          <div className={s.videosGrade}>
            <VideoVacina src="/videos/vacinacao-depoimento-zoster.mp4" poster="/videos/vacinacao-depoimento-zoster.jpg" titulo="Depoimento: herpes zóster aos 50" legenda="Vandelúcia conta por que se vacinou na Vittalis" />
            <VideoVacina src="/videos/vacinacao-em-casa.mp4" poster="/videos/vacinacao-em-casa.jpg" titulo="Vacinação a domicílio" legenda="Um dia de vacina em casa, do começo ao fim" />
            <VideoVacina src="/videos/vacinacao-clinica.mp4" poster="/videos/vacinacao-clinica.jpg" titulo="Vacina na clínica" legenda="Duas vacinadoras, mais rápido e com menos dor" />
          </div>
        </section>

        <div id="todas">
          <Catalogo ids={LOJA} rotulo="Loja da mulher" titulo="Todas as vacinas da mulher" semIdade />
        </div>

        <section className={s.perguntas} aria-labelledby="t-perguntas">
          <h2 id="t-perguntas" className={s.secaoTitulo}>Perguntas frequentes</h2>
          <Perguntas itens={PERGUNTAS} />
        </section>

        <section className={s.final} aria-labelledby="t-final">
          <h2 id="t-final">Vamos colocar as suas vacinas em dia?</h2>
          <p>Mande uma foto da caderneta pelo WhatsApp. A Enfermagem confere e explica o que falta.</p>
          <Whats mensagem={MENSAGEM} nome="final" className={s.botaoBranco}>Quero mais informações</Whats>
          <small className={s.ressalva}>A indicação de cada vacina depende de avaliação profissional e segue os calendários da SBIm e do Ministério da Saúde.</small>
        </section>
      </main>

      <footer className={s.rodape}>
        <p><strong>{BRAND.name}</strong> · {BRAND.street}, {BRAND.city}/{BRAND.state}</p>
        <p><Link href="/politica-de-privacidade">Política de privacidade</Link> · <Link href="/vacinas">Vacinas para toda a família</Link> · <Link href="/">Site da Vittalis</Link></p>
      </footer>

      <Flutuantes fases={[{ id: "hpv", rotulo: "HPV", icone: "H" }, ...FASES.map((f) => ({ id: f.id, rotulo: f.rotulo, icone: f.icone }))]} mensagem={MENSAGEM} slug={SLUG} nomeCampanha={`${NOME}: botão flutuante`} />
      <ConviteWhats slug={SLUG} mensagem={MENSAGEM} texto="Tire suas dúvidas e veja as vacinas certas para a sua fase." />
      <TitulosParaWhats slug={SLUG} pagina={NOME} semIcone />
      <div className={s.barraWhats}>
        <Whats mensagem={MENSAGEM} nome="barra" className={s.barraBotao}>Saiba mais</Whats>
      </div>
    </div>
    </LojaProvider>
  );
}
