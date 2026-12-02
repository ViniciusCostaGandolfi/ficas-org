import { Link } from "react-router";

import { ArrowUpRightIcon } from "~/components/Icons";
import { ImageWithFallback } from "~/components/ImageWithFallback";
import { BIBLIOTECA_CARDS } from "~/lib/editorial";

import type { Route } from "./+types/biblioteca";

export const meta: Route.MetaFunction = () => [
  { title: "Biblioteca Magui Gioielli — FICAS" },
  {
    name: "description",
    content:
      "Publicações, materiais, leituras recomendadas e relatórios de atividades do FICAS.",
  },
  { property: "og:title", content: "Biblioteca Magui Gioielli — FICAS" },
  {
    property: "og:description",
    content:
      "Um acervo de conhecimentos produzidos pelo FICAS e por organizações parceiras.",
  },
];

export default function BibliotecaPage() {
  return (
    <div className="flex flex-col gap-14 lg:gap-20">
      <header className="grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-end">
        <div className="flex flex-col gap-5">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
            Conhecimento
          </p>
          <h1 className="max-w-3xl font-display text-4xl font-black leading-[1.05] text-balance sm:text-5xl lg:text-6xl">
            Biblioteca Magui Gioielli
          </h1>
        </div>
        <p className="max-w-xl text-lg leading-relaxed text-base-content/75 lg:border-l lg:border-base-300 lg:pl-8">
          Um acervo de publicações, materiais, leituras e relatórios que
          registram a trajetória do FICAS e contribuem para o fortalecimento da
          sociedade civil.
        </p>
      </header>

      <section className="grid gap-10 md:grid-cols-3">
        {BIBLIOTECA_CARDS.map((card) => (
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

      <section className="grid gap-6 rounded-[2rem] bg-base-200 p-6 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center">
        <div className="flex flex-col gap-2">
          <h2 className="font-display text-2xl font-black">
            Transparência e prestação de contas
          </h2>
          <p className="max-w-2xl text-base leading-relaxed text-base-content/70">
            Relatórios de atividades, estatuto e demais materiais institucionais
            estão reunidos na área de transparência.
          </p>
        </div>
        <Link to="/transparencia" className="btn btn-primary">
          Acessar transparência
          <ArrowUpRightIcon className="h-4 w-4" />
        </Link>
      </section>
    </div>
  );
}
