import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  AtSign,
  Building2,
  Camera,
  CheckCircle2,
  ChevronDown,
  Compass,
  FileCheck2,
  Handshake,
  Home as HomeIcon,
  KeyRound,
  MapPinned,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { ContactCta } from "@/components/ContactCta";
import { DemoNotice } from "@/components/DemoNotice";
import { JsonLd } from "@/lib/json-ld";
import { PropertyCard } from "@/components/PropertyCard";
import { isDemoMode } from "@/config/server";
import { siteConfig } from "@/config/site";
import { getProperties } from "@/data/properties";
import {
  AnimatedSection,
  Reveal,
  StaggerContainer,
  StaggerItem,
  SplitTextReveal,
} from "@/components/animations";

const localIntents = [
  {
    eyebrow: "Ponta Negra",
    title: "Apartamentos e imóveis de alto padrão",
    text: "Receba opções alinhadas ao seu momento, com disponibilidade confirmada no atendimento.",
    message:
      "Olá, Sidney. Procuro apartamentos ou imóveis de alto padrão na Ponta Negra, em Manaus.",
  },
  {
    eyebrow: "Adrianópolis",
    title: "Localização, conforto e praticidade",
    text: "Converse sobre o perfil desejado antes de analisar as opções disponíveis.",
    message:
      "Olá, Sidney. Gostaria de conhecer opções de imóveis no Adrianópolis, em Manaus.",
  },
  {
    eyebrow: "Manaus",
    title: "Casas em condomínio fechado",
    text: "Informe bairro, quantidade de quartos e prioridades para iniciar uma busca contextualizada.",
    message:
      "Olá, Sidney. Procuro uma casa em condomínio fechado em Manaus.",
  },
];

const faqs = [
  {
    question: "Como recebo opções de imóveis disponíveis?",
    answer:
      "Conte a Sidney o tipo de imóvel, a região de interesse e o objetivo da busca. As opções, valores e condições são confirmados diretamente no atendimento.",
  },
  {
    question: "Posso anunciar um imóvel pelo site?",
    answer:
      "Sim. A página Anunciar imóvel reúne as informações iniciais para Sidney avaliar o contexto e orientar os próximos passos.",
  },
  {
    question: "Os preços e imóveis do ambiente demonstrativo são reais?",
    answer:
      "Não. Enquanto o modo demonstrativo estiver ativo, cartões, imagens, localizações e valores servem apenas para validar a interface e não representam ofertas comerciais.",
  },
  {
    question: "Quais regiões de Manaus são atendidas?",
    answer:
      "O atendimento é voltado a Manaus. A disponibilidade por bairro e perfil de imóvel deve ser consultada diretamente com Sidney.",
  },
];

