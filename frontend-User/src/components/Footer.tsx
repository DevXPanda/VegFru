import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-white pt-20 pb-8 relative overflow-hidden">
      {/* Decorative Blobs */}
      <div className="absolute top-0 left-0 w-[400px] h-[200px] bg-green-900/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[300px] h-[200px] bg-emerald-900/20 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-green-600 rounded-xl flex items-center justify-center">
                <span className="text-lg">🥬</span>
              </div>
              <span className="text-2xl font-bold">VegFru Store</span>
            </Link>
            <p className="text-gray-400 leading-relaxed">
              Premium organic fruits & vegetables delivered fresh from local farms to your doorstep. Nature&apos;s finest produce, just a click away.
            </p>
            <div className="flex gap-3">
              {["𝕏", "ⓕ", "📷", "▶"].map((icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center hover:bg-green-500 transition-all text-gray-400 hover:text-white"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {["Home", "Products", "About Us", "Blog", "Contact"].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-400 hover:text-green-400 transition-colors font-medium">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-lg font-bold mb-6">Categories</h4>
            <ul className="space-y-3">
              {["Tropical Fruits", "Berries", "Citrus", "Leafy Greens", "Root Vegetables", "Exotic Veggies"].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-400 hover:text-green-400 transition-colors font-medium">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-bold mb-6">Stay Fresh 🍃</h4>
            <p className="text-gray-400 mb-4">Subscribe to get exclusive deals and seasonal updates.</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-gray-500 focus:border-green-500 focus:outline-none transition-all font-medium"
              />
              <button className="px-5 py-3 bg-green-500 rounded-xl font-bold hover:bg-green-400 transition-all hover:scale-105">
                →
              </button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} <span className="text-white font-semibold">VegFru Store</span>. All rights reserved.
          </p>
          <div className="flex gap-6 text-gray-500 text-sm">
            <a href="#" className="hover:text-green-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-green-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-green-400 transition-colors">Refund Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
