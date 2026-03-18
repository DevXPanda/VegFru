"use client";
import { 
  Plus, 
  Search, 
  Box, 
  FileCheck, 
  Download, 
  MoreVertical, 
  TrendingUp, 
  ExternalLink,
  Package,
  Calendar,
  IndianRupee,
  Factory,
  ChevronRight
} from "lucide-react";

const bulkOrders = [
  { id: "BLK-001", client: "The Fresh Hotel", items: "500kg Fruits", value: "₹45,800", status: "In Production", date: "Mar 18, 2026", type: "Weekly" },
  { id: "BLK-002", client: "Organic Juices Ltd", items: "1200kg Oranges", value: "₹1,12,000", status: "Dispatched", date: "Mar 17, 2026", type: "One-time" },
  { id: "BLK-003", client: "School Subsidy", items: "200kg Mixed", value: "₹12,400", status: "Awaiting Payment", date: "Mar 16, 2026", type: "Monthly" },
  { id: "BLK-004", client: "City Supermarket", items: "800kg Veggies", value: "₹65,000", status: "Delivered", date: "Mar 15, 2026", type: "Weekly" },
  { id: "BLK-005", client: "Corporate Event", items: "150kg Seasonal", value: "₹24,000", status: "Completed", date: "Mar 14, 2026", type: "One-time" },
];

export default function BulkOrdersPage() {
  return (
    <div className="space-y-10 animate-slide-up">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-gray-900 mb-2 leading-tight tracking-tight">
            Bulk <span className="text-gradient-green italic">Orders</span> 📦
          </h1>
          <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">B2B and High-Volume distribution center.</p>
        </div>
        <div className="flex gap-4">
           <button className="px-6 py-3.5 bg-white border border-gray-100 rounded-2xl flex items-center gap-2 text-sm font-bold text-gray-600 hover:bg-gray-50 transition-all active:scale-95 shadow-sm">
             <Download className="w-4 h-4" />
             Manifest List
           </button>
           <button className="px-6 py-3.5 bg-green-500 text-white rounded-2xl flex items-center gap-2 text-sm font-bold hover:bg-green-600 transition-all active:scale-95 shadow-xl shadow-green-100">
             Log Bulk Order
           </button>
        </div>
      </div>

      {/* Grid of Bulk Orders */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {bulkOrders.map((order, i) => (
          <div key={i} className="bg-white p-10 rounded-[48px] border border-gray-100 shadow-sm card-hover relative group flex flex-col md:flex-row gap-10">
            
            {/* Status Icon */}
            <div className="relative">
               <div className="w-24 h-24 bg-gray-50 rounded-[32px] flex items-center justify-center text-4xl shadow-inner group-hover:bg-green-50 transition-colors">
                  🏢
               </div>
               <div className="absolute -bottom-2 -right-2 bg-green-500 p-2 rounded-xl text-white shadow-lg shadow-green-100 scale-0 group-hover:scale-110 transition-transform duration-500">
                  <FileCheck className="w-4 h-4" />
               </div>
            </div>

            {/* Content Area */}
            <div className="flex-1 space-y-6">
               <div className="flex justify-between items-start">
                  <div>
                     <h3 className="text-2xl font-black text-gray-900 tracking-tighter group-hover:text-green-600 transition-colors">{order.client}</h3>
                     <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">Order: {order.id} • {order.type} Contract</p>
                  </div>
                  <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${
                    order.status === 'Completed' || order.status === 'Delivered' ? 'bg-green-100 text-green-700' : 
                    order.status === 'In Production' ? 'bg-blue-100 text-blue-700' : 
                    'bg-amber-100 text-amber-700'
                  }`}>
                    {order.status}
                  </span>
               </div>
               
               <div className="grid grid-cols-2 gap-6 bg-gray-50/50 p-6 rounded-3xl border border-gray-100 group-hover:bg-white group-hover:border-green-100 transition-colors">
                 <div className="flex items-start gap-4">
                    <Package className="w-5 h-5 text-green-500 mt-1" />
                    <div className="flex flex-col">
                       <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Inventory</span>
                       <span className="text-sm font-bold text-gray-900">{order.items}</span>
                    </div>
                 </div>
                 <div className="flex items-start gap-4">
                    <Calendar className="w-5 h-5 text-blue-500 mt-1" />
                    <div className="flex flex-col">
                       <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Delivery Date</span>
                       <span className="text-sm font-bold text-gray-900">{order.date}</span>
                    </div>
                 </div>
               </div>

               <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                  <div className="flex flex-col">
                     <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Order Worth</span>
                     <span className="text-2xl font-black text-green-600">{order.value}</span>
                  </div>
                   <button className="flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-green-600 transition-all shadow-xl shadow-gray-200">
                    Process Batch <ChevronRight className="w-4 h-4" />
                  </button>
               </div>
            </div>
            
            {/* Background Accent */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-green-50/20 rounded-bl-full pointer-events-none group-hover:bg-green-50/40 transition-colors" />
          </div>
        ))}
      </div>
    </div>
  );
}
