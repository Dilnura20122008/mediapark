"use client";
import Link from 'next/link';
import Image from 'next/image';
import React, { useState, useEffect } from 'react';
import { 
  Search, ShoppingCart, Heart, Scale, User, Phone, 
  ChevronRight, ArrowUpRight, Truck, CreditCard, 
  ShieldCheck, Percent, Box, Smartphone, 
  Tv, Wind, Laptop, Eye, CalendarDays, X,
} from 'lucide-react';

export default function SmartfonlarSahifa() {
  // Slayder holati uchun state
  const [currentSlide, setCurrentSlide] = useState(0);
  
  // Hududlar holati
  const [selectedRegion, setSelectedRegion] = useState("Toshkent");
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Qidiruv paneli animatsiyasi uchun statelar
  const [placeholder, setPlaceholder] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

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
  
  const REGIONS = [
    "Toshkent", "Toshkent viloyati", "Andijon", "Buxoro", 
    "Farg'ona", "Jizzax", "Xorazm", "Namangan", 
    "Navoiy", "Qashqadaryo", "Qoraqalpog'iston Res.", 
    "Samarqand", "Sirdaryo", "Surxondaryo"
  ];
  
  const searchWords = [
    "Smartfonlar",
    "Konditsionerlar",
    "Sovitgichlar",
    "Televizorlar",
    "Kir yuvish mashinalari",
    "Noutbuklar",
  ];

  // --- QIDIRUV ANIMATSIYASI (USEEFFECT) ---
  useEffect(() => {
    const currentWord = searchWords[wordIndex];
    
    const type = () => {
      if (!isDeleting) {
        setPlaceholder(currentWord.substring(0, charIndex + 1));
        setCharIndex((prev) => prev + 1);

        if (charIndex + 1 === currentWord.length) {
          setTimeout(() => setIsDeleting(true), 1500);
        }
      } else {
        setPlaceholder(currentWord.substring(0, charIndex - 1));
        setCharIndex((prev) => prev - 1);

        if (charIndex - 1 === 0) {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % searchWords.length);
        }
      }
    };

    const timer = setTimeout(type, isDeleting ? 50 : 120);
    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, wordIndex]);

  // Slaydlarga so'ralgan rasmlar yo'li muvaffaqiyatli biriktirildi
  const slides = [
    {
      id: 1,
   
      image: "/images/l1.webp" // 1-slayd rasmi
    },
    {
      id: 2,
     
      image: "/images/l2.webp" // 2-slayd rasmi
    },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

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

            {/* VILOYATLARNI TANLASH MODAL OYNASI */}
            {isModalOpen && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[100] backdrop-blur-sm">
                <div className="bg-white rounded-[32px] w-[500px] p-6 relative shadow-2xl animate-in fade-in zoom-in-95 duration-200">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold text-gray-900">Yashash hududingizni tanlang</h3>
                    <button 
                      onClick={() => setIsModalOpen(false)}
                      className="text-gray-400 hover:text-gray-700 hover:bg-gray-100 p-2 rounded-full transition-all"
                    >
                      <X size={20} />
                    </button>
                  </div>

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
            <Link href="/about" className="hover:text-red-600 transition-colors">Biz haqimizda</Link>
            <span className="bg-blue-900 text-white px-2 py-0.5 rounded-md flex items-center gap-1 text-[10px] font-bold tracking-wide cursor-pointer hover:bg-blue-950 transition-colors">
              Mediablog <ArrowUpRight size={10} />
            </span>
            <Link href="/delive" className="hover:text-red-600 transition-colors">Yetkazib Berish</Link>
            <Link href="/locate" className="hover:text-red-600 transition-colors">Do'konlar</Link>  
            <Link href="/pay" className="hover:text-red-600 transition-colors">Mudatli to'lov</Link>  
            <Link href="/contact" className="hover:text-red-600 transition-colors">Biz bilan bog'laning</Link>
            <span className="font-bold text-gray-800 cursor-pointer flex items-center gap-0.5">
              O'zbekcha <span className="text-[9px]">▼</span>
            </span>
          </div>
        </div>
      </div>

      {/* 2. MAIN HEADER */}
      <header className="bg-white py-4 px-4 border-b border-gray-100 sticky top-0 z-50 shadow-sm backdrop-blur-md bg-opacity-95">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-6">
          <Link href="/" className="text-2xl font-black tracking-tight text-blue-950 flex items-center cursor-pointer select-none">
            MEDIA<span className="text-red-600">PARK</span>
          </Link>

          <button className="bg-red-600 hover:bg-red-700 text-white font-bold px-5 py-2.5 rounded-xl flex items-center gap-2.5 transition-all shadow-sm active:scale-98">
            <div className="space-y-1 block w-4">
              <span className="block h-0.5 w-full bg-white rounded"></span>
              <span className="block h-0.5 w-full bg-white rounded"></span>
              <span className="block h-0.5 w-full bg-white rounded"></span>
            </div>
            <span className="text-sm">Katalog</span>
          </button>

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

          <div className="flex items-center space-x-5 text-gray-700">
            <div className="flex flex-col items-center cursor-pointer hover:text-red-600 transition-colors group">
              <Scale size={18} className="group-hover:scale-105 transition-transform text-gray-500" />
              <span className="text-[11px] mt-1">Taqqoslash</span>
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
      </header>

      {/* Subnavigation Tags */}
      <div className="bg-white border-b border-gray-100 py-2.5 px-4 overflow-x-auto whitespace-nowrap scrollbar-none">
        <div className="max-w-7xl mx-auto flex space-x-3 text-xs font-medium text-gray-500">
          <Link href="/aksiyalar" className="bg-green-500 text-white px-3 py-1 rounded-full cursor-pointer font-bold">
            Aksiyalar
          </Link>
          {categoriess.map((item, idx) => (
            <Link key={idx} href={item.path} className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1 rounded-full cursor-pointer transition-colors">
              {item.name}
            </Link>
          ))}
        </div>
      </div>
      
      {/* Asosiy Kontent qismi */}
      <div className="w-full max-w-7xl mx-auto p-4 font-sans text-[#2b2b2b]">
        
        {/* Sarlavha qismi */}
        <div className="flex items-baseline gap-2 mb-4">
          <h1 className="text-2xl font-bold">Smartfonlar - Toshkentda</h1>
          <span className="text-gray-400 text-sm">384 Mahsulotlar</span>
        </div>

        {/* Teglar / Filtrlar */}
        <div className="flex flex-wrap gap-2 mb-6 text-sm overflow-x-auto pb-2 scrollbar-none">
          <span className="bg-gray-100 px-3 py-1.5 rounded-xl text-gray-700 whitespace-nowrap cursor-pointer">Smartfonlar <span className="text-gray-400">384</span></span>
          <span className="bg-gray-100 px-3 py-1.5 rounded-xl text-gray-700 whitespace-nowrap cursor-pointer">Muddatli to'lovga smartfonlar <span className="text-gray-400">381</span></span>
          <span className="bg-gray-100 px-3 py-1.5 rounded-xl text-gray-700 whitespace-nowrap cursor-pointer">2 SIM-karta <span className="text-gray-400">255</span></span>
          <span className="bg-gray-100 px-3 py-1.5 rounded-xl text-gray-700 whitespace-nowrap cursor-pointer">Samsung smartfonlari <span className="text-gray-400">58</span></span>
          <span className="bg-gray-100 px-3 py-1.5 rounded-xl text-gray-700 whitespace-nowrap cursor-pointer">Oppo smartfonlari <span className="text-gray-400">46</span></span>
          <span className="bg-gray-100 px-3 py-1.5 rounded-xl text-gray-700 whitespace-nowrap cursor-pointer">Honor smartfonlari <span className="text-gray-400">45</span></span>
          <span className="bg-gray-100 px-3 py-1.5 rounded-xl text-gray-700 whitespace-nowrap cursor-pointer">Xiaomi smartfonlari <span className="text-gray-400">44</span></span>
          <span className="text-red-500 font-medium px-3 py-1.5 cursor-pointer hover:underline">Ko'proq</span>
        </div>

        {/* Asosiy blok: Chap tomon Filtr + O'ng tomon Slayder */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-start">
          
          {/* Chap tomon: Ishlab chiqaruvchi filtri */}
          <div className="border border-gray-100 rounded-2xl p-4 bg-white shadow-sm">
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-semibold text-gray-800">Ishlab chiqaruvchi:</h3>
              <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
            </div>
            
            <div className="relative mb-4">
              <input 
                type="text" 
                placeholder="Qidirish" 
                className="w-full bg-gray-50 border-none rounded-xl py-2 pl-3 pr-10 text-sm focus:outline-none focus:ring-1 focus:ring-gray-300"
              />
              <svg className="w-4 h-4 text-gray-400 absolute right-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            </div>

            <div className="space-y-3 text-sm text-gray-700">
              <label className="flex items-center justify-between cursor-pointer">
                <div className="flex items-center gap-2">
                  <input type="checkbox" className="rounded border-gray-300 text-orange-500 focus:ring-orange-500 w-4 h-4" />
                  <span className="font-medium uppercase">Samsung</span>
                </div>
                <span className="text-gray-400">58</span>
              </label>
              <label className="flex items-center justify-between cursor-pointer">
                <div className="flex items-center gap-2">
                  <input type="checkbox" className="rounded border-gray-300 text-orange-500 focus:ring-orange-500 w-4 h-4" />
                  <span className="font-medium uppercase">Xiaomi</span>
                </div>
                <span className="text-gray-400">55</span>
              </label>
              <label className="flex items-center justify-between cursor-pointer">
                <div className="flex items-center gap-2">
                  <input type="checkbox" className="rounded border-gray-300 text-orange-500 focus:ring-orange-500 w-4 h-4" />
                  <span className="font-medium uppercase">Oppo</span>
                </div>
                <span className="text-gray-400">46</span>
              </label>
              <label className="flex items-center justify-between cursor-pointer">
                <div className="flex items-center gap-2">
                  <input type="checkbox" className="rounded border-gray-300 text-orange-500 focus:ring-orange-500 w-4 h-4" />
                  <span className="font-medium uppercase">Honor</span>
                </div>
                <span className="text-gray-400">45</span>
              </label>
            </div>
          </div>

          {/* O'ngga/Chapga ishlaydigan Slayder */}
          <div className="md:col-span-3 relative group">
            <button 
              onClick={prevSlide}
              className="absolute left-3 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md border border-gray-100 rounded-full w-8 h-8 flex items-center justify-center opacity-80 hover:opacity-100 transition-all"
            >
              <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
            </button>

            <div className={`w-full ${slides[currentSlide].bgColor} rounded-3xl p-6 md:p-8 flex flex-col md:flex-row justify-between items-center relative overflow-hidden min-h-[260px] transition-all duration-500`}>
              
              {/* Slayder matnlari bo'limi */}
              <div className="flex flex-col justify-center z-10 max-w-md">
                <h2 className="text-2xl md:text-3xl font-extrabold tracking-wide mb-1">
                  {slides[currentSlide].title}
                </h2>
                <p className="text-xl md:text-2xl font-bold mb-4 text-gray-800">
                  {slides[currentSlide].subtitle}
                </p>
                <div className="space-y-1 text-[10px] md:text-xs text-gray-500 font-medium">
                  {slides[currentSlide].features?.map((feature, idx) => (
                    <p key={idx}>{feature}</p>
                  ))}
                </div>
              </div>

      <div className="  md:w-3/3 h-60 ">
                {slides[currentSlide].image && (
                  <div className="relative w-full h-full object-contain transform hover:scale-105 transition-transform duration-500">
                    <Image 
                      src={slides[currentSlide].image} 
                      alt={slides[currentSlide].title || "MediaPark Banner"} 
                      fill
                      className="w-900  "
                      priority
                    />
                  </div>
                )}
                
                {/* Brend mualliflik huquqi */}
                
              </div>
              
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]"></div>
            </div>

            <button 
              onClick={nextSlide}
              className="absolute right-3 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md border border-gray-100 rounded-full w-8 h-8 flex items-center justify-center opacity-80 hover:opacity-100 transition-all"
            >
              <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}