import React, {useEffect, useRef, useState} from 'react';
import {Check, MessageCircle, Minus, Pause, Phone, Play, Plus, Search, Star, Truck} from 'lucide-react';
import {Order} from '../types';
import {BackCircleButton} from './Illustrations';

interface MapSpot {
  x: number; // percentage 0-100
  y: number; // percentage 0-100
  city: string;
  street: string;
  label: string;
}

const KYRGYZSTAN_SPOTS: MapSpot[] = [
  {x: 48, y: 34, city: 'Bishkek', street: 'Алтын-Ордо-2 улица', label: 'Bishkek, Kyrgyzstan'},
  {x: 58, y: 33, city: 'Kant', street: 'Максим Горький көчөсү', label: 'Kant, Максим Горький көчөсү, Kyrgyzstan'},
  {x: 45, y: 40, city: 'Bishkek', street: 'Дачный көчөсү', label: 'Дачный көчөсү, Kyrgyzstan'},
  {x: 68, y: 35, city: 'Tokmok', street: 'Шамсинская улица', label: 'Tokmok, Kyrgyzstan'},
  {x: 56, y: 52, city: 'Naryn', street: 'Ленин көчөсү', label: 'Naryn, Kyrgyzstan'},
  {x: 34, y: 56, city: 'Osh', street: 'Курманжан Датка', label: 'Osh, Kyrgyzstan'},
  {x: 36, y: 35, city: 'Talas', street: 'Манас көчөсү', label: 'Talas, Kyrgyzstan'},
];

function resolveSpot(xPct: number, yPct: number): MapSpot {
  let best = KYRGYZSTAN_SPOTS[0];
  let bestDist = Infinity;
  for (const spot of KYRGYZSTAN_SPOTS) {
    const d = Math.hypot(spot.x - xPct, spot.y - yPct);
    if (d < bestDist) {
      bestDist = d;
      best = spot;
    }
  }
  return best;
}

