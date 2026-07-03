"use client";
import Link from "next/link";
import React, { useState, useEffect, useRef } from 'react';
import { HeartHandshake, TrendingUp, Compass, ChevronLeft, ChevronRight, Phone, Clock, MapPin } from 'lucide-react';

// Tillarga mos tarjimalar obyekti
const translations = {
  uz: {
    logoPark: "PARK",
    discountTag: "12-13 IYUL",
    discountTitle: "CHEGIRMALAR FAQAT 2 KUN",
    discountDesc: "Katta hajmdagi maishiy texnika va elektronika mahsulotlariga maxsus narxlar.",
    comfortTitle: "Biz siz uchun qulaylik yaratamiz!",
    comfortDesc: "Biz 2015-yilda Oʻzbekistonda eng keng turdagi mahsulotlarni taklif qiluvchi birinchi doʻkonlar tarmogʻi sifatida ochildik.",
    aboutTitle: "Biz haqimizda",
    aboutDesc: "Mediapark - maishiy texnika sohasida Oʻzbekistonning yetakchi doʻkonlar tarmogʻi hisoblanadi. U 2015-yilda Oʻzbekistondagi birinchi doʻkonlar tarmogʻi sifatida oʻz faoliyatini boshlagan. Kompaniyamiz bugungacha millionlab yurtdoshlarimizga sifatli va hamyonbop mahsulotlarni yetkazib bergan va bu ishda davom etmoqda. Bizning 38 ta filialimiz mavjud boʻlib, ular orqali doimiy oflayn va onlayn savdolar yoʻlga qoʻyilgan.Kompaniyamizning shiori - ishonchlilik, qulaylik va yetakchilik. Biz maishiy texnika va elektronika sohasida insonlarga chin hamkor boʻla olamiz. Biz mijozlarimiz va hamkorlarimizga maishiy texnika va elektronikaning keng assortimentini taqdim etamiz. Doʻkonlarimizda 200 dan ortiq brendlar tomonidan ishlab chiqarilgan 21 000 dan ortiq turdagi tovarlar mavjud.Kompaniyamiz oʻz oldiga biznesni rivojlantirish bilan birga mijozlarga sifatli mahsulot yetkazib berish va ular uchun qulay muhitni yaratish maqsadlarini qoʻygan.",
    valuesTitle: "Qadriyatlar",
    awardsTitle: "Mukofotlar",
    seeAllBtn: "Barchasini ko'rish",
    partnersTitle: "Biz 40 dan ortiq top kompaniyalar bilan hamkorlik qilamiz.",
    formTitle: "Savollar. Takliflar. Shikoyatlar",
    formSubtitle: "Bizga yozing. Biz sizning xabaringizni qabul qilishdan xursand bo'lamiz.",
    phoneLabel: "Telefon (09:00 dan 21:00 gacha)",
    workTimeLabel: "Ish vaqti:",
    workTimeValue: "Dsh-Yak: 09:00 - 21:00",
    addressLabel: "Ofis manzili",
    addressValue: "Toshkent shahar, Shayxontohur tumani, Qoratosh 11A.",
    inputName: "Ism",
    inputNamePlaceholder: "Ismingizni kiriting",
    inputPhone: "Telefon",
    inputMessage: "Xabar",
    inputMessagePlaceholder: "Xabaringizni yozing...",
    privacyLabel: "Rozilik bildirasizmi Maxfiylik siyosatiga",
    submitBtn: "Yuborish",
    footerSubtitle: "Savollaringiz bo‘lsa, javob berishga tayyormiz!",
    footerWorkDays: "Har kuni : 09:00 - 21:00",
    paymentMethods: "To'lov usullari",
    menuInfo: "Maʼlumot",
    menuServices: "Xizmatlar",
    menuClients: "Mijozlar uchun",
    footerRights: "© 2026 MediaPark. Barcha huquqlar himoyalangan.",
    alertSuccess: "Xabar yuborildi!",
    stats: [
      { value: "10 yil", desc: "Siz ishonishingiz mumkin bo'lgan tajriba" },
      { value: "35 ta", desc: "butun mamlakat bo'ylab savdo nuqtalari." },
      { value: "200+", desc: "Siz ishonadigan brend mahsulotlari va xizmatlar" },
      { value: "38 900 m²", desc: "Do'konlarning umumiy maydoni" }
    ],
    values: [
      {
        title: "Qulaylikka intilish",
        desc: "Biz har bir kichik detalda sizning qulayligingiz haqida qayg'uramiz. Mediapark siz va oilangiz uchun turli xil mahsulotlarni taqdim etadi. Xarid qilgan mahsulotingiz sizga uzoq vaqt davomida va ishonchli xizmat qilishi uchun tovarlarning sifatiga alohida e'tibor qaratamiz. Do'konlarimiz esa xarid qilish paytida o'zingizni qulay his qilishingiz uchun yaratilgan va jamoamiz har doim sizga yordam berishga tayyor."
      },
      {
        title: "Doimiy o'sish (Sifat ma'nosida yaxshirog'iga intilish)",
        desc: "Xodimlarimiz — bizning boyligimiz. Har bir jamoamiz a'zosi kompaniyamiz muvaffaqiyatining asosini tashkil etishiga alohida o'ringa ega. Mediaparkning har bir xodimi yuqori darajadagi professionallik va o'z ishiga ishtiyoq yondashadi. Mediapark jamoasi mijozlarning ehtiyojlarini aniqlash hamda talablariga mos mahsulotlarni taklif qilish uchun tez va sifatli xizmat ko'rsatishadi."
      },
      {
        title: "Qiziquvchanlik",
        desc: "Bu qadriyat bizga bozorni doimiy ravishda o'rganish, mijozlar ehtiyojlarini tahlil qilish, va ularning talablariga eng mos keladigan mahsulotlarni taklif qilish imkonini beradi. Bu orqali biz doimiy ravishda o'sib boramiz va mijozlarimizga faqat yangi va eng yaxshi mahsulotlarni taklif qilamiz."
      }
    ],
    awards: [
      { id: 1, title: "“BREND 2021” mukofoti", desc: "“Chakana savdo. Maishiy texnika do'konlari” nominatsiyasi g'olibi", year: "2021" },
      { id: 2, title: "“TAF! 2022” mukofoti", desc: "“Milliy qadriyatlardan foydalanilgan kampaniya” nominatsiyasi", year: "2022" },
      { id: 3, title: "“Brend 2019” mukofoti", desc: "“Iste'molchilar tanlovi” nominatsiyasi g'olibi", year: "2019" },
      { id: 4, title: "“BREND 2021” mukofoti", desc: "“Chakana savdo. Maishiy texnika do'konlari” nominatsiyasi g'olibi", year: "2021" },
      { id: 5, title: "“TAF! 2022” mukofoti", desc: "“Milliy qadriyatlardan foydalanilgan kampaniya” nominatsiyasi", year: "2022" },
      { id: 6, title: "“Brend 2019” mukofoti", desc: "“Iste'molchilar tanlovi” nominatsiyasi g'olibi", year: "2019" }
    ],
    footerMenuLinks: {
      info: ["Biz haqimizda", "Kafolat", "Aksiya", "Bizning doʻkonlarimiz"],
      services: ["To'lov usullari", "Ommaviy to'lovlarda", "Hamkorlik", "Qaytarish tartibi"],
      clients: ["Yetkazib berish", "Biz bilan bogʻlaning", "Servis center", "Izoh qoldirish", "Vakansiyalar"]
    }
  },
  ru: {
    logoPark: "PARK",
    discountTag: "12-13 ИЮЛЯ",
    discountTitle: "СКИДКИ ТОЛЬКО 2 ДНЯ",
    discountDesc: "Специальные цены на крупную бытовую технику и электронику.",
    comfortTitle: "Мы создаем уют для вас!",
    comfortDesc: "В 2015 году мы открылись как первая сеть магазинов в Узбекистане, предлагающая самый широкий ассортимент товаров.",
    aboutTitle: "О нас",
    aboutDesc: "Mediapark — ведущая сеть магазинов бытовой техники в Узбекистане. Она начала свою деятельность в 2015 году как первая сеть гипермаркетов в стране. Наша компания доставила качественную и доступную продукцию миллионам соотечественников и продолжает эту работу. У нас имеется 38 филиалов, через которые налажены постоянные офлайн- и онлайн-продажи. Девиз нашей компании — надежность, удобство и лидерство. Мы являемся настоящим партнером для людей в сфере бытовой техники и электроники. Мы предлагаем нашим клиентам и партнерам широкий ассортимент бытовой техники и электроники. В наших магазинах представлено более 21 000 наименований товаров от более чем 200 брендов. Наша компания ставит перед собой цели не только развивать бизнес, но и поставлять клиентам качественную продукцию и создавать для них комфортную среду.",
    valuesTitle: "Ценности",
    awardsTitle: "Награды",
    seeAllBtn: "Показать все",
    partnersTitle: "Мы сотрудничаем с более чем 40 топовыми компаниями.",
    formTitle: "Вопросы. Предложения. Жалобы",
    formSubtitle: "Напишите нам. Мы будем рады получить ваше сообщение.",
    phoneLabel: "Телефон (с 09:00 до 21:00)",
    workTimeLabel: "Рабочее время:",
    workTimeValue: "Пн-Вс: 09:00 - 21:00",
    addressLabel: "Адрес офиса",
    addressValue: "город Ташкент, Шайхантахурский район, Караташ 11А.",
    inputName: "Имя",
    inputNamePlaceholder: "Введите ваше имя",
    inputPhone: "Телефон",
    inputMessage: "Сообщение",
    inputMessagePlaceholder: "Напишите ваше сообщение...",
    privacyLabel: "Согласны ли вы с политикой конфиденциальности",
    submitBtn: "Отправить",
    footerSubtitle: "Если у вас есть вопросы, мы готовы ответить!",
    footerWorkDays: "Ежедневно : 09:00 - 21:00",
    paymentMethods: "Способы оплаты",
    menuInfo: "Информация",
    menuServices: "Услуги",
    menuClients: "Клиентам",
    footerRights: "© 2026 MediaPark. Все права защищены.",
    alertSuccess: "Сообщение отправлено!",
    stats: [
      { value: "10 лет", desc: "Опыт, которому вы можете доверять" },
      { value: "35", desc: "точек продаж по всей стране." },
      { value: "200+", desc: "Брендовые продукты и услуги, которым вы доверяете" },
      { value: "38 900 м²", desc: "Общая площадь магазинов" }
    ],
    values: [
      {
        title: "Стремление к комфорту",
        desc: "Мы заботимся о вашем комфорте в каждой мелочи. Mediapark предлагает разнообразную продукцию для вас и вашей семьи. Мы уделяем особое внимание качеству товаров, чтобы приобретенный вами товар служил вам долго и надежно. Наши магазины созданы для того, чтобы вы чувствовали себя комфортно во время покупок, а наша команда всегда готова помочь вам."
      },
      {
        title: "Постоянный рост (Стремление к лучшему в качестве)",
        desc: "Наши сотрудники — наше богатство. Каждый член нашей команды играет особую роль в успехе нашей компании. Каждый сотрудник Mediapark подходит к своей работе с высоким профессионализмом и страстью. Команда Mediapark обеспечивает быстрое и качественное обслуживание для выявления потребностей клиентов и предложения продуктов, соответствующих их требованиям."
      },
      {
        title: "Любознательность",
        desc: "Эта ценность позволяет нам постоянно изучать рынок, анализировать потребности клиентов и предлагать продукты, которые наилучшим образом соответствуют их требованиям. Благодаря этому мы постоянно растем и предлагаем нашим клиентам только новые и лучшие продукты."
      }
    ],
    awards: [
      { id: 1, title: "Премия «БРЕНД 2021»", desc: "Победитель в номинации «Розничная торговля. Магазины бытовой техники»", year: "2021" },
      { id: 2, title: "Премия «TAF! 2022»", desc: "Номинация «Кампания с использованием национальных ценностей»", year: "2022" },
      { id: 3, title: "Премия «Бренд 2019»", desc: "Победитель в номинации «Выбор потребителей»", year: "2019" },
      { id: 4, title: "Премия «БРЕНД 2021»", desc: "Победитель в номинации «Розничная торговля. Магазины бытовой техники»", year: "2021" },
      { id: 5, title: "Премия «TAF! 2022»", desc: "Номинация «Кампания с использованием национальных ценностей»", year: "2022" },
      { id: 6, title: "Премия «Бренд 2019»", desc: "Победитель в номинации «Выбор потребителей»", year: "2019" }
    ],
    footerMenuLinks: {
      info: ["О нас", "Гарантия", "Акции", "Наши магазины"],
      services: ["Способы оплаты", "Массовые платежи", "Сотрудничество", "Порядок возврата"],
      clients: ["Доставка", "Связаться с нами", "Сервисный центр", "Оставить отзыв", "Вакансии"]
    }
  }
};

