export default function Features() {
  const features = [
    {
      icon: "🌿",
      title: "100% Organic",
      description: "All our fruits are certified organic, grown without pesticides or harmful chemicals.",
      gradient: "from-green-400 to-emerald-500",
      bgLight: "bg-green-50",
    },
    {
      icon: "🚀",
      title: "Express Delivery",
      description: "Get your fresh fruits delivered to your doorstep within 2 hours of ordering.",
      gradient: "from-blue-400 to-cyan-500",
      bgLight: "bg-blue-50",
    },
    {
      icon: "🔬",
      title: "Lab Tested",
      description: "Every batch is tested for freshness, quality, and safety at our certified labs.",
      gradient: "from-purple-400 to-violet-500",
      bgLight: "bg-purple-50",
    },
    {
      icon: "♻️",
      title: "Eco Packaging",
      description: "We use 100% biodegradable packaging to reduce environmental impact.",
      gradient: "from-amber-400 to-orange-500",
      bgLight: "bg-amber-50",
    },
    {
      icon: "🤝",
      title: "Farm Direct",
      description: "We work directly with farmers, ensuring fair prices and the freshest produce.",
      gradient: "from-rose-400 to-pink-500",
      bgLight: "bg-rose-50",
    },
    {
      icon: "💎",
      title: "Premium Quality",
      description: "Only the top 10% of harvest passes our rigorous 5-point quality inspection.",
      gradient: "from-teal-400 to-green-500",
      bgLight: "bg-teal-50",
    },
  ];

  return (
    <section id="features" className="py-28 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-50 via-white to-gray-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <span className="inline-block px-4 py-1.5 rounded-full bg-green-50 border border-green-200 text-green-700 text-sm font-medium mb-4">
            ✨ Why Choose Us
          </span>
          <h2 className="text-5xl md:text-6xl font-bold tracking-tight mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
            The <span className="text-gradient-green italic">FruitFlow</span> Difference
          </h2>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto">
            From farm to your table — we ensure every step meets the highest standards of quality and freshness.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-white rounded-3xl p-8 border border-gray-100 hover:border-green-200 transition-all duration-500 hover:shadow-2xl hover:shadow-green-500/5 hover:-translate-y-2 cursor-pointer"
            >
              <div className={`w-16 h-16 ${feature.bgLight} rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform duration-500`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-green-600 transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-500 leading-relaxed">
                {feature.description}
              </p>
              <div className={`mt-6 h-1 w-0 group-hover:w-16 bg-gradient-to-r ${feature.gradient} rounded-full transition-all duration-500`} />
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="mt-20 relative rounded-3xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-green-600 via-green-500 to-emerald-600" />
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSIyMCIgY3k9IjIwIiByPSIxIiBmaWxsPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMSkiLz48L3N2Zz4=')] opacity-50" />
          
          <div className="relative z-10 py-16 px-8 md:px-16 flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                Get 20% off your first order! 🎉
              </h3>
              <p className="text-green-100 text-lg max-w-xl">
                Join 50,000+ happy customers enjoying the freshest fruits delivered right to their door.
              </p>
            </div>
            <div className="flex gap-3">
              <input
                type="email"
                placeholder="Enter your email..."
                className="px-6 py-4 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 text-white placeholder:text-green-100/60 focus:outline-none focus:border-white/60 w-64 font-medium"
              />
              <button className="px-8 py-4 bg-white text-green-600 font-bold rounded-2xl hover:shadow-2xl hover:shadow-white/20 transition-all hover:scale-105 whitespace-nowrap">
                Claim Offer
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
