import Image from "next/image"
import {
  Shield,
  BarChart3,
  Percent,
  FileText,
  Building2,
  Zap,
  ArrowRight,
  ArrowUpRight,
  Plus,
} from "lucide-react"
import { SiteNav } from "./components/SiteNav"
import { WhatsAppButton } from "./components/WhatsAppButton"
import { Footer } from "./components/Footer"
import { LeadForm } from "./components/LeadForm"
import { Reveal } from "./components/Reveal"

const benefits = [
  {
    icon: BarChart3,
    title: "Economia comprovada",
    body: "Reduza até 35% dos custos contratando energia diretamente com fornecedores, a partir de uma análise personalizada do seu perfil de consumo.",
  },
  {
    icon: Shield,
    title: "Previsibilidade",
    body: "Controle total sobre contratos de 3 a 5 anos. Melhor planejamento financeiro com preços travados a longo prazo.",
  },
  {
    icon: FileText,
    title: "Energia certificada",
    body: "Proveniente de fontes renováveis com certificado I-REC. Melhore seus indicadores ESG e reduza emissões de gases de efeito estufa.",
  },
  {
    icon: Percent,
    title: "Desconto na TUSD",
    body: "Aproveite incentivos fiscais e regulatórios do Mercado Livre, com descontos especiais para fontes incentivadas.",
  },
]

const steps = [
  ["Análise de viabilidade", "Avaliação técnica e econômica do caso, incluindo consumo e demanda."],
  ["Escolha do modelo", "Definição entre Varejista (mais simples) ou Atacadista (mais controle)."],
  ["Contratação", "Negociação e assinatura do contrato de energia, de 3 a 5 anos."],
  ["Adequação técnica", "Implementação do sistema de medição e faturamento (SMF)."],
  ["Habilitação", "Processo junto à CCEE, quando no modelo Atacadista."],
  ["Migração", "Transição para o Mercado Livre com suporte especializado."],
]

const faqs = [
  [
    "Quais são os pré-requisitos para migrar?",
    "É necessário estar conectado em média ou alta tensão, com consumo mensal mínimo de R$ 5.000, estar adimplente com a distribuidora e não estar em processo de recuperação judicial.",
  ],
  [
    "Qual a diferença entre Varejista e Atacadista?",
    "No modelo Varejista, uma comercializadora representa o cliente (mais simples). No Atacadista, o cliente se torna agente da CCEE — mais controle, porém mais burocracia.",
  ],
  [
    "Quanto tempo leva o processo?",
    "O processo completo pode levar alguns meses, incluindo viabilidade, adequações técnicas e processo na CCEE. É necessário aviso de 180 dias de antecedência para migração.",
  ],
]

const ticker = ["ENERGIA LIVRE", "−35% NA CONTA", "CERTIFICADO I-REC", "CONTRATOS 3–5 ANOS", "SUPORTE DEDICADO", "ESG +"]

