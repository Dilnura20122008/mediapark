'use client';
import Image from 'next/image';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
// Lucide-react ikonkalari
import { Phone, X, ArrowUpRight, Search, Scale, Heart, ShoppingCart, User } from 'lucide-react';

// Viloyatlar ro'yxati masivi
const REGIONS = [
  "Toshkent shahri", "Toshkent viloyati", "Andijon", "Buxoro", 
  "Farg'ona", "Jizzax", "Xorazm", "Namangan", 
  "Navoiy", "Qashqadaryo", "Samarqand", "Sirdaryo", 
  "Surxondaryo", "Qoraqalpog'iston Resp."
];

export default function ContactPage() {


  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRegion, setSelectedRegion] = useState("Toshkent shahri");
  const [placeholder, setPlaceholder] = useState("Konditsionerlar");
  const [activeTab, setActiveTab] = useState('phones');
  const [currentPage, setCurrentPage] = useState(1);

  // Placeholder matnini o'zgartirib turish uchun effekt (bitta qoldirildi)
  useEffect(() => {
    const words = ["Smartfonlar", "Muzlatgichlar", "Televizorlar", "Konditsionerlar"];
    let i = 0;
    const timer = setInterval(() => {
      i = (i + 1) % words.length;
      setPlaceholder(words[i]);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  

  // Forma yuborilganda ishlovchi funksiya

  // --- DATA ---
 

  const services = [
  {
    id: 1,
    title: "Rasmiylashtirish uchun faqat telefon raqami va STIR yetarli",
    // Rasmingiz manzilini bu yerga qo'ying
    imgSrc: "/images/p3.png", 
    alt: "Wallet and card illustration",
  },
  {
    id: 2,
    title: "Siz banklar taklif qilgan eng yaxshi xizmatni tanlaysiz",
    // Rasmingiz manzilini bu yerga qo'ying
    imgSrc: "/images/p4.png", 
    alt: "Credit score illustration",
    // Ikkinchi karta birinchi holatda doim qizil hoshiyada bo'lishi uchun belgi
    isActive: true, 
  },
  {
    id: 3,
    title: "Barcha hamkor banklardan takliflar 5 daqiqada beriladi",
    // Rasmingiz manzilini bu yerga qo'ying
    imgSrc: "/images/p5.png", 
    alt: "5 minutes clock illustration",
  }
];

const partners = [
  {
    id: 1,
    logoSrc: "/images/p12.png", // Logotip rasmini shu yerga qo'ying
    logoAlt: "Uzum Nasiya",
    details: [
      { label: "Bo'lib to'lash muddati:", value: "6, 12 oy" },
      { label: "Limit summasi:", value: "500 000 so'mdan\n20 000 000 so'mgacha" },
      { label: "So'ndirish:", value: "To'lov muddati" },
      { label: "Yosh chegaralari:", value: "22 yoshdan 65 yoshgacha" },
      { label: "Yashash joyi:", value: "O'zbekiston fuqarosi" },
      { label: "Hujjatlar:", value: "Pasport, plastik karta" },
    ]
  },
  {
    id: 2,
    logoSrc: "/images/p13.png", // Logotip rasmini shu yerga qo'ying
    logoAlt: "Alif Nasiya",
    details: [
      { label: "Bo'lib to'lash muddati:", value: "3, 6, 12, 18, 24 oy" },
      { label: "Limit summasi:", value: "500 000 so'mdan\n15 000 000 so'mgacha" },
      { label: "So'ndirish:", value: "To'lov muddati" },
      { label: "Yosh chegaralari:", value: "19 yoshdan 75 yoshgacha" },
      { label: "Yashash joyi:", value: "O'zbekiston fuqarosi" },
      { label: "Hujjatlar:", value: "Pasport, plastik karta" },
    ]
  },
  {
    id: 3,
    logoSrc: "/images/p14.png", // Logotip rasmini shu yerga qo'ying
    logoAlt: "IMAN pay",
    details: [
      { label: "Bo'lib to'lash muddati:", value: "12 oy" },
      { label: "Limit summasi:", value: "500 000 so'mdan\n16 000 000 so'mgacha" },
      { label: "So'ndirish:", value: "To'lov muddati" },
      { label: "Yosh chegaralari:", value: "18 yoshdan 63 yoshgacha" },
      { label: "Yashash joyi:", value: "O'zbekiston fuqarosi" },
      { label: "Hujjatlar:", value: "Pasport, plastik karta" },
    ]
  }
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

const steps = [
  {
    id: 1,
    title: "1. O'zingizga yoqqan mahsulotni tanlang, uni savatchaga joylashtiring",
    imgSrc: "/images/p6.png", // Rasmingiz manzilini qo'ying
    alt: "Mahsulotni tanlash va savatchaga qo'shish bosqichi"
  },
  {
    id: 2,
    title: "2. Xaridni rasmiylashtirish bosqichini boshlash uchun savatchaga kirib Rasmiylashtirish tugmasini bosing.",
    imgSrc: "/images/p7.png", // Rasmingiz manzilini qo'ying
    alt: "Savatchadan rasmiylashtirishga o'tish bosqichi"
  },
  {
    id: 3,
    title: "3. Qabul qiluvchini tanlang,  ism-familiyasi va telefon raqamini kiritgach, Davom etish tugmasini bosing.",
    imgSrc: "/images/p8.png", // Rasmingiz manzilini qo'ying
    alt: "Ma'lumotlarni kiritish bosqichi"
  },
  {
    id: 4,
    title: "4. Mahsulot yetkazib berilishi kerak bo'lgan manzilni kiriting va Davom etish tugmasini bosing va tugastish tomon boring.",
    imgSrc: "/images/p9.png", // Rasmingiz manzilini qo'ying
    alt: "Yetkazib berish manzilini kiritish bosqichi"
  },
  {
    id: 5,
    title: "5. Bo'lib to'lash uchun ko'rsatilgan variantlardan birini tanlang va Buyurtmani rasmiylashtirish tugmasini bosing.",
    imgSrc: "/images/p10.png", // Rasmingiz manzilini qo'ying
    alt: "To'lov usulini tanlash bosqichi"
  },
  {
    id: 6,
    title: "6. Buyurtmani rasmiylashtirganingizdan so'ng u yetkazib beruvchiga yuboriladi va bu haqdagi ma'lumot ekraningizda ko'rinadi.",
    imgSrc: "/images/p11.png", // Rasmingiz manzilini qo'ying
    alt: "Buyurtma muvaffaqiyatli yakunlangani bosqichi"
  }
];
  return (
    <>
      {/* 1. TOP HEADER BAR */}
      <div className="bg-gray-50 border-b border-gray-100 text-xs text-gray-500 py-2 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <span className="flex items-center gap-1.5 font-medium text-gray-700 hover:text-red-600 transition-colors cursor-pointer">
              <Phone size={13} className="text-red-500" /> +998 71 203 33 33
            </span>
            <span onClick={() => setIsModalOpen(true)} className="cursor-pointer text-gray-700 hover:text-red-600 font-medium flex items-center gap-1 transition-colors">
              <span className="w-1.5 h-1.5 bg-red-500 rounded-full"></span> {selectedRegion}
            </span>

            {/* VILOYATLARNI TANLASH MODAL OYNASI */}
            {isModalOpen && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[100] backdrop-blur-sm">
                <div className="bg-white rounded-[32px] w-[500px] p-6 relative shadow-2xl">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold text-gray-900">Yashash hududingizni tanlang</h3>
                    <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-700 hover:bg-gray-100 p-2 rounded-full transition-all">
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
                          selectedRegion === region ? "bg-red-50 text-red-600 border border-red-200" : "bg-gray-50 text-gray-700 hover:bg-gray-100 border border-transparent"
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
            <Link href = '/locate' className="hover:text-red-600 cursor-pointer transition-colors">Do'konlar</Link>
            <Link href='/pay' className="hover:text-red-600 cursor-pointer transition-colors">Muddatli to'lov</Link>
            <Link href="/contact" className="hover:text-red-600 transition-colors">Biz bilan bog'laning</Link>
            <span className="font-bold text-gray-800 cursor-pointer flex items-center gap-0.5">O'zbekcha <span className="text-[9px]">▼</span></span>
          </div>
        </div>
      </div>

      {/* 2. MAIN HEADER */}
      <header className="bg-white py-4 px-4 border-b border-gray-100 sticky top-0 z-50 shadow-sm backdrop-blur-md bg-opacity-95">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-6">
        <Link href="/"  className="text-2xl font-black tracking-tight text-blue-950 flex items-center cursor-pointer select-none">
            MEDIA<span className="text-red-600">PARK</span>
          </Link>
          <button className="bg-red-600 hover:bg-red-700 text-white font-bold px-5 py-2.5 rounded-xl flex items-center gap-2.5 transition-all shadow-sm active:scale-95">
            <div className="space-y-1 block w-4">
              <span className="block h-0.5 w-full bg-white rounded"></span>
              <span className="block h-0.5 w-full bg-white rounded"></span>
              <span className="block h-0.5 w-full bg-white rounded"></span>
            </div>
            <span className="text-sm">Katalog</span>
          </button>
          <div className="flex-1 max-w-2xl relative">
            <input type="text" placeholder={placeholder + "|"} className="w-full bg-gray-100 focus:bg-white border border-transparent focus:border-gray-200 px-5 py-2.5 pr-12 rounded-xl outline-none transition-all text-sm text-gray-800" />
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

      <section className='bg-white w-full'>

        <img src='/images/p1.jpg' className='w-290 ml-32  rounded-md mt-10'/>


        <h1 className='ml-135 font-bold text-black text-3xl mt-15'>Qulay tarzda boʻlib toʻlash</h1>

         <img src='/images/p2.jpg' className='w-290 ml-32  rounded-md mt-10'/>

         <h1 className='ml-72 font-bold text-black text-3xl mt-15'>Biz 40 dan ortiq top kompaniyalar bilan hamkorlik qilamiz.</h1>

         <img src='/images/pp.png' className='w-290 ml-32  rounded-md mt-10'/>

         <h1 className='ml-55 font-bold text-black text-3xl mt-20'>Nega Mediaparkda to‘lov yoki muddatli to‘lov bilan xarid qilish qulay?.</h1>



         <div className="bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {services.map((service) => (
          <div
            key={service.id}
            className={`bg-white rounded-2xl p-8 flex flex-col items-center justify-between text-center transition-all duration-300 border-2 min-h-[400px]
              ${service.isActive 
                ? 'border-gray-100 hover:border-red-500 hover:shadow-sm' 
                : 'border-gray-100 hover:border-red-500 hover:shadow-sm'
              }`}
          >
            {/* Matn qismi */}
            <h3 className="text-xl font-bold text-gray-900 tracking-tight leading-snug mb-6 max-w-[280px]">
              {service.title}
            </h3>

            {/* Rasm joylashadigan qism */}
            <div className="w-full flex items-center justify-center mt-auto h-48 relative">
              {/* Next.js Image komponenti yoki oddiy <img> ishlatsangiz ham bo'ladi */}
              <div className="relative w-full h-full max-w-[240px]">
                <Image
                  src={service.imgSrc}
                  alt={service.alt}
                  fill
                  sizes="(max-w: 768px) 100vw, 33vw"
                  className="object-contain"
                  priority={service.id === 2}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>


    <h1 className='ml-135 font-bold text-black text-3xl mt-15'>Qulay tarzda boʻlib toʻlash</h1>

    <div className="max-w-7xl mx-auto">
        {/* Kartalar grid strukturasi */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-12 gap-x-8 items-stretch">
          {steps.map((step) => (
            <div key={step.id} className="flex flex-col justify-between h-full">
              
              {/* Telefon maketi va ichidagi rasm qismi */}
              <div className="w-full flex items-center justify-center p-4 min-h-[320px] md:min-h-[400px]">
                <div className="relative w-full h-[320px] md:h-[400px] max-w-[280px]">
                  <Image
                    src={step.imgSrc}
                    alt={step.alt}
                    fill
                    sizes="(max-w: 768px) 100vw, (max-w: 1200px) 50vw, 33vw"
                    className="object-contain"
                    priority={step.id <= 3} // Birinchi qatordagi rasmlar tezroq yuklanishi uchun
                  />
                </div>
              </div>

              {/* Matn qismi (Rasmda ko'rsatilganidek pastda joylashadi) */}
              <div className="mt-6">
                <p className="text-[15px] font-bold text-gray-900 leading-relaxed text-left">
                  {step.title}
                </p>
              </div>

            </div>
          ))}
        </div>
      </div>

    
        <h1 className='ml-130 font-bold text-black text-3xl mt-20'>  Muddatli toʻlov shartlari</h1>

        <div className="bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        
        {/* Hamkorlar kartalari gridi */}
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch mb-10">
          {partners.map((partner) => (
            <div 
              key={partner.id} 
              className="border border-gray-200 rounded-2xl p-8 bg-white flex flex-col items-center transition-shadow hover:shadow-md"
            >
              {/* Logotip qismi */}
              <div className="relative w-full h-16 max-w-[180px] mb-8 flex items-center justify-center">
                <Image
                  src={partner.logoSrc}
                  alt={partner.logoAlt}
                  fill
                  className="object-contain"
                />
              </div>

              {/* Ma'lumotlar ro'yxati */}
              <div className="w-full space-y-4">
                {partner.details.map((detail, idx) => (
                  <div key={idx} className="grid grid-cols-2 gap-4 items-start text-sm">
                    <span className="text-gray-500 font-normal">
                      {detail.label}
                    </span>
                    <span className="text-gray-900 font-bold whitespace-pre-line text-left">
                      {detail.value}
                    </span>
                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>

        {/* Pastdagi "Ko'proq ma'lumot" tugmasi */}
        <button className="bg-[#D12705] hover:bg-[#B02004] text-white font-medium py-3 px-8 rounded-xl transition-colors duration-200 text-base">
          Ko&apos;proq ma&apos;lumot
        </button>

      </div>
    </div>


      </section>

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
  );
}