export default async function Home() {
  const properties = await getProperties();
  const featured = properties.filter((property) => property.featured).slice(0, 3);

  const agentSchema = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: siteConfig.name,
    url: siteConfig.siteUrl,
    description: siteConfig.description,
    areaServed: {
      "@type": "City",
      name: "Manaus",
    },
    sameAs: [siteConfig.instagramUrl],
    employee: {
      "@type": "Person",
      name: siteConfig.professionalName,
      identifier: siteConfig.creci,
    },
  };

  return (
    <>
      <JsonLd data={agentSchema} />
      {isDemoMode && <DemoNotice compact />}

      <section className="hero-grid relative overflow-hidden bg-primary-deep px-4 py-5 text-white md:px-6 md:py-7">
        <div className="hero-shell container relative mx-auto overflow-hidden rounded-[2rem] border border-white/10 px-5 py-20 md:px-10 md:py-28 lg:px-16">
          <StaggerContainer className="relative z-10 grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="max-w-3xl">
              <StaggerItem
                as="p"
                className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold/50 bg-primary-deep/60 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-gold backdrop-blur"
              >
                <MapPinned className="size-4" aria-hidden="true" />
                Imóveis em Manaus
              </StaggerItem>
              <SplitTextReveal
                as="h1"
                className="font-serif text-4xl font-bold leading-[1.02] sm:text-5xl md:text-7xl"
              >
                O endereço certo para o seu próximo capítulo.
              </SplitTextReveal>
              <StaggerItem
                as="p"
                className="mt-7 max-w-2xl text-lg leading-8 text-slate-200"
              >
                Atendimento direto para comprar, vender ou encontrar imóveis de
                médio e alto padrão em Manaus, com informações confirmadas antes
                de cada decisão.
              </StaggerItem>
              <StaggerItem className="mt-10 flex flex-col gap-4 sm:flex-row">
                <ContactCta
                  message="Olá, Sidney. Acessei o site IAMAZONASCS e gostaria de conversar sobre imóveis em Manaus."
                  placement="home_hero"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-4 font-bold text-primary-deep transition duration-300 hover:-translate-y-1 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  Conversar agora
                  <ArrowRight
                    className="size-5 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </ContactCta>
                <Link
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/55 px-7 py-4 font-bold text-white transition duration-300 hover:-translate-y-1 hover:bg-white hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  <AtSign className="size-5" aria-hidden="true" />
                  Ver Instagram
                </Link>
              </StaggerItem>
            </div>

            <Reveal
              as="aside"
              delay={350}
              className="property-orbit relative mx-auto min-h-[430px] w-full max-w-xl"
              aria-label="Caminhos de atendimento"
            >
              <div className="absolute inset-6 rounded-full border border-white/10" />
              <div className="absolute inset-16 rounded-full border border-gold/20" />
              <div className="property-orbit-glow absolute inset-24 rounded-full bg-gold/15 blur-3xl" />

              <div className="floating-property-card absolute left-0 top-8 w-[74%] rounded-[1.75rem] border border-white/15 bg-white/10 p-6 shadow-2xl backdrop-blur-xl">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold">
                  Atendimento consultivo
                </p>
                <p className="mt-4 font-serif text-2xl font-bold">
                  Primeiro, entenda a decisão. Depois, escolha o imóvel.
                </p>
                <div className="mt-6 flex items-center gap-3 text-sm text-slate-200">
                  <ShieldCheck className="size-5 text-gold" aria-hidden="true" />
                  Dados confirmados no contato direto
                </div>
              </div>

              <div className="floating-property-card floating-property-card-secondary absolute bottom-8 right-0 w-[68%] rounded-[1.75rem] border border-primary/10 bg-surface p-6 text-primary shadow-2xl">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-primary px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-white">
                    Manaus
                  </span>
                  <Compass className="size-6 text-gold" aria-hidden="true" />
                </div>
                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-white p-4">
                    <KeyRound className="size-5 text-gold" aria-hidden="true" />
                    <p className="mt-2 text-sm font-bold">Quero comprar</p>
                  </div>
                  <div className="rounded-2xl bg-white p-4">
                    <HomeIcon className="size-5 text-gold" aria-hidden="true" />
                    <p className="mt-2 text-sm font-bold">Quero vender</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </StaggerContainer>
        </div>
      </section>

      <AnimatedSection
        className="bg-surface py-20 md:py-28"
        aria-labelledby="destaques-heading"
      >
        <div className="container mx-auto px-4">
          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-gold">
                Oportunidades selecionadas
              </p>
              <h2
                id="destaques-heading"
                className="mt-3 max-w-3xl font-serif text-4xl font-bold leading-tight text-primary md:text-5xl"
              >
                {isDemoMode
                  ? "Uma prévia da experiência do catálogo"
                  : "Escolhas curadas para começar sua busca"}
              </h2>
              <p className="mt-5 max-w-2xl leading-7 text-text-muted">
                {isDemoMode
                  ? "Os cartões validam layout e navegação. Nenhum deles representa uma oferta real."
                  : "Confira opções selecionadas e confirme condições diretamente com Sidney."}
              </p>
            </div>
            <Link
              href="/imoveis"
              className="group inline-flex items-center gap-2 font-bold text-primary underline-offset-4 hover:underline"
            >
              Ver catálogo completo
              <ArrowUpRight
                className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          {featured.length ? (
            <StaggerContainer className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
              {featured.map((property) => (
                <StaggerItem key={property.slug} className="motion-lift">
                  <PropertyCard property={property} headingLevel={3} />
                </StaggerItem>
              ))}
            </StaggerContainer>
          ) : (
            <div className="rounded-[2rem] border border-slate-200 bg-white p-8 md:p-12">
              <h3 className="font-serif text-2xl font-bold text-primary">
                Nosso catálogo está sendo atualizado
              </h3>
              <p className="mt-3 max-w-2xl text-text-muted">
                Fale diretamente com Sidney para receber opções de imóveis
                disponíveis em Manaus.
              </p>
              <ContactCta
                message="Olá, Sidney. Gostaria de receber opções de imóveis disponíveis em Manaus."
                placement="home_empty_state"
                className="mt-6 inline-flex rounded-full bg-primary px-6 py-3 font-bold text-white"
              >
                Consultar opções
              </ContactCta>
            </div>
          )}
        </div>
      </AnimatedSection>

      <AnimatedSection
        className="bg-white py-20 md:py-28"
        aria-labelledby="caminhos-heading"
      >
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-gold">
              Comprar e vender
            </p>
            <h2
              id="caminhos-heading"
              className="mt-3 font-serif text-4xl font-bold text-primary md:text-5xl"
            >
              Dois caminhos de entrada,{" "}
              <span className="text-primary/45">uma conversa direta.</span>
            </h2>
          </div>

          <StaggerContainer className="mt-12 grid gap-6 lg:grid-cols-2">
            <StaggerItem
              as="article"
              className="funnel-card group relative overflow-hidden rounded-[2rem] bg-primary p-8 text-white md:p-10"
            >
              <div className="absolute -right-16 -top-16 size-56 rounded-full border border-white/10 transition-transform duration-700 group-hover:scale-125" />
              <div className="relative">
                <KeyRound className="size-9 text-gold" aria-hidden="true" />
                <p className="mt-8 text-xs font-bold uppercase tracking-[0.18em] text-gold">
                  Quero comprar
                </p>
                <h3 className="mt-3 font-serif text-3xl font-bold">
                  Encontre opções alinhadas ao seu momento.
                </h3>
                <ul className="mt-7 space-y-3 text-slate-200">
                  {[
                    "Busca orientada por região e tipo de imóvel",
                    "Informações essenciais antes da visita",
                    "Contato com a oportunidade identificada",
                  ].map((item) => (
                    <li key={item} className="flex gap-3">
                      <CheckCircle2
                        className="mt-0.5 size-5 shrink-0 text-gold"
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/imoveis"
                  className="mt-9 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-primary transition hover:bg-gold"
                >
                  Ver oportunidades
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </StaggerItem>

            <StaggerItem
              as="article"
              className="funnel-card group relative overflow-hidden rounded-[2rem] bg-[#80613a] p-8 text-white md:p-10"
            >
              <div className="absolute -bottom-20 -right-16 size-64 rounded-full border border-white/15 transition-transform duration-700 group-hover:scale-125" />
              <div className="relative">
                <HomeIcon className="size-9 text-[#f7dba2]" aria-hidden="true" />
                <p className="mt-8 text-xs font-bold uppercase tracking-[0.18em] text-[#f7dba2]">
                  Quero vender
                </p>
                <h3 className="mt-3 font-serif text-3xl font-bold">
                  Apresente seu imóvel com contexto e segurança.
                </h3>
                <ul className="mt-7 space-y-3 text-white/80">
                  {[
                    "Avaliação inicial das informações",
                    "Orientação para anunciar com clareza",
                    "Estratégia de apresentação e negociação",
                  ].map((item) => (
                    <li key={item} className="flex gap-3">
                      <CheckCircle2
                        className="mt-0.5 size-5 shrink-0 text-[#f7dba2]"
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/vender"
                  className="mt-9 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-[#624a2c] transition hover:bg-[#f7dba2]"
                >
                  Avaliar meu imóvel
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </AnimatedSection>

      <AnimatedSection
        className="local-discovery-section overflow-hidden bg-surface py-20 md:py-28"
        aria-labelledby="regioes-heading"
      >
        <div className="container mx-auto px-4">
          <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">
            <div className="lg:sticky lg:top-32">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-gold">
                Busca local
              </p>
              <h2
                id="regioes-heading"
                className="mt-3 font-serif text-4xl font-bold leading-tight text-primary md:text-5xl"
              >
                Comece pela região ou pelo perfil do imóvel.
              </h2>
              <p className="mt-5 max-w-xl leading-7 text-text-muted">
                Estas entradas ajudam a contextualizar sua busca. A existência
                de ofertas, valores e disponibilidade será sempre confirmada no
                atendimento.
              </p>
            </div>

            <StaggerContainer className="space-y-5">
              {localIntents.map((intent, index) => (
                <StaggerItem
                  key={intent.eyebrow}
                  as="article"
                  className="local-intent-card group relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-7 shadow-sm md:p-9"
                >
                  <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="font-serif text-4xl text-primary/20">
                          0{index + 1}
                        </span>
                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold">
                          {intent.eyebrow}
                        </p>
                      </div>
                      <h3 className="mt-5 font-serif text-2xl font-bold text-primary md:text-3xl">
                        {intent.title}
                      </h3>
                      <p className="mt-3 max-w-2xl leading-7 text-text-muted">
                        {intent.text}
                      </p>
                    </div>
                    <ContactCta
                      message={intent.message}
                      placement={`home_local_intent_${index + 1}`}
                      className="inline-flex size-14 shrink-0 items-center justify-center rounded-full bg-primary text-white transition duration-300 group-hover:-rotate-12 group-hover:bg-gold group-hover:text-primary"
                    >
                      <ArrowUpRight className="size-6" aria-hidden="true" />
                      <span className="sr-only">Consultar {intent.eyebrow}</span>
                    </ContactCta>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection
        className="bg-primary-deep py-20 text-white md:py-28"
        aria-labelledby="instagram-heading"
      >
        <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-gold">
              @iamazonascs
            </p>
            <h2
              id="instagram-heading"
              className="mt-3 font-serif text-4xl font-bold leading-tight md:text-5xl"
            >
              A autoridade das redes{" "}
              <span className="text-white/45">dentro do site.</span>
            </h2>
            <p className="mt-5 max-w-xl leading-8 text-slate-300">
              Bastidores, imóveis e orientações aproximam o atendimento antes
              mesmo da primeira conversa.
            </p>
            <Link
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 font-bold text-primary-deep transition hover:-translate-y-1 hover:bg-white"
            >
              <AtSign className="size-5" aria-hidden="true" />
              Seguir no Instagram
            </Link>
          </div>

          <StaggerContainer className="instagram-card-stack grid gap-4 sm:grid-cols-3">
            {[
              {
                icon: Camera,
                title: "Bastidores",
                text: "Rotina de visitas e negociações.",
              },
              {
                icon: Building2,
                title: "Oportunidades",
                text: "Novidades apresentadas com contexto.",
              },
              {
                icon: Sparkles,
                title: "Orientação",
                text: "Conteúdo para decisões mais claras.",
              },
            ].map(({ icon: Icon, title, text }, index) => (
              <StaggerItem
                key={title}
                as="article"
                className={`instagram-story-card min-h-72 rounded-[1.75rem] border border-white/15 p-6 ${
                  index === 1 ? "sm:translate-y-8" : ""
                }`}
              >
                <Icon className="size-7 text-gold" aria-hidden="true" />
                <div className="mt-28">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold">
                    0{index + 1}
                  </p>
                  <h3 className="mt-2 text-xl font-bold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-300">{text}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </AnimatedSection>

      <AnimatedSection
        className="bg-white py-20 md:py-28"
        aria-labelledby="atendimento-heading"
      >
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-gold">
              Como funciona
            </p>
            <h2
              id="atendimento-heading"
              className="mt-3 font-serif text-4xl font-bold text-primary md:text-5xl"
            >
              Clareza em cada etapa da decisão.
            </h2>
          </div>
          <StaggerContainer className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Compass,
                number: "01",
                title: "Entender o objetivo",
                text: "Compra, venda ou locação começam por uma conversa sobre necessidade, prazo e contexto.",
              },
              {
                icon: FileCheck2,
                number: "02",
                title: "Confirmar informações",
                text: "Preço, disponibilidade e condições são validados antes de qualquer compromisso.",
              },
              {
                icon: Handshake,
                number: "03",
                title: "Conduzir o próximo passo",
                text: "Você recebe orientação clara para avançar com mais segurança no processo.",
              },
            ].map(({ icon: Icon, number, title, text }) => (
              <StaggerItem
                key={title}
                as="article"
                className="process-card rounded-[1.75rem] border border-slate-200 p-7"
              >
                <div className="flex items-center justify-between">
                  <Icon className="size-8 text-gold" aria-hidden="true" />
                  <span className="font-serif text-4xl text-primary/15">{number}</span>
                </div>
                <h3 className="mt-8 text-xl font-bold text-primary">{title}</h3>
                <p className="mt-3 leading-7 text-text-muted">{text}</p>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </AnimatedSection>

      <AnimatedSection
        className="bg-surface py-20 md:py-28"
        aria-labelledby="faq-heading"
      >
        <div className="container mx-auto grid gap-10 px-4 lg:grid-cols-[0.72fr_1.28fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-gold">
              Perguntas frequentes
            </p>
            <h2
              id="faq-heading"
              className="mt-3 font-serif text-4xl font-bold text-primary md:text-5xl"
            >
              Antes de começar a conversa.
            </h2>
            <p className="mt-5 max-w-lg leading-7 text-text-muted">
              Respostas objetivas sobre a experiência atual do portal.
            </p>
          </div>

          <StaggerContainer className="divide-y divide-slate-200 border-y border-slate-200">
            {faqs.map(({ question, answer }) => (
              <StaggerItem key={question}>
                <details className="faq-item group py-2">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-lg py-5 text-left text-lg font-bold text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
                    {question}
                    <ChevronDown
                      className="size-5 shrink-0 transition-transform duration-300 group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="max-w-3xl pb-6 pr-10 leading-7 text-text-muted">
                    {answer}
                  </p>
                </details>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </AnimatedSection>

      <section className="bg-white px-4 pb-5 md:px-6 md:pb-7">
        <div className="container mx-auto overflow-hidden rounded-[2rem] bg-primary px-6 py-14 text-white md:px-12 md:py-16">
          <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold">
                Próximo passo
              </p>
              <h2 className="mt-3 max-w-3xl font-serif text-3xl font-bold md:text-5xl">
                Diga o que você procura. Sidney ajuda a organizar o caminho.
              </h2>
            </div>
            <ContactCta
              message="Olá, Sidney. Gostaria de explicar o que procuro em um imóvel em Manaus."
              placement="home_final_cta"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-4 font-bold text-primary-deep transition hover:-translate-y-1 hover:bg-white"
            >
              <MessageCircle className="size-5" aria-hidden="true" />
              Iniciar conversa
            </ContactCta>
          </div>
        </div>
      </section>
    </>
  );
}
