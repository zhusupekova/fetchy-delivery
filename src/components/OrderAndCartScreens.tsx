import React, {useEffect, useState} from 'react';
import {
  CheckCheck,
  MessageSquare,
  Mic,
  MicOff,
  Minus,
  Phone,
  PhoneOff,
  Plus,
  RotateCcw,
  Send,
  Truck,
  Volume2,
  X,
} from 'lucide-react';
import {PRODUCTS, formatSom} from '../data/catalog';
import {CartItem, ChatMessage, Order, OrderMode, SavedAddress} from '../types';
import {
  BackCircleButton,
  NoOrderBirdIllustration,
  ProductVisual,
  ScooterDeliveryIllustration,
} from './Illustrations';

export function CartScreen({
  cart,
  orderMode = 'delivery',
  addressLabel = 'Bishkek, Kyrgyzstan',
  paymentLabel = 'Visa •••• 1234',
  initialPromo = null,
  onBack,
  onUpdateQty,
  onPlaceOrder,
  onBrowseItems,
  onTrackPlacedOrder,
}: {
  cart: CartItem[];
  orderMode?: OrderMode;
  addressLabel?: string;
  paymentLabel?: string;
  initialPromo?: string | null;
  onBack: () => void;
  onUpdateQty: (productId: string, delta: number) => void;
  onPlaceOrder: (discountSom?: number, deliveryFee?: number) => void;
  onBrowseItems: () => void;
  onTrackPlacedOrder?: () => void;
}) {
  const [placedModal, setPlacedModal] = useState(false);
  const [promoInput, setPromoInput] = useState(initialPromo || '');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(initialPromo);
  const [promoError, setPromoError] = useState('');
  const [payChoice, setPayChoice] = useState<'card' | 'cash'>('card');

  const enriched = cart
    .map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      return product ? {...item, product} : null;
    })
    .filter(Boolean) as Array<{productId: string; quantity: number; product: (typeof PRODUCTS)[number]}>;

  const subtotal = enriched.reduce((sum, entry) => sum + entry.product.price * entry.quantity, 0);
  const deliveryFee = orderMode === 'carryout' || subtotal >= 1500 ? 0 : 150;
  const discountRate =
    appliedPromo === 'SUSHI20' ? 0.2 : appliedPromo === 'FETCHY10' ? 0.1 : 0;
  const discountSom = Math.round(subtotal * discountRate);
  const total = Math.max(0, subtotal + deliveryFee - discountSom);

  const applyCode = (rawCode: string) => {
    const code = rawCode.trim().toUpperCase();
    if (code === 'SUSHI20' || code === 'FETCHY10') {
      setAppliedPromo(code);
      setPromoInput(code);
      setPromoError('');
    } else {
      setPromoError('Invalid code. Try SUSHI20 or FETCHY10');
    }
  };

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    applyCode(promoInput);
  };

  return (
    <div className="h-full w-full bg-[#F8F7FA] flex flex-col overflow-hidden relative">
      {/* Purple Top Bar matching IMG_3226 00:13 */}
      <header className="bg-[#8B27C9] px-4 pt-3 pb-3.5 flex items-center justify-between shrink-0">
        <BackCircleButton onClick={onBack} light />
        <h1 className="text-[18px] font-bold text-white">Cart</h1>
        <div className="w-9" />
      </header>

      {enriched.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center px-6 text-center pb-16">
          <div className="opacity-70">
            <NoOrderBirdIllustration />
          </div>
          <h2 className="text-[20px] font-bold text-[#111111] mt-2">Your cart is empty</h2>
          <p className="text-[14px] text-gray-500 mt-1">Add something to place an order</p>
          <button
            type="button"
            onClick={onBrowseItems}
            className="w-full max-w-[280px] h-12 mt-8 rounded-xl bg-[#8B27C9] text-white font-bold text-[15px] shadow-md shadow-[#8B27C9]/25 hover:bg-[#741DAD]"
          >
            Browse items
          </button>
        </div>
      ) : (
        <>
          <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-4 pb-8 space-y-3">
            {enriched.map(({product, quantity}) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl p-3 shadow-sm border border-gray-100 flex items-center gap-3"
              >
                <div className="w-16 h-16 rounded-xl overflow-hidden bg-gray-100 shrink-0">
                  <ProductVisual product={product} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-[15px] font-bold text-[#111111] truncate">{product.name}</h3>
                  <p className="text-[12px] text-gray-500 truncate mt-0.5">{product.shortDesc}</p>
                  <p className="text-[12px] font-semibold text-[#8B27C9] mt-1 tabular-nums">
                    {formatSom(product.price)} × {quantity} = {formatSom(product.price * quantity)}
                  </p>
                </div>

                <div className="flex flex-col items-end gap-2 shrink-0">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(product.id, -1)}
                      aria-label="Decrease"
                      className="w-7 h-7 rounded-full bg-gray-100 text-[#111111] flex items-center justify-center hover:bg-gray-200"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-[14px] font-bold w-4 text-center tabular-nums">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(product.id, 1)}
                      aria-label="Increase"
                      className="w-7 h-7 rounded-full bg-[#8B27C9] text-white flex items-center justify-center hover:bg-[#741DAD]"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <span className="text-[14px] font-extrabold text-[#111111] tabular-nums">
                    {formatSom(product.price * quantity)}
                  </span>
                </div>
              </div>
            ))}

            {/* Checkout Details & Promo Code */}
            <div className="bg-white rounded-2xl p-3.5 shadow-sm border border-gray-100 space-y-3">
              <div className="flex items-center justify-between text-[13px]">
                <span className="text-gray-500">
                  {orderMode === 'carryout' ? 'Pickup' : 'Address'}
                </span>
                <span className="font-semibold text-[#111111] truncate max-w-[200px]">
                  {addressLabel}
                </span>
              </div>

              <div className="flex items-center justify-between text-[13px]">
                <span className="text-gray-500">Payment</span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setPayChoice('card')}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                      payChoice === 'card'
                        ? 'bg-[#EAD8F6] text-[#8B27C9]'
                        : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    {paymentLabel}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPayChoice('cash')}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                      payChoice === 'cash'
                        ? 'bg-[#EAD8F6] text-[#8B27C9]'
                        : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    Cash
                  </button>
                </div>
              </div>

              <form onSubmit={handleApplyPromo} className="flex gap-2 pt-1">
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => {
                    setPromoInput(e.target.value);
                    if (promoError) setPromoError('');
                  }}
                  placeholder="Promo code (SUSHI20)"
                  className="flex-1 h-9 px-3 rounded-xl border border-gray-200 text-[12px] focus:border-[#8B27C9] focus:outline-none"
                />
                {appliedPromo ? (
                  <button
                    type="button"
                    onClick={() => {
                      setAppliedPromo(null);
                      setPromoInput('');
                    }}
                    className="px-3 h-9 rounded-xl bg-emerald-50 text-emerald-700 text-[12px] font-bold flex items-center gap-1"
                  >
                    <span>{appliedPromo}</span>
                    <X className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="px-3.5 h-9 rounded-xl bg-[#F3E8FA] text-[#8B27C9] text-[12px] font-bold hover:bg-[#EAD8F6]"
                  >
                    Apply
                  </button>
                )}
              </form>
              {promoError && <p className="text-[11px] text-red-500 font-medium">{promoError}</p>}

              <div className="flex items-center gap-1.5 flex-wrap">
                {(['SUSHI20', 'FETCHY10'] as const).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => applyCode(code)}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-semibold border transition-colors ${
                      appliedPromo === code
                        ? 'border-[#8B27C9] bg-[#F3E8FA] text-[#8B27C9]'
                        : 'border-gray-200 bg-gray-50 text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {code} ({code === 'SUSHI20' ? '-20%' : '-10%'})
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white border-t border-gray-100 px-5 pt-3.5 pb-6 shrink-0 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
            <div className="flex items-center justify-between text-[12px] text-gray-500 mb-1">
              <span>Delivery</span>
              <span className="tabular-nums font-medium">
                {deliveryFee === 0 ? 'Free' : formatSom(deliveryFee)}
              </span>
            </div>
            {discountSom > 0 && (
              <div className="flex items-center justify-between text-[13px] text-emerald-600 font-semibold mb-1">
                <span>Discount ({appliedPromo})</span>
                <span className="tabular-nums">-{formatSom(discountSom)}</span>
              </div>
            )}
            <div className="flex items-center justify-between mb-3">
              <span className="text-[15px] text-gray-500 font-medium">Total</span>
              <span className="text-[20px] font-extrabold text-[#111111] tabular-nums">
                {formatSom(total)}
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                onPlaceOrder(discountSom, deliveryFee);
                setPlacedModal(true);
              }}
              className="w-full h-12 rounded-xl bg-[#8B27C9] text-white font-bold text-[15px] tracking-wide shadow-md shadow-[#8B27C9]/25 hover:bg-[#741DAD] active:scale-[0.99] transition-all"
            >
              PLACE ORDER
            </button>
          </div>
        </>
      )}

      {/* iOS Alert Modal matching IMG_3226 00:16 */}
      {placedModal && (
        <div className="absolute inset-0 z-50 bg-black/35 backdrop-blur-[2px] flex items-center justify-center px-8">
          <div className="w-full max-w-[290px] bg-white/95 backdrop-blur-md rounded-3xl p-5 text-center shadow-2xl">
            <h3 className="text-[18px] font-bold text-[#111111]">Order placed!</h3>
            <p className="text-[13px] text-gray-600 mt-1.5 leading-relaxed">
              Your order has been sent to couriers and saved to Recent Orders.
            </p>
            <div className="grid grid-cols-2 gap-2 mt-4">
              <button
                type="button"
                onClick={() => setPlacedModal(false)}
                className="h-10 rounded-full bg-gray-200/80 text-[#111111] font-bold text-[14px] hover:bg-gray-300/80 transition-colors"
              >
                OK
              </button>
              {onTrackPlacedOrder && (
                <button
                  type="button"
                  onClick={() => {
                    setPlacedModal(false);
                    onTrackPlacedOrder();
                  }}
                  className="h-10 rounded-full bg-[#8B27C9] text-white font-bold text-[14px] hover:bg-[#741DAD] transition-colors"
                >
                  Track
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function OrdersScreen({
  orders,
  onStartOrder,
  onTrackOrder,
  onReorder,
  onBack,
  showBack = false,
}: {
  orders: Order[];
  onStartOrder: () => void;
  onTrackOrder: (orderId: string) => void;
  onReorder?: (order: Order) => void;
  onBack?: () => void;
  showBack?: boolean;
}) {
  const [filter, setFilter] = useState<'all' | 'active' | 'delivered'>('all');

  if (orders.length === 0) {
    return (
      <div className="h-full w-full bg-white flex flex-col overflow-hidden">
        <header className="px-4 pt-3 pb-3 flex items-center justify-between bg-white shrink-0">
          {showBack && onBack ? <BackCircleButton onClick={onBack} /> : <div className="w-9" />}
          <h1 className="text-[19px] font-bold text-[#111111]">Your Recent Orders</h1>
          <div className="w-9" />
        </header>

        <div className="flex-1 relative overflow-y-auto no-scrollbar pb-24">
          <div className="bg-[#EAD8F6] h-48 w-full relative">
            <svg
              viewBox="0 0 390 36"
              preserveAspectRatio="none"
              className="w-full h-9 absolute bottom-0 text-white fill-current"
            >
              <path d="M0,36 L0,6 C130,36 260,36 390,6 L390,36 Z" />
            </svg>
          </div>

          <div className="px-5 -mt-40 relative z-10">
            <div className="bg-white rounded-3xl shadow-[0_10px_35px_rgba(0,0,0,0.08)] border border-gray-100 px-6 py-10 text-center">
              <NoOrderBirdIllustration />
              <h2 className="text-[20px] font-extrabold text-[#111111] mt-4">NO ORDER FOUND</h2>
              <p className="text-[13px] text-gray-500 mt-2 max-w-[200px] mx-auto leading-relaxed">
                Looks like you haven&apos;t made your order yet
              </p>
            </div>

            <button
              type="button"
              onClick={onStartOrder}
              className="w-full h-12 mt-6 rounded-xl bg-[#8B27C9] text-white font-bold text-[15px] tracking-wide shadow-md shadow-[#8B27C9]/25 hover:bg-[#741DAD]"
            >
              START YOUR ORDER
            </button>
          </div>
        </div>
      </div>
    );
  }

  const visibleOrders =
    filter === 'all'
      ? orders
      : filter === 'active'
        ? orders.filter((o) => o.stepIndex < 4)
        : orders.filter((o) => o.stepIndex >= 4);

  return (
    <div className="h-full w-full bg-[#F8F7FA] flex flex-col overflow-hidden">
      <header className="px-4 pt-3 pb-2.5 flex items-center justify-between bg-[#F8F7FA] shrink-0">
        {showBack && onBack ? <BackCircleButton onClick={onBack} /> : <div className="w-9" />}
        <h1 className="text-[19px] font-bold text-[#111111]">Your Recent Orders</h1>
        <div className="w-9" />
      </header>

      <div className="px-4 pb-2 shrink-0">
        <div className="grid grid-cols-3 gap-1 bg-white p-1 rounded-xl border border-gray-100">
          {(
            [
              {id: 'all', label: 'All'},
              {id: 'active', label: 'Active'},
              {id: 'delivered', label: 'Delivered'},
            ] as const
          ).map((tabItem) => (
            <button
              key={tabItem.id}
              type="button"
              onClick={() => setFilter(tabItem.id)}
              className={`h-8 rounded-lg text-[12px] font-bold transition-colors ${
                filter === tabItem.id ? 'bg-[#F3E8FA] text-[#8B27C9]' : 'text-gray-500'
              }`}
            >
              {tabItem.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-1 pb-24 space-y-3.5">
        {visibleOrders.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 text-center border border-gray-100 mt-2">
            <p className="text-[14px] font-semibold text-gray-600">No orders in this filter</p>
          </div>
        ) : (
          visibleOrders.map((order) => (
            <div
              key={order.id}
              className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 space-y-3"
            >
              <div className="flex items-center justify-between text-[13px]">
                <span className="font-bold text-[#8B27C9] tabular-nums">
                  #{order.trackingCode} · {order.status}
                </span>
                <span className="text-[12px] text-gray-400 tabular-nums">{order.createdAtLabel}</span>
              </div>

              <div className="space-y-2.5">
                {order.items.map((item, idx) => (
                  <div key={`${order.id}-${item.productId}-${idx}`} className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl overflow-hidden bg-gray-100 shrink-0">
                      <ProductVisual
                        product={{
                          name: item.name,
                          image: item.image,
                          illustrationKey: item.illustrationKey,
                        }}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[14px] font-bold text-[#111111] truncate">{item.name}</div>
                      <div className="text-[12px] text-gray-500 truncate">{item.shortDesc}</div>
                      <div className="text-[12px] font-semibold text-[#8B27C9] tabular-nums mt-0.5">
                        {formatSom(item.price)} × {item.quantity}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2.5 border-t border-gray-100 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-[14px] text-gray-500">Total</span>
                  <span className="text-[16px] font-extrabold text-[#111111] tabular-nums">
                    {formatSom(order.total)}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  {onReorder && (
                    <button
                      type="button"
                      onClick={() => onReorder(order)}
                      className="px-3 py-1.5 rounded-xl bg-gray-100 text-[#111111] text-[12px] font-bold flex items-center gap-1 hover:bg-gray-200 transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reorder</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => onTrackOrder(order.id)}
                    className="px-3.5 py-1.5 rounded-xl bg-[#F3E8FA] text-[#8B27C9] text-[12px] font-bold flex items-center gap-1.5 hover:bg-[#EAD8F6] transition-colors"
                  >
                    <Truck className="w-3.5 h-3.5" />
                    <span>Track</span>
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export function SelectStoreScreen({
  prefillStreet = 'Алтын-Ордо-2 улица, Kyrgyzstan',
  prefillCity = 'Kyrgyzstan',
  onBack,
  onSaveAddress,
}: {
  prefillStreet?: string;
  prefillCity?: string;
  onBack: () => void;
  onSaveAddress: (addr: Omit<SavedAddress, 'id'>) => void;
}) {
  const [houseAddress, setHouseAddress] = useState(prefillStreet);
  const [city, setCity] = useState(prefillCity);
  const [streetNumber, setStreetNumber] = useState('');
  const [unit, setUnit] = useState('');
  const [instructions, setInstructions] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!houseAddress.trim() || !city.trim()) return;
    onSaveAddress({
      houseAddress: houseAddress.trim(),
      city: city.trim(),
      streetNumber: streetNumber.trim() || '1',
      unit: unit.trim() || undefined,
      instructions: instructions.trim() || undefined,
    });
  };

  return (
    <div className="h-full w-full bg-[#F8F7FA] flex flex-col overflow-hidden">
      <header className="px-4 pt-3 pb-3 flex items-center justify-between bg-white border-b border-gray-100 shrink-0">
        <BackCircleButton onClick={onBack} />
        <h1 className="text-[17px] font-bold text-[#111111]">Select Your Local Store</h1>
        <div className="w-9" />
      </header>

      <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto no-scrollbar p-4 pb-24 flex flex-col justify-between">
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 space-y-4">
          <div>
            <label className="block text-[13px] font-medium text-[#111111] mb-1.5">
              House Address <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={houseAddress}
              onChange={(e) => setHouseAddress(e.target.value)}
              placeholder="House address"
              className="w-full h-11 px-3.5 rounded-xl border border-[#8B27C9] text-[14px] text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#8B27C9]/20"
            />
          </div>

          <div>
            <label className="block text-[13px] font-medium text-[#111111] mb-1.5">
              City <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="City"
              className="w-full h-11 px-3.5 rounded-xl border border-[#8B27C9] text-[14px] text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#8B27C9]/20"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[13px] font-medium text-[#111111] mb-1.5">
                Street Number <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={streetNumber}
                onChange={(e) => setStreetNumber(e.target.value)}
                placeholder="Street #"
                className="w-full h-11 px-3.5 rounded-xl border border-gray-300 text-[14px] text-[#111111] focus:border-[#8B27C9] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[13px] font-medium text-[#111111] mb-1.5">Unit</label>
              <input
                type="text"
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                placeholder="Unit"
                className="w-full h-11 px-3.5 rounded-xl border border-gray-300 text-[14px] text-[#111111] focus:border-[#8B27C9] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-[13px] font-medium text-[#111111] mb-1.5">
              Delivery Instructions:
            </label>
            <textarea
              rows={4}
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              placeholder="Example: Gate code, ring the door bell etc."
              className="w-full p-3.5 rounded-xl border border-[#8B27C9] text-[14px] text-[#111111] placeholder:text-gray-400 resize-none focus:outline-none focus:ring-2 focus:ring-[#8B27C9]/20"
            />
          </div>

          <button
            type="submit"
            className="w-full h-12 rounded-xl bg-[#8B27C9] text-white font-bold text-[15px] tracking-wide shadow-md shadow-[#8B27C9]/25 hover:bg-[#741DAD] active:scale-[0.99] transition-all"
          >
            CONTINUE
          </button>
        </div>
      </form>
    </div>
  );
}

export function TrackOrderEntryScreen({
  defaultCode,
  onBack,
  onTrack,
}: {
  defaultCode: string;
  onBack: () => void;
  onTrack: (code: string) => void;
}) {
  const [code, setCode] = useState(defaultCode);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onTrack(code.trim() || defaultCode);
  };

  return (
    <div className="h-full w-full bg-[#DFC5F0] flex flex-col overflow-hidden">
      <header className="bg-white px-4 py-3 flex items-center justify-between shrink-0">
        <BackCircleButton onClick={onBack} />
        <div className="w-9" />
      </header>

      <form
        onSubmit={handleSubmit}
        className="flex-1 flex flex-col items-center justify-center px-6 pb-14 text-center"
      >
        <ScooterDeliveryIllustration />

        <h1 className="text-[22px] font-extrabold text-[#111111] tracking-tight mt-5">
          TRACK YOUR ORDER
        </h1>
        <p className="text-[13px] font-medium text-[#111111]/80 mt-2">
          Enter your tracking number below
        </p>

        <input
          type="text"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Tracking number"
          className="w-full h-12 px-4 mt-5 rounded-xl bg-white text-[15px] text-[#111111] placeholder:text-gray-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#8B27C9]"
        />

        <button
          type="submit"
          className="w-full h-12 mt-5 rounded-xl bg-[#8B27C9] text-white font-bold text-[15px] tracking-wide shadow-md shadow-[#8B27C9]/25 hover:bg-[#741DAD] active:scale-[0.99] transition-all"
        >
          TRACK YOUR ORDER
        </button>
      </form>
    </div>
  );
}

export function DeliveryChatScreen({
  messages,
  onBack,
  onOpenCall,
  onSendMessage,
}: {
  messages: ChatMessage[];
  onBack: () => void;
  onOpenCall: () => void;
  onSendMessage: (text: string) => void;
}) {
  const [draft, setDraft] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    onSendMessage(draft.trim());
    setDraft('');
  };

  return (
    <div className="h-full w-full bg-[#DFC5F0] flex flex-col overflow-hidden">
      <header className="bg-white px-4 py-3 flex items-center justify-between shrink-0 shadow-sm">
        <div className="flex items-center gap-3">
          <BackCircleButton onClick={onBack} />
          <h1 className="text-[17px] font-bold text-[#111111]">Delivery man</h1>
        </div>
        <button
          type="button"
          onClick={onOpenCall}
          aria-label="Call delivery man"
          className="w-9 h-9 rounded-full border border-[#8B27C9] text-[#8B27C9] flex items-center justify-center hover:bg-[#FAF5FF]"
        >
          <Phone className="w-4 h-4" />
        </button>
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 py-4 space-y-3">
        <div className="flex items-center gap-3 py-1">
          <div className="h-px flex-1 bg-black/15" />
          <span className="text-[12px] font-medium text-[#111111]">Today</span>
          <div className="h-px flex-1 bg-black/15" />
        </div>

        {messages.map((msg) =>
          msg.sender === 'courier' ? (
            <div key={msg.id} className="flex flex-col items-start max-w-[82%]">
              <div className="rounded-2xl border border-[#8B27C9] bg-[#DFC5F0] px-3.5 py-2.5 text-[14px] text-[#111111] leading-snug">
                {msg.text}
              </div>
              <span className="mt-1 px-2 py-0.5 rounded bg-white/80 text-[11px] text-gray-500 tabular-nums">
                {msg.time}
              </span>
            </div>
          ) : (
            <div key={msg.id} className="flex flex-col items-end ml-auto max-w-[78%]">
              <div className="rounded-2xl bg-[#8B27C9] px-3.5 py-2.5 text-[14px] text-white leading-snug shadow-sm">
                {msg.text}
              </div>
              <span className="mt-1 px-2 py-0.5 rounded bg-white/80 text-[11px] text-gray-500 flex items-center gap-1 tabular-nums">
                {msg.time}
                <CheckCheck className="w-3.5 h-3.5 text-emerald-500" />
              </span>
            </div>
          )
        )}
      </div>

      {/* Bottom White Rounded Input Area */}
      <form
        onSubmit={handleSend}
        className="bg-white rounded-t-3xl px-4 py-4 shrink-0 shadow-[0_-4px_20px_rgba(0,0,0,0.06)]"
      >
        <div className="flex items-center gap-2 bg-[#F5F5F7] rounded-full px-4 py-2">
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Type message here..."
            className="flex-1 bg-transparent text-[14px] text-[#111111] placeholder:text-gray-400 focus:outline-none"
          />
          <button
            type="submit"
            aria-label="Send message"
            className="w-8 h-8 rounded-full text-[#8B27C9] flex items-center justify-center hover:bg-[#EAD8F6]/50"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </form>
    </div>
  );
}

export function DeliveryCallScreen({
  courierName = 'Азамат',
  onBack,
  onOpenChat,
}: {
  courierName?: string;
  onBack: () => void;
  onOpenChat: () => void;
}) {
  const [seconds, setSeconds] = useState(0);
  const [muted, setMuted] = useState(false);
  const [speaker, setSpeaker] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
  const secs = String(seconds % 60).padStart(2, '0');

  return (
    <div className="h-full w-full bg-[#DFC5F0] flex flex-col justify-between overflow-hidden">
      <header className="bg-white px-4 py-3 flex items-center gap-3 shrink-0 shadow-sm">
        <BackCircleButton onClick={onBack} />
        <div>
          <h1 className="text-[17px] font-bold text-[#111111]">{courierName}</h1>
          <p className="text-[11px] text-gray-500">Fetchy Courier</p>
        </div>
      </header>

      <div className="flex-1 flex flex-col items-center justify-center">
        <svg viewBox="0 0 120 120" className="w-36 h-36" fill="none">
          <circle cx="60" cy="36" r="24" stroke="#8B27C9" strokeWidth="6" />
          <path
            d="M22 98 C22 76, 98 76, 98 98"
            stroke="#8B27C9"
            strokeWidth="6"
            strokeLinecap="round"
          />
        </svg>
        <span className="mt-3 text-[15px] font-semibold text-[#6B1D9E] tabular-nums">
          {mins}:{secs} {muted ? '· Muted' : ''}
        </span>
      </div>

      {/* Bottom Curved Purple Bar with Center Red End-Call Button */}
      <div className="relative pt-8 shrink-0">
        <button
          type="button"
          onClick={onBack}
          aria-label="End call"
          className="w-16 h-16 rounded-full bg-[#F43F5E] text-white shadow-xl border-4 border-[#DFC5F0] flex items-center justify-center absolute left-1/2 -translate-x-1/2 top-0 z-20 hover:bg-[#E11D48] active:scale-95 transition-all"
        >
          <PhoneOff className="w-7 h-7" />
        </button>

        <div className="bg-[#8B27C9] pt-8 pb-5 px-6 flex flex-col items-center">
          <div className="w-full flex items-center justify-between">
            <button
              type="button"
              onClick={onOpenChat}
              aria-label="Switch to chat"
              className="w-12 h-12 rounded-2xl bg-white text-[#8B27C9] flex items-center justify-center shadow"
            >
              <MessageSquare className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setMuted((m) => !m)}
                aria-label="Toggle microphone"
                className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${
                  muted ? 'bg-white text-[#8B27C9]' : 'bg-white/20 text-white'
                }`}
              >
                {muted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
              </button>
              <button
                type="button"
                onClick={() => setSpeaker((s) => !s)}
                aria-label="Toggle speaker"
                className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${
                  speaker ? 'bg-white text-[#8B27C9]' : 'bg-white/20 text-white'
                }`}
              >
                <Volume2 className="w-5 h-5" />
              </button>
            </div>
          </div>

          <p className="text-[12px] text-white/75 mt-3">Your call is secure</p>
        </div>
      </div>
    </div>
  );
}
