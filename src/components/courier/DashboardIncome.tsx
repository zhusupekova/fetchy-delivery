import { Calendar, CreditCard, Star } from 'lucide-react';
import React from 'react';
import { PAYOUT_CARDS, TransactionRow, formatSomSpaced } from './DashboardModel';

interface Props {
  setIncomePeriod: React.Dispatch<React.SetStateAction<'month' | 'week'>>;
  incomePeriod: 'month' | 'week';
  forceMobilePreview: boolean;
  availablePayout: number;
  totalPeriodIncome: number;
  tipsPeriod: number;
  setSelectedCardIdx: React.Dispatch<React.SetStateAction<number>>;
  selectedCardIdx: number;
  handleRequestPayout: () => void;
  payoutNotice: string;
  ordersPeriod: number;
  bonusPeriod: number;
  transactions: TransactionRow[];
}

export function DashboardIncome({
  setIncomePeriod,
  incomePeriod,
  forceMobilePreview,
  availablePayout,
  totalPeriodIncome,
  tipsPeriod,
  setSelectedCardIdx,
  selectedCardIdx,
  handleRequestPayout,
  payoutNotice,
  ordersPeriod,
  bonusPeriod,
  transactions,
}: Props) {
  return (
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

      <div className={`grid gap-4 ${forceMobilePreview ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-3'}`}>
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

      <div className={`grid gap-5 ${forceMobilePreview ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-12'}`}>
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
                  <span className="text-[13px] font-semibold text-gray-700 tabular-nums">{card.masked}</span>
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
            {payoutNotice && <p className="text-[12px] font-semibold text-[#129642]">{payoutNotice}</p>}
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
                <span className="font-bold text-[#111827] tabular-nums">{formatSomSpaced(ordersPeriod)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Чаевые</span>
                <span className="font-bold text-[#111827] tabular-nums">{formatSomSpaced(tipsPeriod)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Бонусы</span>
                <span className="font-bold text-[#111827] tabular-nums">{formatSomSpaced(bonusPeriod)}</span>
              </div>
            </div>
            <div className="border-t border-gray-100 pt-3 flex justify-between text-[14px] font-extrabold">
              <span>Итого:</span>
              <span className="text-[#16C458] tabular-nums">{formatSomSpaced(totalPeriodIncome)}</span>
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
  );
}
