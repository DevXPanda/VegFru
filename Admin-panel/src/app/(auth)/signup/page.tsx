"use client";
import Link from "next/link";
import { User, Lock, Mail, ArrowRight, Phone } from "lucide-react";

export default function AdminSignupPage() {
  return (
    <div className="flex-1 flex items-center justify-center bg-[var(--background)] p-6 min-h-screen">
      <div className="w-full max-w-lg mt-10 mb-10 animate-slide-up">
        
        {/* Brand Header */}
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-green-500 rounded-3xl flex items-center justify-center text-white text-3xl font-black shadow-xl shadow-green-200 mx-auto mb-6">
            VF
          </div>
          <h1 className="text-3xl font-black text-gray-900 tracking-tight">
            Create Admin Account
          </h1>
          <p className="text-sm font-bold text-gray-400 mt-2 uppercase tracking-widest">
            Join the operational team
          </p>
        </div>

        {/* Signup Form */}
        <div className="bg-white p-8 md:p-10 rounded-[40px] shadow-sm border border-gray-100">
          <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); window.location.href = '/login'; }}>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div className="space-y-2">
                 <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-2">Full Name</label>
                 <div className="relative group">
                   <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-green-500 transition-colors">
                     <User className="w-5 h-5" />
                   </div>
                   <input type="text" placeholder="John Doe" className="w-full bg-gray-50 border-2 border-transparent px-12 py-4 rounded-3xl text-sm font-bold text-gray-900 placeholder:text-gray-300 focus:border-green-100 focus:bg-white outline-none transition-all" required />
                 </div>
               </div>
               
               <div className="space-y-2">
                 <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-2">Phone</label>
                 <div className="relative group">
                   <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-green-500 transition-colors">
                     <Phone className="w-5 h-5" />
                   </div>
                   <input type="tel" placeholder="+91 98765 43210" className="w-full bg-gray-50 border-2 border-transparent px-12 py-4 rounded-3xl text-sm font-bold text-gray-900 placeholder:text-gray-300 focus:border-green-100 focus:bg-white outline-none transition-all" required />
                 </div>
               </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-2">Email Address</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-green-500 transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <input type="email" placeholder="admin@vegfru.com" className="w-full bg-gray-50 border-2 border-transparent px-12 py-4 rounded-3xl text-sm font-bold text-gray-900 placeholder:text-gray-300 focus:border-green-100 focus:bg-white outline-none transition-all" required />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-2">Secure Password</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-green-500 transition-colors">
                  <Lock className="w-5 h-5" />
                </div>
                <input type="password" placeholder="••••••••" className="w-full bg-gray-50 border-2 border-transparent px-12 py-4 rounded-3xl text-sm font-bold text-gray-900 placeholder:text-gray-300 focus:border-green-100 focus:bg-white outline-none transition-all" required />
              </div>
            </div>

            <button type="submit" className="w-full flex items-center justify-center gap-2 bg-green-500 text-white font-black py-4 rounded-3xl hover:bg-green-600 transition-all shadow-xl shadow-green-100 active:scale-95 group mt-4">
              Register Account
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <p className="text-center text-sm font-bold text-gray-400 mt-8">
            Already verified?{' '}
            <Link href="/login" className="text-green-600 hover:underline">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
