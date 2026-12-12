import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Lock } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { StarCatcher } from "@/components/StarCatcher";
import { comingSoonGames } from "@/lib/toon-data";

export const Route = createFileRoute("/games")({
  head: () => ({
    meta: [
      { title: "Games — Toon World" },
      {
        name: "description",
        content: "Jump into fun cartoon games on Toon World, starting with Star Catcher.",
      },
      { property: "og:title", content: "Games — Toon World" },
      {
        property: "og:description",
        content: "Jump into fun cartoon games on Toon World, starting with Star Catcher.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: GamesPage,
});

function GamesPage() {
  return (
    <PageShell title="Games" subtitle="Jump into fun games!">
      <Link
        to="/grandma-quiz"
        className="mb-6 flex flex-col items-center gap-4 rounded-[28px] border-2 border-sun/60 bg-linear-to-r from-peach via-cream to-mint-light p-4 shadow-soft transition-transform hover:-translate-y-1 sm:flex-row sm:p-5"
      >
        <img
          src="/images/grandmother.png"
          alt=""
          width={1536}
          height={1024}
          className="h-28 w-full rounded-2xl object-cover object-[center_24%] sm:h-24 sm:w-36"
        />
        <span className="min-w-0 flex-1 text-center sm:text-left">
          <span className="block font-display text-xl font-bold text-ink">అమ్మమ్మతో తెలుగు క్విజ్</span>
          <span className="mt-1 block text-sm text-ink/70">
            అమ్మమ్మతో కలిసి ప్రశ్నలకు జవాబులు చెప్పి చూడు!
          </span>
        </span>
        <span className="btn-toon h-11 shrink-0 px-5">
          ఆడదాం
          <ArrowRight className="size-4" />
        </span>
      </Link>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <StarCatcher />
        <ul className="grid content-start gap-4">
          {comingSoonGames.map((game) => (
            <li
              key={game}
              className="flex items-center justify-between gap-3 rounded-3xl bg-secondary p-5"
            >
              <span className="min-w-0 truncate font-display text-xl font-semibold">{game}</span>
              <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-ink px-3 py-1 text-xs font-bold text-snow">
                <Lock className="size-3" /> Coming soon
              </span>
            </li>
          ))}
        </ul>
      </div>
    </PageShell>
  );
}
