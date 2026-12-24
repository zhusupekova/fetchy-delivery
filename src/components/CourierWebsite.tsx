import React, {useRef, useState} from 'react';
import {
  Bike,
  Car,
  CheckCircle2,
  Clock,
  Footprints,
  Minus,
  Plus,
  Smartphone,
  Wallet,
  Zap,
} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';

const COURIER_HERO_IMG = import.meta.env.BASE_URL + 'src/assets/images/courier_hero_delivery_1797267051270.jpg';

type Lang = 'ru' | 'en';
type DeliveryMethod = 'foot' | 'bike' | 'car';

const CITY_PRESETS_RU = ['Бишкек', 'Ош', 'Кант', 'Токмок', 'Нарын'];
const CITY_PRESETS_EN = ['Bishkek', 'Osh', 'Kant', 'Tokmok', 'Naryn'];

const COPY = {
  ru: {
    homeBtn: 'главная',
    navBenefits: 'Преимущества',
    navMethods: 'Доставка',
    navCalc: 'Доход',
    navFaq: 'FAQ',
    cabinetBtn: 'Кабинет курьера',
    becomeBtn: 'Стать курьером',
    heroTitle: 'Работайте курьером, когда вам удобно',
    heroSub:
      'Получайте стабильный доход, доставляя заказы в своем городе. Нужен только смартфон и желание!',
    heroProof: ['До 35 000 сом/нед', 'Ежедневные выплаты', 'Старт за 1 день'],
    heroCta: 'Заполнить анкету',
    whyTitle: 'Почему выбирают нас',
    features: [
      {
        title: 'Свободный график',
        desc: 'Работайте в любое время. Вы сами решаете, когда выходить на линию.',
        icon: Clock,
      },
      {
        title: 'Стабильный доход',
        desc: 'Зарабатывайте до 35 000 сом в неделю. Ваш доход зависит только от вас.',
        icon: Wallet,
      },
      {
        title: 'Быстрый старт',
        desc: 'Простая онлайн-регистрация. Начните доставлять уже на следующий день.',
        icon: Zap,
      },
      {
        title: 'Удобное приложение',
        desc: 'Получайте заказы, стройте маршруты и отслеживайте доход в нашем приложении.',
        icon: Smartphone,
      },
    ],
    methodTitle: 'Выберите свой способ доставки',
    methods: {
      foot: {
        tab: 'Пешком',
        title: 'Пеший курьер',
        rate: 'до 850 сом/час',
        desc: 'Идеальный вариант для работы в центре города. Не нужны расходы на транспорт, а заказы всегда рядом. Отличный способ поддерживать себя в форме и зарабатывать!',
      },
      bike: {
        tab: 'На велосипеде',
        title: 'Велокурьер',
        rate: 'до 950 сом/час',
        desc: 'Высокая скорость передвижения по городским маршрутам. Доставляйте больше заказов в час пик и увеличивайте свой недельный доход.',
      },
      car: {
        tab: 'На авто',
        title: 'Автокурьер',
        rate: 'до 1 050 сом/час',
        desc: 'Выполняйте крупные и дальние заказы по всему городу в любую погоду. Повышенный тариф и комфортные поездки за рулем.',
      },
    },
    calcTitle: 'Рассчитайте свой доход',
    calcSub: 'Передвигайте ползунок, чтобы узнать примерный доход в неделю.',
    hoursLabel: 'Часов в неделю:',
    approxLabel: 'Ваш примерный доход:',
    perWeek: 'сом/неделю',
    baseLabel: 'За заказы',
    bonusLabel: 'Бонусы',
    tipsLabel: 'Чаевые',
    reviewsTitle: 'Что говорят наши курьеры',
    reviews: [
      {
        quote:
          '"Очень удобно совмещать с учебой. Работаю, когда есть свободное время, и деньги получаю каждый день. Рекомендую!"',
        author: '- Азамат, 20 лет · Велокурьер',
      },
      {
        quote:
          '"Сначала сомневалась, но уже через неделю поняла, что это отличная подработка. На велосипеде по городу — одно удовольствие!"',
        author: '- Елена, 28 лет · Велокурьер',
      },
      {
        quote:
          '"Работаю на машине, беру большие заказы. Доход стабильный, приложение понятное. Главное — сам себе начальник."',
        author: '- Руслан, 35 лет · Автокурьер',
      },
    ],
    faqTitle: 'Часто задаваемые вопросы',
    faqs: [
      {
        q: 'Сколько я смогу зарабатывать?',
        a: 'В среднем курьеры зарабатывают от 15 000 до 35 000 сом в неделю в зависимости от количества часов и способа доставки. Плюс 100% чаевых остаются у вас.',
      },
      {
        q: 'Что нужно для начала работы?',
        a: 'Нужен смартфон на iOS или Android, паспорт и заполненная онлайн-анкета. Выйти на первую смену можно уже на следующий день.',
      },
      {
        q: 'Нужна ли специальная форма или сумка?',
        a: 'Мы бесплатно выдаем фирменную термосумку после короткого онлайн-инструктажа. Форма свободная, главное — опрятный вид.',
      },
      {
        q: 'Как я буду получать оплату?',
        a: 'Выплаты доступны каждый день через личный кабинет курьера на банковскую карту Visa или Elcard в течение 10 минут.',
      },
    ],
    formTitle: 'Присоединяйтесь к команде!',
    formSub: 'Оставьте заявку, и мы свяжемся с вами в ближайшее время.',
    firstName: 'Имя',
    lastName: 'Фамилия',
    phone: 'Номер телефона',
    city: 'Город',
    transportLabel: 'Формат доставки',
    consentPrefix: 'Я согласен с ',
    consentLink: 'условиями обработки персональных данных',
    submitBtn: 'Отправить заявку',
    phoneError: 'Введите корректный номер телефона (минимум 9 цифр)',
    successTitle: 'Заявка отправлена!',
    successSub: 'Мы свяжемся с вами в течение 15 минут. Ваш профиль курьера уже активирован в демо-кабинете.',
    openDashboardBtn: 'Открыть кабинет курьера',
    rights: '© 2025 Delivery App. Все права защищены.',
  },
  en: {
    homeBtn: 'Home',
    navBenefits: 'Benefits',
    navMethods: 'Delivery',
    navCalc: 'Income',
    navFaq: 'FAQ',
    cabinetBtn: 'Courier Panel',
    becomeBtn: 'Become a courier',
    heroTitle: 'Work as a courier whenever you want',
    heroSub:
      'Get a stable income, delivering orders in your city. All you need is a smartphone and a desire!',
    heroProof: ['Up to 35,000 SOM/week', 'Daily instant payouts', 'Start next day'],
    heroCta: 'Fill out the form',
    whyTitle: 'Why Choose Us',
    features: [
      {
        title: 'Flexible Schedule',
        desc: 'Work anytime. You decide when to go online.',
        icon: Clock,
      },
      {
        title: 'Stable Income',
        desc: 'Earn up to 35,000 SOM per week. Your income depends only on you.',
        icon: Wallet,
      },
      {
        title: 'Quick Start',
        desc: 'Simple online registration. Start delivering the very next day.',
        icon: Zap,
      },
      {
        title: 'Convenient App',
        desc: 'Get orders, build routes, and track your income in our app.',
        icon: Smartphone,
      },
    ],
    methodTitle: 'Choose Your Delivery Method',
    methods: {
      foot: {
        tab: 'On Foot',
        title: 'Walker',
        rate: 'up to 850 SOM/hr',
        desc: 'The perfect option for working in the city center. No transport costs, and orders are always nearby. A great way to stay in shape and earn!',
      },
      bike: {
        tab: 'By Bicycle',
        title: 'Cyclist',
        rate: 'up to 950 SOM/hr',
        desc: 'Move quickly across city streets and parks. Deliver more orders during peak hours and boost your weekly earnings.',
      },
      car: {
        tab: 'By Car',
        title: 'Driver',
        rate: 'up to 1,050 SOM/hr',
        desc: 'Accept larger and long-distance orders across the city in any weather with higher payouts and full comfort.',
      },
    },
    calcTitle: 'Calculate Your Income',
    calcSub: 'Move the slider to see your approximate weekly income.',
    hoursLabel: 'Hours per week:',
    approxLabel: 'Your approximate income:',
    perWeek: 'SOM/week',
    baseLabel: 'Orders',
    bonusLabel: 'Bonuses',
    tipsLabel: 'Tips',
    reviewsTitle: 'What Our Couriers Say',
    reviews: [
      {
        quote:
          '"Very convenient to combine with my studies. I work when I have free time and get paid every day. I recommend it!"',
        author: '- Azamat, 20 years old · Cyclist',
      },
      {
        quote:
          '"I was skeptical at first, but after a week I realized it\'s a great side job. Cycling through the city is a pleasure!"',
        author: '- Elena, 28 years old · Cyclist',
      },
      {
        quote:
          '"I work with my car, taking large orders. The income is stable, the app is clear. The main thing is I\'m my own boss."',
        author: '- Ruslan, 35 years old · Driver',
      },
    ],
    faqTitle: 'Frequently Asked Questions',
    faqs: [
      {
        q: 'How much can I earn?',
        a: 'Couriers earn between 15,000 and 35,000 SOM per week on average depending on hours and delivery mode, plus 100% of tips.',
      },
      {
        q: 'What do I need to get started?',
        a: 'A smartphone (iOS or Android), an ID card, and completing the short online form below.',
      },
      {
        q: 'Do I need a special uniform or bag?',
        a: 'We provide a free insulated thermal delivery bag after quick onboarding.',
      },
      {
        q: 'How will I get paid?',
        a: 'Instant daily payouts are available right from your Courier Dashboard to your bank card.',
      },
    ],
    formTitle: 'Join Our Team!',
    formSub: 'Leave an application and we will contact you shortly.',
    firstName: 'First Name',
    lastName: 'Last Name',
    phone: 'Phone Number',
    city: 'City',
    transportLabel: 'Delivery Mode',
    consentPrefix: 'I agree to the ',
    consentLink: 'personal data processing terms',
    submitBtn: 'Submit Application',
    phoneError: 'Please enter a valid phone number (at least 9 digits)',
    successTitle: 'Application Submitted!',
    successSub: 'We will contact you shortly. Your courier profile is ready inside the dashboard.',
    openDashboardBtn: 'Open Courier Dashboard',
    rights: '© 2025 Delivery App. All rights reserved.',
  },
};

