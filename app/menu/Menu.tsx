import Image from "next/image";
import { WHATSAPP_NUMERO, WHATSAPP_TERAPIAS, SITE_URL } from "@/lib/config/contato";
import s from "./menu.module.css";

// Cada área abre o WhatsApp com a mensagem pronta do tema, como nos anúncios:
// assim a atendente identifica a origem e os leads de plano do bebê não se
// misturam com os de vacina de adulto.
function wpp(numero: string, texto: string) {
  return `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
}

const IconeWhats = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.7 4.8-1.3A10 10 0 1 0 12 2Zm5.4 14c-.2.6-1.2 1.2-1.7 1.2-.5.1-1 .1-1.6-.1-.4-.1-.9-.3-1.5-.6-2.6-1.1-4.3-3.7-4.4-3.9-.1-.2-1-1.3-1-2.6 0-1.2.6-1.8.9-2.1.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 1.9c.1.2 0 .4 0 .5l-.3.4-.3.3c-.1.1-.2.3 0 .5.1.3.6 1.1 1.4 1.8 1 .8 1.7 1.1 2 1.2.2.1.4.1.5-.1l.8-.9c.2-.2.3-.2.5-.1l1.9.9c.2.1.4.2.4.3.1.1.1.6-.2 1.2Z" />
  </svg>
);

type Ponto = { icone: React.ReactNode; texto: string };

type Area = {
  slug: string;
  titulo: string;
  selo: string;
  descricao: React.ReactNode;
  foto: string;
  alt: string;
  emblema: React.ReactNode;
  pontos: Ponto[];
  botao: string;
  href: string;
};

const IconeAgenda = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
    <path d="M7.5 3v3M16.5 3v3M3.5 10h17" />
    <path d="m9.5 15 2 2 3.5-3.5" />
  </svg>
);
const IconeCasa = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="m3 10 9-7 9 7" />
    <path d="M5 9v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9" />
  </svg>
);
const IconeEscudo = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 3 5 6v6c0 4.2 2.9 7.6 7 9 4.1-1.4 7-4.8 7-9V6Z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);
const IconeRelogio = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7v5.5l3.5 2" />
  </svg>
);
const IconeEquipe = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="9" cy="8" r="3" />
    <circle cx="17" cy="9.5" r="2.4" />
    <path d="M3.5 19c.6-3 2.8-4.6 5.5-4.6S14 16 14.5 19" />
    <path d="M16 14.4c2 .3 3.6 1.7 4.2 4" />
  </svg>
);
const IconeFicha = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <rect x="4" y="3" width="16" height="18" rx="2.5" />
    <path d="M8 8h8M8 12h8M8 16h5" />
  </svg>
);
const IconeCoracao = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 21s-7-4.5-7-10a4.2 4.2 0 0 1 7-3.1A4.2 4.2 0 0 1 19 11c0 5.5-7 10-7 10Z" />
  </svg>
);
const IconeEvolucao = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M3 17l5-5 3.5 3.5L21 6" />
    <path d="M16 6h5v5" />
  </svg>
);
const IconePessoa = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="8" r="3.4" />
    <path d="M4.5 20c.8-3.8 3.7-6 7.5-6s6.7 2.2 7.5 6" />
  </svg>
);
const IconeMonitor = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <rect x="3" y="4.5" width="18" height="12" rx="2" />
    <path d="M8 20h8M12 16.5V20" />
    <path d="M6.5 11h2l1.5-3 2 6 1.5-3h3" />
  </svg>
);
const IconeSorriso = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="8.5" />
    <path d="M8.5 13s1.3 1.8 3.5 1.8S15.5 13 15.5 13" />
    <path d="M9.5 9.5h.01M14.5 9.5h.01" />
  </svg>
);

const AREAS: Area[] = [
  {
    slug: "vacinacao",
    titulo: "Vacinação",
    selo: "Na clínica ou em casa",
    descricao: (
      <>
        Vacinas importadas, no calendário da <b>SBIm</b>. Com hora marcada, sem fila.
      </>
    ),
    foto: "/images/menu/vacinacao.jpg",
    alt: "Mãe com o bebê no colo atendida pela equipe da Vittalis Saúde",
    emblema: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M9 3h6M12 3v4" />
        <path d="M8 7h8l1 10a3 3 0 0 1-3 3h-4a3 3 0 0 1-3-3Z" />
        <path d="M7.5 13h9" />
      </svg>
    ),
    pontos: [
      { icone: IconeAgenda, texto: "Agendamento rápido" },
      { icone: IconeCasa, texto: "Na clínica ou em casa" },
      { icone: IconeEscudo, texto: "Segurança e qualidade" },
      { icone: IconeRelogio, texto: "No seu melhor horário" },
    ],
    botao: "Quero falar sobre Vacinação",
    href: wpp(WHATSAPP_NUMERO, "Olá, quero saber mais sobre vacinas e planos vacinais"),
  },
  {
    slug: "terapias",
    titulo: "Terapias",
    selo: "Equipe multidisciplinar",
    descricao: (
      <>
        Psicologia ABA, Psicologia Infantil, Fonoaudiologia, Terapia Ocupacional, Psicopedagogia,
        Psicomotricidade, Neuropsicologia, Fisioterapia e Nutrição.
      </>
    ),
    foto: "/images/menu/terapias.jpg",
    alt: "Terapeuta da Vittalis Saúde em sessão com uma criança",
    emblema: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 4.5V2M12 22v-2.5M19.5 12H22M2 12h2.5" />
        <path d="m17.3 6.7 1.8-1.8M4.9 19.1l1.8-1.8M17.3 17.3l1.8 1.8M4.9 4.9l1.8 1.8" />
      </svg>
    ),
    pontos: [
      { icone: IconeEquipe, texto: "Equipe multidisciplinar" },
      { icone: IconeFicha, texto: "Avaliação individual" },
      { icone: IconeCoracao, texto: "Ambiente acolhedor" },
      { icone: IconeEvolucao, texto: "Acompanhamento contínuo" },
    ],
    botao: "Quero falar sobre Terapias",
    href: wpp(WHATSAPP_TERAPIAS, "Olá, quero saber mais sobre as terapias"),
  },
  {
    slug: "consultas",
    titulo: "Consultas",
    selo: "Uma hora de atendimento",
    descricao: <>Pediatria, Neuropediatria, Ginecologia, Dermatologia e outras especialidades.</>,
    foto: "/images/menu/consultas.jpg",
    alt: "Pediatra da Vittalis Saúde atendendo um bebê",
    emblema: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7.5 3v3M16.5 3v3" />
        <rect x="3.5" y="5.5" width="17" height="15" rx="2.5" />
        <path d="M3.5 10h17" />
        <path d="M12 13v4M10 15h4" />
      </svg>
    ),
    pontos: [
      { icone: IconeRelogio, texto: "Uma hora de consulta" },
      { icone: IconePessoa, texto: "Atendimento particular" },
      { icone: IconeEscudo, texto: "Médicos especialistas" },
      { icone: IconeAgenda, texto: "Com hora marcada" },
    ],
    botao: "Quero agendar uma Consulta",
    href: wpp(WHATSAPP_TERAPIAS, "Olá, quero agendar uma consulta"),
  },
  {
    slug: "neurofeedback",
    titulo: "Neurofeedback",
    selo: "Treinamento assistido",
    descricao: <>Tecnologia que trabalha a autorregulação, conforme avaliação profissional.</>,
    foto: "/images/menu/neurofeedback.jpg",
    alt: "Sessão de neurofeedback na Vittalis Saúde",
    emblema: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 4a4 4 0 0 0-4 4v1a3 3 0 0 0 0 6v1a4 4 0 0 0 8 0v-1a3 3 0 0 0 0-6V8a4 4 0 0 0-4-4Z" />
        <path d="M12 8v8" />
      </svg>
    ),
    pontos: [
      { icone: IconeMonitor, texto: "Tecnologia dedicada" },
      { icone: IconeFicha, texto: "Avaliação profissional" },
      { icone: IconeSorriso, texto: "Sessões acompanhadas" },
      { icone: IconeCoracao, texto: "Ambiente tranquilo" },
    ],
    botao: "Quero falar sobre Neurofeedback",
    href: wpp(WHATSAPP_TERAPIAS, "Olá, quero saber mais sobre o Neurofeedback"),
  },
];

const MAPA =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent("Vittalis Saúde Av. Coronel Colares Moreira 3 Jardim Renascença São Luís MA");

export function Menu() {
  return (
    <div className={s.pagina}>
      <header className={s.topo}>
        <div className={s.marca}>
          <Image
            src="/images/logo-vertical-branco.png"
            alt="Vittalis Saúde"
            width={320}
            height={97}
            priority
          />
        </div>

        <div className={s.chamada}>
          <p className={s.desde}>Cuidando de você desde 2019</p>
          <p className={s.lema}>Clínica de Vacinação, Terapias e Consultas</p>
          <h1>
            O cuidado da sua família
            <br />
            começa <em>aqui</em>
          </h1>
          <div className={s.fio} />
        </div>

        <span className={s.fecho} />
      </header>

      <main className={s.areas}>
        {AREAS.map((area, i) => (
          <article key={area.slug} className={s.card}>
            <div className={s.foto}>
              <Image
                src={area.foto}
                alt={area.alt}
                width={1200}
                height={800}
                priority={i === 0}
                sizes="(min-width: 1080px) 480px, (min-width: 760px) 50vw, 100vw"
              />
              <div className={s.vinheta} />
            </div>

            <div className={s.corpo}>
              <span className={s.emblema}>{area.emblema}</span>
              <h2>{area.titulo}</h2>
              <span className={s.selo}>{area.selo}</span>
              <p>{area.descricao}</p>

              <ul className={s.pontos}>
                {area.pontos.map((ponto) => (
                  <li key={ponto.texto}>
                    {ponto.icone}
                    {ponto.texto}
                  </li>
                ))}
              </ul>

              <a className={s.acao} href={area.href}>
                <IconeWhats />
                {area.botao}
              </a>
            </div>
          </article>
        ))}
      </main>

      <section className={s.extras}>
        <h3>Outras informações</h3>
        <div className={s.links}>
          <a href={SITE_URL}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path d="M3 12h18M12 3c2.5 2.7 2.5 15.3 0 18M12 3c-2.5 2.7-2.5 15.3 0 18" />
            </svg>
            Nosso site
          </a>
          <a href={MAPA}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" />
              <circle cx="12" cy="10" r="2.6" />
            </svg>
            Como chegar
          </a>
          <a href="https://www.instagram.com/vittalissaudeslz">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
            </svg>
            Instagram
          </a>
          <a href={wpp(WHATSAPP_NUMERO, "Olá, quero outras informações sobre a Vittalis")}>
            <IconeWhats />
            Falar com a Vittalis
          </a>
        </div>
      </section>

      <footer className={s.rodape}>
        <Image
          className={s.marcaRodape}
          src="/images/logo-vertical-branco.png"
          alt="Vittalis Saúde"
          width={320}
          height={97}
        />
        <a className={s.site} href={SITE_URL}>
          vittalissaude.com.br
        </a>
        <p className={s.endereco}>
          <b>Onde estamos</b>
          Ed. Business Center Renascença
          <br />
          Av. Coronel Colares Moreira, nº 3 — Salas 36 e 37
          <br />
          Jardim Renascença, São Luís/MA — CEP 65075-441
        </p>
        <p className={s.aviso}>
          A indicação de cada vacina, exame ou tratamento depende de avaliação profissional.
        </p>
      </footer>
    </div>
  );
}
