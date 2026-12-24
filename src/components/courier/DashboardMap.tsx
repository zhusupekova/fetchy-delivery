import { MapPin, Minus, Plus } from 'lucide-react';
import React from 'react';
import type { Order } from '../../types';
import { DashTab, MAP_ZONES } from './DashboardModel';

interface Props {
  courierCity: string;
  selectedMapZone: {
    id: string;
    label: string;
    orders: number;
    x: number;
    y: number;
    r: number;
    color: string;
  };
  mapZoom: number;
  setSelectedMapZone: React.Dispatch<
    React.SetStateAction<{
      id: string;
      label: string;
      orders: number;
      x: number;
      y: number;
      r: number;
      color: string;
    }>
  >;
  liveCustomerOrder: Order | undefined;
  setMapZoom: React.Dispatch<React.SetStateAction<number>>;
  setIsOnline: React.Dispatch<React.SetStateAction<boolean>>;
  setTab: React.Dispatch<React.SetStateAction<DashTab>>;
}

export function DashboardMap({
  courierCity,
  selectedMapZone,
  mapZoom,
  setSelectedMapZone,
  liveCustomerOrder,
  setMapZoom,
  setIsOnline,
  setTab,
}: Props) {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-[22px] md:text-[26px] font-extrabold text-[#111827]">
          Карта спроса ({courierCity})
        </h1>
        <span className="text-[13px] font-semibold text-[#129642]">
          {selectedMapZone.label} · {selectedMapZone.orders} активных заказов
        </span>
      </div>

      <div className="bg-white rounded-2xl p-3 border border-gray-100 shadow-sm">
        <div className="relative h-[400px] rounded-xl overflow-hidden bg-[#EAE8E1]">
          <div
            className="w-full h-full transition-transform duration-200 ease-out origin-center"
            style={{ transform: `scale(${mapZoom})` }}
          >
            <svg viewBox="0 0 600 400" className="w-full h-full object-cover">
              <rect width="600" height="400" fill="#ECEAE2" />
              <path d="M0 150 Q260 120 600 180 L600 320 L0 320 Z" fill="#D5E8C8" />
              <path d="M0 190 L600 190" stroke="#F5B841" strokeWidth="7" />
              <path d="M295 0 L295 400" stroke="#F5B841" strokeWidth="6" />
              <path d="M120 0 L120 400" stroke="#FFFFFF" strokeWidth="3.5" />
              <path d="M460 0 L460 400" stroke="#FFFFFF" strokeWidth="3.5" />
              <path d="M0 95 L600 95" stroke="#FFFFFF" strokeWidth="3" />
              <path d="M0 300 L600 300" stroke="#FFFFFF" strokeWidth="3" />
              <text x="195" y="183" fontSize="9.5" fontWeight="600" fill="#6B7280">
                пр. Чуй
              </text>
              <text x="304" y="65" fontSize="9.5" fontWeight="600" fill="#6B7280">
                ул. Байтик Баатыра
              </text>

              {MAP_ZONES.map((zone) => {
                const isSelected = selectedMapZone.id === zone.id;
                return (
                  <g key={zone.id} onClick={() => setSelectedMapZone(zone)} className="cursor-pointer">
                    <circle
                      cx={zone.x}
                      cy={zone.y}
                      r={zone.r}
                      fill={zone.color}
                      opacity={isSelected ? 0.35 : 0.18}
                    />
                    <circle
                      cx={zone.x}
                      cy={zone.y}
                      r={zone.r * 0.5}
                      fill={zone.color}
                      opacity={isSelected ? 0.55 : 0.3}
                    />
                    <text
                      x={zone.x}
                      y={zone.y + 4}
                      textAnchor="middle"
                      fontSize="12"
                      fontWeight="bold"
                      fill="#111827"
                    >
                      {zone.label}
                    </text>
                  </g>
                );
              })}

              {/* Live Fetchy Customer Pin */}
              {liveCustomerOrder && (
                <g>
                  <circle cx="385" cy="235" r="10" fill="#8B27C9" stroke="#FFFFFF" strokeWidth="3" />
                  <text x="385" y="218" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#8B27C9">
                    #{liveCustomerOrder.trackingCode}
                  </text>
                </g>
              )}
            </svg>
          </div>

          {/* Zoom Controls */}
          <div className="absolute top-3 right-3 flex flex-col gap-1.5 z-10">
            <button
              type="button"
              onClick={() => setMapZoom((z) => Math.min(1.6, +(z + 0.2).toFixed(1)))}
              aria-label="Zoom in"
              className="w-8 h-8 rounded-lg bg-white/95 shadow flex items-center justify-center hover:bg-white"
            >
              <Plus className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setMapZoom((z) => Math.max(0.9, +(z - 0.2).toFixed(1)))}
              aria-label="Zoom out"
              className="w-8 h-8 rounded-lg bg-white/95 shadow flex items-center justify-center hover:bg-white"
            >
              <Minus className="w-4 h-4" />
            </button>
          </div>

          <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur rounded-xl p-3 shadow-md flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-emerald-100 text-[#16C458] flex items-center justify-center">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[13px] font-bold text-[#111827]">{selectedMapZone.label}</div>
                <div className="text-[11px] text-gray-500">
                  {selectedMapZone.orders} заказов рядом · Высокий спрос
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setIsOnline(true);
                setTab('home');
              }}
              className="px-3.5 py-2 rounded-lg bg-[#16C458] text-white text-[12px] font-bold whitespace-nowrap"
            >
              На линию
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
