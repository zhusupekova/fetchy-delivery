import {
  ArrowLeft,
  Check,
  CheckCheck,
  ClipboardList,
  Mic,
  MicOff,
  Navigation,
  Phone,
  PhoneOff,
  Send,
  User,
  Volume2,
  Wallet,
  X,
  Zap,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { ChatMessage, Order } from '../types';
import { canPayOut, deliveryFee, dispatchQueue } from './courier/dispatch';
import { MobileMap } from './courier/MobileMap';
import {
  CourierMobTab,
  CourierOrderRow,
  DELIVERY_PATH,
  MINI_DELIVERY_PATH,
  PAYOUT_CARDS,
  STAGE_NAV_STATE,
  TransactionRow,
  formatSomSpaced,
  useCourierState,
} from './courier/MobileModel';
import { MobileOrders } from './courier/MobileOrders';
import { MobileProfile } from './courier/MobileProfile';
import { MobileShift } from './courier/MobileShift';
import { MobileWallet } from './courier/MobileWallet';
export type { CourierMobTab } from './courier/MobileModel';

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

  const [isOnline, setIsOnline] = useCourierState<boolean>('fetchy_courier_online', true);
  const [vehicle, setVehicle] = useCourierState<'foot' | 'bike' | 'car'>(
    'fetchy_courier_vehicle',
    propVehicle || 'bike',
  );
  const [dispatchStage, setDispatchStage] = useCourierState<0 | 1 | 2 | 3>('fetchy_courier_stage', 0);
  const [todayIncome, setTodayIncome] = useCourierState<number>('fetchy_courier_today_inc', 1250);
  const [todayOrders, setTodayOrders] = useCourierState<number>('fetchy_courier_today_ord', 8);
  const [availablePayout, setAvailablePayout] = useCourierState<number>('fetchy_courier_avail', 3150);
  const [weekIncome, setWeekIncome] = useCourierState<number>('fetchy_courier_week_inc', 13100);
  const [selectedCardIdx, setSelectedCardIdx] = useCourierState<number>('fetchy_courier_card', 0);

  const [ordersHistory, setOrdersHistory] = useCourierState<CourierOrderRow[]>('fetchy_courier_orders', [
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
  ]);

  const [transactions, setTransactions] = useCourierState<TransactionRow[]>('fetchy_courier_tx', [
    { dateTime: '23.10.2025, 18:30', type: 'Оплата заказа', orderId: '#54891', amount: 150 },
    { dateTime: '23.10.2025, 18:30', type: 'Чаевые', orderId: '#54891', amount: 50 },
    { dateTime: '23.10.2025, 17:15', type: 'Оплата заказа', orderId: '#54890', amount: 210 },
    { dateTime: '23.10.2025, 16:00', type: 'Выплата', orderId: '—', amount: -5000 },
    { dateTime: '22.10.2025, 19:00', type: 'Бонус', orderId: '—', amount: 300 },
  ]);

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
    { sender: 'dispatcher', text: 'Здравствуйте! Линия поддержки курьеров 24/7 на связи.', time: '14:20' },
  ]);

  const [mapZoom, setMapZoom] = useState(1);
  const [mapPan, setMapPan] = useState({ x: 0, y: 0 });
  const dragRef = useRef<{ active: boolean; startX: number; startY: number; origX: number; origY: number }>({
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

  const { activeCustomerQueue, current: liveOrder } = dispatchQueue(customerOrders, selectedQueueId);
  const activeFee = deliveryFee(liveOrder?.total, vehicle);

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
            : 'Вы прибыли к клиенту',
      );
      return;
    }

    if (liveOrder && onAdvanceCustomerOrder) {
      onAdvanceCustomerOrder(liveOrder.id, 4);
    }

    const orderCode = liveOrder ? `#${liveOrder.trackingCode}` : `#5489${Math.floor(2 + Math.random() * 7)}`;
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
      { dateTime: 'Сегодня, сейчас', type: 'Оплата заказа', orderId: orderCode, amount: activeFee },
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
    if (!canPayOut(availablePayout)) {
      showToast('Минимальная сумма вывода — 1 000 сом');
      return;
    }
    const amt = availablePayout;
    const card = PAYOUT_CARDS[selectedCardIdx] || PAYOUT_CARDS[0];
    setAvailablePayout(0);
    setTransactions((prev) => [
      { dateTime: 'Сегодня, сейчас', type: 'Выплата', orderId: '—', amount: -amt },
      ...prev,
    ]);
    showToast(`Выплата ${formatSomSpaced(amt)} отправлена на ${card.brand} ${card.masked}`);
  };

  const activeRows: CourierOrderRow[] = activeCustomerQueue.map((o) => ({
    id: `#${o.trackingCode}`,
    status: 'В работе',
    address: o.addressLabel || 'Bishkek, Kyrgyzstan',
    amount: deliveryFee(o.total, vehicle),
    date: 'Сейчас',
    customer: 'Клиент Fetchy',
    itemsSummary: o.items.map((i) => `${i.name} × ${i.quantity}`).join(', '),
  }));

  const combinedOrders = [...activeRows, ...ordersHistory];
  const visibleOrders =
    ordersFilter === 'Все' ? combinedOrders : combinedOrders.filter((o) => o.status === ordersFilter);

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
            isOnline ? 'bg-[#111622] text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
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
          <MobileShift
            todayIncome={todayIncome}
            todayOrders={todayOrders}
            dailyGoalPct={dailyGoalPct}
            vehicle={vehicle}
            setVehicle={setVehicle}
            onChangeVehicle={onChangeVehicle}
            isOnline={isOnline}
            activeCustomerQueue={activeCustomerQueue}
            setIsOnline={setIsOnline}
            setTab={setTab}
            currentStage={currentStage}
            activeNav={activeNav}
            miniCompletedRoute={miniCompletedRoute}
            miniRemainingRoute={miniRemainingRoute}
            setSelectedQueueId={setSelectedQueueId}
            liveOrder={liveOrder}
            activeFee={activeFee}
            handleSkipOffer={handleSkipOffer}
            setOverlay={setOverlay}
            customerChatMessages={customerChatMessages}
            handleAdvanceOrder={handleAdvanceOrder}
            stageButtonLabel={stageButtonLabel}
          />
        )}

        {tab === 'map' && (
          <MobileMap
            activeNav={activeNav}
            dragRef={dragRef}
            mapPan={mapPan}
            setMapPan={setMapPan}
            mapZoom={mapZoom}
            currentStage={currentStage}
            completedRoute={completedRoute}
            remainingRoute={remainingRoute}
            setMapZoom={setMapZoom}
            liveOrder={liveOrder}
            activeFee={activeFee}
            handleAdvanceOrder={handleAdvanceOrder}
            stageButtonLabel={stageButtonLabel}
          />
        )}

        {tab === 'orders' && (
          <MobileOrders
            combinedOrders={combinedOrders}
            avgOrderSom={avgOrderSom}
            setOrdersFilter={setOrdersFilter}
            ordersFilter={ordersFilter}
            visibleOrders={visibleOrders}
            setDetailOrder={setDetailOrder}
          />
        )}

        {tab === 'wallet' && (
          <MobileWallet
            weekIncome={weekIncome}
            availablePayout={availablePayout}
            setSelectedCardIdx={setSelectedCardIdx}
            selectedCardIdx={selectedCardIdx}
            handlePayout={handlePayout}
            selectedDayIdx={selectedDayIdx}
            setSelectedDayIdx={setSelectedDayIdx}
            transactions={transactions}
          />
        )}

        {tab === 'profile' && (
          <MobileProfile
            courierName={courierName}
            courierCity={courierCity}
            setBagChecked={setBagChecked}
            showToast={showToast}
            bagChecked={bagChecked}
            soundAlerts={soundAlerts}
            setSoundAlerts={setSoundAlerts}
            setOverlay={setOverlay}
            onOpenDashboard={onOpenDashboard}
            onOpenCustomerApp={onOpenCustomerApp}
          />
        )}
      </div>

      {/* Sleek Floating Bottom Navigation Bar */}
      <nav
        aria-label="Courier bottom navigation"
        className="absolute bottom-3 left-3 right-3 z-30 bg-white/95 backdrop-blur-md border border-gray-200/80 rounded-[26px] shadow-[0_10px_30px_rgba(15,23,42,0.12)] px-1.5 py-1.5 grid grid-cols-5 items-center"
      >
        {(
          [
            { id: 'shift', label: 'Смена', icon: Zap },
            { id: 'map', label: 'Карта', icon: Navigation },
            { id: 'orders', label: 'Заказы', icon: ClipboardList },
            { id: 'wallet', label: 'Доход', icon: Wallet },
            { id: 'profile', label: 'Профиль', icon: User },
          ] as const
        ).map(({ id, label, icon: Icon }) => {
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
                <span className="font-semibold text-[#111622]">
                  {detailOrder.customer || 'Клиент Fetchy'}
                </span>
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
                className={`flex flex-col ${msg.sender === 'courier' ? 'items-end' : 'items-start'}`}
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
              setSupportMsgs((prev) => [...prev, { sender: 'courier', text: txt, time: 'Сейчас' }]);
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
