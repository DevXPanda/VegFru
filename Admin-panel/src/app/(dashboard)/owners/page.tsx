"use client";
import { 
  Plus, 
  Search, 
  MapPin, 
  Star, 
  CheckCircle2, 
  Clock, 
  MoreVertical, 
  TrendingUp, 
  ExternalLink,
  Store,
  Mail,
  Phone
} from "lucide-react";

const owners = [
  { id: "SHOP-001", name: "Vikram Sethi", store: "City Fresh Market", location: "Mumbai Central", status: "Active", rating: 4.8, sales: "₹1,24,500", joined: "Jan 2024", logo: "🏙️" },
  { id: "SHOP-002", name: "Priya Das", store: "Organico Farms", location: "Bangalore North", status: "Active", rating: 4.9, sales: "₹2,10,000", joined: "Feb 2024", logo: "🌿" },
  { id: "SHOP-003", name: "Rahul Jiv", store: "Green Valley", location: "Pune West", status: "In Approval", rating: 0, sales: "₹0", joined: "Mar 2026", logo: "🏞️" },
  { id: "SHOP-004", name: "Sita Ram", store: "Daily Fru", location: "Delhi South", status: "Suspended", rating: 4.2, sales: "₹89,000", joined: "Dec 2023", logo: "🍎" },
  { id: "SHOP-005", name: "Kunal Nath", store: "Modern Veg", location: "Hyderabad East", status: "Active", rating: 4.7, sales: "₹1,15,400", joined: "Jan 2025", logo: "🥬" },
];

export default function ShopOwnersPage() {
  return (
    <div className="space-y-10 animate-slide-up">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-gray-900 mb-2 leading-tight tracking-tight">
            Shop <span className="text-gradient-green italic">Owners</span> 🏪
          </h1>
          <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Manage and monitor verified store partners.</p>
        </div>
        <button className="px-8 py-4 bg-green-500 hover:bg-green-600 text-white font-black rounded-[24px] shadow-xl shadow-green-100 transition-all active:scale-95 flex items-center gap-2 group">
          <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
          Onboard New Owner
        </button>
      </div>

      {/* Grid of Owners */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {owners.map((owner, i) => (
          <div key={i} className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm card-hover relative group flex flex-col">
            
            {/* Owner Header */}
            <div className="flex items-start justify-between mb-8">
               <div className="w-16 h-16 bg-gray-50 rounded-[28px] flex items-center justify-center text-3xl shadow-inner group-hover:bg-green-50 transition-colors">
                  {owner.logo}
               </div>
               <div className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${
                 owner.status === 'Active' ? 'bg-green-100 text-green-700' : 
                 owner.status === 'In Approval' ? 'bg-amber-100 text-amber-700' : 
                 'bg-rose-100 text-rose-700'
               }`}>
                 {owner.status}
               </div>
            </div>

            {/* Content */}
            <div className="flex-1 space-y-4">
               <div>
                  <h3 className="text-xl font-black text-gray-900 tracking-tight group-hover:text-green-600 transition-colors">{owner.store}</h3>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">Owner: {owner.name}</p>
               </div>
               
               <div className="flex flex-col gap-2">
                 <div className="flex items-center gap-2 text-gray-500 text-sm font-bold">
                    <MapPin className="w-4 h-4 text-green-500" />
                    {owner.location}
                 </div>
                 <div className="flex items-center gap-2 text-gray-500 text-sm font-bold">
                    <TrendingUp className="w-4 h-4 text-blue-500" />
                    Monthly Sales: <span className="text-gray-900">{owner.sales}</span>
                 </div>
               </div>

               <div className="flex items-center gap-1 py-1 px-3 bg-gray-50 rounded-xl w-fit">
                  <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                  <span className="text-xs font-black text-gray-900">{owner.rating || 'N/A'}</span>
               </div>
            </div>

            {/* Actions */}
            <div className="mt-10 pt-6 border-t border-gray-50 flex items-center justify-between">
               <div className="flex -space-x-3">
                  <div className="w-8 h-8 rounded-full bg-gray-100 border-2 border-white flex items-center justify-center text-[10px] shadow-sm"><Mail className="w-3.5 h-3.5" /></div>
                  <div className="w-8 h-8 rounded-full bg-gray-100 border-2 border-white flex items-center justify-center text-[10px] shadow-sm"><Phone className="w-3.5 h-3.5" /></div>
               </div>
               <button className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-green-600 hover:opacity-70 transition-opacity">
                 View Analytics <ExternalLink className="w-3 h-3" />
               </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
