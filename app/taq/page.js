"use client";
import { useState } from "react";
import Link from "next/link";
// Kerakli ikonkalarni ham import qilishni unutmang (masalan, lucide-react dan)
import { Phone, X, ArrowUpRight, Search, Scale, Heart, ShoppingCart, User } from "lucide-react";

export default function Taq() { 
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRegion, setSelectedRegion] = useState("Toshkent");
  const placeholder = "Mahsulotlarni qidirish";
 

      const categoriess = [
  { name: "Dyson", path: "/dyson" },
  { name: "Apple", path: "/apple" },
  { name: "Samsung", path: "/samsung" },
  { name: "Smartfonlar", path: "/smartfonlar" },
  { name: "Konditsionerlar", path: "/konditsionerlar" },
  { name: "Ventilyatorlar", path: "/ventilyatorlar" },
  { name: "Sharbat siqqichlar", path: "/sharbat-siqqichlar" },
  { name: "Sovitgichlar", path: "/sovitgichlar" },
  { name: "Muzlatgichlar", path: "/muzlatgichlar" },
  { name: "Oshxona uchun kichik texnika", path: "/oshxona-texnika" },
];

  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans selection:bg-red-500 selection:text-white antialiased">
      
      {/* 1. TOP BAR */}
      <div className="bg-gray-50 border-b border-gray-100 text-xs text-gray-500 py-2 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <span className="flex items-center gap-1.5 font-medium text-gray-700 hover:text-red-600 transition-colors cursor-pointer">
              <Phone size={13} className="text-red-500" /> +998 71 203 33 33
            </span>
            <span 
              onClick={() => setIsModalOpen(true)}
              className="cursor-pointer text-gray-700 hover:text-red-600 font-medium flex items-center gap-1 transition-colors"
            >
              <span className="w-1.5 h-1.5 bg-red-500 rounded-full"></span> {selectedRegion}
            </span>

            {isModalOpen && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[100] backdrop-blur-sm">
                <div className="bg-white rounded-[32px] w-[500px] p-6 relative shadow-2xl animate-in fade-in zoom-in-95 duration-200">
                  
                  {/* Sarlavha va X tugmasi */}
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold text-gray-900">Yashash hududingizni tanlang</h3>
                    <button 
                      onClick={() => setIsModalOpen(false)}
                      className="text-gray-400 hover:text-gray-700 hover:bg-gray-100 p-2 rounded-full transition-all"
                    >
                      <X size={20} />
                    </button>
                  </div>

                  {/* 14 ta hudud tugmalari */}
                  <div className="grid grid-cols-2 gap-2">
                    {REGIONS.map((region) => (
                      <button
                        key={region}
                        onClick={() => {
                          setSelectedRegion(region);
                          setIsModalOpen(false);
                        }}
                        className={`text-left px-4 py-3 rounded-2xl text-sm font-medium transition-all ${
                          selectedRegion === region
                            ? "bg-red-50 text-red-600 border border-red-200"
                            : "bg-gray-50 text-gray-700 hover:bg-gray-100 border border-transparent"
                        }`}
                      >
                        {region}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center space-x-5 text-gray-600">
            <Link href="/about" className="hover:text-red-600 transition-colors">
              Biz haqimizda
            </Link>
            <span className="bg-blue-900 text-white px-2 py-0.5 rounded-md flex items-center gap-1 text-[10px] font-bold tracking-wide cursor-pointer hover:bg-blue-950 transition-colors">
              Mediablog <ArrowUpRight size={10} />
            </span>
            <Link href="/delive" className="hover:text-red-600 transition-colors">
              Yetkazib Berish
            </Link>
            <Link href="/locate" className="hover:text-red-600 transition-colors">
              Do'konlar
            </Link>   
            <Link href="/pay" className="hover:text-red-600 transition-colors">
              Mudatli to'lov
            </Link>   
            <Link href="/contact" className="hover:text-red-600 transition-colors">
              Biz bilan bog'laning
            </Link>
            <span className="font-bold text-gray-800 cursor-pointer flex items-center gap-0.5">
              O'zbekcha <span className="text-[9px]">▼</span>
            </span>
          </div>
        </div>
      </div>

      {/* 2. MAIN HEADER */}
      <header className="bg-white py-4 px-4 border-b border-gray-100 sticky top-0 z-50 shadow-sm backdrop-blur-md bg-opacity-95">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-6">
          {/* Logo */}
          <Link href="/" className="text-2xl font-black tracking-tight text-blue-950 flex items-center cursor-pointer select-none">
            MEDIA<span className="text-red-600">PARK</span>
          </Link>

          {/* Catalog Button */}
          <button className="bg-red-600 hover:bg-red-700 text-white font-bold px-5 py-2.5 rounded-xl flex items-center gap-2.5 transition-all shadow-sm active:scale-98">
            <div className="space-y-1 block w-4">
              <span className="block h-0.5 w-full bg-white rounded"></span>
              <span className="block h-0.5 w-full bg-white rounded"></span>
              <span className="block h-0.5 w-full bg-white rounded"></span>
            </div>
            <span className="text-sm">Katalog</span>
          </button>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl relative">
            <input
              type="text"
              placeholder={placeholder + "|"}
              className="w-full bg-gray-100 focus:bg-white border border-transparent focus:border-gray-200 px-5 py-2.5 pr-12 rounded-xl outline-none transition-all text-sm text-gray-800"
            />
            <button className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-red-600 hover:bg-red-700 text-white p-2 rounded-lg transition-colors">
              <Search size={16} />
            </button>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-5 text-gray-700">
            <div className="flex flex-col items-center cursor-pointer hover:text-red-600 transition-colors group">
              <Scale size={18} className="group-hover:scale-105 transition-transform text-gray-500" />
              <Link href='/taq' className="text-[11px] mt-1">Taqqoslash</Link>
            </div>
            <div className="flex flex-col items-center cursor-pointer hover:text-red-600 transition-colors group relative">
              <Heart size={18} className="group-hover:scale-105 transition-transform text-gray-500" />
              <span className="text-[11px] mt-1">Saralanganlar</span>
            </div>
            <div className="flex flex-col items-center cursor-pointer hover:text-red-600 transition-colors group relative">
              <ShoppingCart size={18} className="group-hover:scale-105 transition-transform text-gray-500" />
              <span className="text-[11px] mt-1">Savat</span>
            </div>
            <div className="flex flex-col items-center cursor-pointer hover:text-red-600 transition-colors group">
              <User size={18} className="group-hover:scale-105 transition-transform text-gray-500" />
              <span className="text-[11px] mt-1">Kirish</span>
            </div>
          </div>

          
        </div>
             {/* Subnavigation Tags */}
  <div className="bg-white border-b border-gray-100 py-2.5 px-4 overflow-x-auto whitespace-nowrap scrollbar-none">
  <div className="max-w-7xl mx-auto flex space-x-3 text-xs font-medium text-gray-500">

    <Link
      href="/aksiyalar"
      className="bg-green-500 text-white px-3 py-1 rounded-full cursor-pointer font-bold"
    >
      Aksiyalar
    </Link>

    {categoriess.map((item, idx) => (
      <Link
        key={idx}
        href={item.path}
        className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1 rounded-full cursor-pointer transition-colors"
      >
        {item.name}
      </Link>
    ))}
  </div>
</div>
      </header>


      <div className="flex flex-col items-center justify-center min-h-[400px] bg-white px-4 text-center select-none">
      {/* Tarozu Ikonkasi Konteyneri */}
      <div className="w-16 h-16 bg-[#FFF5F5] rounded-2xl flex items-center justify-center mb-6">
        {/* SVG Tarozu Ikonkasi */}
        <svg 
          className="w-8 h-8 text-[#E13013]" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2" 
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v18M6 14l3-3 3 3M12 14l3-3 3 3" />
        </svg>
      </div>

      {/* Sarlavha */}
      <h2 className="text-[22px] font-bold text-[#1A1A1A] mb-3 tracking-tight">
        Mahsulotlarni taqqoslaymizmi?
      </h2>

      {/* Matn */}
      <p className="text-[15px] leading-relaxed text-[#7F8C8D] max-w-[420px] mb-8 font-normal">
        Xususiyatlarni taqqoslash uchun mahsulotlarni belgilang va o'zingiz uchun eng mos mahsulotni tanlang.
      </p>

      {/* Tugma (Link bilan) */}
      <Link 
        href="/" 
        className="inline-block bg-[#E13013] hover:bg-[#C8280F] text-white font-semibold text-[15px] px-12 py-3.5 rounded-xl transition-colors duration-200 shadow-sm"
      >
        Kataloqqa o'tish
      </Link>
    </div>

    </div>
  ); // return qavsi shu yerda yopildi
} // funksiya qavsi shu yerda yopildi