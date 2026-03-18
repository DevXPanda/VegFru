"use client";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer, 
  AreaChart, 
  Area,
  PieChart,
  Pie,
  Cell
} from "recharts";
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  ShoppingBag, 
  Users, 
  Truck,
  Calendar,
  Download,
  Filter,
  ArrowUpRight,
  ArrowDownRight,
  Zap,
  Clock,
  ExternalLink,
  Target,
  Rocket
} from "lucide-react";

const data = [
  { name: "Jan", revenue: 4000, orders: 240, growth: 2400 },
  { name: "Feb", revenue: 3000, orders: 139, growth: 2210 },
  { name: "Mar", revenue: 2000, orders: 980, growth: 2290 },
  { name: "Apr", revenue: 2780, orders: 390, growth: 2000 },
  { name: "May", revenue: 1890, orders: 480, growth: 2181 },
  { name: "Jun", revenue: 2390, orders: 380, growth: 2500 },
  { name: "Jul", revenue: 3490, orders: 430, growth: 2100 },
];

const categoryData = [
  { name: "Fruits", value: 400 },
  { name: "Vegetables", value: 300 },
  { name: "Exotic", value: 300 },
  { name: "Bulk", value: 200 },
];

const COLORS = ["#22c55e", "#3b82f6", "#a855f7", "#f97316"];

export default function AnalyticsPage() {
  return (
    <div className="space-y-12 animate-slide-up pb-10">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-gray-900 mb-2 leading-tight tracking-tight">
             Performance <span className="text-gradient-green italic">Insights</span> 📈
          </h1>
          <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Real-time data visualization and growth tracking.</p>
        </div>
        <div className="flex gap-4">
           <button className="px-6 py-3.5 bg-white border border-gray-100 rounded-2xl flex items-center gap-2 text-sm font-bold text-gray-600 hover:bg-gray-50 transition-all active:scale-95 shadow-sm">
             <Calendar className="w-4 h-4" />
             Last 30 Days
           </button>
           <button className="px-8 py-4 bg-green-500 text-white rounded-[24px] flex items-center gap-2 font-black transition-all active:scale-95 shadow-xl shadow-green-100 uppercase tracking-widest text-[10px]">
             <Download className="w-4 h-4" />
             Download Analytics
           </button>
        </div>
      </div>

      {/* Analytics Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white p-10 rounded-[48px] border border-gray-100 shadow-sm flex items-center justify-between group cursor-pointer border-b-4 border-b-green-500">
           <div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Average Order Value</p>
              <h3 className="text-3xl font-black text-gray-900 leading-none">₹1,845</h3>
              <p className="flex items-center gap-1.5 text-green-600 font-bold text-xs mt-3 uppercase tracking-tighter">
                <ArrowUpRight className="w-3.5 h-3.5" /> 8.4% vs last mo.
              </p>
           </div>
           <div className="w-16 h-16 rounded-[28px] bg-green-50 text-green-600 flex items-center justify-center text-3xl shadow-inner group-hover:scale-110 transition-transform duration-500">
              💎
           </div>
        </div>
        <div className="bg-white p-10 rounded-[48px] border border-gray-100 shadow-sm flex items-center justify-between group cursor-pointer border-b-4 border-b-blue-500">
           <div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Customer Retention</p>
              <h3 className="text-3xl font-black text-gray-900 leading-none">78.4%</h3>
              <p className="flex items-center gap-1.5 text-blue-600 font-bold text-xs mt-3 uppercase tracking-tighter">
                <ArrowUpRight className="w-3.5 h-3.5" /> 2.1% vs last mo.
              </p>
           </div>
           <div className="w-16 h-16 rounded-[28px] bg-blue-50 text-blue-600 flex items-center justify-center text-3xl shadow-inner group-hover:scale-110 transition-transform duration-500">
              🤝
           </div>
        </div>
        <div className="bg-white p-10 rounded-[48px] border border-gray-100 shadow-sm flex items-center justify-between group cursor-pointer border-b-4 border-b-purple-500">
           <div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Delivery Efficiency</p>
              <h3 className="text-3xl font-black text-gray-900 leading-none">24.5 min</h3>
              <p className="flex items-center gap-1.5 text-rose-500 font-bold text-xs mt-3 uppercase tracking-tighter">
                <ArrowDownRight className="w-3.5 h-3.5" /> 1.2% slower
              </p>
           </div>
           <div className="w-16 h-16 rounded-[28px] bg-purple-50 text-purple-600 flex items-center justify-center text-3xl shadow-inner group-hover:scale-110 transition-transform duration-500">
              ⚡
           </div>
        </div>
      </div>

      {/* Main Charts Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Sales Multi-Chart */}
        <div className="lg:col-span-2 bg-white p-10 rounded-[48px] border border-gray-100 shadow-sm flex flex-col h-[500px]">
           <div className="flex items-center justify-between mb-10">
              <div>
                 <h3 className="text-2xl font-black text-gray-900 tracking-tight flex items-center gap-3">
                    Sales Velocity <Rocket className="w-6 h-6 text-green-500" />
                 </h3>
                 <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">Growth projection for coming quarter</p>
              </div>
              <div className="flex items-center gap-4">
                 <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-green-500" />
                    <span className="text-[9px] font-black uppercase text-gray-600">Actual</span>
                 </div>
                 <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-blue-500" />
                    <span className="text-[9px] font-black uppercase text-gray-600">Target</span>
                 </div>
              </div>
           </div>
           <div className="flex-1">
              <ResponsiveContainer width="100%" height="100%">
                 <AreaChart data={data}>
                    <defs>
                      <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#22c55e" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorGrowth" x1="0" y1="0" x2="0" y2="1">
                         <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                         <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 900, fill: '#94a3b8' }} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 900, fill: '#94a3b8' }} dx={-10} />
                    <Tooltip contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 20px 40px rgba(0,0,0,0.1)', fontSize: '11px', fontWeight: 900 }} />
                    <Area type="monotone" dataKey="revenue" stroke="#22c55e" strokeWidth={5} fillOpacity={1} fill="url(#colorRev)" />
                    <Area type="monotone" dataKey="growth" stroke="#3b82f6" strokeWidth={5} fillOpacity={1} strokeDasharray="10 10" fill="url(#colorGrowth)" />
                 </AreaChart>
              </ResponsiveContainer>
           </div>
        </div>

        {/* Category Share (Pie) */}
        <div className="bg-white p-10 rounded-[48px] border border-gray-100 shadow-sm flex flex-col h-[500px]">
           <div className="mb-10 text-center">
              <h3 className="text-2xl font-black text-gray-900 tracking-tight">Market Share</h3>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">Category Distribution</p>
           </div>
           <div className="flex-1">
              <ResponsiveContainer width="100%" height="100%">
                 <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      innerRadius={80}
                      outerRadius={120}
                      paddingAngle={10}
                      dataKey="value"
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                 </PieChart>
              </ResponsiveContainer>
           </div>
           <div className="mt-8 grid grid-cols-2 gap-4">
              {categoryData.map((cat, i) => (
                <div key={i} className="flex items-center gap-3 px-4 py-3 bg-gray-50 rounded-2xl border border-gray-100 group hover:border-green-100 transition-colors">
                   <span className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                   <div className="flex flex-col">
                      <span className="text-[9px] font-black uppercase text-gray-400">{cat.name}</span>
                      <span className="text-sm font-black text-gray-900 whitespace-nowrap">{Math.round((cat.value / 1200) * 100)}% Share</span>
                   </div>
                </div>
              ))}
           </div>
        </div>

      </div>
    </div>
  );
}
