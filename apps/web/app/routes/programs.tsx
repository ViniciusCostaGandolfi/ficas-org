import { Link } from "react-router";

import { CallToAction } from "~/components/CallToAction";
import { ArrowUpRightIcon } from "~/components/Icons";
import { ImageWithFallback } from "~/components/ImageWithFallback";
import { PROGRAMS, PAGE_CTAS } from "~/lib/editorial";

import type { Route } from "./+types/programs";

export const meta: Route.MetaFunction = () => [
  { title: "Programas e projetos — FICAS" },
  {
    name: "description",
    content:
      "Conheça os quatro campos de atuação dos programas e projetos do FICAS: fortalecimento institucional, cuidado, desenvolvimento comunitário e mulheres migrantes e refugiadas.",
  },
  { property: "og:title", content: "Programas e projetos — FICAS" },
  {
    property: "og:description",
    content:
      "Percursos de formação e fortalecimento construídos a partir das necessidades dos públicos e territórios envolvidos.",
  },
];

export default function ProgramsPage() {
  return (
    <div className="flex flex-col gap-14 lg:gap-20">
      <header className="grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-end">
        <div className="flex flex-col gap-5">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
            Atuação
          </p>
          <h1 className="max-w-3xl font-display text-4xl font-black leading-[1.05] text-balance sm:text-5xl lg:text-6xl">
            Programas e projetos
          </h1>
        </div>
        <p className="max-w-xl text-lg leading-relaxed text-base-content/75 lg:border-l lg:border-base-300 lg:pl-8">
          Percursos de formação e fortalecimento construídos a partir das
          necessidades dos públicos e territórios envolvidos. A experiência do
          FICAS está organizada em quatro grandes campos.
        </p>
      </header>

      <section className="grid gap-x-8 gap-y-12 md:grid-cols-2">
        {PROGRAMS.map((program, index) => (
          <article key={program.slug} className="group flex flex-col gap-5">
            <Link
              to={`/programas-e-projetos/${program.slug}`}
              className="relative block overflow-hidden rounded-[1.5rem] bg-base-200"
            >
              <ImageWithFallback
                src={program.imageUrl}
                alt=""
                loading={index < 2 ? "eager" : "lazy"}
                className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                fallback={null}
              />
              <span className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-base-100/90 text-sm font-black text-primary shadow-sm">
                {String(index + 1).padStart(2, "0")}
              </span>
            </Link>

            <div className="flex flex-col gap-3">
              <h2 className="font-display text-2xl font-black leading-tight text-balance">
                <Link
                  to={`/programas-e-projetos/${program.slug}`}
                  className="hover:text-primary"
                >
                  {program.title}
                </Link>
              </h2>
              <p className="text-base leading-relaxed text-base-content/75">
                {program.summary}
              </p>
              <Link
                to={`/programas-e-projetos/${program.slug}`}
                className="link link-primary inline-flex w-fit items-center gap-1 text-sm font-bold"
              >
                Conheça o programa
                <ArrowUpRightIcon className="h-4 w-4" />
              </Link>
            </div>
          </article>
        ))}
      </section>

      <CallToAction {...PAGE_CTAS.assessoria} />
    </div>
  );
}
