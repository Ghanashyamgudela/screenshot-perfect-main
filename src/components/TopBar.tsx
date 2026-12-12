import { Link } from "@tanstack/react-router";
import { ProfileMenu } from "./ProfileMenu";
import { SearchBar } from "./SearchBar";

export function TopBar() {
  return (
    <div className="flex items-center gap-3 bg-ink px-4 py-3 lg:absolute lg:right-7 lg:top-7 lg:z-40 lg:gap-9 lg:bg-transparent lg:p-0">
      <Link to="/" aria-label="Toon World home" className="flex shrink-0 items-center gap-2 lg:hidden">
        <img src="/images/logo-crown.png" alt="" width={64} height={54} className="w-9" />
        <span className="hidden font-display text-lg font-bold leading-none text-snow sm:block">TOON WORLD</span>
      </Link>
      <SearchBar className="min-w-0 flex-1 lg:w-[248px] lg:flex-none" />
      <ProfileMenu />
    </div>
  );
}
