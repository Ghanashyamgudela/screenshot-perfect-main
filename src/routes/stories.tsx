import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { stories } from "@/lib/toon-data";

export const Route = createFileRoute("/stories")({
  head: () => ({
    meta: [
      { title: "Stories — Toon World" },
      { name: "description", content: "Discover amazing short stories to read on Toon World." },
      { property: "og:title", content: "Stories — Toon World" },
      { property: "og:description", content: "Discover amazing short stories to read on Toon World." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: StoriesPage,
});

function StoriesPage() {
  return (
    <PageShell title="Stories" subtitle="Discover amazing stories!">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_280px]">
        <ul className="grid gap-4">
          {stories.map((story) => (
            <li key={story.title}>
              <details className="group rounded-3xl bg-linear-to-br from-mint to-mint-light p-5 shadow-soft">
                <summary className="flex cursor-pointer items-center justify-between gap-3 font-display text-xl font-semibold">
                  <span className="min-w-0">{story.title}</span>
                  <span className="shrink-0 rounded-full bg-ink px-3 py-1 text-xs font-bold text-snow">
                    {story.minutes} min read
                  </span>
                </summary>
                <p className="mt-4 text-lg leading-relaxed">{story.text}</p>
              </details>
            </li>
          ))}
        </ul>
        <img
          src="/images/story-castle.png"
          alt="A fairy-tale castle at twilight"
          width={480}
          height={480}
          className="hidden aspect-square w-full rounded-3xl object-cover shadow-soft lg:block"
        />
      </div>
    </PageShell>
  );
}
