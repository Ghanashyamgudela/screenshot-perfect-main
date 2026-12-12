import { Link } from "@tanstack/react-router";
import { BookOpen, ChevronDown, Gamepad2, Smile, Tv } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const links = [
  { to: "/shows", label: "My Shows", icon: Tv },
  { to: "/games", label: "My Games", icon: Gamepad2 },
  { to: "/stories", label: "My Stories", icon: BookOpen },
  { to: "/characters", label: "My Friends", icon: Smile },
] as const;

export function ProfileMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label="Profile menu"
        className="group flex shrink-0 items-center gap-2 rounded-full text-snow outline-hidden focus-visible:ring-3 focus-visible:ring-sun"
      >
        <span className="block size-[46px] overflow-hidden rounded-full border-[3px] border-snow bg-sky lg:size-[54px]">
          <img
            src="/images/game-character.png"
            alt=""
            width={600}
            height={600}
            className="size-full scale-150 object-cover object-[35%_40%]"
          />
        </span>
        <ChevronDown className="size-4 transition-transform group-data-[state=open]:rotate-180" strokeWidth={3} />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48 rounded-2xl font-display">
        <DropdownMenuLabel>Hi, Toon Fan!</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {links.map(({ to, label, icon: Icon }) => (
          <DropdownMenuItem key={to} asChild className="cursor-pointer rounded-xl">
            <Link to={to}>
              <Icon className="size-4" />
              {label}
            </Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
