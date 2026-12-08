import Image from "next/image";
import Link from "next/link";
import { BRAND } from "@/lib/brand";
import { Perguntas } from "../campanhas/_componentes/Perguntas";
import { LinkWhatsOrigem } from "../_landing-vacinas/LinkWhatsOrigem";
import { VideoVacina } from "./VideoVacina";
import { Flutuantes } from "./Flutuantes";
import { BotaoCarrinho, Catalogo, LojaProvider, PrecoAdicionar } from "./Loja";
import { CIDADES, FASES, MAIS_PROCURADAS, MENSAGEM_GERAL, PERGUNTAS, type Fase } from "./conteudo";
import s from "./vacinas.module.css";

const SLUG = "vacinas-familia";
const NOME = "Vacinas para toda a família";

const FORMATURAS = [
  { nome: "Laura Maria", arquivo: "laura" },
  { nome: "Aurora", arquivo: "aurora" },
  { nome: "José", arquivo: "jose" },
  { nome: "Cecília", arquivo: "cecilia" },
  { nome: "Liz", arquivo: "liz" },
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
  const invertida = i % 2 === 1;
  return (
    <section id={f.id} className={`${s.fase} ${invertida ? s.faseInvertida : ""}`} aria-labelledby={`t-${f.id}`}>
      <div className={s.faseMidia}>
        {f.video && f.imagem ? (
          // Foto grande + o vídeo da clínica num cartão flutuando no canto.
          <div className={s.faseCombo}>
            <Image src={f.imagem} alt={f.alt ?? ""} width={1400} height={933} className={s.faseImagem} sizes="(max-width: 900px) 100vw, 560px" />
            <div className={s.faseComboVideo}><VideoVacina {...f.video} /></div>
          </div>
        ) : f.video ? (
          <VideoVacina {...f.video} />
        ) : f.imagem ? (
          <Image src={f.imagem} alt={f.alt ?? ""} width={1200} height={900} className={s.faseImagem} sizes="(max-width: 900px) 100vw, 520px" />
        ) : (
          <div className={s.faseIcone} aria-hidden>{f.rotulo.replace("Saúde d", "").replace(/^[ao] /, "").charAt(0)}</div>
        )}
        <p className={s.faseFrase}>
          <span>{f.frase.texto}</span>
        </p>
      </div>
      <div className={s.faseTexto}>
        <h2 id={`t-${f.id}`} className={s.faseNome}>
          {f.rotulo}
        </h2>
        <p className={s.faseChamada}>{f.titulo}</p>
        <p className={s.faixa}>{f.faixa}</p>
        <p className={s.faseDescricao}>{f.texto}</p>
        <h3 className={s.listaTitulo}>Vacinas desta fase</h3>
        <ul className={s.vacinas}>
          {f.vacinas.map((v) => (
            <li key={v.nome}>
              <strong>{v.nome}</strong>
              <span>{v.para}</span>
              {v.loja ? <PrecoAdicionar id={v.loja} /> : <span className={s.valorEnfermagem}>Valor com a enfermagem no WhatsApp</span>}
            </li>
          ))}
        </ul>
        <Whats mensagem={f.mensagem} nome={f.rotulo}>{f.botao}</Whats>
      </div>
    </section>
  );
}

const CALENDARIOS_SBIM = [
  { sigla: "0-10", titulo: "Criança", para: "Do nascimento aos 10 anos", url: "https://sbim.org.br/images/crianca-Calend-SBIm-2026-27-260619.pdf_2026-06-19.pdf" },
  { sigla: "0-19", titulo: "Criança e adolescente", para: "Do nascimento aos 19 anos", url: "https://sbim.org.br/images/calend-0-19-2026-27-260617.pdf_2026-06-19.pdf" },
  { sigla: "20+", titulo: "Adulto", para: "De 20 a 59 anos", url: "https://sbim.org.br/images/adulto-Calend-SBIm-2026-27-260422.pdf_2026-04-22.pdf" },
  { sigla: "60+", titulo: "Idoso", para: "A partir dos 60 anos", url: "https://sbim.org.br/images/idoso-Calend-SBIm-2026-27-260204-260422.pdf_2026-04-22.pdf" },
  { sigla: "+", titulo: "Pacientes especiais", para: "Doenças crônicas, imunidade baixa, câncer, HIV e outros", url: "https://sbim.org.br/images/calend-vacinacao-pacientes-especiais-2026-27-260626.pdf_2026-06-29.pdf" },
  { sigla: "0-100", titulo: "Calendário da família", para: "Todas as idades num só documento", url: "https://sbim.org.br/images/calend-sbim-0-100-2026-27-260619.pdf_2026-06-19.pdf" },
];

