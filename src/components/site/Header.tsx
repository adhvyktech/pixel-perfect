import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { ArrowUpRight, ChevronDown, X } from "lucide-react";
import { site } from "@/content/site";
import { logoUrl } from "@/content/images";
import { Dots } from "./Dots";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [projectsOpen, setProjectsOpen] = useState(false);
  const location = useLocation();
  const path = location.pathname;
  const activeIdx = site.nav.findIndex((n) => (n.to === "/" ? path === "/" : path.startsWith(n.to)));

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    setOpen(false);
    setProjectsOpen(false);
  }, [path, location.search]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setProjectsOpen(false);
      }
    };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled
            ? "bg-graphite/95 backdrop-blur-md shadow-sm"
            : "bg-gradient-to-b from-graphite/80 via-graphite/30 to-transparent"
        )}
      >
        <div className="flex items-stretch">
          {/* Transparent Logo */}
          <Link
            to="/"
            aria-label="D’Dezignz Interiors — home"
            className={cn(
              "group relative flex items-center px-4 transition-all duration-500 md:px-8",
              scrolled ? "h-16 py-2" : "h-20 py-3 md:h-24"
            )}
          >
            <img
              src={logoUrl}
              alt="D’Dezignz Interiors"
              style={{
                filter:
                  "drop-shadow(0 0 1.5px #ffffff) drop-shadow(0 0 1.5px #ffffff) drop-shadow(0 0 5px rgba(255,255,255,0.95)) drop-shadow(0 0 14px rgba(255,255,255,0.7))",
              }}
              className={cn(
                "w-auto object-contain transition-all duration-500 group-hover:scale-[1.02]",
                scrolled ? "h-10 md:h-11" : "h-12 md:h-15"
              )}
            />
          </Link>

          {/* Desktop Navigation: HOME, SERVICES, PROJECTS (with child menu), JOURNAL */}
          <nav aria-label="Primary" className="hidden flex-1 items-center justify-center gap-8 xl:gap-11 lg:flex">
            {site.nav.slice(0, 4).map((n) => {
              const active = n.to === "/" ? path === "/" : path.startsWith(n.to);
              if (n.children && n.children.length > 0) {
                return (
                  <div
                    key={n.to}
                    className="relative"
                    onMouseEnter={() => setProjectsOpen(true)}
                    onMouseLeave={() => setProjectsOpen(false)}
                  >
                    <Link
                      to={n.to}
                      aria-haspopup="true"
                      aria-expanded={projectsOpen}
                      className={cn(
                        "link-u inline-flex items-center gap-1.5 font-display text-sm font-medium uppercase tracking-[0.15em] transition-colors py-2",
                        active ? "text-teal [background-size:100%_1px]" : "text-paper/85 hover:text-paper"
                      )}
                    >
                      {n.label}
                      <ChevronDown
                        className={cn(
                          "size-3.5 transition-transform duration-300",
                          projectsOpen && "rotate-180 text-teal"
                        )}
                      />
                    </Link>

                    {/* Projects Child Menu Dropdown */}
                    <div
                      className={cn(
                        "absolute left-1/2 top-full pt-2 -translate-x-1/2 transition-all duration-200",
                        projectsOpen
                          ? "pointer-events-auto translate-y-0 opacity-100"
                          : "pointer-events-none -translate-y-1 opacity-0"
                      )}
                    >
                      <div className="w-72 border border-line-dark bg-graphite/98 backdrop-blur-md p-2 shadow-xl">
                        {n.children.map((child) => (
                          <Link
                            key={child.to}
                            to={child.to}
                            onClick={() => setProjectsOpen(false)}
                            className="group/item block px-4 py-3 transition-colors hover:bg-graphite-2"
                          >
                            <span className="flex items-center justify-between font-display text-xs font-semibold uppercase tracking-[0.14em] text-paper group-hover/item:text-teal">
                              {child.label}
                              <ArrowUpRight className="size-3.5 opacity-60 transition-transform group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 group-hover/item:opacity-100" />
                            </span>
                            {child.description && (
                              <span className="mt-1 block text-[0.72rem] leading-snug text-stone">
                                {child.description}
                              </span>
                            )}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={n.to}
                  to={n.to}
                  className={cn(
                    "link-u font-display text-sm font-medium uppercase tracking-[0.15em] transition-colors py-2",
                    active ? "text-teal [background-size:100%_1px]" : "text-paper/85 hover:text-paper"
                  )}
                >
                  {n.label}
                </Link>
              );
            })}
          </nav>

          {/* Action CTAs */}
          <div className="ml-auto flex items-center gap-5 pr-4 md:pr-8">
            <span className="hidden lg:inline-flex">
              <Dots active={activeIdx < 0 ? 0 : activeIdx} k={path} />
            </span>
            <Link
              to="/contact"
              className="hidden items-center gap-2 border border-teal px-5 py-3 font-display text-xs font-semibold uppercase tracking-[0.16em] text-paper transition-all hover:bg-teal hover:text-snow sm:inline-flex"
            >
              Start a project <ArrowUpRight className="size-4" />
            </Link>
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className="flex flex-col gap-[6px] p-2 lg:hidden text-paper"
            >
              <span className="block h-[2px] w-8 bg-paper" />
              <span className="block h-[2px] w-5 self-end bg-teal" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen navigation modal */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        aria-hidden={!open}
        className={cn(
          "fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-graphite text-paper transition-[clip-path] duration-700 [transition-timing-function:var(--ease-arch)]",
          open ? "[clip-path:inset(0)]" : "pointer-events-none [clip-path:inset(0_0_100%_0)]"
        )}
      >
        <div className="flex items-center justify-between border-b border-line-dark px-5 py-5 md:px-10">
          <Link to="/" onClick={() => setOpen(false)} className="inline-flex py-1">
            <img
              src={logoUrl}
              alt="D’Dezignz Interiors"
              style={{
                filter:
                  "drop-shadow(0 0 1.5px #ffffff) drop-shadow(0 0 1.5px #ffffff) drop-shadow(0 0 5px rgba(255,255,255,0.95)) drop-shadow(0 0 14px rgba(255,255,255,0.7))",
              }}
              className="h-10 w-auto"
            />
          </Link>
          <button
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            tabIndex={open ? 0 : -1}
            className="p-2 text-paper hover:text-teal transition-colors"
          >
            <X className="size-7" />
          </button>
        </div>

        <nav className="flex flex-1 flex-col justify-center gap-1 px-5 py-6 md:px-10">
          {site.nav.map((n, i) => (
            <div key={n.to} className="border-b border-line-dark py-3">
              <Link
                to={n.to}
                onClick={() => setOpen(false)}
                tabIndex={open ? 0 : -1}
                className={cn(
                  "group flex items-baseline gap-4 transition-all duration-700",
                  open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                )}
                style={{ transitionDelay: open ? `${150 + i * 60}ms` : "0ms" }}
              >
                <span className="label text-teal">0{i + 1}</span>
                <span
                  className={cn(
                    "font-display text-[clamp(2rem,8vw,3.4rem)] font-bold uppercase leading-none tracking-tight transition-colors group-hover:text-teal",
                    (n.to === "/" ? path === "/" : path.startsWith(n.to)) && "text-teal"
                  )}
                >
                  {n.label}
                </span>
              </Link>
              {n.children && n.children.length > 0 && (
                <div className="mt-2.5 flex flex-wrap gap-x-5 gap-y-2 pl-9">
                  {n.children.map((child) => (
                    <Link
                      key={child.to}
                      to={child.to}
                      onClick={() => setOpen(false)}
                      tabIndex={open ? 0 : -1}
                      className="font-mono text-xs uppercase tracking-widest text-stone hover:text-teal transition-colors"
                    >
                      ↳ {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="border-t border-line-dark px-5 py-6 md:px-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-sm text-stone">
          <div className="space-y-1">
            <a href={`tel:${site.phones[0]!.replace(/\s/g, "")}`} tabIndex={open ? 0 : -1} className="block hover:text-teal">
              {site.phones[0]}
            </a>
            <a href={`mailto:${site.email}`} tabIndex={open ? 0 : -1} className="block hover:text-teal">
              {site.email}
            </a>
          </div>
          <div className="flex flex-wrap gap-4">
            {site.socials.map((s) => (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={open ? 0 : -1}
                className="text-xs uppercase tracking-widest text-paper/80 hover:text-teal transition-colors"
              >
                {s.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
