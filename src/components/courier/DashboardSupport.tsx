import { Phone, Send } from 'lucide-react';
import React from 'react';
import {} from './DashboardModel';

interface Props {
  dispatcherMessages: { sender: string; text: string; time: string }[];
  sendSupportMessage: (text: string) => void;
  supportDraft: string;
  setSupportDraft: React.Dispatch<React.SetStateAction<string>>;
}

export function DashboardSupport({
  dispatcherMessages,
  sendSupportMessage,
  supportDraft,
  setSupportDraft,
}: Props) {
  return (
    <div className="space-y-5 max-w-2xl">
      <h1 className="text-[22px] md:text-[26px] font-extrabold text-[#111827]">Поддержка</h1>
      <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-[16px] font-bold">Диспетчерская служба</h2>
            <p className="text-[13px] text-gray-500">Горячая линия для курьеров 24/7</p>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 text-[#129642] text-[13px] font-bold tabular-nums">
            <Phone className="w-4 h-4" /> +996000000000
          </span>
        </div>

        <div className="bg-[#F8F9FB] rounded-2xl p-4 space-y-3 max-h-64 overflow-y-auto">
          {dispatcherMessages.map((msg, i) => (
            <div
              key={i}
              className={`flex flex-col ${msg.sender === 'courier' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[82%] px-3.5 py-2 rounded-2xl text-[13px] ${
                  msg.sender === 'courier'
                    ? 'bg-[#16C458] text-white'
                    : 'bg-white border border-gray-200 text-[#111827]'
                }`}
              >
                {msg.text}
              </div>
              <span className="text-[10px] text-gray-400 mt-1">{msg.time}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          {['Клиент не отвечает', 'Задержка в ресторане', 'Проблема с адресом'].map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => sendSupportMessage(q)}
              className="px-3 py-1.5 rounded-xl bg-gray-100 text-[12px] font-semibold text-gray-700 hover:bg-emerald-50 hover:text-[#129642]"
            >
              {q}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendSupportMessage(supportDraft);
          }}
          className="flex gap-2"
        >
          <input
            type="text"
            value={supportDraft}
            onChange={(e) => setSupportDraft(e.target.value)}
            placeholder="Написать диспетчеру..."
            className="flex-1 h-11 px-3.5 rounded-xl border border-gray-200 text-[14px] focus:border-[#16C458] focus:outline-none"
          />
          <button
            type="submit"
            className="px-4 h-11 rounded-xl bg-[#16C458] text-white font-bold text-[14px] flex items-center gap-1.5 hover:bg-[#12AA4B]"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
