import { data, Form, Link } from "react-router";

import { Alert } from "~/components/Alert";
import { EmptyState } from "~/components/EmptyState";
import { FormField } from "~/components/FormField";
import { HeroCarousel, type HeroSlide } from "~/components/HeroCarousel";
import {
  ArrowUpRightIcon,
  FileTextIcon,
  InstagramIcon,
  LayersIcon,
  MapPinIcon,
  SparklesIcon,
} from "~/components/Icons";
import { ImageWithFallback } from "~/components/ImageWithFallback";
import { PartnerCarousel } from "~/components/PartnerCarousel";
import { PostCard } from "~/components/PostCard";
import { createApi, withFallback } from "~/lib/api.server";
import { FICAS_EM_ACAO } from "~/lib/editorial";
import { getString } from "~/lib/format";
import { CONTACT_ADDRESS, mapEmbedUrl, resolveSocial, toInstagramEmbedUrl } from "~/lib/site";
import {
  ApiError,
  emptyPage,
  type ContactLeadDto,
  type Page,
  type PostSummaryDto,
} from "~/lib/types";

import type { Route } from "./+types/home";
import { usePublicLayoutData } from "./public-layout";

/* ------------------------------------------------------------------ */
/* Loader — one latest post per category                               */
/* ------------------------------------------------------------------ */

const FEATURED_CATEGORIES = [
  "ultimas-noticias",
  "ficas-em-acao",
  "dicas-ficas",
] as const;

export async function loader({ request }: Route.LoaderArgs) {
  const api = createApi(request);

  const [categoryPages, latestPage] = await Promise.all([
    Promise.all(
      FEATURED_CATEGORIES.map((slug) =>
        withFallback(
          () =>
            api.get<Page<PostSummaryDto>>(
              `/api/public/posts?page=0&size=1&category=${encodeURIComponent(slug)}`,
            ),
          emptyPage<PostSummaryDto>(1),
          `home-post-${slug}`,
        ),
      ),
    ),
    withFallback(
      () => api.get<Page<PostSummaryDto>>("/api/public/posts?page=0&size=3"),
      emptyPage<PostSummaryDto>(3),
      "home-posts",
    ),
  ]);

  const seen = new Set<number>();
  const posts: PostSummaryDto[] = [];
  const pool = [...categoryPages.map((page) => page.content[0]), ...latestPage.content];
  for (const post of pool) {
    if (!post || seen.has(post.id)) continue;
    seen.add(post.id);
    posts.push(post);
    if (posts.length === 3) break;
  }

  return { posts };
}

/* ------------------------------------------------------------------ */
/* Newsletter action                                                   */
/* ------------------------------------------------------------------ */

function newsletterValues(form: FormData) {
  return {
    name: getString(form, "name"),
    email: getString(form, "email"),
    phone: getString(form, "phone"),
  };
}

