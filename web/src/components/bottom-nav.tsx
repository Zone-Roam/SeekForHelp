"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Compass, Plus, Wallet, User } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", icon: Home, label: "首页" },
  { href: "/tasks", icon: Compass, label: "附近" },
  { href: "/publish", icon: Plus, label: "求助", isCenter: true },
  { href: "/wallet", icon: Wallet, label: "钱包" },
  { href: "/profile", icon: User, label: "我的" },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-nav bg-white/80 backdrop-blur-lg border-t border-border"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="flex items-end justify-around px-2 pt-1.5 pb-2">
        {navItems.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/" && pathname.startsWith(item.href));
          const Icon = item.icon;

          if (item.isCenter) {
            return (
              <Link
                key={item.href}
                href={item.href}
                className="relative -top-3 flex flex-col items-center"
                aria-label={item.label}
              >
                <div className="size-14 rounded-2xl bg-orange-500 text-white flex items-center justify-center shadow-lg">
                  <Icon className="size-7" strokeWidth={2.5} />
                </div>
              </Link>
            );
          }

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-0.5 py-1 px-3 rounded-xl",
                isActive ? "text-orange-600" : "text-gray-400"
              )}
              aria-label={item.label}
            >
              <Icon className="size-6" strokeWidth={isActive ? 2.2 : 1.8} aria-hidden="true" />
              <span className={cn("text-[11px]", isActive ? "font-semibold" : "font-medium")}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
