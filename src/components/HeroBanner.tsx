import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

const characterArtwork = {
  foxo: {
    src: "/images/hero-character-2.png",
    alt: "Foxo the purple fox",
    width: 1086,
    height: 1448,
  },
  zippy: {
    src: "/images/hero-character-1.png",
    alt: "Zippy the flying hero",
    width: 1024,
    height: 1536,
  },
  nib: {
    src: "/images/hero-character-3.png",
    alt: "Nib the hamster",
    width: 1104,
    height: 1424,
  },
  nibi: {
    src: "/images/Chanting.png",
    alt: "Nib the hamster",
    width: 1104,
    height: 1424,
  },
  bolt: {
    src: "/images/hero-character-4.png",
    alt: "A young cartoon hero",
    width: 1199,
    height: 1312,
  },
  panda: {
    src: "/images/panda.png",
    alt: "A waving panda",
    width: 400,
    height: 501,
  },
  game: {
    src: "/images/Tulasi.png",
    alt: "A child ready to play a game",
    width: 600,
    height: 600,
  },
  cos: {
    src: "/images/namaste.png",
    alt: "A space explorer",
    width: 600,
    height: 600,
  },
  cosmo: {
    src: "/images/Cosmo.png",
    alt: "A space explorer",
    width: 600,
    height: 600,
  },
  spaceship: {
    src: "/images/adventure-spaceship.png",
    alt: "A colorful spaceship",
    width: 900,
    height: 600,
  },
  castle: {
    src: "/images/adventure-castle.png",
    alt: "A fairytale castle",
    width: 600,
    height: 600,
  },
  storybook: {
    src: "/images/story-book.png",
    alt: "A glowing storybook",
    width: 600,
    height: 600,
  },
} as const;

