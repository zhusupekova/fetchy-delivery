import React, {useEffect, useState} from 'react';
import {
  Bike,
  Calendar,
  Car,
  CheckCircle2,
  ClipboardList,
  CreditCard,
  Footprints,
  Home,
  LifeBuoy,
  Map as MapIcon,
  MapPin,
  Menu,
  MessageCircle,
  Minus,
  Navigation,
  Phone,
  Plus,
  RotateCcw,
  Search,
  Send,
  Star,
  Wallet,
  X,
  Zap,
} from 'lucide-react';
import {ChatMessage, Order} from '../types';

type DashTab = 'home' | 'orders' | 'income' | 'support' | 'map';

interface CourierOrderRow {
  id: string;
  status: 'В работе' | 'Доставлен' | 'Отменен';
  address: string;
  amount: number;
  date: string;
  customer?: string;
  itemsSummary?: string;
}

interface TransactionRow {
  dateTime: string;
  type: 'Оплата заказа' | 'Чаевые' | 'Выплата' | 'Бонус';
  orderId: string;
  amount: number;
}

const PAYOUT_CARDS = [
  {id: 'visa', brand: 'VISA', masked: '**** **** **** 1234', color: 'bg-[#16C458]'},
  {id: 'elcard', brand: 'ELCARD', masked: '**** **** **** 8821', color: 'bg-[#9333EA]'},
];

// Customer orders can contain English catalog labels, including saved orders.
const courierLabels: Record<string, string> = {
  'Ma Si - 48 pcs': 'Сет «Ма Си», 48 шт.',
  'Samder Burger Combo': 'Бургер-комбо «Самдер»',
  'Pepperoni Pizza': 'Пицца «Пепперони»',
  'Pasta Carbonara': 'Паста «Карбонара»',
  'Chicken Nuggets': 'Куриные наггетсы',
  'Breakfast Box': 'Набор для завтрака',
  'Fruit Mix': 'Фруктовое ассорти',
  'Veggie Pack': 'Овощной набор',
  'Snack Mix': 'Набор закусок',
  'Everyday Bag': 'Повседневная сумка',
  'Summer Dress': 'Летнее платье',
  'Oversize Hoodie': 'Худи оверсайз',
  'Casual Sneakers': 'Повседневные кроссовки',
  'First Aid Kit': 'Аптечка',
  'Vitamin C Complex': 'Комплекс с витамином С',
  'Hand Sanitizer': 'Антисептик для рук',
  'Pink Rose Bouquet': 'Букет розовых роз',
  'Gift Chocolate Box': 'Подарочная коробка шоколада',
  'Cola': 'Кола',
};

function courierSummary(text: string) {
  return Object.entries(courierLabels).reduce(
    (result, [name, label]) => result.replaceAll(name, label), text
  ).replace(/(\d+)\s*pcs\b/gi, '$1 шт.');
}

function courierAddress(address?: string) {
  return (address?.trim() || 'Бишкек, Кыргызстан').replace(/Bishkek,\s*Kyrgyzstan/gi, 'Бишкек, Кыргызстан');
}

const deliveryTips = [
  ['Проверьте адрес', 'Перед приёмом заказа убедитесь, что сможете доставить его по указанному адресу.'],
  ['Заберите заказ', 'Сверьте номер и состав заказа при получении. Затем нажмите «Забрал заказ».'],
  ['Уточните место встречи', 'Если в адресе нет номера дома или подъезда, напишите клиенту перед выездом.'],
  ['Передайте заказ', 'Завершите доставку только после того, как клиент получит заказ.'],
];

const INITIAL_DASH_ORDERS: CourierOrderRow[] = [
  {
    id: '#54891',
    status: 'Доставлен',
    address: 'ул. Киевская, 145',
    amount: 150,
    date: '2025-10-23',
    customer: 'Айгерим К.',
    itemsSummary: 'Ma Si - 48 pcs × 1',
  },
  {
    id: '#54890',
    status: 'Доставлен',
    address: 'пр. Чуй, 200',
    amount: 210,
    date: '2025-10-23',
    customer: 'Бакыт М.',
    itemsSummary: 'Pepperoni Pizza × 2, Cola',
  },
  {
    id: '#54889',
    status: 'Отменен',
    address: 'мкр. Тунгуч, 10',
    amount: 0,
    date: '2025-10-22',
    customer: 'Эльдар Т.',
    itemsSummary: 'Fruit Mix × 1',
  },
  {
    id: '#54888',
    status: 'Доставлен',
    address: 'ул. Байтик Баатыра, 70',
    amount: 120,
    date: '2025-10-22',
    customer: 'Мадина А.',
    itemsSummary: 'Breakfast Box × 1',
  },
];

const INITIAL_TRANSACTIONS: TransactionRow[] = [
  {dateTime: '23.10.2025, 18:30', type: 'Оплата заказа', orderId: '#54891', amount: 150},
  {dateTime: '23.10.2025, 18:30', type: 'Чаевые', orderId: '#54891', amount: 50},
  {dateTime: '23.10.2025, 17:15', type: 'Оплата заказа', orderId: '#54890', amount: 210},
  {dateTime: '23.10.2025, 16:00', type: 'Выплата', orderId: '—', amount: -5000},
  {dateTime: '22.10.2025, 19:00', type: 'Бонус', orderId: '—', amount: 300},
  {dateTime: '22.10.2025, 18:10', type: 'Оплата заказа', orderId: '#54888', amount: 120},
  {dateTime: '22.10.2025, 15:30', type: 'Оплата заказа', orderId: '#54887', amount: 180},
  {dateTime: '22.10.2025, 15:30', type: 'Чаевые', orderId: '#54887', amount: 100},
];

const PEAK_HOURS = [
  {hour: '10:00', count: 2, bonus: '1.0x', tone: 'bg-[#D1FADF] text-gray-600'},
  {hour: '11:00', count: 4, bonus: '1.0x', tone: 'bg-[#A6F4C5] text-gray-700'},
  {hour: '12:00', count: 6, bonus: '1.2x', tone: 'bg-[#4ADE80] text-gray-800'},
  {hour: '13:00', count: 8, bonus: '1.3x', tone: 'bg-[#16C458] text-white'},
  {hour: '14:00', count: 6, bonus: '1.2x', tone: 'bg-[#4ADE80] text-gray-800'},
  {hour: '15:00', count: 4, bonus: '1.0x', tone: 'bg-[#A6F4C5] text-gray-700'},
  {hour: '16:00', count: 4, bonus: '1.0x', tone: 'bg-[#A6F4C5] text-gray-700'},
  {hour: '17:00', count: 6, bonus: '1.2x', tone: 'bg-[#4ADE80] text-gray-800'},
  {hour: '18:00', count: 8, bonus: '1.3x', tone: 'bg-[#16C458] text-white'},
  {hour: '19:00', count: 8, bonus: '1.3x', tone: 'bg-[#16C458] text-white'},
  {hour: '20:00', count: 4, bonus: '1.1x', tone: 'bg-[#A6F4C5] text-gray-700'},
];

