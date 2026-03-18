"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { products, storeTypes, categories } from "@/data/products";

export default function Products() {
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

  // Home page only shows first 8 filtered items
  const displayedProducts = filtered.slice(0, 8);

  return (
    <section id="products" className="py-28 relative">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-green-100/50 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-orange-100/50 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-green-50 border border-green-200 text-green-700 text-sm font-medium mb-4">
            🛒 Our Collection
          </span>
          <h2 className="text-5xl md:text-6xl font-bold tracking-tight mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
            Fresh <span className="text-gradient-green italic">Picks</span> for You
          </h2>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto">
            Handpicked daily from trusted local farms. Every item passes our 5-point quality check.
          </p>
        </div>

        {/* Store Type Filter */}
        <div className="flex justify-center gap-3 mb-6">
          {storeTypes.map((type) => (
            <button
              key={type}
              onClick={() => handleStoreChange(type)}
              className={`px-7 py-3 rounded-2xl text-sm font-bold transition-all duration-300 ${
                activeStore === type
                  ? "bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg shadow-green-500/30 scale-105"
                  : "bg-white border-2 border-gray-200 text-gray-600 hover:border-green-400 hover:text-green-600"
              }`}
            >
              {type === "Fruits" && "🍊 "}{type === "Vegetables" && "🥦 "}{type === "All" && "✨ "}{type}
            </button>
          ))}
        </div>

        {/* Category Filter */}
        <div className="flex justify-center gap-2 mb-14 flex-wrap">
          {currentCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCat(cat)}
              className={`px-5 py-2 rounded-full text-xs font-semibold transition-all duration-300 ${
                activeCat === cat
                  ? "bg-green-100 text-green-700 border border-green-300"
                  : "bg-gray-50 border border-gray-200 text-gray-500 hover:border-green-300 hover:text-green-600"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {displayedProducts.map((item, index) => (
            <div
              key={item.id}
              className="fruit-card bg-white rounded-3xl overflow-hidden border border-gray-100 group animate-slide-up"
              style={{ animationDelay: `${(index % 8) * 80}ms` }}
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <span className={`absolute top-4 left-4 ${item.badgeColor} text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm`}>
                  {item.badge}
                </span>
                {/* Store tag */}
                <span className={`absolute top-4 right-4 text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm ${
                  item.store === "Fruits" ? "bg-orange-100/90 text-orange-700 backdrop-blur-sm" : "bg-green-100/90 text-green-700 backdrop-blur-sm"
                }`}>
                  {item.store === "Fruits" ? "🍊 Fruit" : "🥦 Veggie"}
                </span>
                <button
                  onClick={() => handleAdd(item)}
                  className="absolute bottom-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-green-500 hover:text-white translate-y-2 group-hover:translate-y-0"
                >
                  {addedId === item.id ? (
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                  )}
                </button>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-center gap-1 mb-2">
                  <span className="text-yellow-400 text-sm">★</span>
                  <span className="text-sm font-semibold text-gray-700">{item.rating}</span>
                  <span className="text-xs text-gray-400">({item.reviews})</span>
                </div>
                <h3 className="font-bold text-lg text-gray-900 mb-3 group-hover:text-green-600 transition-colors">
                  {item.emoji} {item.name}
                </h3>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-green-600">₹{item.price}</span>
                    <span className="text-sm text-gray-400 line-through">₹{item.originalPrice}</span>
                  </div>
                  <button
                    onClick={() => handleAdd(item)}
                    className={`px-4 py-2 font-semibold text-sm rounded-xl transition-all duration-300 ${
                      addedId === item.id
                        ? "bg-green-500 text-white"
                        : "bg-green-50 text-green-600 hover:bg-green-500 hover:text-white"
                    }`}
                  >
                    {addedId === item.id ? "Added ✓" : "Add"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="text-5xl mb-4">🔍</p>
            <p className="text-xl text-gray-500 font-medium">No products found in this category</p>
          </div>
        )}

        {/* Link to Full Store Page */}
        <div className="text-center mt-14">
          <Link
            href="/products"
            className="inline-block px-10 py-4 border-2 border-green-500 text-green-600 font-bold rounded-2xl hover:bg-green-500 hover:text-white transition-all duration-300 text-lg shadow-xl shadow-green-500/5 hover:scale-105"
          >
            Explore All Produce →
          </Link>
        </div>
      </div>
    </section>
  );
}
