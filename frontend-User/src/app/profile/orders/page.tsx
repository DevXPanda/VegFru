"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { skip, useQuery } from "convex/react";
import { fns } from "@/lib/convex";
import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";

export default function ProfileOrdersPage() {
  const [hasToken, setHasToken] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  const router = useRouter();
  const { logout } = useCart();
  const me = useQuery(fns.auth.me, token ? { token } : {});

  useEffect(() => {
    try {
      const t = localStorage.getItem("fs_token");
      setToken(t);
      setHasToken(Boolean(t));
    } catch {
      setHasToken(false);
      setToken(null);
    }
  }, []);

  const isCustomer = me?.role === "customer";
  const canQuery = hasToken && isCustomer;
  const orders = useQuery(fns.orders.listMine, canQuery ? { token: token! } : skip);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">My Orders</h1>
      {!hasToken ? (
        <p className="text-gray-500">Redirecting...</p>
      ) : me === undefined ? (
        <p className="text-gray-500">Loading...</p>
      ) : !isCustomer ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
          <p className="text-gray-700 font-medium">This account isn’t a customer account.</p>
          <p className="mt-1 text-sm text-gray-500">Please logout and login with your customer phone.</p>
          <button
            onClick={() => {
              logout();
              try { localStorage.removeItem("fs_token"); } catch {}
              router.push("/login");
            }}
            className="mt-4 rounded-xl bg-red-500 px-4 py-2 text-sm font-medium text-white hover:bg-red-600"
          >
            Logout
          </button>
        </div>
      ) : orders === undefined ? (
        <p className="text-gray-500">Loading...</p>
      ) : orders.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-8 text-center shadow-sm">
          <p className="text-gray-600">No orders yet.</p>
          <Link href="/products" className="mt-4 inline-block rounded-xl bg-green-500 px-4 py-2 text-sm font-medium text-white hover:bg-green-600">
            Shop now
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {orders.map((o) => (
            <Link
              key={o.id}
              href={`/orders?id=${o.id}`}
              className="block bg-white rounded-2xl border border-gray-100 p-4 shadow-sm hover:border-green-200 transition-colors"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold text-gray-900">{o.id}</span>
                <span className="text-sm text-gray-500">₹ {o.totals.total}</span>
              </div>
              <p className="mt-1 text-sm text-gray-600">Status: {o.status}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