export function CarryoutAddressMap({
  onBack,
  onConfirm,
}: {
  onBack: () => void;
  onConfirm: (city: string, street: string) => void;
}) {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({x: 0, y: 0});
  const [pin, setPin] = useState<{x: number; y: number}>({x: 48, y: 34});
  const [searchText, setSearchText] = useState('');
  const dragRef = useRef<{active: boolean; startX: number; startY: number; origX: number; origY: number; moved: boolean}>({
    active: false,
    startX: 0,
    startY: 0,
    origX: 0,
    origY: 0,
    moved: false,
  });

  const activeSpot = resolveSpot(pin.x, pin.y);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      origX: pan.x,
      origY: pan.y,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    if (Math.abs(dx) > 5 || Math.abs(dy) > 5) {
      dragRef.current.moved = true;
    }
    setPan({
      x: Math.max(-140, Math.min(140, dragRef.current.origX + dx)),
      y: Math.max(-140, Math.min(140, dragRef.current.origY + dy)),
    });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const wasMoved = dragRef.current.moved;
    dragRef.current.active = false;
    if (!wasMoved) {
      const rect = e.currentTarget.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const localX = (e.clientX - cx - pan.x) / zoom + rect.width / 2;
      const localY = (e.clientY - cy - pan.y) / zoom + rect.height / 2;
      const relX = (localX / rect.width) * 100;
      const relY = (localY / rect.height) * 100;
      setPin({
        x: Math.max(8, Math.min(92, relX)),
        y: Math.max(12, Math.min(82, relY)),
      });
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchText.trim().toLowerCase();
    if (!q) return;
    const match = KYRGYZSTAN_SPOTS.find(
      (s) => s.city.toLowerCase().includes(q) || s.street.toLowerCase().includes(q)
    );
    if (match) {
      setPin({x: match.x, y: match.y});
      setPan({x: 0, y: 0});
      setZoom(1.5);
    }
  };

  return (
    <div className="h-full w-full relative overflow-hidden bg-[#DCECC9] flex flex-col">
      {/* Interactive Pan/Zoom Map Canvas */}
      <div
        className="flex-1 relative overflow-hidden cursor-grab active:cursor-grabbing select-none"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={() => {
          dragRef.current.active = false;
        }}
      >
        <div
          className="absolute inset-0 transition-transform duration-150 ease-out origin-center"
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
          }}
        >
          {/* Styled Kyrgyzstan / Bishkek Topographic Vector Map */}
          <svg viewBox="0 0 400 600" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice">
            <rect width="400" height="600" fill="#ECE9DC" />
            {/* Mountain & Valley Green Zones */}
            <path d="M0 160 C90 140, 220 155, 400 185 L400 440 C260 470, 120 420, 0 450 Z" fill="#D5E9BC" />
            <path d="M100 220 C180 205, 310 215, 390 250 L370 360 C260 350, 160 365, 95 320 Z" fill="#C4E1A2" />
            <path d="M170 250 C230 245, 290 270, 340 290 L300 325 C240 310, 190 300, 170 250 Z" fill="#B2D68B" />
            {/* Issyk-Kul & Toktogul Water */}
            <ellipse cx="295" cy="235" rx="44" ry="16" transform="rotate(-12 295 235)" fill="#8AD0F5" />
            <circle cx="155" cy="300" r="10" fill="#8AD0F5" />
            {/* Major Highways */}
            <path d="M20 200 Q140 205 192 204 T380 220" stroke="#F5B841" strokeWidth="4.5" fill="none" />
            <path d="M192 204 Q190 280 145 340 T120 430" stroke="#F5B841" strokeWidth="4" fill="none" />
            <path d="M192 204 L265 225 L350 255" stroke="#FFFFFF" strokeWidth="3" fill="none" />
            <path d="M80 120 L192 204 L235 130" stroke="#FFFFFF" strokeWidth="2.5" fill="none" />
            {/* Secondary Grid Streets around Bishkek / Kant */}
            <g stroke="#FFFFFF" strokeWidth="1.5" opacity="0.8">
              <line x1="150" y1="185" x2="260" y2="185" />
              <line x1="160" y1="215" x2="275" y2="215" />
              <line x1="180" y1="170" x2="180" y2="240" />
              <line x1="215" y1="175" x2="215" y2="235" />
              <line x1="242" y1="180" x2="242" y2="235" />
            </g>
            {/* Labels */}
            <g fill="#374151" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700">
              <text x="192" y="196" fontSize="13" textAnchor="middle">
                Bishkek
              </text>
              <circle cx="192" cy="204" r="3" fill="#111111" />
              <text x="235" y="198" fontSize="9.5" fontWeight="600">
                Kant
              </text>
              <text x="274" y="210" fontSize="9" fontWeight="600">
                Tokmok
              </text>
              <text x="148" y="214" fontSize="8.5" fontWeight="500">
                Kara-Balta
              </text>
              <text x="255" y="154" fontSize="10.5" fontWeight="600">
                Almaty
              </text>
              <text x="95" y="198" fontSize="9" fontWeight="600">
                Taraz
              </text>
              <text x="72" y="220" fontSize="9.5" fontWeight="600">
                Shymkent
              </text>
              <text x="58" y="268" fontSize="10" fontWeight="600">
                Tashkent
              </text>
              <text x="224" y="314" fontSize="10" fontWeight="600">
                Naryn
              </text>
              <text x="128" y="346" fontSize="10.5" fontWeight="700">
                Osh
              </text>
              <text x="142" y="274" fontSize="11" letterSpacing="2" fill="#4B5563" opacity="0.85">
                KYRGYZSTAN
              </text>
              <text x="186" y="242" fontSize="7.5" fill="#15803D" textAnchor="middle">
                Ala-Archa National Park
              </text>
            </g>
          </svg>

          {/* Dropped Red Pin */}
          <div
            className="absolute -translate-x-1/2 -translate-y-full pointer-events-none transition-all duration-150"
            style={{left: `${pin.x}%`, top: `${pin.y}%`}}
          >
            <div className="relative flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-[#F43F5E] border-[3px] border-white shadow-lg flex items-center justify-center">
                <div className="w-3.5 h-3.5 rounded-full bg-white" />
              </div>
              <div className="w-1 h-2.5 bg-[#F43F5E] -mt-0.5 rounded-b-full shadow" />
              <div className="w-3 h-1 bg-black/25 rounded-full blur-[1px]" />
            </div>
          </div>
        </div>

        {/* Top Back Button + Quick Location Search */}
        <div className="absolute top-3 left-3 right-3 flex items-center gap-2 z-10 pointer-events-none">
          <div className="pointer-events-auto">
            <BackCircleButton onClick={onBack} />
          </div>
          <form onSubmit={handleSearch} className="flex-1 pointer-events-auto relative">
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search Bishkek, Kant, Osh, Naryn..."
              className="w-full h-9 pl-3.5 pr-9 rounded-full bg-white/95 backdrop-blur shadow-md text-[13px] text-[#111111] placeholder:text-gray-400 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Search map"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-[#8B27C9] text-white flex items-center justify-center"
            >
              <Search className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>

        {/* Zoom Controls */}
        <div className="absolute right-3 bottom-6 flex flex-col gap-1.5 z-10">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(2.2, +(z + 0.3).toFixed(2)))}
            aria-label="Zoom in"
            className="w-9 h-9 rounded-xl bg-white/95 shadow-md flex items-center justify-center text-[#111111] hover:bg-white"
          >
            <Plus className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.85, +(z - 0.3).toFixed(2)))}
            aria-label="Zoom out"
            className="w-9 h-9 rounded-xl bg-white/95 shadow-md flex items-center justify-center text-[#111111] hover:bg-white"
          >
            <Minus className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Bottom Sheet matching IMG_3228 */}
      <div className="bg-white rounded-t-3xl px-5 pt-4 pb-24 shadow-[0_-6px_25px_rgba(0,0,0,0.08)] z-10 shrink-0">
        <h2 className="text-[17px] font-bold text-[#111111]">Pick your address on the map</h2>
        <p className="text-[13px] text-gray-500 mt-1">
          {activeSpot.label} · Tap on the map to choose a point
        </p>

        <div className="grid grid-cols-2 gap-3 mt-4">
          <button
            type="button"
            onClick={() => {
              setPin({x: 48, y: 34});
              setPan({x: 0, y: 0});
              setZoom(1.3);
            }}
            className="h-11 rounded-xl bg-[#F3EDF7] text-[#3B82F6] font-semibold text-[14px] hover:bg-[#EAD8F6] transition-colors"
          >
            My location
          </button>
          <button
            type="button"
            onClick={() => onConfirm(activeSpot.city, activeSpot.street)}
            className="h-11 rounded-xl bg-[#8B27C9] text-white font-bold text-[14px] shadow-md shadow-[#8B27C9]/25 hover:bg-[#741DAD] transition-colors"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}

