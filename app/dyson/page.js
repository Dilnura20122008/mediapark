"use client"; // 
import { Eye, Calendar } from 'lucide-react';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Phone, 
  X, 
  ArrowUpRight, 
  Search, 
  Scale, 
  Heart, 
  ShoppingCart, 
  User 
} from 'lucide-react'; // Ikonkalarni to'g'ri import qilish

// Viloyatlar ro'yxati
const REGIONS = [
  "Toshkent shahri", "Toshkent viloyati", "Andijon", "Buxoro", 
  "Farg'ona", "Jizzax", "Xorazm", "Namangan", 
  "Navoiy", "Qashqadaryo", "Samarkand", "Sirdaryo", 
  "Surxondaryo", "Qoraqalpog'iston"
];

export default function Dyson() {
  // State'lar va o'zgaruvchilarni e'lon qilamiz
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRegion, setSelectedRegion] = useState("Toshkent");
  const [placeholder, setPlaceholder] = useState("Mahsulotlarni qidirish...");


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

  const articles = [
    {
      id: 1,
      image: "/images/d5.png", // O'z rasmingizga yo'l bering
      title: "Dyson Find+Follow aqlli havo tozalagichini taqdim etdi",
      description: "Undagi sun'iy intellekt kamerasi odamni kuzatib, havo oqimini unga yo'naltiradi.",
      views: 76,
      date: "15-05-2026"
    },
    {
      id: 2,
      image: "/images/d6.png",
      title: "Dyson HushJet Mini Cool cho'ntak ventilyatorini taqdim etdi — Air...",
      description: "Yangi model yozgi issiqda shaxsiy sovitish uchun mo'ljallangan bo'lib, u...",
      views: 194,
      date: "09-04-2026"
    },
    {
      id: 3,
      image: "/images/d10.png",
      title: "Dyson PencilWash yuvuvchi changyutgichini taqdim etdi",
      description: "PencilWash qattiq qoplamalar — plitka, laminat va ishlov berilgan yog'och...",
      views: 410,
      date: "20-02-2026"
    },
    {
      id: 4,
      image: "/images/d8.png",
      title: "Dyson havo tozalagichini qanday tanlash kerak?",
      description: "Uy ichidagi havoni tozalash, chang va allergenlardan himoyalanish hamda...",
      views: 118,
      date: "07-02-2026"
    },


    
    
  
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
              placeholder={placeholder}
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

      {/* Subnavigation Tags */}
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

      <section>
<video 
  src='/images/d.mp4' 
  autoPlay
  loop 
  muted 
  playsInline
  className='w-full max-w-6xl mx-auto  shadow-md mt-15' 
/>


<div className="   max-w-6xl ml-29  bg-[#c8ced6] flex items-center justify-center font-sans p-6 md:p-12">
      <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        
        {/* Chap taraf: Matnlar qismi */}
        <div className="space-y-6 max-w-xl">
          <h1 className="text-4xl md:text-5xl font-normal text-gray-900 tracking-wide">
            Soch parvarishi
          </h1>
          
          <p className="text-gray-700 text-sm md:text-base leading-relaxed font-light">
            Dyson soch parvarishi uchun texnika sochingiz uchun g'amxo'rlik bilan yaratilgan 
            — haroratni intellektual nazorat qilish texnologiyasi yordamida sochni 
            shikastlamasdan tezkor tarzda jingalak qilish, quritish yoki tekislash imkonini beradi.
          </p>
          
          <div className="pt-2">
            <button className="bg-black text-white text-sm px-10 py-3 rounded-full hover:bg-gray-800 transition-all duration-300 font-medium tracking-wider">
              Batafsil
            </button>
          </div>
        </div>

        {/* O'ng taraf: Rasm uchun joy */}
        <div className="w-full flex justify-center items-center">
          {/* O'zingiz rasm qo'shadigan qism */}
            <img src='/images/dd.png'   className='w-200'/>
        
        </div>

      </div>
    </div>

    <section 
      className=" max-w-6xl ml-29 min-h-[500px] bg-cover bg-center bg-no-repeat flex items-center justify-center p-6 md:p-12"
      style={{ backgroundImage: "url('/images/d2.png')" }} // Rasm manzilini kiriting
    >
      {/* Kontentni o'rab turuvchi va max-w-6xl chekloviga ega asosiy div */}
      <div className="w-full max-w-6xl mx-auto flex justify-end">
        
        {/* Matnlar joylashgan blok (O'ng tomonda turishi uchun flex justify-end berildi) */}
        <div className="max-w-xl text-white md:text-neutral-900 bg-black/40 md:bg-transparent p-6 md:p-0 rounded-xl backdrop-blur-sm md:backdrop-blur-none">
          
          <h1 className="text-4xl md:text-4xl font-light mb-6 tracking-wide">
            Changyutgichlar
          </h1>
          
          <p className="text-base md:text-l font-light leading-relaxed mb-10 opacity-90">
            Dyson changyutgichlari barcha turdagi pol qoplamalari uchun: 
            bir vaqtning o'zida yuvadi va changni tortadi, ko'zga ko'rinmas 
            changni ko'rinadigan qiladi, uy hayvonlarining juni va uzun 
            sochlarni osonlik bilan tozalaydi. O'zingizga mos keladigan 
            modelni tanlang.
          </p>
          
          <button className="bg-black text-white text-sm md:text-base font-medium px-10 py-3 rounded-full hover:bg-neutral-800 transition-colors duration-300">
            Batafsil
          </button>
          
        </div>
      </div>
    </section>


     <section 
      className=" max-w-6xl ml-29 min-h-[500px] bg-cover bg-center bg-no-repeat flex items-center justify-center p-6 md:p-12"
      style={{ backgroundImage: "url('/images/d3.png')" }} // Rasm manzilini kiriting
    >
      {/* Kontentni o'rab turuvchi va max-w-6xl chekloviga ega asosiy div */}
      <div className="w-full max-w-6xl mx-auto flex justify-start">
        
        {/* Matnlar joylashgan blok (O'ng tomonda turishi uchun flex justify-end berildi) */}
        <div className="max-w-xl text-white md:text-neutral-900 bg-black/40 md:bg-transparent p-6 md:p-0 rounded-xl backdrop-blur-sm md:backdrop-blur-none">
          
          <h1 className="text-4xl md:text-4xl font-light mb-6 tracking-wide">
           Uy iqlimi
          </h1>
          
          <p className="text-base md:text-l font-light leading-relaxed mb-10 opacity-90">
       Dyson iqlim texnikasi uyingizda ideal mikroiqlim yaratadi — havoni tozalaydi, namlaydi va butun xona bo‘ylab bir tekislikda tarqatadi. Allergiyaga moyil insonlar va bolali oilalar uchun juda mos keladi.
          </p>
          
          <button className="bg-black text-white text-sm md:text-base font-medium px-10 py-3 rounded-full hover:bg-neutral-800 transition-colors duration-300">
            Batafsil
          </button>
          
        </div>
      </div>
    </section>

    <section className="w-full max-w-[1440px] mx-auto px-4 py-8 font-sans select-none ">
      {/* Sarlavha */}
      <h2 className="text-3xl font-bold text-center text-black mb-8">
        Maqolalar
      </h2>

      {/* Maqolalar Grid Setkasi */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5 pl-59">
        {articles.map((article) => (
          <div key={article.id} className="flex flex-col group cursor-pointer">
            
            {/* Rasm konteyneri */}
            <div className=" bg-[#f5f5f7] rounded-2xl overflow-hidden mb-4 flex items-center justify-center border border-gray-100 shadow-sm transition-transform duration-300 group-hover:scale-[1.02]">
              {/* Rasmni joylashtirganda src={article.image} qilasiz */}
             <img className='w-full' src={article.image}/>
            </div>

            {/* Maqola sarlavhasi */}
            <h3 className="text-[15px] font-bold text-neutral-900 leading-[1.3] mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
              {article.title}
            </h3>

            {/* Qisqa matn (Description) */}
            <p className="text-[13px] text-gray-500 leading-relaxed mb-4 line-clamp-2 flex-grow">
              {article.description}
            </p>

            {/* Ko'rilganlar va Sana qismi */}
            <div className="flex items-center gap-4 text-[12px] text-gray-400 mt-auto pt-1">
              <div className="flex items-center gap-1.5">
                <Eye size={15} strokeWidth={2.2} />
                <span>{article.views}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Calendar size={14} strokeWidth={2.2} />
                <span>{article.date}</span>
              </div>
            </div>

          </div>
        ))}
      </div>
    </section>



      </section>




  <footer className="bg-[#111827] text-white mt-25">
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
    </div>



  );
}