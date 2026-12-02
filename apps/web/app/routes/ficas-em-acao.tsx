import { Link } from "react-router";

import { ArrowUpRightIcon } from "~/components/Icons";
import { ImageWithFallback } from "~/components/ImageWithFallback";
import { PostCard } from "~/components/PostCard";
import { createApi, withFallback } from "~/lib/api.server";
import { FICAS_EM_ACAO } from "~/lib/editorial";
import { emptyPage, type Page, type PostSummaryDto } from "~/lib/types";

import type { Route } from "./+types/ficas-em-acao";

export async function loader({ request }: Route.LoaderArgs) {
  const api = createApi(request);
  const posts = await withFallback(
    () =>
      api.get<Page<PostSummaryDto>>(
        "/api/public/posts?page=0&size=6&category=ficas-em-acao",
      ),
    emptyPage<PostSummaryDto>(6),
    "ficas-em-acao-posts",
  );
  return { posts };
}

export const meta: Route.MetaFunction = () => [
  { title: "FICAS em Ação — FICAS" },
  {
    name: "description",
    content:
      "Acompanhe os movimentos do FICAS: boletim, conteúdos formativos e as vozes dos territórios.",
  },
  { property: "og:title", content: "FICAS em Ação — FICAS" },
  {
    property: "og:description",
    content:
      "Notícias, projetos e parcerias em andamento, além das histórias construídas com comunidades, organizações, redes e pessoas.",
  },
];

export default function FicasEmAcaoPage({ loaderData }: Route.ComponentProps) {
  const posts = loaderData.posts.content;

  return (
    <div className="flex flex-col gap-14 lg:gap-20">
      <header className="grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-end">
        <div className="flex flex-col gap-5">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
            FICAS em Ação
          </p>
          <h1 className="max-w-3xl font-display text-4xl font-black leading-[1.05] text-balance sm:text-5xl lg:text-6xl">
            O FICAS em movimento
          </h1>
        </div>
        <p className="max-w-xl text-lg leading-relaxed text-base-content/75 lg:border-l lg:border-base-300 lg:pl-8">
          Um espaço para acompanhar os movimentos do FICAS, os projetos e as
          parcerias em andamento e as histórias construídas com comunidades,
          organizações, redes e pessoas em diferentes territórios.
        </p>
      </header>

      <section className="grid gap-10 md:grid-cols-3">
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
            <h2 className="font-display text-xl font-black leading-tight">
              <Link to={card.href} className="hover:text-primary">
                {card.title}
              </Link>
            </h2>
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
      </section>

      <section className="flex flex-col gap-8 border-t border-base-300 pt-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="flex flex-col gap-2">
            <h2 className="font-display text-3xl font-black">Últimas do FICAS</h2>
            <p className="max-w-2xl text-base-content/70">
              Notícias, encontros e aprendizados publicados pela equipe.
            </p>
          </div>
          <Link to="/noticias" className="btn btn-outline btn-sm">
            Ver todas as notícias
            <ArrowUpRightIcon className="h-4 w-4" />
          </Link>
        </div>

        {posts.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <p className="rounded-[1.5rem] bg-base-200 px-6 py-10 text-center text-base-content/65">
            As próximas publicações aparecerão aqui.
          </p>
        )}
      </section>
    </div>
  );
}
