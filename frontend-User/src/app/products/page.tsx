"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import { products, storeTypes, categories } from "@/data/products";

export default function AllProductsPage() {
  const [activeStore, setActiveStore] = useState("All");
  const [activeCat, setActiveCat] = useState("All");
  const { addToCart } = useCart();
  const [addedId, setAddedId] = useState<number | null>(null);

  const handleAdd = (p: typeof products[0]) => {
    addToCart({ id: p.id, name: p.name, price: p.price, image: p.image, emoji: p.emoji });
    setAddedId(p.id);
    setTimeout(() => setAddedId(null), 1200);
  };

  const handleStoreChange = (store: string) => {
    setActiveStore(store);
    setActiveCat("All");
  };

  const currentCategories = activeStore === "All"
    ? ["All", ...new Set(Object.values(categories).flat().filter(c => c !== "All"))]
    : ["All", ...(categories[activeStore] || []).filter(c => c !== "All")];

  let filtered = products;
  if (activeStore !== "All") filtered = filtered.filter(p => p.store === activeStore);
  if (activeCat !== "All") filtered = filtered.filter(p => p.category === activeCat);

  return (
    <>
      <Navbar />
      <div className="min-h-screen pt-28 pb-16 px-6 bg-gray-50/50">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-10">
            <Link href="/" className="text-sm text-green-600 font-medium hover:underline mb-4 inline-block">← Back to Home</Link>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              Our <span className="text-gradient-green italic">VegFru Store</span> 🏪
            </h1>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              Browse our complete selection of fresh, organic produce delivered straight to your door.
            </p>
          </div>

          {/* New Optimized Filters Bar */}
          <div className="max-w-4xl mx-auto mb-16">
            <div className="bg-white p-6 md:p-8 rounded-[40px] shadow-xl shadow-green-500/5 border border-gray-100 flex flex-col gap-8">

              {/* Row 1: Main Store Tabs (Centered) */}
              <div className="flex justify-center">
                <div className="flex p-1.5 bg-gray-100 rounded-[24px] w-full md:w-auto">
                  {storeTypes.map((type) => (
                    <button
                      key={type}
                      onClick={() => handleStoreChange(type)}
                      className={`flex-1 md:flex-none px-10 py-3 rounded-[20px] text-sm font-bold transition-all duration-300 ${activeStore === type
                          ? "bg-white text-green-600 shadow-sm scale-[1.02]"
                          : "text-gray-500 hover:text-green-600"
                        }`}
                    >
                      {type === "Fruits" && "🍊 "}{type === "Vegetables" && "🥦 "}{type === "All" && "✨ "}{type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Row 2: Sub-Category Pills (One line scrollable or wrapped) */}
              <div className="flex items-center justify-center gap-2 flex-wrap pb-1">
                {currentCategories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCat(cat)}
                    className={`px-5 py-2 rounded-full text-[11px] font-black uppercase tracking-widest transition-all duration-300 border-2 ${activeCat === cat
                        ? "bg-green-600 text-white border-green-600 shadow-lg shadow-green-100"
                        : "bg-white text-gray-400 border-gray-100 hover:border-green-300 hover:text-green-600"
                      }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Product Count Indicator */}
            <div className="mt-6 flex items-center justify-center">
              <div className="h-px bg-gray-200 flex-1" />
              <p className="mx-6 text-sm font-bold text-gray-400 uppercase tracking-widest">
                Showing <span className="text-green-600">{filtered.length}</span> fresh products
              </p>
              <div className="h-px bg-gray-200 flex-1" />
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filtered.map((item, index) => (
              <div
                key={item.id}
                className="fruit-card bg-white rounded-[32px] overflow-hidden border border-gray-100 group shadow-sm hover:shadow-xl transition-all duration-500"
                style={{ animationDelay: `${(index % 12) * 50}ms` }}
              >
                {/* Image Section */}
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-1000"
                  />
                  {/* Overlay Badges */}
                  <span className={`absolute top-5 left-5 ${item.badgeColor} text-white text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full shadow-lg`}>
                    {item.badge}
                  </span>
                  <span className="absolute top-5 right-5 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full text-[10px] font-bold text-gray-900 shadow-lg border border-white/20">
                    {item.store === "Fruits" ? "🍊" : "🥦"} {item.store.slice(0, -1)}
                  </span>

                  {/* Quick Add Overlay */}
                  <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button
                      onClick={() => handleAdd(item)}
                      className="bg-white p-4 rounded-full shadow-2xl hover:bg-green-600 hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 transition-all duration-500"
                    >
                      {addedId === item.id ? (
                        <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
                      ) : (
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" /></svg>
                      )}
                    </button>
                  </div>
                </div>

                {/* Info Section */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-1.5">
                      <span className="text-yellow-400">★</span>
                      <span className="text-sm font-bold text-gray-900">{item.rating}</span>
                    </div>
                    <span className="text-xs text-gray-400 font-medium">({item.reviews} reviews)</span>
                  </div>

                  <h3 className="font-bold text-xl text-gray-900 mb-4 group-hover:text-green-600 transition-colors">
                    {item.emoji} {item.name}
                  </h3>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                    <div className="flex flex-col">
                      <span className="text-sm text-gray-400 line-through">₹{item.originalPrice}</span>
                      <span className="text-2xl font-black text-green-600">₹{item.price}</span>
                    </div>
                    <button
                      onClick={() => handleAdd(item)}
                      className={`px-6 py-3 font-bold text-sm rounded-2xl transition-all duration-300 ${addedId === item.id
                          ? "bg-green-600 text-white shadow-lg shadow-green-200"
                          : "bg-green-50 text-green-600 hover:bg-green-600 hover:text-white"
                        }`}
                    >
                      {addedId === item.id ? "Added ✓" : "Add to Cart"}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Empty State */}
          {filtered.length === 0 && (
            <div className="text-center py-32 animate-fade-in">
              <div className="text-8xl mb-6">🏜️</div>
              <h3 className="text-3xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>No match found</h3>
              <p className="text-gray-500">Try adjusting your filters to find what you&apos;re looking for.</p>
              <button
                onClick={() => { setActiveStore("All"); setActiveCat("All"); }}
                className="mt-8 text-green-600 font-bold hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
