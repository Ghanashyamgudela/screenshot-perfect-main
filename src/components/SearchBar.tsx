import { useState, type FormEvent } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Search } from "lucide-react";

export function SearchBar({ className = "" }: { className?: string }) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const q = query.trim();
    void navigate({ to: "/shows", search: q ? { q } : {} });
  }

  return (
    <form
      role="search"
      onSubmit={onSubmit}
      className={`flex h-[46px] items-center gap-2 rounded-full bg-snow pl-4 pr-3 shadow-soft ${className}`}
    >
      <button type="submit" aria-label="Search" className="shrink-0 text-ink">
        <Search className="size-5" strokeWidth={2.6} />
      </button>
      <input
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search your favorite shows..."
        aria-label="Search your favorite shows"
        className="min-w-0 flex-1 bg-transparent text-[13px] text-ink outline-hidden placeholder:text-muted-foreground"
      />
    </form>
  );
}
