import { ArrowDownLeft, ArrowUpRight } from 'lucide-react';
import React from 'react';
import { PAYOUT_CARDS, TransactionRow, WEEKLY_SERIES, formatSomSpaced } from './MobileModel';

interface Props {
  weekIncome: number;
  availablePayout: number;
  setSelectedCardIdx: React.Dispatch<React.SetStateAction<number>>;
  selectedCardIdx: number;
  handlePayout: () => void;
  selectedDayIdx: number;
  setSelectedDayIdx: React.Dispatch<React.SetStateAction<number>>;
  transactions: TransactionRow[];
}

export function MobileWallet({
  weekIncome,
  availablePayout,
  setSelectedCardIdx,
  selectedCardIdx,
  handlePayout,
  selectedDayIdx,
  setSelectedDayIdx,
  transactions,
}: Props) {
  return (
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
                  <span className="text-[10px] font-extrabold text-[#111622] tabular-nums">{d.som}</span>
                )}
                <div
                  className={`w-full rounded-t-lg transition-all ${
                    isSel ? 'bg-[#16C458]' : 'bg-[#D1FADF] group-hover:bg-[#A6F4C5]'
                  }`}
                  style={{ height: `${Math.round((d.som / 2680) * 76)}%` }}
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
                    {isOut ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownLeft className="w-4 h-4" />}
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
  );
}
