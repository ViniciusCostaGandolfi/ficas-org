import type { MenuItemDto } from "./types";

/**
 * New 2026 information architecture (see `Site FICAS_Atualização_2026_v2`).
 *
 * The site menu is normally edited through the API, but the production database
 * still carries the WordPress-era tree. Until the editorial team publishes the
 * new tree in the CMS, the web app serves this canonical structure so every
 * public page keeps working and the new navigation is visible on deploy.
 *
 * `resolveSiteMenu` only swaps the API tree for this fallback when the API tree
 * is clearly the old one, so future edits in the CMS keep taking effect.
 */
export const SITE_MENU: MenuItemDto[] = [
  {
    id: 9578,
    label: "Institucional",
    url: "#",
    target: "_self",
    children: [
      {
        id: 9029,
        label: "Sobre o FICAS",
        url: "/sobre-o-ficas",
        target: "_self",
        children: [],
      },
      {
        id: 9240,
        label: "Trajetória",
        url: "/trajetoria",
        target: "_self",
        children: [],
      },
      {
        id: 9699,
        label: "Missão, visão e valores",
        url: "/missao-visao-e-valores",
        target: "_self",
        children: [],
      },
      {
        id: 9364,
        label: "Equipe e governança",
        url: "/equipe-e-governanca",
        target: "_self",
        children: [],
      },
      {
        id: 9184,
        label: "Transparência",
        url: "/transparencia",
        target: "_self",
        children: [],
      },
    ],
  },
  {
    id: 9333,
    label: "Atuação",
    url: "#",
    target: "_self",
    children: [
      {
        id: 9318,
        label: "Jeito FICAS",
        url: "/jeito-ficas",
        target: "_self",
        children: [],
      },
      {
        id: 9767,
        label: "Programas e projetos",
        url: "/programas-e-projetos",
        target: "_self",
        children: [],
      },
      {
        id: 9369,
        label: "Assessorias",
        url: "/assessorias",
        target: "_self",
        children: [],
      },
      {
        id: 9249,
        label: "Ações institucionais",
        url: "/acoes-institucionais",
        target: "_self",
        children: [],
      },
    ],
  },
  {
    id: 9700,
    label: "FICAS em Ação",
    url: "/ficas-em-acao",
    target: "_self",
    children: [
      {
        id: 9088,
        label: "Boletim FICAS em Ação",
        url: "/boletim-ficas-em-acao",
        target: "_self",
        children: [],
      },
      {
        id: 9507,
        label: "FICAS Compartilha",
        url: "/ficas-compartilha",
        target: "_self",
        children: [],
      },
      {
        id: 9308,
        label: "Vozes do Território",
        url: "/vozes-do-territorio",
        target: "_self",
        children: [],
      },
    ],
  },
  {
    id: 9150,
    label: "Biblioteca Magui Gioielli",
    url: "/biblioteca-magui-gioielli",
    target: "_self",
    children: [
      {
        id: 9277,
        label: "Publicações e materiais",
        url: "/publicacoes-e-materiais",
        target: "_self",
        children: [],
      },
      {
        id: 9013,
        label: "Leituras recomendadas",
        url: "/leituras-recomendadas",
        target: "_self",
        children: [],
      },
      {
        id: 9450,
        label: "Relatórios de Atividades",
        url: "/relatorios-de-atividades",
        target: "_self",
        children: [],
      },
    ],
  },
  {
    id: 9887,
    label: "Contato",
    url: "#",
    target: "_self",
    children: [
      {
        id: 9282,
        label: "Fale com o FICAS",
        url: "/contato",
        target: "_self",
        children: [],
      },
      {
        id: 9034,
        label: "Apoie",
        url: "/apoie",
        target: "_self",
        children: [],
      },
    ],
  },
];

function flattenLabels(items: MenuItemDto[]): string[] {
  return items.flatMap((item) => [
    item.label,
    ...flattenLabels(item.children ?? []),
  ]);
}

