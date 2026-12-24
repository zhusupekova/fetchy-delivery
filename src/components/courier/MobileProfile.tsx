import { Bell, ChevronRight, CreditCard, Headphones, MapPin, ShieldCheck } from 'lucide-react';
import React from 'react';
import {} from './MobileModel';

interface Props {
  courierName: string;
  courierCity: string;
  setBagChecked: React.Dispatch<React.SetStateAction<boolean>>;
  showToast: (msg: string) => void;
  bagChecked: boolean;
  soundAlerts: boolean;
  setSoundAlerts: React.Dispatch<React.SetStateAction<boolean>>;
  setOverlay: React.Dispatch<React.SetStateAction<'support' | 'none' | 'chat' | 'call'>>;
  onOpenDashboard: (() => void) | undefined;
  onOpenCustomerApp: (() => void) | undefined;
}

export function MobileProfile({
  courierName,
  courierCity,
  setBagChecked,
  showToast,
  bagChecked,
  soundAlerts,
  setSoundAlerts,
  setOverlay,
  onOpenDashboard,
  onOpenCustomerApp,
}: Props) {
  return (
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
  );
}
