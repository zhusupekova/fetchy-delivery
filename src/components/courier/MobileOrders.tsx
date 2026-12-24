import { ChevronRight } from 'lucide-react';
import React from 'react';
import { CourierOrderRow } from './MobileModel';

interface Props {
  combinedOrders: CourierOrderRow[];
  avgOrderSom: number;
  setOrdersFilter: React.Dispatch<React.SetStateAction<'Все' | 'В работе' | 'Доставлен'>>;
  ordersFilter: 'Все' | 'В работе' | 'Доставлен';
  visibleOrders: CourierOrderRow[];
  setDetailOrder: React.Dispatch<React.SetStateAction<CourierOrderRow | null>>;
}

export function MobileOrders({
  combinedOrders,
  avgOrderSom,
  setOrdersFilter,
  ordersFilter,
  visibleOrders,
  setDetailOrder,
}: Props) {
  return (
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
              ordersFilter === f ? 'bg-white text-[#111622] shadow-sm' : 'text-gray-600 hover:text-[#111622]'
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
                    className={`font-bold ${row.status === 'В работе' ? 'text-[#8B27C9]' : 'text-[#129642]'}`}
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
  );
}
