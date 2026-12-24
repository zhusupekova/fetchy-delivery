import { Compass, Minus, Navigation, Plus } from 'lucide-react';
import React from 'react';
import type { Order } from '../../types';
import { DELIVERY_PATH, MapPoint, buildSvgPath } from './MobileModel';

interface Props {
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
  dragRef: React.RefObject<{ active: boolean; startX: number; startY: number; origX: number; origY: number }>;
  mapPan: { x: number; y: number };
  setMapPan: React.Dispatch<React.SetStateAction<{ x: number; y: number }>>;
  mapZoom: number;
  currentStage: 0 | 3 | 1 | 2;
  completedRoute: MapPoint[];
  remainingRoute: MapPoint[];
  setMapZoom: React.Dispatch<React.SetStateAction<number>>;
  liveOrder: Order | undefined;
  activeFee: number;
  handleAdvanceOrder: () => void;
  stageButtonLabel: string;
}

export function MobileMap({
  activeNav,
  dragRef,
  mapPan,
  setMapPan,
  mapZoom,
  currentStage,
  completedRoute,
  remainingRoute,
  setMapZoom,
  liveOrder,
  activeFee,
  handleAdvanceOrder,
  stageButtonLabel,
}: Props) {
  return (
    <div className="h-full w-full relative flex flex-col">
      {/* Floating Obsidian Turn-by-Turn Navigation HUD */}
      <div className="absolute top-3 left-3 right-3 z-10 bg-[#111622]/95 backdrop-blur-md text-white rounded-2xl px-4 py-3 shadow-xl flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-[#16C458] flex items-center justify-center shrink-0">
          <Navigation className="w-5 h-5 text-white" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-[13px] font-bold leading-snug">{activeNav.turn}</div>
          <div className="text-[11px] text-slate-300 truncate mt-0.5 tabular-nums">
            {activeNav.label} · {activeNav.eta}
          </div>
        </div>
      </div>

      {/* Edge-to-Edge Interactive Bishkek Street Map (portrait-calibrated) */}
      <div
        className="flex-1 relative overflow-hidden cursor-grab active:cursor-grabbing select-none bg-[#F1EFEA]"
        onPointerDown={(e) => {
          dragRef.current = {
            active: true,
            startX: e.clientX,
            startY: e.clientY,
            origX: mapPan.x,
            origY: mapPan.y,
          };
        }}
        onPointerMove={(e) => {
          if (!dragRef.current.active) return;
          setMapPan({
            x: Math.max(-100, Math.min(100, dragRef.current.origX + (e.clientX - dragRef.current.startX))),
            y: Math.max(-90, Math.min(90, dragRef.current.origY + (e.clientY - dragRef.current.startY))),
          });
        }}
        onPointerUp={() => {
          dragRef.current.active = false;
        }}
        onPointerLeave={() => {
          dragRef.current.active = false;
        }}
      >
        <div
          className="w-full h-full transition-transform duration-150 ease-out origin-center"
          style={{ transform: `translate(${mapPan.x}px, ${mapPan.y}px) scale(${mapZoom})` }}
        >
          <svg
            viewBox="0 0 380 560"
            className="w-full h-full object-cover"
            preserveAspectRatio="xMidYMid slice"
          >
            <rect width="380" height="560" fill="#F1EFEA" />

            {/* City Blocks neatly tucked inside street rectangles */}
            <rect x="12" y="92" width="46" height="44" rx="6" fill="#E6E2D8" />
            <rect x="78" y="92" width="56" height="44" rx="6" fill="#E6E2D8" />
            <rect x="154" y="92" width="58" height="44" rx="6" fill="#E6E2D8" />
            <rect x="234" y="92" width="58" height="44" rx="6" fill="#E6E2D8" />

            <rect x="78" y="156" width="56" height="42" rx="6" fill="#E6E2D8" />
            <rect x="234" y="156" width="58" height="42" rx="6" fill="#E6E2D8" />
            <rect x="154" y="218" width="58" height="44" rx="6" fill="#E6E2D8" />
            <rect x="234" y="218" width="58" height="44" rx="6" fill="#E6E2D8" />
            <rect x="78" y="282" width="56" height="46" rx="6" fill="#E6E2D8" />
            <rect x="154" y="282" width="58" height="46" rx="6" fill="#E6E2D8" />
            <rect x="234" y="282" width="58" height="46" rx="6" fill="#E6E2D8" />
            <rect x="154" y="348" width="58" height="46" rx="6" fill="#E6E2D8" />
            <rect x="234" y="348" width="58" height="46" rx="6" fill="#E6E2D8" />

            {/* Parks between avenues */}
            <rect x="154" y="156" width="58" height="42" rx="8" fill="#CDE8BA" />
            <rect x="78" y="218" width="56" height="44" rx="8" fill="#D5ECC5" />
            <rect x="78" y="348" width="56" height="46" rx="8" fill="#CDE8BA" />

            {/* Alamedin Canal (cleanly on the east, passing under road bridges) */}
            <path
              d="M344 0 Q354 165 338 320 T346 560"
              stroke="#A5D8F3"
              strokeWidth="10"
              strokeLinecap="round"
              fill="none"
            />

            {/* Secondary Grid Streets (with crisp casings & bridges over canal) */}
            <g stroke="#DFDBD0" strokeWidth="7.5" strokeLinecap="round" fill="none">
              <path d="M0 144 L380 144" />
              <path d="M0 272 L380 272" />
              <path d="M0 338 L380 338" />
              <path d="M0 404 L380 404" />
              <path d="M144 0 L144 560" />
              <path d="M304 0 L304 560" />
            </g>
            <g stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" fill="none">
              <path d="M0 144 L380 144" />
              <path d="M0 272 L380 272" />
              <path d="M0 338 L380 338" />
              <path d="M0 404 L380 404" />
              <path d="M144 0 L144 560" />
              <path d="M304 0 L304 560" />
            </g>

            {/* Major Arterial Avenues (пр. Чуй, пр. Манаса, ул. Байтик Баатыра) */}
            <g stroke="#E3A83B" strokeWidth="9.5" strokeLinecap="round" fill="none">
              <path d="M0 208 L380 208" />
              <path d="M68 0 L68 560" />
              <path d="M224 0 L224 560" />
            </g>
            <g stroke="#F8C862" strokeWidth="6.5" strokeLinecap="round" fill="none">
              <path d="M0 208 L380 208" />
              <path d="M68 0 L68 560" />
              <path d="M224 0 L224 560" />
            </g>

            {/* Demand Hotspot Zones */}
            <circle cx="224" cy="208" r="32" fill="#16C458" opacity="0.12" />
            <circle cx="144" cy="272" r="24" fill="#8B27C9" opacity="0.1" />

            {/* Accurate Bishkek Street Labels */}
            <g
              fontFamily="Plus Jakarta Sans, sans-serif"
              fontSize="8.5"
              fontWeight="700"
              fill="#5B6472"
              stroke="#FFFFFF"
              strokeWidth="2.8"
              paintOrder="stroke"
            >
              <text x="152" y="136">
                ул. Фрунзе
              </text>
              <text x="236" y="198" fill="#374151">
                пр. Чуй
              </text>
              <text x="148" y="263">
                ул. Киевская
              </text>
              <text x="234" y="330">
                ул. Московская
              </text>
              <text x="158" y="180" fontSize="8" fill="#15803D">
                Дубовый парк
              </text>
              <text x="82" y="374" fontSize="8" fill="#15803D">
                Парк
              </text>
              <text x="218" y="376" transform="rotate(-90 218 376)">
                ул. Байтик Баатыра
              </text>
              <text x="62" y="190" transform="rotate(-90 62 190)">
                пр. Манаса
              </text>
              <text x="314" y="294" transform="rotate(-90 314 294)">
                ул. Ибраимова
              </text>
            </g>

            {/* Approach Path before accepting offer */}
            {currentStage === 0 && (
              <path
                d={`M${activeNav.pos.x} ${activeNav.pos.y} L${DELIVERY_PATH[0].x} ${DELIVERY_PATH[0].y}`}
                stroke="#16C458"
                strokeWidth="4.5"
                strokeDasharray="6 5"
                strokeLinecap="round"
                fill="none"
              />
            )}

            {/* Completed Trail (strictly along streets) */}
            {completedRoute.length > 1 && (
              <path
                d={buildSvgPath(completedRoute)}
                stroke="#9CA3AF"
                strokeWidth="4.5"
                strokeDasharray="6 5"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            )}

            {/* Active Route (strictly along streets) */}
            {remainingRoute.length > 1 && (
              <>
                <path
                  d={buildSvgPath(remainingRoute)}
                  stroke="#FFFFFF"
                  strokeWidth="8.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
                <path
                  d={buildSvgPath(remainingRoute)}
                  stroke="#16C458"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </>
            )}

            {/* Pickup & Client Markers */}
            <g transform={`translate(${DELIVERY_PATH[0].x}, ${DELIVERY_PATH[0].y})`}>
              <circle r="7.5" fill="#FFFFFF" stroke="#8B27C9" strokeWidth="3" />
              <text
                x="0"
                y="-13"
                textAnchor="middle"
                fontSize="8.5"
                fontWeight="700"
                fill="#8B27C9"
                stroke="#FFFFFF"
                strokeWidth="2.8"
                paintOrder="stroke"
              >
                Точка А
              </text>
            </g>
            <g transform={`translate(${DELIVERY_PATH[4].x}, ${DELIVERY_PATH[4].y})`}>
              <circle r="13" fill="#111622" opacity="0.14" />
              <circle r="8" fill="#111622" stroke="#FFFFFF" strokeWidth="3" />
              <text
                x="0"
                y="-14"
                textAnchor="middle"
                fontSize="8.5"
                fontWeight="700"
                fill="#111622"
                stroke="#FFFFFF"
                strokeWidth="2.8"
                paintOrder="stroke"
              >
                Клиент
              </text>
            </g>

            {/* Courier Live Marker with exact travel heading */}
            <g
              style={{
                transform: `translate(${activeNav.pos.x}px, ${activeNav.pos.y}px)`,
                transition: 'transform 500ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <circle r="20" fill="#16C458" opacity="0.2" />
              <circle r="12" fill="#16C458" stroke="#FFFFFF" strokeWidth="3" />
              <g transform={`rotate(${activeNav.angle})`}>
                <polygon points="0,-6 4.5,5 0,2.5 -4.5,5" fill="#FFFFFF" />
              </g>
            </g>
          </svg>
        </div>

        {/* Zoom & Recenter Controls */}
        <div className="absolute right-3 bottom-[164px] flex flex-col gap-1.5 z-10">
          <button
            type="button"
            onClick={() => setMapZoom((z) => Math.min(1.8, +(z + 0.25).toFixed(2)))}
            aria-label="Приблизить"
            className="w-9 h-9 rounded-xl bg-white/95 shadow-md flex items-center justify-center text-[#111622] hover:bg-white"
          >
            <Plus className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setMapZoom((z) => Math.max(0.9, +(z - 0.25).toFixed(2)))}
            aria-label="Отдалить"
            className="w-9 h-9 rounded-xl bg-white/95 shadow-md flex items-center justify-center text-[#111622] hover:bg-white"
          >
            <Minus className="w-4 h-4" />
          </button>
          {(mapPan.x !== 0 || mapPan.y !== 0 || mapZoom !== 1) && (
            <button
              type="button"
              onClick={() => {
                setMapPan({ x: 0, y: 0 });
                setMapZoom(1);
              }}
              aria-label="Центрировать"
              className="w-9 h-9 rounded-xl bg-[#111622] text-white shadow-md flex items-center justify-center"
            >
              <Compass className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Floating Bottom Delivery Action Sheet (cleanly above bottom nav) */}
        <div className="absolute bottom-[84px] left-3 right-3 bg-white/95 backdrop-blur-md border border-gray-200/70 rounded-2xl p-3.5 shadow-xl flex items-center justify-between gap-2.5 z-10">
          <div className="min-w-0">
            <div className="text-[13px] font-extrabold text-[#111622] truncate tabular-nums">
              {liveOrder ? `#${liveOrder.trackingCode}` : '#54892'} · +{activeFee} сом
            </div>
            <div className="text-[11.5px] text-gray-500 truncate mt-0.5">
              {liveOrder?.addressLabel || 'мкр. Джал, д. 12'}
            </div>
          </div>
          <button
            type="button"
            onClick={handleAdvanceOrder}
            className="px-4 h-10 rounded-xl bg-[#16C458] text-white text-[12px] font-bold shrink-0 shadow-sm hover:bg-[#12AA4B]"
          >
            {stageButtonLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
