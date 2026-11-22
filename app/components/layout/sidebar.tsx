"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BellIcon,
  ChildrenIcon,
  HomeIcon,
  LogoutIcon,
  PlusIcon,
  SunIcon,
  UserIcon,
} from "@/app/components/ui/icons";

type SidebarNavItem = {
  href: string;
  label: string;
  icon: typeof HomeIcon;
};

const navItems: SidebarNavItem[] = [
  { href: "/", label: "Feed", icon: HomeIcon },
  { href: "/kids", label: "Niños", icon: ChildrenIcon },
  { href: "#", label: "Avisos", icon: BellIcon },
  { href: "#", label: "Mi cuenta", icon: UserIcon },
];

function isNavItemActive(pathname: string, href: string): boolean {
  if (href === "/") {
    return pathname === "/";
  }

  if (href === "/kids") {
    return pathname === "/kids" || pathname.startsWith("/kids/");
  }

  return false;
}

export function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="sticky top-0 hidden h-screen w-[248px] flex-none flex-col border-r border-surface-border bg-surface px-4 py-6 lg:flex">
      <Link
        href="/"
        className="flex items-center gap-[11px] px-2 pt-1 pb-[22px]"
      >
        <span className="flex h-[38px] w-[38px] flex-none items-center justify-center rounded-[12px] bg-[linear-gradient(155deg,#F8C3A8,#F2937A)]">
          <SunIcon stroke="#fff" strokeWidth={2.2} />
        </span>
        <span className="flex flex-col">
          <span className="font-fredoka text-[17px] leading-none font-semibold text-ink">
            OpenDayCare
          </span>
          <span className="mt-0.5 text-[11.5px] text-ink-muted">
            Sala Soles
          </span>
        </span>
      </Link>

      <a
        href="#"
        className="mb-[18px] flex w-full items-center justify-center gap-2 rounded-[14px] bg-[linear-gradient(180deg,#F4977E,#EE8164)] p-3 text-[14.5px] font-extrabold text-white shadow-cta"
      >
        <PlusIcon stroke="#fff" />
        Nueva publicación
      </a>

      <nav className="flex flex-1 flex-col gap-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isNavItemActive(pathname, item.href);
          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex items-center gap-3 rounded-[12px] px-3 py-[11px] text-[14.5px] ${
                active
                  ? "bg-nav-active font-extrabold text-accent-strong"
                  : "bg-transparent font-semibold text-nav-idle"
              }`}
            >
              <Icon />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-2.5 border-t border-surface-border pt-[14px]">
        <div className="flex items-center gap-[11px] px-2 py-1.5">
          <span className="flex h-[38px] w-[38px] flex-none items-center justify-center rounded-full bg-accent font-fredoka text-[16px] font-semibold text-white">
            C
          </span>
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="text-[14px] font-extrabold text-ink">
              Caro Giménez
            </span>
            <span className="text-[12px] text-ink-muted">
              Maestra · Soles
            </span>
          </span>
          <a
            href="#"
            title="Cerrar sesión"
            className="flex h-8 w-8 flex-none items-center justify-center rounded-[10px] bg-canvas text-ink-subtle"
          >
            <LogoutIcon />
          </a>
        </div>
      </div>
    </aside>
  );
}
