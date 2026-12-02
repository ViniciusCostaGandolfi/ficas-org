import { data, Link, redirect } from "react-router";

import { CallToAction } from "~/components/CallToAction";
import { EditorialPage } from "~/components/EditorialPage";
import { EmptyState } from "~/components/EmptyState";
import { ImageWithFallback } from "~/components/ImageWithFallback";
import { NotFoundContent } from "~/components/NotFoundContent";
import { createApi } from "~/lib/api.server";
import { PAGE_CTAS, PAGE_HEADERS, STATIC_PAGES } from "~/lib/editorial";
import { formatDate } from "~/lib/format";
import { renderContentHtml } from "~/lib/markdown";
import { LEGACY_PAGE_REDIRECTS, PAGE_CONTENT_SOURCES } from "~/lib/navigation";
import {
  findLegacyRedirect,
  legacyRedirectResponse,
} from "~/lib/redirects.server";
import { ApiError, type PageDto } from "~/lib/types";

import type { Route } from "./+types/institutional-page";

export async function loader({ params, request }: Route.LoaderArgs) {
  const slug = params.slug;

  // Old navigation labels now live under the 2026 structure.
  const target = LEGACY_PAGE_REDIRECTS[slug];
  if (target && target !== `/${slug}`) {
    throw redirect(target, { status: 301 });
  }

  const staticPage = STATIC_PAGES[slug];
  if (staticPage) {
    return {
      editorial: staticPage,
      page: null,
      displaySlug: slug,
      unavailable: false as const,
    };
  }

  const api = createApi(request);
  const sourceSlug = PAGE_CONTENT_SOURCES[slug] ?? slug;

  try {
    const page = await api.get<PageDto>(
      `/api/public/pages/${encodeURIComponent(sourceSlug)}`,
    );

    return {
      editorial: null,
      page: { ...page, title: PAGE_HEADERS[slug]?.title || page.title },
      displaySlug: slug,
      unavailable: false as const,
    };
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      // Single-segment legacy URLs (e.g. `/ultimas-noticias/`) resolve to this
      // route, not the `*` catch-all, so check the redirect table here too.
      const match = await findLegacyRedirect(request);
      if (match) {
        throw legacyRedirectResponse(match);
      }
      throw data("Página não encontrada", { status: 404 });
    }
    console.error("[institutional-page] API unavailable:", error);
    return {
      editorial: null,
      page: null,
      displaySlug: slug,
      unavailable: true as const,
    };
  }
}

export const meta: Route.MetaFunction = ({ data: loaderData }) => {
  if (loaderData?.unavailable) {
    return [
      { title: "Conteúdo indisponível — FICAS" },
      { name: "robots", content: "noindex" },
    ];
  }

  const editorial = loaderData?.editorial;
  if (editorial) {
    return [
      { title: `${editorial.title} — FICAS` },
      { name: "description", content: editorial.lead },
      { property: "og:title", content: `${editorial.title} — FICAS` },
      { property: "og:description", content: editorial.lead },
    ];
  }

  const page = loaderData?.page;
  if (!page) {
    return [
      { title: "Página não encontrada — FICAS" },
      { name: "robots", content: "noindex" },
    ];
  }

  const header = PAGE_HEADERS[loaderData?.displaySlug ?? page.slug];
  return [
    { title: page.seoTitle || `${header?.title || page.title} — FICAS` },
    {
      name: "description",
      content: page.seoDescription || header?.lead || page.excerpt || "",
    },
    { property: "og:title", content: page.seoTitle || page.title },
    {
      property: "og:description",
      content: page.seoDescription || header?.lead || page.excerpt || "",
    },
  ];
};

export function ErrorBoundary() {
  return <NotFoundContent />;
}

export default function InstitutionalPage({ loaderData }: Route.ComponentProps) {
  const { page, editorial, unavailable, displaySlug } = loaderData;

  if (unavailable) {
    return (
      <EmptyState
        title="Conteúdo indisponível"
        description="Não foi possível carregar esta página agora. Tente novamente em instantes."
      />
    );
  }

  if (editorial) {
    return (
      <div className="flex flex-col gap-14 lg:gap-20">
        <EditorialPage page={editorial} />
        <CallToAction {...PAGE_CTAS.assessoria} />
      </div>
    );
  }

  if (!page) return <NotFoundContent />;

  const header = PAGE_HEADERS[displaySlug];

  return (
    <div className="flex flex-col gap-12 lg:gap-16">
      <div className="breadcrumbs text-sm text-base-content/55">
        <ul>
          <li>
            <Link to="/" className="link link-hover">
              Início
            </Link>
          </li>
          <li className="max-w-[18rem] truncate">{header?.title || page.title}</li>
        </ul>
      </div>

      <header className="grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-end">
        <div className="flex flex-col gap-4">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
            {header?.eyebrow || "Institucional"}
          </p>
          <h1 className="max-w-3xl font-display text-4xl font-black leading-[1.05] text-balance sm:text-5xl lg:text-6xl">
            {header?.title || page.title}
          </h1>
          {page.updatedAt ? (
            <p className="text-sm text-base-content/50">
              Atualizado em {formatDate(page.updatedAt)}
            </p>
          ) : null}
        </div>
        <div className="flex flex-col gap-4 lg:border-l lg:border-base-300 lg:pl-8">
          <p className="max-w-xl text-lg leading-relaxed text-base-content/75">
            {header?.lead || page.excerpt || ""}
          </p>
          <nav
            aria-label="Navegação institucional"
            className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold"
          >
            <Link to="/sobre-o-ficas" className="link link-hover text-primary">
              Sobre o FICAS
            </Link>
            <Link to="/trajetoria" className="link link-hover text-primary">
              Trajetória
            </Link>
            <Link
              to="/missao-visao-e-valores"
              className="link link-hover text-primary"
            >
              Missão, visão e valores
            </Link>
            <Link
              to="/equipe-e-governanca"
              className="link link-hover text-primary"
            >
              Equipe e governança
            </Link>
            <Link to="/transparencia" className="link link-hover text-primary">
              Transparência
            </Link>
          </nav>
        </div>
      </header>

      {page.heroImageUrl ? (
        <figure className="relative overflow-hidden rounded-[2rem] bg-base-200">
          <ImageWithFallback
            src={page.heroImageUrl}
            alt=""
            loading="eager"
            className="h-[18rem] w-full object-cover sm:h-[24rem]"
            fallback={null}
          />
          <span
            aria-hidden="true"
            className="brand-rule absolute inset-x-0 bottom-0"
          />
        </figure>
      ) : null}

      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.18fr)_minmax(0,0.82fr)] lg:gap-12">
        <div className="hidden flex-col gap-3 lg:flex">
          <span className="h-1 w-12 rounded-full bg-accent" aria-hidden="true" />
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-base-content/45">
            FICAS
          </p>
        </div>
        <div
          className="cms-content prose max-w-3xl [&>h1:first-child]:hidden"
          dangerouslySetInnerHTML={{
            __html: renderContentHtml(page.content, page.contentFormat),
          }}
        />
      </div>

      <CallToAction {...PAGE_CTAS.assessoria} />
    </div>
  );
}
