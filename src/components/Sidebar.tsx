import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  BookOpen,
  Calculator,
  CalendarDays,
  Ellipsis,
  Gamepad2,
  Hash,
  Home,
  Languages,
  Lightbulb,
  Map,
  Menu,
  Quote,
  ScrollText,
  X,
} from "lucide-react";

const navItems = [
  { to: "/", label: "హోమ్", english: "Home", icon: Home, color: "var(--sun)" },
  {
    to: "/slokas",
    label: "శ్లోకాలు ",
    english: "Verses",
    icon: BookOpen,
    color: "var(--lavender-light)",
  },
  {
    to: "/telugu-aksharamala",
    label: "తెలుగు అక్షరాలు",
    english: "Telugu Alphabets",
    icon: Languages,
    color: "var(--sky)",
  },
  {
    to: "/telugu-panchangam",
    label: "తెలుగు పంచంగం",
    english: "Telugu Panchangam",
    icon: CalendarDays,
    color: "var(--peach)",
  },
  {
    to: "/sankhya-vachakalu",
    label: "సంఖ్యా జ్ఞానమాలిక ",
    english: " Numbered groupings",
    icon: Hash,
    color: "var(--mint)",
  },
  { to: "/vedhalu", label: "వేదాలు ", english: "Vedas", icon: ScrollText, color: "var(--candy)" },
  {
    to: "/podupu-kathalu",
    label: "పొడుపు కథలు",
    english: "Riddle Questions",
    icon: Lightbulb,
    color: "var(--sun-deep)",
  },
  {
    to: "/samethalu",
    label: "సామెతలు",
    english: "Samethalu",
    icon: Quote,
    color: "var(--sky-light)",
  },
  {
    to: "/stories",
    label: "కథల ప్రపంచం",
    english: "Stories",
    icon: BookOpen,
    color: "var(--lavender)",
  },
  {
    to: "/lekkala-lokam",
    label: "లెక్కల లోకం",
    english: "Tabulation World",
    icon: Calculator,
    color: "var(--mint-light)",
  },
  {
    to: "/mana-desam",
    label: "మన భారతదేశం",
    english: "Our Country",
    icon: Map,
    color: "color-mix(in oklab, var(--candy) 70%, var(--snow))",
  },
  {
    to: "/games",
    label: "ఆటల ప్రపంచం",
    english: "World of Games",
    icon: Gamepad2,
    color: "color-mix(in oklab, var(--sky) 55%, var(--lavender-light))",
  },
] as const;

const mobileNavRoutes = new Set(["/", "/stories", "/games"]);
const mobileNavItems = navItems.filter(({ to }) => mobileNavRoutes.has(to));
const mobileMoreItem = {
  to: "/more",
  label: "మరిన్ని",
  english: "More",
  icon: Ellipsis,
  color: "var(--sun)",
};

function NavItemText({
  label,
  english,
  compact = false,
}: {
  label: string;
  english?: string;
  compact?: boolean;
}) {
  return (
    <span
      className={compact ? "min-w-0 text-center leading-tight" : "min-w-0 flex-1 leading-tight"}
    >
      <span
        className={`block font-display text-[13px] font-semibold ${compact ? "max-[400px]:text-[11px]" : ""}`}
      >
        {label}
      </span>
      {english && (
        <span
          className={`mt-0.5 block text-[9px] leading-snug opacity-65 ${compact ? "line-clamp-2 max-[400px]:hidden" : ""}`}
        >
          {english}
        </span>
      )}
    </span>
  );
}

