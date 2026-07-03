'use strict';
'use client'; // Next.js App Router-da useState ishlatish uchun shart

import React, { useState } from 'react';
import Link from 'next/link';
// Ikonkalar lucide-react kutubxonasidan (agar sizda boshqa bo'lsa, importni moslang)
import { Phone, X, Search, Scale, Heart, ShoppingCart, User, ArrowUpRight } from 'lucide-react';

// Viloyatlar ro'yxati
const REGIONS = [
  "Toshkent sh.", "Toshkent vil.", "Andijon", "Farg'ona", 
  "Namangan", "Buxoro", "Samarqand", "Xorazm", 
  "Navoiy", "Qashqadaryo", "Surxondaryo", "Jizzax", 
  "Sirdaryo", "Qoraqalpog'iston R."
];

export default function Locate() {
  // 1. Kerakli holatlar (state) va o'zgaruvchilar
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRegion, setSelectedRegion] = useState("Toshkent sh.");
  const placeholder = "Maxsulotlarni qidirish";

    const categories = [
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

  const stores = [
  {
    name: "MEDIAPARK Keles",
    address: "111100, Toshkent viloyati, Keles, Keles Yo'li ko'chasi, 104",
    hours: "09:00 - 21:00",
    phone: "+998 71 203 33 33"
  },
  {
    name: "MEDIAPARK Маргилан",
    address: "Marg'ilon, ko'ch. Burhoniddin Marg'inoniy, 89-uy \"Ansor\" savdo markazi",
    hours: "08:00 - 22:00",
    phone: "+998 71 203 33 33"
  },
  {
    name: "MEDIAPARK Qoraqamish",
    address: "Toshkent sh., Olmazor tumani, Musaffo ko'chasi",
    hours: "10:00 - 22:00",
    phone: "+998 71 203 33 33"
  },
  {
    name: "MEDIAPARK Alfraganus",
    address: "Toshkent sh., Mirobod tumani, MFY Tong Yulduzi, Qushko'prik ko'chasi, 18.30-uy.",
    hours: "10:00 - 20:00",
    phone: "+998 71 203 33 33"
  }
];

  return (
    // BARCHA ELEMENTLARNI BITTA OTA TEG (FRAGMENT <> </>) ICHIGA O'RAYMIZ
    <>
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
                <div className="bg-white rounded-[32px] w-[500px] p-6 relative shadow-2xl">
                  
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
           <Link
  href="/pay"
  className="hover:text-red-600 transition-colors"
>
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
         <Link href="/"  className="text-2xl font-black tracking-tight text-blue-950 flex items-center cursor-pointer select-none">
            MEDIA<span className="text-red-600">PARK</span>
          </Link>

          {/* Catalog Button */}
          <button className="bg-red-600 hover:bg-red-700 text-white font-bold px-5 py-2.5 rounded-xl flex items-center gap-2.5 transition-all shadow-sm active:scale-95">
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

        <div className="bg-white border-b border-gray-100 py-2.5 px-4 overflow-x-auto whitespace-nowrap scrollbar-none">
  <div className="max-w-7xl mx-auto flex space-x-3 text-xs font-medium text-gray-500">

    <Link
      href="/aksiyalar"
      className="bg-green-500 text-white px-3 py-1 rounded-full cursor-pointer font-bold"
    >
      Aksiyalar
    </Link>

    {categories.map((item, idx) => (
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


      <div className=" font-sans bg-white  pl-20 pb-20 pt-15">
      {/* Sarlavha */}
      <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-6">
        Bizning do'konlarimiz
      </h1>

      {/* Asosiy konteyner Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Chap taraf: Qidiruv va Do'konlar ro'yxati */}
        <div className="lg:col-span-1 bg-white border border-slate-100 rounded-2xl p-5 shadow-sm flex flex-col gap-4 max-h-[80vh] overflow-y-auto">
          
          {/* Qidiruv inputi */}
          <div className="relative">
            <span className="absolute inset-y-0 left-3 flex items-center text-slate-400">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.603 10.602z" />
              </svg>
            </span>
            <input 
              type="text" 
              placeholder="Do'konni qidirish" 
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
            />
          </div>

          {/* Filter tugmalari */}
          <div className="flex gap-2">
            <button className="flex items-center gap-1.5 px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-medium text-slate-700 hover:bg-slate-50 transition">
              <input type="checkbox" id="open" className="rounded text-blue-600 focus:ring-blue-500" />
              <label htmlFor="open" className="cursor-pointer">Hozir ochiq</label>
            </button>
            <button className="flex items-center gap-1.5 px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-medium text-slate-700 hover:bg-slate-50 transition">
              <input type="checkbox" id="near" className="rounded text-blue-600 focus:ring-blue-500" />
              <label htmlFor="near" className="cursor-pointer">Yaqin joyda</label>
            </button>
          </div>

          {/* Do'konlar kartochkalari */}
          <div className="flex flex-col gap-3">
            {stores.map((store, index) => (
              <div 
                key={index} 
                className="p-4 border border-slate-200 rounded-xl hover:border-blue-500 hover:shadow-md transition-all cursor-pointer group"
              >
                <div className="flex items-start gap-3">
                  <span className="text-slate-400 group-hover:text-blue-500 transition-colors mt-0.5">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                    </svg>
                  </span>
                  <div className="flex flex-col gap-1">
                    <h3 className="font-bold text-sm text-slate-900 group-hover:text-blue-600 transition-colors">
                      {store.name}
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      {store.address}
                    </p>
                    
                    {/* Ish vaqti va Telefon */}
                    <div className="flex flex-col gap-1 mt-2 text-[11px] text-slate-600">
                      <div className="flex items-center gap-1.5">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3.5 h-3.5 text-slate-400">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>{store.hours}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3.5 h-3.5 text-slate-400">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-2.824-1.47-5.112-3.758-6.58-6.58l1.293-.97c.362-.272.526-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v1.75z" />
                        </svg>
                        <span className="font-medium text-slate-700">{store.phone}</span>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* O'ng taraf: Xarita o'rniga rasm qo'shish uchun joy */}
        <div className="lg:col-span-2 w-200 h-200 lg:h-auto min-h-[400px] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 relative flex items-center justify-center">
          
          
            <img src="/images/map.png" alt="Map" className=" h-full  w-200" />
        
          
         

        </div>

      </div>
    </div>




    <footer className="bg-[#111827] text-white ">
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
  );
}