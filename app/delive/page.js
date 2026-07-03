"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Phone, X, ArrowUpRight, Search, Scale, Heart, ShoppingCart, User } from 'lucide-react';

// Viloyatlar ro'yxati (REGIONS)
const REGIONS = [
  "Toshkent", "Samarqand", "Buxoro", "Andijon", 
  "Farg'ona", "Namangan", "Navoiy", "Xorazm", 
  "Sirdaryo", "Jizzax", "Qashqadaryo", "Surxondaryo", "Qoraqalpog'iston"
];

export default function AboutPage() {
  // 1. Modal oynasi uchun state
  const [isModalOpen, setIsModalOpen] = useState(false);

  // 2. Tanlangan hudud uchun state
  const [selectedRegion, setSelectedRegion] = useState("Toshkent");
  
  // 3. Qidiruv inputi uchun animatsiyali placeholder state-i

  // 4. Aktiv tab holati ('delivery' yoki 'pickup')
  const [activeTab, setActiveTab] = useState('delivery');

  // 5. Aloqa formasi uchun state
  const [formData, setFormData] = useState({
    ism: '',
    telefon: '+998',
    xabar: '',
    rozilik: true,
  });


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
  // Placeholder matnini o'zgartirib turish uchun effekt
  const searchWords = [
  "Smartfonlar",
  "Konditsionerlar",
  "Sovitgichlar",
  "Televizorlar",
  "Kir yuvish mashinalari",
  "Noutbuklar",
];

  // Input o'zgarganda qiymatni yangilash funksiyasi
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === 'checkbox') {
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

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

                  <div className="grid grid-cols-2 gap-2 max-h-[300px] overflow-y-auto pr-1">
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
<Link
  href="/locate"
  className="hover:text-red-600 transition-colors"
>
Do'konlar
</Link>             <Link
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
</Link>            <span className="font-bold text-gray-800 cursor-pointer flex items-center gap-0.5">
              O'zbekcha <span className="text-[9px]">▼</span>
            </span>
          </div>
        </div>
      </div>

      {/* 2. MAIN HEADER */}
      <header className="bg-white py-4 px-4 border-b border-gray-100 sticky top-0 z-50 shadow-sm backdrop-blur-md bg-opacity-95">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-6">
         <Link href="/"  className="text-2xl font-black tracking-tight text-blue-950 flex items-center cursor-pointer select-none">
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

      {/* 3. MAIN SECTION */}
      <section className="max-w-7xl mx-auto px-4 py-12 font-sans antialiased bg-white space-y-16">
        
        {/* Tab Banner Qismi */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center min-h-[350px]">
          <div className="flex flex-col justify-between h-full space-y-6">
            <div className="space-y-4">
              <h2 className="text-2xl md:text-4xl font-extrabold text-gray-900 leading-tight">
                {activeTab === 'delivery' 
                  ? "Mahsulotni xarid qiling va uni qabul qilib olishning o'zingiz uchun eng qulay yo'lini tanlang!"
                  : "Mahsulotni xarid qiling va uni qabul qilib olishning o'zingiz uchun eng qulay yo'lini tanlang!"
                }
              </h2>
              <div className="min-h-[60px]">
                <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                  {activeTab === 'delivery'
                    ? "Kuryer yordamida yetkazib berish va xaridor tomonidan doʻkondan olib ketish — asosiy shartlar"
                    : "Kuryer yordamida yetkazib berish va xaridor tomonidan doʻkondan olib ketish — asosiy shartlar"
                  }
                </p>
              </div>
            </div>

            <div className="inline-flex bg-gray-100 p-1.5 rounded-2xl w-fit">
              <button
                onClick={() => setActiveTab('delivery')}
                className={`px-6 py-3 rounded-xl text-sm font-bold transition-all duration-200 ${
                  activeTab === 'delivery' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                Yetkazib berish
              </button>
              <button
                onClick={() => setActiveTab('pickup')}
                className={`px-6 py-3 rounded-xl text-sm font-bold transition-all duration-200 ${
                  activeTab === 'pickup' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                Olib ketish
              </button>
            </div>
          </div>

          <div className="w-full h-full min-h-[250px] rounded-3xl overflow-hidden flex items-center justify-center p-6 bg-gray-50">
            <div className="text-center animate-in fade-in duration-300">
              <img 
                src={activeTab === 'delivery' ? '/images/qq.png' : '/images/qq.png'} 
                alt="Banner" 
                className="max-w-full h-auto object-contain max-h-[300px]" 
              />
            </div>
          </div>
        </div>

        {/* DINAMIK TAB KONTENTI */}
        {activeTab === 'delivery' ? (
          <>
            {/* 2 soat ichida tezkor yetkazib berish */}
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-center gap-12 border-t border-gray-100 pt-12">
              <div className="w-full md:w-1/2 flex justify-center">
                <img src="/images/q77.png" alt="Tezkor yetkazib berish" className="w-full max-w-md h-auto object-contain" />
              </div>
              <div className="w-full md:w-1/2 space-y-6 text-[#1f2937]">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900">2 soat ichida tezkor yetkazib berish</h2>
                <p className="text-sm text-gray-500 italic">* Soat 20:00 gacha bo‘lgan buyurtmalarni tezkor yetkazib berish – kerakli paytda muhim texnikani tezkor yetkazib berish xizmati.</p>
                <h3 className="text-xl font-bold text-gray-950">Buyurtmani maksimal tezlikda qabul qilib oling:</h3>
                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="bg-[#e52e2e] rounded-full p-1 flex items-center justify-center w-6 h-6 flex-shrink-0 mt-1">
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <p className="text-gray-700 text-sm md:text-base">Savatchaga tovarni qo‘shing, buyurtmani rasmiylashtirish vaqtida «2 soat ichida tezkor yetkazib berish» xizmatini tanlang.</p>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="bg-[#e52e2e] rounded-full p-1 flex items-center justify-center w-6 h-6 flex-shrink-0 mt-1">
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <p className="text-gray-700 text-sm md:text-base">Yetkazib berish manzilini ko‘rsating va buyurtma uchun onlayn yoki elektron yo‘l bilan to‘lov qilish imkoniyatini tanlang.</p>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="bg-[#e52e2e] rounded-full p-1 flex items-center justify-center w-6 h-6 flex-shrink-0 mt-1">
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <p className="text-gray-700 text-sm md:text-base">Buyurtma yetkazib berilishini 2 – 3 soat kuting!</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Standart yetkazib berish */}
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-center gap-12 border-t border-gray-100 pt-12">
              <div className="w-full md:w-1/2 flex justify-center">
                <img src="/images/q88.png" alt="Standart yetkazib berish" className="w-full max-w-md h-auto object-contain" />
              </div>
              <div className="w-full md:w-1/2 space-y-6 text-[#1f2937]">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Standart yetkazib berish</h2>
                <p className="text-base text-gray-600">Standart yetkazib berish — doim aktual, xaridorlar va kuryerlar uchun maksimal xavfsiz.</p>
                <h3 className="text-xl font-bold text-gray-950">Hammasi oson:</h3>
                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="bg-[#e52e2e] rounded-full p-1 flex items-center justify-center w-6 h-6 flex-shrink-0 mt-1">
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <p className="text-gray-700 text-sm md:text-base">Saytimiz yoki ilovamiz orqali buyurtmani rasmiylashtiring.</p>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="bg-[#e52e2e] rounded-full p-1 flex items-center justify-center w-6 h-6 flex-shrink-0 mt-1">
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <p className="text-gray-700 text-sm md:text-base">Rasmiylashtirish paytida yetkazib berish xizmatini tanlang. Yetkazib berish narxi buyurtma summasiga va qo‘shimcha xizmatlar tanlanganiga bog‘liq.</p>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="bg-[#e52e2e] rounded-full p-1 flex items-center justify-center w-6 h-6 flex-shrink-0 mt-1">
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <p className="text-gray-700 text-sm md:text-base">Buyurtma uchun sayt yoki ilova orqali to‘lov qiling va yangi texnikadan bahra oling!</p>
                  </div>
                </div>
              </div>
            </div>
          </>
        ) : (
          <>
            {/* Olib Ketish Yo'riqnomasi (Faqat Olib ketish tabi yonganda chiqadi) */}
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-center gap-12 border-t border-gray-100 pt-12">
              <div className="w-full md:w-1/2 flex justify-center">
                <img src="/images/qq1.png" alt="Olib ketish" className="w-full max-w-sm h-auto object-contain" />
              </div>
              <div className="w-full md:w-1/2 space-y-6 text-[#1f2937]">
                <h2 className="text-3xl font-bold text-gray-900">Hammasi oson:</h2>
                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="bg-[#e52e2e] rounded-full p-1 flex items-center justify-center w-6 h-6 flex-shrink-0 mt-1">
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <p className="text-gray-700 text-sm md:text-base">Saytimiz yoki ilovamiz orqali mahsulotni buyurtma qiling, rasmiylashtirish vaqtida mahsulot xaridor tomonidan olib ketilishini tanlang.</p>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="bg-[#e52e2e] rounded-full p-1 flex items-center justify-center w-6 h-6 flex-shrink-0 mt-1">
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <p className="text-gray-700 text-sm md:text-base">SMS borganidan keyin o‘z mahsulotingizni olib ketish uchun tashrif buyuring.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Tarqatish Punktlari */}
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-center gap-12 border-t border-gray-100 pt-12">
              <div className="w-full md:w-1/2 flex justify-center">
                <img src="/images/qq2.png" alt="Tarqatish" className="w-full max-w-md h-auto object-contain" />
              </div>
              <div className="w-full md:w-1/2 space-y-6 text-[#1f2937]">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Tarqatish punktlari orqali buyurtmani olish</h2>
                <p className="text-lg font-semibold text-gray-950">Buyurtmani uyingiz oldidagi tarqatish punkti yoki pochta orqali qabul qiling!</p>
                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="bg-[#e52e2e] rounded-full p-1 flex items-center justify-center w-6 h-6 flex-shrink-0 mt-1">
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <p className="text-gray-700 text-sm md:text-base">Saytimiz yoki ilovamiz orqali xaridor tomonidan olib ketish yoki yetkazib berish punktlari orqali olish xizmatini tanlagan holda eng kamida 700 000 so‘m miqdorida buyurtma bering (barcha chegirmalarni hisobga olgan holda).</p>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="bg-[#e52e2e] rounded-full p-1 flex items-center justify-center w-6 h-6 flex-shrink-0 mt-1">
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <p className="text-gray-700 text-sm md:text-base">Buyurtmangizni «Mediapark»ning O‘zbekiston bo‘ylab xohlagan filiallaridan biri orqali qabul qilib oling.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Pick-Up 15 daqiqa */}
            <div className="max-w-6xl mx-auto flex flex-col items-center justify-center border-t border-gray-100 pt-12">
              <div className="w-full flex flex-col md:flex-row items-center justify-center gap-12 mb-8">
                <div className="w-full md:w-1/2 flex justify-center">
                  <img src="/images/qq4.png" alt="Pick-Up" className="w-full max-w-md h-auto object-contain" />
                </div>
                <div className="w-full md:w-1/2 space-y-6 text-[#1f2937]">
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Pick-Up 15 daqiqada olib ketish</h2>
                  <p className="text-gray-600">Hayotda turli holatlar uchrashi mumkin, shu sababli biz buyurtmani olishning super tezkor imkoniyatini yaratdik!</p>
                  <h3 className="text-lg font-bold text-gray-950">Buyurtmani maksimal tezlikda qabul qilib oling:</h3>
                  <div className="space-y-4">
                    {[
                      "Saytimiz yoki ilovamiz orqali mahsulot xarid qiling.",
                      "Buyurtma uchun onlayn yoki elektron yo‘l bilan to‘lov qilish imkoniyatini tanlang.",
                      "Buyurtmangizni 15 daqiqadan so‘ng o‘zingizga eng yaqin do‘konlarimizdan birida qabul qilib oling!"
                    ].map((shart, index) => (
                      <div key={index} className="flex items-start gap-4">
                        <div className="bg-[#e52e2e] rounded-full p-1 flex items-center justify-center w-6 h-6 flex-shrink-0 mt-1">
                          <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                        </div>
                        <p className="text-gray-700 text-sm md:text-base">{shart}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <button className="bg-[#e52e2e] hover:bg-[#c82525] text-white font-medium px-8 py-3 rounded-lg shadow-md transition-all active:scale-[0.98]">
                Xaridni boshlash
              </button>
            </div>
          </>
        )}

        {/* Qayta aloqa / Savollar formasi */}
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start justify-center gap-12 border-t border-gray-100 pt-12">
          <div className="w-full md:w-1/2 space-y-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">Savollar. Takliflar.<br />Shikoyatlar</h2>
              <p className="text-gray-500 mt-3">Bizga yozing. Biz sizning xabaringizni qabul qilishdan xursand bo'lamiz.</p>
            </div>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-[#e52e2e] flex-shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Telefon <span className="text-gray-500 font-normal">(09:00 dan 21:00 gacha)</span></h4>
                  <p className="text-gray-500 text-sm">+998 71 203-33-33</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-[#e52e2e] flex-shrink-0">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Ish vaqti:</h4>
                  <p className="text-gray-500 text-sm">Dsh-Yak: 09:00 - 21:00</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-[#e52e2e] flex-shrink-0">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Ofis manzili</h4>
                  <p className="text-gray-500 text-sm">Toshkent shahar, Shayxontohur tumani, Qoratosh 11A.</p>
                </div>
              </div>
            </div>
          </div>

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
                    <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={4}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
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

      </section>

      <footer className="bg-[#111827] mt-15 text-white">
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

    </div>
  );
}