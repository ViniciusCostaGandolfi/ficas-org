import { Link } from "react-router";

import { ImageWithFallback } from "./ImageWithFallback";
import type { EditorialPage as EditorialPageData } from "~/lib/editorial";

export interface EditorialPageProps {
  page: EditorialPageData;
}

/**
 * Light editorial layout for the pages introduced by the 2026 review.
 * Avoids a wall of boxes: a single wide header, a bleeding image and sections
 * separated by rhythm rather than borders.
 */
export function EditorialPage({ page }: EditorialPageProps) {
  return (
    <article className="flex flex-col gap-14 lg:gap-20">
      <header className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end">
        <div className="flex flex-col gap-5">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
            {page.eyebrow}
          </p>
          <h1 className="max-w-3xl font-display text-4xl font-black leading-[1.05] text-balance sm:text-5xl lg:text-6xl">
            {page.title}
          </h1>
        </div>
        <div className="flex flex-col gap-5 border-l-0 lg:border-l lg:border-base-300 lg:pl-8">
          <p className="max-w-xl text-lg leading-relaxed text-base-content/75">
            {page.lead}
          </p>
          {page.eyebrow === "Institucional" ? (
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
          ) : null}
        </div>
      </header>

      {page.heroImageUrl ? (
        <figure className="relative overflow-hidden rounded-[2rem] bg-base-200">
          <ImageWithFallback
            src={page.heroImageUrl}
            alt=""
            loading="eager"
            className="h-[18rem] w-full object-cover sm:h-[24rem] lg:h-[30rem]"
            fallback={null}
          />
          <span
            aria-hidden="true"
            className="brand-rule absolute inset-x-0 bottom-0"
          />
        </figure>
      ) : null}

      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.32fr)_minmax(0,0.68fr)] lg:gap-16">
        <div className="hidden flex-col gap-3 lg:flex">
          <span className="h-1 w-16 rounded-full bg-accent" aria-hidden="true" />
          <p className="text-sm leading-relaxed text-base-content/60">
            Compartilhando conhecimentos, transformando pessoas, territórios e
            organizações.
          </p>
        </div>

        <div className="flex flex-col gap-12">
          {page.sections.map((section) => (
            <section key={section.title} className="flex flex-col gap-4">
              <h2 className="max-w-2xl font-display text-2xl font-black leading-tight text-balance sm:text-3xl">
                {section.title}
              </h2>
              {section.paragraphs?.map((paragraph, index) => (
                <p
                  key={index}
                  className="max-w-3xl text-base leading-relaxed text-base-content/80 sm:text-lg"
                >
                  {paragraph}
                </p>
              ))}
              {section.bullets && section.bullets.length > 0 ? (
                <ul className="mt-2 flex max-w-3xl flex-col gap-3">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-secondary"
                      />
                      <span className="text-base leading-relaxed text-base-content/80">
                        {bullet}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : null}
              {section.note ? (
                <p className="mt-2 border-l-2 border-accent pl-4 text-sm leading-relaxed text-base-content/60">
                  {section.note}
                </p>
              ) : null}
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
