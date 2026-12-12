import { Link } from "@tanstack/react-router";
import { Clover } from "lucide-react";
import { shows } from "@/lib/toon-data";
import { SectionHeader } from "./SectionHeader";

export function PopularShows() {
  return (
    <section className="rounded-[28px] bg-linear-to-br from-candy to-peach p-3.5 shadow-soft">
      <SectionHeader title="Popular Shows" to="/shows" icon={<Clover className="size-6" strokeWidth={2.6} />} />
      <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
        {shows.slice(0, 3).map((show) => (
          <li key={show.title}>
            <Link
              to="/shows"
              search={{ q: show.title }}
              className="group relative block aspect-[4/5] overflow-hidden rounded-2xl bg-ink shadow-soft transition-transform duration-200 hover:-translate-y-1.5 hover:-rotate-2 xl:aspect-auto xl:h-[190px]"
            >
              <img
                src={show.image}
                alt=""
                width={400}
                height={500}
                loading="lazy"
                className="absolute inset-0 size-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink/85 to-transparent px-2 pb-2.5 pt-10 text-center font-display text-[15px] font-semibold leading-[1.1] text-snow">
                {show.title}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
