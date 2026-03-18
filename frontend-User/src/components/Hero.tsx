import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[95vh] pt-32 pb-20 overflow-hidden bg-white">
      {/* Dynamic Background */}
      <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-green-50/70 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[5%] right-[-5%] w-[35%] h-[35%] bg-orange-50/70 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
        <div className="animate-slide-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-50 border border-green-100 text-green-700 text-sm font-bold mb-6 hover:bg-green-100 transition-colors cursor-pointer group">
            <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse" />
            500+ Varieties of Fresh Fruits & Veggies
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>

          <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9] mb-8" style={{ fontFamily: "'Playfair Display', serif" }}>
            Fresh <span className="text-gradient-green italic">Produce</span>
            <br />
            Daily <span className="text-gray-900">&amp; Pure.</span>
          </h1>

          <p className="text-xl text-gray-500 max-w-lg mb-10 leading-relaxed font-medium">
            Sourced directly from organic farms to bring you peak nutrition and 
            flavor. Experience nature&apos;s finest produce, delivered{" "}
            <span className="text-green-600 font-semibold">within 2 hours</span>.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/products"
              className="group px-8 py-4 bg-gradient-to-r from-green-500 to-green-600 text-white font-bold rounded-2xl hover:shadow-2xl hover:shadow-green-500/30 transition-all hover:scale-105 flex items-center gap-3 text-lg"
            >
              Shop Now
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <a
              href="#features"
              className="px-8 py-4 border-2 border-gray-200 text-gray-700 font-bold rounded-2xl hover:border-green-400 hover:text-green-600 transition-all flex items-center gap-3 text-lg"
            >
              <span className="w-10 h-10 bg-green-50 rounded-full flex items-center justify-center">
                <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
              Watch Process
            </a>
          </div>

          {/* Trust Metrics */}
          <div className="mt-12 flex items-center gap-8 border-t border-gray-100 pt-10">
            <div>
              <p className="text-3xl font-black text-gray-900">50K+</p>
              <p className="text-sm text-gray-400 font-bold uppercase tracking-wider">Happy Customers</p>
            </div>
            <div className="w-px h-10 bg-gray-100" />
            <div>
              <p className="text-3xl font-black text-gray-900">4.9/5</p>
              <p className="text-sm text-gray-400 font-bold uppercase tracking-wider">Average Rating</p>
            </div>
          </div>
        </div>

        {/* Hero Image Section */}
        <div className="relative animate-fade-in group pointer-events-none select-none">
          <div className="relative z-10 w-full aspect-square rounded-[60px] overflow-hidden shadow-[0_50px_100px_-20px_rgba(34,197,94,0.3)] border-[8px] border-white/50 backdrop-blur-sm">
            <Image
              src="https://images.unsplash.com/photo-1610348725531-843dff563e2c?w=1000&h=1000&fit=crop"
              alt="Fresh variety of fruits and vegetables in a basket"
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-1000"
              priority
            />
          </div>

          {/* Decorative Elements */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-orange-100 rounded-full blur-[80px] -z-10 group-hover:bg-orange-200 transition-all" />
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-green-100 rounded-full blur-[80px] -z-10 group-hover:bg-green-200 transition-all" />

          {/* Floating Card 1 */}
          <div className="absolute top-20 -left-12 bg-white/90 backdrop-blur-xl p-5 rounded-3xl shadow-2xl z-20 animate-float border border-white/20">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-500 rounded-2xl flex items-center justify-center text-2xl shadow-lg shadow-green-200">🥗</div>
              <div>
                <p className="text-xs font-black text-gray-400 uppercase tracking-widest">Fresh Pick</p>
                <p className="font-bold text-gray-900 leading-tight">Farmer&apos;s Basket</p>
              </div>
            </div>
          </div>

          {/* Floating Card 2 */}
          <div className="absolute bottom-20 -right-12 bg-white/90 backdrop-blur-xl p-5 rounded-3xl shadow-2xl z-20 animate-float border border-white/20" style={{ animationDelay: "1.5s" }}>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-orange-500 rounded-2xl flex items-center justify-center text-2xl shadow-lg shadow-orange-200">🚚</div>
              <div>
                <p className="text-xs font-black text-gray-400 uppercase tracking-widest">Express</p>
                <p className="font-bold text-gray-900 leading-tight">2 Hour Delivery</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
