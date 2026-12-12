import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { shows } from "@/lib/toon-data";

export const Route = createFileRoute("/shows")({
  validateSearch: (search: Record<string, unknown>): { q?: string } => {
    const q = search["q"];
    return typeof q === "string" && q.trim() ? { q: q.trim() } : {};
  },
  head: () => ({
    meta: [
      { title: "Shows — Toon World" },
      { name: "description", content: "Browse the most popular cartoon shows on Toon World." },
      { property: "og:title", content: "Shows — Toon World" },
      { property: "og:description", content: "Browse the most popular cartoon shows on Toon World." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ShowsPage,
});

function ShowsPage() {
  const { q } = Route.useSearch();
  const needle = (q ?? "").toLowerCase();
  const results = shows.filter((show) => show.title.toLowerCase().includes(needle));

  return (
    <PageShell title="Shows" subtitle="Pick a favourite and settle in.">
      {q ? (
        <p className="mb-5 flex flex-wrap items-center gap-3 font-display text-lg">
          Results for “{q}”
          <Link to="/shows" className="rounded-full bg-ink px-4 py-1 text-sm text-snow">
            Show all
          </Link>
        </p>
      ) : null}
      {results.length === 0 ? (
        <p className="rounded-3xl bg-secondary p-8 text-center font-display text-xl">
          No shows match that search yet. Try another name!
        </p>
      ) : (
        <ul className="grid grid-cols-2 gap-5 md:grid-cols-3 xl:grid-cols-4">
          {results.map((show) => (
            <li
              key={show.title}
              className="group overflow-hidden rounded-3xl bg-card shadow-soft transition-transform duration-200 hover:-translate-y-1.5"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={show.image}
                  alt=""
                  width={400}
                  height={500}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <h2 className="font-display text-lg font-semibold leading-tight">{show.title}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{show.blurb}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </PageShell>
  );
}
