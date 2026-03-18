"use client";

import * as React from "react";
import Link from "next/link";
import { Bell, Search } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

export function DeliveryTopbar({ title }: { title: string }) {
  const [q, setQ] = React.useState("");

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/70 backdrop-blur">
      <div className="mx-auto flex max-w-[1200px] items-center gap-3 px-4 py-3">
        <div className="min-w-0">
          <h1 className="truncate text-lg font-semibold text-slate-900">{title}</h1>
          <p className="text-xs text-slate-600">Stay on track with pickups and drops</p>
        </div>

        <div className="ml-auto flex items-center gap-2">
          <div className="relative hidden md:block">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search deliveries..."
              className={cn(
                "h-10 w-[260px] rounded-xl border border-slate-200 bg-white pl-10 pr-3 text-sm shadow-sm outline-none transition focus:border-green-400 focus:ring-4 focus:ring-green-500/10",
              )}
            />
          </div>

          <Button variant="secondary" className="h-10 px-3">
            <Bell className="h-4 w-4 text-slate-700" />
            <span className="hidden sm:inline">Alerts</span>
          </Button>

          <Link
            href="/profile"
            className="grid h-10 w-10 place-items-center rounded-xl bg-green-500 text-sm font-semibold text-white"
            aria-label="Go to profile"
          >
            DB
          </Link>
        </div>
      </div>
    </header>
  );
}

