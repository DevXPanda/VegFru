import Image from "next/image";

const specials = [
  {
    title: "Summer Mango Festival",
    subtitle: "Alphonso & Kesar varieties",
    discount: "30% OFF",
    image: "https://images.unsplash.com/photo-1553279768-865429fa0078?w=600&h=400&fit=crop",
    gradient: "from-orange-500 to-amber-500",
    emoji: "🥭",
  },
  {
    title: "Berry Blast Bundle",
    subtitle: "Strawberry, Blueberry & Raspberry",
    discount: "Buy 2 Get 1",
    image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=600&h=400&fit=crop",
    gradient: "from-pink-500 to-rose-500",
    emoji: "🍓",
  },
  {
    title: "Green Veggie Box",
    subtitle: "Broccoli, Spinach, Kale & More",
    discount: "20% OFF",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&h=400&fit=crop",
    gradient: "from-green-600 to-emerald-500",
    emoji: "🥦",
  },
];

export default function Specials() {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-green-50/30 to-white pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 rounded-full bg-orange-50 border border-orange-200 text-orange-700 text-sm font-medium mb-4">
            🔥 Limited Time
          </span>
          <h2 className="text-5xl md:text-6xl font-bold tracking-tight mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Seasonal <span className="text-gradient-warm italic">Specials</span>
          </h2>
          <p className="text-xl text-gray-500">Don&apos;t miss these exclusive deals — available while stocks last!</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {specials.map((deal, i) => (
            <div
              key={i}
              className="relative rounded-3xl overflow-hidden group cursor-pointer h-72"
            >
              <Image
                src={deal.image}
                alt={deal.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${deal.gradient} opacity-70 group-hover:opacity-80 transition-opacity`} />
              
              <div className="absolute inset-0 p-6 flex flex-col justify-between text-white">
                <span className="self-start px-4 py-1.5 bg-white/20 backdrop-blur-md rounded-full text-sm font-bold">
                  {deal.discount}
                </span>
                <div>
                  <p className="text-4xl mb-2">{deal.emoji}</p>
                  <h3 className="text-2xl font-bold mb-1">{deal.title}</h3>
                  <p className="text-white/80 text-sm">{deal.subtitle}</p>
                  <button className="mt-4 px-6 py-2.5 bg-white text-gray-900 font-bold rounded-xl text-sm hover:scale-105 transition-transform">
                    Shop Now →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