const MAP_ZONES = [
  {id: 'center', label: 'Центр (+1.3x)', orders: 14, x: 295, y: 190, r: 58, color: '#16C458'},
  {id: 'chuy', label: 'пр. Чуй (+1.2x)', orders: 9, x: 445, y: 145, r: 44, color: '#9333EA'},
  {id: 'dzhal', label: 'мкр. Джал', orders: 6, x: 155, y: 275, r: 40, color: '#16C458'},
];

function useDashState<T>(key: string, fallback: T): [T, React.Dispatch<React.SetStateAction<T>>] {
  const [val, setVal] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : fallback;
    } catch {
      return fallback;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // ignore quota errors
    }
  }, [key, val]);

  return [val, setVal];
}

function formatSomSpaced(n: number): string {
  return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' сом';
}

export function CourierDashboard({
  courierName = 'Азамат',
  courierCity = 'Бишкек',
  initialVehicle,
  customerOrders = [],
  customerChatMessages = [],
  onSendCustomerChat,
  onAdvanceCustomerOrder,
  onOpenWebsite,
  forceMobilePreview = false,
}: {
  courierName?: string;
  courierCity?: string;
  initialVehicle?: 'foot' | 'bike' | 'car';
  customerOrders?: Order[];
  customerChatMessages?: ChatMessage[];
  onSendCustomerChat?: (text: string) => void;
  onAdvanceCustomerOrder?: (orderId: string, stepIndex: number) => void;
  onOpenWebsite: () => void;
  forceMobilePreview?: boolean;
}) {
  const [tab, setTab] = useState<DashTab>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [isOnline, setIsOnline] = useDashState<boolean>('fetchy_courier_online', false);
  const [vehicle, setVehicle] = useDashState<'foot' | 'bike' | 'car'>(
    'fetchy_courier_vehicle',
    initialVehicle || 'bike'
  );
  const [dispatchStage, setDispatchStage] = useDashState<0 | 1 | 2 | 3>(
    'fetchy_courier_stage',
    0
  );
  const [selectedQueueId, setSelectedQueueId] = useState<string | null>(null);
  const [showClientChat, setShowClientChat] = useState(false);
  const [clientChatDraft, setClientChatDraft] = useState('');

  const [todayIncome, setTodayIncome] = useDashState<number>('fetchy_courier_today_inc', 1250);
  const [todayOrders, setTodayOrders] = useDashState<number>('fetchy_courier_today_ord', 8);
  const [availablePayout, setAvailablePayout] = useDashState<number>('fetchy_courier_avail', 3150);
  const [weekIncome, setWeekIncome] = useDashState<number>('fetchy_courier_week_inc', 13100);
  const [incomePeriod, setIncomePeriod] = useState<'week' | 'month'>('week');
  const [selectedCardIdx, setSelectedCardIdx] = useDashState<number>('fetchy_courier_card', 0);

  const [orders, setOrders] = useDashState<CourierOrderRow[]>(
    'fetchy_courier_orders',
    INITIAL_DASH_ORDERS
  );
  const [transactions, setTransactions] = useDashState<TransactionRow[]>(
    'fetchy_courier_tx',
    INITIAL_TRANSACTIONS
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'Все' | 'В работе' | 'Доставлен' | 'Отменен'>('Все');
  const [appliedStatus, setAppliedStatus] = useState<'Все' | 'В работе' | 'Доставлен' | 'Отменен'>('Все');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<CourierOrderRow | null>(null);
  const [selectedHourIdx, setSelectedHourIdx] = useState<number | null>(3);
  const [selectedMapZone, setSelectedMapZone] = useState(MAP_ZONES[0]);
  const [mapZoom, setMapZoom] = useState(1);

  const [payoutNotice, setPayoutNotice] = useState('');
  const [supportDraft, setSupportDraft] = useState('');
  const [dispatcherMessages, setDispatcherMessages] = useState([
    {sender: 'dispatcher', text: 'Здравствуйте! Диспетчер на линии. Чем помочь по текущему заказу?', time: '14:20'},
  ]);

  useEffect(() => {
    if (initialVehicle) {
      setVehicle(initialVehicle);
    }
  }, [initialVehicle, setVehicle]);

  const activeCustomerQueue = customerOrders.filter((o) => o.stepIndex < 4);
  const liveCustomerOrder =
    activeCustomerQueue.find((o) => o.id === selectedQueueId) || activeCustomerQueue[0];

  const vehicleMultiplier = vehicle === 'car' ? 1.15 : vehicle === 'bike' ? 1.0 : 0.9;
  const activeDispatchFee = liveCustomerOrder
    ? Math.max(150, Math.round(liveCustomerOrder.total * 0.08 * vehicleMultiplier))
    : Math.round(240 * vehicleMultiplier);

  // Merge active customer orders into the Orders table for full visibility
  const activeRowsForTable: CourierOrderRow[] = activeCustomerQueue.map((o) => ({
    id: `#${o.trackingCode}`,
    status: 'В работе',
    address: courierAddress(o.addressLabel),
    amount: Math.max(150, Math.round(o.total * 0.08)),
    date: '2025-10-23',
    customer: 'Клиент Fetchy',
    itemsSummary: o.items.map((i) => `${i.name} × ${i.quantity}`).join(', '),
  }));

  const combinedOrders = [...activeRowsForTable, ...orders].map(row => ({
    ...row, address: courierAddress(row.address),
  }));
  const filteredOrders = combinedOrders.filter((o) => {
    if (appliedStatus !== 'Все' && o.status !== appliedStatus) return false;
    if (dateFrom && o.date < dateFrom) return false;
    if (dateTo && o.date > dateTo) return false;
    if (
      searchQuery.trim() &&
      !o.id.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !o.address.toLowerCase().includes(searchQuery.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  const currentStage = liveCustomerOrder
    ? (Math.min(3, Math.max(0, liveCustomerOrder.stepIndex)) as 0 | 1 | 2 | 3)
    : dispatchStage;

  const handleStepOrder = () => {
    if (currentStage < 3) {
      const next = (currentStage + 1) as 1 | 2 | 3;
      setDispatchStage(next);
      if (liveCustomerOrder && onAdvanceCustomerOrder) {
        onAdvanceCustomerOrder(liveCustomerOrder.id, next);
      }
      return;
    }

    if (liveCustomerOrder && onAdvanceCustomerOrder) {
      onAdvanceCustomerOrder(liveCustomerOrder.id, 4);
    }
    const orderCode = liveCustomerOrder
      ? `#${liveCustomerOrder.trackingCode}`
      : `#5489${Math.floor(2 + Math.random() * 7)}`;
    const dest = liveCustomerOrder?.addressLabel || 'мкр. Джал, 12';
    const summary = liveCustomerOrder
      ? liveCustomerOrder.items.map((i) => `${i.name} × ${i.quantity}`).join(', ')
      : 'Pepperoni Pizza × 1';

    setTodayIncome((v) => v + activeDispatchFee);
    setTodayOrders((v) => v + 1);
    setAvailablePayout((v) => v + activeDispatchFee);
    setWeekIncome((v) => v + activeDispatchFee);
    setOrders((prev) => [
      {
        id: orderCode,
        status: 'Доставлен',
        address: dest,
        amount: activeDispatchFee,
        date: '2025-10-23',
        customer: 'Клиент Fetchy',
        itemsSummary: summary,
      },
      ...prev,
    ]);
    setTransactions((prev) => [
      {dateTime: 'Сегодня, сейчас', type: 'Оплата заказа', orderId: orderCode, amount: activeDispatchFee},
      ...prev,
    ]);
    setDispatchStage(0);
    setShowClientChat(false);
  };

  const handleRequestPayout = () => {
    if (availablePayout < 1000) {
      setPayoutNotice('Минимальная сумма для выплаты — 1000 сом.');
      return;
    }
    const amt = availablePayout;
    const activeCard = PAYOUT_CARDS[selectedCardIdx] || PAYOUT_CARDS[0];
    setAvailablePayout(0);
    setTransactions((prev) => [
      {dateTime: 'Сегодня, сейчас', type: 'Выплата', orderId: '—', amount: -amt},
      ...prev,
    ]);
    setPayoutNotice(`Выплата ${formatSomSpaced(amt)} отправлена на карту ${activeCard.brand} •••• ${activeCard.masked.slice(-4)}`);
    setTimeout(() => setPayoutNotice(''), 3500);
  };

  const sendSupportMessage = (text: string) => {
    if (!text.trim()) return;
    setDispatcherMessages((prev) => [...prev, {sender: 'courier', text, time: 'Сейчас'}]);
    setSupportDraft('');
    setTimeout(() => {
      setDispatcherMessages((prev) => [
        ...prev,
        {
          sender: 'dispatcher',
          text: 'Принял! Проверяем статус и уже связываемся с клиентом/рестораном.',
          time: 'Сейчас',
        },
      ]);
    }, 650);
  };

  const resetOrderFilters = () => {
    setSearchQuery('');
    setStatusFilter('Все');
    setAppliedStatus('Все');
    setDateFrom('');
    setDateTo('');
  };

  const navItems: Array<{id: DashTab; label: string; icon: React.ReactNode; badge?: number}> = [
    {
      id: 'home',
      label: 'Главная',
      icon: <Home className="w-[18px] h-[18px]" />,
      badge: activeCustomerQueue.length > 0 ? activeCustomerQueue.length : undefined,
    },
    {id: 'orders', label: 'Мои заказы', icon: <ClipboardList className="w-[18px] h-[18px]" />},
    {id: 'income', label: 'Мой доход', icon: <Wallet className="w-[18px] h-[18px]" />},
    {id: 'support', label: 'Поддержка', icon: <LifeBuoy className="w-[18px] h-[18px]" />},
    {id: 'map', label: 'Карта', icon: <MapIcon className="w-[18px] h-[18px]" />},
  ];

  const periodFactor = incomePeriod === 'week' ? 1 : 4;
  const totalPeriodIncome = weekIncome * periodFactor;
  const tipsPeriod = 2100 * periodFactor;
  const bonusPeriod = 500 * periodFactor;
  const ordersPeriod = Math.max(0, totalPeriodIncome - tipsPeriod - bonusPeriod);

  const renderSidebarContent = () => (
    <>
      <div className="px-6 py-5 border-b border-gray-100">
        <span className="text-[20px] font-extrabold text-[#111827]">
          Delivery <span className="text-[#16C458]">App</span>
        </span>
      </div>

      <nav className="flex-1 py-4 space-y-1">
        {navItems.map((item) => {
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setTab(item.id);
                setMobileMenuOpen(false);
              }}
              className={`w-full px-6 py-3 flex items-center justify-between text-[14px] font-semibold relative transition-colors ${
                active
                  ? 'bg-[#E9FBEF] text-[#129642]'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              {active && (
                <span className="absolute right-0 top-0 bottom-0 w-1 bg-[#16C458] rounded-l" />
              )}
              <span className="flex items-center gap-3.5">
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </span>
              {item.badge !== undefined && (
                <span className="text-[11px] font-bold text-[#129642] tabular-nums">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-gray-100 space-y-2">
        <div className="px-2 text-[11px] text-gray-400">
          Курьер: <span className="font-semibold text-gray-700">{courierName}</span> · {courierCity}
        </div>
        <button
          type="button"
          onClick={onOpenWebsite}
          className="w-full py-2.5 px-3 rounded-xl bg-gray-100 text-gray-700 text-[12px] font-bold hover:bg-gray-200 transition-colors"
        >
          ← На сайт курьеров
        </button>
      </div>
    </>
  );

  return (
    <div
      className={`w-full bg-[#F4F5F7] text-[#111827] flex relative ${
        forceMobilePreview
          ? 'max-w-[412px] mx-auto rounded-[36px] border-[8px] border-[#1A1822] shadow-2xl overflow-hidden h-full flex-col'
          : 'h-full flex-col md:flex-row'
      }`}
    >
      {/* Desktop Left Sidebar */}
      {!forceMobilePreview && (
        <aside className="hidden md:flex flex-col overflow-y-auto w-60 bg-white border-r border-gray-200 shrink-0">
          {renderSidebarContent()}
        </aside>
      )}

      {/* Mobile Top Header */}
      <header
        className={`${
          forceMobilePreview ? 'flex' : 'flex md:hidden'
        } bg-white border-b border-gray-200 px-4 h-14 items-center justify-between shrink-0`}
      >
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open sidebar"
            className="p-1.5 rounded-lg hover:bg-gray-100"
          >
            <Menu className="w-5 h-5" />
          </button>
          <span className="text-[18px] font-extrabold">
            Delivery <span className="text-[#16C458]">App</span>
          </span>
        </div>

        <button
          type="button"
          onClick={() => setIsOnline((v) => !v)}
          className={`px-3 py-1 rounded-full text-[12px] font-bold ${
            isOnline ? 'bg-emerald-100 text-[#129642]' : 'bg-gray-100 text-gray-600'
          }`}
        >
          {isOnline ? 'На линии' : 'Оффлайн'}
        </button>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="absolute inset-0 z-50 flex">
          <div className="w-64 bg-white h-full shadow-2xl flex flex-col">
            <div className="flex justify-end p-2">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-1.5 rounded-lg hover:bg-gray-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {renderSidebarContent()}
          </div>
          <div className="flex-1 bg-black/35" onClick={() => setMobileMenuOpen(false)} />
        </div>
      )}

      {/* Main Content Area */}
      <div className="@container min-h-0 min-w-0 flex-1 overflow-y-auto p-4 md:p-7 space-y-5">
        {tab === 'home' && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h1 className="font-sans text-[22px] md:text-[26px] font-extrabold text-[#111827] [overflow-wrap:anywhere]">
                {`Добро пожаловать, ${courierName.trim()}!`}
              </h1>

              <div className={forceMobilePreview ? 'hidden' : 'hidden md:flex items-center gap-2'}>
                <div className="hidden @sm:flex items-center bg-white border border-gray-200 rounded-xl p-1 text-[12px]">
                  {(
                    [
                      {id: 'foot', icon: Footprints, label: 'Пешком'},
                      {id: 'bike', icon: Bike, label: 'Вело'},
                      {id: 'car', icon: Car, label: 'Авто'},
                    ] as const
                  ).map(({id, icon: Icon, label}) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setVehicle(id)}
                      className={`px-2.5 py-1 rounded-lg font-semibold flex items-center gap-1 transition-colors whitespace-nowrap ${
                        vehicle === id ? 'bg-[#E9FBEF] text-[#129642]' : 'text-gray-500'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{label}</span>
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setIsOnline((v) => !v)}
                  className={`px-4 py-2 rounded-full text-[13px] font-bold transition-colors whitespace-nowrap ${
                    isOnline
                      ? 'bg-[#16C458] text-white shadow-sm'
                      : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {isOnline ? 'На линии' : 'Оффлайн'}
                </button>
              </div>
            </div>

            {/* 3 KPI Cards */}
            <div className="grid grid-cols-3 gap-2 @min-[740px]:gap-4">
              <div className="bg-white rounded-2xl p-2 @sm:p-3 @min-[740px]:p-5 border border-gray-100 shadow-sm flex flex-col items-start gap-2 @min-[740px]:flex-row @min-[740px]:items-center @min-[740px]:gap-4">
                <div className="size-8 @min-[740px]:size-12 rounded-full bg-emerald-100 text-[#16C458] flex items-center justify-center shrink-0">
                  <Wallet className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] @min-[740px]:text-[12px] text-gray-500 font-medium">Доход<span className="hidden @sm:inline"> сегодня</span></div>
                  <div className="text-[13px] @xs:text-base @min-[740px]:text-[24px] font-extrabold text-[#111827] tabular-nums">
                    {formatSomSpaced(todayIncome)}
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-2 @sm:p-3 @min-[740px]:p-5 border border-gray-100 shadow-sm flex flex-col items-start gap-2 @min-[740px]:flex-row @min-[740px]:items-center @min-[740px]:gap-4">
                <div className="size-8 @min-[740px]:size-12 rounded-full bg-sky-100 text-sky-600 flex items-center justify-center shrink-0">
                  <Zap className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="text-[11px] @min-[740px]:text-[12px] text-gray-500 font-medium">Заказы<span className="hidden @sm:inline"> сегодня</span></div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-1">
                    <div className="text-[13px] @xs:text-base @min-[740px]:text-[24px] font-extrabold text-[#111827] tabular-nums">
                      {todayOrders}
                    </div>
                    <span className="text-[11px] font-semibold text-gray-400 tabular-nums">
                      Цель: 12
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-2 @sm:p-3 @min-[740px]:p-5 border border-gray-100 shadow-sm flex flex-col items-start gap-2 @min-[740px]:flex-row @min-[740px]:items-center @min-[740px]:gap-4">
                <div className="size-8 @min-[740px]:size-12 rounded-full bg-amber-100 text-amber-500 flex items-center justify-center shrink-0">
                  <Star className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] @min-[740px]:text-[12px] text-gray-500 font-medium">Рейтинг</div>
                  <div className="text-[13px] @xs:text-base @min-[740px]:text-[24px] font-extrabold text-[#111827] flex items-center gap-1 tabular-nums">
                    <span>4.95</span>
                    <span className="text-lg">★</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Order Dispatch Panel (Connected to Customer App Orders & Chat!) */}
            <div className={isOnline ? 'grid items-start gap-4 @min-[800px]:grid-cols-[minmax(0,2fr)_minmax(260px,1fr)]' : 'bg-white rounded-2xl border border-gray-100 shadow-sm p-6 text-center'}>
              {!isOnline ? (
                <div className="max-w-md mx-auto">
                  <Search className="w-12 h-12 text-gray-400 mx-auto mb-3" strokeWidth={1.8} />
                  <h2 className="text-[20px] font-bold text-[#111827]">Поиск нового заказа...</h2>
                  <p className="text-[13px] text-gray-500 mt-1.5">
                    {activeCustomerQueue.length > 0
                      ? `В очереди ${activeCustomerQueue.length} активн. заказ(ов) из Fetchy. Выйдите на линию, чтобы принять.`
                      : 'Как только выйдете на линию, мы начнем искать для вас подходящий заказ.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsOnline(true)}
                    className="mt-5 px-6 py-2.5 rounded-xl bg-[#16C458] text-white font-bold text-[14px] hover:bg-[#12AA4B] transition-colors"
                  >
                    Выйти на линию
                  </button>
                </div>
              ) : (
                <div className="min-w-0 bg-white shadow-sm border border-gray-100 rounded-2xl p-4 @lg:p-6 text-left [overflow-wrap:anywhere]">
                  {activeCustomerQueue.length > 1 && (
                    <div className="flex flex-wrap items-center gap-1.5 pb-3 mb-3 border-b border-emerald-200/70">
                      <span className="text-[11px] font-semibold text-gray-500 shrink-0">
                        Очередь:
                      </span>
                      {activeCustomerQueue.map((q) => (
                        <button
                          key={q.id}
                          type="button"
                          onClick={() => setSelectedQueueId(q.id)}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold shrink-0 tabular-nums transition-colors ${
                            liveCustomerOrder?.id === q.id
                              ? 'bg-[#16C458] text-white'
                              : 'bg-white text-gray-700 hover:bg-emerald-100'
                          }`}
                        >
                          #{q.trackingCode}
                        </button>
                      ))}
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[12px] font-bold text-[#129642]">
                      {liveCustomerOrder
                        ? `Заказ из Fetchy #${liveCustomerOrder.trackingCode}`
                        : 'Новый заказ рядом #54892'}
                    </span>
                    <span className="text-[18px] font-extrabold text-[#129642] tabular-nums">
                      +{activeDispatchFee} сом
                    </span>
                  </div>

                  <p className="text-[14px] font-bold text-[#111827] mt-2">
                    Доставка: {liveCustomerOrder ? courierAddress(liveCustomerOrder.addressLabel) : 'ул. Киевская, 145 → мкр. Джал, 12'}
                  </p>

                  {liveCustomerOrder && (
                    <p className="text-[12px] text-gray-600 mt-1">
                      Состав:{' '}
                      {courierSummary(liveCustomerOrder.items.map((i) => `${i.name} × ${i.quantity}`).join(', '))}
                    </p>
                  )}

                  {/* Step Indicator */}
                  <div className="flex items-center gap-1.5 mt-4">
                    {['Новый', 'Принят', 'Забран', 'В пути'].map((stepLabel, idx) => (
                      <div key={stepLabel} className="min-w-0 flex-1">
                        <div
                          className={`h-1.5 rounded-full transition-colors ${
                            idx <= currentStage ? 'bg-[#16C458]' : 'bg-emerald-200'
                          }`}
                        />
                        <div className="text-[10px] text-gray-500 mt-1 truncate">{stepLabel}</div>
                      </div>
                    ))}
                  </div>

                  <div className="grid @md:grid-cols-2 gap-3 mt-4">
                    <button
                      type="button"
                      onClick={() => setShowClientChat((v) => !v)}
                      className="h-10 rounded-xl bg-white border border-emerald-200 text-[#129642] font-bold text-[13px] flex items-center justify-center gap-1.5 hover:bg-emerald-50"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Чат с клиентом</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleStepOrder}
                      className="h-10 rounded-xl bg-[#16C458] text-white font-bold text-[13px] hover:bg-[#12AA4B] flex items-center justify-center gap-1.5"
                    >
                      <Navigation className="w-3.5 h-3.5" />
                      <span>
                        {currentStage === 0
                          ? 'Принять заказ'
                          : currentStage === 1
                            ? 'Забрал заказ'
                            : currentStage === 2
                              ? 'В пути к клиенту'
                              : 'Завершить доставку'}
                      </span>
                    </button>
                  </div>

                  {showClientChat && (
                    <div className="mt-4 pt-3 border-t border-emerald-200/80 space-y-2.5">
                      <div className="max-h-32 overflow-y-auto space-y-1.5 pr-1">
                        {customerChatMessages.slice(-4).map((m) => (
                          <div
                            key={m.id}
                            className={`text-[12px] px-3 py-1.5 rounded-xl max-w-[85%] ${
                              m.sender === 'courier'
                                ? 'bg-[#16C458] text-white ml-auto'
                                : 'bg-white text-gray-800 border border-gray-200'
                            }`}
                          >
                            {m.text}
                          </div>
                        ))}
                      </div>
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          if (!clientChatDraft.trim()) return;
                          onSendCustomerChat?.(clientChatDraft.trim());
                          setClientChatDraft('');
                        }}
                        className="flex gap-2"
                      >
                        <input
                          type="text"
                          value={clientChatDraft}
                          onChange={(e) => setClientChatDraft(e.target.value)}
                          placeholder="Сообщение клиенту (синхр. с Fetchy)..."
                          className="flex-1 h-9 px-3 rounded-lg bg-white border border-emerald-200 text-[12px] focus:outline-none focus:border-[#16C458]"
                        />
                        <button
                          type="submit"
                          className="px-3 h-9 rounded-lg bg-[#16C458] text-white text-[12px] font-bold"
                        >
                          <Send className="w-3.5 h-3.5" />
                        </button>
                      </form>
                    </div>
                  )}

                  <div className="mt-3 text-center">
                    <button
                      type="button"
                      onClick={() => {
                        setIsOnline(false);
                        setDispatchStage(0);
                      }}
                      className="text-[12px] font-semibold text-gray-500 hover:text-gray-700"
                    >
                      Уйти с линии
                    </button>
                  </div>
                </div>
              )}
              {isOnline && (
                <section className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 @lg:p-6">
                  <div className="flex items-center gap-2 text-sm font-semibold text-emerald-800">
                    <MapPin className="size-4" /> Следующий шаг
                  </div>
                  <h2 className="mt-4 text-lg font-bold">{deliveryTips[currentStage][0]}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-gray-700">{deliveryTips[currentStage][1]}</p>
                  <button type="button" onClick={() => setTab('support')}
                    className="mt-5 flex items-center gap-2 text-sm font-semibold text-emerald-800 hover:underline">
                    <LifeBuoy className="size-4" /> Связаться с поддержкой
                  </button>
                </section>
              )}
            </div>
          </>
        )}

        {tab === 'orders' && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h1 className="text-[22px] md:text-[26px] font-extrabold text-[#111827]">Мои заказы</h1>
              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Поиск по ID или улице..."
                  className="w-full h-9 pl-9 pr-3 rounded-xl bg-white border border-gray-200 text-[13px] focus:border-[#16C458] focus:outline-none"
                />
              </div>
            </div>

            {/* Фильтр заказов */}
            <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between mb-3.5">
                <h2 className="text-[15px] font-bold text-[#111827]">Фильтр заказов</h2>
                <button
                  type="button"
                  onClick={resetOrderFilters}
                  className="text-[12px] font-semibold text-gray-500 hover:text-[#111827] flex items-center gap-1"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Сбросить</span>
                </button>
              </div>
              <div
                className={`grid gap-3 items-end ${
                  forceMobilePreview ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
                }`}
              >
                <div>
                  <label className="block text-[12px] text-gray-500 mb-1">Статус</label>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}
                    className="w-full h-10 px-3 rounded-lg border border-gray-300 text-[13px] bg-white focus:border-[#16C458] focus:outline-none"
                  >
                    <option value="Все">Все</option>
                    <option value="В работе">В работе</option>
                    <option value="Доставлен">Доставлен</option>
                    <option value="Отменен">Отменен</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[12px] text-gray-500 mb-1">Дата с</label>
                  <input
                    type="date"
                    value={dateFrom}
                    onChange={(e) => setDateFrom(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg border border-gray-300 text-[13px] focus:border-[#16C458] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[12px] text-gray-500 mb-1">Дата по</label>
                  <input
                    type="date"
                    value={dateTo}
                    onChange={(e) => setDateTo(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg border border-gray-300 text-[13px] focus:border-[#16C458] focus:outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setAppliedStatus(statusFilter)}
                  className="h-10 rounded-lg bg-[#16C458] text-white font-bold text-[13px] hover:bg-[#12AA4B] transition-colors"
                >
                  Применить
                </button>
              </div>
            </div>

            {/* Interactive Пиковые часы Bar Chart */}
            <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                <h2 className="text-[15px] font-bold text-[#111827]">
                  Пиковые часы (Заказов в час)
                </h2>
                {selectedHourIdx !== null && (
                  <span className="text-[12px] font-semibold text-[#129642] tabular-nums">
                    {PEAK_HOURS[selectedHourIdx].hour}: {PEAK_HOURS[selectedHourIdx].count} зак/ч ·{' '}
                    коэфф. {PEAK_HOURS[selectedHourIdx].bonus}
                  </span>
                )}
              </div>
              <div className="h-44 flex items-end gap-1.5 md:gap-2.5 border-b border-gray-200 pb-1">
                {PEAK_HOURS.map((bar, idx) => (
                  <button
                    key={bar.hour}
                    type="button"
                    onClick={() => setSelectedHourIdx(idx)}
                    className="flex-1 flex flex-col items-center justify-end h-full group focus:outline-none"
                  >
                    <div
                      className={`w-full rounded-t-md flex items-start justify-center pt-1.5 text-[11px] font-bold tabular-nums transition-all ${
                        bar.tone
                      } ${selectedHourIdx === idx ? 'ring-2 ring-[#111827]/40' : 'opacity-90 group-hover:opacity-100'}`}
                      style={{height: `${(bar.count / 8) * 100}%`}}
                    >
                      {bar.count}
                    </div>
                  </button>
                ))}
              </div>
              <div className="flex justify-between text-[11px] text-gray-400 mt-2 tabular-nums">
                <span>10:00</span>
                <span>13:00</span>
                <span>16:00</span>
                <span>19:00</span>
              </div>
            </div>

            {/* Последние заказы Table */}
            <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm overflow-x-auto">
              <h2 className="text-[15px] font-bold text-[#111827] mb-3.5">Последние заказы</h2>
              {filteredOrders.length === 0 ? (
                <div className="py-10 text-center space-y-2">
                  <p className="text-[14px] font-semibold text-gray-600">Заказы не найдены</p>
                  <button
                    type="button"
                    onClick={resetOrderFilters}
                    className="text-[13px] font-bold text-[#16C458] hover:underline"
                  >
                    Сбросить фильтры
                  </button>
                </div>
              ) : (
                <table className="w-full text-left border-collapse min-w-[480px]">
                  <thead>
                    <tr className="border-b border-gray-100 text-[12px] text-gray-500">
                      <th className="py-2.5 font-semibold">ID Заказа</th>
                      <th className="py-2.5 font-semibold">Статус</th>
                      <th className="py-2.5 font-semibold">Адрес доставки</th>
                      <th className="py-2.5 font-semibold text-right">Сумма</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-[13px]">
                    {filteredOrders.map((row) => (
                      <tr
                        key={`${row.id}-${row.status}`}
                        onClick={() => setSelectedOrder(row)}
                        className="hover:bg-emerald-50/40 cursor-pointer transition-colors"
                      >
                        <td className="py-3 font-medium text-[#111827] tabular-nums">{row.id}</td>
                        <td className="py-3">
                          <span
                            className={`text-[12px] font-bold ${
                              row.status === 'Доставлен'
                                ? 'text-[#129642]'
                                : row.status === 'В работе'
                                  ? 'text-[#8B27C9]'
                                  : 'text-red-600'
                            }`}
                          >
                            {row.status}
                          </span>
                        </td>
                        <td className="py-3 text-gray-600">{row.address}</td>
                        <td className="py-3 text-right font-bold text-[#111827] tabular-nums">
                          {formatSomSpaced(row.amount)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </>
        )}

        {tab === 'income' && (
          <>
            <div className="flex items-center justify-between gap-3">
              <h1 className="text-[22px] md:text-[26px] font-extrabold text-[#111827]">Мой доход</h1>
              <div className="bg-white border border-gray-200 rounded-xl p-1 flex items-center text-[12px] font-bold">
                <button
                  type="button"
                  onClick={() => setIncomePeriod('week')}
                  className={`px-3 py-1 rounded-lg ${
                    incomePeriod === 'week' ? 'bg-[#E9FBEF] text-[#129642]' : 'text-gray-500'
                  }`}
                >
                  Неделя
                </button>
                <button
                  type="button"
                  onClick={() => setIncomePeriod('month')}
                  className={`px-3 py-1 rounded-lg ${
                    incomePeriod === 'month' ? 'bg-[#E9FBEF] text-[#129642]' : 'text-gray-500'
                  }`}
                >
                  Месяц
                </button>
              </div>
            </div>

            <div
              className={`grid gap-4 ${
                forceMobilePreview ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-3'
              }`}
            >
              <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-[#16C458] flex items-center justify-center shrink-0">
                  <CreditCard className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[12px] text-gray-500 font-medium">Доступно к выплате</div>
                  <div className="text-[24px] font-extrabold text-[#111827] tabular-nums">
                    {formatSomSpaced(availablePayout)}
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-sky-100 text-sky-600 flex items-center justify-center shrink-0">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[12px] text-gray-500 font-medium">
                    Доход ({incomePeriod === 'week' ? 'Неделя' : 'Месяц'})
                  </div>
                  <div className="text-[24px] font-extrabold text-[#111827] tabular-nums">
                    {formatSomSpaced(totalPeriodIncome)}
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-amber-100 text-amber-500 flex items-center justify-center shrink-0">
                  <Star className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[12px] text-gray-500 font-medium">
                    Чаевые ({incomePeriod === 'week' ? 'Неделя' : 'Месяц'})
                  </div>
                  <div className="text-[24px] font-extrabold text-[#111827] tabular-nums">
                    {formatSomSpaced(tipsPeriod)}
                  </div>
                </div>
              </div>
            </div>

            <div
              className={`grid gap-5 ${
                forceMobilePreview ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-12'
              }`}
            >
              <div className={`${forceMobilePreview ? '' : 'lg:col-span-4'} space-y-5`}>
                <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm space-y-3.5">
                  <h2 className="text-[16px] font-extrabold text-[#111827]">Выплата</h2>
                  <div className="text-[12px] text-gray-500">Выберите карту:</div>
                  <div className="space-y-2">
                    {PAYOUT_CARDS.map((card, idx) => (
                      <button
                        key={card.id}
                        type="button"
                        onClick={() => setSelectedCardIdx(idx)}
                        className={`w-full rounded-xl px-3.5 py-2.5 flex items-center gap-2.5 border transition-colors ${
                          selectedCardIdx === idx
                            ? 'bg-emerald-50/70 border-[#16C458]'
                            : 'bg-gray-100 border-transparent hover:bg-gray-200/70'
                        }`}
                      >
                        <span className={`px-2 py-0.5 rounded ${card.color} text-white text-[10px] font-bold`}>
                          {card.brand}
                        </span>
                        <span className="text-[13px] font-semibold text-gray-700 tabular-nums">
                          {card.masked}
                        </span>
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={handleRequestPayout}
                    className="w-full h-11 rounded-xl bg-[#16C458] text-white font-bold text-[14px] hover:bg-[#12AA4B] transition-colors"
                  >
                    Запросить выплату
                  </button>
                  {payoutNotice && (
                    <p className="text-[12px] font-semibold text-[#129642]">{payoutNotice}</p>
                  )}
                  <p className="text-[11px] text-gray-400 text-center">
                    Минимальная сумма: 1000 сом. Выплата поступит в течение 10 минут.
                  </p>
                </div>

                <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm space-y-3">
                  <h2 className="text-[16px] font-extrabold text-[#111827]">
                    Детализация ({incomePeriod === 'week' ? 'Неделя' : 'Месяц'})
                  </h2>
                  <div className="space-y-2 text-[13px]">
                    <div className="flex justify-between text-gray-600">
                      <span>Оплата за заказы</span>
                      <span className="font-bold text-[#111827] tabular-nums">
                        {formatSomSpaced(ordersPeriod)}
                      </span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                      <span>Чаевые</span>
                      <span className="font-bold text-[#111827] tabular-nums">
                        {formatSomSpaced(tipsPeriod)}
                      </span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                      <span>Бонусы</span>
                      <span className="font-bold text-[#111827] tabular-nums">
                        {formatSomSpaced(bonusPeriod)}
                      </span>
                    </div>
                  </div>
                  <div className="border-t border-gray-100 pt-3 flex justify-between text-[14px] font-extrabold">
                    <span>Итого:</span>
                    <span className="text-[#16C458] tabular-nums">
                      {formatSomSpaced(totalPeriodIncome)}
                    </span>
                  </div>
                </div>
              </div>

              <div
                className={`${
                  forceMobilePreview ? '' : 'lg:col-span-8'
                } bg-white rounded-2xl p-5 border border-gray-100 shadow-sm overflow-x-auto`}
              >
                <h2 className="text-[16px] font-extrabold text-[#111827] mb-3.5">История операций</h2>
                <table className="w-full text-left border-collapse min-w-[440px]">
                  <thead>
                    <tr className="border-b border-gray-100 text-[12px] text-gray-500">
                      <th className="py-2.5 font-semibold">Дата и время</th>
                      <th className="py-2.5 font-semibold">Тип операции</th>
                      <th className="py-2.5 font-semibold">ID Заказа</th>
                      <th className="py-2.5 font-semibold text-right">Сумма</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-[13px]">
                    {transactions.map((tr, i) => (
                      <tr key={i} className="hover:bg-gray-50/70">
                        <td className="py-3 text-gray-600 tabular-nums">{tr.dateTime}</td>
                        <td
                          className={`py-3 font-medium ${
                            tr.type === 'Выплата' ? 'text-red-500' : 'text-[#111827]'
                          }`}
                        >
                          {tr.type}
                        </td>
                        <td className="py-3 text-gray-600 tabular-nums">{tr.orderId}</td>
                        <td
                          className={`py-3 text-right font-bold tabular-nums ${
                            tr.amount < 0 ? 'text-red-500' : 'text-[#129642]'
                          }`}
                        >
                          {tr.amount > 0 ? `+${tr.amount} сом` : `${tr.amount} сом`}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {tab === 'support' && (
          <div className="space-y-5 max-w-2xl">
            <h1 className="text-[22px] md:text-[26px] font-extrabold text-[#111827]">Поддержка</h1>
            <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-[16px] font-bold">Диспетчерская служба</h2>
                  <p className="text-[13px] text-gray-500">Горячая линия для курьеров 24/7</p>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 text-[#129642] text-[13px] font-bold tabular-nums">
                  <Phone className="w-4 h-4" /> +996000000000
                </span>
              </div>

              <div className="bg-[#F8F9FB] rounded-2xl p-4 space-y-3 max-h-64 overflow-y-auto">
                {dispatcherMessages.map((msg, i) => (
                  <div
                    key={i}
                    className={`flex flex-col ${
                      msg.sender === 'courier' ? 'items-end' : 'items-start'
                    }`}
                  >
                    <div
                      className={`max-w-[82%] px-3.5 py-2 rounded-2xl text-[13px] ${
                        msg.sender === 'courier'
                          ? 'bg-[#16C458] text-white'
                          : 'bg-white border border-gray-200 text-[#111827]'
                      }`}
                    >
                      {msg.text}
                    </div>
                    <span className="text-[10px] text-gray-400 mt-1">{msg.time}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2">
                {['Клиент не отвечает', 'Задержка в ресторане', 'Проблема с адресом'].map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => sendSupportMessage(q)}
                    className="px-3 py-1.5 rounded-xl bg-gray-100 text-[12px] font-semibold text-gray-700 hover:bg-emerald-50 hover:text-[#129642]"
                  >
                    {q}
                  </button>
                ))}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendSupportMessage(supportDraft);
                }}
                className="flex gap-2"
              >
                <input
                  type="text"
                  value={supportDraft}
                  onChange={(e) => setSupportDraft(e.target.value)}
                  placeholder="Написать диспетчеру..."
                  className="flex-1 h-11 px-3.5 rounded-xl border border-gray-200 text-[14px] focus:border-[#16C458] focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-4 h-11 rounded-xl bg-[#16C458] text-white font-bold text-[14px] flex items-center gap-1.5 hover:bg-[#12AA4B]"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        )}

        {tab === 'map' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h1 className="text-[22px] md:text-[26px] font-extrabold text-[#111827]">
                Карта спроса ({courierCity})
              </h1>
              <span className="text-[13px] font-semibold text-[#129642]">
                {selectedMapZone.label} · {selectedMapZone.orders} активных заказов
              </span>
            </div>

            <div className="bg-white rounded-2xl p-3 border border-gray-100 shadow-sm">
              <div className="relative h-[400px] rounded-xl overflow-hidden bg-[#EAE8E1]">
                <div
                  className="w-full h-full transition-transform duration-200 ease-out origin-center"
                  style={{transform: `scale(${mapZoom})`}}
                >
                  <svg viewBox="0 0 600 400" className="w-full h-full object-cover">
                    <rect width="600" height="400" fill="#ECEAE2" />
                    <path d="M0 150 Q260 120 600 180 L600 320 L0 320 Z" fill="#D5E8C8" />
                    <path d="M0 190 L600 190" stroke="#F5B841" strokeWidth="7" />
                    <path d="M295 0 L295 400" stroke="#F5B841" strokeWidth="6" />
                    <path d="M120 0 L120 400" stroke="#FFFFFF" strokeWidth="3.5" />
                    <path d="M460 0 L460 400" stroke="#FFFFFF" strokeWidth="3.5" />
                    <path d="M0 95 L600 95" stroke="#FFFFFF" strokeWidth="3" />
                    <path d="M0 300 L600 300" stroke="#FFFFFF" strokeWidth="3" />
                    <text x="195" y="183" fontSize="9.5" fontWeight="600" fill="#6B7280">
                      пр. Чуй
                    </text>
                    <text x="304" y="65" fontSize="9.5" fontWeight="600" fill="#6B7280">
                      ул. Байтик Баатыра
                    </text>

                    {MAP_ZONES.map((zone) => {
                      const isSelected = selectedMapZone.id === zone.id;
                      return (
                        <g
                          key={zone.id}
                          onClick={() => setSelectedMapZone(zone)}
                          className="cursor-pointer"
                        >
                          <circle
                            cx={zone.x}
                            cy={zone.y}
                            r={zone.r}
                            fill={zone.color}
                            opacity={isSelected ? 0.35 : 0.18}
                          />
                          <circle
                            cx={zone.x}
                            cy={zone.y}
                            r={zone.r * 0.5}
                            fill={zone.color}
                            opacity={isSelected ? 0.55 : 0.3}
                          />
                          <text
                            x={zone.x}
                            y={zone.y + 4}
                            textAnchor="middle"
                            fontSize="12"
                            fontWeight="bold"
                            fill="#111827"
                          >
                            {zone.label}
                          </text>
                        </g>
                      );
                    })}

                    {/* Live Fetchy Customer Pin */}
                    {liveCustomerOrder && (
                      <g>
                        <circle cx="385" cy="235" r="10" fill="#8B27C9" stroke="#FFFFFF" strokeWidth="3" />
                        <text x="385" y="218" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#8B27C9">
                          #{liveCustomerOrder.trackingCode}
                        </text>
                      </g>
                    )}
                  </svg>
                </div>

                {/* Zoom Controls */}
                <div className="absolute top-3 right-3 flex flex-col gap-1.5 z-10">
                  <button
                    type="button"
                    onClick={() => setMapZoom((z) => Math.min(1.6, +(z + 0.2).toFixed(1)))}
                    aria-label="Zoom in"
                    className="w-8 h-8 rounded-lg bg-white/95 shadow flex items-center justify-center hover:bg-white"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setMapZoom((z) => Math.max(0.9, +(z - 0.2).toFixed(1)))}
                    aria-label="Zoom out"
                    className="w-8 h-8 rounded-lg bg-white/95 shadow flex items-center justify-center hover:bg-white"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                </div>

                <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur rounded-xl p-3 shadow-md flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-full bg-emerald-100 text-[#16C458] flex items-center justify-center">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[13px] font-bold text-[#111827]">{selectedMapZone.label}</div>
                      <div className="text-[11px] text-gray-500">
                        {selectedMapZone.orders} заказов рядом · Высокий спрос
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setIsOnline(true);
                      setTab('home');
                    }}
                    className="px-3.5 py-2 rounded-lg bg-[#16C458] text-white text-[12px] font-bold whitespace-nowrap"
                  >
                    На линию
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div className="absolute inset-0 z-50 bg-black/35 backdrop-blur-[1px] flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-white rounded-3xl p-5 shadow-2xl space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-[17px] font-extrabold text-[#111827]">
                Заказ {selectedOrder.id}
              </h3>
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-1.5 text-[13px] text-gray-600">
              <div>
                Статус: <span className="font-bold text-[#111827]">{selectedOrder.status}</span>
              </div>
              <div>
                Клиент: <span className="font-semibold text-[#111827]">{selectedOrder.customer || 'Клиент'}</span>
              </div>
              <div>
                Адрес: <span className="font-semibold text-[#111827]">{selectedOrder.address}</span>
              </div>
              <div>
                Состав:{' '}
                <span className="font-semibold text-[#111827]">
                  {courierSummary(selectedOrder.itemsSummary || 'Стандартный заказ')}
                </span>
              </div>
              <div className="pt-2 border-t border-gray-100 flex justify-between text-[15px] font-extrabold text-[#111827]">
                <span>Оплата курьеру:</span>
                <span className="text-[#16C458] tabular-nums">
                  {formatSomSpaced(selectedOrder.amount)}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
