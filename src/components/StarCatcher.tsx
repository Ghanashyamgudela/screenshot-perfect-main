import { useEffect, useState } from "react";
import { Star } from "lucide-react";

const ROUND_SECONDS = 20;
const holes = [0, 1, 2, 3, 4, 5, 6, 7, 8];

export function StarCatcher() {
  const [running, setRunning] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(ROUND_SECONDS);
  const [spot, setSpot] = useState(4);

  useEffect(() => {
    if (!running) return;
    const clock = setInterval(() => setTimeLeft((seconds) => seconds - 1), 1000);
    const mover = setInterval(() => setSpot(Math.floor(Math.random() * holes.length)), 850);
    return () => {
      clearInterval(clock);
      clearInterval(mover);
    };
  }, [running]);

  useEffect(() => {
    if (timeLeft <= 0) setRunning(false);
  }, [timeLeft]);

  function start() {
    setScore(0);
    setTimeLeft(ROUND_SECONDS);
    setRunning(true);
  }

  function catchStar(hole: number) {
    if (!running || hole !== spot) return;
    setScore((points) => points + 1);
    setSpot((current) => (current + 1 + Math.floor(Math.random() * (holes.length - 1))) % holes.length);
  }

  const finished = !running && timeLeft <= 0;

  return (
    <div className="rounded-[28px] bg-linear-to-br from-lavender to-lavender-light p-5 shadow-soft">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-2xl font-semibold">Star Catcher</h2>
        <p className="font-display text-lg" aria-live="polite">
          Score: <span data-testid="score">{score}</span> · Time: {Math.max(timeLeft, 0)}s
        </p>
      </div>
      <p className="mt-1 text-sm">Tap the star before it jumps away. You have {ROUND_SECONDS} seconds!</p>
      <div className="mx-auto mt-4 grid max-w-sm grid-cols-3 gap-3">
        {holes.map((hole) => (
          <button
            key={hole}
            type="button"
            onClick={() => catchStar(hole)}
            aria-label={running && hole === spot ? "Star" : "Empty spot"}
            className="grid aspect-square place-items-center rounded-2xl bg-grape-deep transition-transform active:scale-95"
          >
            {running && hole === spot ? <Star className="size-12 fill-sun text-sun" /> : null}
          </button>
        ))}
      </div>
      <div className="mt-5 text-center">
        {finished ? <p className="mb-3 font-display text-xl">Time's up! You caught {score} stars.</p> : null}
        {running ? null : (
          <button type="button" onClick={start} className="btn-toon h-12 px-8 text-lg">
            {finished ? "Play again" : "Start game"}
          </button>
        )}
      </div>
    </div>
  );
}
