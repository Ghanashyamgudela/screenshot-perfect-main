import { createFileRoute } from "@tanstack/react-router";
import { AdventureBanner } from "@/components/AdventureBanner";
import { HeroBanner } from "@/components/HeroBanner";
import { PlayGames } from "@/components/PlayGames";
import { PopularShows } from "@/components/PopularShows";
import { ReadStories } from "@/components/ReadStories";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Toon World — Step into a World of Cartoons" },
      { name: "description", content: "Watch popular shows, play fun games and read amazing stories in Toon World." },
      { property: "og:title", content: "Toon World — Step into a World of Cartoons" },
      { property: "og:description", content: "Watch popular shows, play fun games and read amazing stories in Toon World." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="bg-cream">
      <HeroBanner />
      <div className="grid gap-4 px-4 pb-4 pt-6 md:grid-cols-2 lg:px-7 xl:grid-cols-[518fr_405fr_490fr] xl:gap-3">
        <div className="min-w-0 md:col-span-2 xl:col-span-1">
          <PopularShows />
        </div>
        <div className="min-w-0">
          <PlayGames />
        </div>
        <div className="min-w-0">
          <ReadStories />
        </div>
      </div>
      <AdventureBanner />
    </main>
  );
}
