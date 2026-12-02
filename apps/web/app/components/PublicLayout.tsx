import { useEffect } from "react";
import type { ReactNode } from "react";
import { Link, NavLink, useLocation } from "react-router";

import { FOOTER_COLUMNS, resolveSiteMenu } from "~/lib/navigation";
import { CONTACT_ADDRESS, resolveSocial, telHref, whatsappHref } from "~/lib/site";
import type { MenuItemDto, SiteSettingsDto, SocialLinks } from "~/lib/types";

import { BrandMark } from "./BrandMark";
import {
  ChevronDownIcon,
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  LoginIcon,
  MenuIcon,
  SearchIcon,
  YoutubeIcon,
} from "./Icons";
import { ShareSidebar } from "./ShareSidebar";

export interface PublicLayoutProps {
  settings: SiteSettingsDto | null;
  menu: MenuItemDto[];
  children: ReactNode;
}

const DRAWER_ID = "public-drawer";
const CONTENT_MAX_WIDTH = "max-w-7xl";

function isExternal(url: string): boolean {
  return /^https?:\/\//i.test(url);
}

function externalProps(item: MenuItemDto) {
  return {
    href: item.url,
    target: item.target || "_blank",
    rel: "noreferrer",
  } as const;
}

/* ------------------------------------------------------------------ */
/* Desktop navigation                                                  */
/* ------------------------------------------------------------------ */

const linkBase =
  "relative flex items-center gap-1 whitespace-nowrap rounded-field px-3 py-2 text-[0.92rem] font-semibold transition-colors";

function navLinkClass(isActive: boolean): string {
  return `${linkBase} ${
    isActive
      ? "text-primary"
      : "text-base-content/75 hover:bg-primary/5 hover:text-primary"
  }`;
}

function ActiveBar() {
  return (
    <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-primary" />
  );
}

function isChildActive(pathname: string, url: string): boolean {
  if (!url || isExternal(url)) return false;
  if (url === "/") return pathname === "/";
  return pathname === url || pathname.startsWith(`${url}/`);
}

