import type { ReactNode } from "react";
import { DeliverySidebar } from "@/components/DeliverySidebar";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen">
      <div className="flex">
        <DeliverySidebar />
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}

