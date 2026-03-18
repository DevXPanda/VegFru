"use client";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import Navbar from "@/components/Navbar";

const statusConfig = {
  processing: { label: "Processing", color: "bg-yellow-100 text-yellow-700 border-yellow-200", icon: "⏳", progress: 33 },
  shipped: { label: "Shipped", color: "bg-blue-100 text-blue-700 border-blue-200", icon: "🚚", progress: 66 },
  delivered: { label: "Delivered", color: "bg-green-100 text-green-700 border-green-200", icon: "✅", progress: 100 },
};

export default function OrdersPage() {
  const { orders, user } = useCart();

  return (
    <>
      <Navbar />
      <div className="min-h-screen pt-28 pb-16 px-6">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="mb-10">
            <Link href="/" className="text-sm text-green-600 font-medium hover:underline mb-3 inline-block">← Back to shop</Link>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
              My <span className="text-gradient-green italic">Orders</span> 📦
            </h1>
            {user && <p className="text-gray-500 mt-2 text-lg">Welcome back, <span className="font-semibold text-gray-900">{user.name}</span></p>}
          </div>

          {!user ? (
            <div className="text-center py-20 bg-white rounded-3xl border border-gray-100 shadow-xl">
              <div className="text-7xl mb-6">🔐</div>
              <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Please login first</h2>
              <p className="text-gray-500 text-lg mb-8">You need to be logged in to view your orders.</p>
              <Link href="/login" className="px-8 py-4 bg-gradient-to-r from-green-500 to-green-600 text-white font-bold rounded-2xl hover:shadow-2xl hover:shadow-green-500/30 transition-all hover:scale-105 inline-block text-lg">
                Login Now
              </Link>
            </div>
          ) : orders.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl border border-gray-100 shadow-xl">
              <div className="text-7xl mb-6">📭</div>
              <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>No orders yet</h2>
              <p className="text-gray-500 text-lg mb-8">Start shopping to see your orders here!</p>
              <Link href="/#products" className="px-8 py-4 bg-gradient-to-r from-green-500 to-green-600 text-white font-bold rounded-2xl hover:shadow-2xl hover:shadow-green-500/30 transition-all hover:scale-105 inline-block text-lg">
                Browse Products 🥬
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              {orders.map((order) => {
                const status = statusConfig[order.status];
                return (
                  <div key={order.id} className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-lg hover:shadow-xl transition-all">
                    {/* Order Header */}
                    <div className="p-6 border-b border-gray-100 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-6">
                        <div>
                          <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Order ID</p>
                          <p className="font-bold text-gray-900 text-lg">{order.id}</p>
                        </div>
                        <div className="w-px h-10 bg-gray-100 hidden sm:block" />
                        <div>
                          <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Date</p>
                          <p className="font-semibold text-gray-700">{new Date(order.date).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className={`px-4 py-1.5 rounded-full text-sm font-semibold border ${status.color}`}>
                          {status.icon} {status.label}
                        </span>
                        <p className="font-bold text-green-600 text-xl">₹{order.total.toFixed(2)}</p>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="px-6 py-4 bg-gray-50">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-medium text-gray-400">Order Progress</span>
                        <span className="text-xs font-bold text-green-600">{status.progress}%</span>
                      </div>
                      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-green-400 to-green-600 rounded-full transition-all duration-1000"
                          style={{ width: `${status.progress}%` }}
                        />
                      </div>
                      <div className="flex justify-between mt-2 text-[10px] font-medium text-gray-400 uppercase tracking-wider">
                        <span>Confirmed</span>
                        <span>Shipped</span>
                        <span>Delivered</span>
                      </div>
                    </div>

                    {/* Items */}
                    <div className="p-6">
                      <div className="flex flex-wrap gap-3">
                        {order.items.map((item) => (
                          <div key={item.id} className="flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-3 border border-gray-100">
                            <div className="relative w-10 h-10 rounded-lg overflow-hidden">
                              <Image src={item.image} alt={item.name} fill className="object-cover" />
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900 text-sm">{item.emoji} {item.name}</p>
                              <p className="text-xs text-gray-400">x{item.quantity} · ₹{(item.price * item.quantity).toFixed(2)}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="mt-4 flex items-center gap-2 text-sm text-gray-400">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                        <span>{order.address}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
