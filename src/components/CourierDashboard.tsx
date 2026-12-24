import { ClipboardList, Home, LifeBuoy, Map as MapIcon, Menu, Wallet, X } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import type { ChatMessage, Order } from '../types';
import { DashboardHome } from './courier/DashboardHome';
import { DashboardIncome } from './courier/DashboardIncome';
import { DashboardMap } from './courier/DashboardMap';
import {
  courierAddress,
  CourierOrderRow,
  courierSummary,
  DashTab,
  formatSomSpaced,
  INITIAL_DASH_ORDERS,
  INITIAL_TRANSACTIONS,
  MAP_ZONES,
  PAYOUT_CARDS,
  TransactionRow,
  useCourierState,
} from './courier/DashboardModel';
import { DashboardOrders } from './courier/DashboardOrders';
import { DashboardSupport } from './courier/DashboardSupport';
import { canPayOut, deliveryFee, dispatchQueue } from './courier/dispatch';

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

  const [isOnline, setIsOnline] = useCourierState<boolean>('fetchy_courier_online', false);
  const [vehicle, setVehicle] = useCourierState<'foot' | 'bike' | 'car'>(
    'fetchy_courier_vehicle',
    initialVehicle || 'bike',
  );
  const [dispatchStage, setDispatchStage] = useCourierState<0 | 1 | 2 | 3>('fetchy_courier_stage', 0);
  const [selectedQueueId, setSelectedQueueId] = useState<string | null>(null);
  const [showClientChat, setShowClientChat] = useState(false);
  const [clientChatDraft, setClientChatDraft] = useState('');

  const [todayIncome, setTodayIncome] = useCourierState<number>('fetchy_courier_today_inc', 1250);
  const [todayOrders, setTodayOrders] = useCourierState<number>('fetchy_courier_today_ord', 8);
  const [availablePayout, setAvailablePayout] = useCourierState<number>('fetchy_courier_avail', 3150);
  const [weekIncome, setWeekIncome] = useCourierState<number>('fetchy_courier_week_inc', 13100);
  const [incomePeriod, setIncomePeriod] = useState<'week' | 'month'>('week');
  const [selectedCardIdx, setSelectedCardIdx] = useCourierState<number>('fetchy_courier_card', 0);

  const [orders, setOrders] = useCourierState<CourierOrderRow[]>(
    'fetchy_courier_orders',
    INITIAL_DASH_ORDERS,
  );
  const [transactions, setTransactions] = useCourierState<TransactionRow[]>(
    'fetchy_courier_tx',
    INITIAL_TRANSACTIONS,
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
    {
      sender: 'dispatcher',
      text: 'Здравствуйте! Диспетчер на линии. Чем помочь по текущему заказу?',
      time: '14:20',
    },
  ]);

  useEffect(() => {
    if (initialVehicle) {
      setVehicle(initialVehicle);
    }
  }, [initialVehicle, setVehicle]);

  const { activeCustomerQueue, current: liveCustomerOrder } = dispatchQueue(customerOrders, selectedQueueId);
  const activeDispatchFee = deliveryFee(liveCustomerOrder?.total, vehicle);

  // Merge active customer orders into the Orders table for full visibility
  const activeRowsForTable: CourierOrderRow[] = activeCustomerQueue.map((o) => ({
    id: `#${o.trackingCode}`,
    status: 'В работе',
    address: courierAddress(o.addressLabel),
    amount: deliveryFee(o.total, vehicle),
    date: '2025-10-23',
    customer: 'Клиент Fetchy',
    itemsSummary: o.items.map((i) => `${i.name} × ${i.quantity}`).join(', '),
  }));

  const combinedOrders = [...activeRowsForTable, ...orders].map((row) => ({
    ...row,
    address: courierAddress(row.address),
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
      { dateTime: 'Сегодня, сейчас', type: 'Оплата заказа', orderId: orderCode, amount: activeDispatchFee },
      ...prev,
    ]);
    setDispatchStage(0);
    setShowClientChat(false);
  };

  const handleRequestPayout = () => {
    if (!canPayOut(availablePayout)) {
      setPayoutNotice('Минимальная сумма для выплаты — 1000 сом.');
      return;
    }
    const amt = availablePayout;
    const activeCard = PAYOUT_CARDS[selectedCardIdx] || PAYOUT_CARDS[0];
    setAvailablePayout(0);
    setTransactions((prev) => [
      { dateTime: 'Сегодня, сейчас', type: 'Выплата', orderId: '—', amount: -amt },
      ...prev,
    ]);
    setPayoutNotice(
      `Выплата ${formatSomSpaced(amt)} отправлена на карту ${activeCard.brand} •••• ${activeCard.masked.slice(-4)}`,
    );
    setTimeout(() => setPayoutNotice(''), 3500);
  };

  const sendSupportMessage = (text: string) => {
    if (!text.trim()) return;
    setDispatcherMessages((prev) => [...prev, { sender: 'courier', text, time: 'Сейчас' }]);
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

  const navItems: Array<{ id: DashTab; label: string; icon: React.ReactNode; badge?: number }> = [
    {
      id: 'home',
      label: 'Главная',
      icon: <Home className="w-[18px] h-[18px]" />,
      badge: activeCustomerQueue.length > 0 ? activeCustomerQueue.length : undefined,
    },
    { id: 'orders', label: 'Мои заказы', icon: <ClipboardList className="w-[18px] h-[18px]" /> },
    { id: 'income', label: 'Мой доход', icon: <Wallet className="w-[18px] h-[18px]" /> },
    { id: 'support', label: 'Поддержка', icon: <LifeBuoy className="w-[18px] h-[18px]" /> },
    { id: 'map', label: 'Карта', icon: <MapIcon className="w-[18px] h-[18px]" /> },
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
                active ? 'bg-[#E9FBEF] text-[#129642]' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              {active && <span className="absolute right-0 top-0 bottom-0 w-1 bg-[#16C458] rounded-l" />}
              <span className="flex items-center gap-3.5">
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </span>
              {item.badge !== undefined && (
                <span className="text-[11px] font-bold text-[#129642] tabular-nums">{item.badge}</span>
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
          <DashboardHome
            courierName={courierName}
            forceMobilePreview={forceMobilePreview}
            setVehicle={setVehicle}
            vehicle={vehicle}
            setIsOnline={setIsOnline}
            isOnline={isOnline}
            todayIncome={todayIncome}
            todayOrders={todayOrders}
            activeCustomerQueue={activeCustomerQueue}
            setSelectedQueueId={setSelectedQueueId}
            liveCustomerOrder={liveCustomerOrder}
            activeDispatchFee={activeDispatchFee}
            currentStage={currentStage}
            setShowClientChat={setShowClientChat}
            handleStepOrder={handleStepOrder}
            showClientChat={showClientChat}
            customerChatMessages={customerChatMessages}
            clientChatDraft={clientChatDraft}
            onSendCustomerChat={onSendCustomerChat}
            setClientChatDraft={setClientChatDraft}
            setDispatchStage={setDispatchStage}
            setTab={setTab}
          />
        )}

        {tab === 'orders' && (
          <DashboardOrders
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            resetOrderFilters={resetOrderFilters}
            forceMobilePreview={forceMobilePreview}
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
            dateFrom={dateFrom}
            setDateFrom={setDateFrom}
            dateTo={dateTo}
            setDateTo={setDateTo}
            setAppliedStatus={setAppliedStatus}
            selectedHourIdx={selectedHourIdx}
            setSelectedHourIdx={setSelectedHourIdx}
            filteredOrders={filteredOrders}
            setSelectedOrder={setSelectedOrder}
          />
        )}

        {tab === 'income' && (
          <DashboardIncome
            setIncomePeriod={setIncomePeriod}
            incomePeriod={incomePeriod}
            forceMobilePreview={forceMobilePreview}
            availablePayout={availablePayout}
            totalPeriodIncome={totalPeriodIncome}
            tipsPeriod={tipsPeriod}
            setSelectedCardIdx={setSelectedCardIdx}
            selectedCardIdx={selectedCardIdx}
            handleRequestPayout={handleRequestPayout}
            payoutNotice={payoutNotice}
            ordersPeriod={ordersPeriod}
            bonusPeriod={bonusPeriod}
            transactions={transactions}
          />
        )}

        {tab === 'support' && (
          <DashboardSupport
            dispatcherMessages={dispatcherMessages}
            sendSupportMessage={sendSupportMessage}
            supportDraft={supportDraft}
            setSupportDraft={setSupportDraft}
          />
        )}

        {tab === 'map' && (
          <DashboardMap
            courierCity={courierCity}
            selectedMapZone={selectedMapZone}
            mapZoom={mapZoom}
            setSelectedMapZone={setSelectedMapZone}
            liveCustomerOrder={liveCustomerOrder}
            setMapZoom={setMapZoom}
            setIsOnline={setIsOnline}
            setTab={setTab}
          />
        )}
      </div>

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div className="absolute inset-0 z-50 bg-black/35 backdrop-blur-[1px] flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-white rounded-3xl p-5 shadow-2xl space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-[17px] font-extrabold text-[#111827]">Заказ {selectedOrder.id}</h3>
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
                Клиент:{' '}
                <span className="font-semibold text-[#111827]">{selectedOrder.customer || 'Клиент'}</span>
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
                <span className="text-[#16C458] tabular-nums">{formatSomSpaced(selectedOrder.amount)}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
