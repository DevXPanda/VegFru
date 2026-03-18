"use client";
import { useState } from "react";
import Image from "next/image";

const testimonials = [
  {
    id: 1,
    name: "Priya Sharma",
    role: "Health Coach",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face",
    text: "FruitFlow has completely changed my morning routine! The quality of their organic fruits is unlike anything I've found at local stores. The mangoes are absolutely divine.",
    rating: 5,
    fruit: "🥭",
  },
  {
    id: 2,
    name: "Rahul Patel",
    role: "Chef & Food Blogger",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
    text: "As a chef, I'm very particular about my ingredients. FruitFlow's berries are consistently fresh, vibrant, and full of flavor. My desserts have never tasted better!",
    rating: 5,
    fruit: "🍓",
  },
  {
    id: 3,
    name: "Ananya Gupta",
    role: "Fitness Enthusiast",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
    text: "The express delivery is a game-changer! I ordered at 8 AM and had my smoothie-ready fruits by 9:30 AM. Plus, the eco packaging makes me feel good about my choices.",
    rating: 5,
    fruit: "🫐",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  return (
    <section id="testimonials" className="py-28 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-50/50 via-white to-orange-50/30 pointer-events-none" />
      <div className="absolute top-20 right-0 w-[300px] h-[300px] bg-green-200/30 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <span className="inline-block px-4 py-1.5 rounded-full bg-green-50 border border-green-200 text-green-700 text-sm font-medium mb-4">
            💬 What People Say
          </span>
          <h2 className="text-5xl md:text-6xl font-bold tracking-tight mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
            Loved by <span className="text-gradient-green italic">Thousands</span>
          </h2>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto">
            Don&apos;t just take our word for it — hear from our happy customers.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {testimonials.map((t, index) => (
            <div
              key={t.id}
              onClick={() => setCurrent(index)}
              className={`group bg-white rounded-3xl p-8 border transition-all duration-500 cursor-pointer ${
                current === index
                  ? "border-green-300 shadow-2xl shadow-green-500/10 scale-[1.02]"
                  : "border-gray-100 hover:border-green-200 hover:shadow-lg"
              }`}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <span key={i} className="text-yellow-400 text-lg">★</span>
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-600 leading-relaxed mb-8 text-[15px]">
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-green-200">
                  <Image src={t.avatar} alt={t.name} fill className="object-cover" />
                </div>
                <div>
                  <p className="font-bold text-gray-900">{t.name}</p>
                  <p className="text-sm text-gray-400">{t.role}</p>
                </div>
                <span className="ml-auto text-2xl">{t.fruit}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-3">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-3 h-3 rounded-full transition-all ${
                current === i ? "bg-green-500 w-8" : "bg-gray-300"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
