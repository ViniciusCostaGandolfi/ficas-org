import { Link } from "react-router";

import { PixPanel } from "~/components/PixPanel";
import { createApi, withFallback } from "~/lib/api.server";
import { buildPixViewModel } from "~/lib/pix.server";
import type { SiteSettingsDto } from "~/lib/types";

import type { Route } from "./+types/apoie";

const APOIE_DESCRIPTION =
  "Contribua com as ações do FICAS e apoie programas, assessorias e iniciativas gratuitas de formação e articulação.";

export async function loader({ request }: Route.LoaderArgs) {
  const api = createApi(request);
  const settings = await withFallback(
    () => api.get<SiteSettingsDto>("/api/public/settings"),
    null,
    "apoie-settings",
  );

  return {
    pix: await buildPixViewModel(settings?.pix),
  };
}

export const meta: Route.MetaFunction = () => [
  { title: "Apoie — FICAS" },
  { name: "description", content: APOIE_DESCRIPTION },
  { property: "og:title", content: "Apoie — FICAS" },
  { property: "og:description", content: APOIE_DESCRIPTION },
];

export default function ApoiePage({ loaderData }: Route.ComponentProps) {
  return (
    <div className="flex flex-col gap-12 lg:gap-16">
      <header className="grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-end">
        <div className="flex flex-col gap-5">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
            Faça parte
          </p>
          <h1 className="max-w-3xl font-display text-4xl font-black leading-[1.05] text-balance sm:text-5xl lg:text-6xl">
            Apoie o FICAS
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-base-content/75">
            Sua contribuição fortalece programas, assessorias e ações
            institucionais gratuitas, construídas com organizações,
            comunidades, coletivos e redes em todo o país.
          </p>
        </div>
        <p className="max-w-xl text-base leading-relaxed text-base-content/70 lg:border-l lg:border-base-300 lg:pl-8">
          Você pode apoiar as ações do FICAS de forma pontual ou contribuir com
          campanhas específicas, como o Dia de Doar e iniciativas de
          fortalecimento institucional.
        </p>
      </header>

      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start">
        <PixPanel pix={loaderData.pix} />

        <article className="flex flex-col gap-5">
          <h2 className="font-display text-2xl font-black">Por que apoiar?</h2>
          <p className="text-base leading-relaxed text-base-content/80">
            O FICAS é uma organização sem fins lucrativos que, desde 1997,
            investe no fortalecimento da sociedade civil por meio de programas,
            assessorias e ações gratuitas de formação e articulação.
          </p>
          <p className="text-base leading-relaxed text-base-content/80">
            Com o apoio de parceiros investidores e técnicos, o FICAS já
            fortaleceu mais de 1.500 organizações e mais de 25 mil gestores,
            gestoras e educadores, em 21 estados e no Distrito Federal, além de
            um programa em Moçambique.
          </p>

          <div className="mt-4 flex flex-col gap-3 border-t border-base-300 pt-6">
            <h2 className="font-display text-xl font-black">
              Outras formas de apoiar
            </h2>
            <p className="text-base leading-relaxed text-base-content/75">
              Sua empresa, instituto ou fundação pode construir uma parceria
              com o FICAS. Fale com a equipe para desenhar um programa,
              assessoria ou ação institucional.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/contato" className="btn btn-primary btn-sm">
                Falar com a equipe
              </Link>
              <Link to="/transparencia" className="btn btn-outline btn-sm">
                Ver transparência
              </Link>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
