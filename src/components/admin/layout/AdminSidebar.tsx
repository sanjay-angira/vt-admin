"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { adminMenuSections } from "@/components/admin/commonTable/adminMenu";
import { AdminNavIcon } from "@/components/admin/layout/AdminNavIcon";

type AdminSidebarProps = {
  collapsed?: boolean;
  onNavigate?: () => void;
  className?: string;
};

export function AdminSidebar({
  collapsed = false,
  onNavigate,
  className = "",
}: AdminSidebarProps) {
  const pathname = usePathname();

  function isActive(href: string) {
    if (href === "/dashboard") {
      return pathname === href;
    }
    return pathname.startsWith(href);
  }

  return (
    <aside
      className={`admin-sidebar flex h-full min-h-0 shrink-0 flex-col overflow-hidden border-r border-admin-sidebar-hover bg-admin-sidebar transition-all duration-300 ${
        collapsed ? "w-20" : "w-64"
      } ${className}`}
    >
      <div
        className="flex h-16 shrink-0 items-center justify-center border-b-1 border-admin-primary bg-admin-sidebar"
      >
        <Link
          href="/dashboard"
          className={
            collapsed
              ? "relative block h-12 w-12 overflow-hidden"
              : "flex items-center"
          }
          onClick={onNavigate}
          title="Vrindavan Tattva"
        >
          {/* Collapsed: crop the wide logo to its round emblem */}
          <Image
            src="/logo/site-full-logo-white.svg"
            alt="Vrindavan Tattva"
            width={1109}
            height={264}
            className={
              collapsed
                ? "absolute -left-[3px] -top-[3px] w-[226px] max-w-none"
                : "h-auto w-[212px]"
            }
            priority
          />
        </Link>
      </div>

      <nav
        className={`scrollbar-hide min-h-0 flex-1 overflow-y-auto overscroll-contain py-4 ${collapsed ? "px-2" : "px-3"}`}
      >
        {adminMenuSections.map((section) => (
          <div key={section.title} className="mb-6 last:mb-0">
            {!collapsed && (
              <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-admin-accent/70">
                {section.title}
              </p>
            )}

            <ul className="space-y-1">
              {section.items.map((item) => {
                const active = isActive(item.href);

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onNavigate}
                      title={collapsed ? item.label : undefined}
                      className={`flex items-center rounded-lg text-sm font-medium transition-colors ${
                        collapsed
                          ? "justify-center p-2.5"
                          : "gap-3 px-3 py-2.5"
                      } ${
                        active
                          ? "bg-gradient-to-r from-[#c59d5f] to-[#a67c3d] text-white shadow-md shadow-black/20"
                          : "text-emerald-50/75 hover:bg-admin-sidebar-hover hover:text-white"
                      }`}
                    >
                      <AdminNavIcon name={item.icon} className="h-5 w-5 shrink-0" />
                      {!collapsed && item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className={`shrink-0 border-t border-admin-sidebar-hover ${collapsed ? "p-2" : "p-4"}`}>
        {!collapsed && (
          <div className="rounded-lg border border-admin-border bg-admin-sidebar-hover px-3 py-3">
            <p className="text-xs font-medium text-admin-accent">Need help?</p>
            <p className="mt-1 text-xs text-emerald-50/60">
              Check docs or contact support.
            </p>
          </div>
        )}
      </div>
    </aside>
  );
}
