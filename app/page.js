"use client";
import Link from 'next/link';

import React, { useState, useEffect } from 'react';
import { 
  Search, ShoppingCart, Heart, Scale, User, Phone, 
  ChevronRight, ArrowUpRight, Truck, CreditCard, 
  ShieldCheck, Percent, Box, Smartphone, 
  Tv, Wind, Laptop   , Eye , CalendarDays, X,
} from 'lucide-react';


import {

  Wallet,
  Store,
  BadgePercent,
  Receipt,
  ShoppingBag,
  RefreshCcw,
  HeartHandshake,
  PackageCheck,
} from "lucide-react";



const REGIONS = [
  "Toshkent", "Toshkent viloyati", "Andijon", "Buxoro", 
  "Farg'ona", "Jizzax", "Xorazm", "Namangan", 
  "Navoiy", "Qashqadaryo", "Qoraqalpog'iston Res.", 
  "Samarqand", "Sirdaryo", "Surxondaryo"
];

const MEDIAPARK_ADVANTAGES = [
  {
    title: "Sifatli yetkazib berish xizmati",
    desc: "Buyurtmangiz siz istagan vaqtda ishonchli va xavfsiz yetkazib beriladi.",
    icon: Truck,
  },
  {
    title: "Cheklovlarsiz to'lov usuli",
    desc: "Xaridlar uchun nafaqat mahalliy pul o'tkazish tizimlari orqali, balki VISA va Mastercard bilan ham.",
    icon: CreditCard,
  },
  {
    title: "Kafolat va ishonchli xizmat",
    desc: "Mediapark barcha mahsulotlari uchun 1 yil davomida bepul ta'mirlash va yetkazib berishni taqdim etadi.",
    icon: ShieldCheck,
  },
  {
    title: "Hamyonbop narxlar",
    desc: "Barcha mahsulotlarni bozorda bemalol raqobat qila oladigan narxlarda topishingiz mumkin.",
    icon: Wallet,
  },
  {
    title: "Butun O'zbekiston bo'ylab do'konlar",
    desc: "Respublika bo'yicha jami 38 ta Mediapark savdo nuqtasi bo'lib, siz o'zingizga eng yaqin do'kondan xarid qilishingiz mumkin.",
    icon: Store,
  },
  {
    title: "Katta aksiya va chegirmalar",
    desc: "Mijozlar uchun doimiy kunlik chegirma va har oyda yirik aksiyalar taqdim etiladi.",
    icon: BadgePercent,
  },
  {
    title: "Bo'lib to'lash imkoniyati",
    desc: "Istagan mahsulotingizni hoziroq xarid qilib, pulini esa bemalol bo'lib to'lashingiz mumkin.",
    icon: Receipt,
  },
  {
    title: "Do'kondan olib ketish",
    desc: "Mahsulotni onlayn xarid qilib, o'zingizga qulay vaqtda do'konning o'zidan olib ketishingiz mumkin.",
    icon: ShoppingBag,
  },
  {
    title: "Mahsulotlarni almashtirish yoki qaytarish imkoni",
    desc: "Agar mahsulotda biror nuqson topilsa, siz uni boshqasiga almashtirishingiz yoki qaytarishingiz mumkin.",
    icon: RefreshCcw,
  },
  {
    title: "Sifatli xizmat ko'rsatish",
    desc: "Xizmat sifatini yaxshilash uchun konsultantlarimiz har oy maxsus treninglarda malaka oshiradi.",
    icon: HeartHandshake,
  },
  {
    title: "Oldindan buyurtma berish",
    desc: "Mediapark orqali eng yangi mahsulotlarga oldindan buyurtma berishingiz mumkin.",
    icon: PackageCheck,
  },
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








const searchWords = [
  "Smartfonlar",
  "Konditsionerlar",
  "Sovitgichlar",
  "Televizorlar",
  "Kir yuvish mashinalari",
  "Noutbuklar",
];


// --- SINGLE PRODUCT (Bitta dona mahsulot uchun) ---
const SINGLE_PRODUCT = {
  id: 1,
  title: "Kofemashina DeLonghi Eletta Ultra ECAM470.85.MB",
  price: "15 599 000",
  monthly: "1 688 201",
  tag: "Yangi 2026",
  image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=400"
};

const ADVANTAGES = [
  { title: "Qulay yetkazib berish", desc: "Siz tanlagan vaqtda mahsulotingizni xavfsiz va ishonchli yetkazib berishni kafolatlaymiz.", icon: Truck },
  { title: "Istalgan to'lov usuli", desc: "Xaridlar uchun nafaqat milliy to'lov tizimlari, balki VISA va Mastercard orqali ham to'lang.", icon: CreditCard },
  { title: "Kafolat va ishonchli servis", desc: "Barcha mahsulotlarga 1 yillik kafolat, bepul yetkazib berish va ta'mirlash xizmati...", icon: ShieldCheck },
  { title: "Hamyonbop va past narxlar", desc: "Biz sizga mahsulotlarni raqobatbardosh narxlarda taklif etamiz.", icon: Percent },
  { title: "Butun O'zbekiston bo'ylab do'konlar", desc: "Mamlakatimiz bo'ylab 38 ta savdo nuqtalarimiz mavjud.", icon: Box },
];

const BRENDS = ["LG", "Artel", "Apple", "DeLonghi", "Tefal", "Dyson", "Kärcher", "Vivo", "Smeg", "Rowenta", "Bork", "Samsung"];

// --- HERO SLIDES ---
const HERO_SLIDES = [
  { id: 1, image: "/images/m1.webp" },
  { id: 2, image: "/images/m2.webp" },
  { id: 3, image: "/images/m3.webp" },
  { id: 4, image: "/images/m4.webp" },
  { id: 5, image: "/images/m5.webp" },
];

// --- TOVARY DNYA ---
const TOVARY_DNYA_SLIDES = [
  { id: 1, image: "/images/m6.webp", title: "Sharbat chiqargich Moulinex JU550D10 - Toshkentda", price: "3 200 000", oldPrice: "4 235 000", monthly: "338 666", discount: "-24%" },
  { id: 2, image: "/images/m7.webp", title: "Botirma blender Moulinex DD833810 - Toshkentda", price: "2 100 000", oldPrice: "2 800 000", monthly: "220 000", discount: "-25%" },
  { id: 3, image: "/images/m8.webp", title: "Gaz plita Artel Apetito 02-G Brown - Toshkentda", price: "1 450 000", oldPrice: "1 950 000", monthly: "155 000", discount: "-26%" },
  { id: 4, image: "/images/m9.webp", title: "Split tizim AVALON AW12BE INVERTER - Toshkentda", price: "850 000", oldPrice: "1 200 000", monthly: "92 000", discount: "-29%" },
  { id: 5, image: "/images/m10.webp", title: "Televizor ARTEL A43NFA900 - Toshkentda", price: "690 000", oldPrice: "950 000", monthly: "74 000", discount: "-27%" },
];

export default function MediaparkPage() {
  const [currentHero, setCurrentHero] = useState(0);
  const [currentDayProduct, setCurrentDayProduct] = useState(0);
  const [timeLeft, setTimeLeft] = useState({ hours: '00', minutes: '00', seconds: '00' });



  const [selectedRegion, setSelectedRegion] = useState("Toshkent");
  const [isModalOpen, setIsModalOpen] = useState(false);



  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentHero((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentDayProduct((prev) => (prev + 1) % TOVARY_DNYA_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const midnight = new Date();
      midnight.setHours(23, 59, 59, 999);
      const diff = midnight.getTime() - now.getTime();

      if (diff <= 0) {
        setTimeLeft({ hours: '00', minutes: '00', seconds: '00' });
        return;
      }

      const hrs = Math.floor(diff / (1000 * 60 * 60));
      const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const secs = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft({
        hours: hrs < 10 ? `0${hrs}` : `${hrs}`,
        minutes: mins < 10 ? `0${mins}` : `${mins}`,
        seconds: secs < 10 ? `0${secs}` : `${secs}`
      });
    };

    calculateTimeLeft();
    const clockTimer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(clockTimer);
  }, []);

  const nextHero = () => setCurrentHero((prev) => (prev + 1) % HERO_SLIDES.length);
  const prevHero = () => setCurrentHero((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);

  const categories = [
    { title: "Smartfonlar", image: "/images/m11.webp" },
    { title: "Konditsionerlar", image: "/images/m12.webp" },
    { title: "Sovutgichlar", image: "/images/m13.webp" },
    { title: "Televizorlar", image: "/images/m14.webp" },
    { title: "Kir yuvish mashinalari", image: "/images/m15.webp" },
    { title: "Noutbuklar", image: "/images/m16.webp" },
    { title: "Changyutgichlar", image: "/images/m17.webp" },
    { title: "Sharbat siqqichlar", image: "/images/m18.webp" },
    { title: "Elektr choynaklar", image: "/images/m20.webp" },
  ];




  const products = [
  {
    image: "/images/q1.webp",
    title: "Konstruktor LEGO Editions 43020 FIFA Jahon chempionati rasmiy...",
    price: "1 747 000",
    monthly: "181 479",
  },
  {
    image: "/images/q2.webp",
    title: "Smartfon Xiaomi Redmi A7 Pro 4/128 Mist Blue",
    price: "3 200 000",
    monthly: "350 000",
  },
  {
    image: "/images/q3.webp",
    title: "Televizor Samsung UE55M70HAUXUZ-Toshkentdan",
    price: "11 409 000",
    monthly: "1 283 512",
  },
  {
    image: "/images/q4.webp",
    title: "Smartfon HONOR 600 8/256GB Orange - Toshkentda",
    price: "6 777 000",
    monthly: "762 412 ",
  },
  {
    image: "/images/q5.webp",
    title: "Konditsioner LG WZ12AWN Inverter Pro- Toshkentdan",
    price: "5 543 000 ",
    monthly: "623 587 ",
  },
];

const productss = [
  
  {
    image: "/images/q6.webp",
    title: "Televizor Smart TV LG Nanocell AI NANO80 50NANO80A6B...",
    price: "6 250 000 ",
    oldPrice: "8 315 000 ",
    monthly: "703 125",
  },
  {
    image: "/images/q7.webp",
    title: "Televizor Artel Prime Edition Google Tv UHD A55MQ9700...",
    price: "5 000 000 ",
    oldPrice: "7 825 000 ",
    monthly: "562 500",
  },
  {
    image: "/images/q8.webp",
    title: "Televizor LG Nanocell AI 4K 50NANO81A6A...",
    price: "6 350 000",
    oldPrice: "8 300 000",
    monthly: "714 375",
  },
 {
    image: "/images/q9.webp",
    title: "Televizor ARTEL A55PUCH010 - Toshkentda",
    price: "7 000 000 so'm",
    oldPrice: "10 600 000",
    monthly: "787 500",
  },
  {
    image: "/images/q10.webp",
    title: "Televizor Samsung Vision AI Smart TV QE55Q7FAAUXUZ...",
    price: "5 543 000",
    oldPrice: "6 200 000",
    monthly: "623 587",
  },
  
]

const productsss = [
  
  {
    image: "/images/q11.webp",
    title: "Konditsioner SHIVAKI ELEGANT 12BE INVERTER...",
    price: "3 789 000 ",
    oldPrice: "5 661 000 ",
    monthly: "567 300",
  },
  {
    image: "/images/q12.webp",
    title: "Konditsioner ARTEL MARVARID 12BE INVERTER..",
    price: "5 000 000 ",
    oldPrice: "5 564 000 ",
    monthly: "562 500",
  },
  {
    image: "/images/q13.webp",
    title: "Konditsioner AVALON BRUSSEL AW12BE INVERTER...",
    price: "5 341 000",
    oldPrice: "7 483 000",
    monthly: "556 367",
  },
    {
    image: "/images/q14.webp",
    title: "Konditsioner AUX ASW-H12A4/CAR INVENTER...",
    price: "4 499 000 ",
    oldPrice: "5 142 000",
    monthly: "787 500",
  },
  
 
  {
    image: "/images/q15.webp",
    title: "Konditsioner Artel Shahrisabz S FDI 12BE Inverter...",
    price: "4 277 000",
    oldPrice: "5 200 000",
    monthly: "445 520",
  },
  
]


const productssss = [
  
  {
    image: "/images/q16.webp",
    title: "Sharbat chiqargich Moulinex JU550D10...",
    price: "2 070 000 ",
    oldPrice: "2 713 000 ",
    monthly: "215 650",
  },
  {
    image: "/images/q17.webp",
    title: "Sharbat chiqargich Moulinex ZU420E10...",
    price: "2 099 000",
    oldPrice: "3 365 000 ",
    monthly: "218 645",
  },
  {
    image: "/images/q18.webp",
    title: "Sharbat chiqargich Moulinex ZU600110 ",
    price: "2 699 000",
    oldPrice: "3 368 000",
    monthly: "281 538",
  },
    {
    image: "/images/q19.webp",
    title: "Sharbat chiqargich Moulinex ZU150110 ...",
    price: "2 410 000",
    oldPrice: "3 068 000 ",
    monthly: "251 047",
  },
  
 
  {
    image: "/images/q20.webp",
    title: "Sharbat chiqargich Kenwood JMP601SI",
    price: "2 249 000",
    oldPrice: "2 849 000",
    monthly: "234 270",
  },
  
]





const productsssss = [
  
  {
    image: "/images/q21.webp",
    title: "Televizor Hisense 55A6Q - Toshkentdan",
    price: "4 989 000 ",
    oldPrice: "5 869 000 ",
    monthly: "519 678",
  },
  {
    image: "/images/q22.webp",
    title: "Smartfon Samsung Galaxy A17 128GB Black...",
    price: "2 603 000",
    oldPrice: "2 828 000 ",
    monthly: "271 245",
  },
  {
    image: "/images/q23.webp",
    title: "Kir yuvish mashinasi LG F2V5PS0W - Toshkentdan",
    price: "6 299 000",
    oldPrice: "6 850 000",
    monthly: "713 598",
  },
    {
    image: "/images/q24.webp",
    title: "Sovitkich LG GC-B459FNPW- Toshkentdan",
    price: "9 704 000",
    oldPrice: "11 479 000",
    monthly: "1 034 000",
  },
  
 
  {
    image: "/images/q25.webp",
    title: "Smartfon Apple iPhone 17 Pro Max 256 GB Silver...",
    price: "19 999 000",
    oldPrice: "20 999 000 ",
    monthly: "2 187 500", 
  },
  
]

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









const productssssss = [
  
  {
    image: "/images/q26.webp",
    title: "Aerogril TEFAL EY245B10  - Toshkentdan",
    price: "1 799 000  ",
    oldPrice: "2 490 000 ",
    monthly: "187 134",
  },
  {
    image: "/images/q27.webp",
    title: "Aerogril Tefal Easy Fry Silence EY5568E0 - Toshkentdan",
    price: "2 599 000",
    oldPrice: "3 288 000 ",
    monthly: "270 982",
  },
  {
    image: "/images/q28.webp",
    title: "Aerogril Tefal Dual Easy Fry EY9428E0 - Toshkentdan",
    price: "3 399 000 ",
    oldPrice: "4 266 000",
    monthly: "354 020",
  },
    {
    image: "/images/q29.webp",
    title: "Aerogril Tefal Easy Fry Infrared EY831GE0 - Toshkentdan",
    price: "1 999 000",
    oldPrice: "3 148 000",
    monthly: "208 090",
  },
  
 
  {
    image: "/images/q30.webp",
    title: "Aerogril TEFAL EY505D15 - Toshkentda...",
    price: "2 299 000",
    oldPrice: "2 830 000 ",
    monthly: "239 876", 
  },
  
]



const productsssssss = [
  
  {
    image: "/images/q31.webp",
    title: "Changyutgich Avalon VCC2255B Kulrang - Toshkentda",
    price: "2 038 000   ",
    oldPrice: "2 803 000",
    monthly: "219 991",
  },
  {
    image: "/images/q32.webp",
    title: "Simsiz yuvuvchi changyutgich Tefal X-Clean 4 GF5035F0 - Toshkentda",
    price: "6 185 000",
    oldPrice: "4 499 000  ",
    monthly: "506 137",
  },
  {
    image: "/images/q33.webp",
    title: "Changyutgich TEFAL TW3235EA - Toshkentda",
    price: "1 299 000",
    oldPrice: "1 960 000",
    monthly: "135 312",
  },
    {
    image: "/images/q34.webp",
    title: "Changyutgich TEFAL TW4B50EA - Toshkentdan",
    price: "1 699 000",
    oldPrice: "2 824 000",
    monthly: "176 989",
  },
  
 
  {
    image: "/images/q35.webp",
    title: "Konteynerli changyutgich Tefal Silence Force Cyclonic Effitech...",
    price: "5 499 000 ",
    oldPrice: "7 598 000",
    monthly: "572 347", 
  },
  
]


const productssssssss = [
  
  {
    image: "/images/q36.webp",
    title: "O‘rnatib berish Pishirish paneli - Toshkentda",
    price: "150 000   ",
    monthly: "15 625",
  },
  {
    image: "/images/q37.webp",
    title: "O‘rnatib berish Dudburon - Toshkentda",
    price: "150 000",
    monthly: "15 625",
  },
  {
    image: "/images/q38.webp",
    title: "O‘rnatib berish Kir yuvish mashinasi - Toshkentda",
    price: "150 000",
    monthly: "15 625",
  },
    {
    image: "/images/q39.webp",
    title: "O‘rnatib berish Televizor - Toshkentda",
    price: "150 000",
    monthly: "15 625",
  },
  
 
  {
    image: "/images/q40.webp",
    title: "O‘rnatib berish Konditsioner 9-12-18 - Toshkentda",
    price: "600 000 ",
    monthly: "64 986", 
  },
  
]

const [placeholder, setPlaceholder] = useState("");
const [wordIndex, setWordIndex] = useState(0);
const [charIndex, setCharIndex] = useState(0);
const [isDeleting, setIsDeleting] = useState(false);

useEffect(() => {
  const currentWord = searchWords[wordIndex];

  const timeout = setTimeout(() => {
    if (!isDeleting) {
      setPlaceholder(currentWord.slice(0, charIndex + 1));
      setCharIndex(charIndex + 1);

      if (charIndex === currentWord.length) {
        setTimeout(() => setIsDeleting(true), 1000);
      }
    } else {
      setPlaceholder(currentWord.slice(0, charIndex - 1));
      setCharIndex(charIndex - 1);

      if (charIndex === 0) {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % searchWords.length);
      }
    }
  }, isDeleting ? 50 : 120);

  return () => clearTimeout(timeout);
}, [charIndex, isDeleting, wordIndex]);


  const timeString = `${timeLeft.hours}:${timeLeft.minutes}:${timeLeft.seconds}`;
  const timeArray = timeString.split('');

  return (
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
              <Scale  size={18} className="group-hover:scale-105 transition-transform text-gray-500" />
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

      {/* MAIN CONTAINER */}
      <main className="w-330 mx-auto px-4 py-6 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* HERO BANNER SLIDER */}
          <div className="lg:col-span-2 p-8 flex flex-col justify-between relative overflow-hidden min-h-[340px] group">
            <div className="absolute inset-0 flex items-center justify-end pr-10">
              <img
                src={HERO_SLIDES[currentHero].image}
                alt="Banner"
                 className="w-[1050px] h-[350px] border border-gray-300 ml-10 rounded-3xl "
              />
            </div>
            
            {/* Slider Buttons */}
            <button onClick={prevHero} className="absolute left-1 top-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md cursor-pointer opacity-70 hover:opacity-100 transition-opacity z-20 select-none">❮</button>
            <button onClick={nextHero} className="absolute left-193 top-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md cursor-pointer opacity-70 hover:opacity-100 transition-opacity z-20 select-none">❯</button>

            {/* Slider Dots */}
            <div className="absolute bottom-4 left-8 flex space-x-2 z-20">
              {HERO_SLIDES.map((_, idx) => (
                <span 
                  key={idx} 
                  onClick={() => setCurrentHero(idx)}
                  className={`h-2 rounded-full cursor-pointer transition-all ${idx === currentHero ? 'w-6 bg-orange-600' : 'w-2 bg-gray-300'}`}
                />
              ))}
            </div>
          </div>

          {/* KUNLIK CHEGIRMA */}
          <div className="bg-white border border-gray-300 rounded-3xl p-5 flex flex-col justify-between relative">
            <div>
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-base font-bold text-gray-900">Kunlik chegirma</h3>
                <div className="flex space-x-1">
                  {timeArray.map((char, i) => (
                    <span key={i} className={`font-mono text-xs font-bold px-1 py-0.5 rounded ${char === ':' ? 'text-gray-800 animate-pulse' : 'bg-gray-100 text-gray-800'}`}>{char}</span>
                  ))}
                </div>
              </div>
              
              <div className="h-36 w-full flex items-center justify-center bg-white rounded-2xl p-4 my-2 relative overflow-hidden">
                <img 
                  src={TOVARY_DNYA_SLIDES[currentDayProduct].image} 
                  alt={TOVARY_DNYA_SLIDES[currentDayProduct].title}
                  className="w-80 h-25 object-contain transition-all duration-500"
                />
              </div>
              
              <div className="flex items-center gap-1.5 my-1">
                <span className="bg-yellow-400 text-gray-900 text-[10px] font-extrabold px-1.5 py-0.5 rounded">
                  {TOVARY_DNYA_SLIDES[currentDayProduct].discount}
                </span>
                <span className="bg-red-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">Chegirma</span>
              </div>
              
              <h4 className="font-medium text-gray-800 text-xs mt-1.5 line-clamp-1">
                {TOVARY_DNYA_SLIDES[currentDayProduct].title}
              </h4>
              <span className="text-[11px] border border-blue-200 text-blue-700 px-2 py-0.5 rounded-md font-medium inline-block mt-1">
                {TOVARY_DNYA_SLIDES[currentDayProduct].monthly} so'm/oy.
              </span>
            </div>
            
            <div className="mt-2 pt-2 border-t border-gray-100 flex items-end justify-between">
              <div>
                <span className="text-xs text-gray-400 line-through block">
                  {TOVARY_DNYA_SLIDES[currentDayProduct].oldPrice} so'm
                </span>
                <span className="text-base font-black text-gray-900">
                  {TOVARY_DNYA_SLIDES[currentDayProduct].price} <span className="text-xs font-bold">so'm</span>
                </span>
              </div>
              <button className="bg-red-600 hover:bg-red-700 text-white p-2.5 rounded-xl transition-all">
                <ShoppingCart size={16} />
              </button>
            </div>

            <div className="flex justify-center space-x-1.5 mt-3">
              {TOVARY_DNYA_SLIDES.map((_, idx) => (
                <span 
                  key={idx} 
                  onClick={() => setCurrentDayProduct(idx)}
                  className={`h-1.5 rounded-full cursor-pointer transition-all ${idx === currentDayProduct ? 'w-4 bg-red-600' : 'w-1.5 bg-gray-200'}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* KATEGORIYALAR RO'YXATI */}
        <section className="max-w-7xl mx-auto py-6">
          <h3 className='pb-10 text-xl font-bold'>Mediapark - O‘zbekistondagi maishiy texnika va elektronika eksperti</h3>
          <div className="grid grid-cols-5 gap-4">
            {categories.map((item, index) => (
              <div
                key={index}
                className="h-[100px] bg-[#f4f4f4] rounded-[24px] px-5 flex items-center justify-between cursor-pointer transition-all duration-300 hover:shadow-md hover:-translate-y-1"
              >

                
                <h3 className="text-[18px] font-medium text-black leading-6 max-w-[140px]">
                  {item.title}
                </h3>
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-[90px] h-[90px] object-contain"
                />
              </div>
            ))}

            <div className="h-[100px] bg-[#f4f4f4] rounded-[24px] px-6 p-10 flex items-center justify-between cursor-pointer transition-all duration-300 hover:shadow-md hover:-translate-y-1">
              <span className="text-[18px] font-medium text-black">
                Hamma kategoriyalar
              </span>
              <span className="text-5xl font-light">→</span>
            </div>
          </div>
        </section>

        {/* YANGI MAHSULOTLAR BO'LIMI */}

        
<div className='flex flex-row gap-265'>

  
<p className='font-bold text-xl'>Yangiliklar</p>

<button className="flex items-center gap-2 px-5  py-2 rounded-2xl bg-gray-100 hover:bg-gray-200 transition">
      Barchasi 
      <ChevronRight size={15} />
    </button></div>


     <div className="grid grid-cols-5 gap-5">

     
  {products.map((item, index) => (
    <div
      key={index}
      className="bg-white border border-gray-100 rounded-2xl p-4 hover:shadow-md transition-all"
    >
        <div className="   w-25 bg-purple-500 text-white text-[9px] font-semibold px-4 rounded-lg flex items-center gap-1 z-10">
    Faqat online
  </div>
      <img
        src={item.image}
        alt={item.title}
        className="w-full h-32 object-contain"
      />

      <h3 className="mt-3 text-xs font-medium">
        {item.title}
      </h3>

      <span className="block mt-2 text-center text-[10px] border rounded-md py-1">
        {item.monthly} so'm/oyiga
      </span>

      

      <div className="flex justify-between items-center mt-3">
        <span className="font-bold">
          {item.price} so'm
        </span>

        <button className="bg-red-600 text-white p-2 rounded-xl">
          <ShoppingCart size={14} />
        </button>

        
      </div>
    </div>
  ))}
</div>


  

<div className='flex flex-row gap-200'>

  
<p className='font-bold text-xl'>⚽️Yorqin lahzalar uchun televizorlar!</p>

<button className="flex items-center gap-2 px-5  py-2 rounded-2xl bg-gray-100 hover:bg-gray-200 transition">
      Barchasi 
      <ChevronRight size={15} />
    </button></div>





     <div className="grid grid-cols-5 gap-5">

     
  {productss.map((item, index) => (
    <div
      key={index}
      className="bg-white border border-gray-100 rounded-2xl p-4 hover:shadow-md transition-all"
    >
        <div className="   w-20 bg-green-500 text-white text-[9px] font-semibold px-4 rounded-lg flex items-center gap-1 z-10">
    Alif Juma
  </div>
      
      <img
        src={item.image}
        alt={item.title}
        className="w-full h-32 object-contain"
      />

      <h3 className="mt-3 text-xs font-medium">
        {item.title}
      </h3>

      <span className="block mt-2 text-center text-[10px] border rounded-md py-1">
        {item.monthly} so'm/oyiga
      </span>
      <span className="block text-[11px] text-gray-400 line-through mt-2">
  {item.oldPrice} so'm
</span>

      <div className="flex justify-between items-center mt-3">
        <span className="font-bold">
          {item.price} so'm
        </span>

        <button className="bg-red-600 text-white p-2 rounded-xl">
          <ShoppingCart size={14} />
        </button>
      </div>
    </div>
  ))}
</div>





<div className='flex flex-row gap-255'>

  
<p className='font-bold text-xl'>Aqlli sovitish</p>

<button className="flex items-center gap-2 px-5  py-2 rounded-2xl bg-gray-100 hover:bg-gray-200 transition">
      Barchasi 
      <ChevronRight size={15} />
    </button></div>




     <div className="grid grid-cols-5 gap-5">

     
  {productsss.map((item, index) => (
    <div
      key={index}
      className="bg-white border border-gray-100 rounded-2xl p-4 hover:shadow-md transition-all"
    >
        <div className="   w-20 bg-green-500 text-white text-[9px] font-semibold px-4 rounded-lg flex items-center gap-1 z-10">
    Alif Juma
  </div>
      
      <img
        src={item.image}
        alt={item.title}
        className="w-full h-32 object-contain"
      />

      <h3 className="mt-3 text-xs font-medium">
        {item.title}
      </h3>

      <span className="block mt-2 text-center text-[10px] border rounded-md py-1">
        {item.monthly} so'm/oyiga
      </span>
      <span className="block text-[11px] text-gray-400 line-through mt-2">
  {item.oldPrice} so'm
</span>

      <div className="flex justify-between items-center mt-3">
        <span className="font-bold">
          {item.price} so'm
        </span>

        <button className="bg-red-600 text-white p-2 rounded-xl">
          <ShoppingCart size={14} />
        </button>
      </div>
    </div>
  ))}
</div>




<div className='flex flex-row gap-215'>

  
<p className='font-bold text-xl'>Har kun uchun yangi sharbat!</p>

<button className="flex items-center gap-2 px-5  py-2 rounded-2xl bg-gray-100 hover:bg-gray-200 transition">
      Barchasi 
      <ChevronRight size={15} />
    </button></div>




     <div className="grid grid-cols-5 gap-5">

     
  {productssss.map((item, index) => (
    <div
      key={index}
      className="bg-white border border-gray-100 rounded-2xl p-4 hover:shadow-md transition-all"
    >
        <div className="   w-20 bg-green-500 text-white text-[9px] font-semibold px-4 rounded-lg flex items-center gap-1 z-10">
    Alif Juma
  </div>
      
      <img
        src={item.image}
        alt={item.title}
        className="w-full h-32 object-contain"
      />

      <h3 className="mt-3 text-xs font-medium">
        {item.title}
      </h3>

      <span className="block mt-2 text-center text-[10px] border rounded-md py-1">
        {item.monthly} so'm/oyiga
      </span>
      <span className="block text-[11px] text-gray-400 line-through mt-2">
  {item.oldPrice} so'm
</span>

      <div className="flex justify-between items-center mt-3">
        <span className="font-bold">
          {item.price} so'm
        </span>

        <button className="bg-red-600 text-white p-2 rounded-xl">
          <ShoppingCart size={14} />
        </button>
      </div>
    </div>
  ))}
</div>




<div className='flex flex-row gap-260'>

  
<p className='font-bold text-xl'>Sotuv xitlari</p>

<button className="flex items-center gap-2 px-5  py-2 rounded-2xl bg-gray-100 hover:bg-gray-200 transition">
      Barchasi 
      <ChevronRight size={15} />
    </button></div>



     <div className="grid grid-cols-5 gap-5">

     
  {productsssss.map((item, index) => (
    <div
      key={index}
      className="bg-white border border-gray-100 rounded-2xl p-4 hover:shadow-md transition-all"
    >

      <div className='flex flex-row gap-2'>
        <div className="   w-20 bg-green-500 text-white text-[9px] font-semibold px-4 rounded-lg flex items-center gap-1 z-10">
    Alif Juma
  </div>

   <div className="   w-25 bg-purple-500 text-white text-[9px] font-semibold px-4 rounded-lg flex items-center gap-1 z-10">
    ✅Yandex Plus
  </div>
      </div>
      <img
        src={item.image}
        alt={item.title}
        className="w-full h-32 object-contain"
      />

      <h3 className="mt-3 text-xs font-medium">
        {item.title}
      </h3>

      <span className="block mt-2 text-center text-[10px] border rounded-md py-1">
        {item.monthly} so'm/oyiga
      </span>
      <span className="block text-[11px] text-gray-400 line-through mt-2">
  {item.oldPrice} so'm
</span>

      <div className="flex justify-between items-center mt-3">
        <span className="font-bold">
          {item.price} so'm
        </span>

        <button className="bg-red-600 text-white p-2 rounded-xl">
          <ShoppingCart size={14} />
        </button>
      </div>
    </div>
  ))}
</div>









<div className='flex flex-row gap-240'>

  
<p className='font-bold text-xl'>Oshxonangiz uchun</p>

<button className="flex items-center gap-2 px-5  py-2 rounded-2xl bg-gray-100 hover:bg-gray-200 transition">
      Barchasi 
      <ChevronRight size={15} />
    </button></div>


     <div className="grid grid-cols-5 gap-5">

     
  {productssssss.map((item, index) => (
    <div
      key={index}
      className="bg-white border border-gray-100 rounded-2xl p-4 hover:shadow-md transition-all"
    >
        <div className="   w-20 bg-green-500 text-white text-[9px] font-semibold px-4 rounded-lg flex items-center gap-1 z-10">
    Alif Juma
  </div>
      
      <img
        src={item.image}
        alt={item.title}
        className="w-full h-32 object-contain"
      />

      <h3 className="mt-3 text-xs font-medium">
        {item.title}
      </h3>

      <span className="block mt-2 text-center text-[10px] border rounded-md py-1">
        {item.monthly} so'm/oyiga
      </span>
      <span className="block text-[11px] text-gray-400 line-through mt-2">
  {item.oldPrice} so'm
</span>

      <div className="flex justify-between items-center mt-3">
        <span className="font-bold">
          {item.price} so'm
        </span>

        <button className="bg-red-600 text-white p-2 rounded-xl">
          <ShoppingCart size={14} />
        </button>
      </div>
    </div>
  ))}
</div>


<div className='flex flex-row gap-235'>

  
<p className='font-bold text-xl'>Ideal tozalik kafolati!</p>

<button className="flex items-center gap-2 px-5  py-2 rounded-2xl bg-gray-100 hover:bg-gray-200 transition">
      Barchasi 
      <ChevronRight size={15} />
    </button></div>



     <div className="grid grid-cols-5 gap-5">

     
  {productsssssss.map((item, index) => (
    <div
      key={index}
      className="bg-white border border-gray-100 rounded-2xl p-4 hover:shadow-md transition-all"
    >
        <div className="   w-20 bg-green-500 text-white text-[9px] font-semibold px-4 rounded-lg flex items-center gap-1 z-10">
    Alif Juma
  </div>
      
      <img
        src={item.image}
        alt={item.title}
        className="w-full h-32 object-contain"
      />

      <h3 className="mt-3 text-xs font-medium">
        {item.title}
      </h3>

      <span className="block mt-2 text-center text-[10px] border rounded-md py-1">
        {item.monthly} so'm/oyiga
      </span>
      <span className="block text-[11px] text-gray-400 line-through mt-2">
  {item.oldPrice} so'm
</span>

      <div className="flex justify-between items-center mt-3">
        <span className="font-bold">
          {item.price} so'm
        </span>

        <button className="bg-red-600 text-white p-2 rounded-xl">
          <ShoppingCart size={14} />
        </button>
      </div>
    </div>
  ))}
  </div>


<div className='flex flex-row gap-215'>

  
<p className='font-bold text-xl'>🛠️ Servis va xizmat ko‘rsatish</p>

<button className="flex items-center gap-2 px-5  py-2 rounded-2xl bg-gray-100 hover:bg-gray-200 transition">
      Barchasi 
      <ChevronRight size={15} />
    </button></div>


     <div className="grid grid-cols-5 gap-5">

     
  {productssssssss.map((item, index) => (
    <div
      key={index}
      className="bg-white border border-gray-100 rounded-2xl p-4 hover:shadow-md transition-all"
    >
        <div className="   w-20 bg-green-500 text-white text-[9px] font-semibold px-4 rounded-lg flex items-center gap-1 z-10">
    Alif Juma
  </div>
      
      <img
        src={item.image}
        alt={item.title}
        className="w-full h-32 object-contain"
      />

      <h3 className="mt-3 text-xs font-medium">
        {item.title}
      </h3>

      <span className="block mt-2 text-center text-[10px] border rounded-md py-1">
        {item.monthly} so'm/oyiga
      </span>


      <div className="flex justify-between items-center mt-3">
        <span className="font-bold">
          {item.price} so'm
        </span>

        <button className="bg-red-600 text-white p-2 rounded-xl">
          <ShoppingCart size={14} />
        </button>
      </div>
    </div>
  ))}
</div>










       {/* MAQOLALAR */}
<section className="space-y-6">
  <div className="flex items-center justify-between">
    <h2 className="text-3xl font-bold text-[#111827]">
      Maqolalar
    </h2>

    <button className="flex items-center gap-2 px-5 py-2 rounded-2xl bg-gray-100 hover:bg-gray-200 transition">
      Hammasini ko'rish
      <ChevronRight size={16} />
    </button>
  </div>

  {/* Tabs */}
  <div className="flex flex-wrap gap-3">
    {[
      "Hammasi",
      "Ilova",
      "Ma'lumotlar",
      "Dasturlar",
      "Maslahatlar",
      "Noutbuk",
      "Bulut",
      "Smartfon",
      "Kompyuter",
      "Yangiliklar",
      "Layfhak",
      "Internet",
      "Texnologiyalar",
      "AI",
    ].map((item, i) => (
      <button
        key={i}
        className={`px-5 py-2 rounded-full text-sm font-medium transition ${
          i === 0
            ? "bg-[#111827] text-white"
            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
        }`}
      >
        {item}
      </button>
    ))}
  </div>

  {/* Cards */}
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
    {[
      {
        image: "/images/q41.png",
        title: "Konditsionerni uy sharoitida qanday qilib tozalash kerak?",
        desc: "Ushbu qo'llanma sizga ichki detallarga zarar yetkazmasdan konditsionerni tozalashni ko'rsatadi.",
        views: 12,
        date: "11-06-2026",
      },
      {
        image: "/images/q42.png",
        title: "Yangilangan Apple Intelligence va Siri AI taqdim qilindi",
        desc: "Takomillashgan funksiyalar iPhone, iPad, Mac va Apple Vision qurilmalariga kelmoqda.",
        views: 1,
        date: "10-06-2026",
      },
      {
        image: "/images/q43.png",
        title: "Futbol tomosha qilish uchun televizorni qanday tanlash kerak?",
        desc: "To‘g‘ri televizor tanlashda nimalarga e'tibor berish kerakligini bilib oling.",
        views: 32,
        date: "10-06-2026",
      },
      {
        image: "/images/q44.png",
        title: "Vivo V70 Lite 5G smartfoni taqdim etildi",
        desc: "Qurilma 50 MP kamera va 6500 mA/h batareya bilan taqdim etildi.",
        views: 39,
        date: "10-06-2026",
      },
      {
        image: "/images/q45.png",
        title: "Telegram ilovasi yana Apple Watch uchun chiqarildi",
        desc: "Ilovani App Store orqali allaqachon yuklab olish mumkin.",
        views: 32,
        date: "09-06-2026",
      },
    ].map((item, index) => (
      <div
        key={index}
        className="group cursor-pointer"
      >
        <div className="overflow-hidden rounded-[28px] bg-[#f3f5f7]">
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-[170px] object-cover transition duration-500 group-hover:scale-105"
          />
        </div>

        <h3 className="mt-4 text-[15px] leading-7 font-bold text-[#111827] line-clamp-2 ">
          {item.title}
        </h3>

        <p className="mt-2 text-s text-gray-500 line-clamp-2">
          {item.desc}
        </p>

        <div className="flex items-center gap-4 mt-4 text-gray-500 text-sm">
          <span className="flex items-center gap-1">
            👁 {item.views}
          </span>

          <span className="flex items-center gap-1">
            📅 {item.date}
          </span>
        </div>
      </div>
    ))}
  </div>


  {/* OMMABOP BRENDLAR */}
<section className="space-y-6">
  <div className="flex items-center justify-between">
    <h2 className="text-[22px] font-bold text-[#111827]">
      Ommabop brendlar
    </h2>

    <button className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-gray-100 hover:bg-gray-200 transition font-medium">
      Barchasi
      <ChevronRight size={18} />
    </button>
  </div>

  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
    {Array.from({ length: 12 }).map((_, index) => (
      <div
        key={index}
        className="
          h-[110px]
          bg-white
          border
          border-[#d9d9df]
          rounded-[24px]
          flex
          items-center
          justify-center
          cursor-pointer
          transition-all
          duration-300
          hover:shadow-lg
          hover:-translate-y-1
        "
      >
        <img
          src={`/images/q${46 + index}.webp`}
          alt={`Brand ${index + 1}`}
          className="max-w-[170px] max-h-[60px] object-contain"
        />
      </div>
    ))}
  </div>
</section>


</section>



<section className="space-y-6">
  <h2 className="text-[25px] font-bold text-[#111827]">
    Nega aynan Mediapark?
  </h2>

  <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-5">
    {MEDIAPARK_ADVANTAGES.map((item, index) => (
      <div
        key={index}
        className="
          bg-white
          border
          border-[#d9d9df]
          rounded-[28px]
          p-6
          min-h-[230px]
          hover:shadow-lg
          transition-all
          duration-300
        "
      >
        <div className="w-12 h-12 rounded-2xl bg-[#fff2ef] flex items-center justify-center mb-5">
          <item.icon
            size={24}
            className="text-[#ff4d2d]"
            strokeWidth={2}
          />
        </div>

        <h3 className="text-[12px] font-bold text-[#111827] ">
          {item.title}
        </h3>

        <p className="text-[12px]  text-[#6b7280]">
          {item.desc}
        </p>
      </div>
    ))}
  </div>
</section>

      </main>


      <div className='ml-30 flex flex-row gap-2 '>
        <div className='w-90 '>
                    {/* Logo */}
          <Link href="/"  className="text-3xl font-black tracking-tight text-blue-950 flex items-center cursor-pointer select-none">
            MEDIA<span className="text-red-600">PARK</span>
          </Link>



      <h1 className='text-2xl  color black font-bold mt-10'>Sizning doʻkoningiz endi
         doimo yoningizda!</h1>


         <h1 className='text-s  text-gray-500 mt-3'>Smartfonlar, planshetlar va eng soʻnggi elektronika mahsulotlarini Mediapark ilovasida topishingiz mumkin.</h1>


         <div className='flex flex-row  mt-10 pb-20'>

        <img className='w-30 h-10 mt-5' src='/images/aap.png' />
        <img className='w-30 h-20' src='/images/pll.png' />
         <img className='w-30 h-16 mt-4' src='/images/jj.jpg' />
        </div>
        </div>


        <div>
          <img className='w-30 mt-70 ml-10 ' src='/images/arrrr.png'/>
        </div>

        <div>
          <img className='w-50 mt-25 mr-10' src='/images/qrr.png'/>
        </div>

        <div>
          <img className='w-170' src='/images/tell.webp'/>
        </div>
      </div>



      <div className="fixed bottom-6 right-6 z-50">

  {/* Telefon */}
  <div className="relative h-14">
    <a
      href="tel:+998712033333"
      className="group absolute right-0 top-0 h-14"
    >
      <div className="flex items-center bg-red-600 hover:bg-red-700 rounded-full shadow-xl h-14 overflow-hidden">
        
        <div className="w-14 h-14 flex items-center justify-center text-white shrink-0">
          <Phone size={20} />
        </div>

        <span
          className="
            text-white
            whitespace-nowrap
            w-0
            overflow-hidden
            group-hover:w-44
            transition-all
            duration-500
            font-semibold
            flex items-center
          "
        >
          +998 (71) 203-33-33
        </span>

      </div>
    </a>
  </div>

  {/* Tepaga chiqish */}
  <button
    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    className="
      mt-2
      w-14
      h-14
      bg-gray-200
      hover:bg-gray-300
      rounded-full
      shadow-md
      flex
      items-center
      justify-center
      font-bold
    "
  >
    ▲
  </button>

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
    </div>
  );
}







