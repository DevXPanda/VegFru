"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import { useCart } from "@/context/CartContext";
import { useQuery } from "convex/react";
import { fns } from "@/lib/convex";

const sidebarLinks = [
  { label: "My Orders", href: "/profile/orders" },
  { label: "Saved Addresses", href: "/profile/addresses" },
  { label: "FAQ's", href: "/#contact" },
  { label: "Account Privacy", href: "/profile/privacy" },
];

export default function ProfileLayout({
  children,
}: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useCart();
  const me = useQuery(fns.auth.me);

  const notAuthenticated = me !== undefined && !user && !me;

  useEffect(() => {
    if (notAuthenticated) router.replace("/login");
  }, [notAuthenticated, router]);

  if (me === undefined) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen pt-24 flex items-center justify-center">
          <p className="text-gray-500">Loading...</p>
        </div>
      </>
    );
  }

  if (notAuthenticated) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen pt-24 flex items-center justify-center">
          <p className="text-gray-500">Redirecting to login...</p>
        </div>
      </>
    );
  }

  const displayName = me?.name || user?.name || "User";
  const displayPhone = me?.phone || user?.phone || "";
  const displayEmail = me?.email || user?.email || "";

  return (
    <>
      <Navbar />
      <div className="min-h-screen pt-24 pb-12 bg-[var(--background)]">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row gap-8">
            {/* Sidebar - like 2nd image */}
            <aside className="w-full md:w-64 shrink-0">
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-5 border-b border-gray-100">
                  <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest">My Account</h2>
                  <p className="mt-1 text-lg font-semibold text-gray-900">{displayPhone || "—"}</p>
                </div>
                <nav className="p-2">
                  <Link
                    href="/profile"
                    className={`block px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                      pathname === "/profile" ? "bg-green-50 text-green-700" : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    Overview
                  </Link>
                  {sidebarLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`block px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                        pathname === link.href ? "bg-green-50 text-green-700" : "text-gray-600 hover:bg-gray-50"
                      }`}
                    >
                      {link.label}
                    </Link>
                  ))}
                  <button
                    onClick={() => {
                      logout();
                      localStorage.removeItem("fs_token");
                      router.push("/");
                    }}
                    className="w-full text-left px-4 py-3 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
                  >
                    Log Out
                  </button>
                </nav>
              </div>
            </aside>

            <main className="min-w-0 flex-1">{children}</main>
          </div>
        </div>
      </div>
    </>
  );
}