/** True when the API tree already looks like the 2026 structure. */
function isCurrentNavigation(items: MenuItemDto[]): boolean {
  if (items.length === 0) return false;
  const topLabels = new Set(items.map((item) => item.label.toLowerCase()));
  const labels = new Set(flattenLabels(items).map((label) => label.toLowerCase()));
  return (
    topLabels.has("ficas em ação") &&
    topLabels.has("biblioteca magui gioielli") &&
    labels.has("sobre o ficas") &&
    labels.has("jeito ficas")
  );
}

export function resolveSiteMenu(items: MenuItemDto[]): MenuItemDto[] {
  return isCurrentNavigation(items) ? items : SITE_MENU;
}

/** Footer columns mirroring the new navigation. */
export interface FooterColumn {
  title: string;
  links: Array<{ label: string; url: string }>;
}

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Institucional",
    links: [
      { label: "Sobre o FICAS", url: "/sobre-o-ficas" },
      { label: "Trajetória", url: "/trajetoria" },
      { label: "Missão, visão e valores", url: "/missao-visao-e-valores" },
      { label: "Equipe e governança", url: "/equipe-e-governanca" },
      { label: "Transparência", url: "/transparencia" },
    ],
  },
  {
    title: "Atuação",
    links: [
      { label: "Jeito FICAS", url: "/jeito-ficas" },
      { label: "Programas e projetos", url: "/programas-e-projetos" },
      { label: "Assessorias", url: "/assessorias" },
      { label: "Ações institucionais", url: "/acoes-institucionais" },
    ],
  },
  {
    title: "FICAS em Ação",
    links: [
      { label: "Boletim FICAS em Ação", url: "/boletim-ficas-em-acao" },
      { label: "FICAS Compartilha", url: "/ficas-compartilha" },
      { label: "Vozes do Território", url: "/vozes-do-territorio" },
    ],
  },
  {
    title: "Biblioteca",
    links: [
      { label: "Biblioteca Magui Gioielli", url: "/biblioteca-magui-gioielli" },
      { label: "Publicações e materiais", url: "/publicacoes-e-materiais" },
      { label: "Leituras recomendadas", url: "/leituras-recomendadas" },
      { label: "Relatórios de Atividades", url: "/relatorios-de-atividades" },
    ],
  },
  {
    title: "Contato",
    links: [
      { label: "Fale com o FICAS", url: "/contato" },
      { label: "Apoie", url: "/apoie" },
      { label: "Parceiros", url: "/parceiros" },
      { label: "Notícias", url: "/noticias" },
    ],
  },
];

/** Old public URLs that now live under the 2026 navigation. */
export const LEGACY_PAGE_REDIRECTS: Record<string, string> = {
  historia: "/trajetoria",
  filosofia: "/missao-visao-e-valores",
  metodologia: "/jeito-ficas",
  equipe: "/equipe-e-governanca",
  balanco: "/transparencia",
  programas: "/programas-e-projetos",
  acoes: "/acoes-institucionais",
  biblioteca: "/biblioteca-magui-gioielli",
  publicacoes: "/publicacoes-e-materiais",
  "artigos-e-textos": "/publicacoes-e-materiais",
  multimidia: "/ficas-compartilha",
  "fale-com-o-ficas": "/contato",
  apoie: "/apoie",
  colabore: "/apoie",
};

/**
 * Older pages used as the source of truth while the new copy is not published.
 * The page shows the new title/lead but renders the curated CMS body.
 */
export const PAGE_CONTENT_SOURCES: Record<string, string> = {
  trajetoria: "historia",
  "missao-visao-e-valores": "filosofia",
  "jeito-ficas": "metodologia",
  "equipe-e-governanca": "equipe",
  transparencia: "balanco",
  "acoes-institucionais": "acoes",
  "publicacoes-e-materiais": "publicacoes",
  "leituras-recomendadas": "leituras-recomendadas",
  "relatorios-de-atividades": "relatorios-de-atividades",
};
