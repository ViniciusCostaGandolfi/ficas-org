import { data, Link } from "react-router";

import { CallToAction } from "~/components/CallToAction";
import { ImageWithFallback } from "~/components/ImageWithFallback";
import { NotFoundContent } from "~/components/NotFoundContent";
import { ASSESSORIAS, PAGE_CTAS } from "~/lib/editorial";

import type { Route } from "./+types/assessoria-detail";

export function loader({ params }: Route.LoaderArgs) {
  const assessoria = ASSESSORIAS.find((item) => item.slug === params.slug);
  if (!assessoria) {
    throw data("Assessoria não encontrada", { status: 404 });
  }
  return { assessoria };
}

export const meta: Route.MetaFunction = ({ data: loaderData }) => {
  const assessoria = loaderData?.assessoria;
  if (!assessoria) {
    return [{ title: "Assessoria não encontrada — FICAS" }];
  }
  return [
    { title: `${assessoria.title} — FICAS` },
    { name: "description", content: assessoria.summary },
    { property: "og:title", content: `${assessoria.title} — FICAS` },
    { property: "og:description", content: assessoria.summary },
  ];
};

export function ErrorBoundary() {
  return <NotFoundContent />;
}

export default function AssessoriaDetail({ loaderData }: Route.ComponentProps) {
  const assessoria = loaderData.assessoria;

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
            <Link to="/assessorias" className="link link-hover">
              Assessorias
            </Link>
          </li>
          <li className="max-w-[18rem] truncate">{assessoria.title}</li>
        </ul>
      </nav>

      <header className="grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-center">
        <div className="flex flex-col gap-5">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
            Assessoria
          </p>
          <h1 className="font-display text-4xl font-black leading-[1.05] text-balance sm:text-5xl">
            {assessoria.title}
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-base-content/75">
            {assessoria.summary}
          </p>
        </div>
        <ImageWithFallback
          src={assessoria.imageUrl}
          alt=""
          loading="eager"
          className="aspect-[4/3] w-full rounded-[1.75rem] object-cover"
          fallback={null}
        />
      </header>

      <div className="max-w-3xl flex flex-col gap-5">
        {assessoria.description.map((paragraph, index) => (
          <p
            key={index}
            className="text-base leading-relaxed text-base-content/80 sm:text-lg"
          >
            {paragraph}
          </p>
        ))}
      </div>

      <div className="flex flex-wrap gap-4 border-t border-base-300 pt-8">
        <Link to="/assessorias" className="btn btn-outline btn-sm">
          Ver todas as assessorias
        </Link>
        <Link to="/programas-e-projetos" className="btn btn-ghost btn-sm">
          Programas e projetos
        </Link>
      </div>

      <CallToAction {...PAGE_CTAS.assessoria} />
    </div>
  );
}
