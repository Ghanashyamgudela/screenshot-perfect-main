import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageShell } from "@/components/PageShell";

const sections = [
  { to: "/shows", title: "Watch", text: "Popular shows, all in one place.", tone: "from-candy to-peach" },
  { to: "/games", title: "Play", text: "Quick games you can start right away.", tone: "from-lavender to-lavender-light" },
  { to: "/stories", title: "Explore", text: "Short stories for curious minds.", tone: "from-mint to-mint-light" },
] as const;

const learningLinks = [
  { to: "/slokas", title: "శ్లోకాలు", english: "Verses" },
  { to: "/telugu-aksharamala", title: "తెలుగు అక్షరాలు", english: "Telugu Alphabets" },
  { to: "/telugu-panchangam", title: "తెలుగు పంచంగం", english: "Telugu Panchangam" },
  { to: "/sankhya-vachakalu", title: "సంఖ్యా వాచకాలు", english: "Number words" },
  { to: "/vedhalu", title: "వేదాలు", english: "Vedas" },
  { to: "/podupu-kathalu", title: "పొడుపు కథలు", english: "Riddles" },
  { to: "/samethalu", title: "సామెతలు", english: "Proverbs" },
  { to: "/lekkala-lokam", title: "లెక్కల లోకం", english: "Maths world" },
  { to: "/mana-desam", title: "మన భారతదేశం", english: "Our country" },
] as const;

export const Route = createFileRoute("/more")({
  head: () => ({
    meta: [
      { title: "More — Toon World" },
      { name: "description", content: "What Toon World is and everything you can do here." },
      { property: "og:title", content: "More — Toon World" },
      { property: "og:description", content: "What Toon World is and everything you can do here." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: MorePage,
});

function MorePage() {
  return (
    <PageShell title="More" subtitle="Everything else in Toon World.">
      <div className="max-w-2xl">
        <h2 className="font-display text-2xl font-semibold">About Toon World</h2>
        <p className="mt-2 text-lg leading-relaxed">
          Toon World is a bright, friendly corner for cartoon fans: watch, play and explore, all from one place.
        </p>
      </div>
      <ul className="mt-8 grid gap-5 md:grid-cols-3">
        {sections.map((section) => (
          <li key={section.to}>
            <Link
              to={section.to}
              className={`group block rounded-3xl bg-linear-to-br ${section.tone} p-6 shadow-soft transition-transform duration-200 hover:-translate-y-1.5`}
            >
              <h3 className="flex items-center gap-2 font-display text-2xl font-semibold">
                {section.title}
                <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" strokeWidth={3} />
              </h3>
              <p className="mt-1">{section.text}</p>
            </Link>
          </li>
        ))}
      </ul>
      <section className="mt-10">
        <h2 className="font-display text-2xl font-semibold">More to explore</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {learningLinks.map(({ to, title, english }) => (
            <li key={to}>
              <Link
                to={to}
                className="flex items-center justify-between gap-3 rounded-2xl bg-snow p-4 shadow-soft transition-transform hover:-translate-y-0.5"
              >
                <span>
                  <span className="block font-display font-semibold">{title}</span>
                  <span className="text-sm text-muted-foreground">{english}</span>
                </span>
                <ArrowRight className="size-5 shrink-0" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </PageShell>
  );
}
