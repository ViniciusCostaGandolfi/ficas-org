import { data, Link } from "react-router";

import { CallToAction } from "~/components/CallToAction";
import { ArrowUpRightIcon } from "~/components/Icons";
import { ImageWithFallback } from "~/components/ImageWithFallback";
import { NotFoundContent } from "~/components/NotFoundContent";
import { PAGE_CTAS, PROGRAMS, type Program } from "~/lib/editorial";

import type { Route } from "./+types/program-detail";

export function loader({ params }: Route.LoaderArgs) {
  const program = PROGRAMS.find((item) => item.slug === params.slug);
  if (!program) {
    throw data("Programa não encontrado", { status: 404 });
  }
  return { program };
}

export const meta: Route.MetaFunction = ({ data: loaderData }) => {
  const program = loaderData?.program;
  if (!program) {
    return [{ title: "Programa não encontrado — FICAS" }];
  }
  return [
    { title: `${program.title} — FICAS` },
    { name: "description", content: program.summary },
    { property: "og:title", content: `${program.title} — FICAS` },
    { property: "og:description", content: program.summary },
  ];
};

export function ErrorBoundary() {
  return <NotFoundContent />;
}

export default function ProgramDetail({ loaderData }: Route.ComponentProps) {
  const program: Program = loaderData.program;

  return (
    <div className="flex flex-col gap-12 lg:gap-16">
      <nav className="breadcrumbs text-sm text-base-content/55">
        <ul>
          <li>
            <Link to="/" className="link link-hover">
              Início
            </Link>
          </li>
          <li>
            <Link to="/programas-e-projetos" className="link link-hover">
              Programas e projetos
            </Link>
          </li>
          <li className="max-w-[18rem] truncate">{program.title}</li>
        </ul>
      </nav>

      <header className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center">
        <div className="flex flex-col gap-5">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
            Programa
          </p>
          <h1 className="font-display text-4xl font-black leading-[1.05] text-balance sm:text-5xl">
            {program.title}
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-base-content/75">
            {program.summary}
          </p>
        </div>
        <ImageWithFallback
          src={program.imageUrl}
          alt=""
          loading="eager"
          className="aspect-[4/3] w-full rounded-[1.75rem] object-cover"
          fallback={null}
        />
      </header>

      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.62fr)_minmax(0,0.38fr)] lg:gap-16">
        <div className="flex flex-col gap-5">
          {program.description.map((paragraph, index) => (
            <p
              key={index}
              className="text-base leading-relaxed text-base-content/80 sm:text-lg"
            >
              {paragraph}
            </p>
          ))}
        </div>

        {program.highlights && program.highlights.length > 0 ? (
          <aside className="flex h-fit flex-col gap-4 rounded-[1.5rem] bg-base-200 p-6">
            <h2 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-base-content/50">
              Caminhos que compõem esta trajetória
            </h2>
            <ul className="flex flex-col gap-2">
              {program.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2 text-sm">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                  />
                  <span className="text-base-content/75">{highlight}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs leading-relaxed text-base-content/55">
              A memória dos percursos formativos é preservada e atualizada com a
              equipe do FICAS.
            </p>
          </aside>
        ) : null}
      </div>

      <div className="flex flex-wrap gap-4 border-t border-base-300 pt-8">
        <Link to="/programas-e-projetos" className="btn btn-outline btn-sm">
          Ver todos os programas
        </Link>
        <Link to="/assessorias" className="btn btn-ghost btn-sm">
          Conhecer as assessorias
          <ArrowUpRightIcon className="h-4 w-4" />
        </Link>
      </div>

      <CallToAction {...PAGE_CTAS.assessoria} />
    </div>
  );
}
