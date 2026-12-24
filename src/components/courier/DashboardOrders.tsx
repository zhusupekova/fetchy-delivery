import { RotateCcw, Search } from 'lucide-react';
import React from 'react';
import { CourierOrderRow, PEAK_HOURS, formatSomSpaced } from './DashboardModel';

interface Props {
  searchQuery: string;
  setSearchQuery: React.Dispatch<React.SetStateAction<string>>;
  resetOrderFilters: () => void;
  forceMobilePreview: boolean;
  statusFilter: 'Все' | 'В работе' | 'Доставлен' | 'Отменен';
  setStatusFilter: React.Dispatch<React.SetStateAction<'Все' | 'В работе' | 'Доставлен' | 'Отменен'>>;
  dateFrom: string;
  setDateFrom: React.Dispatch<React.SetStateAction<string>>;
  dateTo: string;
  setDateTo: React.Dispatch<React.SetStateAction<string>>;
  setAppliedStatus: React.Dispatch<React.SetStateAction<'Все' | 'В работе' | 'Доставлен' | 'Отменен'>>;
  selectedHourIdx: number | null;
  setSelectedHourIdx: React.Dispatch<React.SetStateAction<number | null>>;
  filteredOrders: {
    address: string;
    id: string;
    status:
      | '\u0412 \u0440\u0430\u0431\u043E\u0442\u0435'
      | '\u0414\u043E\u0441\u0442\u0430\u0432\u043B\u0435\u043D'
      | '\u041E\u0442\u043C\u0435\u043D\u0435\u043D';
    amount: number;
    date: string;
    customer?: string;
    itemsSummary?: string;
  }[];
  setSelectedOrder: React.Dispatch<React.SetStateAction<CourierOrderRow | null>>;
}

export function DashboardOrders({
  searchQuery,
  setSearchQuery,
  resetOrderFilters,
  forceMobilePreview,
  statusFilter,
  setStatusFilter,
  dateFrom,
  setDateFrom,
  dateTo,
  setDateTo,
  setAppliedStatus,
  selectedHourIdx,
  setSelectedHourIdx,
  filteredOrders,
  setSelectedOrder,
}: Props) {
  return (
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
          <h2 className="text-[15px] font-bold text-[#111827]">Пиковые часы (Заказов в час)</h2>
          {selectedHourIdx !== null && (
            <span className="text-[12px] font-semibold text-[#129642] tabular-nums">
              {PEAK_HOURS[selectedHourIdx].hour}: {PEAK_HOURS[selectedHourIdx].count} зак/ч · коэфф.{' '}
              {PEAK_HOURS[selectedHourIdx].bonus}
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
                style={{ height: `${(bar.count / 8) * 100}%` }}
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
  );
}
