import React, {useEffect, useRef, useState} from 'react';
import {
  ArrowDownLeft,
  ArrowLeft,
  ArrowUpRight,
  Bell,
  Bike,
  Car,
  Check,
  CheckCheck,
  ChevronRight,
  ClipboardList,
  Compass,
  CreditCard,
  Footprints,
  Headphones,
  MapPin,
  MessageCircle,
  Mic,
  MicOff,
  Minus,
  Navigation,
  Package,
  Phone,
  PhoneOff,
  Plus,
  Send,
  ShieldCheck,
  User,
  Volume2,
  Wallet,
  X,
  Zap,
} from 'lucide-react';
import {ChatMessage, Order} from '../types';

export type CourierMobTab = 'shift' | 'map' | 'orders' | 'wallet' | 'profile';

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
  {id: 'visa', brand: 'VISA', masked: '•••• 1234', accent: 'bg-[#16C458]'},
  {id: 'elcard', brand: 'ELCARD', masked: '•••• 8821', accent: 'bg-[#8B27C9]'},
];

const WEEKLY_SERIES = [
  {day: 'Пн', som: 1450, orders: 6},
  {day: 'Вт', som: 1820, orders: 8},
  {day: 'Ср', som: 1640, orders: 7},
  {day: 'Чт', som: 2150, orders: 10},
  {day: 'Пт', som: 2680, orders: 12},
  {day: 'Сб', som: 2110, orders: 9},
  {day: 'Вс', som: 1250, orders: 8},
];

interface MapPoint {
  x: number;
  y: number;
}

const DELIVERY_PATH: MapPoint[] = [
  {x: 92, y: 272},  // Точка А (ул. Киевская, 145)
  {x: 224, y: 272}, // Перекрёсток ул. Киевская × ул. Байтик Баатыра
  {x: 224, y: 208}, // Перекрёсток пр. Чуй × ул. Байтик Баатыра
  {x: 304, y: 208}, // Перекрёсток пр. Чуй × ул. Ибраимова
  {x: 304, y: 162}, // Клиент (ул. Ибраимова)
];

const MINI_DELIVERY_PATH: MapPoint[] = [
  {x: 84, y: 102},
  {x: 216, y: 102},
  {x: 216, y: 46},
  {x: 304, y: 46},
  {x: 304, y: 22},
];

const STAGE_NAV_STATE: Array<{
  pos: MapPoint;
  miniPos: MapPoint;
  angle: number;
  completedEndIdx: number;
  remainingStartIdx: number;
  label: string;
  turn: string;
  eta: string;
}> = [
  {
    pos: {x: 68, y: 272},
    miniPos: {x: 56, y: 102},
    angle: 90,
    completedEndIdx: 0,
    remainingStartIdx: 0,
    label: 'Оффер · ул. Киевская, 145',
    turn: 'Примите заказ и направляйтесь к точке А',
    eta: '4 мин до ресторана',
  },
  {
    pos: {x: 92, y: 272},
    miniPos: {x: 84, y: 102},
    angle: 90,
    completedEndIdx: 0,
    remainingStartIdx: 0,
    label: 'Точка А · ул. Киевская, 145',
    turn: 'Заберите заказ и двигайтесь по ул. Киевская',
    eta: '8 мин до клиента',
  },
  {
    pos: {x: 224, y: 208},
    miniPos: {x: 216, y: 46},
    angle: 90,
    completedEndIdx: 3,
    remainingStartIdx: 2,
    label: 'пр. Чуй × ул. Байтик Баатыра',
    turn: 'Прямо по пр. Чуй, затем налево на ул. Ибраимова',
    eta: '4 мин до клиента',
  },
  {
    pos: {x: 304, y: 162},
    miniPos: {x: 304, y: 22},
    angle: 0,
    completedEndIdx: 5,
    remainingStartIdx: 5,
    label: 'Адрес клиента · ул. Ибраимова',
    turn: 'Вы прибыли на место · Передайте заказ',
    eta: 'На месте',
  },
];

const SURGE_ZONES = [
  {area: 'Центр', mult: '1.3x', orders: 14},
  {area: 'пр. Чуй', mult: '1.2x', orders: 9},
  {area: 'мкр. Джал', mult: '1.1x', orders: 6},
];

