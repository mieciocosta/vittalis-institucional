import Image from "next/image";
import localFont from "next/font/local";
import Link from "next/link";
import { BRAND } from "@/lib/brand";
import { ENDERECO, HORARIOS, WHATSAPP_TERAPIAS } from "@/lib/config/contato";
import { LinkWhatsOrigem } from "../_landing-vacinas/LinkWhatsOrigem";
import { Perguntas } from "../campanhas/_componentes/Perguntas";
import { DadosEmpresa } from "../_componentes/DadosEmpresa";
import { AVALIACOES, NOTA_GOOGLE } from "../pediatria/conteudo";
import { FormularioFono } from "./FormularioFono";
import { BAIRROS, BALOES, BUSCAS, CUIDADOS, DICAS_LEVAR, FASES, FOTOS, JUNTO, MENSAGEM_GERAL, NOME, PASSOS, PERGUNTAS, PRIMEIRA_AVALIACAO, SENTIMENTOS, SLUG } from "./conteudo";
import s from "./fono.module.css";

// Landing de Fonoaudiologia Infantil (29/11, pedido da direção: encher a
// agenda das terapeutas com os anúncios do Google). Estrutura das páginas
// infantis que mais convertem (capa com WhatsApp, "você se identifica?",
// sinais, como funciona, equipe junto, dúvidas e barra fixa no celular), com
// a voz de quem conversa com a mãe. Todo botão leva ao WhatsApp do setor de
// terapias (98 92005-3606) pelo LinkWhatsOrigem: conta click_whatsapp, que é a
// conversão do Google Ads, e grava o clique na planilha com a origem.

const fonteTitulos = localFont({
  src: [
    { path: "../../node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "../../node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-700-normal.woff2", weight: "700", style: "normal" },
    { path: "../../node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-800-normal.woff2", weight: "800", style: "normal" },
  ],
  variable: "--fonte-fono",
  display: "swap",
});

const IconeWhats = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3Z" /></svg>
);

function Whats({ mensagem = MENSAGEM_GERAL, nome, children, className }: { mensagem?: string; nome: string; children: React.ReactNode; className?: string }) {
  return (
    <LinkWhatsOrigem mensagem={mensagem} slug={SLUG} nomeCampanha={`${NOME}: ${nome}`} numero={WHATSAPP_TERAPIAS} className={className ?? s.botao}>
      <IconeWhats />
      {children}
    </LinkWhatsOrigem>
  );
}

// Três avaliações reais do Google que falam da equipe e do cuidado com a criança.
const AVAL = ["Jéssica A.", "André L.", "Ana A."].map((n) => AVALIACOES.find((a) => a.nome === n)).filter((a): a is (typeof AVALIACOES)[number] => Boolean(a));

