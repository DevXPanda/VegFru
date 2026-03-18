"use client";
import Link from "next/link";
import { Search, Bell, Settings, Calendar, BellRing } from "lucide-react";

export default function AdminHeader() {
  const currentDate = new Date().toLocaleDateString('en-US', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  return (
    <header className="sticky top-0 right-0 z-40 bg-white/80 backdrop-blur-xl border-b border-gray-100 px-10 py-5 transition-all duration-300 shadow-sm shadow-emerald-500/5">
      <div className="flex items-center justify-between gap-12">
        
        {/* Search Bar - Responsive */}
        <div className="flex-1 max-w-xl group relative">
          <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none transition-colors group-focus-within:text-green-600 text-gray-400">
            <Search className="w-5 h-5" />
          </div>
          <input
            type="text"
            placeholder="Search orders, owners, or analytics..."
            className="w-full bg-gray-50 border-2 border-transparent group-focus-within:border-green-100 group-focus-within:bg-white px-14 py-3.5 rounded-[24px] text-sm font-bold text-gray-900 placeholder:text-gray-400 transition-all duration-300 outline-none shadow-inner"
          />
        </div>

        {/* Action Icons */}
        <div className="flex items-center gap-6">
          {/* Quick Date Display */}
          <div className="hidden lg:flex items-center gap-3 px-6 py-3 bg-gray-50 rounded-2xl border border-gray-100 text-gray-600">
            <Calendar className="w-4 h-4 text-green-600" />
            <span className="text-xs font-black uppercase tracking-widest">{currentDate}</span>
          </div>

          <div className="flex items-center gap-3">
            <button className="relative w-12 h-12 flex items-center justify-center bg-gray-50 text-gray-600 hover:bg-green-50 hover:text-green-600 rounded-2xl transition-all duration-300 border border-gray-100 group">
              <Bell className="w-6 h-6 group-hover:animate-shake" />
              <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full flex items-center justify-center animate-pulse" />
            </button>
            <Link href="/profile" className="w-12 h-12 flex items-center justify-center bg-gray-50 text-gray-600 hover:bg-green-50 hover:text-green-600 rounded-2xl transition-all duration-300 border border-gray-100 group">
              <Settings className="w-6 h-6 group-hover:rotate-45 transition-transform duration-500" />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