function buildSvgPath(pts: MapPoint[]): string {
  return pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x} ${p.y}`).join(' ');
}

function formatSomSpaced(n: number): string {
  return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' сом';
}

function useSyncedStorage<T>(key: string, fallback: T): [T, React.Dispatch<React.SetStateAction<T>>] {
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
      // ignore storage quota errors
    }
  }, [key, val]);

  return [val, setVal];
}

export function CourierMobileApp({
  courierName = 'Азамат',
  courierCity = 'Бишкек',
  vehicle: propVehicle,
  onChangeVehicle,
  customerOrders = [],
  customerChatMessages = [],
  onSendCustomerChat,
  onAdvanceCustomerOrder,
  onOpenDashboard,
  onOpenCustomerApp,
  activeTab: controlledTab,
  onTabChange,
}: {
  courierName?: string;
  courierCity?: string;
  vehicle?: 'foot' | 'bike' | 'car';
  onChangeVehicle?: (v: 'foot' | 'bike' | 'car') => void;
  customerOrders?: Order[];
  customerChatMessages?: ChatMessage[];
  onSendCustomerChat?: (text: string) => void;
  onAdvanceCustomerOrder?: (orderId: string, stepIndex: number) => void;
  onOpenDashboard?: () => void;
  onOpenCustomerApp?: () => void;
  activeTab?: CourierMobTab;
  onTabChange?: (tab: CourierMobTab) => void;
}) {
  const [internalTab, setInternalTab] = useState<CourierMobTab>('shift');
  const tab = controlledTab ?? internalTab;
  const setTab = (next: CourierMobTab) => {
    setInternalTab(next);
    onTabChange?.(next);
  };

  const [isOnline, setIsOnline] = useSyncedStorage<boolean>('fetchy_courier_online', true);
  const [vehicle, setVehicle] = useSyncedStorage<'foot' | 'bike' | 'car'>(
    'fetchy_courier_vehicle',
    propVehicle || 'bike'
  );
  const [dispatchStage, setDispatchStage] = useSyncedStorage<0 | 1 | 2 | 3>(
    'fetchy_courier_stage',
    0
  );
  const [todayIncome, setTodayIncome] = useSyncedStorage<number>('fetchy_courier_today_inc', 1250);
  const [todayOrders, setTodayOrders] = useSyncedStorage<number>('fetchy_courier_today_ord', 8);
  const [availablePayout, setAvailablePayout] = useSyncedStorage<number>('fetchy_courier_avail', 3150);
  const [weekIncome, setWeekIncome] = useSyncedStorage<number>('fetchy_courier_week_inc', 13100);
  const [selectedCardIdx, setSelectedCardIdx] = useSyncedStorage<number>('fetchy_courier_card', 0);

  const [ordersHistory, setOrdersHistory] = useSyncedStorage<CourierOrderRow[]>(
    'fetchy_courier_orders',
    [
      {
        id: '#54891',
        status: 'Доставлен',
        address: 'ул. Киевская, 145',
        amount: 150,
        date: '23 окт',
        customer: 'Айгерим К.',
        itemsSummary: 'Ma Si - 48 pcs × 1',
      },
      {
        id: '#54890',
        status: 'Доставлен',
        address: 'пр. Чуй, 200',
        amount: 210,
        date: '23 окт',
        customer: 'Бакыт М.',
        itemsSummary: 'Pepperoni Pizza × 2, Cola',
      },
      {
        id: '#54888',
        status: 'Доставлен',
        address: 'ул. Байтик Баатыра, 70',
        amount: 120,
        date: '22 окт',
        customer: 'Мадина А.',
        itemsSummary: 'Breakfast Box × 1',
      },
    ]
  );

  const [transactions, setTransactions] = useSyncedStorage<TransactionRow[]>(
    'fetchy_courier_tx',
    [
      {dateTime: '23.10.2025, 18:30', type: 'Оплата заказа', orderId: '#54891', amount: 150},
      {dateTime: '23.10.2025, 18:30', type: 'Чаевые', orderId: '#54891', amount: 50},
      {dateTime: '23.10.2025, 17:15', type: 'Оплата заказа', orderId: '#54890', amount: 210},
      {dateTime: '23.10.2025, 16:00', type: 'Выплата', orderId: '—', amount: -5000},
      {dateTime: '22.10.2025, 19:00', type: 'Бонус', orderId: '—', amount: 300},
    ]
  );

  const [selectedQueueId, setSelectedQueueId] = useState<string | null>(null);
  const [overlay, setOverlay] = useState<'none' | 'chat' | 'call' | 'support'>('none');
  const [chatDraft, setChatDraft] = useState('');
  const [callSeconds, setCallSeconds] = useState(0);
  const [callMuted, setCallMuted] = useState(false);
  const [callSpeaker, setCallSpeaker] = useState(false);

  const [ordersFilter, setOrdersFilter] = useState<'Все' | 'В работе' | 'Доставлен'>('Все');
  const [detailOrder, setDetailOrder] = useState<CourierOrderRow | null>(null);
  const [selectedDayIdx, setSelectedDayIdx] = useState(4);
  const [bagChecked, setBagChecked] = useState(true);
  const [soundAlerts, setSoundAlerts] = useState(true);
  const [toast, setToast] = useState<string | null>(null);

  const [supportDraft, setSupportDraft] = useState('');
  const [supportMsgs, setSupportMsgs] = useState([
    {sender: 'dispatcher', text: 'Здравствуйте! Линия поддержки курьеров 24/7 на связи.', time: '14:20'},
  ]);

  const [mapZoom, setMapZoom] = useState(1);
  const [mapPan, setMapPan] = useState({x: 0, y: 0});
  const dragRef = useRef<{active: boolean; startX: number; startY: number; origX: number; origY: number}>({
    active: false,
    startX: 0,
    startY: 0,
    origX: 0,
    origY: 0,
  });

  useEffect(() => {
    if (propVehicle && propVehicle !== vehicle) {
      setVehicle(propVehicle);
    }
  }, [propVehicle, vehicle, setVehicle]);

  useEffect(() => {
    if (overlay !== 'call') {
      setCallSeconds(0);
      return;
    }
    const timer = setInterval(() => setCallSeconds((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, [overlay]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast((prev) => (prev === msg ? null : prev)), 2300);
  };

  const activeCustomerQueue = customerOrders.filter((o) => o.stepIndex < 4);
  const liveOrder =
    activeCustomerQueue.find((o) => o.id === selectedQueueId) || activeCustomerQueue[0];

  const vehicleMultiplier = vehicle === 'car' ? 1.15 : vehicle === 'bike' ? 1.0 : 0.9;
  const activeFee = liveOrder
    ? Math.max(150, Math.round(liveOrder.total * 0.08 * vehicleMultiplier))
    : Math.round(240 * vehicleMultiplier);

  const currentStage = liveOrder
    ? (Math.min(3, Math.max(0, liveOrder.stepIndex)) as 0 | 1 | 2 | 3)
    : dispatchStage;

  const activeNav = STAGE_NAV_STATE[currentStage];
  const completedRoute = DELIVERY_PATH.slice(0, activeNav.completedEndIdx);
  const remainingRoute = DELIVERY_PATH.slice(activeNav.remainingStartIdx);
  const miniCompletedRoute = MINI_DELIVERY_PATH.slice(0, activeNav.completedEndIdx);
  const miniRemainingRoute = MINI_DELIVERY_PATH.slice(activeNav.remainingStartIdx);

  const handleAdvanceOrder = () => {
    if (currentStage < 3) {
      const next = (currentStage + 1) as 1 | 2 | 3;
      setDispatchStage(next);
      if (liveOrder && onAdvanceCustomerOrder) {
        onAdvanceCustomerOrder(liveOrder.id, next);
      }
      showToast(
        next === 1
          ? 'Заказ принят — направляйтесь в ресторан'
          : next === 2
            ? 'Заказ забран — в пути к клиенту'
            : 'Вы прибыли к клиенту'
      );
      return;
    }

    if (liveOrder && onAdvanceCustomerOrder) {
      onAdvanceCustomerOrder(liveOrder.id, 4);
    }

    const orderCode = liveOrder
      ? `#${liveOrder.trackingCode}`
      : `#5489${Math.floor(2 + Math.random() * 7)}`;
    const dest = liveOrder?.addressLabel || 'мкр. Джал, 12';
    const summary = liveOrder
      ? liveOrder.items.map((i) => `${i.name} × ${i.quantity}`).join(', ')
      : 'Pepperoni Pizza × 1';

    setTodayIncome((v) => v + activeFee);
    setTodayOrders((v) => v + 1);
    setAvailablePayout((v) => v + activeFee);
    setWeekIncome((v) => v + activeFee);
    setOrdersHistory((prev) => [
      {
        id: orderCode,
        status: 'Доставлен',
        address: dest,
        amount: activeFee,
        date: 'Сегодня',
        customer: 'Клиент Fetchy',
        itemsSummary: summary,
      },
      ...prev,
    ]);
    setTransactions((prev) => [
      {dateTime: 'Сегодня, сейчас', type: 'Оплата заказа', orderId: orderCode, amount: activeFee},
      ...prev,
    ]);
    setDispatchStage(0);
    showToast(`Заказ ${orderCode} доставлен (+${activeFee} сом)`);
  };

  const handleSkipOffer = () => {
    if (activeCustomerQueue.length > 1 && liveOrder) {
      const idx = activeCustomerQueue.findIndex((o) => o.id === liveOrder.id);
      const next = activeCustomerQueue[(idx + 1) % activeCustomerQueue.length];
      setSelectedQueueId(next.id);
    }
    setDispatchStage(0);
    showToast('Предложение пропущено');
  };

  const handlePayout = () => {
    if (availablePayout < 1000) {
      showToast('Минимальная сумма вывода — 1 000 сом');
      return;
    }
    const amt = availablePayout;
    const card = PAYOUT_CARDS[selectedCardIdx] || PAYOUT_CARDS[0];
    setAvailablePayout(0);
    setTransactions((prev) => [
      {dateTime: 'Сегодня, сейчас', type: 'Выплата', orderId: '—', amount: -amt},
      ...prev,
    ]);
    showToast(`Выплата ${formatSomSpaced(amt)} отправлена на ${card.brand} ${card.masked}`);
  };

  const activeRows: CourierOrderRow[] = activeCustomerQueue.map((o) => ({
    id: `#${o.trackingCode}`,
    status: 'В работе',
    address: o.addressLabel || 'Bishkek, Kyrgyzstan',
    amount: Math.max(150, Math.round(o.total * 0.08)),
    date: 'Сейчас',
    customer: 'Клиент Fetchy',
    itemsSummary: o.items.map((i) => `${i.name} × ${i.quantity}`).join(', '),
  }));

  const combinedOrders = [...activeRows, ...ordersHistory];
  const visibleOrders =
    ordersFilter === 'Все'
      ? combinedOrders
      : combinedOrders.filter((o) => o.status === ordersFilter);

  const stageButtonLabel =
    currentStage === 0
      ? 'Принять заказ'
      : currentStage === 1
        ? 'Забрал заказ'
        : currentStage === 2
          ? 'Прибыл на место'
          : `Завершить · +${activeFee} сом`;

  const callMins = String(Math.floor(callSeconds / 60)).padStart(2, '0');
  const callSecs = String(callSeconds % 60).padStart(2, '0');
  const dailyGoalPct = Math.min(100, Math.round((todayOrders / 12) * 100));
  const avgOrderSom =
    ordersHistory.length > 0
      ? Math.round(ordersHistory.reduce((s, r) => s + r.amount, 0) / ordersHistory.length)
      : 160;

  return (
    <div className="h-full w-full bg-[#F6F7F9] flex flex-col relative overflow-hidden">
      {/* Crisp Top Bar */}
      <header className="bg-white/95 backdrop-blur-md px-4 pt-2.5 pb-2.5 border-b border-gray-200/70 flex items-center justify-between gap-2 shrink-0 z-20">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-2xl bg-[#111622] text-white font-extrabold text-[14px] flex items-center justify-center shrink-0">
            {courierName.slice(0, 1).toUpperCase()}
          </div>
          <div className="min-w-0">
            <div className="text-[14px] font-extrabold text-[#111622] tracking-tight truncate">
              {courierName}
            </div>
            <div className="text-[11px] font-medium text-gray-500 truncate">
              {courierCity} · {vehicle === 'car' ? 'Авто' : vehicle === 'bike' ? 'Вело' : 'Пешком'}
            </div>
          </div>
        </div>

        {/* Tactile Shift Toggle Switch */}
        <button
          type="button"
          role="switch"
          aria-checked={isOnline}
          onClick={() => {
            const next = !isOnline;
            setIsOnline(next);
            showToast(next ? 'Вы вышли на линию' : 'Смена на паузе');
          }}
          className={`h-9 pl-3 pr-1.5 rounded-full flex items-center gap-2 text-[12px] font-bold transition-colors shrink-0 ${
            isOnline
              ? 'bg-[#111622] text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          <span>{isOnline ? 'На линии' : 'Оффлайн'}</span>
          <span
            className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors ${
              isOnline ? 'bg-[#16C458] text-white' : 'bg-white text-gray-400'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
          </span>
        </button>
      </header>

      {/* Main Content */}
      <div
        className={`flex-1 relative ${
          tab === 'map' ? 'overflow-hidden' : 'overflow-y-auto no-scrollbar pb-24'
        }`}
      >
        {tab === 'shift' && (
          <div className="p-4 space-y-3.5">
            {/* Obsidian Shift Hero Earnings Card */}
            <div className="rounded-3xl bg-gradient-to-br from-[#111622] via-[#171F30] to-[#0E291D] p-4.5 text-white shadow-lg shadow-slate-900/15">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-[11px] font-medium text-slate-300">Заработано сегодня</div>
                  <div className="text-[28px] font-extrabold tracking-tight tabular-nums leading-tight mt-0.5">
                    {formatSomSpaced(todayIncome)}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[11px] font-medium text-slate-300">Рейтинг</div>
                  <div className="text-[15px] font-extrabold text-[#4ADE80] tabular-nums mt-0.5">
                    4.95 ★
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 text-[11.5px] text-slate-300 mt-2">
                <span className="tabular-nums font-semibold text-white">{todayOrders} из 12 заказов</span>
                <span aria-hidden="true">·</span>
                <span>Цель смены: +500 сом</span>
              </div>

              <div className="mt-2.5 h-1.5 w-full rounded-full bg-white/15 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#16C458] transition-all duration-300"
                  style={{width: `${dailyGoalPct}%`}}
                />
              </div>
            </div>

            {/* Segmented Transport Mode Selector */}
            <div className="bg-[#EAECEF] rounded-2xl p-1 grid grid-cols-3 gap-1">
              {(
                [
                  {id: 'foot', label: 'Пешком', icon: Footprints},
                  {id: 'bike', label: 'Вело', icon: Bike},
                  {id: 'car', label: 'Авто', icon: Car},
                ] as const
              ).map(({id, label, icon: Icon}) => {
                const active = vehicle === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      setVehicle(id);
                      onChangeVehicle?.(id);
                    }}
                    className={`h-9 rounded-xl text-[12px] font-bold flex items-center justify-center gap-1.5 transition-all ${
                      active
                        ? 'bg-white text-[#111622] shadow-sm'
                        : 'text-gray-600 hover:text-[#111622]'
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 ${active ? 'text-[#16C458]' : ''}`} />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>

            {!isOnline ? (
              <div className="bg-white rounded-3xl p-5 border border-gray-200/70 shadow-sm space-y-4">
                <div className="text-center space-y-1.5 pt-1">
                  <div className="w-12 h-12 rounded-2xl bg-[#E9FBEF] text-[#129642] mx-auto flex items-center justify-center">
                    <Compass className="w-6 h-6" />
                  </div>
                  <h2 className="text-[18px] font-extrabold text-[#111622]">Смена не активна</h2>
                  <p className="text-[13px] text-gray-500 leading-relaxed">
                    {activeCustomerQueue.length > 0
                      ? `Ожидают ${activeCustomerQueue.length} заказ(ов) из Fetchy. Выйдите на линию.`
                      : 'Повышенные коэффициенты в городе действуют прямо сейчас:'}
                  </p>
                </div>

                {/* Surge Zones Preview */}
                <div className="grid grid-cols-3 gap-2">
                  {SURGE_ZONES.map((z) => (
                    <div
                      key={z.area}
                      className="rounded-2xl bg-[#F6F7F9] px-2.5 py-2.5 text-center border border-gray-100"
                    >
                      <div className="text-[13px] font-extrabold text-[#129642] tabular-nums">{z.mult}</div>
                      <div className="text-[11px] font-semibold text-[#111622] mt-0.5 truncate">{z.area}</div>
                      <div className="text-[10px] text-gray-400 tabular-nums">{z.orders} зак.</div>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setIsOnline(true)}
                  className="w-full h-12 rounded-2xl bg-[#16C458] text-white font-bold text-[15px] shadow-md shadow-[#16C458]/25 hover:bg-[#12AA4B] active:scale-[0.99] transition-all"
                >
                  Выйти на линию
                </button>
              </div>
            ) : (
              /* Active Order Dispatch Card */
              <div className="bg-white rounded-3xl border border-gray-200/70 shadow-sm overflow-hidden">
                {/* Interactive Mini Street Map Header */}
                <button
                  type="button"
                  onClick={() => setTab('map')}
                  className="w-full h-32 bg-[#F1EFEA] relative block text-left overflow-hidden group"
                >
                  <svg viewBox="0 0 380 144" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice">
                    <rect width="380" height="144" fill="#F1EFEA" />
                    {/* Blocks & Parks aligned between streets */}
                    <rect x="26" y="56" width="88" height="36" rx="5" fill="#D5ECC5" />
                    <rect x="140" y="10" width="64" height="28" rx="5" fill="#CDE8BA" />
                    <rect x="228" y="56" width="64" height="36" rx="5" fill="#E6E2D8" />
                    <rect x="140" y="56" width="64" height="36" rx="5" fill="#E6E2D8" />
                    {/* Canal (east, under bridges) */}
                    <path d="M344 0 Q352 72 340 144" stroke="#A5D8F3" strokeWidth="8" fill="none" />
                    {/* Secondary Streets */}
                    <g stroke="#DFDBD0" strokeWidth="7" strokeLinecap="round" fill="none">
                      <path d="M0 102 L380 102" />
                      <path d="M128 0 L128 144" />
                      <path d="M304 0 L304 144" />
                    </g>
                    <g stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" fill="none">
                      <path d="M0 102 L380 102" />
                      <path d="M128 0 L128 144" />
                      <path d="M304 0 L304 144" />
                    </g>
                    {/* Main Arterials (пр. Чуй & ул. Байтик Баатыра) */}
                    <g stroke="#E3A83B" strokeWidth="8.5" strokeLinecap="round" fill="none">
                      <path d="M0 46 L380 46" />
                      <path d="M216 0 L216 144" />
                    </g>
                    <g stroke="#F8C862" strokeWidth="6" strokeLinecap="round" fill="none">
                      <path d="M0 46 L380 46" />
                      <path d="M216 0 L216 144" />
                    </g>
                    {/* Street-locked Route */}
                    {currentStage === 0 && (
                      <path
                        d={`M${activeNav.miniPos.x} ${activeNav.miniPos.y} L${MINI_DELIVERY_PATH[0].x} ${MINI_DELIVERY_PATH[0].y}`}
                        stroke="#16C458"
                        strokeWidth="3.5"
                        strokeDasharray="4 4"
                        strokeLinecap="round"
                        fill="none"
                      />
                    )}
                    {miniCompletedRoute.length > 1 && (
                      <path
                        d={buildSvgPath(miniCompletedRoute)}
                        stroke="#9CA3AF"
                        strokeWidth="4"
                        strokeDasharray="5 4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fill="none"
                      />
                    )}
                    {miniRemainingRoute.length > 1 && (
                      <>
                        <path
                          d={buildSvgPath(miniRemainingRoute)}
                          stroke="#FFFFFF"
                          strokeWidth="7.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          fill="none"
                        />
                        <path
                          d={buildSvgPath(miniRemainingRoute)}
                          stroke="#16C458"
                          strokeWidth="4.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          fill="none"
                        />
                      </>
                    )}
                    {/* Точка А & Клиент */}
                    <circle cx={MINI_DELIVERY_PATH[0].x} cy={MINI_DELIVERY_PATH[0].y} r="5.5" fill="#FFFFFF" stroke="#8B27C9" strokeWidth="3" />
                    <circle cx={MINI_DELIVERY_PATH[4].x} cy={MINI_DELIVERY_PATH[4].y} r="6.5" fill="#111622" stroke="#FFFFFF" strokeWidth="2.5" />
                    {/* Courier Marker */}
                    <g
                      style={{
                        transform: `translate(${activeNav.miniPos.x}px, ${activeNav.miniPos.y}px)`,
                        transition: 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1)',
                      }}
                    >
                      <circle r="14" fill="#16C458" opacity="0.22" />
                      <circle r="9" fill="#16C458" stroke="#FFFFFF" strokeWidth="2.5" />
                      <g transform={`rotate(${activeNav.angle})`}>
                        <polygon points="0,-4.5 3.5,3.5 0,1.5 -3.5,3.5" fill="#FFFFFF" />
                      </g>
                    </g>
                  </svg>
                  <div className="absolute inset-x-0 bottom-0 h-11 bg-gradient-to-t from-black/35 to-transparent pointer-events-none" />
                  <span className="absolute right-2.5 bottom-2.5 px-2.5 py-1 rounded-xl bg-white/95 shadow-sm text-[11px] font-bold text-[#111622] flex items-center gap-1">
                    <Navigation className="w-3 h-3 text-[#16C458]" />
                    <span>Навигатор</span>
                  </span>
                </button>

                <div className="p-4 space-y-3.5">
                  {activeCustomerQueue.length > 1 && (
                    <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-2.5 border-b border-gray-100">
                      <span className="text-[11px] font-semibold text-gray-400 shrink-0">Очередь:</span>
                      {activeCustomerQueue.map((q) => (
                        <button
                          key={q.id}
                          type="button"
                          onClick={() => setSelectedQueueId(q.id)}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold shrink-0 tabular-nums transition-colors ${
                            liveOrder?.id === q.id
                              ? 'bg-[#111622] text-white'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          #{q.trackingCode}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Order Title & Fee */}
                  <div className="flex items-baseline justify-between gap-2">
                    <div>
                      <div className="text-[14px] font-extrabold text-[#111622] tabular-nums">
                        {liveOrder ? `Заказ #${liveOrder.trackingCode}` : 'Заказ #54892'}
                      </div>
                      <div className="text-[11.5px] text-gray-500 mt-0.5 tabular-nums">
                        2.4 км · {activeNav.eta}
                      </div>
                    </div>
                    <div className="text-[22px] font-extrabold text-[#16C458] tabular-nums">
                      +{activeFee} сом
                    </div>
                  </div>

                  {/* Connected Route Points Timeline */}
                  <div className="bg-[#F6F7F9] rounded-2xl p-3.5 relative">
                    <div className="flex items-stretch gap-3">
                      <div className="flex flex-col items-center py-1 shrink-0">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#8B27C9] ring-4 ring-[#8B27C9]/15" />
                        <span className="flex-1 w-0 border-l-2 border-dashed border-gray-300 my-1" />
                        <span className="w-2.5 h-2.5 rounded-full bg-[#16C458] ring-4 ring-[#16C458]/15" />
                      </div>
                      <div className="flex-1 min-w-0 space-y-2.5">
                        <div>
                          <div className="text-[10.5px] font-semibold text-gray-400">Забрать (1.1 км)</div>
                          <div className="text-[13px] font-bold text-[#111622] truncate">
                            ул. Киевская, 145 · Fetchy Hub
                          </div>
                        </div>
                        <div>
                          <div className="text-[10.5px] font-semibold text-gray-400">Доставить (1.3 км)</div>
                          <div className="text-[13px] font-bold text-[#111622] truncate">
                            {liveOrder?.addressLabel || 'мкр. Джал, д. 12, кв. 45'}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {liveOrder && (
                    <div className="flex items-center gap-2 text-[12px] text-gray-600 px-0.5">
                      <Package className="w-4 h-4 text-gray-400 shrink-0" />
                      <span className="truncate">
                        {liveOrder.items.map((i) => `${i.name} × ${i.quantity}`).join(', ')}
                      </span>
                    </div>
                  )}

                  {/* Stage Step Bar */}
                  <div className="grid grid-cols-4 gap-1.5 pt-0.5">
                    {['Оффер', 'К точке А', 'К клиенту', 'Выдача'].map((label, idx) => (
                      <div key={label}>
                        <div
                          className={`h-1.5 rounded-full transition-colors ${
                            idx <= currentStage ? 'bg-[#16C458]' : 'bg-gray-200'
                          }`}
                        />
                        <div
                          className={`text-[10px] mt-1 truncate ${
                            idx === currentStage ? 'font-bold text-[#111622]' : 'text-gray-400'
                          }`}
                        >
                          {label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Primary Action & Contact Row */}
                  <div className="flex items-center gap-2 pt-1">
                    {currentStage === 0 ? (
                      <button
                        type="button"
                        onClick={handleSkipOffer}
                        className="h-12 px-4 rounded-2xl bg-gray-100 text-gray-700 font-bold text-[13px] hover:bg-gray-200 transition-colors"
                      >
                        Пропустить
                      </button>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() => setOverlay('call')}
                          aria-label="Позвонить клиенту"
                          className="w-12 h-12 rounded-2xl bg-gray-100 text-[#111622] flex items-center justify-center hover:bg-gray-200 shrink-0 transition-colors"
                        >
                          <Phone className="w-5 h-5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setOverlay('chat')}
                          aria-label="Чат с клиентом"
                          className="w-12 h-12 rounded-2xl bg-[#F3E8FA] text-[#8B27C9] flex items-center justify-center hover:bg-[#EAD8F6] relative shrink-0 transition-colors"
                        >
                          <MessageCircle className="w-5 h-5" />
                          {customerChatMessages.length > 0 && (
                            <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#8B27C9] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                              {customerChatMessages.length}
                            </span>
                          )}
                        </button>
                      </>
                    )}

                    <button
                      type="button"
                      onClick={handleAdvanceOrder}
                      className="flex-1 h-12 rounded-2xl bg-[#16C458] text-white font-bold text-[14px] shadow-md shadow-[#16C458]/25 hover:bg-[#12AA4B] active:scale-[0.99] transition-all tabular-nums"
                    >
                      {stageButtonLabel}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {tab === 'map' && (
          <div className="h-full w-full relative flex flex-col">
            {/* Floating Obsidian Turn-by-Turn Navigation HUD */}
            <div className="absolute top-3 left-3 right-3 z-10 bg-[#111622]/95 backdrop-blur-md text-white rounded-2xl px-4 py-3 shadow-xl flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#16C458] flex items-center justify-center shrink-0">
                <Navigation className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[13px] font-bold leading-snug">{activeNav.turn}</div>
                <div className="text-[11px] text-slate-300 truncate mt-0.5 tabular-nums">
                  {activeNav.label} · {activeNav.eta}
                </div>
              </div>
            </div>

            {/* Edge-to-Edge Interactive Bishkek Street Map (portrait-calibrated) */}
            <div
              className="flex-1 relative overflow-hidden cursor-grab active:cursor-grabbing select-none bg-[#F1EFEA]"
              onPointerDown={(e) => {
                dragRef.current = {
                  active: true,
                  startX: e.clientX,
                  startY: e.clientY,
                  origX: mapPan.x,
                  origY: mapPan.y,
                };
              }}
              onPointerMove={(e) => {
                if (!dragRef.current.active) return;
                setMapPan({
                  x: Math.max(-100, Math.min(100, dragRef.current.origX + (e.clientX - dragRef.current.startX))),
                  y: Math.max(-90, Math.min(90, dragRef.current.origY + (e.clientY - dragRef.current.startY))),
                });
              }}
              onPointerUp={() => {
                dragRef.current.active = false;
              }}
              onPointerLeave={() => {
                dragRef.current.active = false;
              }}
            >
              <div
                className="w-full h-full transition-transform duration-150 ease-out origin-center"
                style={{transform: `translate(${mapPan.x}px, ${mapPan.y}px) scale(${mapZoom})`}}
              >
                <svg viewBox="0 0 380 560" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice">
                  <rect width="380" height="560" fill="#F1EFEA" />

                  {/* City Blocks neatly tucked inside street rectangles */}
                  <rect x="12" y="92" width="46" height="44" rx="6" fill="#E6E2D8" />
                  <rect x="78" y="92" width="56" height="44" rx="6" fill="#E6E2D8" />
                  <rect x="154" y="92" width="58" height="44" rx="6" fill="#E6E2D8" />
                  <rect x="234" y="92" width="58" height="44" rx="6" fill="#E6E2D8" />

                  <rect x="78" y="156" width="56" height="42" rx="6" fill="#E6E2D8" />
                  <rect x="234" y="156" width="58" height="42" rx="6" fill="#E6E2D8" />
                  <rect x="154" y="218" width="58" height="44" rx="6" fill="#E6E2D8" />
                  <rect x="234" y="218" width="58" height="44" rx="6" fill="#E6E2D8" />
                  <rect x="78" y="282" width="56" height="46" rx="6" fill="#E6E2D8" />
                  <rect x="154" y="282" width="58" height="46" rx="6" fill="#E6E2D8" />
                  <rect x="234" y="282" width="58" height="46" rx="6" fill="#E6E2D8" />
                  <rect x="154" y="348" width="58" height="46" rx="6" fill="#E6E2D8" />
                  <rect x="234" y="348" width="58" height="46" rx="6" fill="#E6E2D8" />

                  {/* Parks between avenues */}
                  <rect x="154" y="156" width="58" height="42" rx="8" fill="#CDE8BA" />
                  <rect x="78" y="218" width="56" height="44" rx="8" fill="#D5ECC5" />
                  <rect x="78" y="348" width="56" height="46" rx="8" fill="#CDE8BA" />

                  {/* Alamedin Canal (cleanly on the east, passing under road bridges) */}
                  <path
                    d="M344 0 Q354 165 338 320 T346 560"
                    stroke="#A5D8F3"
                    strokeWidth="10"
                    strokeLinecap="round"
                    fill="none"
                  />

                  {/* Secondary Grid Streets (with crisp casings & bridges over canal) */}
                  <g stroke="#DFDBD0" strokeWidth="7.5" strokeLinecap="round" fill="none">
                    <path d="M0 144 L380 144" />
                    <path d="M0 272 L380 272" />
                    <path d="M0 338 L380 338" />
                    <path d="M0 404 L380 404" />
                    <path d="M144 0 L144 560" />
                    <path d="M304 0 L304 560" />
                  </g>
                  <g stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" fill="none">
                    <path d="M0 144 L380 144" />
                    <path d="M0 272 L380 272" />
                    <path d="M0 338 L380 338" />
                    <path d="M0 404 L380 404" />
                    <path d="M144 0 L144 560" />
                    <path d="M304 0 L304 560" />
                  </g>

                  {/* Major Arterial Avenues (пр. Чуй, пр. Манаса, ул. Байтик Баатыра) */}
                  <g stroke="#E3A83B" strokeWidth="9.5" strokeLinecap="round" fill="none">
                    <path d="M0 208 L380 208" />
                    <path d="M68 0 L68 560" />
                    <path d="M224 0 L224 560" />
                  </g>
                  <g stroke="#F8C862" strokeWidth="6.5" strokeLinecap="round" fill="none">
                    <path d="M0 208 L380 208" />
                    <path d="M68 0 L68 560" />
                    <path d="M224 0 L224 560" />
                  </g>

                  {/* Demand Hotspot Zones */}
                  <circle cx="224" cy="208" r="32" fill="#16C458" opacity="0.12" />
                  <circle cx="144" cy="272" r="24" fill="#8B27C9" opacity="0.1" />

                  {/* Accurate Bishkek Street Labels */}
                  <g
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    fontSize="8.5"
                    fontWeight="700"
                    fill="#5B6472"
                    stroke="#FFFFFF"
                    strokeWidth="2.8"
                    paintOrder="stroke"
                  >
                    <text x="152" y="136">ул. Фрунзе</text>
                    <text x="236" y="198" fill="#374151">пр. Чуй</text>
                    <text x="148" y="263">ул. Киевская</text>
                    <text x="234" y="330">ул. Московская</text>
                    <text x="158" y="180" fontSize="8" fill="#15803D">Дубовый парк</text>
                    <text x="82" y="374" fontSize="8" fill="#15803D">Парк</text>
                    <text x="218" y="376" transform="rotate(-90 218 376)">ул. Байтик Баатыра</text>
                    <text x="62" y="190" transform="rotate(-90 62 190)">пр. Манаса</text>
                    <text x="314" y="294" transform="rotate(-90 314 294)">ул. Ибраимова</text>
                  </g>

                  {/* Approach Path before accepting offer */}
                  {currentStage === 0 && (
                    <path
                      d={`M${activeNav.pos.x} ${activeNav.pos.y} L${DELIVERY_PATH[0].x} ${DELIVERY_PATH[0].y}`}
                      stroke="#16C458"
                      strokeWidth="4.5"
                      strokeDasharray="6 5"
                      strokeLinecap="round"
                      fill="none"
                    />
                  )}

                  {/* Completed Trail (strictly along streets) */}
                  {completedRoute.length > 1 && (
                    <path
                      d={buildSvgPath(completedRoute)}
                      stroke="#9CA3AF"
                      strokeWidth="4.5"
                      strokeDasharray="6 5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="none"
                    />
                  )}

                  {/* Active Route (strictly along streets) */}
                  {remainingRoute.length > 1 && (
                    <>
                      <path
                        d={buildSvgPath(remainingRoute)}
                        stroke="#FFFFFF"
                        strokeWidth="8.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fill="none"
                      />
                      <path
                        d={buildSvgPath(remainingRoute)}
                        stroke="#16C458"
                        strokeWidth="5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fill="none"
                      />
                    </>
                  )}

                  {/* Pickup & Client Markers */}
                  <g transform={`translate(${DELIVERY_PATH[0].x}, ${DELIVERY_PATH[0].y})`}>
                    <circle r="7.5" fill="#FFFFFF" stroke="#8B27C9" strokeWidth="3" />
                    <text
                      x="0"
                      y="-13"
                      textAnchor="middle"
                      fontSize="8.5"
                      fontWeight="700"
                      fill="#8B27C9"
                      stroke="#FFFFFF"
                      strokeWidth="2.8"
                      paintOrder="stroke"
                    >
                      Точка А
                    </text>
                  </g>
                  <g transform={`translate(${DELIVERY_PATH[4].x}, ${DELIVERY_PATH[4].y})`}>
                    <circle r="13" fill="#111622" opacity="0.14" />
                    <circle r="8" fill="#111622" stroke="#FFFFFF" strokeWidth="3" />
                    <text
                      x="0"
                      y="-14"
                      textAnchor="middle"
                      fontSize="8.5"
                      fontWeight="700"
                      fill="#111622"
                      stroke="#FFFFFF"
                      strokeWidth="2.8"
                      paintOrder="stroke"
                    >
                      Клиент
                    </text>
                  </g>

                  {/* Courier Live Marker with exact travel heading */}
                  <g
                    style={{
                      transform: `translate(${activeNav.pos.x}px, ${activeNav.pos.y}px)`,
                      transition: 'transform 500ms cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                  >
                    <circle r="20" fill="#16C458" opacity="0.2" />
                    <circle r="12" fill="#16C458" stroke="#FFFFFF" strokeWidth="3" />
                    <g transform={`rotate(${activeNav.angle})`}>
                      <polygon points="0,-6 4.5,5 0,2.5 -4.5,5" fill="#FFFFFF" />
                    </g>
                  </g>
                </svg>
              </div>

              {/* Zoom & Recenter Controls */}
              <div className="absolute right-3 bottom-[164px] flex flex-col gap-1.5 z-10">
                <button
                  type="button"
                  onClick={() => setMapZoom((z) => Math.min(1.8, +(z + 0.25).toFixed(2)))}
                  aria-label="Приблизить"
                  className="w-9 h-9 rounded-xl bg-white/95 shadow-md flex items-center justify-center text-[#111622] hover:bg-white"
                >
                  <Plus className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setMapZoom((z) => Math.max(0.9, +(z - 0.25).toFixed(2)))}
                  aria-label="Отдалить"
                  className="w-9 h-9 rounded-xl bg-white/95 shadow-md flex items-center justify-center text-[#111622] hover:bg-white"
                >
                  <Minus className="w-4 h-4" />
                </button>
                {(mapPan.x !== 0 || mapPan.y !== 0 || mapZoom !== 1) && (
                  <button
                    type="button"
                    onClick={() => {
                      setMapPan({x: 0, y: 0});
                      setMapZoom(1);
                    }}
                    aria-label="Центрировать"
                    className="w-9 h-9 rounded-xl bg-[#111622] text-white shadow-md flex items-center justify-center"
                  >
                    <Compass className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Floating Bottom Delivery Action Sheet (cleanly above bottom nav) */}
              <div className="absolute bottom-[84px] left-3 right-3 bg-white/95 backdrop-blur-md border border-gray-200/70 rounded-2xl p-3.5 shadow-xl flex items-center justify-between gap-2.5 z-10">
                <div className="min-w-0">
                  <div className="text-[13px] font-extrabold text-[#111622] truncate tabular-nums">
                    {liveOrder ? `#${liveOrder.trackingCode}` : '#54892'} · +{activeFee} сом
                  </div>
                  <div className="text-[11.5px] text-gray-500 truncate mt-0.5">
                    {liveOrder?.addressLabel || 'мкр. Джал, д. 12'}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleAdvanceOrder}
                  className="px-4 h-10 rounded-xl bg-[#16C458] text-white text-[12px] font-bold shrink-0 shadow-sm hover:bg-[#12AA4B]"
                >
                  {stageButtonLabel}
                </button>
              </div>
            </div>
          </div>
        )}

        {tab === 'orders' && (
          <div className="p-4 space-y-3.5">
            <div className="flex items-baseline justify-between">
              <h1 className="text-[20px] font-extrabold text-[#111622]">Мои заказы</h1>
              <span className="text-[12px] font-medium text-gray-500 tabular-nums">
                {combinedOrders.length} зак. · ср. {avgOrderSom} сом
              </span>
            </div>

            <div className="grid grid-cols-3 gap-1 bg-[#EAECEF] p-1 rounded-xl">
              {(['Все', 'В работе', 'Доставлен'] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setOrdersFilter(f)}
                  className={`h-8 rounded-lg text-[12px] font-bold transition-all ${
                    ordersFilter === f
                      ? 'bg-white text-[#111622] shadow-sm'
                      : 'text-gray-600 hover:text-[#111622]'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>

            {visibleOrders.length === 0 ? (
              <div className="bg-white rounded-2xl p-8 text-center border border-gray-200/70">
                <p className="text-[14px] font-semibold text-gray-600">Заказов в этом статусе нет</p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {visibleOrders.map((row) => (
                  <button
                    key={`${row.id}-${row.status}`}
                    type="button"
                    onClick={() => setDetailOrder(row)}
                    className="w-full bg-white rounded-2xl p-3.5 border border-gray-200/70 shadow-sm text-left flex items-center justify-between gap-3 hover:border-[#16C458]/50 transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 text-[12.5px]">
                        <span className="font-extrabold text-[#111622] tabular-nums">{row.id}</span>
                        <span className="text-gray-300">·</span>
                        <span
                          className={`font-bold ${
                            row.status === 'В работе' ? 'text-[#8B27C9]' : 'text-[#129642]'
                          }`}
                        >
                          {row.status}
                        </span>
                        <span className="text-gray-300">·</span>
                        <span className="text-gray-400 tabular-nums">{row.date}</span>
                      </div>
                      <div className="text-[13px] font-semibold text-gray-700 truncate mt-1">
                        ул. Киевская, 145 → {row.address}
                      </div>
                    </div>
                    <div className="text-right shrink-0 flex items-center gap-1.5">
                      <span className="text-[15px] font-extrabold text-[#16C458] tabular-nums">
                        +{row.amount} сом
                      </span>
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === 'wallet' && (
          <div className="p-4 space-y-4">
            <h1 className="text-[20px] font-extrabold text-[#111622]">Доход и выплаты</h1>

            {/* Obsidian & Emerald Debit Balance Card */}
            <div className="rounded-3xl bg-gradient-to-br from-[#111622] via-[#172033] to-[#0D2B1F] p-5 text-white shadow-xl shadow-slate-900/20 space-y-4">
              <div className="flex items-center justify-between text-[12px]">
                <span className="text-slate-300 font-medium">Доступно к выводу</span>
                <span className="text-[#4ADE80] font-semibold tabular-nums">
                  Неделя: {formatSomSpaced(weekIncome)}
                </span>
              </div>

              <div className="text-[32px] font-extrabold tabular-nums tracking-tight leading-none">
                {formatSomSpaced(availablePayout)}
              </div>

              <div className="grid grid-cols-2 gap-2">
                {PAYOUT_CARDS.map((card, idx) => (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => setSelectedCardIdx(idx)}
                    className={`h-10 px-3 rounded-xl text-[12px] font-bold flex items-center justify-center gap-1.5 transition-all ${
                      selectedCardIdx === idx
                        ? 'bg-white text-[#111622] shadow-sm'
                        : 'bg-white/10 text-slate-200 hover:bg-white/15'
                    }`}
                  >
                    <span className={`w-2 h-2 rounded-full ${card.accent}`} />
                    <span className="tabular-nums">
                      {card.brand} {card.masked}
                    </span>
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={handlePayout}
                className="w-full h-11 rounded-xl bg-[#16C458] text-white font-bold text-[14px] hover:bg-[#12AA4B] active:scale-[0.99] transition-all"
              >
                Вывести на карту
              </button>
            </div>

            {/* 7-Day Interactive Bar Chart */}
            <div className="bg-white rounded-2xl p-4 border border-gray-200/70 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[14px] font-bold text-[#111622]">Статистика недели</span>
                <span className="text-[12px] font-bold text-[#129642] tabular-nums">
                  {WEEKLY_SERIES[selectedDayIdx].day}: {formatSomSpaced(WEEKLY_SERIES[selectedDayIdx].som)} ·{' '}
                  {WEEKLY_SERIES[selectedDayIdx].orders} зак.
                </span>
              </div>
              <div className="h-32 flex items-end gap-2 pt-4 border-b border-gray-100 pb-2">
                {WEEKLY_SERIES.map((d, idx) => {
                  const isSel = selectedDayIdx === idx;
                  return (
                    <button
                      key={d.day}
                      type="button"
                      onClick={() => setSelectedDayIdx(idx)}
                      className="flex-1 h-full flex flex-col items-center justify-end gap-1 group"
                    >
                      {isSel && (
                        <span className="text-[10px] font-extrabold text-[#111622] tabular-nums">
                          {d.som}
                        </span>
                      )}
                      <div
                        className={`w-full rounded-t-lg transition-all ${
                          isSel ? 'bg-[#16C458]' : 'bg-[#D1FADF] group-hover:bg-[#A6F4C5]'
                        }`}
                        style={{height: `${Math.round((d.som / 2680) * 76)}%`}}
                      />
                    </button>
                  );
                })}
              </div>
              <div className="grid grid-cols-7 gap-2 text-center mt-1.5">
                {WEEKLY_SERIES.map((d, idx) => (
                  <span
                    key={d.day}
                    className={`text-[10.5px] font-semibold ${
                      selectedDayIdx === idx ? 'text-[#111622] font-extrabold' : 'text-gray-400'
                    }`}
                  >
                    {d.day}
                  </span>
                ))}
              </div>
            </div>

            {/* Transaction Ledger */}
            <div className="bg-white rounded-2xl p-4 border border-gray-200/70 shadow-sm space-y-2">
              <h2 className="text-[14px] font-bold text-[#111622]">Последние операции</h2>
              <div className="divide-y divide-gray-100">
                {transactions.slice(0, 6).map((tr, i) => {
                  const isOut = tr.amount < 0;
                  return (
                    <div key={i} className="py-2.5 flex items-center justify-between gap-2.5 text-[13px]">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div
                          className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                            isOut ? 'bg-red-50 text-red-500' : 'bg-[#E9FBEF] text-[#129642]'
                          }`}
                        >
                          {isOut ? (
                            <ArrowUpRight className="w-4 h-4" />
                          ) : (
                            <ArrowDownLeft className="w-4 h-4" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <div className="font-semibold text-[#111622] truncate">
                            {tr.type} {tr.orderId !== '—' ? tr.orderId : ''}
                          </div>
                          <div className="text-[11px] text-gray-400 tabular-nums">{tr.dateTime}</div>
                        </div>
                      </div>
                      <div
                        className={`font-extrabold tabular-nums shrink-0 ${
                          isOut ? 'text-red-500' : 'text-[#129642]'
                        }`}
                      >
                        {tr.amount > 0 ? `+${tr.amount} сом` : `${tr.amount} сом`}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {tab === 'profile' && (
          <div className="p-4 space-y-4">
            {/* Obsidian Courier ID Banner */}
            <div className="rounded-3xl bg-[#111622] p-5 text-white shadow-lg shadow-slate-900/15 flex items-center gap-3.5">
              <div className="w-14 h-14 rounded-2xl bg-[#16C458] text-white font-extrabold text-[22px] flex items-center justify-center shrink-0">
                {courierName.slice(0, 1).toUpperCase()}
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[18px] font-extrabold truncate">{courierName}</div>
                <div className="text-[12.5px] text-slate-300 flex items-center gap-1.5 mt-0.5">
                  <span>{courierCity}</span>
                  <span>·</span>
                  <span className="tabular-nums font-bold text-[#4ADE80]">4.95 ★</span>
                  <span>·</span>
                  <span className="tabular-nums">142 доставки</span>
                </div>
              </div>
            </div>

            {/* Shift Readiness Checklist */}
            <div className="bg-white rounded-2xl border border-gray-200/70 shadow-sm divide-y divide-gray-100 overflow-hidden">
              <div className="px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#E9FBEF] text-[#129642] flex items-center justify-center">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[13.5px] font-bold text-[#111622]">Термосумка Fetchy</div>
                    <div className="text-[11.5px] text-gray-400">Фото-проверка пройдена</div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setBagChecked((b) => !b);
                    showToast('Статус термосумки обновлён');
                  }}
                  className={`px-3 py-1 rounded-lg text-[11.5px] font-bold transition-colors ${
                    bagChecked ? 'bg-[#E9FBEF] text-[#129642]' : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  {bagChecked ? 'Готово' : 'Проверить'}
                </button>
              </div>

              <div className="px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-gray-100 text-[#111622] flex items-center justify-center">
                    <Bell className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[13.5px] font-bold text-[#111622]">Звук новых офферов</div>
                    <div className="text-[11.5px] text-gray-400">Оповещать при появлении заказа</div>
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={soundAlerts}
                  onClick={() => setSoundAlerts((s) => !s)}
                  className={`w-11 h-6 rounded-full p-0.5 transition-colors ${
                    soundAlerts ? 'bg-[#16C458]' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${
                      soundAlerts ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            </div>

            {/* Support & Ecosystem Links */}
            <div className="bg-white rounded-2xl border border-gray-200/70 shadow-sm divide-y divide-gray-100 overflow-hidden">
              <button
                type="button"
                onClick={() => setOverlay('support')}
                className="w-full px-4 py-3.5 flex items-center justify-between text-left hover:bg-gray-50"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#E9FBEF] text-[#129642] flex items-center justify-center">
                    <Headphones className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[14px] font-bold text-[#111622]">Чат с диспетчером</div>
                    <div className="text-[12px] text-gray-400">Круглосуточная помощь 24/7</div>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </button>

              {onOpenDashboard && (
                <button
                  type="button"
                  onClick={onOpenDashboard}
                  className="w-full px-4 py-3.5 flex items-center justify-between text-left hover:bg-gray-50"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#F3E8FA] text-[#8B27C9] flex items-center justify-center">
                      <CreditCard className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[14px] font-bold text-[#111622]">Веб-кабинет курьера</div>
                      <div className="text-[12px] text-gray-400">Аналитика смен и фильтры</div>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                </button>
              )}

              {onOpenCustomerApp && (
                <button
                  type="button"
                  onClick={onOpenCustomerApp}
                  className="w-full px-4 py-3.5 flex items-center justify-between text-left hover:bg-gray-50"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#F3E8FA] text-[#8B27C9] flex items-center justify-center">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[14px] font-bold text-[#111622]">Клиентское приложение Fetchy</div>
                      <div className="text-[12px] text-gray-400">Проверить статус глазами клиента</div>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Sleek Floating Bottom Navigation Bar */}
      <nav
        aria-label="Courier bottom navigation"
        className="absolute bottom-3 left-3 right-3 z-30 bg-white/95 backdrop-blur-md border border-gray-200/80 rounded-[26px] shadow-[0_10px_30px_rgba(15,23,42,0.12)] px-1.5 py-1.5 grid grid-cols-5 items-center"
      >
        {(
          [
            {id: 'shift', label: 'Смена', icon: Zap},
            {id: 'map', label: 'Карта', icon: Navigation},
            {id: 'orders', label: 'Заказы', icon: ClipboardList},
            {id: 'wallet', label: 'Доход', icon: Wallet},
            {id: 'profile', label: 'Профиль', icon: User},
          ] as const
        ).map(({id, label, icon: Icon}) => {
          const isActive = tab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`min-h-[44px] flex flex-col items-center justify-center py-1 rounded-2xl transition-all ${
                isActive ? 'bg-[#111622] text-white shadow-sm' : 'text-gray-500 hover:text-[#111622]'
              }`}
            >
              <Icon className="w-[18px] h-[18px]" strokeWidth={isActive ? 2.4 : 2} />
              <span className="text-[10px] font-semibold mt-0.5 tracking-tight">{label}</span>
            </button>
          );
        })}
      </nav>

      {/* Order Details Bottom Sheet */}
      {detailOrder && (
        <div className="absolute inset-0 z-40 bg-black/45 backdrop-blur-[1px] flex items-end">
          <div className="w-full bg-white rounded-t-3xl px-5 pt-3 pb-8 shadow-2xl space-y-3.5">
            <div className="w-10 h-1 rounded-full bg-gray-300 mx-auto" />
            <div className="flex items-center justify-between">
              <h3 className="text-[17px] font-extrabold text-[#111622] tabular-nums">
                Заказ {detailOrder.id}
              </h3>
              <button
                type="button"
                onClick={() => setDetailOrder(null)}
                className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-2 text-[13px] text-gray-600">
              <div className="flex justify-between">
                <span className="text-gray-400">Статус</span>
                <span className="font-bold text-[#111622]">{detailOrder.status}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Клиент</span>
                <span className="font-semibold text-[#111622]">{detailOrder.customer || 'Клиент Fetchy'}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-gray-400 shrink-0">Адрес</span>
                <span className="font-semibold text-[#111622] text-right">{detailOrder.address}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-gray-400 shrink-0">Состав</span>
                <span className="font-semibold text-[#111622] text-right">
                  {detailOrder.itemsSummary || 'Стандартный заказ'}
                </span>
              </div>
              <div className="pt-2.5 border-t border-gray-100 flex justify-between text-[15px] font-extrabold text-[#111622]">
                <span>Ваш доход</span>
                <span className="text-[#16C458] tabular-nums">+{detailOrder.amount} сом</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Synced Client Chat Overlay */}
      {overlay === 'chat' && (
        <div className="absolute inset-0 z-40 bg-[#F6F7F9] flex flex-col">
          <header className="bg-white px-4 py-3 flex items-center justify-between border-b border-gray-200/70 shrink-0">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setOverlay('none')}
                className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div>
                <div className="text-[15px] font-bold text-[#111622]">Чат с клиентом</div>
                <div className="text-[11px] text-[#129642]">Синхронизирован с приложением Fetchy</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOverlay('call')}
              className="w-9 h-9 rounded-full bg-[#E9FBEF] text-[#129642] flex items-center justify-center"
            >
              <Phone className="w-4 h-4" />
            </button>
          </header>

          <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
            {customerChatMessages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.sender === 'courier' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[80%] px-3.5 py-2.5 rounded-2xl text-[13.5px] leading-snug ${
                    msg.sender === 'courier'
                      ? 'bg-[#111622] text-white'
                      : 'bg-white border border-gray-200 text-[#111622]'
                  }`}
                >
                  {msg.text}
                </div>
                <span className="text-[10px] text-gray-400 mt-1 flex items-center gap-1 tabular-nums">
                  {msg.time}
                  {msg.sender === 'courier' && <CheckCheck className="w-3 h-3 text-[#16C458]" />}
                </span>
              </div>
            ))}
          </div>

          <div className="px-4 py-2 bg-white border-t border-gray-100 flex gap-1.5 overflow-x-auto no-scrollbar shrink-0">
            {['Я уже у подъезда', 'Задержусь на 3 минуты', 'Подскажите код домофона'].map((quick) => (
              <button
                key={quick}
                type="button"
                onClick={() => onSendCustomerChat?.(quick)}
                className="px-3 py-1.5 rounded-xl bg-gray-100 text-[11px] font-semibold text-gray-700 whitespace-nowrap hover:bg-[#E9FBEF] hover:text-[#129642]"
              >
                {quick}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!chatDraft.trim()) return;
              onSendCustomerChat?.(chatDraft.trim());
              setChatDraft('');
            }}
            className="bg-white p-3.5 pb-5 flex items-center gap-2 border-t border-gray-100 shrink-0"
          >
            <input
              type="text"
              value={chatDraft}
              onChange={(e) => setChatDraft(e.target.value)}
              placeholder="Написать клиенту..."
              className="flex-1 h-10 px-3.5 rounded-full bg-gray-100 text-[13px] focus:outline-none focus:ring-2 focus:ring-[#16C458]/30"
            />
            <button
              type="submit"
              className="w-10 h-10 rounded-full bg-[#16C458] text-white flex items-center justify-center shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Client Call Overlay */}
      {overlay === 'call' && (
        <div className="absolute inset-0 z-40 bg-[#111622] text-white flex flex-col justify-between p-6">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => setOverlay('none')}
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <span className="text-[13px] text-slate-300">Аудиозвонок клиенту</span>
            <div className="w-10" />
          </div>

          <div className="text-center space-y-3">
            <div className="w-24 h-24 rounded-full bg-[#16C458]/20 border-2 border-[#16C458] text-white font-extrabold text-[32px] mx-auto flex items-center justify-center">
              К
            </div>
            <div className="text-[20px] font-extrabold">Клиент Fetchy</div>
            <div className="text-[14px] text-[#4ADE80] tabular-nums">
              {callMins}:{callSecs} {callMuted ? '· Микрофон выкл.' : ''}
            </div>
          </div>

          <div className="flex items-center justify-center gap-6 pb-6">
            <button
              type="button"
              onClick={() => setCallMuted((m) => !m)}
              className={`w-14 h-14 rounded-full flex items-center justify-center transition-colors ${
                callMuted ? 'bg-white text-[#111622]' : 'bg-white/15 text-white'
              }`}
              aria-label="Микрофон"
            >
              {callMuted ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
            </button>
            <button
              type="button"
              onClick={() => setOverlay('none')}
              className="w-16 h-16 rounded-full bg-[#F43F5E] text-white flex items-center justify-center shadow-xl"
              aria-label="Завершить звонок"
            >
              <PhoneOff className="w-7 h-7" />
            </button>
            <button
              type="button"
              onClick={() => setCallSpeaker((s) => !s)}
              className={`w-14 h-14 rounded-full flex items-center justify-center transition-colors ${
                callSpeaker ? 'bg-white text-[#111622]' : 'bg-white/15 text-white'
              }`}
              aria-label="Громкая связь"
            >
              <Volume2 className="w-6 h-6" />
            </button>
          </div>
        </div>
      )}

      {/* Dispatcher Support Chat Overlay */}
      {overlay === 'support' && (
        <div className="absolute inset-0 z-40 bg-[#F6F7F9] flex flex-col">
          <header className="bg-white px-4 py-3 flex items-center gap-3 border-b border-gray-200/70 shrink-0">
            <button
              type="button"
              onClick={() => setOverlay('none')}
              className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <div className="text-[15px] font-bold text-[#111622]">Диспетчерская 24/7</div>
              <div className="text-[11px] text-gray-500">+996000000000</div>
            </div>
          </header>

          <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
            {supportMsgs.map((msg, i) => (
              <div
                key={i}
                className={`flex flex-col ${msg.sender === 'courier' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl text-[13px] ${
                    msg.sender === 'courier'
                      ? 'bg-[#111622] text-white'
                      : 'bg-white border border-gray-200 text-[#111622]'
                  }`}
                >
                  {msg.text}
                </div>
                <span className="text-[10px] text-gray-400 mt-1">{msg.time}</span>
              </div>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!supportDraft.trim()) return;
              const txt = supportDraft.trim();
              setSupportMsgs((prev) => [...prev, {sender: 'courier', text: txt, time: 'Сейчас'}]);
              setSupportDraft('');
              setTimeout(() => {
                setSupportMsgs((prev) => [
                  ...prev,
                  {
                    sender: 'dispatcher',
                    text: 'Приняли! Уже проверяем детали по вашему заказу.',
                    time: 'Сейчас',
                  },
                ]);
              }, 650);
            }}
            className="bg-white p-3.5 pb-5 flex items-center gap-2 border-t border-gray-100 shrink-0"
          >
            <input
              type="text"
              value={supportDraft}
              onChange={(e) => setSupportDraft(e.target.value)}
              placeholder="Написать диспетчеру..."
              className="flex-1 h-10 px-3.5 rounded-full bg-gray-100 text-[13px] focus:outline-none"
            />
            <button
              type="submit"
              className="w-10 h-10 rounded-full bg-[#16C458] text-white flex items-center justify-center shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Toast Notice */}
      {toast && (
        <div className="absolute top-16 left-1/2 -translate-x-1/2 z-50 px-3.5 py-2 rounded-full bg-[#111622]/95 text-white text-[12px] font-semibold shadow-lg whitespace-nowrap pointer-events-none flex items-center gap-1.5">
          <Check className="w-3.5 h-3.5 text-[#4ADE80]" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
