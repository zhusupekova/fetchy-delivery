import {
  Bike,
  Car,
  Footprints,
  LifeBuoy,
  MapPin,
  MessageCircle,
  Navigation,
  Search,
  Send,
  Star,
  Wallet,
  Zap,
} from 'lucide-react';
import React from 'react';
import type { ChatMessage, Order } from '../../types';
import { DashTab, courierAddress, courierSummary, deliveryTips, formatSomSpaced } from './DashboardModel';

interface Props {
  courierName: string;
  forceMobilePreview: boolean;
  setVehicle: React.Dispatch<React.SetStateAction<'foot' | 'bike' | 'car'>>;
  vehicle: 'foot' | 'bike' | 'car';
  setIsOnline: React.Dispatch<React.SetStateAction<boolean>>;
  isOnline: boolean;
  todayIncome: number;
  todayOrders: number;
  activeCustomerQueue: Order[];
  setSelectedQueueId: React.Dispatch<React.SetStateAction<string | null>>;
  liveCustomerOrder: Order | undefined;
  activeDispatchFee: number;
  currentStage: 0 | 3 | 1 | 2;
  setShowClientChat: React.Dispatch<React.SetStateAction<boolean>>;
  handleStepOrder: () => void;
  showClientChat: boolean;
  customerChatMessages: ChatMessage[];
  clientChatDraft: string;
  onSendCustomerChat: ((text: string) => void) | undefined;
  setClientChatDraft: React.Dispatch<React.SetStateAction<string>>;
  setDispatchStage: React.Dispatch<React.SetStateAction<0 | 3 | 1 | 2>>;
  setTab: React.Dispatch<React.SetStateAction<DashTab>>;
}

export function DashboardHome({
  courierName,
  forceMobilePreview,
  setVehicle,
  vehicle,
  setIsOnline,
  isOnline,
  todayIncome,
  todayOrders,
  activeCustomerQueue,
  setSelectedQueueId,
  liveCustomerOrder,
  activeDispatchFee,
  currentStage,
  setShowClientChat,
  handleStepOrder,
  showClientChat,
  customerChatMessages,
  clientChatDraft,
  onSendCustomerChat,
  setClientChatDraft,
  setDispatchStage,
  setTab,
}: Props) {
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-sans text-[22px] md:text-[26px] font-extrabold text-[#111827] [overflow-wrap:anywhere]">
          {`Добро пожаловать, ${courierName.trim()}!`}
        </h1>

        <div className={forceMobilePreview ? 'hidden' : 'hidden md:flex items-center gap-2'}>
          <div className="hidden @sm:flex items-center bg-white border border-gray-200 rounded-xl p-1 text-[12px]">
            {(
              [
                { id: 'foot', icon: Footprints, label: 'Пешком' },
                { id: 'bike', icon: Bike, label: 'Вело' },
                { id: 'car', icon: Car, label: 'Авто' },
              ] as const
            ).map(({ id, icon: Icon, label }) => (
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
            <div className="text-[11px] @min-[740px]:text-[12px] text-gray-500 font-medium">
              Доход<span className="hidden @sm:inline"> сегодня</span>
            </div>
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
            <div className="text-[11px] @min-[740px]:text-[12px] text-gray-500 font-medium">
              Заказы<span className="hidden @sm:inline"> сегодня</span>
            </div>
            <div className="flex flex-wrap items-baseline justify-between gap-x-1">
              <div className="text-[13px] @xs:text-base @min-[740px]:text-[24px] font-extrabold text-[#111827] tabular-nums">
                {todayOrders}
              </div>
              <span className="text-[11px] font-semibold text-gray-400 tabular-nums">Цель: 12</span>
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
      <div
        className={
          isOnline
            ? 'grid items-start gap-4 @min-[800px]:grid-cols-[minmax(0,2fr)_minmax(260px,1fr)]'
            : 'bg-white rounded-2xl border border-gray-100 shadow-sm p-6 text-center'
        }
      >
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
                <span className="text-[11px] font-semibold text-gray-500 shrink-0">Очередь:</span>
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
              Доставка:{' '}
              {liveCustomerOrder
                ? courierAddress(liveCustomerOrder.addressLabel)
                : 'ул. Киевская, 145 → мкр. Джал, 12'}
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
            <button
              type="button"
              onClick={() => setTab('support')}
              className="mt-5 flex items-center gap-2 text-sm font-semibold text-emerald-800 hover:underline"
            >
              <LifeBuoy className="size-4" /> Связаться с поддержкой
            </button>
          </section>
        )}
      </div>
    </>
  );
}