export function CourierWebsite({
  onOpenDashboard,
  onRegisterCourier,
  forceMobilePreview = false,
}: {
  onOpenDashboard: () => void;
  onRegisterCourier?: (name: string, city: string, vehicle?: DeliveryMethod) => void;
  forceMobilePreview?: boolean;
}) {
  const [lang, setLang] = useState<Lang>('ru');
  const [method, setMethod] = useState<DeliveryMethod>('foot');
  const [hours, setHours] = useState(20);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Бишкек');
  const [agreed, setAgreed] = useState(false);
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const benefitsRef = useRef<HTMLElement>(null);
  const methodsRef = useRef<HTMLElement>(null);
  const calcRef = useRef<HTMLElement>(null);
  const faqRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLElement>(null);

  const t = COPY[lang];
  const cityPresets = lang === 'ru' ? CITY_PRESETS_RU : CITY_PRESETS_EN;
  const hourlyRate = method === 'car' ? 1050 : method === 'bike' ? 950 : 850;
  const weeklyIncome = hours * hourlyRate;
  const basePay = Math.round(weeklyIncome * 0.78);
  const bonusPay = Math.round(weeklyIncome * 0.08);
  const tipsPay = weeklyIncome - basePay - bonusPay;

  const scrollToTop = () => {
    if (forceMobilePreview && containerRef.current) {
      containerRef.current.scrollTo({top: 0, behavior: 'smooth'});
    } else {
      topRef.current?.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  const scrollToSection = (ref: React.RefObject<HTMLElement | null>) => {
    ref.current?.scrollIntoView({behavior: 'smooth', block: 'start'});
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 9) {
      setFormError(t.phoneError);
      return;
    }
    if (!firstName.trim() || !agreed) return;
    setFormError('');
    onRegisterCourier?.(firstName.trim(), city.trim() || 'Бишкек', method);
    setSubmitted(true);
  };

  return (
    <div
      ref={containerRef}
      className={`w-full bg-white text-[#1E2430] ${
        forceMobilePreview
          ? 'max-w-[412px] mx-auto my-4 rounded-[36px] border-[8px] border-[#1A1822] shadow-2xl overflow-y-auto max-h-[844px] no-scrollbar'
          : 'min-h-full'
      }`}
    >
      <div ref={topRef} />

      {/* Top Navbar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-gray-100">
        <div
          className={`mx-auto px-4 md:px-8 h-16 flex items-center justify-between gap-4 ${
            forceMobilePreview ? '' : 'max-w-7xl'
          }`}
        >
          <div className="flex items-center gap-3 md:gap-5 shrink-0">
            <span className="text-[20px] font-extrabold tracking-tight text-[#111827] whitespace-nowrap shrink-0">
              Delivery <span className="text-[#9333EA]">App</span>
            </span>
            <button
              type="button"
              onClick={scrollToTop}
              className="px-4 py-1.5 rounded-lg bg-[#9333EA] text-white text-[13px] font-semibold hover:bg-[#7E22CE] transition-colors whitespace-nowrap shrink-0"
            >
              {t.homeBtn}
            </button>
          </div>

          {!forceMobilePreview && (
            <nav className="hidden lg:flex items-center gap-6 text-[13px] font-semibold text-gray-600">
              <button
                type="button"
                onClick={() => scrollToSection(benefitsRef)}
                className="hover:text-[#9333EA] transition-colors whitespace-nowrap shrink-0"
              >
                {t.navBenefits}
              </button>
              <button
                type="button"
                onClick={() => scrollToSection(methodsRef)}
                className="hover:text-[#9333EA] transition-colors whitespace-nowrap shrink-0"
              >
                {t.navMethods}
              </button>
              <button
                type="button"
                onClick={() => scrollToSection(calcRef)}
                className="hover:text-[#9333EA] transition-colors whitespace-nowrap shrink-0"
              >
                {t.navCalc}
              </button>
              <button
                type="button"
                onClick={() => scrollToSection(faqRef)}
                className="hover:text-[#9333EA] transition-colors whitespace-nowrap shrink-0"
              >
                {t.navFaq}
              </button>
              <button
                type="button"
                onClick={onOpenDashboard}
                className="text-[#16C458] hover:underline whitespace-nowrap shrink-0"
              >
                {t.cabinetBtn}
              </button>
            </nav>
          )}

          <div className="flex items-center gap-2.5 shrink-0">
            <div className="flex items-center rounded-lg bg-gray-100 p-0.5 text-[12px] font-bold">
              <button
                type="button"
                onClick={() => {
                  setLang('ru');
                  if (city === 'Bishkek') setCity('Бишкек');
                }}
                className={`px-2 py-1 rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  lang === 'ru' ? 'bg-white text-[#111827] shadow-sm' : 'text-gray-500'
                }`}
              >
                RU
              </button>
              <button
                type="button"
                onClick={() => {
                  setLang('en');
                  if (city === 'Бишкек') setCity('Bishkek');
                }}
                className={`px-2 py-1 rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  lang === 'en' ? 'bg-white text-[#111827] shadow-sm' : 'text-gray-500'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={() => scrollToSection(formRef)}
              className="px-4 py-2 rounded-lg bg-[#9333EA] text-white text-[13px] font-bold hover:bg-[#7E22CE] transition-colors whitespace-nowrap shrink-0"
            >
              {t.becomeBtn}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-[430px] md:h-[470px] flex items-center justify-center text-center overflow-hidden">
        <img
          src={COURIER_HERO_IMG}
          alt="Delivery courier with thermal bag"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
        <motion.div
          initial={{opacity: 0, y: 14}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.35}}
          className="relative z-10 max-w-3xl mx-auto px-5"
        >
          <h1 className="text-[32px] md:text-[46px] font-extrabold text-white leading-[1.15] tracking-tight [text-wrap:balance]">
            {t.heroTitle}
          </h1>
          <p className="text-[15px] md:text-[18px] text-white/90 mt-3.5 max-w-xl mx-auto leading-relaxed">
            {t.heroSub}
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[13px] font-semibold text-white/85">
            <span>{t.heroProof[0]}</span>
            <span aria-hidden="true">·</span>
            <span>{t.heroProof[1]}</span>
            <span aria-hidden="true">·</span>
            <span>{t.heroProof[2]}</span>
          </div>
          <button
            type="button"
            onClick={() => scrollToSection(formRef)}
            className="mt-6 px-7 py-3.5 rounded-xl bg-[#9333EA] text-white text-[15px] font-bold shadow-lg shadow-[#9333EA]/35 hover:bg-[#7E22CE] transition-transform active:scale-95 whitespace-nowrap"
          >
            {t.heroCta}
          </button>
        </motion.div>
      </section>

      {/* Why Choose Us */}
      <section ref={benefitsRef} className="py-14 md:py-16 px-4 md:px-8 max-w-7xl mx-auto scroll-mt-16">
        <h2 className="text-[26px] md:text-[32px] font-extrabold text-center text-[#1E2430] mb-9">
          {t.whyTitle}
        </h2>
        <div
          className={`grid gap-5 ${
            forceMobilePreview ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
          }`}
        >
          {t.features.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className="bg-[#FAFBFD] border border-gray-100 rounded-2xl p-6 text-center shadow-[0_4px_20px_rgba(15,23,42,0.04)] hover:border-purple-200 transition-colors"
              >
                <div className="w-14 h-14 rounded-full bg-[#E9B8FF] text-[#9333EA] mx-auto flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6" strokeWidth={2.2} />
                </div>
                <h3 className="text-[18px] font-bold text-[#1E2430]">{feat.title}</h3>
                <p className="text-[14px] text-gray-500 mt-2 leading-relaxed">{feat.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Choose Your Delivery Method */}
      <section ref={methodsRef} className="py-10 px-4 md:px-8 max-w-3xl mx-auto scroll-mt-16">
        <h2 className="text-[26px] md:text-[32px] font-extrabold text-center text-[#1E2430] mb-6">
          {t.methodTitle}
        </h2>

        <div className="bg-[#EAECEF] rounded-xl p-1.5 grid grid-cols-3 gap-1.5">
          {(
            [
              {id: 'foot', icon: Footprints},
              {id: 'bike', icon: Bike},
              {id: 'car', icon: Car},
            ] as const
          ).map(({id, icon: Icon}) => {
            const active = method === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setMethod(id)}
                className={`h-11 rounded-lg text-[13px] md:text-[14px] font-bold flex items-center justify-center gap-1.5 transition-all whitespace-nowrap ${
                  active
                    ? 'bg-[#D1FAE5] text-[#047857] shadow-sm'
                    : 'text-[#1E2430] hover:bg-white/60'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{t.methods[id].tab}</span>
              </button>
            );
          })}
        </div>

        <motion.div
          key={method}
          initial={{opacity: 0, y: 6}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.18}}
          className="mt-5 bg-white rounded-2xl p-6 md:p-7 shadow-[0_8px_30px_rgba(15,23,42,0.06)] border border-gray-100"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-[20px] font-extrabold text-[#1E2430]">{t.methods[method].title}</h3>
            <span className="text-[13px] font-bold text-[#047857] tabular-nums">
              {t.methods[method].rate}
            </span>
          </div>
          <p className="text-[14px] md:text-[15px] text-gray-500 mt-2 leading-relaxed">
            {t.methods[method].desc}
          </p>
        </motion.div>
      </section>

      {/* Calculate Your Income */}
      <section ref={calcRef} className="py-10 px-4 md:px-8 max-w-xl mx-auto scroll-mt-16">
        <div
          className={`rounded-3xl p-7 md:p-9 text-center text-white shadow-xl transition-colors ${
            lang === 'ru'
              ? 'bg-[#16C458] shadow-[#16C458]/25'
              : 'bg-[#A02CF5] shadow-[#9333EA]/25'
          }`}
        >
          <h2 className="text-[26px] md:text-[30px] font-extrabold">{t.calcTitle}</h2>
          <p className="text-[14px] text-white/90 mt-2">{t.calcSub}</p>

          {/* Synced transport selector inside calculator */}
          <div className="inline-flex items-center gap-1 bg-black/15 rounded-xl p-1 mt-5">
            {(['foot', 'bike', 'car'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMethod(m)}
                className={`px-3 py-1 rounded-lg text-[12px] font-bold transition-colors whitespace-nowrap ${
                  method === m ? 'bg-white text-[#1E2430]' : 'text-white/85 hover:text-white'
                }`}
              >
                {t.methods[m].tab}
              </button>
            ))}
          </div>

          <div className="mt-5">
            <div className="text-[16px] font-bold tabular-nums mb-3">
              {t.hoursLabel} {hours}
            </div>
            <input
              type="range"
              min={10}
              max={60}
              step={1}
              value={hours}
              onChange={(e) => setHours(Number(e.target.value))}
              aria-label={t.hoursLabel}
              className="w-full h-2.5 bg-white/40 rounded-lg appearance-none cursor-pointer accent-white"
            />
          </div>

          <div className="mt-6">
            <div className="text-[14px] text-white/90">{t.approxLabel}</div>
            <div className="text-[32px] md:text-[38px] font-extrabold mt-1 tabular-nums">
              {weeklyIncome.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} {t.perWeek}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 mt-5 pt-4 border-t border-white/20 text-[12px]">
            <div>
              <div className="text-white/75">{t.baseLabel}</div>
              <div className="font-bold tabular-nums mt-0.5">
                {basePay.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')}
              </div>
            </div>
            <div>
              <div className="text-white/75">{t.bonusLabel}</div>
              <div className="font-bold tabular-nums mt-0.5">
                {bonusPay.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')}
              </div>
            </div>
            <div>
              <div className="text-white/75">{t.tipsLabel}</div>
              <div className="font-bold tabular-nums mt-0.5">
                {tipsPay.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What Our Couriers Say */}
      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <h2 className="text-[26px] md:text-[32px] font-extrabold text-center text-[#1E2430] mb-8">
          {t.reviewsTitle}
        </h2>
        <div
          className={`grid gap-5 ${
            forceMobilePreview ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-3'
          }`}
        >
          {t.reviews.map((rev) => (
            <div
              key={rev.author}
              className="bg-white rounded-2xl p-6 shadow-[0_6px_25px_rgba(15,23,42,0.05)] border border-gray-100 flex flex-col justify-between"
            >
              <p className="text-[14px] md:text-[15px] text-gray-600 leading-relaxed">{rev.quote}</p>
              <div className="text-[14px] font-extrabold text-[#1E2430] mt-4">{rev.author}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section ref={faqRef} className="py-10 px-4 md:px-8 max-w-2xl mx-auto scroll-mt-16">
        <h2 className="text-[26px] md:text-[32px] font-extrabold text-center text-[#1E2430] mb-7">
          {t.faqTitle}
        </h2>
        <div className="space-y-3">
          {t.faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={faq.q}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden transition-shadow hover:shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full px-5 py-4 flex items-center justify-between text-left gap-4"
                >
                  <span className="text-[15px] font-bold text-[#1E2430]">{faq.q}</span>
                  {isOpen ? (
                    <Minus className="w-5 h-5 text-gray-500 shrink-0" />
                  ) : (
                    <Plus className="w-5 h-5 text-gray-500 shrink-0" />
                  )}
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{opacity: 0, height: 0}}
                      animate={{opacity: 1, height: 'auto'}}
                      exit={{opacity: 0, height: 0}}
                      transition={{duration: 0.18}}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-4 text-[14px] text-gray-600 leading-relaxed border-t border-gray-100 pt-3">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* Join Our Team Application Form */}
      <section ref={formRef} className="py-12 px-4 md:px-8 max-w-2xl mx-auto scroll-mt-16">
        <div className="bg-white rounded-3xl p-6 md:p-9 border border-gray-100 shadow-[0_10px_35px_rgba(15,23,42,0.06)]">
          <h2 className="text-[28px] md:text-[34px] font-extrabold text-center text-[#1E2430]">
            {t.formTitle}
          </h2>
          <p className="text-[14px] md:text-[15px] text-gray-500 text-center mt-2">{t.formSub}</p>

          {submitted ? (
            <div className="mt-7 p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
              <CheckCircle2 className="w-11 h-11 text-[#16C458] mx-auto" />
              <h3 className="text-[19px] font-bold text-[#1E2430]">{t.successTitle}</h3>
              <p className="text-[14px] text-gray-600">{t.successSub}</p>
              <button
                type="button"
                onClick={onOpenDashboard}
                className="px-6 py-3 rounded-xl bg-[#16C458] text-white font-bold text-[14px] hover:bg-[#12AA4B]"
              >
                {t.openDashboardBtn}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-7 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[13px] font-semibold text-[#1E2430] mb-1.5">
                    {t.firstName}
                  </label>
                  <input
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-lg border border-gray-300 text-[14px] focus:border-[#16C458] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-semibold text-[#1E2430] mb-1.5">
                    {t.lastName}
                  </label>
                  <input
                    type="text"
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-lg border border-gray-300 text-[14px] focus:border-[#16C458] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[13px] font-semibold text-[#1E2430] mb-1.5">
                  {t.phone}
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (formError) setFormError('');
                  }}
                  placeholder="+996 (___) __-__-__"
                  className="w-full h-11 px-3.5 rounded-lg border border-gray-300 text-[14px] placeholder:text-gray-400 focus:border-[#16C458] focus:outline-none"
                />
                {formError && <p className="text-[12px] text-red-500 mt-1">{formError}</p>}
              </div>

              <div>
                <label className="block text-[13px] font-semibold text-[#1E2430] mb-1.5">
                  {t.city}
                </label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-lg border border-gray-300 text-[14px] focus:border-[#16C458] focus:outline-none"
                />
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {cityPresets.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setCity(preset)}
                      className={`px-2.5 py-1 rounded-md text-[12px] font-medium transition-colors ${
                        city === preset
                          ? 'bg-[#D1FAE5] text-[#047857]'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[13px] font-semibold text-[#1E2430] mb-1.5">
                  {t.transportLabel}
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['foot', 'bike', 'car'] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setMethod(m)}
                      className={`h-10 rounded-lg text-[12px] font-bold border transition-colors ${
                        method === m
                          ? 'border-[#16C458] bg-emerald-50 text-[#047857]'
                          : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      {t.methods[m].tab}
                    </button>
                  ))}
                </div>
              </div>

              <label className="flex items-center gap-2.5 text-[13px] text-gray-600 cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  required
                  className="w-4 h-4 rounded border-gray-300 accent-[#16C458]"
                />
                <span>
                  {t.consentPrefix}
                  <span className="text-[#16C458] font-medium">{t.consentLink}</span>.
                </span>
              </label>

              <button
                type="submit"
                className="w-full h-12 rounded-lg bg-[#16C458] text-white font-bold text-[15px] hover:bg-[#13AD4D] transition-colors"
              >
                {t.submitBtn}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Dark Footer */}
      <footer className="bg-[#1E2430] text-white py-9 px-4 text-center mt-6">
        <div className="text-[20px] font-extrabold">
          Delivery <span className="text-[#A855F7]">App</span>
        </div>
        <p className="text-[13px] text-gray-400 mt-2">{t.rights}</p>
        <button
          type="button"
          onClick={onOpenDashboard}
          className="mt-3 text-[12px] font-semibold text-[#A855F7] hover:underline"
        >
          {t.cabinetBtn}
        </button>
      </footer>
    </div>
  );
}