export function Sidebar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [mobileMenuOpen]);

  return (
    <>
      <aside className="sidebar-desktop sticky top-0 hidden h-screen min-w-0 flex-col bg-ink lg:flex">
        <Link
          to="/"
          className="sidebar-brand mx-auto mt-5 flex w-fit items-center gap-2"
          aria-label="Toon World home"
        >
          <img
            src="/images/logo-crown.png"
            alt=""
            width={90}
            height={70}
            className="sidebar-brand-logo shrink-0"
          />
          <span className="sidebar-brand-copy whitespace-nowrap font-display text-[15px] font-bold leading-[0.88] tracking-tight text-snow">
            KIDZ
            <br />
            WORLD
          </span>
        </Link>

        <nav
          aria-label="Main"
          className="sidebar-nav-scroll relative z-10 mt-5 flex min-h-0 flex-1 flex-col gap-1 px-2 pb-3"
        >
          {navItems.map(({ to, label, english, icon: Icon, color }) => (
            <Link
              key={to}
              to={to}
              activeOptions={{ exact: to === "/" }}
              aria-label={`${label} — ${english}`}
              title={label}
              className="sidebar-link group relative flex min-h-12 items-center gap-3 rounded-2xl px-2 py-2 font-display transition-all duration-200"
              activeProps={{
                className: "bg-sun text-ink shadow-soft",
                "data-nav-active": "true",
              }}
              inactiveProps={{ className: "text-snow hover:bg-snow/10" }}
            >
              <span className="sidebar-icon-tile grid size-10 shrink-0 place-items-center rounded-xl bg-snow/10 transition-all duration-200 group-hover:scale-105 group-hover:-rotate-3">
                {to === "/telugu-aksharamala" ? (
                  <img
                    src="/images/alp.png"
                    alt=""
                    width={40}
                    height={40}
                    className="sidebar-nav-icon size-10 object-contain"
                  />
                ) : (
                  <Icon className="sidebar-nav-icon size-5" strokeWidth={2.4} style={{ color }} />
                )}
              </span>
              <span className="sidebar-label min-w-0 flex-1 leading-tight">
                <span className="block font-display text-[13px] font-semibold">{label}</span>
                <span className="mt-0.5 block text-[10px] leading-snug opacity-65">{english}</span>
              </span>
            </Link>
          ))}
        </nav>

        <img
          src="/images/panda.png"
          alt="A waving panda"
          width={400}
          height={501}
          className="pointer-events-none absolute bottom-[19%] left-0 w-[148px] opacity-10 max-[900px]:hidden [@media(max-height:760px)]:hidden"
        />
      </aside>

      <nav
        aria-label="Main"
        className="mobile-bottom-nav fixed inset-x-0 bottom-0 z-50 grid h-20 grid-cols-4 border-t border-snow/10 bg-ink px-1 py-1.5 lg:hidden"
      >
        {mobileNavItems.map(({ to, label, english, icon: Icon }) => (
          <Link
            key={to}
            to={to}
            activeOptions={{ exact: to === "/" }}
            onClick={() => setMobileMenuOpen(false)}
            className="flex min-w-0 flex-col items-center justify-center gap-1 rounded-xl px-0.5 py-1 font-display transition-colors"
            activeProps={{
              className: "text-sun",
              "data-nav-active": "true",
            }}
            inactiveProps={{ className: "text-snow/80 hover:bg-snow/10" }}
          >
            <span className="mobile-nav-icon-wrap grid size-8 shrink-0 place-items-center rounded-full transition-colors">
              <Icon className="size-5" />
            </span>
            <NavItemText label={label} english={english} compact />
          </Link>
        ))}
        <button
          type="button"
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation-menu"
          onClick={() => setMobileMenuOpen((open) => !open)}
          className="flex min-w-0 flex-col items-center justify-center gap-1 rounded-xl px-0.5 py-1 font-display text-snow/80 transition-colors hover:bg-snow/10"
        >
          {mobileMenuOpen ? (
            <X className="size-5 shrink-0" />
          ) : (
            <Menu className="size-5 shrink-0" />
          )}
          <NavItemText label="మరిన్ని" english="Menu" compact />
        </button>
      </nav>

      {mobileMenuOpen && (
        <>
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setMobileMenuOpen(false)}
            className="mobile-menu-overlay fixed inset-0 bottom-20 z-40 bg-ink/45 lg:hidden"
          />
          <nav
            id="mobile-navigation-menu"
            aria-label="All navigation links"
            className="mobile-menu-panel sidebar-nav-scroll fixed inset-x-3 bottom-[5.25rem] z-50 max-h-[min(70vh,32rem)] overflow-y-auto rounded-3xl border border-snow/10 bg-ink p-3 shadow-2xl lg:hidden"
          >
            <div className="grid gap-1">
              {[...navItems, mobileMoreItem].map(({ to, label, english, icon: Icon, color }) => (
                <Link
                  key={to}
                  to={to}
                  activeOptions={{ exact: to === "/" }}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label={`${label} — ${english}`}
                  className="mobile-menu-link flex min-h-12 items-center gap-3 rounded-2xl px-3 py-2 font-display text-snow transition-colors hover:bg-snow/10"
                  activeProps={{
                    className: "bg-sun text-ink",
                    "data-nav-active": "true",
                  }}
                >
                  {to === "/telugu-aksharamala" ? (
                    <img
                      src="/images/alp.png"
                      alt=""
                      width={40}
                      height={40}
                      className="sidebar-nav-icon size-10 shrink-0 object-contain"
                    />
                  ) : (
                    <Icon
                      className="sidebar-nav-icon size-5 shrink-0"
                      strokeWidth={2.4}
                      style={{ color }}
                    />
                  )}
                  <NavItemText label={label} english={english} />
                </Link>
              ))}
            </div>
          </nav>
        </>
      )}
    </>
  );
}
