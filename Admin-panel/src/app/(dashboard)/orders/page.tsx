"use client";
import { useState } from "react";
import { 
  Search, 
  Filter, 
  Download, 
  MoreVertical, 
  Eye, 
  Clock, 
  CheckCircle2, 
  Truck, 
  XCircle,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  MapPin
} from "lucide-react";

const orders = [
  { id: "#ORD-92834", customer: "Anjali Gupta", items: 5, amount: "₹1,240", status: "Delivered", date: "Mar 18, 2026", payment: "UPI", type: "Regular" },
  { id: "#ORD-92835", customer: "Rajesh Kumar", items: 2, amount: "₹450", status: "Pending", date: "Mar 18, 2026", payment: "Cash", type: "Regular" },
  { id: "#ORD-92836", customer: "Meera Nair", items: 12, amount: "₹4,890", status: "Bulk", date: "Mar 17, 2026", payment: "Net Banking", type: "Bulk" },
  { id: "#ORD-92837", customer: "Sanjay Singh", items: 8, amount: "₹2,100", status: "In Transit", date: "Mar 17, 2026", payment: "UPI", type: "Regular" },
  { id: "#ORD-92838", customer: "Komal Verma", items: 4, amount: "₹890", status: "Delivered", date: "Mar 16, 2026", payment: "Card", type: "Regular" },
  { id: "#ORD-92839", customer: "Amit Patel", items: 6, amount: "₹1,560", status: "Cancelled", date: "Mar 16, 2026", payment: "UPI", type: "Regular" },
  { id: "#ORD-92840", customer: "Sreya Reddy", items: 3, amount: "₹670", status: "Delivered", date: "Mar 15, 2026", payment: "Cash", type: "Regular" },
];

const statusColors: any = {
  "Delivered": "bg-green-100 text-green-700",
  "Pending": "bg-amber-100 text-amber-700",
  "In Transit": "bg-blue-100 text-blue-700",
  "Cancelled": "bg-rose-100 text-rose-700",
  "Bulk": "bg-purple-100 text-purple-700",
};

export default function OrdersPage() {
  const [activeTab, setActiveTab] = useState("All Orders");

  return (
    <div className="space-y-10 animate-slide-up">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-gray-900 mb-2 leading-tight tracking-tight">
            Orders <span className="text-gradient-green italic">Management</span> 🗞️
          </h1>
          <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Track and process your store transactions.</p>
        </div>
        <div className="flex gap-4">
           <button className="px-6 py-3.5 bg-white border border-gray-100 rounded-2xl flex items-center gap-2 text-sm font-bold text-gray-600 hover:bg-gray-50 transition-all active:scale-95 shadow-sm">
             <Download className="w-4 h-4" />
             Export CSV
           </button>
           <button className="px-6 py-3.5 bg-green-500 text-white rounded-2xl flex items-center gap-2 text-sm font-bold hover:bg-green-600 transition-all active:scale-95 shadow-xl shadow-green-100">
             Create New Order
           </button>
        </div>
      </div>

      {/* Main Table Container */}
      <div className="bg-white rounded-[40px] border border-gray-100 shadow-sm overflow-hidden flex flex-col min-h-[600px]">
        
        {/* Table Filters/Tabs */}
        <div className="px-8 py-6 border-b border-gray-50 flex items-center justify-between bg-gray-50/10">
          <div className="flex gap-2">
            {["All Orders", "Pending", "In Transit", "Delivered", "Cancelled"].map((tab) => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all duration-300 ${
                  activeTab === tab 
                    ? "bg-green-600 text-white shadow-lg shadow-green-100" 
                    : "text-gray-400 hover:text-green-600 hover:bg-white"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-4">
             <div className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-100 rounded-xl">
               <Filter className="w-4 h-4 text-gray-400" />
               <span className="text-xs font-bold text-gray-600">Filters</span>
             </div>
          </div>
        </div>

        {/* Table */}
        <div className="flex-1 overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-50">
                <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Order ID</th>
                <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Customer</th>
                <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Status</th>
                <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Method</th>
                <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Total</th>
                <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {orders.map((order, i) => (
                <tr key={i} className="hover:bg-green-50/30 transition-colors group">
                  <td className="px-8 py-5">
                    <span className="text-sm font-black text-gray-900">{order.id}</span>
                    <p className="text-[10px] font-bold text-gray-400 mt-0.5">{order.date}</p>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex flex-col">
                      <span className="text-sm font-black text-gray-900">{order.customer}</span>
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">{order.items} Items • {order.type}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${statusColors[order.status]}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-2">
                       <span className="w-2 h-2 rounded-full bg-blue-500" />
                       <span className="text-xs font-bold text-gray-600">{order.payment}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <span className="text-sm font-black text-green-600">{order.amount}</span>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2.5 bg-white border border-gray-100 rounded-xl text-gray-400 hover:text-green-600 hover:border-green-100 transition-all shadow-sm">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-2.5 bg-white border border-gray-100 rounded-xl text-gray-400 hover:text-blue-600 hover:border-blue-100 transition-all shadow-sm">
                        <Truck className="w-4 h-4" />
                      </button>
                      <button className="p-2.5 bg-white border border-gray-100 rounded-xl text-gray-400 hover:text-gray-900 transition-all shadow-sm">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="px-8 py-6 border-t border-gray-50 flex items-center justify-between bg-gray-50/10">
           <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">
             Showing <span className="text-gray-900 font-black">7</span> of <span className="text-gray-900 font-black">1,245</span> orders
           </p>
           <div className="flex gap-2">
             <button className="p-2 bg-white border border-gray-100 rounded-xl text-gray-400 hover:text-green-600 disabled:opacity-50" disabled>
               <ChevronLeft className="w-5 h-5" />
             </button>
             <button className="p-2 bg-white border border-gray-100 rounded-xl text-gray-400 hover:text-green-600">
               <ChevronRight className="w-5 h-5" />
             </button>
           </div>
        </div>

      </div>
    </div>
  );
}
