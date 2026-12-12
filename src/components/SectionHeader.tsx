import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

export function SectionHeader({
  title,
  to,
  icon,
}: {
  title: string;
  to: "/shows" | "/games" | "/stories";
  icon: ReactNode;
}) {
  return (
    <div className="mb-2.5 flex items-center justify-between gap-3 px-1.5">
      <h2 className="flex min-w-0 items-center gap-1.5 font-display text-[26px] font-semibold leading-none text-ink">
        <span className="shrink-0">{icon}</span>
        <span className="truncate">{title}</span>
      </h2>
      <Link
        to={to}
        aria-label={`See all ${title.toLowerCase()}`}
        className="group flex shrink-0 items-center gap-1.5 rounded-full px-2 py-1 font-display text-sm font-medium text-ink hover:bg-ink/10"
      >
        See All
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" strokeWidth={2.6} />
      </Link>
    </div>
  );
}
