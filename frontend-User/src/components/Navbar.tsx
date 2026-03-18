"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useQuery } from "convex/react";
import { fns } from "@/lib/convex";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { cartCount, user, logout } = useCart();
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const me = useQuery(fns.auth.me);
  const isLoggedIn = Boolean(user || me);
  const logoutAll = () => {
    logout();
    try {
      localStorage.removeItem("fs_token");
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
    { name: "Features", href: "/#features" },
    { name: "Contact", href: "/#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "glass shadow-lg shadow-green-500/5 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-green-600 rounded-xl flex items-center justify-center shadow-lg shadow-green-500/30 group-hover:shadow-green-500/50 transition-all group-hover:scale-110 duration-300">
            <span className="text-white text-lg">🥬</span>
          </div>
          <span className="text-2xl font-bold tracking-tight">
            VegFru<span className="text-gradient-green">Store</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-gray-600 hover:text-green-600 transition-colors relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-green-500 after:rounded-full hover:after:w-full after:transition-all"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* CTA + Cart + Auth */}
        <div className="hidden md:flex items-center gap-3">
          {/* Orders */}
          {isLoggedIn && (
            <Link href="/orders" className="p-2.5 text-gray-600 hover:text-green-600 transition-colors" title="My Orders">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
              </svg>
            </Link>
          )}

          {/* Cart */}
          <Link href="/cart" className="relative p-2.5 text-gray-600 hover:text-green-600 transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
            </svg>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-green-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse">
                {cartCount}
              </span>
            )}
          </Link>

          {/* User */}
          {isLoggedIn ? (
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-green-50 border border-green-200 text-green-700 font-semibold text-sm hover:bg-green-100 transition-all"
              >
                <span className="w-7 h-7 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                  {(me?.name || user?.name || "U")[0]}
                </span>
                {(me?.name || user?.name || "User").split(" ")[0]}
              </button>
              {userMenuOpen && (
                <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden z-50">
                  <Link href="/profile" className="block px-4 py-3 text-sm text-gray-600 hover:bg-green-50 hover:text-green-600 transition-colors" onClick={() => setUserMenuOpen(false)}>
                    👤 My Account
                  </Link>
                  <Link href="/orders" className="block px-4 py-3 text-sm text-gray-600 hover:bg-green-50 hover:text-green-600 transition-colors" onClick={() => setUserMenuOpen(false)}>
                    📦 My Orders
                  </Link>
                  <button onClick={() => { logoutAll(); setUserMenuOpen(false); }} className="w-full text-left px-4 py-3 text-sm text-red-500 hover:bg-red-50 transition-colors">
                    🚪 Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              href="/login"
              className="px-6 py-2.5 bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-green-500/30 transition-all hover:scale-105 text-sm"
            >
              Login
            </Link>
          )}
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center gap-2">
          <Link href="/cart" className="relative p-2 text-gray-700">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
            </svg>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-green-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
          <button onClick={() => setMobileOpen(!mobileOpen)} className="p-2 text-gray-700">
            {mobileOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden absolute top-full left-0 right-0 glass rounded-b-2xl overflow-hidden transition-all duration-300 ${mobileOpen ? "max-h-[500px] opacity-100 shadow-xl" : "max-h-0 opacity-0"}`}>
        <nav className="p-6 flex flex-col gap-3">
          {navLinks.map((link) => (
            <Link key={link.name} href={link.href} onClick={() => setMobileOpen(false)} className="text-gray-700 hover:text-green-600 font-medium transition-colors py-2">
              {link.name}
            </Link>
          ))}
          {isLoggedIn && (
            <Link href="/orders" onClick={() => setMobileOpen(false)} className="text-gray-700 hover:text-green-600 font-medium transition-colors py-2">
              📦 My Orders
            </Link>
          )}
          <div className="pt-3 border-t border-gray-200">
            {isLoggedIn ? (
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-gray-700">👋 {me?.name || user?.name || "User"}</span>
                <button onClick={() => { logoutAll(); setMobileOpen(false); }} className="text-sm text-red-500 font-medium">Logout</button>
              </div>
            ) : (
              <Link href="/login" onClick={() => setMobileOpen(false)} className="block px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold rounded-xl text-center">
                Login / Register
              </Link>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
