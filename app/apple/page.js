'use client';
import React, { useState, useEffect } from 'react';
import { FaApple } from "react-icons/fa";

import Link from 'next/link';
import { Phone, X, ArrowUpRight, Search, Scale, Heart, ShoppingCart, User, Eye, CalendarDays } from 'lucide-react';

export default function Apple() {
    
 const articles = [
    {
      title: "Yangilangan Apple Intelligence va Siri AI taqdim qilindi",
      description:
        "Takomillashtirilgan funksiyalar iPhone, iPad, Mac, Apple Watch va Apple Vision uchun.",
      image: "/images/a7.png",
      views: 11,
      date: "10-06-2026",
    },
    {
      title: "Apple Design Awards 2026 g‘oliblarini e’lon qildi",
      description:
        "Bu yil g‘oliblar olti yo‘nalishda tanlandi. Har bir nominatsiyada bitta ilova va o‘yin.",
      image: "/images/a8.png",
      views: 30,
      date: "09-06-2026",
    },
    {
      title: "Apple iOS 27’ni taqdim etdi: qanday yangiliklar bor",
      description:
        "Mobil operatsion tizimning yangi versiyasida unumdorlik va dizayn yaxshilandi.",
      image: "/images/a9.png",
      views: 60,
      date: "09-06-2026",
    },
    {
      title: "Apple iOS 27 taqdimoti – WWDC 2026",
      description:
        "Konferensiyada iOS 27, Siri va sun’iy intellekt funksiyalari namoyish etildi.",
      image: "/images/a10.png",
      views: 96,
      date: "19-05-2026",
    },
        {
      title: "Apple iOS 27’ni taqdim etdi: qanday yangiliklar bor",
      description:
        "Mobil operatsion tizimning yangi versiyasida unumdorlik va dizayn yaxshilandi.",
      image: "/images/a11.png",
      views: 60,
      date: "09-06-2026",
    },
  ];


  // 1. Kerakli holatlar (state) va o'zgaruvchilar
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRegion, setSelectedRegion] = useState("Toshkent sh.");
  const placeholder = "Maxsulotlarni qidirish";

const REGIONS = [
  "Toshkent shahri", "Toshkent viloyati", "Andijon", "Buxoro", 
  "Farg'ona", "Jizzax", "Xorazm", "Namangan", 
  "Navoiy", "Qashqadaryo", "Samarqand", "Sirdaryo", 
  "Surxondaryo", "Qoraqalpog'iston Resp."
];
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

 const categoriess = [
    {
      title: "iPhone",
      image: "/images/a1.png",
    },
    {
      title: "Mac",
      image: "/images/a2.png",
    },
    {
      title: "iPad",
      image: "/images/a3.png",
    },
    {
      title: "Apple Watch",
      image: "/images/a4.png",
    },
    {
      title: "Apple AirPods",
      image: "/images/a5.png",
    },
    {
      title: "Apple Aksessuarlar",
      image: "/images/a6.png",
    },
  ];
    return(
           <> {/* 1-XATO TO'G'RILANDI: Hamma elementlar bitta ota fragmentga o'raldi */}
      
      {/* 1. TOP HEADER BAR */}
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
                  <div className="grid grid-cols-2 gap-2 max-h-[300px] overflow-y-auto pr-1">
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
            <Link href="/about" className="hover:text-red-600 transition-colors">
              Biz haqimizda
            </Link>
            <span className="bg-blue-900 text-white px-2 py-0.5 rounded-md flex items-center gap-1 text-[10px] font-bold tracking-wide cursor-pointer hover:bg-blue-950 transition-colors">
              Mediablog <ArrowUpRight size={10} />
            </span>
            <Link href="/delive" className="hover:text-red-600 transition-colors">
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
      </header>

      {/* 3. SUBNAVIGATION TAGS */}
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



<section className='bg-white'>
<div className="flex items-center gap-3 ml-145 mt-15">
  <FaApple className="text-4xl text-black" />
  <h1 className="text-xl  text-black">
  Vakolatli hamkor
  </h1>
</div>

 <section className="max-w-7xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categoriess.map((item, index) => (
          <div
            key={index}
            className="group bg-gray-100 hover:bg-gray-50 rounded-xl p-6 flex flex-col items-center h-[340px] transition-all duration-300 hover:shadow-xl"
          >
            <h2 className="text-4xl font-medium text-black mb-6">
              {item.title}
            </h2>

            <button className="  border border-black
      rounded-full
      px-6 py-2
      text-lg
      text-black
      transition-all
      duration-300
      group-hover:scale-105
      group-hover:bg-white  ">
              Barchasini ko'rish
            </button>

            <div className="flex-1 flex items-center justify-center">
              <img
                src={item.image}
                alt={item.title}
                className=" 
        w-[220px]
        h-[180px]
        object-contain
        transition-all
        duration-300
        group-hover:scale-110
      "
              />
            </div>
          </div>
        ))}
      </div>
    </section>





     <section className="max-w-7xl mx-auto px-4 py-14">
      <h2 className="text-3xl font-bold text-center text-black mb-12">
        Maqolalar
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5  gap-15">
        {articles.map((article, index) => (
          <div
            key={index}
            className="group cursor-pointer"
          >
            <div className="overflow-hidden rounded-3xl bg-gray-100">
              <img
                src={article.image}
                alt={article.title}
                className="
                  w-full
                  h-[160px]
                  object-cover
                  transition-all
                  duration-500
                  group-hover:scale-105
                "
              />
            </div>

            <h3
              className="
                mt-4
                text-[18px]
                font-bold
                leading-7
                text-slate-900
                line-clamp-2
                group-hover:text-blue-600
                transition-colors
              "
            >
              {article.title}
            </h3>

            <p
              className="
                mt-3
                text-gray-600
                text-[15px]
                leading-7
                line-clamp-3
              "
            >
              {article.description}
            </p>

            <div className="flex items-center gap-5 mt-4 text-gray-500">
              <div className="flex items-center gap-2">
                <Eye size={18} />
                <span>{article.views}</span>
              </div>

              <div className="flex items-center gap-2">
                <CalendarDays size={18} />
                <span>{article.date}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>

</section>





      <footer className="bg-[#111827]  text-white  ">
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
                <img src="/images/uzcard.png" alt="Uzcard" className="h-10 object-contain w-150 block bg-[#1F2937] rounded pt-3 h-12 pb-2" />
                <img src="/images/humo.png" alt="Humo" className="h-10 object-contain w-150 block bg-[#1F2937] rounded pt-4 h-12 pb-4" />
                <img src="/images/clickk.png" alt="Click" className="w-150 block bg-[#1F2937] rounded pt-2 h-12 pb-3" />
                <img src="/images/payme.png" alt="Payme" className="h-10 object-contain w-150 block bg-[#1F2937] rounded pt-3 h-12 pb-3" />
                <img src="/images/visa.png" alt="Visa" className="h-10 object-contain w-150 block bg-[#1F2937] rounded pt-4 h-12 pb-4" />
                <img src="/images/mastercard.png" alt="Mastercard" className="h-10 object-contain w-150 block bg-[#1F2937] rounded pt-2 h-12 pb-1" />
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