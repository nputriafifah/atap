import React from "react";
import { ChevronLeft, Share2, Heart, MapPin, CheckCircle2, Wifi, Wind, Zap, MessageSquare, Bookmark } from "lucide-react";

const KostDetail = ({ item, onBack }) => {
  return (
    <div className="min-h-screen bg-slate-50 font-jakarta">
      {/* Container Utama untuk membatasi lebar di layar besar */}
      <div className="max-w-5xl mx-auto bg-white min-h-screen shadow-2xl relative">
        
        {/* Konten Atas: Gambar & Tombol Navigasi */}
        <div className="relative h-[350px] md:h-[500px] w-full bg-slate-200">
          <img 
            src={item.image} 
            alt={item.name}
            className="w-full h-full object-cover" 
          />
          {/* Overlay Buttons */}
          <div className="absolute top-6 left-6 right-6 flex justify-between z-20">
            <button 
              onClick={onBack} 
              className="w-11 h-11 bg-white/90 backdrop-blur rounded-2xl flex items-center justify-center shadow-lg active:scale-90 transition-all"
            >
              <ChevronLeft size={24} />
            </button>
            <div className="flex gap-3">
              <button className="w-11 h-11 bg-white/90 backdrop-blur rounded-2xl flex items-center justify-center shadow-lg hover:text-indigo-600 transition-colors">
                <Share2 size={20}/>
              </button>
              <button className="w-11 h-11 bg-white/90 backdrop-blur rounded-2xl flex items-center justify-center shadow-lg text-red-500 hover:scale-110 transition-transform">
                <Heart size={20} fill="currentColor"/>
              </button>
            </div>
          </div>
        </div>

        {/* Konten Bawah: Informasi Detail */}
        <div className="bg-white -mt-12 rounded-t-[45px] px-6 md:px-12 pt-10 relative z-10 pb-40">
          
          {/* Layout Grid: Membagi 2 kolom jika di layar Laptop (md:) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            
            {/* Kolom Kiri: Info Utama */}
            <div>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="bg-indigo-50 text-indigo-600 text-[10px] font-black px-4 py-2 rounded-full uppercase tracking-wider">Kost</span>
                <span className="bg-slate-50 text-slate-500 text-[10px] font-black px-4 py-2 rounded-full uppercase tracking-wider">{item.type}</span>
                <span className="bg-emerald-50 text-emerald-600 text-[10px] font-black px-4 py-2 rounded-full flex items-center gap-1.5 uppercase tracking-wider">
                  <CheckCircle2 size={12} /> Terverifikasi
                </span>
              </div>

              <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3 leading-tight">
                {item.name}
              </h1>
              <div className="flex items-center gap-1.5 text-slate-400 mb-8 text-sm md:text-base font-medium">
                <MapPin size={18} className="text-indigo-600 shrink-0" /> 
                {item.location}
              </div>

              {/* Fasilitas Grid */}
              <h3 className="text-xl font-extrabold text-slate-900 mb-6">Fasilitas</h3>
              <div className="grid grid-cols-3 gap-4 mb-10">
                <FasilitasBox icon={<Wifi size={22}/>} label="WiFi" />
                <FasilitasBox icon={<Wind size={22}/>} label="AC" />
                <FasilitasBox icon={<Zap size={22}/>} label="KM Dalam" />
              </div>
            </div>

            {/* Kolom Kanan: Card Harga & Info Tambahan */}
            <div className="flex flex-col justify-start">
              <div className="bg-[#4F46E5] rounded-[35px] p-8 text-white flex justify-between items-center shadow-xl shadow-indigo-100 sticky top-10">
                <div>
                  <p className="text-indigo-100 text-[10px] font-bold uppercase tracking-[2px] mb-2 opacity-80">Harga Sewa</p>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-3xl md:text-4xl font-extrabold tracking-tight">
                      Rp {item.price.toLocaleString('id-ID')}
                    </span>
                    <span className="text-indigo-100 text-sm font-medium opacity-80">/bln</span>
                  </div>
                </div>
                <div className="bg-white/20 backdrop-blur-md rounded-2xl px-5 py-4 text-center border border-white/10">
                  <p className="text-3xl font-black leading-none">{item.rooms || '?'}</p>
                  <p className="text-[9px] font-black uppercase tracking-tighter text-indigo-50">Kamar</p>
                </div>
              </div>
              
              {/* Deskripsi Singkat (Hanya muncul di laptop agar tidak kosong) */}
              <div className="hidden md:block mt-10 p-6 border border-slate-100 rounded-[30px] bg-slate-50/50">
                <p className="text-slate-500 text-sm leading-relaxed">
                  Hunian nyaman dengan lokasi strategis di tengah kota Surakarta. Dekat dengan fasilitas umum dan pusat perbelanjaan.
                </p>
              </div>
            </div>
          </div>

          {/* Sticky Bottom Actions (Disesuaikan lebar max-w-5xl) */}
          <div className="fixed bottom-0 left-0 right-0 z-[60] flex justify-center px-4 mb-6 pointer-events-none">
            <div className="w-full max-w-4xl bg-white/90 backdrop-blur-xl px-6 py-5 flex gap-4 border border-slate-100 rounded-[32px] shadow-[0_20px_50px_rgba(0,0,0,0.15)] pointer-events-auto">
              <button className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 border border-slate-100 hover:bg-slate-100 transition-colors">
                <Bookmark size={26} />
              </button>
              <button className="flex-1 bg-indigo-600 text-white rounded-2xl font-bold text-lg flex items-center justify-center gap-2 shadow-lg shadow-indigo-200 active:scale-95 transition-all">
                <MessageSquare size={24} fill="white" /> Hubungi Pemilik
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const FasilitasBox = ({ icon, label }) => (
  <div className="bg-white border border-slate-100 p-4 md:p-6 rounded-[28px] flex flex-col items-center justify-center gap-3 shadow-sm hover:border-indigo-200 transition-all aspect-square">
    <div className="text-indigo-600 bg-indigo-50/50 p-3 rounded-xl md:rounded-2xl">{icon}</div>
    <span className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">{label}</span>
  </div>
);

export default KostDetail;