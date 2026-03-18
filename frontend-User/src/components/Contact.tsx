"use client";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    alert("Thank you! We'll get back to you soon 🍊");
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <section id="contact" className="py-28 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-50/30 to-orange-50/20 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-green-200/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Info */}
          <div className="space-y-8">
            <div>
              <span className="inline-block px-4 py-1.5 rounded-full bg-green-50 border border-green-200 text-green-700 text-sm font-medium mb-4">
                📞 Get in Touch
              </span>
              <h2 className="text-5xl md:text-6xl font-bold tracking-tight mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
                Let&apos;s <span className="text-gradient-green italic">Talk</span> Fresh
              </h2>
              <p className="text-xl text-gray-500 max-w-lg leading-relaxed">
                Have questions about our products, partnerships, or anything else? We&apos;re here to help you get the freshest experience.
              </p>
            </div>

            {/* Contact Cards */}
            <div className="space-y-4">
              <div className="flex items-center gap-5 p-5 bg-white rounded-2xl border border-gray-100 hover:border-green-200 hover:shadow-lg transition-all group">
                <div className="w-14 h-14 bg-green-50 rounded-2xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                  📍
                </div>
                <div>
                  <p className="text-sm text-gray-400 font-medium">Visit Us</p>
                  <p className="font-bold text-gray-900">123 Orchard Lane, Fresh City, FC 45678</p>
                </div>
              </div>

              <div className="flex items-center gap-5 p-5 bg-white rounded-2xl border border-gray-100 hover:border-green-200 hover:shadow-lg transition-all group">
                <div className="w-14 h-14 bg-orange-50 rounded-2xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                  📧
                </div>
                <div>
                  <p className="text-sm text-gray-400 font-medium">Email Us</p>
                  <p className="font-bold text-gray-900">hello@fruitflow.com</p>
                </div>
              </div>

              <div className="flex items-center gap-5 p-5 bg-white rounded-2xl border border-gray-100 hover:border-green-200 hover:shadow-lg transition-all group">
                <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                  📱
                </div>
                <div>
                  <p className="text-sm text-gray-400 font-medium">Call Us</p>
                  <p className="font-bold text-gray-900">+91 99369 68762</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="bg-white rounded-3xl p-10 border border-gray-100 shadow-xl shadow-green-500/5">
            <h3 className="text-2xl font-bold mb-8" style={{ fontFamily: "'Playfair Display', serif" }}>
              Send us a message 🍊
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="text-sm font-semibold text-gray-600 mb-2 block">Your Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="John Doe"
                    className="w-full px-5 py-3.5 rounded-xl bg-gray-50 border border-gray-200 focus:border-green-400 focus:ring-2 focus:ring-green-100 outline-none transition-all font-medium text-gray-900 placeholder:text-gray-400"
                    required
                  />
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-600 mb-2 block">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="john@email.com"
                    className="w-full px-5 py-3.5 rounded-xl bg-gray-50 border border-gray-200 focus:border-green-400 focus:ring-2 focus:ring-green-100 outline-none transition-all font-medium text-gray-900 placeholder:text-gray-400"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-600 mb-2 block">Phone</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+91 99999 99999"
                  className="w-full px-5 py-3.5 rounded-xl bg-gray-50 border border-gray-200 focus:border-green-400 focus:ring-2 focus:ring-green-100 outline-none transition-all font-medium text-gray-900 placeholder:text-gray-400"
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-600 mb-2 block">Message</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us what you're looking for..."
                  rows={4}
                  className="w-full px-5 py-3.5 rounded-xl bg-gray-50 border border-gray-200 focus:border-green-400 focus:ring-2 focus:ring-green-100 outline-none transition-all font-medium text-gray-900 placeholder:text-gray-400 resize-none"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-green-500 to-green-600 text-white font-bold rounded-xl hover:shadow-2xl hover:shadow-green-500/30 transition-all hover:scale-[1.02] text-lg"
              >
                Send Message 🚀
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
