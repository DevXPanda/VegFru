"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bike,
  ClipboardList,
  LayoutDashboard,
  LogOut,
  User,
} from "lucide-react";
import { cn } from "@/lib/cn";

const nav = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/deliveries", label: "Deliveries", icon: Bike },
  { href: "/orders", label: "Orders", icon: ClipboardList },
  { href: "/profile", label: "Profile", icon: User },
];

export function DeliverySidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden h-screen w-[280px] flex-col border-r border-slate-200 bg-white/70 p-4 backdrop-blur md:flex">
      <div className="flex items-center gap-2 rounded-2xl bg-green-50 px-3 py-2">
        <div className="grid h-10 w-10 place-items-center rounded-xl bg-green-500 text-white shadow-sm">
          <Bike className="h-5 w-5" />
        </div>
        <div className="leading-tight">
          <p className="text-sm font-semibold text-slate-900">Delivery Panel</p>
          <p className="text-xs text-slate-600">Partner dashboard</p>
        </div>
      </div>

      <nav className="mt-5 space-y-1">
        {nav.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition",
                active
                  ? "bg-green-500 text-white shadow-sm"
                  : "text-slate-700 hover:bg-slate-100",
              )}
            >
              <Icon className={cn("h-4.5 w-4.5", active ? "text-white" : "text-slate-500")} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto space-y-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-3">
          <p className="text-xs font-medium text-slate-600">Today</p>
          <p className="mt-1 text-sm font-semibold text-slate-900">
            8 deliveries • ₹ 540 earned
          </p>
          <p className="mt-1 text-xs text-slate-600">Keep it up—on-time rate 96%</p>
        </div>

        <Link
          href="/login"
          className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </Link>
      </div>
    </aside>
  );
}