const slides = [
  {
    top: "Step into a",
    middle: "World of",
    big: "Learning!",
    cta: "Let's Go!",
    to: "/shows",
    art: { main: "foxo", flyer: "zippy", sidekick: "nib", extra: "bolt" },
    dimensions: {
      main: { width: 1, height: 1 },
      flyer: { width: 1, height: 1 },
      sidekick: { width: 1, height: 1 },
      extra: { width: 1, height: 1 },
    },
    positions: {
      main: { x: 0, y: 0 },
      flyer: { x: 0, y: 0 },
      sidekick: { x: 0, y: 0 },
      extra: { x: 0, y: 0 },
    },
    padding: { main: 0, flyer: 0, sidekick: 0, extra: 0 },
  },
  {
    top: "Jump into a",
    middle: "World of",
    big: "Slokas!",
    cta: "Let's Go!",
    to: "/slokas",
    art: { main: "panda", flyer: "nibi", sidekick: "game", extra: "cos" },
    dimensions: {
      main: { width: 2.05, height: 1.85 },
      flyer: { width: 1.8, height: 1.8 },
      sidekick: { width: 1.15, height: 1.15 },
      extra: { width: 0.9, height: 0.9 },
    },
    positions: {
      main: { x: 5, y: 100 },
      flyer: { x: 17, y: 65 },
      sidekick: { x: 0, y: -4 },
      extra: { x: 0, y: 0 },
    },
    padding: { main: 0, flyer: 0, sidekick: 0, extra: 0 },
  },
  {
    top: "Dive into a",
    middle: "World of",
    big: "Stories!",
    cta: "Read Now!",
    to: "/stories",
    art: { main: "cosmo", flyer: "storybook", sidekick: "castle", extra: "panda" },
    dimensions: {
      main: { width: 1.1, height: 1.1 },
      flyer: { width: 0.8, height: 0.8 },
      sidekick: { width: 0.95, height: 0.95 },
      extra: { width: 0.85, height: 0.85 },
    },
    positions: {
      main: { x: 0, y: 0 },
      flyer: { x: 0, y: 0 },
      sidekick: { x: 0, y: 0 },
      extra: { x: 0, y: 0 },
    },
    padding: { main: 0, flyer: 0, sidekick: 0, extra: 0 },
  },
  {
    top: "Dive into a",
    middle: "World of",
    big: "Stories!",
    cta: "Read Now!",
    to: "/stories",
    art: { main: "game", flyer: "bolt", sidekick: "zippy", extra: "foxo" },
    dimensions: {
      main: { width: 1, height: 1 },
      flyer: { width: 0.85, height: 0.85 },
      sidekick: { width: 0.9, height: 0.9 },
      extra: { width: 0.9, height: 0.9 },
    },
    positions: {
      main: { x: 0, y: 0 },
      flyer: { x: 0, y: 0 },
      sidekick: { x: 0, y: 0 },
      extra: { x: 0, y: 0 },
    },
    padding: { main: 0, flyer: 0, sidekick: 0, extra: 0 },
  },
  {
    top: "Dive into a",
    middle: "World of",
    big: "Stories!",
    cta: "Read Now!",
    to: "/stories",
    art: { main: "spaceship", flyer: "panda", sidekick: "nib", extra: "game" },
    dimensions: {
      main: { width: 0.95, height: 0.95 },
      flyer: { width: 0.8, height: 0.8 },
      sidekick: { width: 0.9, height: 0.9 },
      extra: { width: 0.85, height: 0.85 },
    },
    positions: {
      main: { x: 0, y: 0 },
      flyer: { x: 0, y: 0 },
      sidekick: { x: 0, y: 0 },
      extra: { x: 0, y: 0 },
    },
    padding: { main: 0, flyer: 0, sidekick: 0, extra: 0 },
  },
  {
    top: "Dive into a",
    middle: "World of",
    big: "Stories!",
    cta: "Read Now!",
    to: "/stories",
    art: { main: "castle", flyer: "foxo", sidekick: "panda", extra: "bolt" },
    dimensions: {
      main: { width: 0.95, height: 0.95 },
      flyer: { width: 0.9, height: 0.9 },
      sidekick: { width: 0.85, height: 0.85 },
      extra: { width: 0.85, height: 0.85 },
    },
    positions: {
      main: { x: 0, y: 0 },
      flyer: { x: 0, y: 0 },
      sidekick: { x: 0, y: 0 },
      extra: { x: 0, y: 0 },
    },
    padding: { main: 0, flyer: 0, sidekick: 0, extra: 0 },
  },
  {
    top: "Dive into a",
    middle: "World of",
    big: "Stories!",
    cta: "Read Now!",
    to: "/stories",
    art: { main: "nib", flyer: "game", sidekick: "cosmo", extra: "storybook" },
    dimensions: {
      main: { width: 0.95, height: 0.95 },
      flyer: { width: 0.85, height: 0.85 },
      sidekick: { width: 0.9, height: 0.9 },
      extra: { width: 0.85, height: 0.85 },
    },
    positions: {
      main: { x: 0, y: 0 },
      flyer: { x: 0, y: 0 },
      sidekick: { x: 0, y: 0 },
      extra: { x: 0, y: 0 },
    },
    padding: { main: 0, flyer: 0, sidekick: 0, extra: 0 },
  },
  {
    top: "Dive into a",
    middle: "World of",
    big: "Stories!",
    cta: "Read Now!",
    to: "/stories",
    art: { main: "foxo", flyer: "spaceship", sidekick: "castle", extra: "zippy" },
    dimensions: {
      main: { width: 1.1, height: 1.1 },
      flyer: { width: 0.85, height: 0.85 },
      sidekick: { width: 0.9, height: 0.9 },
      extra: { width: 0.8, height: 0.8 },
    },
    positions: {
      main: { x: 0, y: 0 },
      flyer: { x: 0, y: 0 },
      sidekick: { x: 0, y: 0 },
      extra: { x: 0, y: 0 },
    },
    padding: { main: 0, flyer: 0, sidekick: 0, extra: 0 },
  },
] as const;

