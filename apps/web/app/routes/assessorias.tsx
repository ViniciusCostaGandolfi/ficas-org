import { Link } from "react-router";

import { CallToAction } from "~/components/CallToAction";
import { ArrowUpRightIcon } from "~/components/Icons";
import { ImageWithFallback } from "~/components/ImageWithFallback";
import { ASSESSORIAS, PAGE_CTAS } from "~/lib/editorial";

import type { Route } from "./+types/assessorias";

export const meta: Route.MetaFunction = () => [
  { title: "Assessorias — FICAS" },
  {
    name: "description",
    content:
      "Assessorias do FICAS em seleção e avaliação de projetos, facilitação e planejamento estratégico, conteúdos e metodologias, e certificação em equidade racial.",
  },
  { property: "og:title", content: "Assessorias — FICAS" },
  {
    property: "og:description",
    content:
      "Apoio técnico a institutos, fundações, empresas e organizações no desenho, acompanhamento e avaliação de programas sociais.",
  },
];

export default function AssessoriasPage() {
  return (
    <div className="flex flex-col gap-14 lg:gap-20">
      <header className="grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-end">
        <div className="flex flex-col gap-5">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
            Atuação
          </p>
          <h1 className="max-w-3xl font-display text-4xl font-black leading-[1.05] text-balance sm:text-5xl lg:text-6xl">
            Assessorias
          </h1>
        </div>
        <div className="flex flex-col gap-4 lg:border-l lg:border-base-300 lg:pl-8">
          <p className="max-w-xl text-lg leading-relaxed text-base-content/75">
            Apoio a institutos, fundações, empresas e organizações no
            desenvolvimento e na avaliação de seus programas sociais,
            fortalecendo a ponte com as organizações da sociedade civil.
          </p>
          <Link
            to="/contato"
            className="link link-primary inline-flex w-fit items-center gap-1 text-sm font-bold"
          >
            Fale com o FICAS
            <ArrowUpRightIcon className="h-4 w-4" />
          </Link>
        </div>
      </header>

      <section className="flex flex-col gap-4">
        <h2 className="max-w-3xl font-display text-2xl font-black leading-tight sm:text-3xl">
          Quatro campos de assessoria
        </h2>
        <p className="max-w-3xl text-base leading-relaxed text-base-content/70">
          As assessorias podem envolver diferentes tipos de apoio, de acordo com
          as necessidades de cada parceria: seleção, monitoramento e apoio
          técnico a projetos; avaliação institucional e de programas;
          facilitação e mediação de grupos; planejamento estratégico;
          sistematização de experiências; mapeamentos e diagnósticos;
          desenvolvimento de conteúdos e metodologias; formação; fortalecimento
          de redes; e certificação em equidade racial.
        </p>
      </section>

      <section className="flex flex-col">
        {ASSESSORIAS.map((assessoria, index) => (
          <article
            key={assessoria.slug}
            className="group grid gap-6 border-t border-base-300 py-8 first:border-t-0 first:pt-0 md:grid-cols-[auto_minmax(0,0.8fr)_minmax(0,1.2fr)] md:items-center md:gap-8"
          >
            <span className="font-display text-3xl font-black text-primary/30">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="overflow-hidden rounded-[1.25rem] bg-base-200">
              <ImageWithFallback
                src={assessoria.imageUrl}
                alt=""
                loading="lazy"
                className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                fallback={null}
              />
            </div>
            <div className="flex flex-col gap-3">
              <h3 className="font-display text-xl font-black leading-tight text-balance sm:text-2xl">
                <Link
                  to={`/assessorias/${assessoria.slug}`}
                  className="hover:text-primary"
                >
                  {assessoria.title}
                </Link>
              </h3>
              <p className="text-base leading-relaxed text-base-content/70">
                {assessoria.summary}
              </p>
              <Link
                to={`/assessorias/${assessoria.slug}`}
                className="link link-primary inline-flex w-fit items-center gap-1 text-sm font-bold"
              >
                Conheça as experiências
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
