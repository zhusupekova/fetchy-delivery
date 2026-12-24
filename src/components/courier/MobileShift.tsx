import { Bike, Car, Compass, Footprints, MessageCircle, Navigation, Package, Phone } from 'lucide-react';
import React from 'react';
import type { ChatMessage, Order } from '../../types';
import {
  buildSvgPath,
  CourierMobTab,
  formatSomSpaced,
  MapPoint,
  MINI_DELIVERY_PATH,
  SURGE_ZONES,
} from './MobileModel';

interface Props {
  todayIncome: number;
  todayOrders: number;
  dailyGoalPct: number;
  vehicle: 'foot' | 'bike' | 'car';
  setVehicle: React.Dispatch<React.SetStateAction<'foot' | 'bike' | 'car'>>;
  onChangeVehicle: ((v: 'foot' | 'bike' | 'car') => void) | undefined;
  isOnline: boolean;
  activeCustomerQueue: Order[];
  setIsOnline: React.Dispatch<React.SetStateAction<boolean>>;
  setTab: (next: CourierMobTab) => void;
  currentStage: 0 | 3 | 1 | 2;
  activeNav: {
    pos: MapPoint;
    miniPos: MapPoint;
    angle: number;
    completedEndIdx: number;
    remainingStartIdx: number;
    label: string;
    turn: string;
    eta: string;
  };
  miniCompletedRoute: MapPoint[];
  miniRemainingRoute: MapPoint[];
  setSelectedQueueId: React.Dispatch<React.SetStateAction<string | null>>;
  liveOrder: Order | undefined;
  activeFee: number;
  handleSkipOffer: () => void;
  setOverlay: React.Dispatch<React.SetStateAction<'support' | 'none' | 'chat' | 'call'>>;
  customerChatMessages: ChatMessage[];
  handleAdvanceOrder: () => void;
  stageButtonLabel: string;
}

export function MobileShift({
  todayIncome,
  todayOrders,
  dailyGoalPct,
  vehicle,
  setVehicle,
  onChangeVehicle,
  isOnline,
  activeCustomerQueue,
  setIsOnline,
  setTab,
  currentStage,
  activeNav,
  miniCompletedRoute,
  miniRemainingRoute,
  setSelectedQueueId,
  liveOrder,
  activeFee,
  handleSkipOffer,
  setOverlay,
  customerChatMessages,
  handleAdvanceOrder,
  stageButtonLabel,
}: Props) {
  return (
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
            <div className="text-[15px] font-extrabold text-[#4ADE80] tabular-nums mt-0.5">4.95 ★</div>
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
            style={{ width: `${dailyGoalPct}%` }}
          />
        </div>
      </div>

      {/* Segmented Transport Mode Selector */}
      <div className="bg-[#EAECEF] rounded-2xl p-1 grid grid-cols-3 gap-1">
        {(
          [
            { id: 'foot', label: 'Пешком', icon: Footprints },
            { id: 'bike', label: 'Вело', icon: Bike },
            { id: 'car', label: 'Авто', icon: Car },
          ] as const
        ).map(({ id, label, icon: Icon }) => {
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
                active ? 'bg-white text-[#111622] shadow-sm' : 'text-gray-600 hover:text-[#111622]'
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
            <svg
              viewBox="0 0 380 144"
              className="w-full h-full object-cover"
              preserveAspectRatio="xMidYMid slice"
            >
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
              <circle
                cx={MINI_DELIVERY_PATH[0].x}
                cy={MINI_DELIVERY_PATH[0].y}
                r="5.5"
                fill="#FFFFFF"
                stroke="#8B27C9"
                strokeWidth="3"
              />
              <circle
                cx={MINI_DELIVERY_PATH[4].x}
                cy={MINI_DELIVERY_PATH[4].y}
                r="6.5"
                fill="#111622"
                stroke="#FFFFFF"
                strokeWidth="2.5"
              />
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
              <div className="text-[22px] font-extrabold text-[#16C458] tabular-nums">+{activeFee} сом</div>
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
  );
}