export function HeroBanner() {
  const [index, setIndex] = useState(0);
  const slide = slides[index] ?? slides[0];
  const isSlokasSlide = slide.to === "/slokas";
  const stageCharacters = [
    {
      ...characterArtwork[slide.art.main],
      dimensions: slide.dimensions.main,
      position: slide.positions.main,
      padding: slide.padding.main,
      className:
        "absolute left-[25%] top-[14%] z-10 h-auto w-[50%] lg:left-[50%] lg:top-[20%] lg:w-[20%]",
    },
    {
      ...characterArtwork[slide.art.flyer],
      dimensions: slide.dimensions.flyer,
      position: slide.positions.flyer,
      padding: slide.padding.flyer,
      className:
        "absolute left-[1%] top-[2%] z-20 h-auto w-[26%] lg:left-[37%] lg:top-[50%] lg:w-[10%]",
    },
    {
      ...characterArtwork[slide.art.sidekick],
      dimensions: slide.dimensions.sidekick,
      position: slide.positions.sidekick,
      padding: slide.padding.sidekick,
      className:
        "absolute left-[58%] top-[50%] z-30 h-auto w-[37%] lg:left-[68%] lg:top-[40%] lg:w-[15%]",
    },
    {
      ...characterArtwork[slide.art.extra],
      dimensions: slide.dimensions.extra,
      position: slide.positions.extra,
      padding: slide.padding.extra,
      className:
        "absolute left-[82%] top-[50%] z-30 h-auto w-[27%] lg:left-[80%] lg:top-[50%] lg:w-[15%]",
    },
  ];
  const go = (step: number) =>
    setIndex((current) => (current + step + slides.length) % slides.length);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured"
      className="relative isolate overflow-hidden bg-ink lg:h-[clamp(380px,28.5vw,470px)]"
    >
      {/* Left: sky scene */}
      <div className="relative h-[430px] overflow-hidden bg-linear-to-b from-sky to-sky-light lg:absolute lg:inset-y-0 lg:left-0 lg:h-auto lg:w-[62%] lg:rounded-tl-[64px] lg:rounded-tr-[140px]">
        {isSlokasSlide ? (
          <img
            src="/images/devotion.png"
            alt=""
            width={2164}
            height={727}
            className="absolute inset-0 size-full object-cover"
          />
        ) : (
          <>
            <img
              src="/images/hero-clouds.svg"
              alt=""
              width={900}
              height={300}
              className="absolute inset-x-0 top-0 w-full"
            />
            <div
              className="absolute bottom-[5%] left-0 flex h-[56%] w-max opacity-75"
              aria-hidden="true"
            >
              <img
                src="/images/hero-city.png"
                alt=""
                width={1200}
                height={800}
                fetchPriority="high"
                className="h-full w-auto max-w-none"
              />
              <img
                src="/images/hero-city.png"
                alt=""
                width={1200}
                height={800}
                className="-ml-6 h-full w-auto max-w-none -scale-x-100"
              />
              <img
                src="/images/hero-city.png"
                alt=""
                width={1200}
                height={800}
                className="-ml-6 h-full w-auto max-w-none"
              />
            </div>
            <img
              src="/images/hero-hills.png"
              alt=""
              width={500}
              height={400}
              className="absolute inset-x-0 bottom-0 h-[50%] w-full"
            />
            <img
              src="/images/logo-crown.png"
              alt=""
              width={64}
              height={54}
              className="absolute left-[72%] top-[6%] w-[9%] max-w-[68px] rotate-12 lg:left-[46%]"
            />
          </>
        )}

        <div
          aria-live="polite"
          className="absolute left-1/2 top-[15%] w-[min(92%,470px)] -translate-x-1/2 -rotate-3 text-center lg:left-[6%] lg:top-[19%] lg:translate-x-0"
        >
          <h1 className="font-display font-bold leading-[0.95] text-ink">
            <span className="block text-[clamp(28px,2.9vw,48px)]">{slide.top}</span>
            <span className="block text-[clamp(42px,4.2vw,70px)]">{slide.middle}</span>
            <span className="text-outline-ink block text-[clamp(62px,6vw,100px)] text-sun">
              {slide.big}
            </span>
          </h1>
          <p className="mt-3 font-display text-[clamp(18px,1.6vw,26px)] font-medium text-ink">
            Learn <span aria-hidden="true">•</span> Play <span aria-hidden="true">•</span> Grow
          </p>
          <Link
            to={slide.to}
            className="btn-toon mt-3 h-[clamp(48px,3.7vw,62px)] border-[3px] border-ink px-[clamp(28px,2.8vw,46px)] text-[clamp(18px,1.5vw,24px)] shadow-pop"
          >
            {slide.cta} <ArrowRight className="size-5" strokeWidth={3} />
          </Link>
        </div>
      </div>

      {/* Right: character stage */}
      <div className="relative h-[300px] sm:h-[440px] lg:pointer-events-none lg:absolute lg:inset-0 lg:h-auto">
        <div className="absolute left-[4%] top-[12%] h-[150%] w-[120%] rounded-[50%] bg-linear-to-br from-sun to-sun-deep lg:left-[47%] lg:top-[10%] lg:h-[170%] lg:w-[80%]" />
        {stageCharacters.map(
          ({ src, alt, width, height, dimensions, position, padding, className }) => (
            <img
              key={src}
              src={src}
              alt={alt}
              width={width}
              height={height}
              className={className}
              style={{
                transform: `translate(${position.x}px, ${position.y}px) scale(${dimensions.width}, ${dimensions.height})`,
                padding: `${padding}px`,
              }}
            />
          ),
        )}

        <Link
          to="/characters"
          className="pointer-events-auto absolute bottom-14 left-3 z-40 -rotate-6 rounded-[46%_54%_50%_50%/55%_48%_52%_45%] bg-ink px-6 py-4 text-center font-display text-lg font-bold leading-tight text-snow transition-transform hover:scale-110 lg:bottom-auto lg:left-auto lg:right-[1.5%] lg:top-[26%] lg:px-7 lg:py-5 lg:text-[clamp(18px,1.5vw,26px)]"
        >
          <span aria-hidden="true" className="absolute -left-2 top-1/3 size-4 rotate-45 bg-ink" />
          Explore
          <br />
          More!
        </Link>

        <div className="pointer-events-auto absolute bottom-4 right-4 z-40 flex gap-3 lg:right-6">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous slide"
            className="grid size-11 place-items-center rounded-full bg-snow text-ink shadow-soft transition-transform hover:scale-110"
          >
            <ChevronLeft className="size-6" strokeWidth={3} />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next slide"
            className="grid size-11 place-items-center rounded-full bg-snow text-ink shadow-soft transition-transform hover:scale-110"
          >
            <ChevronRight className="size-6" strokeWidth={3} />
          </button>
        </div>

        <div className="pointer-events-auto absolute bottom-5 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 rounded-full bg-cream px-3 py-2 lg:bottom-2 lg:left-[46%]">
          {slides.map((item, dot) => (
            <button
              key={dot}
              type="button"
              onClick={() => setIndex(dot)}
              aria-label={`Go to slide ${dot + 1}`}
              aria-current={dot === index}
              className={`h-2.5 rounded-full transition-all ${dot === index ? "w-10 bg-ink" : "w-2.5 bg-ink/25 hover:bg-ink/50"}`}
            />
          ))}
        </div>
      </div>

      <svg
        aria-hidden="true"
        viewBox="0 0 1440 40"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 -bottom-px z-[5] h-6 w-full fill-cream lg:h-9"
      >
        <path d="M0 40V22C200 0 420 34 700 18s450-14 740 2v20Z" />
      </svg>
    </section>
  );
}
