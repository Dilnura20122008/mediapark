'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
// Lucide-react ikonkalari (agar loyihangizda bo'lmasa: npm install lucide-react)
import { Phone, X, ArrowUpRight, Search, Scale, Heart, ShoppingCart, User } from 'lucide-react';

// Viloyatlar ro'yxati masivi
const REGIONS = [
  "Toshkent shahri", "Toshkent viloyati", "Andijon", "Buxoro", 
  "Farg'ona", "Jizzax", "Xorazm", "Namangan", 
  "Navoiy", "Qashqadaryo", "Samarqand", "Sirdaryo", 
  "Surxondaryo", "Qoraqalpog'iston Resp."
];



export default function ContactPage() {

    const words = ["Smartfonlar", "Apple", "Sovitgichlar", "Konditsionerlar"];

const [placeholder, setPlaceholder] = useState("");
const [wordIndex, setWordIndex] = useState(0);
const [charIndex, setCharIndex] = useState(0);

useEffect(() => {
  const typing = setTimeout(() => {
    if (charIndex < words[wordIndex].length) {
      setPlaceholder(words[wordIndex].slice(0, charIndex + 1));
      setCharIndex(charIndex + 1);
    } else {
      setTimeout(() => {
        setCharIndex(0);
        setWordIndex((prev) => (prev + 1) % words.length);
      }, 1500);
    }
  }, 120);

  return () => clearTimeout(typing);
}, [charIndex, wordIndex]);

    useEffect(() => {
  const placeholders = ["Smartfonlar", "Apple", "Sovitgichlar", "Konditsionerlar"];
  let i = 0;
  const interval = setInterval(() => {
    i = (i + 1) % placeholders.length;
    setPlaceholder(placeholders[i]);
  }, 4000);
  return () => clearInterval(interval);
}, []);

     // Forma yuborilganda ishlovchi funksiya
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.rozilik) {
      alert("Maxfiylik siyosatiga rozilik bildirishingiz kerak!");
      return;
    }
    console.log("Yuborilgan ma'lumotlar:", formData);
    alert("Xabaringiz muvaffaqiyatli yuborildi!");
  };

   const [formData, setFormData] = useState({
      ism: '',
      telefon: '+998',
      xabar: '',
      rozilik: true,
    });
  
    // Placeholder matnini o'zgartirib turish uchun effekt
    useEffect(() => {
      const words = ["Smartfonlar", "Muzlatgichlar", "Televizorlar", "Konditsionerlar"];
      let i = 0;
      const timer = setInterval(() => {
        i = (i + 1) % words.length;
        setPlaceholder(words[i]);
      }, 4000);
      return () => clearInterval(timer);
    }, []);
  
    // Input o'zgarganda qiymatni yangilash funksiyasi
    const handleChange = (e) => {
      const { name, value, type, checked } = e.target;
      if (type === 'checkbox') {
        setFormData((prev) => ({ ...prev, [name]: checked }));
      } else {
        setFormData((prev) => ({ ...prev, [name]: value }));
      }
    };
  
    // Forma yuborilganda ishlovchi funksiya
   
  
  // Region modal oynasi uchun holatlar (state)
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRegion, setSelectedRegion] = useState("Toshkent shahri");
  
  // Qidiruv satri matni uchun holat

  // Oddiy placeholder animatsiyasi (simulyatsiya uchun)
  useEffect(() => {
    const placeholders = ["Smartfonlar", "Apple", "Sovitgichlar", "Konditsionerlar"];
    let i = 0;
    const interval = setInterval(() => {
      i = (i + 1) % placeholders.length;
      setPlaceholder(placeholders[i]);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const [activeTab, setActiveTab] = useState('phones');
  
  // Ichki sahifalash holati (Paginatsiya)
  const [currentPage, setCurrentPage] = useState(1);

  // --- DATA: 1-BO'LIM: TELEFON RAQAMLAR (Kredit bo'limi rasmlaridan filiallar kiritildi) ---
  const phoneBranches = [
    // 1-sahifa elementlari
    { id: 1, page: 1, title: "MEDIAPARK Namangan", phone: "+988 95 290 44 54", time: "09:00 - 20:00" },
    { id: 2, page: 1, title: "MEDIAPARK Xiva", phone: "+998 93 745 16 11", time: "09:00 - 19:00" },
    { id: 3, page: 1, title: "MEDIAPARK Beruniy", phone: "+998 95 561 44 54", time: "09:00 - 19:00" },
    { id: 4, page: 1, title: "MEDIAPARK To'rtko'l", phone: "+998 93 843 88 77", time: "10:00 - 22:00" },
    { id: 5, page: 1, title: "MEDIAPARK Go'zar", phone: "+998 94 338 80 41", time: "08:00 - 20:00" },
    { id: 6, page: 1, title: "MEDIAPARK Kattaqo'rg'on", phone: "+998 93 334 17 00", time: "08:00 - 20:00" },
    { id: 7, page: 1, title: "MEDIAPARK Beshkent", phone: "+998 91 955 75 74", time: "08:00 - 20:00" },
    { id: 8, page: 1, title: "MEDIAPARK Zarafshon", phone: "+998 95 196 44 54", time: "10:00 - 22:00" },
    { id: 9, page: 1, title: "MEDIAPARK Chimboy", phone: "+998 95 197 44 54", time: "09:00 - 19:00" },
    { id: 10, page: 1, title: "MEDIAPARK Qo'ng'irot", phone: "+998 95 193 44 54", time: "09:00 - 19:00" },
    { id: 11, page: 1, title: "MEDIAPARK Buxoro", phone: "+998 95 342 44 54", time: "10:00 - 22:00" },
    { id: 12, page: 1, title: "MEDIAPARK Navoiy", phone: "+998 95 476 44 54", time: "09:00 - 21:00" },
    // 2-sahifa elementlari (misol tariqasida ajratildi)
    { id: 13, page: 2, title: "MEDIAPARK Andijon", phone: "+998 95 202 11 22", time: "09:00 - 20:00" },
    { id: 14, page: 2, title: "MEDIAPARK Farg'ona", phone: "+998 95 404 33 44", time: "09:00 - 20:00" },
  ];

  // --- DATA: 2-BO'LIM: BRENDLAR (Rasmlardagi barcha brendlar ketma-ketligi) ---
  const brandsData = [
    // 1-sahifa brendlari
    { id: 1, page: 1, title: "VISTA", phone: "+998 71 200 41 00", time: "09:00 - 18:00" },
    { id: 2, page: 1, title: "SONY", phone: "+998 71 233 17 56", time: "09:00 - 18:00" },
    { id: 3, page: 1, title: "HOFMANN, HOTPOINT", phone: "+998 99 820 29 29", time: "09:00 - 18:00" },
    { id: 4, page: 1, title: "BOSCH", phone: "+998 71 209 63 33", time: "09:00 - 18:00" },
    { id: 5, page: 1, title: "ITIMAT, CORONA", phone: "+998 71 202 10 99", time: "09:00 - 18:00" },
    { id: 6, page: 1, title: "CHAYKA, JANOME", phone: "+998 90 115 11 99", time: "09:00 - 18:00" },
    { id: 7, page: 1, title: "AVTECH, AMAZFIT, MiBox TV, TENDA", phone: "+998 71 207 22 21", time: "09:00 - 18:00" },
    { id: 8, page: 1, title: "HUAWEI", phone: "+998 71 271 23 00", time: "09:00 - 18:00" },
    { id: 9, page: 1, title: "ACER, LENOVO, HP, CANON, EPSON", phone: "+998 78 147 21 47", time: "09:00 - 18:00" },
    { id: 10, page: 1, title: "ROWENTA, TEFAL, PHILLIPS, MOULINEX, GORENJE", phone: "+998 71 233 17 56", time: "09:00 - 18:00" },
    { id: 11, page: 1, title: "PANASONIC, DELONGHI, KENWOOD, BRAUN, ROSSO", phone: "+998 71 273 96 71", time: "09:00 - 18:00" },
    { id: 12, page: 1, title: "TECNO", phone: "+998 71 233 33 07", time: "09:00 - 18:00" },

    // 2-sahifa brendlari
    { id: 13, page: 2, title: "TEFAL", phone: "+998 71 249 67 67", time: "09:00 - 18:00" },
    { id: 14, page: 2, title: "PREMIER", phone: "+998 33 202 41 00", time: "09:00 - 18:00" },
    { id: 15, page: 2, title: "Hisense", phone: "+998 78 113 83 83", time: "09:00 - 18:00" },
    { id: 16, page: 2, title: "GOODWELL", phone: "+998 71 200 55 95", time: "09:00 - 18:00" },
    { id: 17, page: 2, title: "REALME", phone: "+998 90 088 04 16", time: "09:00 - 18:00" },
    { id: 18, page: 2, title: "SAMSUNG", phone: "+998 90 121 31 12", time: "09:00 - 18:00" },
    { id: 19, page: 2, title: "LG", phone: "+998 71 233 17 56", time: "09:00 - 18:00" },
    { id: 20, page: 2, title: "XIAOMI", phone: "+998 88 122 00 06", time: "09:00 - 18:00" },
    { id: 21, page: 2, title: "Vivo", phone: "+998 90 809 20 20", time: "09:00 - 18:00" },
    { id: 22, page: 2, title: "Oppo", phone: "+998 94 052 66 68", time: "09:00 - 18:00" },
    { id: 23, page: 2, title: "INDESIT", phone: "+998 71 202 10 99", time: "09:00 - 16:00" },
    { id: 24, page: 2, title: "GEFEST", phone: "+998 71 202 10 99", time: "09:00 - 18:00" },

    // 3-sahifa brendlari
    { id: 25, page: 3, title: "BQ", phone: "+998 97 714 09 32", time: "09:00 - 18:00" },
  ];

  // --- DATA: 3-BO'LIM: KREDIT BO'LIMI ---
  const creditData = [
    { id: 1, page: 1, title: "MEDIAPARK Yunusobod:Toshkent", phone: "+998 95 475 44 54", time: "10:00 - 22:00" },
    { id: 2, page: 1, title: "MEDIAPARK Buyuk Ipak Yo'li", phone: "+998 95 402 44 54", time: "10:00 - 22:00" },
    { id: 3, page: 1, title: "MEDIAPARK Qoyliq:Toshkent", phone: "+998 95 363 44 54", time: "09:00 - 21:00" },
    { id: 4, page: 1, title: "MEDIAPARK Rohat:Toshkent", phone: "+998 95 478 44 54", time: "09:00 - 21:00" },
    { id: 5, page: 1, title: "MEDIAPARK Sergeli:Toshkent", phone: "+998 99 860 77 45", time: "10:00 - 22:00" },
    { id: 6, page: 1, title: "MEDIAPARK Chilonzor:Toshkent", phone: "+998 99 846 81 33", time: "10:00 - 22:00" },
    { id: 7, page: 1, title: "MEDIAPARK Uchtepa:Toshkent", phone: "+998 95 309 44 54", time: "10:00 - 22:00" },
    { id: 8, page: 1, title: "MEDIAPARK Qoratosh: Toshkent", phone: "+998 95 362 44 54", time: "10:00 - 22:00" },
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
  // Tanlangan bo'limga qarab ma'lumotlar va sahifalar sonini aniqlash
  let activeData = [];
  let totalPages = 1;

  if (activeTab === 'phones') {
    activeData = phoneBranches.filter(item => item.page === currentPage);
    totalPages = Math.max(...phoneBranches.map(item => item.page));
  } else if (activeTab === 'brands') {
    activeData = brandsData.filter(item => item.page === currentPage);
    totalPages = Math.max(...brandsData.map(item => item.page));
  } else if (activeTab === 'credit') {
    activeData = creditData.filter(item => item.page === currentPage);
    totalPages = Math.max(...creditData.map(item => item.page));
  }

  // Bo'lim o'zgarganda sahifani 1 ga qaytarish funktsiyasi
  const handleTabChange = (tabName) => {
    setActiveTab(tabName);
    setCurrentPage(1);
  };

  // Navigatsiya tugmalari mantiqi
  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  return (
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







      <div className="bg-[#f9fbfd] min-h-screen text-[#1d252d] font-sans antialiased p-4 md:p-10">
      <div className="max-w-7xl mx-auto">
        
        {/* Sarlavha */}
        <h1 className="text-3xl font-extrabold mb-6 text-gray-900">Biz bilan bog‘lanish</h1>

        {/* Tepadagi 3 ta Bo'lim Tugmalari */}
        <div className="flex flex-wrap gap-3 mb-10">
          <button
            onClick={() => handleTabChange('phones')}
            className={`px-5 py-2.5 text-sm font-semibold rounded-xl border transition-all duration-200 ${
              activeTab === 'phones'
                ? 'border-[#ff3b30] text-[#ff3b30] bg-white shadow-sm'
                : 'border-gray-200 bg-[#eff2f5] text-gray-600 hover:bg-gray-200'
            }`}
          >
            Telefon raqamlar
          </button>
          
          <button
            onClick={() => handleTabChange('brands')}
            className={`px-5 py-2.5 text-sm font-semibold rounded-xl border transition-all duration-200 ${
              activeTab === 'brands'
                ? 'border-[#ff3b30] text-[#ff3b30] bg-white shadow-sm'
                : 'border-gray-200 bg-[#eff2f5] text-gray-600 hover:bg-gray-200'
            }`}
          >
            Brendlar
          </button>
          
          <button
            onClick={() => handleTabChange('credit')}
            className={`px-5 py-2.5 text-sm font-semibold rounded-xl border transition-all duration-200 ${
              activeTab === 'credit'
                ? 'border-[#ff3b30] text-[#ff3b30] bg-white shadow-sm'
                : 'border-gray-200 bg-[#eff2f5] text-gray-600 hover:bg-gray-200'
            }`}
          >
            Kredit bo‘limi
          </button>
        </div>

        {/* Dinamik Grid Cardlar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 mb-10">
          {activeData.map((item) => (
            <div key={item.id} className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
              <div>
                <h3 className="font-bold text-[15px] text-gray-900 mb-4 tracking-wide uppercase">{item.title}</h3>
                <div className="text-xs text-gray-400 mb-1">Telefon raqami</div>
                <div className="font-bold text-gray-900 text-sm mb-4">{item.phone}</div>
              </div>
              <div>
                <div className="text-xs text-gray-400 mb-1">Ish vaqti:</div>
                <div className="font-bold text-xs text-gray-800">{item.time}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Sahifalash (Pagination) Qismi */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between border-t border-gray-100 pt-6 mb-12 text-sm text-gray-500 font-medium">
            <button 
              onClick={handlePrevPage}
              disabled={currentPage === 1}
              className={`flex items-center gap-2 hover:text-gray-900 transition-colors ${currentPage === 1 ? 'opacity-30 cursor-not-allowed' : ''}`}
            >
              <span>←</span> Avvalgisi
            </button>

            <div className="flex items-center gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                <button
                  key={pageNum}
                  onClick={() => setCurrentPage(pageNum)}
                  className={`w-8 h-8 flex items-center justify-center rounded-lg font-bold transition-all ${
                    currentPage === pageNum 
                      ? 'bg-[#fff0ef] text-[#ff3b30]' 
                      : 'hover:bg-gray-100 text-gray-700'
                  }`}
                >
                  {pageNum}
                </button>
              ))}
            </div>

            <button 
              onClick={handleNextPage}
              disabled={currentPage === totalPages}
              className={`flex items-center gap-2 hover:text-gray-900 transition-colors ${currentPage === totalPages ? 'opacity-30 cursor-not-allowed' : ''}`}
            >
              Keyingisi <span>→</span>
            </button>
          </div>
        )}

        {/* Pastki Aloqa Kartalari Bloklari (Bizga qo'ng'iroq qiling...) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {/* 1. Telefon */}
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
            <div className="w-10 h-10 bg-[#fff0ef] rounded-xl flex items-center justify-center text-[#ff3b30] mb-5">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
            </div>
            <h4 className="font-bold text-gray-900 mb-1 text-[15px]">Bizga qo‘ng‘iroq qiling</h4>
            <p className="text-xs text-gray-500 mb-3 leading-relaxed">Sizda savol tug‘ildimi? Biz yordam beramiz!</p>
            <div className="font-extrabold text-[#ff3b30] text-sm">+998 71 203 33 33</div>
          </div>

          {/* 2. Email Takliflar */}
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
            <div className="w-10 h-10 bg-[#fff0ef] rounded-xl flex items-center justify-center text-[#ff3b30] mb-5">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
            </div>
            <h4 className="font-bold text-gray-900 mb-1 text-[15px]">Bizga yozing</h4>
            <p className="text-xs text-gray-500 mb-3 leading-relaxed">G‘oya va takliflaringiz bormi? Biz doim muloqotga tayyormiz!</p>
            <div className="font-extrabold text-[#ff3b30] text-sm">info@mediapark.uz</div>
          </div>

          {/* 3. Biznes uchun */}
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
            <div className="w-10 h-10 bg-[#fff0ef] rounded-xl flex items-center justify-center text-[#ff3b30] mb-5">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
            </div>
            <h4 className="font-bold text-gray-900 mb-1 text-[15px]">Biznes uchun</h4>
            <p className="text-xs text-gray-500 mb-3 leading-relaxed">Yuridik shaxslar bilan ishlash departamenti</p>
            <div className="font-extrabold text-[#ff3b30] text-sm">corporate@mediapark.uz</div>
          </div>

          {/* 4. Telegram */}
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
            <div className="w-10 h-10 bg-[#fff0ef] rounded-xl flex items-center justify-center text-[#ff3b30] mb-5">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path></svg>
            </div>
            <h4 className="font-bold text-gray-900 mb-1 text-[15px]">Bizga yozing</h4>
            <p className="text-xs text-gray-500 mb-3 leading-relaxed">Telegram chatda sizning savollaringizga javob topiladi</p>
            <div className="font-extrabold text-[#ff3b30] text-sm">@MEDIAPARK_SUPPORT</div>
          </div>
        </div>

        {/* Rekvizitlar bo'limi */}
        <hr className="border-gray-200 mb-8" />
        <div>
          <h2 className="text-2xl font-bold mb-6 text-gray-900">Rekvizitlar</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-y-6 gap-x-10 text-sm">
            <div>
              <div className="text-xs text-gray-400 mb-1">Nomi</div>
              <div className="font-bold text-gray-900 leading-relaxed">GRAND ELECTRA MALL ma'suliyati cheklangan jamiyati</div>
            </div>
            
            <div>
              <div className="text-xs text-gray-400 mb-1">Yuridik manzil</div>
              <div className="font-bold text-gray-900 leading-relaxed">Toshkent shahar, Shayxontohur tumani, Qoratosh 11A.</div>
            </div>

            <div>
              <div className="text-xs text-gray-400 mb-1">ИНН / КПП</div>
              <div className="font-bold text-gray-900 leading-relaxed">312683101</div>
            </div>

            <div>
              <div className="text-xs text-gray-400 mb-1">Pochta manzili</div>
              <div className="font-bold text-gray-900 leading-relaxed">100021, Toshkent, Shayxontohur tumani, Qoratash 11A.</div>
            </div>

            <div>
              <div className="text-xs text-gray-400 mb-1">Guvohnoma</div>
              <div className="font-bold text-gray-900 leading-relaxed">47540</div>
            </div>
          </div>
        </div>

      </div>
    </div>

<div className="w-full bg-white border-t border-gray-100 pt-12 px-4 md:px-8 lg:px-16">
  <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row items-start justify-center gap-12">
    
    {/* Chap tomon: Kontakt ma'lumotlari */}
    <div className="w-full md:w-1/2 space-y-8">
      <div>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
          Savollar. Takliflar.<br />Shikoyatlar
        </h2>
        <p className="text-gray-500 mt-3">Bizga yozing. Biz sizning xabaringizni qabul qilishdan xursand bo'lamiz.</p>
      </div>
      
      <div className="space-y-6">
        {/* Telefon */}
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-[#e52e2e] flex-shrink-0">
            <Phone size={20} />
          </div>
          <div>
            <h4 className="font-bold text-gray-900">Telefon <span className="text-gray-500 font-normal">(09:00 dan 21:00 gacha)</span></h4>
            <p className="text-gray-500 text-sm">+998 71 203-33-33</p>
          </div>
        </div>
        
        {/* Ish vaqti */}
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-[#e52e2e] flex-shrink-0">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <h4 className="font-bold text-gray-900">Ish vaqti:</h4>
            <p className="text-gray-500 text-sm">Dsh-Yak: 09:00 - 21:00</p>
          </div>
        </div>
        
        {/* Ofis manzili */}
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-[#e52e2e] flex-shrink-0">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <div>
            <h4 className="font-bold text-gray-900">Ofis manzili</h4>
            <p className="text-gray-500 text-sm">Toshkent shahar, Shayxontohur tumani, Qoratosh 11A.</p>
          </div>
        </div>
      </div>
    </div>

    {/* O'ng tomon: Forma */}
    <div className="w-full md:w-1/2 bg-white rounded-2xl p-6 md:p-8 shadow-[0_4px_25px_rgba(0,0,0,0.05)] border border-gray-50">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-gray-900">Ism <span className="text-red-500">*</span></label>
          <input type="text" name="ism" value={formData.ism} onChange={handleChange} placeholder="Ismingizni kiriting" required className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-gray-400 text-sm text-gray-800" />
        </div>
        
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-gray-900">Telefon <span className="text-red-500">*</span></label>
          <input type="text" name="telefon" value={formData.telefon} onChange={handleChange} required className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-gray-400 text-sm text-gray-800" />
        </div>
        
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-gray-900">Xabar <span className="text-red-500">*</span></label>
          <textarea name="xabar" rows={4} value={formData.xabar} onChange={handleChange} required className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-gray-400 text-sm resize-none text-gray-800" />
        </div>
        
        <div className="flex items-center gap-3 pt-1">
          <label className="relative flex items-center cursor-pointer">
            <input type="checkbox" name="rozilik" checked={formData.rozilik} onChange={handleChange} className="sr-only peer" />
            <div className="w-5 h-5 bg-gray-200 peer-checked:bg-[#e52e2e] rounded flex items-center justify-center transition-colors">
              <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={4}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </label>
          <span className="text-xs font-bold text-[#002855]">Rozilik bildirasizmi Maxfiylik siyosatiga</span>
        </div>
        
        <div className="pt-2">
          <button type="submit" className="w-full bg-[#e52e2e] hover:bg-[#c82525] text-white font-bold py-3.5 rounded-xl transition-all active:scale-[0.99] text-sm">Yuborish</button>
        </div>
      </form>
    </div>

  </div>
</div>

   

      <footer className="bg-[#111827]  text-white">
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
  );
}