export function Fono() {
  return (
    <div className={`${s.pagina} ${fonteTitulos.variable}`}>
      <meta name="color-scheme" content="only light" />

      <header className={s.topo}>
        <div className={s.topoInterno}>
          <Link href="/" aria-label="Vittalis Saúde, página inicial">
            <Image src="/images/otim/logo-vertical.webp" alt="Vittalis Saúde" width={900} height={273} className={s.logo} unoptimized preload />
          </Link>
          <nav className={s.menu} aria-label="Seções da página">
            <a href="#sinais">Sinais por idade</a>
            <a href="#cuidados">O que a fono cuida</a>
            <a href="#avaliacao">A avaliação</a>
            <a href="#duvidas">Dúvidas</a>
          </nav>
          <Whats nome="topo" className={s.topoBotao}>Falar com a fono</Whats>
        </div>
      </header>

      <main>
        {/* CAPA */}
        <div className={s.capaFundo}>
          <section className={s.capa} aria-labelledby="t-capa">
            <div className={s.capaTexto}>
              <span className={s.selo}>🗣️ Fonoaudiologia infantil em São Luís · Jardim Renascença</span>
              <h1 id="t-capa" className={s.capaTitulo}>
                Seu filho ainda fala pouco? <em>Você não precisa esperar</em> para entender.
              </h1>
              <p className={s.capaResumo}>
                Fonoaudióloga infantil que avalia brincando, explica tudo com calma e mostra como você pode ajudar em casa.
                Atraso na fala, troca de letras, gagueira e comunicação no autismo, com neuropediatra e terapias no mesmo endereço.
              </p>
              <div className={s.capaAcoes}>
                <Whats nome="capa" className={s.botaoGrande}>Chamar a fono no WhatsApp</Whats>
              </div>
              <p className={s.capaNota}>A equipe de terapias responde e marca a avaliação · Atendimento particular</p>
              <ul className={s.capaSelos}>
                <li>🧸 Avaliação brincando</li>
                <li>👩‍👦 Você participa</li>
                <li>🧩 Equipe que conversa entre si</li>
              </ul>
            </div>
            <div className={s.capaFoto}>
              <Image src={FOTOS.capa} alt={FOTOS.capaAlt} width={1536} height={1024} preload sizes="(max-width: 900px) 100vw, 560px" />
              {BALOES.map((b, i) => (
                <span key={b} className={`${s.balao} ${s[`balao${i + 1}`]}`} aria-hidden>{b}</span>
              ))}
            </div>
          </section>
        </div>

        {/* VOCÊ SE IDENTIFICA? (de mãe para mãe) */}
        <section className={s.mae} aria-labelledby="t-mae">
          <div className={s.maeInterno}>
            <div className={s.maeFoto}>
              <Image src={FOTOS.mae} alt={FOTOS.maeAlt} width={1200} height={1064} sizes="(max-width: 900px) 90vw, 440px" />
            </div>
            <div>
              <span className={s.rotulo}>Mãe, a gente sabe como é</span>
              <h2 id="t-mae" className={s.secaoTitulo}>Se você sente que tem algo diferente, <em>confie no que você sente</em></h2>
              <ul className={s.sentimentos}>
                {SENTIMENTOS.map((t) => <li key={t}>{t}</li>)}
              </ul>
              <p className={s.maeFrase}>Procurar ajuda cedo não é exagero. É cuidado. E você não precisa ter todas as respostas: é para isso que a gente está aqui.</p>
              <Whats nome="voce se identifica">Quero tirar minhas dúvidas</Whats>
            </div>
          </div>
        </section>

        {/* SINAIS POR IDADE (toque na idade = WhatsApp com a idade) */}
        <section id="sinais" className={s.secao} aria-labelledby="t-sinais">
          <span className={s.rotulo}>Marcos da fala</span>
          <h2 id="t-sinais" className={s.secaoTitulo}>O que costuma acontecer com a <em>fala em cada idade</em></h2>
          <p className={s.secaoSub}>Referências aproximadas: cada criança tem o seu tempo. Se o seu filho está longe disso, uma avaliação ajuda a entender o porquê.</p>
          <ol className={s.fases}>
            {FASES.map((f) => (
              <li key={f.idade} className={s.fase}>
                <div className={s.faseTopo}>
                  <strong>{f.idade}</strong>
                  <span>{f.unidade}</span>
                </div>
                <ul className={s.faseEspera}>
                  {f.espera.map((e) => <li key={e}>{e}</li>)}
                </ul>
                <p className={s.faseAtencao}><span aria-hidden>💛</span> <strong>Vale conversar com a fono:</strong> {f.atencao}</p>
                <LinkWhatsOrigem mensagem={f.msg} slug={SLUG} nomeCampanha={`${NOME}: idade ${f.idade} ${f.unidade}`} numero={WHATSAPP_TERAPIAS} className={s.faseBotao}>
                  {f.rotulo} →
                </LinkWhatsOrigem>
              </li>
            ))}
          </ol>
          <p className={s.aviso}>Estes sinais não fecham diagnóstico. Só a avaliação de um profissional pode dizer o que a criança precisa.</p>
        </section>

        {/* O QUE A FONO CUIDA */}
        <div className={s.cuidadosFundo}>
          <section id="cuidados" className={s.secao} aria-labelledby="t-cuidados">
            <span className={s.rotulo}>Fono infantil na Vittalis</span>
            <h2 id="t-cuidados" className={s.secaoTitulo}>O que a <em>fonoaudióloga infantil</em> cuida</h2>
            <p className={s.secaoSub}>Fala, linguagem, comunicação e o jeito de comer e respirar: tudo isso passa pela fonoaudiologia.</p>
            <div className={s.cuidados}>
              {CUIDADOS.map((c) => (
                <article key={c.titulo} className={s.cuidado}>
                  <span className={s.cuidadoIcone} aria-hidden>{c.icone}</span>
                  <h3>{c.titulo}</h3>
                  <ul>{c.sinais.map((x) => <li key={x}>{x}</li>)}</ul>
                  <p><strong>Como a fono ajuda:</strong> {c.como}</p>
                  <Whats nome={c.titulo} mensagem={`Olá! Vim pelo site da Vittalis e quero agendar uma avaliação com a fonoaudiologia infantil (${c.titulo.toLowerCase()}).`} className={s.botaoCartao}>Quero agendar</Whats>
                </article>
              ))}
            </div>
          </section>
        </div>

        {/* A PRIMEIRA AVALIAÇÃO */}
        <section id="avaliacao" className={s.avaliacao} aria-labelledby="t-avaliacao">
          <div className={s.avaliacaoInterno}>
            <div>
              <span className={s.rotulo}>Avaliação fonoaudiológica</span>
              <h2 id="t-avaliacao" className={s.secaoTituloEsq}>Como é a <em>primeira avaliação</em> com a fono</h2>
              <ol className={s.passosAval}>
                {PRIMEIRA_AVALIACAO.map((p) => (
                  <li key={p.titulo}>
                    <span aria-hidden>{p.icone}</span>
                    <div>
                      <h3>{p.titulo}</h3>
                      <p>{p.texto}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className={s.levar}>
                <strong>🎒 O que levar</strong>
                <ul>{DICAS_LEVAR.map((d) => <li key={d}>{d}</li>)}</ul>
              </div>
              <Whats nome="primeira avaliacao">Agendar a avaliação</Whats>
            </div>
            <div className={s.avaliacaoFoto}>
              <Image src={FOTOS.sessao} alt={FOTOS.sessaoAlt} width={1200} height={800} sizes="(max-width: 900px) 90vw, 520px" />
              <p className={s.fotoLegenda}>Na sessão, a brincadeira é o caminho para a fala.</p>
            </div>
          </div>
        </section>

        {/* PASSO A PASSO */}
        <section className={s.passosFundo} aria-labelledby="t-passos">
          <div className={s.secao}>
            <span className={s.rotuloClaro}>Simples assim</span>
            <h2 id="t-passos" className={s.tituloClaro}>Do WhatsApp à primeira sessão</h2>
            <ol className={s.passos}>
              {PASSOS.map((p, i) => (
                <li key={p.titulo}>
                  <span className={s.passoNum} aria-hidden>{i + 1}</span>
                  <h3>{p.titulo}</h3>
                  <p>{p.texto}</p>
                </li>
              ))}
            </ol>
            <div className={s.centro}>
              <Whats nome="passo a passo" className={s.botaoClaro}>Começar pelo WhatsApp</Whats>
            </div>
          </div>
        </section>

        {/* EQUIPE JUNTO */}
        <section className={s.secao} aria-labelledby="t-junto">
          <div className={s.junto}>
            <div className={s.juntoFoto}>
              <Image src={FOTOS.equipe} alt={FOTOS.equipeAlt} width={1774} height={887} sizes="(max-width: 900px) 90vw, 560px" />
            </div>
            <div className={s.juntoTexto}>
              <span className={s.rotulo}>Tudo no mesmo endereço</span>
              <h2 className={s.secaoTituloEsq}>Se precisar de mais alguém, <em>a equipe já está aqui</em></h2>
              <p>Às vezes o atraso na fala anda junto com outras questões. Na Vittalis a fono conversa com os outros profissionais, com a sua autorização, e a família recebe um plano só, sem correr de consultório em consultório.</p>
              <ul className={s.juntoLista}>
                {JUNTO.map((j) => (
                  <li key={j.slug}><Link href={`/${j.slug}`}><strong>{j.nome}</strong><span>{j.texto}</span></Link></li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* AVALIAÇÕES REAIS */}
        <section className={s.depo} aria-labelledby="t-depo">
          <div className={s.secao}>
            <span className={s.rotulo}>Quem já conhece a Vittalis</span>
            <h2 id="t-depo" className={s.secaoTitulo}>O que as <em>famílias</em> dizem da nossa equipe</h2>
            <a href={BRAND.mapsUrl} target="_blank" rel="noopener noreferrer" className={s.notaGoogle}>
              <span className={s.notaG} aria-hidden>G</span>
              <strong>{NOTA_GOOGLE.nota}</strong>
              <span className={s.estrelas} aria-label="5 estrelas">★★★★★</span>
              <span>{NOTA_GOOGLE.total} avaliações no Google</span>
            </a>
            <div className={s.avals}>
              {AVAL.map((a) => (
                <figure key={a.nome} className={s.aval}>
                  <span className={s.estrelas} aria-label="5 estrelas">★★★★★</span>
                  <blockquote>“{a.texto}”</blockquote>
                  <figcaption>{a.nome} · avaliação da clínica no Google</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* O QUE AS FAMÍLIAS PROCURAM */}
        <section className={s.secao} aria-labelledby="t-buscas">
          <span className={s.rotulo}>Fonoaudiólogo infantil em São Luís – MA</span>
          <h2 id="t-buscas" className={s.secaoTitulo}>Procurando <em>fonoaudióloga infantil em São Luís</em>?</h2>
          <div className={s.buscas}>
            {BUSCAS.map((b) => (
              <div key={b.busca} className={s.busca}>
                <h3>🔎 {b.busca}</h3>
                <p>{b.resposta}</p>
              </div>
            ))}
          </div>
          <p className={s.bairros}><strong>Perto de você:</strong> {BAIRROS.join(" · ")}.</p>
        </section>

        {/* DÚVIDAS */}
        <section id="duvidas" className={s.secao} aria-labelledby="t-duvidas">
          <h2 id="t-duvidas" className={s.secaoTitulo}>Dúvidas das mães sobre a <em>fono infantil</em></h2>
          <div className={s.duvidas}><Perguntas itens={PERGUNTAS} /></div>
          <div className={s.centro}>
            <Whats nome="duvidas">Perguntar no WhatsApp</Whats>
          </div>
        </section>

        {/* FINAL + FORMULÁRIO */}
        <div className={s.finalFundo}>
          <section id="contato" className={s.final} aria-labelledby="t-final">
            <div className={s.finalTexto}>
              <h2 id="t-final">Seu filho não precisa de pressa.<span>Precisa de alguém olhando com atenção.</span></h2>
              <p>Conte para a gente o que você tem percebido. A equipe de terapias responde pelo WhatsApp, explica como funciona e marca a avaliação com a fono.</p>
              <Whats nome="final" className={s.botaoGrande}>Chamar a fono no WhatsApp</Whats>
              <ul className={s.finalInfo}>
                <li>📍 {BRAND.street}, {BAIRRO_CURTO}</li>
                <li>🕗 {HORARIOS.semana} · {HORARIOS.sabado}</li>
                <li><a href={ENDERECO.mapsUrl} target="_blank" rel="noopener noreferrer">🗺️ Abrir no Google Maps</a></li>
              </ul>
            </div>
            <div className={s.finalForm}>
              <h3>Prefere que a gente chame você?</h3>
              <p>Deixe seu nome e WhatsApp. A conversa já abre com a sua mensagem pronta.</p>
              <FormularioFono />
            </div>
          </section>
        </div>
      </main>

      <footer className={s.rodape}>
        <div className={s.rodapeInterno}>
          <DadosEmpresa cores={{ texto: "#c8d6d6", titulo: "#fff", link: "#fff" }} />
          <p className={s.rodapeFim}>
            © {BRAND.name} · Atendimento particular · Imagens ilustrativas ·{" "}
            <Link href="/politica-de-privacidade">Política de privacidade</Link> · <Link href="/desenvolvimento-infantil">Desenvolvimento infantil</Link> · <Link href="/">Site da Vittalis</Link>
          </p>
        </div>
      </footer>

      <div className={s.barraWhats}>
        <Whats nome="barra" className={s.barraBotao}>Chamar a fono no WhatsApp</Whats>
      </div>
    </div>
  );
}

const BAIRRO_CURTO = "Jardim Renascença, São Luís";
