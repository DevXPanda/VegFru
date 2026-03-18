"use client";
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  ShoppingBag, 
  Users, 
  Truck,
  ArrowUpRight,
  ArrowDownRight,
  PackageCheck,
  Zap,
  Clock,
  ExternalLink
} from "lucide-react";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from "recharts";

const stats = [
  { label: "Total Revenue", value: "₹4,28,450", change: "+12.5%", trending: "up", icon: DollarSign, color: "bg-green-500" },
  { label: "Active Orders", value: "1,245", change: "+5.1%", trending: "up", icon: ShoppingBag, color: "bg-blue-500" },
  { label: "New Customers", value: "320", change: "-2.4%", trending: "down", icon: Users, color: "bg-purple-500" },
  { label: "Delivery Active", value: "56", change: "+45%", trending: "up", icon: Truck, color: "bg-orange-500" },
];

const revenueData = [
  { name: "Mon", total: 4000, orders: 45 },
  { name: "Tue", total: 3000, orders: 38 },
  { name: "Wed", total: 7000, orders: 72 },
  { name: "Thu", total: 5000, orders: 54 },
  { name: "Fri", total: 9000, orders: 95 },
  { name: "Sat", total: 12000, orders: 130 },
  { name: "Sun", total: 10000, orders: 110 },
];

const recentOrders = [
  { id: "#ORD-7234", customer: "Amara Singh", amount: "₹1,240", status: "Delivered", date: "2 mins ago" },
  { id: "#ORD-7235", customer: "Rahul Mehta", amount: "₹450", status: "Pending", date: "15 mins ago" },
  { id: "#ORD-7236", customer: "Priya Sharma", amount: "₹2,100", status: "In Transit", date: "45 mins ago" },
  { id: "#ORD-7237", customer: "Vikram Dev", amount: "₹890", status: "Delivered", date: "1 hour ago" },
];

export default function Dashboard() {
  return (
    <div className="space-y-10 animate-slide-up">
      {/* Title Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-gray-900 mb-2 leading-tight tracking-tight">
            Welcome Back, <span className="text-gradient-green italic">Super Admin!</span> 👋
          </h1>
          <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Everything is running smoothly today.</p>
        </div>
        <button className="px-8 py-4 bg-green-500 hover:bg-green-600 text-white font-bold rounded-2xl shadow-xl shadow-green-100 transition-all active:scale-95 flex items-center gap-2 group">
          <Zap className="w-5 h-5 group-hover:animate-pulse" />
          Generate Report
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm card-hover relative group overflow-hidden">
            <div className="flex justify-between items-start mb-6">
              <div className={`p-4 rounded-2xl ${stat.color} text-white shadow-lg`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div className={`flex items-center gap-1 text-[10px] font-black uppercase px-2.5 py-1 rounded-full ${stat.trending === 'up' ? 'text-green-600 bg-green-50' : 'text-rose-500 bg-rose-50'}`}>
                {stat.trending === 'up' ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {stat.change}
              </div>
            </div>
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">{stat.label}</p>
              <h2 className="text-3xl font-black text-gray-900">{stat.value}</h2>
            </div>
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-gray-50 rounded-full opacity-50 group-hover:scale-150 transition-transform duration-700 pointer-events-none" />
          </div>
        ))}
      </div>

      {/* Main Stats Area */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 pb-10">
        
        {/* Revenue Chart */}
        <div className="xl:col-span-2 bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm flex flex-col h-[500px]">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-2xl font-black text-gray-900 tracking-tight">Revenue Overview</h3>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">Weekly Earnings & Orders</p>
            </div>
            <div className="flex gap-2">
               <button className="px-4 py-2 bg-gray-100 rounded-xl text-xs font-bold text-gray-600 hover:bg-gray-200 transition-colors">7 Days</button>
               <button className="px-4 py-2 bg-green-500 rounded-xl text-xs font-bold text-white shadow-lg shadow-green-100 transition-colors">30 Days</button>
            </div>
          </div>
          <div className="flex-1 w-full h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fontWeight: 700, fill: '#64748B' }}
                  dy={10}
                />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ 
                    borderRadius: '20px', 
                    border: 'none', 
                    boxShadow: '0 10px 30px -10px rgba(0,0,0,0.1)',
                    fontSize: '12px',
                    fontWeight: 800
                  }} 
                />
                <Area 
                  type="monotone" 
                  dataKey="total" 
                  stroke="#22c55e" 
                  strokeWidth={4}
                  fillOpacity={1} 
                  fill="url(#colorTotal)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Orders List */}
        <div className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm h-[500px] flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-2xl font-black text-gray-900 tracking-tight">Recent Orders</h3>
              <div className="flex items-center gap-1.5 mt-1">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <p className="text-xs font-bold text-gray-400 border-none uppercase tracking-widest whitespace-nowrap">Live activity</p>
              </div>
            </div>
            <button className="text-green-600 font-black text-xs uppercase tracking-widest hover:underline whitespace-nowrap">View All</button>
          </div>
          
          <div className="flex-1 space-y-4 overflow-y-auto pr-2 scrollbar-thin">
            {recentOrders.map((order, i) => (
              <div key={i} className="p-5 bg-gray-50 rounded-3xl border border-gray-100 hover:bg-white hover:border-green-100 hover:shadow-lg transition-all duration-300 group cursor-pointer group">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-white flex items-center justify-center text-lg shadow-sm border border-gray-100 group-hover:bg-green-50 transition-colors">
                       📦
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-900">{order.customer}</p>
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">{order.id} • {order.date}</p>
                    </div>
                  </div>
                  <span className={`text-[9px] font-black uppercase px-2 py-1 rounded-full ${
                    order.status === 'Delivered' ? 'bg-green-100 text-green-700' : 
                    order.status === 'Pending' ? 'bg-amber-100 text-amber-700' : 
                    'bg-blue-100 text-blue-700'
                  }`}>
                    {order.status}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-md font-black text-green-600 truncate">{order.amount}</span>
                  <div className="flex items-center gap-1 px-3 py-1.5 bg-white rounded-xl text-[10px] font-black uppercase text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    Track <ExternalLink className="w-3 h-3" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
