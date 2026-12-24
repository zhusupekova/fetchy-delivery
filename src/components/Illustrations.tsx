import React, {useState} from 'react';
import {ChevronLeft} from 'lucide-react';
import {Product} from '../types';

export function FetchyLogo({
  variant = 'light-bg',
  size = 'md',
}: {
  variant?: 'light-bg' | 'purple-bg';
  size?: 'sm' | 'md' | 'lg';
}) {
  const titleSize =
    size === 'lg' ? 'text-[26px] leading-tight' : size === 'sm' ? 'text-[19px] leading-tight' : 'text-[22px] leading-tight';

  if (variant === 'purple-bg') {
    return (
      <div className="flex flex-col items-center select-none">
        <span className={`${titleSize} font-extrabold tracking-tight text-white`}>Fetchy</span>
        <span className={`${titleSize} font-extrabold tracking-tight text-white -mt-1`}>Delivery</span>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center select-none">
      <span className={`${titleSize} font-extrabold tracking-tight text-[#111111]`}>Fetchy</span>
      <span className={`${titleSize} font-extrabold tracking-tight text-[#8B27C9] -mt-1`}>Delivery</span>
    </div>
  );
}

export function BackCircleButton({
  onClick,
  light = false,
}: {
  onClick: () => void;
  light?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Go back"
      className={`w-9 h-9 rounded-full flex items-center justify-center transition-transform active:scale-95 ${
        light
          ? 'bg-white/20 text-white hover:bg-white/30'
          : 'bg-white/90 border border-black/15 text-[#111111] shadow-sm hover:bg-white'
      }`}
    >
      <ChevronLeft className="w-5 h-5" strokeWidth={2.3} />
    </button>
  );
}

export function CurvedLavenderHeader({
  title,
  onBack,
  heightClass = 'pt-11 pb-10',
}: {
  title?: string;
  onBack?: () => void;
  heightClass?: string;
}) {
  return (
    <div className="relative overflow-hidden shrink-0">
      <div className={`bg-[#EAD8F6] ${heightClass} px-5 flex flex-col items-center justify-center relative`}>
        {onBack && (
          <div className="absolute left-4 top-4">
            <BackCircleButton onClick={onBack} />
          </div>
        )}
        <FetchyLogo variant="light-bg" size="md" />
        {title && (
          <h1 className="mt-4 text-[24px] font-bold tracking-tight text-[#111111]">{title}</h1>
        )}
      </div>
      <svg
        viewBox="0 0 390 28"
        preserveAspectRatio="none"
        className="w-full h-7 block -mt-px text-[#EAD8F6] fill-current bg-white"
      >
        <path d="M0,0 L390,0 L390,2 C275,28 115,28 0,2 Z" />
      </svg>
    </div>
  );
}

/**
 * Matches Screenshot 4 left: flying purple bird + broken egg inside magnifying glass
 */
export function NoOrderBirdIllustration() {
  return (
    <svg viewBox="0 0 220 180" className="w-44 h-36 mx-auto" fill="none">
      {/* Flying purple bird */}
      <g transform="translate(28, 30)">
        <line x1="-10" y1="22" x2="-2" y2="26" stroke="#D1D5DB" strokeWidth="2" strokeLinecap="round" />
        <line x1="-12" y1="29" x2="-4" y2="33" stroke="#D1D5DB" strokeWidth="2" strokeLinecap="round" />
        <path d="M8 14 C16 6, 30 8, 34 18 C34 26, 20 30, 10 24 Z" fill="#8B27C9" />
        <circle cx="24" cy="14" r="2" fill="#FFFFFF" />
        <path d="M33 15 L40 17 L33 20 Z" fill="#C084FC" />
        <path d="M12 15 C6 8, 14 2, 20 12 Z" fill="#A855F7" />
      </g>
      {/* Magnifying glass ring */}
      <circle cx="122" cy="96" r="46" stroke="#EFEFF2" strokeWidth="14" />
      {/* Handle */}
      <rect
        x="155"
        y="128"
        width="16"
        height="34"
        rx="8"
        transform="rotate(-40 155 128)"
        fill="#8B27C9"
      />
      {/* Broken egg shells */}
      <path
        d="M66 105 C66 124, 86 135, 102 126 L96 113 L106 107 L92 100 L97 91 C82 91, 66 95, 66 105 Z"
        fill="#F3F4F6"
      />
      <path
        d="M116 74 C135 66, 152 84, 144 108 C139 121, 121 128, 108 119 L116 106 L105 97 L119 88 Z"
        fill="#F9FAFB"
        stroke="#E5E7EB"
        strokeWidth="1.5"
      />
      {/* Dizzy eyes & beak inside broken egg */}
      <ellipse cx="125" cy="94" rx="4" ry="6" transform="rotate(20 125 94)" fill="#8B27C9" />
      <path d="M135 89 L142 96 M142 89 L135 96" stroke="#8B27C9" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M124 106 L131 113 M131 106 L124 113" stroke="#8B27C9" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Matches Screenshot 8 left: courier riding purple scooter with location pin
 */
export function ScooterDeliveryIllustration() {
  return (
    <svg viewBox="0 0 260 155" className="w-60 h-36 mx-auto" fill="none">
      {/* Ground line */}
      <line x1="16" y1="142" x2="244" y2="142" stroke="#9E8BB0" strokeWidth="1.4" strokeLinecap="round" />
      {/* Background leaves */}
      <path d="M46 142 C24 136, 18 110, 32 95 C44 82, 62 110, 58 142 Z" fill="#F3EDF7" />
      <path d="M58 142 C54 122, 66 106, 76 112 C84 118, 76 136, 66 142 Z" fill="#FAF7FC" />
      <path d="M214 142 C210 130, 220 120, 227 126 C233 132, 224 140, 218 142 Z" fill="#F3EDF7" />
      {/* Location Pin */}
      <path
        d="M168 18 C156 18, 147 27, 147 39 C147 54, 168 74, 168 74 C168 74, 189 54, 189 39 C189 27, 180 18, 168 18 Z"
        fill="#8B27C9"
      />
      <circle cx="168" cy="39" r="7" fill="#FFFFFF" />
      {/* Delivery box */}
      <rect x="86" y="79" width="24" height="22" rx="4" fill="#D1D5DB" />
      <rect x="92" y="85" width="12" height="3" rx="1.5" fill="#4B5563" />
      <rect x="92" y="91" width="8" height="3" rx="1.5" fill="#6B7280" />
      {/* Scooter body & wheels */}
      <circle cx="104" cy="126" r="16" fill="#2D2638" />
      <circle cx="104" cy="126" r="6" fill="#E5E7EB" />
      <circle cx="182" cy="126" r="16" fill="#2D2638" />
      <circle cx="182" cy="126" r="6" fill="#E5E7EB" />
      <path
        d="M88 118 C92 104, 126 104, 138 116 L160 116 L166 78 L174 78 L178 118 C186 118, 194 122, 196 128 L164 128 L126 128 L88 128 Z"
        fill="#3F3452"
      />
      {/* Rider */}
      <path d="M114 48 C104 42, 92 50, 82 48 C90 56, 102 58, 114 54 Z" fill="#2D2638" />
      <circle cx="122" cy="48" r="9" fill="#FDBA74" />
      <path d="M114 44 C117 37, 130 37, 131 46 C125 43, 118 45, 114 44 Z" fill="#2D2638" />
      <path d="M114 58 L130 58 L135 84 L118 86 Z" fill="#9333EA" />
      <path d="M126 64 L162 76" stroke="#FDBA74" strokeWidth="5.5" strokeLinecap="round" />
      <path d="M126 84 L148 94 L144 116" stroke="#1F1A29" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Renders product photos or tailored inline SVG illustrations for items beyond the 6-image budget
 */
export function ProductVisual({
  product,
  className = 'w-full h-full object-cover',
}: {
  product: Pick<Product, 'name' | 'image' | 'illustrationKey'>;
  className?: string;
}) {
  const [imgError, setImgError] = useState(false);

  if (product.image && !imgError) {
    return (
      <img
        src={product.image}
        alt={product.name}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={className}
      />
    );
  }

  return <ProductSvgIllustration type={product.illustrationKey || 'pasta'} label={product.name} />;
}

export function ProductSvgIllustration({
  type,
  label,
}: {
  type: NonNullable<Product['illustrationKey']> | 'pharmacy_banner' | 'flowers_banner';
  label: string;
}) {
  switch (type) {
    case 'pharmacy_banner':
      return (
        <div
          aria-label={label}
          className="w-full h-full bg-gradient-to-br from-[#BAE6FD] via-[#E0F2FE] to-[#7DD3FC] flex items-center justify-center relative overflow-hidden"
        >
          <svg viewBox="0 0 220 120" className="w-44 h-28 drop-shadow-md">
            <rect x="42" y="34" width="136" height="68" rx="12" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3" />
            <rect x="86" y="20" width="48" height="16" rx="6" fill="#0284C7" />
            <rect x="103" y="48" width="14" height="40" rx="4" fill="#EF4444" />
            <rect x="90" y="61" width="40" height="14" rx="4" fill="#EF4444" />
            <circle cx="58" cy="48" r="7" fill="#38BDF8" opacity="0.5" />
            <rect x="148" y="46" width="18" height="28" rx="4" fill="#E0F2FE" />
          </svg>
        </div>
      );
    case 'flowers_banner':
      return (
        <div
          aria-label={label}
          className="w-full h-full bg-gradient-to-br from-[#FBCFE8] via-[#FCE7F3] to-[#F472B6] flex items-center justify-center relative overflow-hidden"
        >
          <svg viewBox="0 0 220 120" className="w-48 h-28 drop-shadow-md">
            <circle cx="80" cy="52" r="24" fill="#F43F5E" />
            <circle cx="80" cy="52" r="14" fill="#FB7185" />
            <circle cx="114" cy="42" r="26" fill="#EC4899" />
            <circle cx="114" cy="42" r="15" fill="#F9A8D4" />
            <circle cx="144" cy="58" r="22" fill="#E11D48" />
            <circle cx="144" cy="58" r="12" fill="#FDA4AF" />
            <path d="M72 78 L112 114 L152 78 Z" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />
            <path d="M96 84 C105 90, 120 90, 128 84" stroke="#BE185D" strokeWidth="4" strokeLinecap="round" fill="none" />
          </svg>
        </div>
      );
    case 'pasta':
      return (
        <div className="w-full h-full bg-[#FFF7ED] flex items-center justify-center">
          <svg viewBox="0 0 120 100" className="w-24 h-20">
            <ellipse cx="60" cy="64" rx="44" ry="20" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="2" />
            <path d="M28 56 C38 36, 82 36, 92 56 C82 68, 38 68, 28 56 Z" fill="#FBBF24" />
            <path d="M36 52 C48 44, 72 44, 84 52" stroke="#D97706" strokeWidth="3" strokeLinecap="round" fill="none" />
            <circle cx="52" cy="49" r="4" fill="#991B1B" />
            <circle cx="70" cy="52" r="4" fill="#991B1B" />
            <ellipse cx="61" cy="43" rx="6" ry="3" fill="#16A34A" />
          </svg>
        </div>
      );
    case 'nuggets':
      return (
        <div className="w-full h-full bg-[#FEF3C7] flex items-center justify-center">
          <svg viewBox="0 0 120 100" className="w-24 h-20">
            <ellipse cx="45" cy="56" rx="16" ry="11" transform="rotate(-15 45 56)" fill="#D97706" />
            <ellipse cx="72" cy="50" rx="16" ry="11" transform="rotate(12 72 50)" fill="#F59E0B" />
            <ellipse cx="58" cy="68" rx="17" ry="11" fill="#B45309" />
            <circle cx="88" cy="70" r="10" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="2" />
            <circle cx="88" cy="70" r="6" fill="#EF4444" />
          </svg>
        </div>
      );
    case 'breakfast':
      return (
        <div className="w-full h-full bg-[#FDF2F8] flex items-center justify-center">
          <svg viewBox="0 0 120 100" className="w-24 h-20">
            <circle cx="60" cy="54" r="36" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="2" />
            <rect x="38" y="34" width="44" height="40" rx="6" fill="#F59E0B" opacity="0.9" />
            <line x1="38" y1="47" x2="82" y2="47" stroke="#FEF3C7" strokeWidth="2" />
            <line x1="38" y1="60" x2="82" y2="60" stroke="#FEF3C7" strokeWidth="2" />
            <line x1="53" y1="34" x2="53" y2="74" stroke="#FEF3C7" strokeWidth="2" />
            <line x1="67" y1="34" x2="67" y2="74" stroke="#FEF3C7" strokeWidth="2" />
            <circle cx="60" cy="53" r="10" fill="#FFFBEB" />
            <circle cx="57" cy="52" r="4" fill="#312E81" />
            <circle cx="64" cy="55" r="3.5" fill="#4338CA" />
          </svg>
        </div>
      );
    case 'fruit':
      return (
        <div className="w-full h-full bg-[#ECFDF5] flex items-center justify-center">
          <svg viewBox="0 0 120 100" className="w-24 h-20">
            <circle cx="44" cy="56" r="16" fill="#EF4444" />
            <circle cx="72" cy="58" r="15" fill="#F97316" />
            <path d="M40 36 C56 26, 76 30, 86 44" stroke="#FACC15" strokeWidth="9" strokeLinecap="round" fill="none" />
            <circle cx="58" cy="68" r="8" fill="#7C3AED" />
            <circle cx="68" cy="70" r="7" fill="#6D28D9" />
          </svg>
        </div>
      );
    case 'snack':
      return (
        <div className="w-full h-full bg-[#FEF9C3] flex items-center justify-center">
          <svg viewBox="0 0 120 100" className="w-24 h-20">
            <rect x="34" y="24" width="52" height="56" rx="10" fill="#F59E0B" />
            <circle cx="60" cy="52" r="14" fill="#FEF3C7" />
            <circle cx="48" cy="72" r="6" fill="#92400E" />
            <circle cx="72" cy="72" r="6" fill="#B45309" />
          </svg>
        </div>
      );
    case 'bag':
      return (
        <div className="w-full h-full bg-[#F5F3FF] flex items-center justify-center">
          <svg viewBox="0 0 120 100" className="w-24 h-20">
            <path d="M44 40 C44 24, 76 24, 76 40" stroke="#4B5563" strokeWidth="5" fill="none" />
            <rect x="32" y="40" width="56" height="42" rx="10" fill="#6D28D9" />
            <rect x="52" y="54" width="16" height="6" rx="3" fill="#DDD6FE" />
          </svg>
        </div>
      );
    case 'hoodie':
      return (
        <div className="w-full h-full bg-[#F3F4F6] flex items-center justify-center">
          <svg viewBox="0 0 120 100" className="w-24 h-20">
            <path d="M42 26 L60 20 L78 26 L94 42 L84 52 L78 46 L78 82 L42 82 L42 46 L36 52 L26 42 Z" fill="#4B5563" />
            <rect x="49" y="58" width="22" height="14" rx="4" fill="#374151" />
          </svg>
        </div>
      );
    case 'firstaid':
      return (
        <div className="w-full h-full bg-[#EFF6FF] flex items-center justify-center">
          <svg viewBox="0 0 120 100" className="w-24 h-20">
            <rect x="26" y="30" width="68" height="48" rx="10" fill="#FFFFFF" stroke="#DC2626" strokeWidth="3" />
            <rect x="55" y="41" width="10" height="26" rx="2" fill="#DC2626" />
            <rect x="47" y="49" width="26" height="10" rx="2" fill="#DC2626" />
          </svg>
        </div>
      );
    case 'vitamins':
      return (
        <div className="w-full h-full bg-[#FFF7ED] flex items-center justify-center">
          <svg viewBox="0 0 120 100" className="w-24 h-20">
            <rect x="44" y="26" width="32" height="54" rx="8" fill="#F97316" />
            <rect x="46" y="18" width="28" height="10" rx="3" fill="#FFFFFF" stroke="#EA580C" strokeWidth="2" />
            <circle cx="60" cy="54" r="9" fill="#FFFFFF" />
            <text x="60" y="58" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#EA580C">
              C
            </text>
          </svg>
        </div>
      );
    case 'sanitizer':
      return (
        <div className="w-full h-full bg-[#ECFEFF] flex items-center justify-center">
          <svg viewBox="0 0 120 100" className="w-24 h-20">
            <rect x="42" y="34" width="36" height="48" rx="10" fill="#06B6D4" />
            <rect x="55" y="20" width="10" height="14" fill="#0891B2" />
            <path d="M50 20 L74 20" stroke="#0E7490" strokeWidth="4" strokeLinecap="round" />
            <rect x="48" y="48" width="24" height="20" rx="4" fill="#FFFFFF" opacity="0.85" />
          </svg>
        </div>
      );
    case 'roses':
      return (
        <div className="w-full h-full bg-[#FDF2F8] flex items-center justify-center">
          <svg viewBox="0 0 120 100" className="w-24 h-20">
            <circle cx="48" cy="40" r="14" fill="#EC4899" />
            <circle cx="72" cy="40" r="14" fill="#F43F5E" />
            <circle cx="60" cy="30" r="14" fill="#FB7185" />
            <path d="M40 52 L60 84 L80 52 Z" fill="#FDE68A" />
          </svg>
        </div>
      );
    case 'chocolate':
      return (
        <div className="w-full h-full bg-[#FEF2F2] flex items-center justify-center">
          <svg viewBox="0 0 120 100" className="w-24 h-20">
            <rect x="30" y="28" width="60" height="46" rx="8" fill="#78350F" />
            <line x1="60" y1="28" x2="60" y2="74" stroke="#F43F5E" strokeWidth="5" />
            <line x1="30" y1="51" x2="90" y2="51" stroke="#F43F5E" strokeWidth="5" />
            <circle cx="60" cy="51" r="7" fill="#FB7185" />
          </svg>
        </div>
      );
    default:
      return (
        <div className="w-full h-full bg-[#F5F3FF] flex items-center justify-center">
          <span className="text-xs font-semibold text-[#8B27C9] px-2 text-center">{label}</span>
        </div>
      );
  }
}
