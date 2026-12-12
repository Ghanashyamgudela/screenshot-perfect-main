import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { characters } from "@/lib/toon-data";

export const Route = createFileRoute("/characters")({
  head: () => ({
    meta: [
      { title: "Characters — Toon World" },
      { name: "description", content: "Meet Zippy, Foxo, Nib and the rest of the Toon World friends." },
      { property: "og:title", content: "Characters — Toon World" },
      { property: "og:description", content: "Meet Zippy, Foxo, Nib and the rest of the Toon World friends." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: CharactersPage,
});

function CharactersPage() {
  return (
    <PageShell title="Characters" subtitle="Meet your new friends.">
      <ul className="grid grid-cols-2 gap-5 md:grid-cols-3">
        {characters.map((character) => (
          <li
            key={character.name}
            className={`group overflow-hidden rounded-3xl ${character.tone} shadow-soft transition-transform duration-200 hover:-translate-y-1.5 hover:rotate-1`}
          >
            <div className="grid aspect-[4/3] place-items-center p-4">
              <img
                src={character.image}
                alt={character.name}
                width={character.width}
                height={character.height}
                loading="lazy"
                className="max-h-full w-auto object-contain transition-transform duration-300 group-hover:scale-110"
              />
            </div>
            <div className="bg-card p-4">
              <h2 className="font-display text-xl font-semibold">{character.name}</h2>
              <p className="text-sm text-muted-foreground">{character.role}</p>
            </div>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}
