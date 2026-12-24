import React, {useState} from 'react';
import {
  ChevronRight,
  Clock,
  Heart,
  Menu,
  Minus,
  Plus,
  Search,
  ShoppingCart,
  Star,
  Truck,
} from 'lucide-react';
import {CATEGORIES, PRODUCTS, PROMO_CARDS, formatSom} from '../data/catalog';
import {CategoryId, Order, OrderMode, Product} from '../types';
import {BackCircleButton, FetchyLogo, ProductSvgIllustration, ProductVisual} from './Illustrations';

export function HomeScreen({
  orderMode,
  cartCount,
  favoriteIds,
  activeOrder,
  onOpenActiveOrder,
  onOpenDrawer,
  onOpenCart,
  onSelectDeliveryMode,
  onSelectCarryoutMode,
  onOpenTracker,
  onSelectPromo,
  onOpenSearch,
  onOpenCategory,
  onOpenProduct,
  onToggleFavorite,
}: {
  orderMode: OrderMode;
  cartCount: number;
  favoriteIds: string[];
  activeOrder?: Order;
  onOpenActiveOrder?: (orderId: string) => void;
  onOpenDrawer: () => void;
  onOpenCart: () => void;
  onSelectDeliveryMode: () => void;
  onSelectCarryoutMode: () => void;
  onOpenTracker: () => void;
  onSelectPromo?: (promoId: string) => void;
  onOpenSearch: () => void;
  onOpenCategory: (categoryId: CategoryId) => void;
  onOpenProduct: (productId: string) => void;
  onToggleFavorite: (productId: string) => void;
}) {
  const popularProducts = PRODUCTS.filter((p) => p.popular);

  return (
    <div className="h-full w-full bg-[#F8F7FA] flex flex-col overflow-hidden">
      {/* Purple Top Bar */}
      <header className="bg-[#8B27C9] px-4 pt-3 pb-3.5 flex items-center justify-between shrink-0 shadow-sm">
        <button
          type="button"
          onClick={onOpenDrawer}
          aria-label="Open menu"
          className="w-10 h-10 -ml-1 flex items-center justify-center text-white rounded-full hover:bg-white/15 transition-colors"
        >
          <Menu className="w-6 h-6" strokeWidth={2.2} />
        </button>

        <FetchyLogo variant="purple-bg" size="sm" />

        <button
          type="button"
          onClick={onOpenCart}
          aria-label="Open cart"
          className="w-10 h-10 -mr-1 flex items-center justify-center text-white rounded-full hover:bg-white/15 transition-colors relative"
        >
          <ShoppingCart className="w-6 h-6" strokeWidth={2} />
          {cartCount > 0 && (
            <span className="absolute top-1 right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#EF4444] text-white text-[10px] font-bold flex items-center justify-center tabular-nums shadow">
              {cartCount}
            </span>
          )}
        </button>
      </header>

      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24">
        {/* Active Live Order Banner */}
        {activeOrder && activeOrder.stepIndex < 4 && onOpenActiveOrder && (
          <div className="px-4 pt-3.5">
            <button
              type="button"
              onClick={() => onOpenActiveOrder(activeOrder.id)}
              className="w-full bg-white rounded-2xl px-3.5 py-2.5 border border-[#8B27C9]/25 shadow-sm flex items-center justify-between gap-3 text-left hover:bg-[#FAF5FF] transition-colors"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-[#F3E8FA] text-[#8B27C9] flex items-center justify-center shrink-0">
                  <Truck className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-[12.5px] font-extrabold text-[#111111] tabular-nums truncate">
                    Order #{activeOrder.trackingCode} · {activeOrder.status}
                  </div>
                  <div className="text-[11px] text-gray-500 truncate">
                    Tap to follow courier live on map
                  </div>
                </div>
              </div>
              <span className="text-[12px] font-bold text-[#8B27C9] shrink-0">Track →</span>
            </button>
          </div>
        )}

        {/* START YOUR ORDER Card */}
        <div className="px-4 pt-3.5">
          <div className="bg-[#8B27C9] rounded-2xl p-4 shadow-md shadow-[#8B27C9]/20">
            <h2 className="text-center text-white font-extrabold text-[17px] tracking-wide mb-3">
              START YOUR ORDER
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={onSelectDeliveryMode}
                className={`h-10 rounded-xl font-bold text-[13px] tracking-wide transition-all active:scale-[0.98] ${
                  orderMode === 'delivery'
                    ? 'bg-white text-[#8B27C9] shadow-sm'
                    : 'bg-white/25 text-white hover:bg-white/35'
                }`}
              >
                DELIVERY
              </button>
              <button
                type="button"
                onClick={onSelectCarryoutMode}
                className={`h-10 rounded-xl font-bold text-[13px] tracking-wide transition-all active:scale-[0.98] ${
                  orderMode === 'carryout'
                    ? 'bg-white text-[#8B27C9] shadow-sm'
                    : 'bg-white/25 text-white hover:bg-white/35'
                }`}
              >
                CARRY OUT
              </button>
            </div>
          </div>
        </div>

        {/* TRACKER & Promo Cards */}
        <div className="pt-3.5">
          <div className="px-4 flex items-center justify-between mb-2">
            <button
              type="button"
              onClick={onOpenTracker}
              className="text-[12px] font-bold tracking-wider text-gray-500 uppercase hover:text-[#8B27C9]"
            >
              TRACKER
            </button>
          </div>
          <div className="flex gap-3 overflow-x-auto no-scrollbar px-4">
            {PROMO_CARDS.map((card) => (
              <button
                key={card.id}
                type="button"
                onClick={() => (onSelectPromo ? onSelectPromo(card.id) : onOpenTracker())}
                className={`shrink-0 w-[210px] rounded-2xl bg-gradient-to-br ${card.gradient} p-3.5 text-left text-white shadow-sm hover:opacity-95 transition-opacity active:scale-[0.98]`}
              >
                <div className="text-[15px] font-bold">{card.title}</div>
                <div className="text-[11px] text-white/85 mt-0.5">{card.subtitle}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Search Trigger Bar */}
        <div className="px-4 pt-3.5">
          <button
            type="button"
            onClick={onOpenSearch}
            className="w-full h-11 px-4 rounded-xl bg-[#F0EBF5] flex items-center gap-3 text-gray-500 text-[14px] hover:bg-[#E8E0F0] transition-colors"
          >
            <Search className="w-4 h-4 text-gray-400 shrink-0" />
            <span>What do you need?</span>
          </button>
        </div>

        {/* POPULAR NOW */}
        <div className="px-4 pt-4">
          <div className="flex items-center justify-between mb-2.5">
            <h3 className="text-[12px] font-bold tracking-wider text-gray-500 uppercase">POPULAR NOW</h3>
            <button
              type="button"
              onClick={() => onOpenCategory('food')}
              className="text-[13px] font-semibold text-[#8B27C9] hover:underline"
            >
              See all
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {popularProducts.map((product) => {
              const isFav = favoriteIds.includes(product.id);
              return (
                <div
                  key={product.id}
                  onClick={() => onOpenProduct(product.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && onOpenProduct(product.id)}
                  className="bg-white rounded-2xl p-2 shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition-shadow"
                >
                  <div className="relative h-28 rounded-xl overflow-hidden bg-gray-100">
                    <ProductVisual product={product} />
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite(product.id);
                      }}
                      aria-label={isFav ? 'Remove from favorites' : 'Add to favorites'}
                      className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white/95 shadow flex items-center justify-center transition-transform active:scale-90"
                    >
                      <Heart
                        className={`w-4 h-4 ${isFav ? 'fill-[#8B27C9] text-[#8B27C9]' : 'text-[#8B27C9]'}`}
                      />
                    </button>
                  </div>
                  <div className="pt-2 px-0.5">
                    <div className="text-[13px] font-bold text-[#111111] truncate">{product.name}</div>
                    <div className="text-[13px] font-bold text-[#8B27C9] mt-0.5 tabular-nums">
                      {formatSom(product.price)}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* CATEGORIES */}
        <div className="px-4 pt-5 pb-4">
          <h3 className="text-[12px] font-bold tracking-wider text-gray-500 uppercase mb-2.5">
            CATEGORIES
          </h3>
          <div className="space-y-3">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => onOpenCategory(cat.id)}
                className="w-full h-36 rounded-2xl overflow-hidden relative block shadow-sm group text-left active:scale-[0.99] transition-transform"
              >
                {cat.image ? (
                  <img
                    src={cat.image}
                    alt={cat.title}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 ${
                      cat.id === 'groceries' ? 'object-[center_78%]' : 'object-center'
                    }`}
                  />
                ) : (
                  <ProductSvgIllustration
                    type={cat.illustrationKey || 'pharmacy_banner'}
                    label={cat.title}
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <span className="absolute left-4 bottom-3 text-[18px] font-bold text-white tracking-tight">
                  {cat.title}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function CategoryProductsScreen({
  categoryId,
  onBack,
  onOpenProduct,
  onQuickAdd,
}: {
  categoryId: CategoryId;
  onBack: () => void;
  onOpenProduct: (productId: string) => void;
  onQuickAdd: (productId: string) => void;
}) {
  const category = CATEGORIES.find((c) => c.id === categoryId);
  const items = PRODUCTS.filter((p) => p.categoryId === categoryId);

  return (
    <div className="h-full w-full bg-[#F8F7FA] flex flex-col overflow-hidden">
      <header className="px-4 pt-3 pb-3 flex items-center justify-between bg-[#F8F7FA] shrink-0">
        <BackCircleButton onClick={onBack} />
        <h1 className="text-[17px] font-bold text-[#111111]">{category?.title || 'Items'}</h1>
        <div className="w-9" />
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-1 pb-24">
        <div className="grid grid-cols-2 gap-3.5">
          {items.map((product) => (
            <div
              key={product.id}
              onClick={() => onOpenProduct(product.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && onOpenProduct(product.id)}
              className="bg-white rounded-2xl p-2.5 shadow-sm border border-gray-100 flex flex-col cursor-pointer hover:shadow-md transition-shadow"
            >
              <div className="relative h-32 rounded-xl overflow-hidden bg-gray-100">
                <ProductVisual product={product} />
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onQuickAdd(product.id);
                  }}
                  aria-label={`Add ${product.name} to cart`}
                  className="absolute top-2 right-2 w-8 h-8 rounded-full bg-[#8B27C9] text-white shadow-md flex items-center justify-center hover:bg-[#741DAD] active:scale-90 transition-transform"
                >
                  <ShoppingCart className="w-4 h-4" />
                </button>
              </div>
              <div className="pt-2.5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-[14px] font-bold text-[#111111] leading-snug">{product.name}</h3>
                  <p className="text-[12px] text-gray-500 mt-1 line-clamp-2 leading-snug">
                    {product.shortDesc}
                  </p>
                </div>
                <div className="text-[14px] font-bold text-[#8B27C9] mt-2 tabular-nums">
                  {formatSom(product.price)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ProductDetailsScreen({
  product,
  isFavorite,
  onBack,
  onToggleFavorite,
  onAddToCart,
}: {
  product: Product;
  isFavorite: boolean;
  onBack: () => void;
  onToggleFavorite: () => void;
  onAddToCart: (quantity: number) => void;
}) {
  const [qty, setQty] = useState(1);

  return (
    <div className="h-full w-full bg-white flex flex-col overflow-hidden">
      <header className="px-4 pt-3 pb-3 flex items-center justify-between bg-white shrink-0">
        <BackCircleButton onClick={onBack} />
        <h1 className="text-[17px] font-bold text-[#111111]">Details</h1>
        <div className="w-9" />
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-24">
        {/* Hero Photo */}
        <div className="relative h-60 w-full bg-gray-100">
          <ProductVisual product={product} />
          <button
            type="button"
            onClick={onToggleFavorite}
            aria-label={isFavorite ? 'Remove favorite' : 'Add favorite'}
            className="absolute top-3 right-3 w-10 h-10 rounded-full bg-black/35 backdrop-blur-sm flex items-center justify-center text-white active:scale-90 transition-transform"
          >
            <Heart className={`w-5 h-5 ${isFavorite ? 'fill-[#EC4899] text-[#EC4899]' : 'text-white'}`} />
          </button>
        </div>

        <div className="px-4 pt-4">
          <h2 className="text-[22px] font-extrabold text-[#111111]">{product.name}</h2>
          <p className="text-[14px] text-gray-500 mt-1 leading-relaxed">{product.shortDesc}</p>

          {/* Price + Quantity Stepper */}
          <div className="flex items-center justify-between mt-4">
            <span className="text-[21px] font-extrabold text-[#8B27C9] tabular-nums">
              {product.price} SOM
            </span>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="w-8 h-8 rounded-full bg-gray-100 text-[#111111] flex items-center justify-center hover:bg-gray-200 active:scale-90"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="text-[16px] font-bold w-5 text-center tabular-nums">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                aria-label="Increase quantity"
                className="w-8 h-8 rounded-full bg-[#8B27C9] text-white flex items-center justify-center hover:bg-[#741DAD] active:scale-90"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-2 mt-4">
            <div className="flex items-center gap-0.5 text-[#8B27C9]">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  className={`w-4 h-4 ${
                    s <= Math.round(product.rating) ? 'fill-[#8B27C9] text-[#8B27C9]' : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-[14px] font-bold text-[#111111] tabular-nums">{product.rating}</span>
            <span className="text-[13px] text-gray-400">({product.reviewCount} reviews)</span>
          </div>

          {/* Reviews */}
          <div className="mt-5">
            <h3 className="text-[15px] font-bold text-[#111111] mb-2.5">Reviews</h3>
            <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
              {(product.reviews.length > 0
                ? product.reviews
                : [
                    {id: 'def-1', author: 'Aigerim', rating: 5, comment: 'Very tasty, fast delivery!'},
                    {id: 'def-2', author: 'Bakyt', rating: 4.5, comment: 'Portions are big, recommend!'},
                  ]
              ).map((rev) => (
                <div
                  key={rev.id}
                  className="shrink-0 w-52 rounded-2xl bg-[#F6F5F8] p-3.5 border border-gray-100"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[14px] font-bold text-[#111111]">{rev.author}</span>
                    <div className="flex items-center gap-0.5 text-[#F59E0B]">
                      {[1, 2, 3, 4, 5].map((idx) => (
                        <Star
                          key={idx}
                          className={`w-3 h-3 ${
                            idx <= Math.round(rev.rating) ? 'fill-[#F59E0B]' : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-[12px] text-gray-500 mt-1.5 line-clamp-2">{rev.comment}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Total + Add to Cart */}
          <div className="mt-5 pt-3 border-t border-gray-100">
            <div className="flex items-center justify-between text-[14px] mb-3">
              <span className="text-gray-500">Total ({qty} items):</span>
              <span className="font-extrabold text-[#111111] tabular-nums">
                {formatSom(qty * product.price)}
              </span>
            </div>

            <button
              type="button"
              onClick={() => onAddToCart(qty)}
              className="w-full h-12 rounded-xl bg-[#8B27C9] text-white font-bold text-[15px] tracking-wide shadow-md shadow-[#8B27C9]/25 hover:bg-[#741DAD] active:scale-[0.99] transition-all tabular-nums"
            >
              ADD TO CART · {formatSom(qty * product.price)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SearchScreen({
  recentSearches,
  onBack,
  onSelectSearchTerm,
  onOpenProduct,
  onQuickAdd,
}: {
  recentSearches: string[];
  onBack: () => void;
  onSelectSearchTerm: (term: string) => void;
  onOpenProduct: (productId: string) => void;
  onQuickAdd: (productId: string) => void;
}) {
  const [query, setQuery] = useState('');

  const trimmed = query.trim().toLowerCase();
  const matches = trimmed
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmed) ||
          p.shortDesc.toLowerCase().includes(trimmed) ||
          p.categoryId.toLowerCase().includes(trimmed)
      )
    : [];

  return (
    <div className="h-full w-full bg-white flex flex-col overflow-hidden">
      <header className="px-4 pt-3 pb-2 flex items-center justify-between shrink-0">
        <BackCircleButton onClick={onBack} />
        <h1 className="text-[18px] font-bold text-[#111111]">Search</h1>
        <div className="w-9" />
      </header>

      <div className="px-4 pt-2 pb-3 shrink-0">
        <div className="relative">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && query.trim()) {
                onSelectSearchTerm(query.trim());
              }
            }}
            placeholder="Search for a vendor or product"
            className="w-full h-11 pl-10 pr-4 rounded-full border border-[#8B27C9] bg-[#FAF7FD] text-[14px] text-[#111111] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#8B27C9]/20"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-24">
        {!trimmed ? (
          <div className="pt-2 space-y-2.5">
            {recentSearches.length === 0 ? (
              <div className="flex items-center gap-3 text-gray-400 text-[14px] py-2">
                <Clock className="w-5 h-5" />
                <span>No recent search</span>
              </div>
            ) : (
              recentSearches.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setQuery(term)}
                  className="w-full flex items-center gap-3 py-2 text-left text-[14px] text-gray-700 hover:text-[#8B27C9]"
                >
                  <Clock className="w-4 h-4 text-gray-400" />
                  <span>{term}</span>
                </button>
              ))
            )}
          </div>
        ) : matches.length === 0 ? (
          <p className="text-center text-sm text-gray-400 pt-10">No products match &ldquo;{query}&rdquo;.</p>
        ) : (
          <div className="space-y-2.5 pt-1">
            {matches.map((item) => (
              <div
                key={item.id}
                onClick={() => {
                  onSelectSearchTerm(item.name);
                  onOpenProduct(item.id);
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && onOpenProduct(item.id)}
                className="flex items-center gap-3 p-2.5 rounded-2xl bg-[#F8F7FA] border border-gray-100 cursor-pointer hover:bg-[#F2EDF8]"
              >
                <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0 bg-white">
                  <ProductVisual product={item} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[14px] font-bold text-[#111111] truncate">{item.name}</div>
                  <div className="text-[12px] text-gray-500 truncate">{item.shortDesc}</div>
                  <div className="text-[13px] font-bold text-[#8B27C9] mt-0.5 tabular-nums">
                    {formatSom(item.price)}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onQuickAdd(item.id);
                  }}
                  aria-label={`Add ${item.name}`}
                  className="w-9 h-9 rounded-full bg-[#8B27C9] text-white flex items-center justify-center shrink-0"
                >
                  <ShoppingCart className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function FavoritesScreen({
  favoriteIds,
  onBack,
  onOpenProduct,
}: {
  favoriteIds: string[];
  onBack: () => void;
  onOpenProduct: (productId: string) => void;
}) {
  const favProducts = PRODUCTS.filter((p) => favoriteIds.includes(p.id));

  return (
    <div className="h-full w-full bg-[#F8F7FA] flex flex-col overflow-hidden">
      <header className="px-4 pt-3 pb-3 flex items-center justify-between bg-[#F8F7FA] shrink-0">
        <BackCircleButton onClick={onBack} />
        <h1 className="text-[18px] font-bold text-[#111111]">Favorites</h1>
        <div className="w-9" />
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-2 pb-24 space-y-2.5">
        {favProducts.length === 0 ? (
          <div className="text-center py-16">
            <Heart className="w-10 h-10 text-gray-300 mx-auto mb-2" />
            <p className="text-[15px] font-semibold text-gray-600">No favorite items yet</p>
            <p className="text-[13px] text-gray-400 mt-1">Tap the heart icon on any item to save it here.</p>
          </div>
        ) : (
          favProducts.map((product) => (
            <button
              key={product.id}
              type="button"
              onClick={() => onOpenProduct(product.id)}
              className="w-full bg-white rounded-2xl p-3 shadow-sm border border-gray-100 flex items-center gap-3 text-left hover:bg-gray-50 transition-colors"
            >
              <div className="w-14 h-14 rounded-xl overflow-hidden bg-gray-100 shrink-0">
                <ProductVisual product={product} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[15px] font-bold text-[#111111] truncate">{product.name}</div>
                <div className="text-[13px] font-bold text-[#8B27C9] mt-0.5 tabular-nums">
                  {formatSom(product.price)}
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400 shrink-0" />
            </button>
          ))
        )}
      </div>
    </div>
  );
}
