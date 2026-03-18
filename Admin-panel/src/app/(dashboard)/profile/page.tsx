"use client";
import { User, Mail, ShieldCheck, MapPin, Key, Edit3, Bell, CheckCircle2 } from "lucide-react";

export default function ProfilePage() {
  return (
    <div className="space-y-10 animate-slide-up pb-10">
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-gray-900 mb-2 leading-tight tracking-tight">
             My <span className="text-gradient-green italic">Profile</span> 👤
          </h1>
          <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Manage your personal settings and security.</p>
        </div>
        <button className="px-8 py-4 bg-green-500 hover:bg-green-600 text-white font-black rounded-[24px] shadow-xl shadow-green-100 transition-all active:scale-95 flex items-center gap-2 group">
          <Edit3 className="w-5 h-5 group-hover:scale-110 transition-transform" />
          Edit Profile
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Profile Card */}
        <div className="lg:col-span-1 space-y-8">
           <div className="bg-white p-10 rounded-[48px] border border-gray-100 shadow-sm flex flex-col items-center text-center">
              <div className="relative mb-6">
                 <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-green-400 to-emerald-600 flex items-center justify-center text-5xl text-white font-black shadow-2xl shadow-green-200 border-4 border-white">
                   JD
                 </div>
                 <div className="absolute bottom-2 right-2 w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-md">
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                 </div>
              </div>
              <h2 className="text-2xl font-black text-gray-900 tracking-tight">John Doe</h2>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1 mb-6 flex items-center justify-center gap-1.5">
                 <ShieldCheck className="w-4 h-4 text-green-500" /> Super Admin
              </p>
              
              <div className="w-full h-px bg-gray-50 mb-6" />

              <div className="w-full space-y-4 text-left">
                 <div className="flex items-center gap-4 group">
                    <div className="w-10 h-10 rounded-2xl bg-gray-50 text-gray-400 flex items-center justify-center group-hover:bg-green-50 group-hover:text-green-500 transition-colors">
                       <Mail className="w-4 h-4" />
                    </div>
                    <div>
                       <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Email Address</p>
                       <p className="text-sm font-bold text-gray-900">john.doe@vegfru.com</p>
                    </div>
                 </div>
                 <div className="flex items-center gap-4 group">
                    <div className="w-10 h-10 rounded-2xl bg-gray-50 text-gray-400 flex items-center justify-center group-hover:bg-green-50 group-hover:text-green-500 transition-colors">
                       <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                       <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Location</p>
                       <p className="text-sm font-bold text-gray-900">Mumbai HQ, India</p>
                    </div>
                 </div>
              </div>
           </div>
        </div>

        {/* Right Column: Settings & Data */}
        <div className="lg:col-span-2 space-y-8">
           
           {/* Security Settings */}
           <div className="bg-white p-10 rounded-[48px] border border-gray-100 shadow-sm">
             <h3 className="text-xl font-black text-gray-900 tracking-tight mb-8 flex items-center gap-3">
               Security & Access <Key className="w-5 h-5 text-green-500" />
             </h3>
             <div className="space-y-6">
               <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 bg-gray-50 rounded-3xl border border-gray-100">
                  <div>
                    <h4 className="text-sm font-bold text-gray-900 mb-1">Change Password</h4>
                    <p className="text-xs font-medium text-gray-500">Update your password to keep your account secure.</p>
                  </div>
                  <button className="px-6 py-3 bg-white border border-gray-100 rounded-xl text-xs font-black uppercase tracking-widest text-gray-600 hover:text-green-600 hover:border-green-100 shadow-sm transition-all whitespace-nowrap">
                    Update Password
                  </button>
               </div>
               
               <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 bg-gray-50 rounded-3xl border border-gray-100">
                  <div>
                    <h4 className="text-sm font-bold text-gray-900 mb-1">Two-Factor Authentication</h4>
                    <p className="text-xs font-medium text-gray-500">Add an extra layer of security to your admin console.</p>
                  </div>
                  <button className="px-6 py-3 bg-green-500 text-white border border-transparent rounded-xl text-xs font-black uppercase tracking-widest shadow-md hover:bg-green-600 transition-all whitespace-nowrap">
                    Enable 2FA
                  </button>
               </div>
             </div>
           </div>

           {/* Notification Preferences */}
           <div className="bg-white p-10 rounded-[48px] border border-gray-100 shadow-sm">
             <h3 className="text-xl font-black text-gray-900 tracking-tight mb-8 flex items-center gap-3">
               Notifications <Bell className="w-5 h-5 text-green-500" />
             </h3>
             <div className="space-y-4">
               {[
                 { title: "New Order Alerts", desc: "Get notified when a high-value order is placed.", enabled: true },
                 { title: "Delivery Issues", desc: "Alerts for delayed or cancelled deliveries.", enabled: true },
                 { title: "Seller Applications", desc: "When a new shop partner registers.", enabled: false },
               ].map((pref, i) => (
                 <div key={i} className="flex items-center justify-between p-4 border-b border-gray-50 last:border-0 hover:bg-gray-50 rounded-2xl transition-colors">
                    <div>
                      <h4 className="text-sm font-bold text-gray-900">{pref.title}</h4>
                      <p className="text-xs text-gray-500 mt-0.5">{pref.desc}</p>
                    </div>
                    <button className={`w-12 h-6 rounded-full transition-colors relative ${pref.enabled ? 'bg-green-500' : 'bg-gray-200'}`}>
                       <span className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${pref.enabled ? 'left-7' : 'left-1'}`} />
                    </button>
                 </div>
               ))}
             </div>
           </div>

        </div>
      </div>
    </div>
  );
}