export default function Home() {
  return (
    <>
      <SiteNav />

      <main id="top" className="relative z-10">
        {/* ============================ HERO ============================ */}
        <section className="wrap grid grid-cols-1 items-center gap-12 py-16 md:grid-cols-12 md:py-24">
          <div className="md:col-span-7">
            <p className="eyebrow animate-rise text-forest-300" style={{ animationDelay: "0ms" }}>
              <span className="text-forest">01</span> — Mercado Livre de Energia
            </p>
            <h1
              className="display animate-rise mt-6 text-[2.7rem] text-forest sm:text-6xl md:text-[4.6rem]"
              style={{ animationDelay: "90ms" }}
            >
              Sua empresa pode pagar{" "}
              <span className="highlight-lime">até 35% menos</span> na conta de luz.
            </h1>
            <p
              className="animate-rise mt-8 max-w-xl text-pretty text-lg text-forest/75"
              style={{ animationDelay: "180ms" }}
            >
              Para contas acima de R$ 5.000/mês. A Neoenergia conduz todo o processo — do estudo de
              viabilidade à contratação — com segurança regulatória, previsibilidade e energia limpa
              certificada.
            </p>
            <div className="animate-rise mt-10 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "270ms" }}>
              <a href="#contato" className="btn btn-ink justify-center">
                Falar com um especialista <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#beneficios" className="btn btn-ghost justify-center">
                Ver benefícios
              </a>
            </div>

            {/* metering data strip */}
            <div
              className="animate-rise mt-14 grid grid-cols-3 gap-px overflow-hidden rounded-sm border border-[var(--line)] bg-[var(--line)]"
              style={{ animationDelay: "360ms" }}
            >
              {[
                ["35%", "redução máx."],
                ["3–5", "anos contrato"],
                ["93%", "satisfação"],
              ].map(([n, l]) => (
                <div key={l} className="bg-paper px-5 py-6">
                  <div className="display text-4xl text-forest">{n}</div>
                  <div className="eyebrow mt-2 text-forest-300">{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* hero photograph */}
          <div
            className="animate-rise relative md:col-span-5"
            style={{ animationDelay: "240ms" }}
          >
            <div className="relative h-[420px] w-full overflow-hidden rounded-sm border border-[var(--line-strong)] md:h-[520px]">
              <Image
                src="/hero-solar.webp"
                alt="Vista aérea de telhado industrial coberto por painéis solares ao entardecer"
                fill
                priority
                sizes="(min-width: 768px) 42vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent" />
              <span className="eyebrow absolute left-4 top-4 text-lime">usina solar / em operação</span>
            </div>
            {/* floating readout card */}
            <div className="absolute -bottom-6 -left-6 hidden rounded-sm border border-[var(--line)] bg-paper p-5 shadow-[10px_10px_0_-3px_rgba(10,59,29,0.1)] sm:block">
              <div className="eyebrow text-forest-300">economia estimada / mês</div>
              <div className="display mt-1 text-3xl text-forest">R$ 45.000</div>
            </div>
          </div>
        </section>

        {/* ============================ TICKER ============================ */}
        <div className="relative z-10 border-y border-[var(--line-dark)] bg-ink py-4">
          <div className="marquee-track">
            {[0, 1].map((rep) => (
              <div key={rep} className="flex shrink-0 items-center" aria-hidden={rep === 1}>
                {ticker.map((t, i) => (
                  <span key={`${rep}-${i}`} className="mono flex items-center text-sm uppercase tracking-[0.18em] text-paper">
                    <span className="px-8">{t}</span>
                    <span className="text-lime">◆</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* ============================ PÚBLICO-ALVO ============================ */}
        <section id="publico-alvo" className="wrap py-24">
          <SectionHead index="02" kicker="Para quem é" title="O Mercado Livre é para empresas que medem cada real." />
          <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-[var(--line)] bg-[var(--line)] md:grid-cols-2">
            <Reveal className="bg-paper p-10">
              <Building2 className="h-7 w-7 text-forest" />
              <h3 className="display mt-5 text-3xl text-forest">Perfil ideal</h3>
              <ul className="mt-6 space-y-4">
                <Bullet>Empresas com contas acima de R$ 5.000/mês</Bullet>
                <Bullet>Consumidores em média ou alta tensão</Bullet>
                <Bullet>Adimplentes com a distribuidora</Bullet>
              </ul>
            </Reveal>
            <Reveal className="bg-paper p-10" delay={120}>
              <Zap className="h-7 w-7 text-forest" />
              <h3 className="display mt-5 text-3xl text-forest">Objetivos</h3>
              <ul className="mt-6 space-y-4">
                <Bullet>Redução de custos operacionais</Bullet>
                <Bullet>Previsibilidade financeira</Bullet>
                <Bullet>Certificação de energia renovável (I-REC)</Bullet>
              </ul>
            </Reveal>
          </div>
        </section>

        {/* ============================ BENEFÍCIOS ============================ */}
        <section id="beneficios" className="bg-paper-2/60">
          <div className="wrap py-24">
            <SectionHead index="03" kicker="Benefícios" title="Vantagens estratégicas, não promessas." />
            <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2">
              {benefits.map((b, i) => (
                <Reveal key={b.title} as="article" delay={i * 90}>
                  <article className="card-edit flex h-full flex-col gap-5 p-9">
                    <div className="flex items-start justify-between">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-forest text-lime">
                        <b.icon className="h-6 w-6" />
                      </div>
                      <span className="index">0{i + 1}</span>
                    </div>
                    <h3 className="display text-2xl text-forest">{b.title}</h3>
                    <p className="text-pretty text-forest/70">{b.body}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ============================ BANNER TRANSMISSÃO ============================ */}
        <section className="relative z-10 h-[58vh] min-h-[400px] w-full overflow-hidden">
          <Image
            src="/transmissao.webp"
            alt="Torre de transmissão entre colinas verdes ao amanhecer"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/45 to-transparent" />
          <div className="wrap relative flex h-full flex-col justify-end pb-14">
            <p className="eyebrow text-lime">Infraestrutura</p>
            <h2 className="display mt-4 max-w-2xl text-4xl text-paper md:text-6xl">
              Da geração à sua fábrica, uma só companhia.
            </h2>
            <p className="mono mt-5 text-sm uppercase tracking-[0.18em] text-paper/80">
              Geração · Transmissão · Distribuição · Comercialização
            </p>
          </div>
        </section>

        {/* ============================ PROCESSO ============================ */}
        <section id="processo" className="wrap py-24">
          <SectionHead index="04" kicker="Processo" title="Seis etapas, conduzidas de ponta a ponta." />
          <div className="mt-16 border-t border-[var(--line)]">
            {steps.map(([title, body], i) => (
              <Reveal key={title} delay={i * 60}>
                <div className="group grid grid-cols-1 items-baseline gap-4 border-b border-[var(--line)] py-7 transition-colors hover:bg-paper-2/50 md:grid-cols-12">
                  <div className="mono col-span-1 text-2xl text-forest-300 md:col-span-2">
                    0{i + 1}
                  </div>
                  <h3 className="col-span-1 text-xl font-medium text-forest md:col-span-4">{title}</h3>
                  <p className="col-span-1 text-forest/70 md:col-span-6">{body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ============================ MODELOS ============================ */}
        <section id="modelos" className="wrap py-24">
          <SectionHead index="05" kicker="Modelos" title="Dois caminhos. Você escolhe o controle." />
          <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="card-edit h-full p-10">
                <span className="eyebrow text-forest-300">opção A</span>
                <h3 className="display mt-3 text-4xl text-forest">Varejista</h3>
                <p className="mt-3 text-forest/70">Representação pela comercializadora. O caminho mais direto.</p>
                <ul className="mt-8 space-y-4">
                  <Bullet>Processo mais simples</Bullet>
                  <Bullet>Sem necessidade de adesão à CCEE</Bullet>
                  <Bullet>Pagamento apenas da energia consumida</Bullet>
                </ul>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="h-full rounded-sm border border-lime/30 bg-ink p-10 text-paper">
                <span className="eyebrow text-lime">opção B</span>
                <h3 className="display mt-3 text-4xl text-paper">Atacadista</h3>
                <p className="mt-3 text-moss">Adesão direta à CCEE. Máximo controle sobre seus contratos.</p>
                <ul className="mt-8 space-y-4">
                  <BulletDark>Maior controle sobre contratos</BulletDark>
                  <BulletDark>Participação na liquidação financeira</BulletDark>
                  <BulletDark>Contratação de volume fixo de energia</BulletDark>
                </ul>
              </div>
            </Reveal>
          </div>

          {/* diferenciais inline */}
          <Reveal className="mt-6">
            <div className="grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-[var(--line)] bg-[var(--line)] md:grid-cols-2">
              <div className="bg-paper p-10">
                <h3 className="display text-2xl text-forest">Grupo forte e completo</h3>
                <p className="mt-3 text-forest/70">
                  Atuamos em todo o segmento: Geração → Transmissão → Distribuição → Comercialização.
                </p>
                <div className="mt-5 flex items-center gap-2 text-forest">
                  <Shield className="h-5 w-5" />
                  <span className="mono text-sm">93% DE SATISFAÇÃO DOS CLIENTES</span>
                </div>
              </div>
              <div className="bg-paper p-10">
                <h3 className="display text-2xl text-forest">Suporte especializado</h3>
                <ul className="mt-4 space-y-3">
                  <Bullet>Monitoramento diário dos dados de medição</Bullet>
                  <Bullet>Estimativa mensal de economia</Bullet>
                  <Bullet>Planejamento energético personalizado</Bullet>
                </ul>
              </div>
            </div>
          </Reveal>
        </section>

        {/* ============================ FORM / CONTATO ============================ */}
        <section id="contato" className="relative z-10 overflow-hidden bg-ink">
          <Image
            src="/malha-dark.webp"
            alt=""
            aria-hidden
            fill
            sizes="100vw"
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/80 to-ink" />
          <div className="wrap relative grid grid-cols-1 gap-16 py-24 lg:grid-cols-2">
            <div>
              <p className="eyebrow text-lime">Fale com um especialista</p>
              <h2 className="display mt-6 text-5xl text-paper md:text-6xl">
                Receba um estudo de viabilidade sem custo.
              </h2>
              <p className="mt-6 max-w-md text-pretty text-moss">
                Preencha os dados e nossa equipe retorna em até 1 dia útil com uma estimativa de
                economia para o seu perfil de consumo.
              </p>

              <div className="mt-12 grid grid-cols-3 gap-px overflow-hidden rounded-sm border border-[var(--line-dark)] bg-[var(--line-dark)]">
                {[
                  ["500+", "empresas migradas"],
                  ["R$ 50M+", "economia gerada"],
                  ["98%", "satisfação"],
                ].map(([n, l]) => (
                  <div key={l} className="bg-ink px-4 py-6">
                    <div className="display text-3xl text-lime">{n}</div>
                    <div className="eyebrow mt-2 text-moss">{l}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-sm border border-[var(--line-dark)] bg-ink-soft p-8 md:p-10">
              <LeadForm />
            </div>
          </div>
        </section>

        {/* ============================ FAQ ============================ */}
        <section id="duvidas" className="wrap py-24">
          <SectionHead index="06" kicker="Dúvidas frequentes" title="O que as empresas perguntam antes de migrar." />
          <div className="mt-14 border-t border-[var(--line)]">
            {faqs.map(([q, a], i) => (
              <details key={i} className="group border-b border-[var(--line)] py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6">
                  <span className="flex items-baseline gap-4">
                    <span className="mono text-sm text-forest-300">0{i + 1}</span>
                    <span className="text-xl font-medium text-forest">{q}</span>
                  </span>
                  <Plus className="h-5 w-5 shrink-0 text-forest transition-transform duration-300 group-open:rotate-45" />
                </summary>
                <p className="mt-4 max-w-2xl pl-9 text-pretty text-forest/70">{a}</p>
              </details>
            ))}
          </div>

          <Reveal className="mt-16">
            <a
              href="#contato"
              className="group relative flex items-center justify-between overflow-hidden rounded-sm p-8 text-paper md:p-12"
            >
              <Image
                src="/paisagem-torres.webp"
                alt=""
                aria-hidden
                fill
                sizes="(min-width: 1200px) 1120px, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/60 to-ink/30" />
              <span className="relative display text-3xl md:text-5xl">Pronto para reduzir sua conta?</span>
              <ArrowUpRight className="relative h-8 w-8 shrink-0 text-lime transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
          </Reveal>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  )
}

/* ---------- small presentational helpers ---------- */

function SectionHead({ index, kicker, title }: { index: string; kicker: string; title: string }) {
  return (
    <Reveal>
      <div className="max-w-3xl">
        <p className="eyebrow text-forest-300">
          <span className="text-forest">{index}</span> — {kicker}
        </p>
        <h2 className="display mt-5 text-4xl text-forest md:text-5xl">{title}</h2>
      </div>
    </Reveal>
  )
}

function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3 text-forest/80">
      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lime-deep" />
      <span>{children}</span>
    </li>
  )
}

function BulletDark({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3 text-paper/85">
      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lime" />
      <span>{children}</span>
    </li>
  )
}
