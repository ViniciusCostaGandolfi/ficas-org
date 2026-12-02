import { Form, Link } from "react-router";

import { EmptyState } from "~/components/EmptyState";
import { PostCard } from "~/components/PostCard";
import { SearchIcon } from "~/components/Icons";
import { createApi, withFallback } from "~/lib/api.server";
import { emptyPage, type Page, type PostSummaryDto } from "~/lib/types";

import type { Route } from "./+types/search";

export async function loader({ request }: Route.LoaderArgs) {
  const url = new URL(request.url);
  const query = (url.searchParams.get("q") ?? "").trim().slice(0, 120);
  const api = createApi(request);

  const results = query
    ? await withFallback(
        () =>
          api.get<Page<PostSummaryDto>>(
            `/api/public/posts?page=0&size=24&q=${encodeURIComponent(query)}`,
          ),
        emptyPage<PostSummaryDto>(24),
        "search-posts",
      )
    : emptyPage<PostSummaryDto>(24);

  return { query, results };
}

export const meta: Route.MetaFunction = ({ data: loaderData }) => [
  {
    title: loaderData?.query
      ? `Busca por “${loaderData.query}” — FICAS`
      : "Busca — FICAS",
  },
  { name: "robots", content: "noindex" },
];

export default function SearchPage({ loaderData }: Route.ComponentProps) {
  const { query, results } = loaderData;

  return (
    <div className="flex flex-col gap-10">
      <header className="flex max-w-3xl flex-col gap-4">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
          Busca
        </p>
        <h1 className="font-display text-4xl font-black leading-tight sm:text-5xl">
          O que você procura?
        </h1>
        <p className="text-lg leading-relaxed text-base-content/70">
          Encontre notícias, projetos, publicações e conteúdos do FICAS.
        </p>
      </header>

      <Form
        method="get"
        role="search"
        className="flex w-full max-w-2xl flex-col gap-2 sm:flex-row"
      >
        <label className="input input-bordered flex w-full items-center gap-2">
          <SearchIcon className="h-5 w-5 text-base-content/45" />
          <input
            type="search"
            name="q"
            defaultValue={query}
            placeholder="Digite uma palavra-chave"
            aria-label="Buscar no site"
            className="grow"
            autoFocus
          />
        </label>
        <button type="submit" className="btn btn-primary">
          Buscar
        </button>
      </Form>

      {query ? (
        <section className="flex flex-col gap-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-base-300 pb-3">
            <h2 className="font-display text-2xl font-bold">
              Resultados para “{query}”
            </h2>
            <p className="text-sm text-base-content/60">
              {results.totalElements} resultado
              {results.totalElements === 1 ? "" : "s"}
            </p>
          </div>

          {results.content.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {results.content.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="Nenhum resultado encontrado"
              description="Tente outras palavras ou navegue pelas notícias e publicações do FICAS."
            />
          )}
        </section>
      ) : (
        <section className="grid gap-4 border-t border-base-300 pt-8 sm:grid-cols-3">
          <Link to="/noticias" className="link link-hover font-semibold text-primary">
            Ver todas as notícias
          </Link>
          <Link
            to="/publicacoes-e-materiais"
            className="link link-hover font-semibold text-primary"
          >
            Publicações e materiais
          </Link>
          <Link
            to="/programas-e-projetos"
            className="link link-hover font-semibold text-primary"
          >
            Programas e projetos
          </Link>
        </section>
      )}
    </div>
  );
}
