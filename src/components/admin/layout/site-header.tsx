"use client";

import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";

// Same names as the sidebar menu.
const TITLES: [prefix: string, title: string][] = [
  ["/admin/account/", "Detail Akun"],
  ["/admin/account", "Daftar Akun EA"],
  ["/admin/members", "Daftar Member"],
  ["/admin/banners", "Banner"],
  ["/admin/packages", "Paket"],
  ["/admin/affiliates", "Afiliator"],
  ["/admin/users", "Pengguna"],
];

function titleForPath(pathname: string) {
  return TITLES.find(([p]) => pathname.startsWith(p))?.[1] ?? "Dashboard";
}

export function SiteHeader() {
  const pathname = usePathname();
  const title = titleForPath(pathname);

  return (
    <header className="flex h-(--header-height) shrink-0 items-center border-b transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)">
      <div className="flex h-full w-full items-center gap-2 px-4 lg:px-6">
        <SidebarTrigger className="-ml-1" />
        <Separator
          orientation="vertical"
          className="mx-1 data-vertical:h-4 data-vertical:self-center!"
        />
        <h1 className="text-base leading-none font-medium">{title}</h1>
        <div className="ml-auto flex items-center">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
