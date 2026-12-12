import { Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles, Star } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

export function PlayGames() {
  return (
    <section className="rounded-[28px] bg-linear-to-br from-lavender to-lavender-light p-3.5 shadow-soft">
      <SectionHeader title="Play Games" to="/games" icon={<Sparkles className="size-6" strokeWidth={2.6} />} />
      <div className="relative h-[220px] overflow-hidden rounded-2xl bg-linear-to-br from-lavender-light to-lavender p-4 xl:h-[190px]">
        <div className="relative z-10 flex h-full w-[52%] flex-col items-center justify-between text-center">
          <img src="/images/game-controller.svg" alt="" width={64} height={46} loading="lazy" className="w-14" />
          <p className="-rotate-3 font-display text-[22px] font-semibold leading-[1.1] text-ink">
            Jump into
            <br />
            fun games!
          </p>
          <Link to="/games" className="btn-toon h-9 px-5 text-sm">
            Play Now <ArrowRight className="size-4" strokeWidth={3} />
          </Link>
        </div>
        <Star aria-hidden="true" className="absolute left-[46%] top-5 size-7 rotate-12 fill-lavender text-ink" />
        <Star aria-hidden="true" className="absolute left-[54%] top-[52%] size-6 -rotate-12 fill-sun text-ink" />
        <Star aria-hidden="true" className="absolute bottom-3 left-[50%] size-7 rotate-6 fill-sun text-ink" />
        <img
          src="/images/game-character.png"
          alt="Bolt cheering with a raised fist"
          width={600}
          height={600}
          loading="lazy"
          className="absolute -bottom-5 -right-4 h-[112%] w-[62%] object-contain object-right-bottom"
        />
      </div>
    </section>
  );
}