export async function action({ request }: Route.ActionArgs) {
  const form = await request.formData();
  const values = newsletterValues(form);
  const consent = form.get("consent") === "on" || form.get("consent") === "true";

  const fieldErrors: Record<string, string> = {};
  if (!values.name) fieldErrors.name = "Informe seu nome.";
  if (!values.email) fieldErrors.email = "Informe seu e-mail.";
  else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(values.email)) {
    fieldErrors.email = "Informe um e-mail válido.";
  }
  if (!consent) {
    fieldErrors.consent = "É necessário autorizar o recebimento dos informativos.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return data(
      {
        ok: false as const,
        fieldErrors,
        values,
        message: "Revise os campos destacados.",
      },
      { status: 400 },
    );
  }

  const api = createApi(request);
  try {
    await api.post<ContactLeadDto>("/api/public/contact", {
      name: values.name,
      email: values.email,
      phone: values.phone || null,
      message:
        "Inscrição na newsletter: quero receber os informativos e oportunidades do FICAS.",
      consent,
      source: "newsletter",
    });

    return {
      ok: true as const,
      message: "Inscrição confirmada! Em breve você receberá nossos informativos.",
      fieldErrors: {} as Record<string, string>,
      values: { name: "", email: "", phone: "" },
    };
  } catch (error) {
    if (error instanceof ApiError) {
      return data(
        {
          ok: false as const,
          message:
            error.problem.detail ||
            "Não foi possível concluir a inscrição. Verifique os dados e tente novamente.",
          fieldErrors: error.fieldErrors,
          values,
        },
        { status: error.status },
      );
    }

    return data(
      {
        ok: false as const,
        message: "Serviço indisponível no momento. Tente novamente mais tarde.",
        fieldErrors: {} as Record<string, string>,
        values,
      },
      { status: 503 },
    );
  }
}

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const heroSlides: HeroSlide[] = [
  {
    id: "hero-mandala",
    label: "Mandala",
    variant: "image",
    imageUrl: "/home/hero-mandala.jpg",
    imageAlt: "Mandala multicolorida sobre um fundo verde",
    eyebrow: "Desde 1997",
    title: (
      <>
        Compartilhando conhecimentos,{" "}
        <span className="text-primary">transformando</span>{" "}
        <span className="text-secondary">pessoas e organizações.</span>
      </>
    ),
    description:
      "Fortalecimento institucional, educação, avaliação e migração: uma trajetória construída com organizações, comunidades e territórios.",
    primaryCta: { label: "Conheça o FICAS", to: "/sobre-o-ficas" },
    secondaryCta: { label: "Apoie o FICAS", to: "/apoie" },
  },
  {
    id: "hero-pipas",
    label: "Pipas Migrantes",
    variant: "image",
    imageUrl: "/home/hero-pipas.jpg",
    imageAlt: "Pipas migrantes coloridas sobre o céu",
    eyebrow: "FICAS em Ação",
    title: "Pipas Migrantes",
    description:
      "Histórias, encontros e aprendizados que atravessam territórios e conectam pessoas.",
    primaryCta: { label: "Conhecer a ação", to: "/vozes-do-territorio" },
  },
  {
    id: "hero-conheca",
    label: "Conheça",
    variant: "image",
    imageUrl: "/home/hero-conheca.jpg",
    imageAlt: "Encontro de formação do FICAS com participantes",
    eyebrow: "Atuação",
    title: "Conheça os programas, assessorias e ações",
    description:
      "Percursos de formação e fortalecimento construídos a partir das necessidades dos públicos e territórios.",
    primaryCta: { label: "Ver programas e projetos", to: "/programas-e-projetos" },
    secondaryCta: { label: "Fale com o FICAS", to: "/contato" },
  },
];

const QUEM_SOMOS = [
  "O FICAS é uma organização da sociedade civil que, desde 1997, atua para fortalecer pessoas, organizações, comunidades, coletivos e redes, reconhecendo seu papel estratégico na construção de uma sociedade mais justa.",
  "Acreditamos que transformações sociais consistentes se constroem com participação, diálogo e valorização dos diferentes saberes. Por isso, compartilhamos conhecimentos e desenvolvemos processos que apoiam organizações e comunidades a reconhecer suas potências, fortalecer sua atuação e ampliar sua autonomia.",
];

const FRENTES = [
  {
    key: "jeito-ficas",
    label: "Jeito FICAS",
    href: "/jeito-ficas",
    icon: SparklesIcon,
    description:
      "Escuta, vínculo, aprendizagem mútua e construção coletiva: a forma própria do FICAS de trabalhar com pessoas, organizações e territórios.",
    accent: "bg-accent",
  },
  {
    key: "programas",
    label: "Programas e projetos",
    href: "/programas-e-projetos",
    icon: LayersIcon,
    description:
      "Percursos de formação e fortalecimento em quatro campos: fortalecimento institucional, cuidado, desenvolvimento comunitário e mulheres migrantes e refugiadas.",
    accent: "bg-secondary",
  },
  {
    key: "assessorias",
    label: "Assessorias",
    href: "/assessorias",
    icon: FileTextIcon,
    description:
      "Apoio técnico a institutos, fundações, empresas e organizações no desenho, acompanhamento e avaliação de programas sociais.",
    accent: "bg-primary",
  },
  {
    key: "acoes",
    label: "Ações institucionais",
    href: "/acoes-institucionais",
    icon: SparklesIcon,
    description:
      "Oficinas, encontros, seminários, campanhas e participação em redes que fortalecem a presença do FICAS no campo social.",
    accent: "bg-error",
  },
];

const RESULTADOS = [
  {
    title: "+1.500",
    description: "organizações, coletivos e lideranças comunitárias fortalecidos.",
  },
  {
    title: "+25 mil",
    description: "gestores, gestoras e educadores participaram das formações.",
  },
  {
    title: "21 estados + DF",
    description: "além de um programa em Moçambique.",
  },
];

