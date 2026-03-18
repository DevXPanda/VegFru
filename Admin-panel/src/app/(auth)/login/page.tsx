"use client";
import Link from "next/link";
import { Lock, Mail, ArrowRight } from "lucide-react";
import * as React from "react";
import { useMutation } from "convex/react";
import { fns } from "@/lib/convex";

export default function AdminLoginPage() {
  const adminLogin = useMutation(fns.auth.adminLogin);
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);

  return (
    <div className="flex-1 flex items-center justify-center bg-[var(--background)] p-6">
      <div className="w-full max-w-md animate-slide-up">
        
        {/* Brand Header */}
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-green-500 rounded-3xl flex items-center justify-center text-white text-3xl font-black shadow-xl shadow-green-200 mx-auto mb-6">
            VF
          </div>
          <h1 className="text-3xl font-black text-gray-900 tracking-tight">
            Welcome Back
          </h1>
          <p className="text-sm font-bold text-gray-400 mt-2 uppercase tracking-widest">
            Sign in to Admin Portal
          </p>
        </div>

        {/* Login Form */}
        <div className="bg-white p-8 md:p-10 rounded-[40px] shadow-sm border border-gray-100">
          <form
            className="space-y-6"
            onSubmit={async (e) => {
              e.preventDefault();
              setError(null);
              setLoading(true);
              try {
                const res = await adminLogin({ email, password });
                localStorage.setItem("fs_token", res.token);
                window.location.href = "/";
              } catch (err: any) {
                setError(err?.message ?? "Login failed");
              } finally {
                setLoading(false);
              }
            }}
          >
            
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-2">Email Address</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-green-500 transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <input 
                  type="email" 
                  placeholder="admin@vegfru.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-gray-50 border-2 border-transparent px-12 py-4 rounded-3xl text-sm font-bold text-gray-900 placeholder:text-gray-300 focus:border-green-100 focus:bg-white outline-none transition-all"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between ml-2">
                <label className="text-xs font-black uppercase tracking-widest text-gray-400">Password</label>
                <Link href="#" className="text-xs font-black text-green-600 hover:underline">Forgot?</Link>
              </div>
              <div className="relative group">
                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-green-500 transition-colors">
                  <Lock className="w-5 h-5" />
                </div>
                <input 
                  type="password" 
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-gray-50 border-2 border-transparent px-12 py-4 rounded-3xl text-sm font-bold text-gray-900 placeholder:text-gray-300 focus:border-green-100 focus:bg-white outline-none transition-all"
                  required
                />
              </div>
            </div>

            {error ? (
              <div className="rounded-3xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-bold text-rose-700">
                {error}
              </div>
            ) : null}

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-green-500 text-white font-black py-4 rounded-3xl hover:bg-green-600 transition-all shadow-xl shadow-green-100 active:scale-95 group disabled:opacity-60 disabled:pointer-events-none"
            >
              Sign In
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <p className="text-center text-sm font-bold text-gray-400 mt-8">
            Dont have an admin account?{' '}
            <Link href="/signup" className="text-green-600 hover:underline">
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
