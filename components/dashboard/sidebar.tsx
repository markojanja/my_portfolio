"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ExternalLink,
  FolderKanban,
  Inbox,
  LayoutGrid,
  Sparkles,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";

// Add new pages here. Each group becomes its own section in the sidebar.
const NAV_GROUPS = [
  {
    label: "General",
    items: [
      { href: "/dashboard", label: "Overview", icon: LayoutGrid },
      { href: "/dashboard/messages", label: "Messages", icon: Inbox },
    ],
  },
  {
    label: "Content",
    items: [
      { href: "/dashboard/projects", label: "Projects", icon: FolderKanban },
      { href: "/dashboard/skills", label: "Skills", icon: Sparkles },
    ],
  },
];

// Menu items: a teal bar on the left marks the active page.
const itemClass =
  "relative h-9 text-sidebar-foreground/70 hover:text-sidebar-foreground data-active:text-sidebar-foreground data-active:[&_svg]:text-sidebar-primary before:absolute before:inset-y-2 before:left-0 before:w-0.75 before:rounded-r-full before:bg-sidebar-primary before:opacity-0 data-active:before:opacity-100 group-data-[collapsible=icon]:before:hidden";

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="px-4 pt-5 pb-4">
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-md text-lg font-extrabold tracking-[-0.02em] text-sidebar-foreground"
        >
          {/* Short mark, shown when the sidebar is collapsed to icons */}
          <span
            aria-hidden="true"
            className="grid size-8 shrink-0 place-items-center rounded-lg bg-sidebar-primary text-base text-sidebar-primary-foreground"
          >
            m
          </span>
          <span className="truncate group-data-[collapsible=icon]:hidden">
            marko<span className="text-sidebar-primary">.</span>janjic
          </span>
        </Link>
        <p className="mt-1 pl-10.5 font-mono text-xs text-sidebar-foreground/50 group-data-[collapsible=icon]:hidden">
          ~/dashboard
        </p>
      </SidebarHeader>

      <SidebarContent>
        {NAV_GROUPS.map((group) => (
          <SidebarGroup key={group.label} className="px-4">
            <SidebarGroupLabel className="text-sidebar-foreground/45">
              {group.label}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu className="gap-0.5">
                {group.items.map((item) => {
                  const isActive =
                    pathname === item.href ||
                    (item.href !== "/dashboard" &&
                      pathname.startsWith(`${item.href}/`));
                  return (
                    <SidebarMenuItem key={item.href}>
                      <SidebarMenuButton
                        tooltip={item.label}
                        render={
                          <Link
                            href={item.href}
                            aria-current={isActive ? "page" : undefined}
                          />
                        }
                        isActive={isActive}
                        className={itemClass}
                      >
                        <item.icon aria-hidden="true" />
                        <span>{item.label}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border px-4 py-3">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              tooltip="View live site"
              render={<a href="/" target="_blank" rel="noopener noreferrer" />}
              className={itemClass}
            >
              <ExternalLink aria-hidden="true" />
              <span>View live site</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
