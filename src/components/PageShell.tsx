import type { ReactNode } from "react";

export function PageShell({ title, subtitle, children }: { title: string; subtitle: string; children: ReactNode }) {
  return (
    <main className="min-h-screen bg-cream">
      <header className="starfield bg-ink px-5 pb-14 pt-6 text-snow lg:px-10 lg:pt-28">
        <h1 className="font-display text-4xl font-bold lg:text-5xl">{title}</h1>
        <p className="mt-2 max-w-xl text-base text-snow/80">{subtitle}</p>
      </header>
      <div className="-mt-8 rounded-t-[32px] bg-cream px-5 py-8 lg:px-10">{children}</div>
    </main>
  );
}