export default function AboutPage() {
  const [lang, setLang] = useState('uz');
  const scrollRef = useRef(null);
  const [showLeftBtn, setShowLeftBtn] = useState(false);
  const [showRightBtn, setShowRightBtn] = useState(true);
  const [formData, setFormData] = useState({ name: '', phone: '+998', message: '', privacy: true });

  // Joriy tilga mos matnlarni ajratib olish
  const t = translations[lang];

  const icons = [
    <HeartHandshake size={32} className="text-[#e11d48]" />,
    <TrendingUp size={32} className="text-[#e11d48]" />,
    <Compass size={32} className="text-[#e11d48]" />
  ];

  const brands = [
    { id: 1, img: "/images/q46.webp", name: "LG" },
    { id: 2, img: "/images/q47.webp", name: "Artel" },
    { id: 3, img: "/images/q48.webp", name: "Apple" },
    { id: 4, img: "/images/q49.webp", name: "DeLonghi" },
    { id: 5, img: "/images/q50.webp", name: "Tefal" },
    { id: 6, img: "/images/q51.webp", name: "Dyson" },
    { id: 8, img: "/images/q53.webp", name: "Samsung" },
    { id: 9, img: "/images/q54.webp", name: "Bosch" },
    { id: 10, img: "/images/q55.webp", name: "Xiaomi" },
    { id: 11, img: "/images/q56.webp", name: "Huawei" },
    { id: 12, img: "/images/q57.webp", name: "Sony" },
  ];

  const awardsImages = [
    "/images/q61.png",
    "/images/q62.png",
    "/images/q65.png",
    "/images/q64.png",
    "/images/q63.png",
    "/images/q66.png"
  ];

  const checkScrollPosition = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setShowLeftBtn(scrollLeft > 5);
      setShowRightBtn(scrollLeft + clientWidth < scrollWidth - 10);
    }
  };

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { clientWidth } = scrollRef.current;
      const scrollAmount = direction === 'left' ? -clientWidth / 2 : clientWidth / 2;
      
      scrollRef.current.scrollBy({
        left: scrollAmount,
        behavior: 'smooth'
      });

      setTimeout(checkScrollPosition, 400);
    }
  };

  

  const handleFormSubmit = (e) => {
    e.preventDefault();
    alert(`${t.alertSuccess}\n${t.inputName}: ${formData.name}\n${t.inputPhone}: ${formData.phone}`);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      checkScrollPosition();
    }, 500);

    window.addEventListener('resize', checkScrollPosition);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', checkScrollPosition);
    };
  }, []);

  return (
    <>
      {/* 1. Qahramon (Hero) Bo'limi */}
      <section
        className="relative h-screen bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/q59.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 flex items-center justify-between px-10 py-6">
          <Link href="/">
  <div className="text-xl font-black tracking-tight text-white flex items-center cursor-pointer select-none ml-65">
    MEDIA<span className="text-white">{t.logoPark}</span>
  </div>
</Link>
          <div className="inline-flex items-center bg-white/20 backdrop-blur-md p-1 rounded-xl border border-white/10 mr-65 select-none">
            <button
              onClick={() => setLang('ru')}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold tracking-wide transition-all duration-200 ${
                lang === 'ru' ? 'bg-white text-gray-900 shadow-md' : 'text-white/80 hover:text-white hover:bg-white/10'
              }`}
            >
              Ру
            </button>
            <button
              onClick={() => setLang('uz')}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold tracking-wide transition-all duration-200 ${
                lang === 'uz' ? 'bg-white text-gray-900 shadow-md' : 'text-white/80 hover:text-white hover:bg-white/10'
              }`}
            >
              O'z
            </button>
          </div>
        </div>
      </section>

      {/* 2. Biz Haqimizda Bo'limi */}
      <section className="bg-white py-12 px-10 items-center pl-80">
        <div>
          <h1 className="text-3xl font-bold text-black">{t.comfortTitle}</h1>
          <p className='text-small text-black mt-5'>{t.comfortDesc}</p>
          <h1 className="text-3xl font-bold text-black mt-5">{t.aboutTitle}</h1>
          <p className='font-small text-gray-600 mt-5 w-220'>{t.aboutDesc}</p>
        </div>

        {/* Statistika Kartalari */}
        <div className="max-w-7xl mx-auto mt-20 block">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pr-80">
            {t.stats.map((item, index) => (
              <div 
                key={index} 
                className="bg-white border border-gray-300 rounded-2xl p-7 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-center min-h-[160px]"
              >
                <h3 className="text-[22px] font-black text-gray-950 tracking-tight mb-3">{item.value}</h3>
                <p className="text-xs text-gray-500 font-medium leading-relaxed max-w-[220px]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <img className='pr-80 rounded-2xl mt-15' src='/images/q60.png' alt="mediapark"/>
        </div>

        {/* Qadriyatlar */}
        <div className="pr-80">
          <h2 className="text-2xl md:text-3xl font-black text-center text-gray-950 tracking-tight mb-12 mt-15">{t.valuesTitle}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {t.values.map((item, index) => (
              <div 
                key={index} 
                className="bg-white border border-gray-100 rounded-3xl p-8 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col items-center text-center group"
              >
                <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-105">
                  {icons[index]}
                </div>
                <h3 className="text-lg font-bold text-gray-950 mb-4 px-2 leading-snug min-h-[56px] flex items-center justify-center">{item.title}</h3>
                <p className="text-xs text-gray-500 font-normal leading-relaxed text-justify md:text-center tracking-normal">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Mukofotlar */}
        <div className="max-w-7xl mx-auto pr-80 mt-20">
          <h1 className="text-3xl font-bold text-black text-center mb-10">{t.awardsTitle}</h1>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {t.awards.map((item, index) => (
              <div key={item.id} className="flex flex-col group cursor-pointer">
                <div className="w-full h-52 bg-slate-50 border border-gray-100 rounded-2xl overflow-hidden mb-4 transition-all duration-300 group-hover:shadow-md">
                  <img src={awardsImages[index] || "/images/q61.png"} alt={item.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <h3 className="text-base font-black text-gray-950 mb-1.5 tracking-tight group-hover:text-red-600 transition-colors">{item.title}</h3>
                <p className="text-xs text-gray-500 font-normal leading-relaxed max-w-[320px]">{item.desc}</p>
                <span className="text-[11px] text-gray-400 font-medium mt-1">{item.year}</span>
              </div>
            ))}
          </div>
          <button className='bg-red-500 text-white p-2 rounded-xl mt-15 ml-80 w-50 text-center block'>{t.seeAllBtn}</button>
        </div>
      </section>

      {/* 3. Jamoa va Brendlar Bo'limi */}
      <section className="bg-white pb-16">
        <div>
          <img src='/images/q67.png' className='w-full h-100 object-cover' alt="team"/>
        </div>

        <div className='bg-white text-black py-10'>
          <h1 className='text-black text-xl font-bold text-center'>{t.partnersTitle}</h1>
        </div>

        {/* BRENDLAR SLIDERI */}
        <div className="max-w-6xl mx-auto relative px-12 group select-none">
          {showLeftBtn && (
            <button
              onClick={() => scroll('left')}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-30 w-10 h-10 bg-white border border-gray-300 rounded-full flex items-center justify-center shadow-lg hover:bg-gray-50 transition-all active:scale-95"
            >
              <ChevronLeft size={20} className="text-gray-700 stroke-[2.5]" />
            </button>
          )}

          <div
            ref={scrollRef}
            className="flex items-center space-x-12 overflow-hidden scroll-smooth py-4 bg-white"
          >
            {brands.map((brand) => (
              <div
                key={brand.id}
                className="flex-shrink-0 w-32 h-16 bg-white rounded-xl flex items-center justify-center filter grayscale opacity-75 hover:grayscale-0 hover:opacity-100 transition-all duration-300 cursor-pointer"
              >
                <img
                  src={brand.img}
                  alt={brand.name}
                  className="max-w-full max-h-full object-contain bg-white"
                />
              </div>
            ))}
          </div>

          {showRightBtn && (
            <button
              onClick={() => scroll('right')}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-30 w-10 h-10 bg-white border border-gray-300 rounded-full flex items-center justify-center shadow-lg hover:bg-gray-50 transition-all active:scale-95"
            >
              <ChevronRight size={20} className="text-gray-700 stroke-[2.5]" />
            </button>
          )}
        </div>

        <div className="flex flex-row gap-20 ml-40 items-center mt-20">
          {/* Chap tomon: Ma'lumotlar */}
          <div className="lg:col-span-6 space-y-6 mb-49">
            <div>
              <h2 className="text-3xl font-black tracking-tight text-gray-900 mb-2">{t.formTitle}</h2>
              <p className="text-sm text-gray-500">{t.formSubtitle}</p>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 border border-gray-200 rounded-full flex items-center justify-center text-red-500 bg-white">
                  <Phone size={18} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-900">{t.phoneLabel}</h4>
                  <p className="text-xs text-gray-500">+998 71 203-33-33</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 border border-gray-200 rounded-full flex items-center justify-center text-red-500 bg-white">
                  <Clock size={18} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-900">{t.workTimeLabel}</h4>
                  <p className="text-xs text-gray-500">{t.workTimeValue}</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 border border-gray-200 rounded-full flex items-center justify-center text-red-500 bg-white">
                  <MapPin size={18} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-900">{t.addressLabel}</h4>
                  <p className="text-xs text-gray-500">{t.addressValue}</p>
                </div>
              </div>
            </div>
          </div>

          {/* O'ng tomon: Interaktiv Inputlar Formasi */}
          <div className="lg:col-span-6 bg-white border border-gray-100 w-150 rounded-2xl p-8 shadow-sm">
            <form onSubmit={handleFormSubmit} className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">{t.inputName} <span className="text-red-500">*</span></label>
                <input 
                  type="text" 
                  required
                  placeholder={t.inputNamePlaceholder}
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-white text-gray-900 border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-red-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">{t.inputPhone} <span className="text-red-500">*</span></label>
                <input 
                  type="text" 
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full bg-white text-gray-900 border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-red-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">{t.inputMessage} <span className="text-red-500">*</span></label>
                <textarea 
                  rows={4}
                  required
                  placeholder={t.inputMessagePlaceholder}
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full bg-white text-gray-900 border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-red-500 transition-colors resize-none"
                ></textarea>
              </div>

              <div className="flex items-center space-x-2">
                <input 
                  type="checkbox" 
                  id="privacy"
                  checked={formData.privacy}
                  onChange={(e) => setFormData({...formData, privacy: e.target.checked})}
                  className="rounded text-red-500 focus:ring-red-500"
                />
                <label htmlFor="privacy" className="text-xs font-bold text-blue-900 cursor-pointer select-none">
                  {t.privacyLabel}
                </label>
              </div>

              <button 
                type="submit" 
                className="w-full bg-[#d32f2f] hover:bg-red-700 text-white text-sm font-bold py-3 rounded-lg transition-colors shadow-sm"
              >
                {t.submitBtn}
              </button>
            </form>
          </div>
        </div>

        {/* Footer */}
        <footer className="bg-[#111827] text-white mt-25 ">
          <div className="max-w-7xl mx-auto px-6 py-14">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
              {/* 1. Contact */}
              <div>
                <div className="text-xl font-black mb-6">
                  MEDIA<span className="text-red-500">{t.logoPark}</span>
                </div>
                <h3 className="text-sm font-bold mb-4">{t.footerSubtitle}</h3>
                <a href="tel:+998712033333" className="text-xl font-bold hover:text-red-500 transition">
                  +998 71 203 33 33
                </a>
                <div className="mt-6">
                  <p className="text-gray-400 mb-1">{t.workTimeLabel}</p>
                  <p>{t.footerWorkDays}</p> 
                </div>
              </div>

              {/* 2. Payment Cards */}
              <div>
                <h3 className="text-lg font-bold mb-5">{t.paymentMethods}</h3>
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
                <h3 className="text-lg font-bold mb-5">{t.menuInfo}</h3>
                <ul className="space-y-3 text-gray-300">
                  {t.footerMenuLinks.info.map((link, idx) => (
                    <li key={idx} className="hover:text-white cursor-pointer">{link}</li>
                  ))}
                </ul>
              </div>

              {/* 4. Services */}
              <div>
                <h3 className="text-lg font-bold mb-5">{t.menuServices}</h3>
                <ul className="space-y-3 text-gray-300">
                  {t.footerMenuLinks.services.map((link, idx) => (
                    <li key={idx} className="hover:text-white cursor-pointer">{link}</li>
                  ))}
                </ul>
              </div>

              {/* 5. Clients */}
              <div>
                <h3 className="text-lg font-bold mb-5">{t.menuClients}</h3>
                <ul className="space-y-3 text-gray-300">
                  {t.footerMenuLinks.clients.map((link, idx) => (
                    <li key={idx} className="hover:text-white cursor-pointer">{link}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Bottom */}
            <div className="border-t border-white/10 mt-12 pt-6 text-center">
              <p className="text-gray-400 text-sm">{t.footerRights}</p>
            </div>
          </div>
        </footer>
      </section>
    </>
  );
}