const PARCEIROS = [
  { src: "/home/parceiro-1.jpg", alt: "Logotipo de parceiro" },
  { src: "/home/parceiro-2.jpg", alt: "Logotipo de parceiro" },
  { src: "/home/parceiro-3.jpg", alt: "Logotipo de parceiro" },
  { src: "/home/parceiro-4.jpg", alt: "Logotipo de parceiro" },
  { src: "/home/parceiro-5.jpg", alt: "Logotipo de parceiro" },
  { src: "/home/parceiro-6.jpg", alt: "Logotipo de parceiro" },
];

const HOME_DESCRIPTION =
  "Organização sem fins lucrativos que fortalece a sociedade civil com programas, assessorias e ações gratuitas de formação e articulação desde 1997.";

export const meta: Route.MetaFunction = () => [
  {
    title:
      "FICAS — Compartilhando conhecimentos, transformando pessoas e organizações",
  },
  { name: "description", content: HOME_DESCRIPTION },
  {
    property: "og:title",
    content: "FICAS — Compartilhando conhecimentos, transformando pessoas",
  },
  { property: "og:description", content: HOME_DESCRIPTION },
];

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function Home({ loaderData, actionData }: Route.ComponentProps) {
  const formValues = actionData?.values;
  const news = loaderData.posts;
  const years = new Date().getFullYear() - 1997;
  const settings = usePublicLayoutData()?.settings ?? null;
  const social = resolveSocial(settings);
  const instagramUrl = social.instagram;
  const instagramEmbedUrl = toInstagramEmbedUrl(instagramUrl);
  const mapsUrl = mapEmbedUrl();

  return (
    <div className="flex flex-col gap-24 lg:gap-32">
      <HeroCarousel slides={heroSlides} intervalMs={6000} />

      {/* Quem somos — editorial, sem caixas */}
      <section className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:items-center lg:gap-16">
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <span className="h-1 w-12 rounded-full bg-accent" aria-hidden="true" />
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
              Desde 1997
            </p>
          </div>
          <h2 className="max-w-2xl font-display text-3xl font-black leading-tight text-balance sm:text-4xl lg:text-5xl">
            Compartilhamos conhecimentos e fortalecemos quem transforma
            territórios.
          </h2>
          <div className="flex max-w-2xl flex-col gap-4 text-base leading-relaxed text-base-content/75 sm:text-lg">
            {QUEM_SOMOS.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <Link
            to="/sobre-o-ficas"
            className="link link-primary inline-flex w-fit items-center gap-1 font-bold"
          >
            Conheça o FICAS
            <ArrowUpRightIcon className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <figure className="col-span-2 overflow-hidden rounded-[1.5rem] bg-base-200">
            <ImageWithFallback
              src="/home/quem-somos-1.jpg"
              alt="Equipe do FICAS reunida em um encontro de formação"
              className="aspect-[16/9] w-full object-cover"
            />
          </figure>
          <figure className="overflow-hidden rounded-[1.5rem] bg-base-200">
            <ImageWithFallback
              src="/home/quem-somos-2.jpg"
              alt="Participantes de um programa do FICAS em atividade"
              className="aspect-square w-full object-cover"
            />
          </figure>
          <figure className="surface-mesh flex flex-col justify-between gap-4 rounded-[1.5rem] p-5">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-secondary">
              Nossa marca
            </span>
            <p className="font-display text-2xl font-black leading-tight text-base-content">
              {years} anos de histórias, encontros e aprendizados.
            </p>
            <Link
              to="/trajetoria"
              className="link link-primary inline-flex w-fit items-center gap-1 text-sm font-bold"
            >
              Ver trajetória
              <ArrowUpRightIcon className="h-4 w-4" />
            </Link>
          </figure>
        </div>
      </section>

      {/* Como atuamos — lista editorial numerada */}
      <section className="flex flex-col gap-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex max-w-2xl flex-col gap-3">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
              Como atuamos
            </p>
            <h2 className="font-display text-3xl font-black leading-tight text-balance sm:text-4xl lg:text-5xl">
              Uma atuação construída junto
            </h2>
          </div>
          <Link to="/programas-e-projetos" className="btn btn-outline btn-sm">
            Programas e projetos
            <ArrowUpRightIcon className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-x-14 md:grid-cols-2">
          {FRENTES.map((frente, index) => {
            const Icon = frente.icon;
            return (
              <Link
                key={frente.key}
                to={frente.href}
                className="group flex gap-5 border-t border-base-300 py-7 first:border-t-0 md:[&:nth-child(2)]:border-t-0"
              >
                <div className="flex flex-col items-start gap-3">
                  <span className="font-display text-sm font-black text-base-content/30">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-full text-white ${frente.accent}`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="font-display text-xl font-black leading-tight group-hover:text-primary sm:text-2xl">
                    {frente.label}
                  </h3>
                  <p className="text-sm leading-relaxed text-base-content/70">
                    {frente.description}
                  </p>
                  <span className="mt-1 inline-flex items-center gap-1 text-sm font-bold text-primary">
                    Saiba mais
                    <ArrowUpRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Resultados — faixa institucional */}
      <section className="surface-ink relative overflow-hidden rounded-[2rem] px-6 py-14 text-primary-content sm:px-10 lg:px-14">
        <span
          aria-hidden="true"
          className="pattern-spiral pointer-events-none absolute -right-10 -top-10 h-56 w-56 opacity-15"
        />
        <div className="relative grid gap-10 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:items-end">
          <div className="flex flex-col gap-4">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-accent">
              Resultados
            </p>
            <h2 className="font-display text-3xl font-black leading-tight text-balance sm:text-4xl">
              Conhecimento que se transforma em ação.
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-primary-content/75">
              Números que representam uma trajetória construída com parceiros,
              organizações e pessoas em diferentes territórios.
            </p>
          </div>
          <dl className="grid gap-8 sm:grid-cols-3">
            {RESULTADOS.map((resultado) => (
              <div key={resultado.title} className="flex flex-col gap-2">
                <dt className="font-display text-3xl font-black text-accent sm:text-4xl">
                  {resultado.title}
                </dt>
                <dd className="text-sm leading-relaxed text-primary-content/80">
                  {resultado.description}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* FICAS em Ação */}
      <section className="flex flex-col gap-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex max-w-2xl flex-col gap-3">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
              FICAS em Ação
            </p>
            <h2 className="font-display text-3xl font-black leading-tight text-balance sm:text-4xl lg:text-5xl">
              Acompanhe nossos movimentos
            </h2>
          </div>
          <Link to="/ficas-em-acao" className="btn btn-outline btn-sm">
            Ver tudo
            <ArrowUpRightIcon className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {FICAS_EM_ACAO.map((card) => (
            <article key={card.title} className="group flex flex-col gap-4">
              <Link
                to={card.href}
                className="relative block overflow-hidden rounded-[1.5rem] bg-base-200"
              >
                <ImageWithFallback
                  src={card.imageUrl}
                  alt=""
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  fallback={null}
                />
              </Link>
              <h3 className="font-display text-xl font-black leading-tight">
                <Link to={card.href} className="hover:text-primary">
                  {card.title}
                </Link>
              </h3>
              <p className="text-sm leading-relaxed text-base-content/70">
                {card.description}
              </p>
              <Link
                to={card.href}
                className="link link-primary inline-flex w-fit items-center gap-1 text-sm font-bold"
              >
                {card.cta}
                <ArrowUpRightIcon className="h-4 w-4" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* Notícias */}
      <section className="flex flex-col gap-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex max-w-2xl flex-col gap-3">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
              Notícias
            </p>
            <h2 className="font-display text-3xl font-black leading-tight text-balance sm:text-4xl lg:text-5xl">
              O que acontece no FICAS
            </h2>
          </div>
          <Link to="/noticias" className="btn btn-outline btn-sm">
            Ver todas as notícias
            <ArrowUpRightIcon className="h-4 w-4" />
          </Link>
        </div>

        {news.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {news.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="Nenhuma notícia publicada ainda"
            description="Assim que houver publicações, elas aparecerão aqui."
          />
        )}
      </section>

      {/* Parceiros */}
      <section className="flex flex-col gap-8">
        <div className="flex flex-col items-center gap-3 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
            Parceiros
          </p>
          <h2 className="font-display text-3xl font-black leading-tight sm:text-4xl">
            Nossas ações acontecem com apoio de parceiros
          </h2>
          <p className="max-w-2xl text-base-content/70">
            Parceiros investidores e técnicos que tornam possível a realização
            de programas, assessorias e ações gratuitas.
          </p>
        </div>
        <PartnerCarousel logos={PARCEIROS} />
      </section>

      {/* Instagram */}
      <section className="flex flex-col gap-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary">
              <InstagramIcon className="h-6 w-6" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                Redes
              </p>
              <h2 className="font-display text-3xl font-black sm:text-4xl">
                Instagram
              </h2>
            </div>
          </div>
          <a
            href={instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline btn-sm"
          >
            Siga-nos no Instagram
            <ArrowUpRightIcon className="h-4 w-4" />
          </a>
        </div>

        <iframe
          src={instagramEmbedUrl}
          title="Instagram do FICAS"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allow="encrypted-media"
          className="block h-[70vh] max-h-[760px] min-h-[420px] w-full rounded-[1.5rem] border border-base-300 bg-base-100"
        />
      </section>

      {/* Onde estamos */}
      <section className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-center">
        <div className="flex flex-col gap-4">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary/10 text-secondary">
            <MapPinIcon className="h-6 w-6" />
          </span>
          <h2 className="font-display text-3xl font-black leading-tight sm:text-4xl">
            Onde estamos
          </h2>
          <address className="flex flex-col gap-1 not-italic text-base leading-relaxed text-base-content/75">
            <span>{CONTACT_ADDRESS.street}</span>
            <span>{CONTACT_ADDRESS.district}</span>
            <span>
              {CONTACT_ADDRESS.city} — {CONTACT_ADDRESS.postalCode}
            </span>
          </address>
          <Link to="/contato" className="link link-primary w-fit font-semibold">
            Fale com o FICAS
          </Link>
        </div>
        <div className="overflow-hidden rounded-[1.5rem] border border-base-300 bg-base-200">
          <iframe
            src={mapsUrl}
            title="Mapa — sede da FICAS em São Paulo"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="block h-[22rem] w-full sm:h-[26rem]"
          />
        </div>
      </section>

      {/* Newsletter + CTA */}
      <section
        id="newsletter"
        className="surface-mesh grid gap-10 rounded-[2rem] px-6 py-12 sm:px-10 lg:grid-cols-[1fr_1.05fr] lg:items-start lg:py-14"
      >
        <div className="flex flex-col gap-5">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-secondary">
            Informativos
          </p>
          <h2 className="font-display text-3xl font-black leading-tight text-balance sm:text-4xl">
            Receba nossos informativos
          </h2>
          <p className="text-base-content/75">
            Uma seleção de notícias, histórias e oportunidades diretamente na
            sua caixa postal.
          </p>
          <div className="mt-2 flex flex-wrap gap-3">
            <Link to="/apoie" className="btn btn-primary">
              Apoie o FICAS
            </Link>
            <Link to="/contato" className="btn btn-ghost">
              Falar com a equipe
            </Link>
          </div>
        </div>

        <Form
          key={actionData?.ok ? "newsletter-sent" : "newsletter-form"}
          method="post"
          className="card border border-base-300 bg-base-100 shadow-sm"
        >
          <div className="card-body gap-5">
            <div>
              <h3 className="font-display text-xl font-bold">
                Assine os informativos
              </h3>
              <p className="text-sm text-base-content/60">
                Informe seu nome e e-mail. O WhatsApp é opcional.
              </p>
            </div>

            {actionData ? (
              <Alert status={actionData.ok ? "success" : "error"}>
                {actionData.message}
              </Alert>
            ) : null}

            <FormField
              label="Nome"
              name="name"
              required
              autoComplete="name"
              defaultValue={formValues?.name}
              error={actionData?.fieldErrors?.name}
            />
            <div className="grid gap-5 sm:grid-cols-2">
              <FormField
                label="E-mail"
                name="email"
                type="email"
                required
                autoComplete="email"
                defaultValue={formValues?.email}
                error={actionData?.fieldErrors?.email}
              />
              <FormField
                label="WhatsApp (opcional)"
                name="phone"
                type="tel"
                autoComplete="tel"
                defaultValue={formValues?.phone}
              />
            </div>

            <div>
              <label className="flex items-start gap-3 text-sm">
                <input
                  type="checkbox"
                  name="consent"
                  className="checkbox checkbox-primary mt-0.5"
                  defaultChecked={false}
                />
                <span className="text-base-content/75">
                  Autorizo o recebimento dos informativos e o uso dos meus dados
                  para esse fim.
                </span>
              </label>
              {actionData?.fieldErrors?.consent ? (
                <p className="mt-1 text-xs text-error" role="alert">
                  {actionData.fieldErrors.consent}
                </p>
              ) : null}
            </div>

            <div className="card-actions justify-end">
              <button type="submit" className="btn btn-primary">
                Quero receber
              </button>
            </div>
          </div>
        </Form>
      </section>
    </div>
  );
}
