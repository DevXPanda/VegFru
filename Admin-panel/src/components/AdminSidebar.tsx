"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Users, 
  Truck, 
  Box, 
  BarChart3, 
  Settings, 
  Bell,
  Search,
  ChevronRight,
  LogOut
} from "lucide-react";

const sidebarLinks = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Orders Management", href: "/orders", icon: ShoppingBag },
  { name: "Shop Owners", href: "/owners", icon: Users },
  { name: "Delivery Boys", href: "/delivery", icon: Truck },
  { name: "Bulk Orders", href: "/bulk", icon: Box },
  { name: "Analytics", href: "/analytics", icon: BarChart3 },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-screen w-72 bg-white border-r border-gray-100 flex flex-col z-50 sidebar-shadow">
      {/* Brand Header */}
      <div className="p-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-green-500 rounded-2xl flex items-center justify-center text-white text-xl font-black shadow-lg shadow-green-200">
            VF
          </div>
          <div>
            <h1 className="text-xl font-black text-gray-900 leading-tight tracking-tight">
              VegFru <span className="text-green-600">Admin</span>
            </h1>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Store Management</p>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 px-4 py-4 space-y-2">
        {sidebarLinks.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.name}
              href={link.href}
              className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl text-sm font-bold transition-all duration-300 group ${
                isActive
                  ? "bg-green-500 text-white shadow-xl shadow-green-100"
                  : "text-gray-500 hover:bg-gray-50 hover:text-green-600"
              }`}
            >
              <link.icon className={`w-5 h-5 transition-transform duration-300 ${isActive ? "scale-110" : "group-hover:scale-110"}`} />
              <span className="flex-1">{link.name}</span>
              {isActive && <ChevronRight className="w-4 h-4 opacity-70" />}
            </Link>
          );
        })}
      </nav>

      {/* User Info / Logout */}
      <div className="p-6 border-t border-gray-50 flex flex-col gap-4">
        <Link href="/profile" className="bg-gray-50 p-4 rounded-3xl flex items-center gap-3 hover:bg-green-50 group transition-colors">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-green-500 to-emerald-600 flex items-center justify-center text-white font-black shadow-md group-hover:scale-110 transition-transform">
            JD
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-bold text-gray-900 truncate group-hover:text-green-600">John Doe</p>
            <p className="text-[10px] text-gray-400 font-bold uppercase truncate">Super Admin</p>
          </div>
        </Link>
        <Link href="/login" className="w-full flex items-center gap-3 px-4 py-3 text-sm font-bold text-rose-500 hover:bg-rose-50 rounded-2xl transition-colors">
          <LogOut className="w-5 h-5" />
          Logout
        </Link>
      </div>
    </aside>
  );
}