const TRACK_STEPS = [
  {label: 'Placing an order', sub: 'Order received by store'},
  {label: 'Confirmed order', sub: 'Preparing your items'},
  {label: 'Shipper reviewed', sub: 'Courier picked up package'},
  {label: 'Shipping', sub: 'On the way to your address'},
  {label: 'Received order', sub: 'Delivered to your door'},
];

const TRACK_PATH: Array<{x: number; y: number}> = [
  {x: 92, y: 218},  // Store (ул. Киевская, 145)
  {x: 214, y: 218}, // Перекрёсток Киевская × Байтик Баатыра
  {x: 214, y: 148}, // Перекрёсток пр. Чуй × Байтик Баатыра
  {x: 300, y: 148}, // Перекрёсток пр. Чуй × ул. Ибраимова
  {x: 300, y: 96},  // You (ул. Ибраимова)
];

const ROUTE_STEPS: Array<{
  pos: {x: number; y: number};
  completed: Array<{x: number; y: number}>;
  remaining: Array<{x: number; y: number}>;
  eta: string;
  statusText: string;
}> = [
  {
    pos: {x: 92, y: 218},
    completed: [],
    remaining: TRACK_PATH,
    eta: '~25 min',
    statusText: 'Order placed',
  },
  {
    pos: {x: 152, y: 218},
    completed: [{x: 92, y: 218}, {x: 152, y: 218}],
    remaining: [{x: 152, y: 218}, {x: 214, y: 218}, {x: 214, y: 148}, {x: 300, y: 148}, {x: 300, y: 96}],
    eta: '~20 min',
    statusText: 'Store preparing',
  },
  {
    pos: {x: 214, y: 184},
    completed: [{x: 92, y: 218}, {x: 214, y: 218}, {x: 214, y: 184}],
    remaining: [{x: 214, y: 184}, {x: 214, y: 148}, {x: 300, y: 148}, {x: 300, y: 96}],
    eta: '~14 min',
    statusText: 'Picked up',
  },
  {
    pos: {x: 266, y: 148},
    completed: [{x: 92, y: 218}, {x: 214, y: 218}, {x: 214, y: 148}, {x: 266, y: 148}],
    remaining: [{x: 266, y: 148}, {x: 300, y: 148}, {x: 300, y: 96}],
    eta: '~5 min',
    statusText: 'Courier nearby',
  },
  {
    pos: {x: 300, y: 96},
    completed: TRACK_PATH,
    remaining: [],
    eta: 'Delivered',
    statusText: 'Arrived',
  },
];

