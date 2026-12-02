import { Link } from "react-router";

import { ArrowUpRightIcon } from "./Icons";

export interface CallToActionProps {
  title: string;
  description?: string;
  cta: string;
  href: string;
  secondaryCta?: { label: string; href: string };
}

/**
 * Editorial call-to-action used at the bottom of the new content pages.
 * Rendered as a full-width ink band instead of a card, following the 2026
 * guidance to reduce boxed blocks.
 */
export function CallToAction({
  title,
  description,
  cta,
  href,
  secondaryCta,
}: CallToActionProps) {
  return (
    <section className="surface-ink relative overflow-hidden rounded-[2rem] px-6 py-12 text-primary-content sm:px-10 lg:px-14 lg:py-16">
      <span
        aria-hidden="true"
        className="pattern-spiral pointer-events-none absolute -right-10 -top-10 h-48 w-48 opacity-20"
      />
      <div className="relative flex max-w-3xl flex-col gap-5">
        <h2 className="font-display text-3xl font-black leading-tight text-balance sm:text-4xl">
          {title}
        </h2>
        {description ? (
          <p className="max-w-2xl text-base leading-relaxed text-primary-content/80">
            {description}
          </p>
        ) : null}
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <Link to={href} className="btn btn-accent">
            {cta}
            <ArrowUpRightIcon className="h-4 w-4" />
          </Link>
          {secondaryCta ? (
            <Link
              to={secondaryCta.href}
              className="btn btn-ghost border-primary-content/30 text-primary-content hover:bg-primary-content/10"
            >
              {secondaryCta.label}
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  );
}