export function VacinasFamilia() {
  const [gestante, bebe, crianca, adolescente, mulher, homem, idoso] = FASES;
  return (
    <LojaProvider>
    <div className={s.pagina}>
      <meta name="color-scheme" content="only light" />
      <header className={s.topo}>
        <div className={s.topoInterno}>
          <Link href="/" aria-label="Vittalis Saúde, página inicial">
            <Image src="/images/otim/logo-vertical.webp" alt="Vittalis Saúde" width={900} height={273} className={s.logo} unoptimized priority />
          </Link>
          {/* Botões em cima (08/12, pedido do master: "senti falta de botões em cima") */}
          <a href="#loja" className={s.topoLink}>Loja de vacinas</a>
          <Link href="/revista-plano-vacinal" className={`${s.topoLink} ${s.topoLink2}`}>Planos do bebê</Link>
          <BotaoCarrinho />
          <Whats mensagem={MENSAGEM_GERAL} nome="topo" className={s.topoBotao}>Agendar vacina</Whats>
        </div>
      </header>

      <main>
        {/* CAPA: FAMÍLIA */}
        <section className={s.capa} aria-labelledby="titulo-capa">
          <div className={s.capaFoto}>
            <Image src="/images/otim/vac_familia.webp" alt="Pai, mãe e bebê sorrindo juntos" fill priority sizes="100vw" className={s.capaFundo} />
            <div className={s.capaVeu} />
          </div>
          <div className={s.capaConteudo}>
            <span className={s.capaSelo}>4,9 no Google · Vacinação particular em São Luís</span>
            <h1 id="titulo-capa" className={s.capaTitulo}>
              Vacinas para <em>toda a família</em>
            </h1>
            <p className={s.capaLinha}>Na clínica ou na sua casa, com <strong>2 vacinadoras</strong> e menos dor.</p>
            <p className={s.capaTexto}>
              Da gestação aos avós: organizamos o calendário de cada um e avisamos cada dose.
            </p>
            <div className={s.capaAcoes}>
              <Whats mensagem={MENSAGEM_GERAL} nome="capa">Agendar pelo WhatsApp</Whats>
              <a href="#loja" className={s.capaBotaoClaro}>Ver preços e comprar</a>
            </div>
          </div>
          <div className={s.capaVideo}>
            <video src="/videos/vacinacao-loop.mp4" poster="/videos/vacinacao-loop.jpg" autoPlay muted loop playsInline preload="metadata" aria-label="Momentos de vacinação na clínica Vittalis" />
            <span>Na Vittalis</span>
          </div>
        </section>

        {/* LOJA DE VACINAS (08/12) */}
        <Catalogo />

        {/* NAVEGAÇÃO POR FASE */}
        <nav id="fases" className={s.fasesNav} aria-label="Escolha a fase da vida">
          <h2 className={s.secaoTitulo}>Vacinas para toda a família</h2>
          <p className={s.secaoSub}>Toque em quem você quer proteger e veja as vacinas de cada faixa etária.</p>
          <div className={s.fasesGrade}>
            {FASES.map((f) => (
              <a key={f.id} href={`#${f.id}`} className={s.faseAtalho}>
                <span className={s.faseAtalhoIcone} aria-hidden>{f.rotulo.replace("Saúde d", "").replace(/^[ao] /, "").charAt(0)}</span>
                <span className={s.faseAtalhoTexto}>
                  <strong>{f.rotulo}</strong>
                  <small>{f.faixa}</small>
                </span>
              </a>
            ))}
          </div>
        </nav>

        <SecaoFase f={gestante} i={0} />
        <SecaoFase f={bebe} i={1} />

        {/* FORMATURAS: o bebê que completa o planejamento vacinal ganha a festa
            (posts reais do Instagram da clínica, sem a moldura do app). */}
        <section className={s.formaturas} aria-labelledby="t-formaturas">
          <span className={s.rotulo}>🎓 Formatura do Planejamento Vacinal</span>
          <h2 id="t-formaturas" className={s.secaoTitulo}>Completou as vacinas? É dia de formatura!</h2>
          <p className={s.secaoSub}>
            Quando o bebê termina o planejamento vacinal, a gente comemora junto com a família. Cada dose foi um passo de amor e proteção.
          </p>
          <div className={s.formaturasGrade}>
            {FORMATURAS.map((f) => (
              <figure key={f.nome} className={s.formatura}>
                <Image src={`/images/otim/formatura_${f.arquivo}.webp`} alt={`Formatura do Planejamento Vacinal de ${f.nome}, de beca e capelo`} width={720} height={900} sizes="(max-width: 760px) 70vw, 230px" />
                <figcaption>🎓 {f.nome}</figcaption>
              </figure>
            ))}
          </div>
          <div className={s.formaturasAcao}>
            <Whats mensagem="Olá! Quero saber sobre o planejamento vacinal do meu bebê." nome="formatura">Quero montar um plano vacinal</Whats>
          </div>
        </section>

        <SecaoFase f={crianca} i={2} />
        <SecaoFase f={adolescente} i={3} />

        {/* ADULTOS: MULHER, HOMEM E IDOSO, cada um com a sua seção, como os demais públicos */}
        <div className={s.adultosAbertura}>
          <h2 className={s.secaoTitulo}>Adulto também precisa de vacina</h2>
          <p className={s.secaoSub}>A maioria dos adultos está com alguma vacina atrasada. Veja o que é indicado para cada um.</p>
        </div>
        <SecaoFase f={mulher} i={4} />
        <SecaoFase f={homem} i={5} />
        <SecaoFase f={idoso} i={6} />

        {/* VÍDEOS */}
        <section className={s.videos} aria-labelledby="t-videos">
          <h2 id="t-videos" className={s.secaoTitulo}>Veja como é vacinar na Vittalis</h2>
          <p className={s.secaoSub}>Gente de verdade, na nossa clínica, com a nossa equipe.</p>
          <div className={s.videosGrade}>
            <VideoVacina src="/videos/vacinacao-depoimento-zoster.mp4" poster="/videos/vacinacao-depoimento-zoster.jpg" titulo="Depoimento: herpes zóster aos 50" legenda="Vandelúcia conta por que se vacinou na Vittalis" />
            <VideoVacina src="/videos/vacinacao-depoimento-familia.mp4" poster="/videos/vacinacao-depoimento-familia.jpg" titulo="Depoimento: a família do Samuel" legenda="Os pais contam por que vacinam o bebê aqui" />
            <VideoVacina src="/videos/vacinacao-plano-vacinal.mp4" poster="/videos/vacinacao-plano-vacinal.jpg" titulo="Tudo planejado desde o começo" legenda="Como a equipe organiza as vacinas da família" />
            <VideoVacina src="/videos/vacinacao-planejamento.mp4" poster="/videos/vacinacao-planejamento.jpg" titulo="Planejamento vacinal" legenda="A equipe explica como organiza as doses" />
            <VideoVacina src="/videos/vacinacao-rotavirus.mp4" poster="/videos/vacinacao-rotavirus.jpg" titulo="Vacinação Domiciliar" legenda="A equipe da Vittalis vai até a sua casa" />
          </div>
        </section>

        {/* EM CASA */}
        <section className={s.casa} aria-labelledby="t-casa">
          <div className={s.casaVideo}>
            <VideoVacina src="/videos/vacinacao-em-casa.mp4" poster="/videos/vacinacao-em-casa.jpg" titulo="Vacinação a domicílio" legenda="Um dia de vacina em casa, do começo ao fim" />
          </div>
          <div>
            <h2 id="t-casa" className={s.faseNome}>
              Vacinação Domiciliar
            </h2>
            <p className={s.faseChamada}>A gente vai até você</p>
            <p className={s.faseDescricao}>
              Sem fila e sem sair de casa: a equipe leva as vacinas em caixa térmica com temperatura controlada, no dia e horário que você escolher. Para o bebê, a criança, o adulto e o idoso.
            </p>
            <Whats mensagem="Olá! Quero agendar vacinação em casa." nome="domicílio">Quero vacinar em casa</Whats>
          </div>
        </section>

        {/* MAIS PROCURADAS (palavras-chave que o pessoal busca no Google em São Luís) */}
        <section className={s.procuradas} aria-labelledby="t-procuradas">
          <h2 id="t-procuradas" className={s.secaoTitulo}>Vacinas mais procuradas em São Luís</h2>
          <p className={s.secaoSub}>
            Clínica de vacinação particular no Jardim Renascença, com vacinação em casa em {CIDADES.slice(0, -1).join(", ")} e {CIDADES[CIDADES.length - 1]}.
          </p>
          <ul className={s.procuradasGrade}>
            {MAIS_PROCURADAS.map((v) => (
              <li key={v.nome}>
                <a href={`#${v.ancora}`} className={s.procurada}>
                  <span className={s.procuradaIcone} aria-hidden>{v.nome.replace(/^Vacinas? (da |do |contra )?/i, "").charAt(0).toUpperCase()}</span>
                  <span>
                    <strong>{v.nome} em São Luís</strong>
                    <small>{v.para}</small>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* CALENDÁRIOS OFICIAIS DA SBIm (08/12, pedido do master: "acho importante essas informações estarem
            na página principal de vacinação"). Só o link para o PDF oficial: o conteúdo é da SBIm. */}
        <section className={s.sbim} aria-labelledby="t-sbim">
          <p className={s.sbimEtiqueta}>Fonte oficial</p>
          <h2 id="t-sbim" className={s.secaoTitulo}>Os calendários que seguimos</h2>
          <p className={s.secaoSub}>A Enfermagem monta o calendário de cada pessoa a partir das recomendações da Sociedade Brasileira de Imunizações (SBIm) e do Ministério da Saúde. Consulte os documentos oficiais:</p>
          <ul className={s.sbimGrade}>
            {CALENDARIOS_SBIM.map((c) => (
              <li key={c.titulo}>
                <a href={c.url} target="_blank" rel="noopener noreferrer" className={s.sbimCartao}>
                  <span className={s.sbimSigla} aria-hidden>{c.sigla}</span>
                  <span className={s.sbimTexto}>
                    <strong>{c.titulo}</strong>
                    <small>{c.para}</small>
                  </span>
                  <span className={s.sbimAbrir}>Abrir PDF da SBIm</span>
                </a>
              </li>
            ))}
          </ul>
          <p className={s.sbimNota}>Tem uma condição especial de saúde (diabetes, câncer, HIV, doença do pulmão, transplante, gestação de risco)? A SBIm tem calendários próprios e a nossa Enfermagem confere com você qual é o seu.</p>
        </section>

        {/* PERGUNTAS */}
        <section className={s.perguntas} aria-labelledby="t-perguntas">
          <h2 id="t-perguntas" className={s.secaoTitulo}>Perguntas frequentes</h2>
          <Perguntas itens={PERGUNTAS} />
        </section>

        {/* CHAMADA FINAL */}
        <section className={s.final} aria-labelledby="t-final">
          <h2 id="t-final">Vamos colocar a família toda em dia?</h2>
          <p>Mande uma foto da caderneta pelo WhatsApp. A equipe confere e explica o que falta para cada um.</p>
          <Whats mensagem={MENSAGEM_GERAL} nome="final" className={s.botaoBranco}>Quero falar com a equipe</Whats>
          <small className={s.ressalva}>
            A indicação de cada vacina depende de avaliação profissional e segue os calendários da SBIm e do Ministério da Saúde.
          </small>
        </section>
      </main>

      <footer className={s.rodape}>
        <p><strong>{BRAND.name}</strong> · {BRAND.street}, {BRAND.city}/{BRAND.state}</p>
        <p><Link href="/politica-de-privacidade">Política de privacidade</Link> · <Link href="/">Site da Vittalis</Link></p>
      </footer>

      <Flutuantes
        fases={FASES.map((f) => ({ id: f.id, rotulo: f.rotulo, icone: f.icone }))}
        mensagem={MENSAGEM_GERAL}
        slug={SLUG}
        nomeCampanha={`${NOME}: botão flutuante`}
      />

      <div className={s.barraWhats}>
        <Whats mensagem={MENSAGEM_GERAL} nome="barra" className={s.barraBotao}>Quero montar meu plano vacinal</Whats>
      </div>
    </div>
    </LojaProvider>
  );
}
