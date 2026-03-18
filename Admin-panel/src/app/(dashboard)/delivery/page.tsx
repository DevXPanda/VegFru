"use client";
import { 
  Plus, 
  Search, 
  Truck, 
  CheckCircle2, 
  Clock, 
  MoreVertical, 
  TrendingUp, 
  ExternalLink,
  Phone,
  MessageCircle,
  MapPin,
  Star,
  Zap,
  ArrowUpRight
} from "lucide-react";

const drivers = [
  { id: "DL-001", name: "Suresh Raina", current_location: "Sector 14", status: "Active", rating: 4.8, deliveries: "1,245", joined: "Jan 2024", vehicle: "Scooter" },
  { id: "DL-002", name: "Akash Chopra", current_location: "Near Mall", status: "On Trip", rating: 4.9, deliveries: "2,100", joined: "Feb 2024", vehicle: "Bike" },
  { id: "DL-003", name: "Dhoni Ram", current_location: "-", status: "Offline", rating: 4.7, deliveries: "890", joined: "Mar 2026", vehicle: "Scooter" },
  { id: "DL-004", name: "Virat Kohli", current_location: "Downtown", status: "Active", rating: 4.2, deliveries: "3,400", joined: "Dec 2023", vehicle: "Bike" },
  { id: "DL-005", name: "Rohit Roy", current_location: "East End", status: "On Trip", rating: 4.7, deliveries: "154", joined: "Jan 2025", vehicle: "Scooter" },
];

export default function DeliveryBoysPage() {
  return (
    <div className="space-y-10 animate-slide-up">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-gray-900 mb-2 leading-tight tracking-tight">
            Delivery <span className="text-gradient-green italic">Partners</span> 🛵
          </h1>
          <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Track and manage your fast delivery fleet.</p>
        </div>
        <button className="px-8 py-4 bg-green-500 hover:bg-green-600 text-white font-black rounded-[24px] shadow-xl shadow-green-100 transition-all active:scale-95 flex items-center gap-2 group">
          <Zap className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
          Assign New Partner
        </button>
      </div>

      {/* Grid of Delivery Boys */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {drivers.map((driver, i) => (
          <div key={i} className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm card-hover relative group flex flex-col">
            
            {/* Status Header */}
            <div className="flex items-start justify-between mb-8">
               <div className="w-14 h-14 bg-gray-50 rounded-full flex items-center justify-center text-3xl shadow-inner group-hover:bg-green-50 transition-colors">
                  👤
               </div>
               <div className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest flex items-center gap-1.5 ${
                 driver.status === 'Active' ? 'bg-green-100 text-green-700' : 
                 driver.status === 'On Trip' ? 'bg-blue-100 text-blue-700' : 
                 'bg-gray-100 text-gray-500'
               }`}>
                 <span className={`w-1.5 h-1.5 rounded-full ${
                    driver.status === 'Active' ? 'bg-green-500' : 
                    driver.status === 'On Trip' ? 'bg-blue-500 animate-pulse' : 
                    'bg-gray-400'
                 }`} />
                 {driver.status}
               </div>
            </div>

            {/* Content */}
            <div className="flex-1 space-y-4">
               <div>
                  <h3 className="text-xl font-black text-gray-900 tracking-tight group-hover:text-green-600 transition-colors uppercase truncate">{driver.name}</h3>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">ID: {driver.id}</p>
               </div>
               
               <div className="flex flex-col gap-3 pt-3">
                 <div className="flex items-center gap-2 text-gray-500 text-xs font-bold bg-gray-50 p-3 rounded-2xl">
                    <MapPin className="w-4 h-4 text-green-500" />
                    {driver.current_location === '-' ? 'Currently Offline' : driver.current_location}
                 </div>
                 <div className="flex justify-between items-center px-2">
                   <div className="flex flex-col">
                      <span className="text-[9px] font-black text-gray-400 uppercase">Deliveries</span>
                      <span className="text-sm font-black text-gray-900">{driver.deliveries}</span>
                   </div>
                   <div className="flex flex-col items-end">
                      <span className="text-[9px] font-black text-gray-400 uppercase">Rating</span>
                      <div className="flex items-center gap-1">
                         <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                         <span className="text-sm font-black text-gray-900">{driver.rating}</span>
                      </div>
                   </div>
                 </div>
               </div>
            </div>

            {/* Actions */}
            <div className="mt-10 pt-6 border-t border-gray-100 flex items-center justify-between">
               <div className="flex items-center gap-2">
                  <button className="w-10 h-10 rounded-2xl bg-green-50 text-green-600 flex items-center justify-center hover:bg-green-500 hover:text-white transition-all shadow-sm">
                    <Phone className="w-4 h-4" />
                  </button>
                  <button className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center hover:bg-blue-500 hover:text-white transition-all shadow-sm">
                    <MessageCircle className="w-4 h-4" />
                  </button>
               </div>
               <button className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-green-600 hover:opacity-70 transition-opacity">
                 Track Live <ArrowUpRight className="w-3.5 h-3.5" />
               </button>
            </div>
            
            {/* Vehicle Indicator */}
            <div className="absolute top-1/2 -right-4 translate-y-[-50%] opacity-0 group-hover:opacity-100 group-hover:-right-2 transition-all duration-300">
               <div className="p-2 bg-white rounded-xl shadow-xl border border-gray-50 text-xl">
                  {driver.vehicle === 'Scooter' ? '🛵' : '🏍️'}
               </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
