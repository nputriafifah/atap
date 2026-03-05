import React, { useState, useMemo } from "react";
import { Search, Bell, Filter, Home, Heart, MapPin, Star, MessageSquare, User, Map as MapIcon, SearchX } from "lucide-react";

const INITIAL_DATA = [
  { id: 1, name: "Kost Melati Indah", type: "Putri", category: "Kost", price: "850k", location: "Kentingan, Surakarta", image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=600" },
  { id: 2, name: "Rumah Sewa Solo", type: "Campur", category: "Rumah Sewa", price: "3.2jt", location: "Laweyan, Surakarta", image: "https://images.unsplash.com/photo-1554995207-c18c203602cb?q=80&w=600" },
  { id: 3, name: "Apartemen Solo Baru", type: "Campur", category: "Apartemen", price: "4.5jt", location: "Sukoharjo", image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=600" }
];

const KostDashboard = ({ onSelectKost }) => {
  // --- STATE UNTUK FILTER & SEARCH ---
  const [activeTab, setActiveTab] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = ["Semua", "Kost", "Rumah Sewa", "Apartemen"];

  // --- LOGIKA FILTERING ---
  const filteredData = useMemo(() => {
    return INITIAL_DATA.filter((item) => {
      // Filter berdasarkan kategori tab
      const matchesTab = activeTab === "Semua" || item.category === activeTab;
      
      // Filter berdasarkan kolom pencarian (nama atau lokasi)
      const matchesSearch = 
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        item.location.toLowerCase().includes(searchQuery.toLowerCase());
        
      return matchesTab && matchesSearch;
    });
  }, [activeTab, searchQuery]);

  return (
    <div className="min-h-screen bg-white pb-28 font-jakarta">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        .font-jakarta { font-family: 'Plus Jakarta Sans', sans-serif; }
        .bg-indigo-600 { background: #5850ec; }
        .hide-scrollbar::-webkit-scrollbar { display: none; }
      `}</style>

      {/* TOP HEADER */}
      <div className="px-6 pt-6 flex justify-between items-center mb-6">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Atap<span className="text-indigo-600">.</span></h1>
        <div className="flex gap-3">
          <button className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center text-slate-400 border border-slate-100"><Bell size={20} /></button>
          <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-xs shadow-lg shadow-indigo-200">FY</div>
        </div>
      </div>

      {/* SEARCH BANNER */}
      <div className="px-6 mb-8">
        <div className="bg-indigo-600 rounded-[32px] p-8 text-white relative overflow-hidden shadow-2xl shadow-indigo-100">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-10 -mt-10 blur-2xl"></div>
          <p className="text-indigo-100 text-sm mb-1 opacity-90">Selamat pagi, Farhan</p>
          <h2 className="text-2xl font-bold leading-tight mb-6 tracking-tight">Cari <span className="italic font-light opacity-80">atap</span> yang<br/>tepat untukmu.</h2>
          <div className="relative flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              {/* INPUT SEARCH TERKONEKSI KE STATE */}
              <input 
                type="text" 
                placeholder="Cari Kost atau Lokasi..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 rounded-2xl border-none outline-none text-slate-800 text-sm shadow-inner" 
              />
            </div>
            <button className="bg-white p-3.5 rounded-2xl text-slate-600 shadow-lg active:scale-95 transition-transform">
              <Filter size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* CATEGORIES PILLS (FILTER AKTIF) */}
      <div className="flex gap-3 overflow-x-auto hide-scrollbar px-6 mb-8">
        {categories.map((cat) => (
          <button 
            key={cat} 
            onClick={() => setActiveTab(cat)}
            className={`px-6 py-2.5 rounded-full text-sm font-semibold border transition-all whitespace-nowrap ${
              activeTab === cat 
              ? 'bg-indigo-50 border-indigo-600 text-indigo-600 shadow-sm' 
              : 'bg-white border-slate-100 text-slate-400'
            }`}
          >
            {cat === "Semua" && <Home size={14} className="inline mr-2 -mt-1" />} {cat}
          </button>
        ))}
      </div>

      {/* SECTION TITLE */}
      <div className="px-6 flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold text-slate-900">
          {searchQuery ? 'Hasil Pencarian' : 'Unggulan'}
        </h3>
        <span className="text-xs font-bold text-slate-400">{filteredData.length} Ditemukan</span>
      </div>

      {/* LISTING CARDS (DATA TERFILTER) */}
      <div className="flex gap-6 overflow-x-auto hide-scrollbar px-6 min-h-[300px]">
        {filteredData.length > 0 ? (
          filteredData.map((item) => (
            <div key={item.id} onClick={() => onSelectKost(item)} className="min-w-[280px] h-fit bg-white rounded-[32px] p-4 border border-slate-100 shadow-sm cursor-pointer group hover:shadow-md transition-shadow">
              <div className="h-44 bg-indigo-50/50 rounded-[24px] mb-4 relative overflow-hidden flex items-center justify-center text-indigo-200">
                 <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                 <div className="absolute top-3 left-3 bg-indigo-600 text-[10px] text-white font-bold px-3 py-1 rounded-lg flex items-center gap-1"><Star size={10} fill="white" /> UNGGULAN</div>
                 <button className="absolute top-3 right-3 w-8 h-8 bg-white/80 backdrop-blur rounded-full flex items-center justify-center text-slate-400"><Heart size={16} /></button>
              </div>
              <h4 className="font-bold text-slate-800 mb-1 px-1">{item.name}</h4>
              <div className="flex items-center gap-1 text-slate-400 text-xs mb-4 px-1"><MapPin size={12} /> {item.location}</div>
              <div className="flex justify-between items-center px-1">
                <p className="font-bold text-slate-900">Rp {item.price}<span className="text-[10px] text-slate-400 font-medium">/bln</span></p>
                <span className="text-[10px] font-bold text-slate-400 bg-slate-50 px-2 py-1 rounded-lg border border-slate-100">{item.type}</span>
              </div>
            </div>
          ))
        ) : (
          /* TAMPILAN JIKA TIDAK ADA HASIL */
          <div className="w-full flex flex-col items-center justify-center py-10 text-slate-300">
            <SearchX size={48} className="mb-2 opacity-20" />
            <p className="text-sm font-bold">Yah, tidak ada yang cocok...</p>
          </div>
        )}
      </div>

      {/* BOTTOM NAV */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 px-8 py-4 flex justify-between items-center z-50 rounded-t-[32px] shadow-2xl">
        <NavIcon icon={<Home size={22} />} label="BERANDA" active />
        <NavIcon icon={<MapIcon size={22} />} label="PETA" />
        <NavIcon icon={<MessageSquare size={22} />} label="PESAN" />
        <NavIcon icon={<Heart size={22} />} label="SIMPAN" />
        <NavIcon icon={<User size={22} />} label="PROFIL" />
      </nav>
    </div>
  );
};

const NavIcon = ({ icon, label, active = false }) => (
  <div className="flex flex-col items-center gap-1 cursor-pointer">
    <div className={`${active ? "text-indigo-600" : "text-slate-300"}`}>{icon}</div>
    <span className={`text-[9px] font-extrabold tracking-tighter ${active ? "text-indigo-600" : "text-slate-300"}`}>{label}</span>
    {active && <div className="w-1 h-1 bg-indigo-600 rounded-full mt-0.5"></div>}
  </div>
);

export default KostDashboard;