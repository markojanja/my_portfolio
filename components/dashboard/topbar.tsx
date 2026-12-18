import { ChevronsUpDown, ExternalLink, LogOut } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { signOut } from "@/app/(admin)/dashboard/actions";

type TopbarUser = { name: string; email: string };

export function Topbar({ user }: { user?: TopbarUser }) {
  const name = user?.name ?? "Admin";
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center gap-3 border-b border-border bg-background/85 px-4 backdrop-blur-md sm:px-6">
      <SidebarTrigger className="-ml-1 size-9 text-muted-foreground hover:text-foreground" />
      <Separator orientation="vertical" className="h-5! self-center" />
      <p className="font-mono text-sm text-muted-foreground">
        <span className="text-primary">GET</span> /dashboard
      </p>

      <DropdownMenu>
        <DropdownMenuTrigger className="ml-auto flex items-center gap-3 rounded-full py-1 pr-2.5 pl-1 text-left transition-colors outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 data-popup-open:bg-muted">
          <Avatar className="size-9 after:hidden">
            <AvatarFallback className="bg-primary text-sm font-bold text-primary-foreground">
              {initials}
            </AvatarFallback>
          </Avatar>
          <span className="hidden min-w-0 flex-col leading-tight sm:flex">
            <span className="truncate text-sm font-semibold">{name}</span>
            {user ? (
              <span className="truncate text-xs text-muted-foreground">
                {user.email}
              </span>
            ) : null}
          </span>
          <ChevronsUpDown
            aria-hidden="true"
            className="hidden size-4 text-muted-foreground sm:block"
          />
          <span className="sr-only">Open account menu</span>
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end" sideOffset={8} className="w-64 p-1.5">
          <DropdownMenuGroup>
            <DropdownMenuLabel className="flex items-center gap-3 px-2 py-2">
              <Avatar className="size-10 after:hidden">
                <AvatarFallback className="bg-primary font-bold text-primary-foreground">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <span className="flex min-w-0 flex-col">
                <span className="truncate text-sm font-semibold text-foreground">
                  {name}
                </span>
                {user ? (
                  <span className="truncate text-xs font-normal">
                    {user.email}
                  </span>
                ) : null}
              </span>
            </DropdownMenuLabel>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            render={<a href="/" target="_blank" rel="noopener noreferrer" />}
            className="px-2 py-2"
          >
            <ExternalLink aria-hidden="true" />
            View live site
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <form action={signOut}>
            <DropdownMenuItem
              variant="destructive"
              nativeButton
              render={<button type="submit" />}
              className="w-full px-2 py-2"
            >
              <LogOut aria-hidden="true" />
              Sign out
            </DropdownMenuItem>
          </form>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
