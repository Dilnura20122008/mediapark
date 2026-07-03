"use client";
import Link from 'next/link';
import Image from 'next/image';

import React, { useState, useEffect } from 'react';
import { 
  Search, ShoppingCart, Heart, Scale, User, Phone, 
  ChevronRight, ArrowUpRight, Truck, CreditCard, 
  ShieldCheck, Percent, Box, Smartphone, 
  Tv, Wind, Laptop   , Eye , CalendarDays, X,
} from 'lucide-react';

export default function Aksiyalr() {

    

      const [selectedRegion, setSelectedRegion] = useState("Toshkent");
      const [isModalOpen, setIsModalOpen] = useState(false);

      const [placeholder, setPlaceholder] = useState("");
      const [wordIndex, setWordIndex] = useState(0);
      const [charIndex, setCharIndex] = useState(0);
      const [isDeleting, setIsDeleting] = useState(false);




const promoData = [
  {
    id: 1,
    title: "MEDIAPARK'da yozning qaynoq chegirmalari!",
    badge: "Yozgi chegirmalar",
    desc: "Mavsum boshlandi",
    imgSrc: "/images/m3.webp" // O'zingiz rasm qo'yasiz
  },
  {
    id: 2,
    title: "⚽ G'alabali xaridlar mavsumi boshlandi!",
    badge: "-50% gacha chegirma",
    desc: "Mavsumiy xaridlar",
    imgSrc: "/images/m2.webp"
  },
  {
    id: 3,
    title: "Televizorni onlayn xarid qilganda Yandex Plus sovg'a",
    badge: "MediaPark + Kinopoisk",
    desc: "Katta ekranda qo'llab-quvvatlang",
    imgSrc: "/images/m1.webp"
  },
  {
    id: 4,
    title: "Noutbuklar va printerlarga chegirmalar!",
    badge: "-25% gacha",
    desc: "Ish, o'qish va o'yin uchun noutbuklar",
    imgSrc: "/images/m4.webp"
  },
  {
    id: 5,
    title: "Zamonaviy texnika – endi hamyonbop narxlarda!",
    badge: "-40% gacha chegirma",
    desc: "Qulay hayot uchun texnikalar",
    imgSrc: "/images/m5.webp"
  },
  {
    id: 6,
    title: "❄️ Samsung sovitkichlariga -30% gacha chegirma!",
    badge: "-30% chegirma",
    desc: "Samsung sovitkichlariga",
    imgSrc: "/images/mm.webp"
  },
  {
    id: 7,
    title: "Samsung kir yuvish mashinalariga 35% gacha chegirmalar!",
    badge: "-35% chegirma",
    desc: "Solishtiring. Tanlang. Tejang.",
    imgSrc: "/images/mm2.webp"
  },
  {
    id: 8,
    title: "DeLonghi'dan qahva sovg'aga!",
    badge: "Sovg'a sifatida",
    desc: "DeLonghi qahva mashinalarini sotib oling",
    imgSrc: "/images/mm1.webp"
  },
  {
    id: 9,
    title: "Har kuni LG bilan yangidek tozalik",
    badge: "Sovg'a sifatida",
    desc: "DeLonghi qahva mashinalarini sotib oling",
    imgSrc: "/images/mm4.webp"
  }
];
      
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

    // --- CATEGORIES ---
const CATEGORIES = [
  { name: 'Smartfonlar', icon: Smartphone },
  { name: 'Konditsionerlar', icon: Wind },
  { name: 'Sovitgichlar', icon: Box },
  { name: 'Televizorlar', icon: Tv },
  { name: 'Kir yuvish mashinalari', icon: Box },
  { name: 'Noutbuklar', icon: Laptop },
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


    return(
        <>
      <div className="min-h-screen bg-white text-gray-800 font-sans selection:bg-red-500 selection:text-white antialiased">
      
      {/* 1. TOP BAR (O'z joyida qoladi, header yopishishi uchun stickylik olib tashlandi) */}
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
              setSelectedRegion(region); // Viloyatni o'zgartiradi
              setIsModalOpen(false);      // Oynani yopadi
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
     
  {/* Biz haqimizda yozuvi bosilganda app/about/page.js ga o'tadi */}
 <Link
  href="/about"
  className="hover:text-red-600 transition-colors"
>
  Biz haqimizda
</Link>
  <span className="bg-blue-900 text-white px-2 py-0.5 rounded-md flex items-center gap-1 text-[10px] font-bold tracking-wide cursor-pointer hover:bg-blue-950 transition-colors">
    Mediablog <ArrowUpRight size={10} />
  </span>
<Link
  href="/delive"
  className="hover:text-red-600 transition-colors"
>
Yetkazib Berish
</Link>
<Link
  href="/locate"
  className="hover:text-red-600 transition-colors"
>
Do'konlar
</Link>  

<Link
  href="/pay"
  className="hover:text-red-600 transition-colors"
>
Mudatli to'lov
</Link>  
<Link
  href="/contact"
  className="hover:text-red-600 transition-colors"
>
Biz bilan bog'laning
</Link>
  <span className="font-bold text-gray-800 cursor-pointer flex items-center gap-0.5">
    O'zbekcha <span className="text-[9px]">▼</span>
  </span>
</div>


          
        </div>
        
      </div>

      {/* 2. MAIN HEADER (Endi sahifa scroll bo'lganda tepada yopishib yuradi) */}
      <header className="bg-white py-4 px-4 border-b border-gray-100 sticky top-0 z-50 shadow-sm backdrop-blur-md bg-opacity-95">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-6">
          {/* Logo */}
          <Link href="/"  className="text-2xl font-black tracking-tight text-blue-950 flex items-center cursor-pointer select-none">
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
  className="
    w-full
    bg-gray-100
    focus:bg-white
    border
    border-transparent
    focus:border-gray-200
    px-5
    py-2.5
    pr-12
    rounded-xl
    outline-none
    transition-all
    text-sm
    text-gray-800
  "
/>
            <button className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-red-600 hover:bg-red-700 text-white p-2 rounded-lg transition-colors">
              <Search size={16} />
            </button>
          </div>

          {/* Action Buttons */}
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
            



            <div className="max-w-7xl mx-auto px-4 py-8 bg-gray-50">
      {/* Grid Konteyner */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {promoData.map((item) => (
          <div key={item.id} className="flex flex-col group cursor-pointer">
            
            {/* Banner/Rasm qismi */}
            <div className="relative w-full aspect-[2.9/1] rounded-2xl overflow-hidden shadow-sm bg-gray-200 transition-transform duration-300 group-hover:scale-[1.02]">
              {/* Agar rasmlarni hali yuklamagan bo'lsangiz, vaqtincha mock joy turadi */}
              <Image
                src={item.imgSrc}
                alt={item.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                priority={item.id <= 4}
              />
              {/* Rasm ustidagi effekt yoki foni yo'q bo'lsa mock matn (ixtiyoriy) */}
              <div className="absolute inset-0 bg-black/5 flex items-center justify-center text-xs text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity">
                Rasm joyi
              </div>
            </div>

            {/* Pastdagi yozuv (Sarlavha) qismi */}
            <div className="mt-3 px-1">
              <h3 className="text-[15px] font-bold text-slate-800 leading-snug tracking-tight hover:text-blue-600 transition-colors line-clamp-2">
                {item.title}
              </h3>
            </div>

          </div>
        ))}
      </div>
    </div>
        </div>


         <footer className="bg-[#111827] text-white">
  <div className="max-w-7xl mx-auto px-6 py-14">

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">

      {/* 1. Contact */}
      <div>
        <div className="text-xl font-black mb-6">
          MEDIA<span className="text-red-500">PARK</span>
        </div>

        <h3 className="text-sm font-bold mb-4">
          Savollaringiz bo‘lsa, javob berishga tayyormiz!
        </h3>

        <a
          href="tel:+998712033333"
          className="text-xl font-bold hover:text-red-500 transition"
        >
          +998 71 203 33 33
        </a>

        <div className="mt-6">
          <p className="text-gray-400 mb-1">Ish vaqti:</p>
          <p>Har kuni : 09:00 - 21:00</p>
        </div>
      </div>

      {/* 2. Payment Cards */}
      <div>
        <h3 className="text-lg font-bold mb-5">
          To'lov usullari
        </h3>

        <div className="grid grid-cols-2 gap-3">

          <img
            src="/images/uzcard.png"
            alt="Uzcard"
            className="h-10 object-contain  w-150  block bg-[#1F2937] rounded pt-3 h-12 pb-2"
          />

          <img
            src="/images/humo.png"
            alt="Humo"
            className="h-10 object-contain  w-150  block bg-[#1F2937] rounded pt-4 h-12 pb-4"
          />

          <img
            src="/images/clickk.png"
            alt="Click"
            className=" w-150  block bg-[#1F2937] rounded pt-2 h-12 pb-3"
          />

          <img
            src="/images/payme.png"
            alt="Payme"
            className="h-10 object-contain  w-150  block bg-[#1F2937] rounded pt-3 h-12 pb-3"
          />

          <img
            src="/images/visa.png"
            alt="Visa"
            className="h-10 object-contain  w-150  block bg-[#1F2937] rounded pt-4 h-12 pb-4"
          />

          <img
            src="/images/mastercard.png"
            alt="Mastercard"
            className="h-10 object-contain  w-150  block bg-[#1F2937] rounded pt-2 h-12 pb-1 "
          />

        </div>
      </div>

      {/* 3. Information */}
      <div>
        <h3 className="text-lg font-bold mb-5">
          Maʼlumot
        </h3>

        <ul className="space-y-3 text-gray-300">
          <li className="hover:text-white cursor-pointer">Biz haqimizda</li>
          <li className="hover:text-white cursor-pointer">Kafolat</li>
          <li className="hover:text-white cursor-pointer">Aksiya</li>
          <li className="hover:text-white cursor-pointer">Bizning doʻkonlarimiz</li>
        </ul>
      </div>

      {/* 4. Services */}
      <div>
        <h3 className="text-lg font-bold mb-5">
          Xizmatlar
        </h3>

        <ul className="space-y-3 text-gray-300">
          <li className="hover:text-white cursor-pointer">To'lov usullari</li>
          <li className="hover:text-white cursor-pointer">Ommaviy to'lovlarda</li>
          <li className="hover:text-white cursor-pointer">Hamkorlik</li>
          <li className="hover:text-white cursor-pointer">Qaytarish tartibi</li>
        </ul>
      </div>

      {/* 5. Clients */}
      <div>
        <h3 className="text-lg font-bold mb-5">
          Mijozlar uchun
        </h3>

        <ul className="space-y-3 text-gray-300">
          <li className="hover:text-white cursor-pointer">Yetkazib berish</li>
          <li className="hover:text-white cursor-pointer">Biz bilan bogʻlaning</li>
          <li className="hover:text-white cursor-pointer">Servis center</li>
          <li className="hover:text-white cursor-pointer">Izoh qoldirish</li>
          <li className="hover:text-white cursor-pointer">Vakansiyalar</li>
        </ul>
      </div>

    </div>

    {/* Bottom */}
    <div className="border-t border-white/10 mt-12 pt-6 text-center">
      <p className="text-gray-400 text-sm">
        © 2026 MediaPark. Barcha huquqlar himoyalangan.
      </p>
    </div>

  </div>
</footer>
        </>
    )
}