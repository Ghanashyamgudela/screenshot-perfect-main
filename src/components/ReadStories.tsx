import { Link } from "@tanstack/react-router";
import { ArrowRight, Clover } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

export function ReadStories() {
  return (
    <section className="rounded-[28px] bg-linear-to-br from-mint to-mint-light p-3.5 shadow-soft">
      <SectionHeader title="Read Stories" to="/stories" icon={<Clover className="size-6" strokeWidth={2.6} />} />
      <div className="grid h-[220px] grid-cols-[minmax(0,1fr)_30%] gap-2 xl:h-[190px]">
        <div className="relative overflow-hidden rounded-2xl bg-linear-to-br from-grape to-grape-deep">
          <div aria-hidden="true" className="starfield absolute inset-0 opacity-70" />
          <img
            src="/images/story-book.png"
            alt="A glowing open storybook"
            width={600}
            height={600}
            loading="lazy"
            className="absolute -left-3 bottom-0 h-[96%] w-auto max-w-none"
          />
          <p className="absolute right-3 top-4 w-[48%] -rotate-3 text-center font-display text-[21px] font-semibold leading-[1.1] text-snow">
            Discover amazing stories!
          </p>
          <Link to="/stories" className="btn-toon absolute bottom-3.5 right-4 h-9 px-5 text-sm">
            Read Now <ArrowRight className="size-4" strokeWidth={3} />
          </Link>
        </div>
        <Link
          to="/stories"
          aria-label="Open the story castle"
          className="group block overflow-hidden rounded-2xl shadow-soft transition-transform duration-200 hover:-translate-y-1.5 hover:rotate-2"
        >
          <img
            src="/images/story-castle.png"
            alt="A fairy-tale castle at twilight"
            width={480}
            height={480}
            loading="lazy"
            className="size-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
        </Link>
      </div>
    </section>
  );
}