function DesktopNav({ items }: { items: MenuItemDto[] }) {
  const { pathname } = useLocation();

  return (
    <>
      {items.map((item, position) => {
        const key = item.id ?? `${item.label}-${item.url}`;
        const hasChildren = item.children && item.children.length > 0;
        const alignEnd = position >= items.length - 2;

        if (hasChildren) {
          const active =
            isChildActive(pathname, item.url) ||
            item.children.some((child) => isChildActive(pathname, child.url));

          return (
            <div
              key={key}
              className={`dropdown dropdown-hover group/dropdown ${
                alignEnd ? "dropdown-end" : ""
              }`}
            >
              <button
                type="button"
                tabIndex={0}
                aria-haspopup="true"
                className={`${linkBase} ${
                  active
                    ? "text-primary"
                    : "text-base-content/75 hover:bg-primary/5 hover:text-primary"
                }`}
              >
                {item.label}
                <ChevronDownIcon className="h-4 w-4 transition-transform duration-200 group-hover/dropdown:rotate-180 group-focus-within/dropdown:rotate-180" />
              </button>
              <div className="dropdown-content z-50 w-64 pt-1">
                <ul
                  tabIndex={0}
                  className="menu w-full rounded-box border border-base-300 bg-base-100 p-2 shadow-xl"
                >
                  {item.children.map((child) => (
                    <li key={child.id ?? child.url}>
                      {isExternal(child.url) ? (
                        <a {...externalProps(child)}>{child.label}</a>
                      ) : (
                        <NavLink
                          to={child.url || "/"}
                          className={({ isActive }) =>
                            isActive ? "menu-active font-semibold" : ""
                          }
                        >
                          {child.label}
                        </NavLink>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        }

        if (isExternal(item.url)) {
          return (
            <a
              key={key}
              {...externalProps(item)}
              className={`${linkBase} text-base-content/75 hover:bg-primary/5 hover:text-primary`}
            >
              {item.label}
            </a>
          );
        }

        return (
          <NavLink
            key={key}
            to={item.url || "/"}
            className={({ isActive }) => navLinkClass(isActive)}
          >
            {({ isActive }) => (
              <>
                {item.label}
                {isActive ? <ActiveBar /> : null}
              </>
            )}
          </NavLink>
        );
      })}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Mobile (drawer) navigation                                          */
/* ------------------------------------------------------------------ */

function MobileNav({
  items,
  onNavigate,
}: {
  items: MenuItemDto[];
  onNavigate: () => void;
}) {
  return (
    <>
      {items.map((item) => {
        const key = item.id ?? `${item.label}-${item.url}`;
        const hasChildren = item.children && item.children.length > 0;

        if (hasChildren) {
          return (
            <li key={key}>
              <details>
                <summary className="text-base font-semibold">{item.label}</summary>
                <ul>
                  <MobileNav items={item.children} onNavigate={onNavigate} />
                </ul>
              </details>
            </li>
          );
        }

        if (isExternal(item.url)) {
          return (
            <li key={key}>
              <a {...externalProps(item)}>{item.label}</a>
            </li>
          );
        }

        return (
          <li key={key}>
            <NavLink
              to={item.url || "/"}
              end={item.url === "/"}
              onClick={onNavigate}
              className={({ isActive }) =>
                isActive ? "menu-active font-semibold" : ""
              }
            >
              {item.label}
            </NavLink>
          </li>
        );
      })}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Social + footer                                                     */
/* ------------------------------------------------------------------ */

function SocialLinks({
  links,
  className = "",
  size = "sm",
  tone = "default",
}: {
  links: SocialLinks;
  className?: string;
  size?: "sm" | "md";
  tone?: "default" | "inverse";
}) {
  const entries: Array<[keyof SocialLinks, ReactNode, string]> = [
    ["instagram", <InstagramIcon className="h-4 w-4" />, "Instagram"],
    ["facebook", <FacebookIcon className="h-4 w-4" />, "Facebook"],
    ["linkedin", <LinkedinIcon className="h-4 w-4" />, "LinkedIn"],
    ["youtube", <YoutubeIcon className="h-4 w-4" />, "YouTube"],
  ];
  const available = entries.filter(([key]) => links[key]);

  if (available.length === 0) return null;

  return (
    <div className={`flex items-center gap-1 ${className}`}>
      {available.map(([key, icon, label]) => (
        <a
          key={key}
          href={links[key]}
          target="_blank"
          rel="noreferrer"
          aria-label={label}
          title={label}
          className={`btn btn-ghost btn-square ${
            size === "sm" ? "btn-sm" : ""
          } ${
            tone === "inverse"
              ? "text-neutral-content/70 hover:text-accent"
              : "text-base-content/65 hover:text-primary"
          }`}
        >
          {icon}
        </a>
      ))}
    </div>
  );
}

function SiteFooter({ settings }: { settings: SiteSettingsDto | null }) {
  const siteName = settings?.siteName || "FICAS";
  const year = new Date().getFullYear();
  const social = resolveSocial(settings);

  return (
    <footer className="mt-auto border-t border-base-300 bg-base-200">
      <div className="brand-rule" />
      <div
        className={`mx-auto grid w-full ${CONTENT_MAX_WIDTH} gap-10 px-4 py-14 lg:grid-cols-[1.1fr_repeat(5,minmax(0,1fr))]`}
      >
        <aside className="max-w-xs">
          <BrandMark logoUrl={settings?.logoUrl} siteName={siteName} />
          <p className="mt-4 text-sm leading-relaxed text-base-content/70">
            {settings?.siteDescription ||
              "Compartilhando conhecimentos, transformando pessoas e organizações."}
          </p>
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-base-content/45">
            Desde 1997
          </p>
        </aside>

        {FOOTER_COLUMNS.map((column) => (
          <nav key={column.title} aria-label={column.title} className="flex flex-col gap-3">
            <h2 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-base-content/45">
              {column.title}
            </h2>
            {column.links.map((link) =>
              isExternal(link.url) ? (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="link link-hover w-fit text-sm text-base-content/75 hover:text-primary"
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  key={link.label}
                  to={link.url}
                  className="link link-hover w-fit text-sm text-base-content/75 hover:text-primary"
                >
                  {link.label}
                </Link>
              ),
            )}
          </nav>
        ))}
      </div>

      <div className="border-t border-base-300/80">
        <div
          className={`mx-auto flex w-full ${CONTENT_MAX_WIDTH} flex-col justify-between gap-4 px-4 pb-20 pt-5 text-xs leading-relaxed text-base-content/60 md:pb-5 lg:flex-row lg:items-center`}
        >
          <div className="flex flex-col gap-1">
            <p>
              © {year} {siteName}. Todos os direitos reservados.
            </p>
            <address className="not-italic">
              {CONTACT_ADDRESS.street} — {CONTACT_ADDRESS.district},{" "}
              {CONTACT_ADDRESS.city} — {CONTACT_ADDRESS.postalCode}
            </address>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <a
              href={telHref(CONTACT_ADDRESS.phone)}
              className="link link-hover hover:text-primary"
            >
              {CONTACT_ADDRESS.phone}
            </a>
            <a
              href={whatsappHref(CONTACT_ADDRESS.whatsapp)}
              target="_blank"
              rel="noreferrer"
              className="link link-hover hover:text-primary"
            >
              WhatsApp
            </a>
            <SocialLinks links={social} />
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/* Layout shell                                                        */
/* ------------------------------------------------------------------ */

export function PublicLayout({ settings, menu: apiMenu, children }: PublicLayoutProps) {
  const location = useLocation();
  const siteName = settings?.siteName || "FICAS";
  const menu = resolveSiteMenu(apiMenu);
  const social = resolveSocial(settings);

  useEffect(() => {
    const toggle = document.getElementById(DRAWER_ID) as HTMLInputElement | null;
    if (toggle) toggle.checked = false;
  }, [location.pathname]);

  const closeDrawer = () => {
    const toggle = document.getElementById(DRAWER_ID) as HTMLInputElement | null;
    if (toggle) toggle.checked = false;
  };

  return (
    <div className="drawer">
      <input id={DRAWER_ID} type="checkbox" className="drawer-toggle" />

      <div className="drawer-content flex min-h-screen flex-col">
        <header className="sticky top-0 z-40 bg-base-100/92 backdrop-blur supports-[backdrop-filter]:bg-base-100/78">
          {/* Institutional micro-bar: channels at the top, as requested in the
              review, with the social set reduced to Facebook, Instagram and
              LinkedIn. */}
          <div className="hidden border-b border-base-300/70 bg-neutral text-neutral-content lg:block">
            <div
              className={`mx-auto flex w-full ${CONTENT_MAX_WIDTH} items-center justify-between px-4 py-1.5`}
            >
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-neutral-content/70">
                Compartilhando conhecimentos desde 1997
              </p>
              <div className="flex items-center gap-2">
                <SocialLinks links={social} tone="inverse" />
                <span className="h-4 w-px bg-neutral-content/20" aria-hidden="true" />
                <Link
                  to="/admin/login"
                  aria-label="Painel administrativo"
                  title="Painel administrativo"
                  className="btn btn-ghost btn-square btn-xs text-neutral-content/60 hover:text-accent"
                >
                  <LoginIcon className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          <div className="brand-rule" />
          <div
            className={`mx-auto flex w-full ${CONTENT_MAX_WIDTH} items-center gap-2 px-4 py-3`}
          >
            <label
              htmlFor={DRAWER_ID}
              className="btn btn-ghost btn-square xl:hidden"
              aria-label="Abrir menu"
            >
              <MenuIcon />
            </label>

            <BrandMark logoUrl={settings?.logoUrl} siteName={siteName} />

            <nav
              aria-label="Navegação principal"
              className="ml-auto hidden items-center gap-0.5 xl:flex"
            >
              <NavLink
                to="/"
                end
                className={({ isActive }) => navLinkClass(isActive)}
              >
                {({ isActive }) => (
                  <>
                    Início
                    {isActive ? <ActiveBar /> : null}
                  </>
                )}
              </NavLink>
              <DesktopNav items={menu} />
            </nav>

            <div className="ml-auto flex items-center gap-1 xl:ml-4">
              <Link
                to="/busca"
                aria-label="Buscar no site"
                title="Buscar"
                className="btn btn-ghost btn-square btn-sm text-base-content/65 hover:text-primary"
              >
                <SearchIcon className="h-5 w-5" />
              </Link>
              <Link
                to="/admin/login"
                aria-label="Painel administrativo"
                title="Painel administrativo"
                className="btn btn-ghost btn-square btn-sm text-base-content/50 hover:text-primary lg:hidden"
              >
                <LoginIcon className="h-5 w-5" />
              </Link>
            </div>
          </div>
          <div className="h-px bg-base-300" />
        </header>

        <main
          id="main-content"
          className={`mx-auto w-full ${CONTENT_MAX_WIDTH} grow px-4 py-10 lg:py-16`}
        >
          {children}
        </main>

        <SiteFooter settings={settings} />
      </div>

      <div className="drawer-side z-50">
        <label
          htmlFor={DRAWER_ID}
          className="drawer-overlay"
          aria-label="Fechar menu"
        />
        <div className="flex min-h-full w-full flex-col bg-base-100 sm:w-[24rem]">
          <div className="brand-rule" />
          <div className="flex items-center justify-between border-b border-base-300 p-4">
            <BrandMark
              logoUrl={settings?.logoUrl}
              siteName={siteName}
              asLink={false}
            />
            <button
              type="button"
              className="btn btn-ghost btn-square btn-sm"
              aria-label="Fechar menu"
              onClick={closeDrawer}
            >
              ✕
            </button>
          </div>

          <ul className="menu w-full flex-1 gap-1 overflow-y-auto p-4 text-base text-base-content">
            <li>
              <NavLink
                to="/busca"
                onClick={closeDrawer}
                className={({ isActive }) => (isActive ? "menu-active" : "")}
              >
                <SearchIcon className="h-4 w-4" />
                Buscar
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/"
                end
                onClick={closeDrawer}
                className={({ isActive }) => (isActive ? "menu-active" : "")}
              >
                Início
              </NavLink>
            </li>
            <MobileNav items={menu} onNavigate={closeDrawer} />
          </ul>

          <div className="border-t border-base-300 p-4">
            <div className="flex flex-col gap-2">
              <Link
                to="/contato"
                className="btn btn-primary w-full"
                onClick={closeDrawer}
              >
                Fale com o FICAS
              </Link>
              <Link
                to="/apoie"
                className="btn btn-outline w-full"
                onClick={closeDrawer}
              >
                Apoie
              </Link>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <SocialLinks links={social} />
              <Link
                to="/admin/login"
                onClick={closeDrawer}
                className="link link-hover text-xs text-base-content/55"
              >
                Painel
              </Link>
            </div>
          </div>
        </div>
      </div>

      <ShareSidebar settings={settings} />
    </div>
  );
}