function buildPath(pts: Array<{x: number; y: number}>): string {
  if (pts.length === 0) return '';
  return pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x} ${p.y}`).join(' ');
}

export function LiveTrackingMap({
  order,
  courierName = 'Азамат',
  onBack,
  onOpenCall,
  onOpenChat,
  onOpenRatings,
  onAdvanceStep,
}: {
  order: Order;
  courierName?: string;
  onBack: () => void;
  onOpenCall: () => void;
  onOpenChat: () => void;
  onOpenRatings?: () => void;
  onAdvanceStep: (stepIdx: number) => void;
}) {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({x: 0, y: 0});
  const [autoPlay, setAutoPlay] = useState(false);
  const dragRef = useRef<{active: boolean; startX: number; startY: number; origX: number; origY: number}>({
    active: false,
    startX: 0,
    startY: 0,
    origX: 0,
    origY: 0,
  });

  const step = Math.min(Math.max(order.stepIndex, 0), 4);
  const activeStep = ROUTE_STEPS[step];
  const completedPoints = activeStep.completed;
  const remainingPoints = activeStep.remaining;

  useEffect(() => {
    if (!autoPlay) return;
    if (step >= 4) {
      setAutoPlay(false);
      return;
    }
    const timer = setTimeout(() => {
      onAdvanceStep(step + 1);
    }, 2200);
    return () => clearTimeout(timer);
  }, [autoPlay, step, onAdvanceStep]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      origX: pan.x,
      origY: pan.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    setPan({
      x: Math.max(-110, Math.min(110, dragRef.current.origX + dx)),
      y: Math.max(-90, Math.min(90, dragRef.current.origY + dy)),
    });
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
  };

  return (
    <div className="h-full w-full relative bg-[#EFECE4] flex flex-col overflow-hidden">
      {/* Top White Bar */}
      <header className="px-4 py-2.5 bg-white flex items-center justify-between shrink-0 z-20 border-b border-gray-100">
        <BackCircleButton onClick={onBack} />
        <div className="text-center">
          <div className="text-[15px] font-bold text-[#111111] tabular-nums">
            Order #{order.trackingCode}
          </div>
          <div className="text-[11px] font-semibold text-[#8B27C9]">
            {activeStep.statusText}
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            if (step >= 4) {
              onAdvanceStep(0);
              setAutoPlay(true);
            } else {
              setAutoPlay((p) => !p);
            }
          }}
          aria-label={autoPlay ? 'Pause live demo' : 'Play live demo'}
          className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors ${
            autoPlay
              ? 'bg-[#8B27C9] text-white'
              : 'bg-[#F3E8FA] text-[#8B27C9] hover:bg-[#EAD8F6]'
          }`}
        >
          {autoPlay ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
        </button>
      </header>

      {/* Interactive Street Map Viewport */}
      <div
        className="flex-1 relative overflow-hidden cursor-grab active:cursor-grabbing select-none"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
      >
        <div
          className="w-full h-full transition-transform duration-200 ease-out origin-center"
          style={{transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`}}
        >
          <svg
            viewBox="0 0 380 340"
            className="w-full h-full object-cover"
            preserveAspectRatio="xMidYMid slice"
          >
            {/* Base Land & City Blocks tucked cleanly inside streets */}
            <rect width="380" height="340" fill="#F1EFEA" />
            <rect x="76" y="24" width="54" height="52" rx="6" fill="#E6E2D8" />
            <rect x="148" y="24" width="56" height="52" rx="6" fill="#E6E2D8" />
            <rect x="224" y="24" width="66" height="52" rx="6" fill="#E6E2D8" />
            <rect x="76" y="96" width="54" height="42" rx="6" fill="#E6E2D8" />
            <rect x="224" y="96" width="66" height="42" rx="6" fill="#E6E2D8" />
            <rect x="148" y="158" width="56" height="50" rx="6" fill="#E6E2D8" />
            <rect x="224" y="158" width="66" height="50" rx="6" fill="#E6E2D8" />
            <rect x="148" y="228" width="56" height="50" rx="6" fill="#E6E2D8" />
            <rect x="224" y="228" width="66" height="50" rx="6" fill="#E6E2D8" />

            {/* Green Parks & East Canal (under bridges) */}
            <rect x="148" y="96" width="56" height="42" rx="8" fill="#CDE8BA" />
            <rect x="76" y="158" width="54" height="50" rx="8" fill="#D5ECC5" />
            <rect x="76" y="228" width="54" height="50" rx="8" fill="#CDE8BA" />
            <path
              d="M342 0 Q350 120 336 220 T344 340"
              stroke="#A5D8F3"
              strokeWidth="10"
              strokeLinecap="round"
              fill="none"
            />

            {/* Secondary Street Grid with subtle casings */}
            <g stroke="#DFDBD0" strokeWidth="7" strokeLinecap="round" fill="none">
              <path d="M0 86 L380 86" />
              <path d="M0 218 L380 218" />
              <path d="M0 288 L380 288" />
              <path d="M139 0 L139 340" />
              <path d="M300 0 L300 340" />
            </g>
            <g stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" fill="none">
              <path d="M0 86 L380 86" />
              <path d="M0 218 L380 218" />
              <path d="M0 288 L380 288" />
              <path d="M139 0 L139 340" />
              <path d="M300 0 L300 340" />
            </g>

            {/* Major Arterial Avenues (пр. Чуй, пр. Манаса, ул. Байтик Баатыра) */}
            <g stroke="#E3A83B" strokeWidth="9" strokeLinecap="round" fill="none">
              <path d="M0 148 L380 148" />
              <path d="M66 0 L66 340" />
              <path d="M214 0 L214 340" />
            </g>
            <g stroke="#F8C862" strokeWidth="6.5" strokeLinecap="round" fill="none">
              <path d="M0 148 L380 148" />
              <path d="M66 0 L66 340" />
              <path d="M214 0 L214 340" />
            </g>

            {/* Map Labels with white halo */}
            <g
              fontFamily="Plus Jakarta Sans, sans-serif"
              fontSize="8.5"
              fontWeight="700"
              fill="#5B6472"
              stroke="#FFFFFF"
              strokeWidth="2.8"
              paintOrder="stroke"
            >
              <text x="148" y="78">ул. Фрунзе</text>
              <text x="234" y="139" fill="#374151">пр. Чуй</text>
              <text x="148" y="210">ул. Киевская</text>
              <text x="152" y="120" fontSize="8" fill="#15803D">Дубовый парк</text>
              <text x="224" y="56" fontSize="9.5" fill="#374151">Bishkek Center</text>
              <text x="208" y="294" transform="rotate(-90 208 294)">ул. Байтик Баатыра</text>
            </g>

            {/* Completed Trail */}
            {completedPoints.length > 1 && (
              <path
                d={buildPath(completedPoints)}
                stroke="#9CA3AF"
                strokeWidth="4.5"
                strokeDasharray="6 5"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            )}

            {/* Remaining Active Route (White Casing + Vibrant Purple Line) */}
            {remainingPoints.length > 1 && (
              <>
                <path
                  d={buildPath(remainingPoints)}
                  stroke="#FFFFFF"
                  strokeWidth="8.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
                <path
                  d={buildPath(remainingPoints)}
                  stroke="#8B27C9"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </>
            )}

            {/* Origin Pickup Marker */}
            <g transform={`translate(${TRACK_PATH[0].x}, ${TRACK_PATH[0].y})`}>
              <circle r="7.5" fill="#FFFFFF" stroke="#8B27C9" strokeWidth="3" />
              <text
                x="0"
                y="-14"
                textAnchor="middle"
                fontSize="8.5"
                fontWeight="700"
                fill="#4B5563"
                stroke="#FFFFFF"
                strokeWidth="2.8"
                paintOrder="stroke"
              >
                Store
              </text>
            </g>

            {/* Destination Marker */}
            <g transform={`translate(${TRACK_PATH[4].x}, ${TRACK_PATH[4].y})`}>
              <circle r="13" fill="#8B27C9" opacity="0.16" />
              <circle r="8" fill="#8B27C9" stroke="#FFFFFF" strokeWidth="3" />
              <text
                x="0"
                y="-15"
                textAnchor="middle"
                fontSize="9"
                fontWeight="700"
                fill="#111827"
                stroke="#FFFFFF"
                strokeWidth="2.8"
                paintOrder="stroke"
              >
                You
              </text>
            </g>

            {/* SVG-Locked Animated Courier Badge */}
            <g
              style={{
                transform: `translate(${activeStep.pos.x}px, ${activeStep.pos.y}px)`,
                transition: 'transform 550ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <circle r="24" fill="#E13B2B" opacity="0.18" />
              <circle r="17" fill="#E13B2B" stroke="#FFFFFF" strokeWidth="3" />
              <g transform="translate(-9, -8)" stroke="#FFFFFF" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <rect x="1" y="3" width="11" height="8" rx="1.5" />
                <path d="M12 5h3l2.5 2.5V11H12z" />
                <circle cx="4.5" cy="13" r="1.8" fill="#FFFFFF" />
                <circle cx="14.5" cy="13" r="1.8" fill="#FFFFFF" />
              </g>
            </g>
          </svg>
        </div>

        {/* Map Zoom & Recenter Controls */}
        <div className="absolute right-3 bottom-4 flex flex-col gap-1.5 z-10">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(1.8, +(z + 0.25).toFixed(2)))}
            aria-label="Zoom in"
            className="w-9 h-9 rounded-xl bg-white/95 shadow-md flex items-center justify-center text-[#111111] hover:bg-white"
          >
            <Plus className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.9, +(z - 0.25).toFixed(2)))}
            aria-label="Zoom out"
            className="w-9 h-9 rounded-xl bg-white/95 shadow-md flex items-center justify-center text-[#111111] hover:bg-white"
          >
            <Minus className="w-4 h-4" />
          </button>
          {(pan.x !== 0 || pan.y !== 0 || zoom !== 1) && (
            <button
              type="button"
              onClick={() => {
                setPan({x: 0, y: 0});
                setZoom(1);
              }}
              aria-label="Recenter map"
              className="w-9 h-9 rounded-xl bg-[#8B27C9] text-white shadow-md flex items-center justify-center hover:bg-[#741DAD]"
            >
              <Truck className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Bottom Floating Tracking Sheet */}
      <div className="bg-white rounded-t-[28px] px-5 pt-4 pb-6 shadow-[0_-8px_30px_rgba(0,0,0,0.12)] z-10 shrink-0 relative">
        {/* Courier & Live ETA Header */}
        <div className="flex items-center justify-between gap-3 pb-3.5 mb-3.5 border-b border-gray-100">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-full bg-[#F3E8FA] text-[#8B27C9] font-extrabold text-[15px] flex items-center justify-center shrink-0">
              {courierName.slice(0, 1).toUpperCase()}
            </div>
            <div className="min-w-0">
              <div className="text-[14px] font-bold text-[#111111] truncate">
                {courierName} · 4.95 ★
              </div>
              <div className="text-[12px] text-gray-500 truncate">
                {order.addressLabel || 'Bishkek, Kyrgyzstan'}
              </div>
            </div>
          </div>

          <div className="text-right shrink-0">
            <div className="text-[11px] font-medium text-gray-400">ETA</div>
            <div className="text-[15px] font-extrabold text-[#8B27C9] tabular-nums">
              {activeStep.eta}
            </div>
          </div>
        </div>

        <div className="flex items-end justify-between gap-3">
          {/* Timeline Steps */}
          <div className="space-y-3.5 relative flex-1">
            {TRACK_STEPS.map((item, idx) => {
              const completed = idx <= order.stepIndex;
              const isCurrent = idx === order.stepIndex;
              const isLast = idx === TRACK_STEPS.length - 1;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => onAdvanceStep(idx)}
                  className="flex items-center gap-3 relative w-full text-left group"
                >
                  {!isLast && (
                    <span
                      className={`absolute left-[11px] top-6 w-[2px] h-5 transition-colors ${
                        idx < order.stepIndex ? 'bg-[#8B27C9]' : 'bg-[#EAD8F6]'
                      }`}
                    />
                  )}
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-all ${
                      completed
                        ? isCurrent
                          ? 'bg-[#8B27C9] text-white ring-4 ring-[#EAD8F6]'
                          : 'bg-[#8B27C9] text-white'
                        : 'bg-[#EAD8F6] text-transparent'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" strokeWidth={3} />
                  </span>
                    <div className="min-w-0">
                      <div
                        className={`text-[13.5px] leading-tight ${
                          isCurrent
                            ? 'font-bold text-[#111111]'
                            : completed
                              ? 'font-medium text-gray-700'
                              : 'font-normal text-gray-400'
                        }`}
                      >
                        {item.label}
                      </div>
                      {isCurrent && (
                        <div className="text-[11px] text-[#8B27C9] font-medium mt-0.5 truncate">
                          {item.sub}
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
          </div>

          {/* Call, Chat & Post-Delivery Rate Buttons */}
          <div className="flex flex-col gap-2.5 shrink-0 pb-0.5">
            {step >= 4 && onOpenRatings ? (
              <button
                type="button"
                onClick={onOpenRatings}
                className="w-28 h-10 rounded-xl bg-[#16C458] text-white font-semibold text-[13px] flex items-center justify-center gap-1.5 shadow-md shadow-[#16C458]/20 hover:bg-[#12AA4B] active:scale-95 transition-all"
              >
                <Star className="w-4 h-4 fill-white" />
                <span>Rate</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onOpenCall}
                className="w-28 h-10 rounded-xl bg-[#8B27C9] text-white font-semibold text-[14px] flex items-center justify-center gap-2 shadow-md shadow-[#8B27C9]/20 hover:bg-[#741DAD] active:scale-95 transition-all"
              >
                <Phone className="w-4 h-4" />
                <span>Call</span>
              </button>
            )}
            <button
              type="button"
              onClick={onOpenChat}
              className="w-28 h-10 rounded-xl bg-[#8B27C9] text-white font-semibold text-[14px] flex items-center justify-center gap-2 shadow-md shadow-[#8B27C9]/20 hover:bg-[#741DAD] active:scale-95 transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
