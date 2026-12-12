import { Link } from "@tanstack/react-router";
import { ArrowRight, Sparkle } from "lucide-react";

export function AdventureBanner() {
  return (
    <section className="starfield relative isolate overflow-hidden bg-ink text-snow">
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 40"
        preserveAspectRatio="none"
        className="absolute inset-x-0 -top-px h-7 w-full fill-cream"
      >
        <path d="M0 0h1440v14c-240 20-440-12-680 2S300 36 0 12Z" />
      </svg>

      <Sparkle aria-hidden="true" className="absolute left-[3%] top-10 size-4 fill-lavender text-lavender" />
      <Sparkle aria-hidden="true" className="absolute left-[25%] top-[52%] size-4 fill-sun text-sun" />
      <Sparkle aria-hidden="true" className="absolute left-[74%] bottom-4 size-3 fill-lavender text-lavender" />
      <div aria-hidden="true" className="absolute -bottom-[70%] left-[60%] hidden aspect-[2/1] w-[20%] rounded-[50%] bg-grape md:block" />

      {/* Spaceship with its pilot */}
      <div className="absolute -bottom-9 left-[1%] hidden w-[15%] max-w-[240px] md:block">
        <img
          src="/images/adventure-character.png"
          alt="Cosmo the astronaut waving"
          width={600}
          height={600}
          loading="lazy"
          className="absolute -top-[26%] left-[36%] w-[38%]"
        />
        <img
          src="/images/adventure-spaceship.png"
          alt="A cartoon rocket ship"
          width={900}
          height={600}
          loading="lazy"
          className="relative h-auto w-full"
        />
      </div>

      <div className="relative flex min-h-[160px] flex-col items-center justify-center gap-5 px-5 pb-8 pt-12 text-center md:pl-[18%] md:pr-[19%] lg:flex-row lg:gap-8 lg:pb-5 lg:pt-9 xl:gap-14">
        <div className="min-w-0">
          <h2 className="-rotate-3 font-script text-[clamp(40px,4.1vw,70px)] leading-none">
            Your Adventure <span className="text-sun">Awaits!</span>
          </h2>
          <p className="mt-2 text-[clamp(14px,1.1vw,18px)]">
            Explore new worlds, meet new friends and have endless fun!
          </p>
        </div>
        <Link to="/characters" className="btn-toon h-[58px] shrink-0 px-7 text-xl">
          Join the Fun <ArrowRight className="size-5" strokeWidth={3} />
        </Link>
      </div>

      {/* Castle on its hill */}
      <div aria-hidden="true" className="absolute -bottom-[45%] -right-[5%] hidden aspect-square w-[25%] rounded-full bg-linear-to-b from-sky to-sky-light md:block" />
      <img
        src="/images/adventure-castle.png"
        alt="A castle on a green hill"
        width={600}
        height={600}
        loading="lazy"
        className="absolute -bottom-12 right-[1%] hidden w-[14%] md:block"
      />
    </section>
  );
}
