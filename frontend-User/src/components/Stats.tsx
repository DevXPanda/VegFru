const stats = [
  { number: "50K+", label: "Happy Customers", icon: "😊" },
  { number: "500+", label: "Products", icon: "🥬" },
  { number: "800+", label: "Farms Connected", icon: "🌾" },
  { number: "99.8%", label: "Satisfaction Rate", icon: "⭐" },
];

export default function Stats() {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-gradient-to-r from-green-600 via-green-500 to-emerald-600 rounded-3xl p-12 md:p-16 relative overflow-hidden">
          {/* Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-40 h-40 border border-white/30 rounded-full" />
            <div className="absolute bottom-0 right-0 w-60 h-60 border border-white/30 rounded-full" />
            <div className="absolute top-1/2 left-1/3 w-20 h-20 border border-white/20 rounded-full" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 relative z-10">
            {stats.map((stat, i) => (
              <div key={i} className="text-center group">
                <span className="text-4xl block mb-3 group-hover:scale-125 transition-transform duration-300">{stat.icon}</span>
                <p className="text-4xl md:text-5xl font-bold text-white mb-2 tracking-tight">{stat.number}</p>
                <p className="text-green-100 font-medium text-sm uppercase tracking-wider">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
