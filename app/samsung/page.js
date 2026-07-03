'use client';

import Image from 'next/image';
import React, { useState } from 'react';
import Link from 'next/link';
import { Phone, X, ArrowUpRight, Search, Scale, Heart, ShoppingCart, User, Eye, CalendarDays } from 'lucide-react';

export default function Samsung() {
  // 1. Holatlar (state) va o'zgaruvchilar
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRegion, setSelectedRegion] = useState("Toshkent sh.");
  const [isCatalogOpen, setIsCatalogOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('televizorlar');
  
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
    { id: 1, title: "QLED televizorlari", imgSrc: "/images/s2.png", alt: "QLED TV" },
    { id: 2, title: "OLED televizorlari", imgSrc: "/images/s3.png", alt: "OLED TV" },
    { id: 3, title: "Monitorlar", imgSrc: "/images/s4.png", alt: "Monitor" },
    { id: 4, title: "Audio qurilmalar", imgSrc: "/images/s5.png", alt: "Audio" }
  ];

  const categoriesss = [
    { id: 1, title: "Galaxy Smartfonlari", imgSrc: "/images/s7.png", alt: "Galaxy Phones" },
    { id: 2, title: "Galaxy Tab", imgSrc: "/images/s8.png", alt: "Galaxy Tab" },
    { id: 3, title: "Galaxy Watch", imgSrc: "/images/s9.png", alt: "Galaxy Watch" },
    { id: 4, title: "Galaxy Buds", imgSrc: "/images/s10.png", alt: "Galaxy Buds" }
  ];

  const categoriessss = [
    { id: 1, title: "Sovitgichlar", imgSrc: "/images/s12.png", alt: "Refrigerator" },
    { id: 2, title: "Kir Yuvish Mashinlari", imgSrc: "/images/s13.png", alt: "Washing Machine" },
    { id: 3, title: "Changyutgichlar", imgSrc: "/images/s14.png", alt: "Vacuum Cleaner" },
    { id: 4, title: "Mikroto'lqinli pechlar", imgSrc: "/images/s15.png", alt: "Microwave" }
  ];

  const articles = [
    {
      title: "Yozda uy ishlarini yengillashtiramiz: sovitkich va kir yuvish mashinasini tanlash bo‘yicha 12 maslahat",
      description: "Yangi 31,5 dyuymli panel ilk bor 2–5-iyun kunlari Taybeyda bo‘look o‘tadigan COMPUTEX 2026 ko‘rgazmasida namoyish etiladi.",
      image: "/images/s16.png",
      views: 11,
      date: "10-06-2026",
    },
    {
      title: "Samsung dunyodagi birinchi 360 Hz yangilanish chastotasiga ega 4K QD-OLED monitorini taqdim etdi",
      description: "Bu yil g‘oliblar olti yo‘nalishda tanlandi. Har bir nominatsiyada bitta ilova va o‘yin.",
      image: "/images/s17.png",
      views: 30,
      date: "09-06-2026",
    },
    {
      title: "Samsung yangi Galaxy Book6 Edge yupqa noutbukini taqdim etdi",
      description: "Yangi qurilma 16 dyuymli ekran, Qualcomm Snapdragon X2 Elite protsessori, qalinligi 12,3 mm bo‘lgan yupqa korpus va 22 soatgacha ishlaydigan akkumulyatorga ega.",
      image: "/images/s18.png",
      views: 60,
      date: "09-06-2026",
    },
    {
      title: "Samsung Micro RGB 2026 yangi premium televizorlarini taqdim qildi",
      description: "Yangi liniya premium segmentga mo‘ljallangan bo‘lib, 55 dyuymdan 115 dyuymgacha bo‘lgan ekran o‘lchamlarida, jumladan, uy kinoteatrlari uchun mo‘ljallangan juda katta model bilan taklif etiladi.",
      image: "/images/s19.png",
      views: 96,
      date: "19-05-2026",
    },
    {
      title: "Qaysi Samsung smartfonlari Android 17 oladi: To‘liq ro‘yxat",
      description: "Yangilanish oladigan modellar, reliz muddati va kutilayotgan o‘zgarishlarni batafsil ko‘rib chiqamiz.",
      image: "/images/s20.png",
      views: 60,
      date: "09-06-2026",
    },
  ];

  const catalogData = {
    televizorlar: {
      title: "Televizorlar, Hi-Fi va video",
      columns: [
        {
          title: "Televizor va Smart-televizorlar",
          items: ["Televizorlar", "Smart TV", "HD televizorlar", "Full HD televizorlar", "4K televizorlar", "Ko'proq..."]
        },
        {
          title: "Televizor brendi",
          items: ["Samsung televizorlari", "LG televizorlari", "Artel televizorlari", "Xiaomi televizorlari", "SHIVAKI televizorlari"]
        },
        {
          title: "Videotexnika",
          items: ["Aqlli karnay Yandex", "Akustik tizimlar", "Proyektorlar", "Ekshn videokameralari", "Uy kinoteatrlari"]
        },
        {
          title: "Raqamli televideniya va aksessuarlar",
          items: ["Televizor antennalari", "TV pristavkalar va kartalar", "Televizorlar uchun kronshteynlar", "TV stend", "Mi Box"]
        }
      ],
      brands: ["SAMSUNG", "LG", "Artel", "Xiaomi", "SONY", "Panasonic", "YAMAHA"]
    },
    smartfonlar: {
      title: "Smartfonlar, telefonlar, planshetlar va gadjetlar",
      columns: [
        {
          title: "Telefonlar",
          items: ["Smartfonlar", "Muddatli to'lovga smartfonlar", "Tugmali telefonlar", "Nokia telefonlari", "Uy telefonlari"]
        },
        {
          title: "Smartfonlar brendi",
          items: ["Samsung smartfonlari", "Xiaomi smartfonlari", "ViVO smartfonlari", "POCO smartfonlari", "iPhone smartfonlari"]
        },
        {
          title: "Apple va aksessuar dunyosi",
          items: ["New iPhone 17e", "iPhone 17 Pro", "iPhone 17 Pro Max", "New iPad Air", "iPhone 17 Air"]
        },
        {
          title: "Samsung",
          items: ["New Samsung Galaxy S26 Ultra | S26+ | S26", "New Samsung Galaxy A26 | A37 | A57", "Samsung Galaxy A15 | A16 | A17", "Galaxy Watch smart soatlari"]
        },
        {
          title: "Vivo",
          items: ["Vivo Y Series", "Vivo V Series", "Vivo V Lite Series", "Vivo X Series"]
        },
        {
          title: "Gadjetlar",
          items: ["Aqlli soatlar uchun aksessuarlar", "Elektr samokatlar va giroskuterlar", "Simsiz akustika", "Fitnes soatlar", "Mikrofonlar"]
        }
      ],
      brands: ["Apple", "SAMSUNG", "Xiaomi", "vivo", "HUAWEI", "HONOR", "oppo"]
    },
    noutbuklar: {
      title: "Noutbuklar, monobloklar, o'yin pristavkalari",
      columns: [
        {
          title: "Noutbuk va Ultrabuklar",
          items: ["Noutbuklar", "O'yin noutbuklari", "Ultrabuklar", "Transformer noutbuklar", "Ish uchun noutbuklar"]
        },
        {
          title: "Noutbuk brendi",
          items: ["Apple noutbuklari", "Lenovo noutbuklari", "Acer noutbuklari", "HP noutbuklari", "PRESTIGIO noutbuklari"]
        },
        {
          title: "Barcha monitorlar",
          items: ["AVTECH monitorlari", "Monitorlar", "SAMSUNG monitorlari", "Xiaomi monitorlari", "Artel monitorlari"]
        },
        {
          title: "Monobloklar",
          items: ["Lenovo monobloklari", "Windows monobloklari"]
        },
        {
          title: "O'yin pristavkalari va konsollari",
          items: ["Geympadlar va joystiklar", "Sony PlayStation", "PS5 uchun o'yinlar", "PS4 uchun o'yinlar"]
        },
        {
          title: "Printerlar va skanerlar",
          items: ["Printerlar", "Ko'p funksiyali qurilmali printerlar", "Canon printerlari", "HP printerlari", "Epson printerlari"]
        }
      ],
      brands: ["ASUS", "Apple", "acer", "hp", "lenovo", "SONY", "Canon"]
    },
    uy_texnikasi: {
      title: "Uy uchun texnikalar",
      columns: [
        {
          title: "Konditsionerlar va split tizimlar",
          items: ["New Konditsionerlar", "Split-tizim", "Ustunli konditsionerlar", "Artel konditsionerlari", "AVALON konditsionerlari"]
        },
        {
          title: "Kir yuvish va quritish mashinalari",
          items: ["Kir yuvish mashinalari", "Quritish mashinalari", "LG kir yuvish mashinalari", "Samsung kir yuvish mashinalari", "Artel kir yuvish mashinalari"]
        },
        {
          title: "Yarim avtomat kir yuvish",
          items: ["Barcha yarim avtomatlar", "Artel yarim avtomatlari", "Shivaki yarim avtomatlari"]
        },
        {
          title: "Uy changyutgichlari",
          items: ["Changyutgichlar", "Robot changyutgichlar", "BOSCH changyutgichlari", "Artel changyutgichlari"]
        },
        {
          title: "Havo tozalagichlar",
          items: ["Havo namlagichlar", "Havo tozalagich DYSON", "Bork havo namlagichlari", "Polaris havo namlagichi"]
        },
        {
          title: "Dazmollar",
          items: ["Artel dazmollar", "Simli dazmol", "Dazmollar", "Bug' generatorli dazmol"]
        }
      ],

      brands: ["SAMSUNG", "LG", "BOSCH", "Artel", "SHIVAKI", "beko", "Tefal"]
    }
  }

  return (
    <div className="min-h-screen bg-white">
      {/* 1. TOP HEADER BAR */}
      <div className="bg-gray-50 border-b border-gray-100 text-xs text-gray-500 py-2 px-4 relative z-[60]">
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

      {/* 2. MAIN HEADER (STICKY) */}
      <div className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm backdrop-blur-md bg-opacity-95">
        <header className="bg-white py-4 px-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-6">
            {/* Logo */}
            <Link href="/" className="text-2xl font-black tracking-tight text-blue-950 flex items-center cursor-pointer select-none">
              MEDIA<span className="text-red-600">PARK</span>
            </Link>

            {/* Katalog tugmasi */}
            <button 
              onClick={() => setIsCatalogOpen(!isCatalogOpen)}
              className="bg-red-600 hover:bg-red-700 text-white font-bold px-5 py-2.5 rounded-xl flex items-center gap-2.5 transition-all shadow-sm active:scale-95"
            >
              <div className="space-y-1 block w-4">
                <span className={`block h-0.5 w-full bg-white rounded transition-transform ${isCatalogOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
                <span className={`block h-0.5 w-full bg-white rounded transition-opacity ${isCatalogOpen ? 'opacity-0' : ''}`}></span>
                <span className={`block h-0.5 w-full bg-white rounded transition-transform ${isCatalogOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
              </div>
              <span className="text-sm">{isCatalogOpen ? 'Yopish' : 'Katalog'}</span>
            </button>

            {/* Search Bar */}
            <div className="flex-1 max-w-2xl relative">
              <input
                type="text"
                placeholder={`${placeholder}|`}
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

        {/* KATALOG DROPDOWN */}
        {isCatalogOpen && (
          <div className="absolute top-full left-0 w-full bg-white shadow-2xl border-t border-gray-100 flex justify-center z-50">
            <div className="max-w-7xl w-full flex min-h-[480px] bg-white">
              
              {/* CHAP TOMON: ASOSIY KATEGORIYALAR */}
              <div className="w-1/4 bg-gray-50 p-4 border-r border-gray-100">
                <ul className="space-y-1">
                  {Object.keys(catalogData).map((key) => (
                    <li key={key}>
                      <button
                        onMouseEnter={() => setActiveCategory(key)}
                        onClick={() => setActiveCategory(key)}
                        className={`w-full text-left px-4 py-3 rounded-xl font-medium text-sm transition-all flex items-center justify-between ${
                          activeCategory === key 
                            ? 'bg-red-50 text-red-600 shadow-sm' 
                            : 'text-gray-700 hover:bg-gray-100'
                        }`}
                      >
                        <span>{catalogData[key].title}</span>
                        <span className="text-gray-400 text-xs">&gt;</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* O'RTA TOMON: SUB-KATEGORIYALAR PANELI */}
              <div className="w-2/4 p-6 overflow-y-auto max-h-[550px]">
                <h2 className="text-xl font-bold text-gray-800 mb-6">{catalogData[activeCategory].title}</h2>
                <div className="grid grid-cols-2 gap-6">
                  {catalogData[activeCategory].columns.map((col, idx) => (
                    <div key={idx} className="space-y-2">
                      <h3 className="font-bold text-gray-900 text-sm border-b pb-1 border-gray-100">{col.title}</h3>
                      <ul className="space-y-1.5">
                        {col.items.map((item, i) => (
                          <li key={i}>
                            <a href="#" className="text-gray-600 hover:text-red-600 text-xs transition-colors block">
                              {item.startsWith('New') ? (
                                <span className="inline-flex items-center gap-1">
                                  <span className="bg-red-500 text-white text-[9px] px-1 rounded font-bold uppercase">New</span>
                                  {item.replace('New ', '')}
                                </span>
                              ) : item}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* O'NG TOMON: BRENDLAR */}
              <div className="w-1/4 p-6 bg-gray-50/50 border-l border-gray-100 flex flex-col gap-2 overflow-y-auto max-h-[550px]">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Mashhur brendlar</span>
                {catalogData[activeCategory].brands.map((brand, idx) => (
                  <div 
                    key={idx} 
                    className="bg-white border border-gray-200 rounded-xl p-3 flex items-center justify-center font-black text-sm text-gray-700 shadow-sm hover:border-red-400 hover:text-red-600 cursor-pointer transition-all uppercase tracking-wide min-h-[50px]"
                  >
                    {brand}
                  </div>
                ))}
              </div>

            </div>
          </div>
        )}
      </div>

      {/* 3. SUBNAVIGATION TAGS */}
      <div className="bg-white border-b border-gray-100 py-2.5 px-4 overflow-x-auto whitespace-nowrap scrollbar-none relative z-10">
        <div className="max-w-7xl mx-auto flex space-x-3 text-xs font-medium text-gray-500">
          <Link href="/aksiyalar" className="bg-green-500 text-white px-3 py-1 rounded-full cursor-pointer font-bold">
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

      {/* MAIN CONTENT SECTION */}
      <section className='bg-white w-full relative z-10 py-6'>
        <div className="max-w-6xl mx-auto px-4">
          <img src='/images/s.jpg' className='w-full rounded-2xl shadow-md mb-10' alt="Banner" />
        </div>

        {/* Hero Section */}
        <section className="w-full max-w-6xl mx-auto bg-[#F8F9FA] flex flex-col md:flex-row items-center justify-between px-6 py-12 md:px-16 lg:px-24 overflow-hidden rounded-2xl mb-10">
          <div className="w-full md:w-2/5 flex flex-col items-start justify-center z-10 text-left mb-8 md:mb-0">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black tracking-tight leading-tight mb-4">
              Sizni hayratlantiruvchi tiniqlik
            </h1>
            <p className="text-base sm:text-lg text-gray-600 font-normal mb-8">
              Tomosha zavqi eng yuqori choʻqqida
            </p>
            <button className="bg-black hover:bg-gray-800 text-white font-medium text-sm py-3 px-8 rounded-full transition-all duration-300 transform active:scale-95">
              Sotib olish
            </button>
          </div>

          <div className="w-full md:w-3/5 flex flex-col items-center justify-center relative">
            <div className="relative w-full max-w-[600px] aspect-[4/3] flex items-center justify-center">
              <Image
                src="/images/s1.png"
                alt="Samsung Vision AI TVs"
                fill
                priority
                className="object-contain"
              />
            </div>
          </div>
        </section>

        {/* Categories Grid 1 */}
        <section className="bg-white py-6 px-4 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categoriess.map((category) => (
              <div 
                key={category.id} 
                className="bg-gray-50 p-6 flex flex-col items-center justify-between shadow-sm hover:shadow-md rounded-2xl transition-shadow duration-300 cursor-pointer group"
              >
                <h3 className="text-gray-900 font-bold text-lg mb-6 text-center group-hover:text-blue-600 transition-colors duration-200">
                  {category.title}
                </h3>
                <div className="w-full flex items-center justify-center min-h-[180px] relative">
                  <img 
                    src={category.imgSrc} 
                    alt={category.alt}
                    className="max-h-[160px] object-contain transform group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="max-w-6xl mx-auto px-4 my-10">
          <img src='/images/s6.jpg' className='w-full rounded-2xl shadow-md' alt="Sub Banner" />
        </div>

        {/* Categories Grid 2 */}
        <section className="bg-white py-6 px-4 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categoriesss.map((category) => (
              <div 
                key={category.id} 
                className="bg-gray-50 p-6 flex flex-col items-center justify-between shadow-sm hover:shadow-md rounded-2xl transition-shadow duration-300 cursor-pointer group"
              >
                <h3 className="text-gray-900 font-bold text-lg mb-6 text-center group-hover:text-blue-600 transition-colors duration-200">
                  {category.title}
                </h3>
                <div className="w-full flex items-center justify-center min-h-[180px] relative">
                  <img 
                    src={category.imgSrc} 
                    alt={category.alt}
                    className="max-h-[160px] object-contain transform group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Comfort Banner Section */}
        <section 
          className="max-w-6xl mx-auto min-h-[400px] bg-cover bg-center bg-no-repeat flex items-center p-6 md:p-12 rounded-2xl my-10"
          style={{ backgroundImage: "url('/images/s11.png')" }}
        >
          <div className="max-w-xl text-white bg-black/30 p-8 rounded-2xl backdrop-blur-sm">
            <p className="text-xl md:text-2xl font-light leading-relaxed mb-6">
              Uyingiz qulayligi — oson
            </p>
            <button className="bg-white text-black text-sm md:text-base font-medium px-10 py-3 rounded-full hover:bg-neutral-200 transition-colors duration-300">
              Batafsil
            </button>
          </div>
        </section>

        {/* Categories Grid 3 */}
        <section className="bg-white py-6 px-4 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categoriessss.map((category) => (
              <div 
                key={category.id} 
                className="bg-gray-50 p-6 flex flex-col items-center justify-between shadow-sm hover:shadow-md rounded-2xl transition-shadow duration-300 cursor-pointer group"
              >
                <h3 className="text-gray-900 font-bold text-lg mb-6 text-center group-hover:text-blue-600 transition-colors duration-200">
                  {category.title}
                </h3>
                <div className="w-full flex items-center justify-center min-h-[180px] relative">
                  <img 
                    src={category.imgSrc} 
                    alt={category.alt}
                    className="max-h-[160px] object-contain transform group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Maqolalar Section */}
        <section className="max-w-6xl mx-auto px-4 py-14">
          <h2 className="text-3xl font-bold text-center text-black mb-12">Maqolalar</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {articles.map((article, index) => (
              <div key={index} className="group cursor-pointer">
                <div className="overflow-hidden rounded-3xl bg-gray-100">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-[160px] object-cover transition-all duration-500 group-hover:scale-105"
                  />
                </div>
                <h3 className="mt-4 text-[16px] font-bold leading-6 text-slate-900 line-clamp-2 group-hover:text-blue-600 transition-colors">
                  {article.title}
                </h3>
                <p className="mt-2 text-gray-600 text-xs leading-5 line-clamp-3">
                  {article.description}
                </p>
                <div className="flex items-center gap-4 mt-3 text-gray-400 text-xs">
                  <div className="flex items-center gap-1">
                    <Eye size={14} />
                    <span>{article.views}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <CalendarDays size={14} />
                    <span>{article.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </section>

      {/* 4. FOOTER */}
      <footer className="bg-[#111827] text-white relative z-10">
        <div className="max-w-7xl mx-auto px-6 py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
            <div>
              <div className="text-xl font-black mb-6">
                MEDIA<span className="text-red-500">PARK</span>
              </div>
              <h3 className="text-sm font-bold mb-4">Savollaringiz bo‘lsa, javob berishga tayyormiz!</h3>
              <a href="tel:+998712033333" className="text-xl font-bold hover:text-red-500 transition">
                +998 71 203 33 33
              </a>
              <div className="mt-6 text-sm">
                <p className="text-gray-400 mb-1">Ish vaqti:</p>
                <p>Har kuni : 09:00 - 21:00</p>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-5">To'lov usullari</h3>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-[#1F2937] p-2 rounded flex items-center justify-center h-12"><img src="/images/uzcard.png" alt="Uzcard" className="max-h-8 object-contain" /></div>
                <div className="bg-[#1F2937] p-2 rounded flex items-center justify-center h-12"><img src="/images/humo.png" alt="Humo" className="max-h-8 object-contain" /></div>
                <div className="bg-[#1F2937] p-2 rounded flex items-center justify-center h-12"><img src="/images/clickk.png" alt="Click" className="max-h-8 object-contain" /></div>
                <div className="bg-[#1F2937] p-2 rounded flex items-center justify-center h-12"><img src="/images/payme.png" alt="Payme" className="max-h-8 object-contain" /></div>
                <div className="bg-[#1F2937] p-2 rounded flex items-center justify-center h-12"><img src="/images/visa.png" alt="Visa" className="max-h-8 object-contain" /></div>
                <div className="bg-[#1F2937] p-2 rounded flex items-center justify-center h-12"><img src="/images/mastercard.png" alt="Mastercard" className="max-h-8 object-contain" /></div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-5">Maʼlumot</h3>
              <ul className="space-y-3 text-gray-300 text-sm">
                <li className="hover:text-white cursor-pointer transition-colors">Biz haqimizda</li>
                <li className="hover:text-white cursor-pointer transition-colors">Kafolat</li>
                <li className="hover:text-white cursor-pointer transition-colors">Aksiya</li>
                <li className="hover:text-white cursor-pointer transition-colors">Bizning doʻkonlarimiz</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-5">Xizmatlar</h3>
              <ul className="space-y-3 text-gray-300 text-sm">
                <li className="hover:text-white cursor-pointer transition-colors">To'lov usullari</li>
                <li className="hover:text-white cursor-pointer transition-colors">Ommaviy to'lovlarda</li>
                <li className="hover:text-white cursor-pointer transition-colors">Hamkorlik</li>
                <li className="hover:text-white cursor-pointer transition-colors">Qaytarish tartibi</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-5">Mijozlar uchun</h3>
              <ul className="space-y-3 text-gray-300 text-sm">
                <li className="hover:text-white cursor-pointer transition-colors">Yetkazib berish</li>
                <li className="hover:text-white cursor-pointer transition-colors">Biz bilan bogʻlaning</li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}