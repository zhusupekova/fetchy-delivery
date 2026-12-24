import React, {useRef, useState} from 'react';
import {
  AlertTriangle,
  BookOpen,
  ChevronDown,
  ChevronRight,
  Clock,
  CreditCard,
  Eye,
  EyeOff,
  Globe,
  Headphones,
  Heart,
  Info,
  Lock,
  LogOut,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Settings,
  Shield,
  ShoppingBag,
  ShoppingCart,
  Star,
  Trash2,
  Truck,
  User,
  Users,
  WifiOff,
  X,
} from 'lucide-react';
import {PHOTO_GALLERY_PRESETS, SUPPORT_FAQS} from '../data/catalog';
import {
  AppSettings,
  PaymentCard,
  SavedAddress,
  UserProfile,
  UserReviewSubmission,
} from '../types';
import {BackCircleButton, FetchyLogo} from './Illustrations';

function AccountRow({
  icon,
  title,
  subtitle,
  danger = false,
  onClick,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  danger?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full px-3.5 py-3 flex items-center gap-3 text-left hover:bg-gray-50 transition-colors"
    >
      <div
        className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
          danger ? 'bg-red-50 text-red-500' : 'bg-[#F3E8FA] text-[#8B27C9]'
        }`}
      >
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <div className={`text-[14px] font-semibold ${danger ? 'text-red-500' : 'text-[#111111]'}`}>
          {title}
        </div>
        <div className="text-[12px] text-gray-400 truncate">{subtitle}</div>
      </div>
      <ChevronRight className="w-4 h-4 text-gray-400 shrink-0" />
    </button>
  );
}

export function AccountHubScreen({
  user,
  onOpenProfile,
  onOpenOrders,
  onOpenRatings,
  onOpenAddressBook,
  onOpenPayments,
  onOpenSettings,
  onOpenSupport,
  onOpenChangePassword,
  onOpenNoInternet,
  onRequestLogout,
}: {
  user: UserProfile;
  onOpenProfile: () => void;
  onOpenOrders: () => void;
  onOpenRatings: () => void;
  onOpenAddressBook: () => void;
  onOpenPayments: () => void;
  onOpenSettings: () => void;
  onOpenSupport: () => void;
  onOpenChangePassword: () => void;
  onOpenNoInternet: () => void;
  onRequestLogout: () => void;
}) {
  return (
    <div className="h-full w-full bg-[#F8F7FA] flex flex-col overflow-hidden">
      <header className="px-4 pt-3 pb-2.5 flex items-center justify-between bg-[#F8F7FA] shrink-0">
        <div className="w-14" />
        <h1 className="text-[18px] font-bold text-[#111111]">Account</h1>
        <button
          type="button"
          onClick={onRequestLogout}
          className="px-3 py-1 rounded-full bg-red-50 text-red-500 text-[12px] font-bold hover:bg-red-100 transition-colors"
        >
          Log out
        </button>
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-1 pb-24 space-y-5">
        {/* Purple User Banner Card matching IMG_3229 */}
        <button
          type="button"
          onClick={onOpenProfile}
          className="w-full bg-[#8B27C9] rounded-2xl p-4 text-left text-white shadow-md shadow-[#8B27C9]/20"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center overflow-hidden shrink-0">
              {user.avatarUrl ? (
                <img src={user.avatarUrl} alt={user.name} className="w-full h-full object-cover" />
              ) : (
                <User className="w-6 h-6 text-[#8B27C9]" />
              )}
            </div>
            <div className="min-w-0">
              <div className="text-[18px] font-extrabold leading-tight truncate">{user.name}</div>
              <div className="text-[13px] text-white/90 truncate">{user.email}</div>
            </div>
          </div>
          <p className="text-[12px] text-white/85 mt-3 leading-relaxed">
            Manage your profile, orders, addresses and payment methods in one place.
          </p>
        </button>

        {/* My Fetchy Account */}
        <div>
          <h2 className="text-[13px] font-bold text-[#111111] mb-2 px-1">My Fetchy Account</h2>
          <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 divide-y divide-gray-100">
            <AccountRow
              icon={<User className="w-4 h-4" />}
              title="Profile"
              subtitle="Name, phone and photo"
              onClick={onOpenProfile}
            />
            <AccountRow
              icon={<ShoppingBag className="w-4 h-4" />}
              title="Orders"
              subtitle="Your recent orders"
              onClick={onOpenOrders}
            />
            <AccountRow
              icon={<MessageSquare className="w-4 h-4" />}
              title="Ratings & Reviews"
              subtitle="Rate your deliveries"
              onClick={onOpenRatings}
            />
            <AccountRow
              icon={<BookOpen className="w-4 h-4" />}
              title="Address Book"
              subtitle="Saved delivery locations"
              onClick={onOpenAddressBook}
            />
            <AccountRow
              icon={<CreditCard className="w-4 h-4" />}
              title="Payment Methods"
              subtitle="Cards and payment options"
              onClick={onOpenPayments}
            />
          </div>
        </div>

        {/* Settings & Support */}
        <div>
          <h2 className="text-[13px] font-bold text-[#111111] mb-2 px-1">Settings &amp; Support</h2>
          <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 divide-y divide-gray-100">
            <AccountRow
              icon={<Settings className="w-4 h-4" />}
              title="Settings"
              subtitle="Language, notifications"
              onClick={onOpenSettings}
            />
            <AccountRow
              icon={<Headphones className="w-4 h-4" />}
              title="Customer Support"
              subtitle="Chat & help center"
              onClick={onOpenSupport}
            />
            <AccountRow
              icon={<Lock className="w-4 h-4" />}
              title="Change Password"
              subtitle="Update your password"
              onClick={onOpenChangePassword}
            />
          </div>
        </div>

        {/* Danger Zone */}
        <div>
          <h2 className="text-[13px] font-bold text-red-500 mb-2 px-1">Danger Zone</h2>
          <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 divide-y divide-gray-100">
            <AccountRow
              icon={<WifiOff className="w-4 h-4" />}
              title="No Internet Screen"
              subtitle="Preview offline state"
              onClick={onOpenNoInternet}
            />
            <AccountRow
              icon={<LogOut className="w-4 h-4" />}
              title="Log Out"
              subtitle="Sign out from this device"
              danger
              onClick={onRequestLogout}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProfileScreen({
  user,
  onBack,
  onSave,
}: {
  user: UserProfile;
  onBack: () => void;
  onSave: (updated: UserProfile) => void;
}) {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState(user.phone);
  const [avatarUrl, setAvatarUrl] = useState(user.avatarUrl);
  const [showPicker, setShowPicker] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setAvatarUrl(reader.result);
        setShowPicker(false);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="h-full w-full bg-[#F8F7FA] flex flex-col overflow-hidden relative">
      <header className="px-4 pt-3 pb-3 flex items-center justify-between bg-[#F8F7FA] shrink-0">
        <BackCircleButton onClick={onBack} />
        <h1 className="text-[18px] font-bold text-[#111111]">Profile</h1>
        <div className="w-9" />
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar px-5 pt-2 pb-24">
        {/* Avatar Section */}
        <div className="flex flex-col items-center">
          <button
            type="button"
            onClick={() => setShowPicker(true)}
            className="w-24 h-24 rounded-full bg-[#EAD8F6] flex items-center justify-center overflow-hidden shadow-sm hover:opacity-90 transition-opacity"
          >
            {avatarUrl ? (
              <img src={avatarUrl} alt={name} className="w-full h-full object-cover" />
            ) : (
              <User className="w-11 h-11 text-[#8B27C9]" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setShowPicker(true)}
            className="text-[13px] font-semibold text-[#8B27C9] mt-2 hover:underline"
          >
            {avatarUrl ? 'Change photo' : 'Add photo'}
          </button>
          <div className="text-[17px] font-extrabold text-[#111111] mt-2">{name || 'User'}</div>
          <div className="text-[13px] text-gray-500">{email}</div>
        </div>

        {/* Form Fields */}
        <div className="mt-6 space-y-4">
          <div>
            <label className="block text-[13px] font-medium text-[#111111] mb-1.5">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full h-11 px-3.5 rounded-xl bg-white border border-[#8B27C9] text-[14px] text-[#111111] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[13px] font-medium text-[#111111] mb-1.5">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-11 px-3.5 rounded-xl bg-white border border-[#8B27C9] text-[14px] text-[#111111] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[13px] font-medium text-[#111111] mb-1.5">Phone Number</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Phone number"
              className="w-full h-11 px-3.5 rounded-xl bg-white border border-[#8B27C9] text-[14px] text-[#111111] placeholder:text-gray-400 focus:outline-none"
            />
          </div>

          <button
            type="button"
            onClick={() => onSave({name: name.trim() || 'User', email: email.trim(), phone: phone.trim(), avatarUrl})}
            className="w-full h-12 mt-2 rounded-xl bg-[#8B27C9] text-white font-bold text-[14px] tracking-wide shadow-md shadow-[#8B27C9]/25 hover:bg-[#741DAD] active:scale-[0.99]"
          >
            SAVE CHANGES
          </button>
        </div>
      </div>

      {/* iOS Photo Picker Sheet matching IMG_3229 00:27 */}
      {showPicker && (
        <div className="absolute inset-0 z-50 bg-black/40 flex items-end">
          <div className="w-full bg-white rounded-t-3xl p-4 pb-8 shadow-2xl">
            <div className="flex items-center justify-between mb-3">
              <button
                type="button"
                onClick={() => setShowPicker(false)}
                className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
              <span className="text-[14px] font-bold text-[#111111]">Photos</span>
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="text-[12px] font-bold text-[#8B27C9]"
              >
                Upload
              </button>
            </div>

            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="hidden"
            />

            <div className="grid grid-cols-3 gap-2">
              {PHOTO_GALLERY_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => {
                    setAvatarUrl(preset.url);
                    setShowPicker(false);
                  }}
                  className="aspect-square rounded-xl overflow-hidden border-2 border-transparent hover:border-[#8B27C9]"
                >
                  <img src={preset.url} alt={preset.label} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function RatingsScreen({
  reviews,
  onBack,
  onSubmitReview,
}: {
  reviews: UserReviewSubmission[];
  onBack: () => void;
  onSubmitReview: (rating: number, feedback: string) => void;
}) {
  const [rating, setRating] = useState(5);
  const [feedback, setFeedback] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitReview(rating, feedback.trim() || 'Great delivery experience!');
    setFeedback('');
  };

  return (
    <div className="h-full w-full bg-[#F8F7FA] flex flex-col overflow-hidden">
      <header className="px-4 pt-3 pb-3 flex items-center justify-between bg-[#F8F7FA] shrink-0">
        <BackCircleButton onClick={onBack} />
        <h1 className="text-[18px] font-bold text-[#111111]">Rate &amp; Review</h1>
        <div className="w-9" />
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar px-5 pt-2 pb-24">
        <div className="text-center">
          <h2 className="text-[20px] font-extrabold text-[#111111]">Rate &amp; Review</h2>
          <p className="text-[13px] text-gray-500 mt-1">Tell us what you think about Fetchy.</p>

          <div className="flex items-center justify-center gap-2.5 mt-4">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                aria-label={`Rate ${star} stars`}
                className="p-1 transition-transform active:scale-90"
              >
                <Star
                  className={`w-8 h-8 ${
                    star <= rating ? 'fill-[#8B27C9] text-[#8B27C9]' : 'fill-gray-200 text-gray-300'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-3">
          <label className="block text-[13px] font-bold text-[#111111]">Your Feedback</label>
          <textarea
            rows={5}
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            placeholder="What did you like? What can we improve?"
            className="w-full p-3.5 rounded-2xl bg-white border border-gray-200 text-[14px] text-[#111111] placeholder:text-gray-400 resize-none focus:border-[#8B27C9] focus:outline-none"
          />

          <button
            type="submit"
            className="w-full h-12 rounded-xl bg-[#8B27C9] text-white font-bold text-[14px] tracking-wide shadow-md shadow-[#8B27C9]/25 hover:bg-[#741DAD]"
          >
            SUBMIT REVIEW
          </button>
        </form>

        {reviews.length > 0 && (
          <div className="mt-6 space-y-2.5">
            <h3 className="text-[12px] font-bold uppercase tracking-wider text-gray-400">
              Your Recent Reviews
            </h3>
            {reviews.map((rev) => (
              <div key={rev.id} className="bg-white rounded-2xl p-3.5 border border-gray-100 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-0.5 text-[#8B27C9]">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${i <= rev.rating ? 'fill-[#8B27C9]' : 'text-gray-300'}`}
                      />
                    ))}
                  </div>
                  <span className="text-[11px] text-gray-400">{rev.createdAt}</span>
                </div>
                <p className="text-[13px] text-gray-700 mt-1.5">{rev.feedback}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function AddressBookScreen({
  addresses,
  onBack,
  onAddNew,
  onDeleteAddress,
}: {
  addresses: SavedAddress[];
  onBack: () => void;
  onAddNew: () => void;
  onDeleteAddress: (id: string) => void;
}) {
  return (
    <div className="h-full w-full bg-[#F8F7FA] flex flex-col overflow-hidden">
      <header className="px-4 pt-3 pb-3 flex items-center justify-between bg-[#F8F7FA] shrink-0">
        <BackCircleButton onClick={onBack} />
        <h1 className="text-[18px] font-bold text-[#111111]">Address Book</h1>
        <div className="w-9" />
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar px-5 pt-2 pb-24">
        <h2 className="text-[20px] font-extrabold text-[#111111]">Address Book</h2>
        <p className="text-[13px] text-gray-500 mt-0.5">Manage your saved delivery locations.</p>

        <div className="mt-6 space-y-3">
          {addresses.length === 0 ? (
            <p className="text-center text-[14px] text-gray-400 py-8">No saved addresses yet</p>
          ) : (
            addresses.map((addr) => (
              <div
                key={addr.id}
                className="bg-white rounded-2xl p-3.5 border border-gray-100 shadow-sm flex items-start gap-3"
              >
                <div className="w-9 h-9 rounded-full bg-[#F3E8FA] text-[#8B27C9] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[14px] font-bold text-[#111111]">
                    {addr.houseAddress} #{addr.streetNumber}
                    {addr.unit ? `, Unit ${addr.unit}` : ''}
                  </div>
                  <div className="text-[12px] text-gray-500">{addr.city}</div>
                  {addr.instructions && (
                    <div className="text-[11px] text-gray-400 mt-1">{addr.instructions}</div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => onDeleteAddress(addr.id)}
                  aria-label="Delete address"
                  className="text-gray-400 hover:text-red-500 p-1"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}

          <button
            type="button"
            onClick={onAddNew}
            className="w-full h-12 rounded-xl bg-[#8B27C9] text-white font-bold text-[14px] tracking-wide shadow-md shadow-[#8B27C9]/25 hover:bg-[#741DAD]"
          >
            ADD NEW ADDRESS
          </button>
        </div>
      </div>
    </div>
  );
}

export function PaymentMethodsScreen({
  cards,
  onBack,
  onAddCard,
  onSetDefault,
}: {
  cards: PaymentCard[];
  onBack: () => void;
  onAddCard: (card: Omit<PaymentCard, 'id'>) => void;
  onSetDefault: (id: string) => void;
}) {
  const [showAdd, setShowAdd] = useState(false);
  const [brand, setBrand] = useState<'Visa' | 'MasterCard'>('Visa');
  const [digits, setDigits] = useState('');
  const [holder, setHolder] = useState('Sezim Salamatova');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = digits.replace(/\D/g, '');
    const last4 = clean.slice(-4).padStart(4, '9');
    onAddCard({brand, last4, holder: holder.trim() || 'Jane Doe'});
    setDigits('');
    setShowAdd(false);
  };

  return (
    <div className="h-full w-full bg-[#F8F7FA] flex flex-col overflow-hidden relative">
      <header className="px-4 pt-3 pb-3 flex items-center justify-between bg-[#F8F7FA] shrink-0">
        <BackCircleButton onClick={onBack} />
        <h1 className="text-[18px] font-bold text-[#111111]">Payment Methods</h1>
        <div className="w-9" />
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-1 pb-24">
        <h2 className="text-[20px] font-extrabold text-[#111111]">Payment Methods</h2>
        <p className="text-[13px] text-gray-500 mt-0.5">
          Manage your saved cards for faster checkout.
        </p>

        <div className="mt-4 space-y-3.5">
          {cards.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => onSetDefault(card.id)}
              className="w-full rounded-2xl bg-gradient-to-r from-[#8B27C9] to-[#B034F0] p-4 text-left text-white shadow-md shadow-[#8B27C9]/20"
            >
              <div className="flex items-center justify-between">
                <span className="text-[15px] font-bold">{card.brand}</span>
                {card.isDefault && (
                  <span className="px-2 py-0.5 rounded bg-white/25 text-[10px] font-bold tracking-wider uppercase">
                    DEFAULT
                  </span>
                )}
              </div>
              <div className="text-[18px] font-bold tracking-widest mt-3 tabular-nums">
                •••• •••• •••• {card.last4}
              </div>
              <div className="text-[12px] text-white/85 mt-2">{card.holder}</div>
            </button>
          ))}

          <button
            type="button"
            onClick={() => setShowAdd(true)}
            className="w-full h-12 rounded-xl bg-[#8B27C9] text-white font-bold text-[14px] tracking-wide shadow-md shadow-[#8B27C9]/25 hover:bg-[#741DAD]"
          >
            ADD NEW CARD
          </button>
        </div>
      </div>

      {showAdd && (
        <div className="absolute inset-0 z-50 bg-black/40 flex items-end">
          <form onSubmit={handleCreate} className="w-full bg-white rounded-t-3xl p-5 pb-8 space-y-3.5">
            <div className="flex items-center justify-between">
              <h3 className="text-[16px] font-bold text-[#111111]">Add New Card</h3>
              <button
                type="button"
                onClick={() => setShowAdd(false)}
                className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {(['Visa', 'MasterCard'] as const).map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => setBrand(b)}
                  className={`h-10 rounded-xl font-bold text-sm border ${
                    brand === b
                      ? 'bg-[#8B27C9] text-white border-[#8B27C9]'
                      : 'bg-white text-gray-600 border-gray-200'
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>
            <input
              type="text"
              maxLength={19}
              value={digits}
              onChange={(e) => setDigits(e.target.value)}
              placeholder="Card number (e.g. 4242 4242 4242 9012)"
              required
              className="w-full h-11 px-3.5 rounded-xl border border-[#8B27C9] text-sm focus:outline-none"
            />
            <input
              type="text"
              value={holder}
              onChange={(e) => setHolder(e.target.value)}
              placeholder="Cardholder Name"
              className="w-full h-11 px-3.5 rounded-xl border border-[#8B27C9] text-sm focus:outline-none"
            />
            <button
              type="submit"
              className="w-full h-11 rounded-xl bg-[#8B27C9] text-white font-bold text-sm"
            >
              SAVE CARD
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

function ToggleSwitch({checked, onChange}: {checked: boolean; onChange: () => void}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={onChange}
      className={`w-12 h-7 rounded-full p-0.5 transition-colors shrink-0 ${
        checked ? 'bg-[#34C759]' : 'bg-gray-300'
      }`}
    >
      <span
        className={`block w-6 h-6 rounded-full bg-white shadow transition-transform ${
          checked ? 'translate-x-5' : 'translate-x-0'
        }`}
      />
    </button>
  );
}

export function SettingsScreen({
  settings,
  onBack,
  onUpdateSettings,
  onOpenSupport,
}: {
  settings: AppSettings;
  onBack: () => void;
  onUpdateSettings: (next: AppSettings) => void;
  onOpenSupport: () => void;
}) {
  const cycleLanguage = () => {
    const order: AppSettings['language'][] = ['English', 'Русский', 'Кыргызча'];
    const idx = order.indexOf(settings.language);
    onUpdateSettings({...settings, language: order[(idx + 1) % order.length]});
  };

  return (
    <div className="h-full w-full bg-[#F8F7FA] flex flex-col overflow-hidden">
      <header className="px-4 pt-3 pb-3 flex items-center justify-between bg-[#F8F7FA] shrink-0">
        <BackCircleButton onClick={onBack} />
        <h1 className="text-[18px] font-bold text-[#111111]">Settings</h1>
        <div className="w-9" />
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-1 pb-24 space-y-5">
        <div>
          <h2 className="text-[20px] font-extrabold text-[#111111]">Settings</h2>
          <p className="text-[13px] text-gray-500 mt-0.5">
            Manage app notifications and preferences.
          </p>
        </div>

        <div>
          <h3 className="text-[11px] font-bold tracking-wider text-gray-400 uppercase mb-2 px-1">
            NOTIFICATIONS
          </h3>
          <div className="bg-white rounded-2xl divide-y divide-gray-100 border border-gray-100 shadow-sm">
            <div className="px-4 py-3 flex items-center justify-between gap-3">
              <div>
                <div className="text-[14px] font-semibold text-[#111111]">Push Notifications</div>
                <div className="text-[12px] text-gray-400">Order updates, delivery status</div>
              </div>
              <ToggleSwitch
                checked={settings.pushNotifications}
                onChange={() =>
                  onUpdateSettings({
                    ...settings,
                    pushNotifications: !settings.pushNotifications,
                  })
                }
              />
            </div>

            <div className="px-4 py-3 flex items-center justify-between gap-3">
              <div>
                <div className="text-[14px] font-semibold text-[#111111]">Email Updates</div>
                <div className="text-[12px] text-gray-400">Promotions, receipts</div>
              </div>
              <ToggleSwitch
                checked={settings.emailUpdates}
                onChange={() =>
                  onUpdateSettings({...settings, emailUpdates: !settings.emailUpdates})
                }
              />
            </div>

            <div className="px-4 py-3 flex items-center justify-between gap-3">
              <div>
                <div className="text-[14px] font-semibold text-[#111111]">SMS Notifications</div>
                <div className="text-[12px] text-gray-400">Important alerts only</div>
              </div>
              <ToggleSwitch
                checked={settings.smsNotifications}
                onChange={() =>
                  onUpdateSettings({...settings, smsNotifications: !settings.smsNotifications})
                }
              />
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-[11px] font-bold tracking-wider text-gray-400 uppercase mb-2 px-1">
            PRIVACY
          </h3>
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm px-4 py-3 flex items-center justify-between gap-3">
            <div>
              <div className="text-[14px] font-semibold text-[#111111]">Location Access</div>
              <div className="text-[12px] text-gray-400">Used to find nearby stores</div>
            </div>
            <ToggleSwitch
              checked={settings.locationAccess}
              onChange={() =>
                onUpdateSettings({...settings, locationAccess: !settings.locationAccess})
              }
            />
          </div>
        </div>

        <div>
          <h3 className="text-[11px] font-bold tracking-wider text-gray-400 uppercase mb-2 px-1">
            APP
          </h3>
          <div className="bg-white rounded-2xl divide-y divide-gray-100 border border-gray-100 shadow-sm overflow-hidden">
            <button
              type="button"
              onClick={cycleLanguage}
              className="w-full px-4 py-3 flex items-center gap-3 text-left hover:bg-gray-50"
            >
              <Globe className="w-5 h-5 text-gray-600" />
              <div className="flex-1">
                <div className="text-[14px] font-semibold text-[#111111]">Language</div>
                <div className="text-[12px] text-gray-400">{settings.language}</div>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </button>

            <button
              type="button"
              onClick={onOpenSupport}
              className="w-full px-4 py-3 flex items-center gap-3 text-left hover:bg-gray-50"
            >
              <AlertTriangle className="w-5 h-5 text-gray-600" />
              <div className="flex-1">
                <div className="text-[14px] font-semibold text-[#111111]">Report a problem</div>
                <div className="text-[12px] text-gray-400">Send feedback / bug report</div>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </button>

            <div className="w-full px-4 py-3 flex items-center gap-3 text-left">
              <Shield className="w-5 h-5 text-gray-600" />
              <div className="flex-1">
                <div className="text-[14px] font-semibold text-[#111111]">Privacy Policy</div>
                <div className="text-[12px] text-gray-400">How we handle your data</div>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CustomerSupportScreen({
  onBack,
  onOpenTracker,
  onOpenChat,
}: {
  onBack: () => void;
  onOpenTracker: () => void;
  onOpenChat: () => void;
}) {
  const [openFaqIds, setOpenFaqIds] = useState<string[]>(['faq-1']);

  const toggleFaq = (id: string) => {
    setOpenFaqIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className="h-full w-full bg-[#F8F7FA] flex flex-col overflow-hidden">
      <header className="px-4 pt-3 pb-3 flex items-center justify-between bg-[#F8F7FA] shrink-0">
        <BackCircleButton onClick={onBack} />
        <h1 className="text-[18px] font-bold text-[#111111]">Support</h1>
        <div className="w-9" />
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-1 pb-24 space-y-5">
        <div>
          <h2 className="text-[20px] font-extrabold text-[#111111]">How can we help?</h2>
          <p className="text-[13px] text-gray-500 mt-0.5">
            Find answers, contact us, or report a problem.
          </p>
        </div>

        <div>
          <h3 className="text-[11px] font-bold tracking-wider text-gray-400 uppercase mb-2 px-1">
            QUICK ACTIONS
          </h3>
          <div className="bg-white rounded-2xl divide-y divide-gray-100 border border-gray-100 shadow-sm overflow-hidden">
            <AccountRow
              icon={<AlertTriangle className="w-4 h-4" />}
              title="Report a problem"
              subtitle="Send feedback / bug report"
              onClick={onOpenChat}
            />
            <AccountRow
              icon={<Truck className="w-4 h-4" />}
              title="Track my order"
              subtitle="View delivery status"
              onClick={onOpenTracker}
            />
          </div>
        </div>

        <div>
          <h3 className="text-[11px] font-bold tracking-wider text-gray-400 uppercase mb-2 px-1">
            FAQ
          </h3>
          <div className="bg-white rounded-2xl divide-y divide-gray-100 border border-gray-100 shadow-sm overflow-hidden">
            {SUPPORT_FAQS.map((faq) => {
              const isOpen = openFaqIds.includes(faq.id);
              return (
                <div key={faq.id} className="px-4 py-3">
                  <button
                    type="button"
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full flex items-center justify-between text-left gap-2"
                  >
                    <span className="text-[14px] font-semibold text-[#111111]">{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-gray-400 transition-transform shrink-0 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="text-[12px] text-gray-500 mt-2 leading-relaxed">{faq.a}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div>
          <h3 className="text-[11px] font-bold tracking-wider text-gray-400 uppercase mb-2 px-1">
            CONTACT
          </h3>
          <div className="bg-white rounded-2xl divide-y divide-gray-100 border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-4 py-3 flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#F3E8FA] text-[#8B27C9] flex items-center justify-center">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[14px] font-semibold text-[#111111] tabular-nums">
                  +996000000000
                </div>
                <div className="text-[12px] text-gray-400">Call us</div>
              </div>
            </div>

            <div className="px-4 py-3 flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#F3E8FA] text-[#8B27C9] flex items-center justify-center">
                <Mail className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[14px] font-semibold text-[#111111]">support@example.com</div>
                <div className="text-[12px] text-gray-400">Email support</div>
              </div>
            </div>

            <div className="px-4 py-3 flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#F3E8FA] text-[#8B27C9] flex items-center justify-center">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[14px] font-semibold text-[#111111]">Working hours</div>
                <div className="text-[12px] text-gray-400 tabular-nums">09:00 – 21:00</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ChangePasswordScreen({
  onBack,
  onSavePassword,
}: {
  onBack: () => void;
  onSavePassword: () => void;
}) {
  const [current, setCurrent] = useState('');
  const [nextPass, setNextPass] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNext, setShowNext] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [status, setStatus] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (nextPass.length < 8) {
      setStatus('New password must be at least 8 characters.');
      return;
    }
    if (nextPass !== confirm) {
      setStatus('Passwords do not match.');
      return;
    }
    setStatus('Password updated successfully!');
    setTimeout(onSavePassword, 600);
  };

  return (
    <div className="h-full w-full bg-[#F8F7FA] flex flex-col overflow-hidden">
      <header className="px-4 pt-3 pb-3 flex items-center justify-between bg-[#F8F7FA] shrink-0">
        <BackCircleButton onClick={onBack} />
        <h1 className="text-[18px] font-bold text-[#111111]">Change Password</h1>
        <div className="w-9" />
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-2 pb-24">
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl shadow-sm border border-gray-100 p-5 space-y-4"
        >
          <div>
            <label className="block text-[13px] font-medium text-[#111111] mb-1.5">
              Current Password <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <input
                type={showCurrent ? 'text' : 'password'}
                value={current}
                onChange={(e) => setCurrent(e.target.value)}
                placeholder="Enter your current password"
                className="w-full h-11 pl-3.5 pr-10 rounded-xl border border-[#8B27C9] text-[14px] text-[#111111] placeholder:text-gray-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowCurrent((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8B27C9]"
              >
                {showCurrent ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-[13px] font-medium text-[#111111] mb-1.5">
              New Password <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <input
                type={showNext ? 'text' : 'password'}
                value={nextPass}
                onChange={(e) => setNextPass(e.target.value)}
                placeholder="min. 8 characters"
                className="w-full h-11 pl-3.5 pr-10 rounded-xl border border-[#8B27C9] text-[14px] text-[#111111] placeholder:text-gray-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowNext((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8B27C9]"
              >
                {showNext ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-[13px] font-medium text-[#111111] mb-1.5">
              Confirm Password <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <input
                type={showConfirm ? 'text' : 'password'}
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                placeholder="Confirm password"
                className="w-full h-11 pl-3.5 pr-10 rounded-xl border border-[#8B27C9] text-[14px] text-[#111111] placeholder:text-gray-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowConfirm((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8B27C9]"
              >
                {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {status && (
            <p
              className={`text-xs font-medium ${
                status.includes('success') ? 'text-emerald-600' : 'text-red-500'
              }`}
            >
              {status}
            </p>
          )}

          <button
            type="submit"
            className="w-full h-11 rounded-xl bg-[#8B27C9] text-white font-bold text-[14px] tracking-wide shadow-md shadow-[#8B27C9]/25 hover:bg-[#741DAD]"
          >
            SAVE
          </button>
        </form>
      </div>
    </div>
  );
}

export function NoInternetScreen({
  onBack,
  onTryAgain,
}: {
  onBack: () => void;
  onTryAgain: () => void;
}) {
  return (
    <div className="h-full w-full bg-[#F8F7FA] flex flex-col overflow-hidden">
      <header className="px-4 pt-3 pb-3 flex items-center justify-between shrink-0">
        <BackCircleButton onClick={onBack} />
        <div className="w-9" />
      </header>

      <div className="flex-1 flex flex-col items-center justify-center px-8 text-center pb-20">
        <WifiOff className="w-24 h-24 text-gray-300 mb-5" strokeWidth={1.8} />
        <h2 className="text-[20px] font-bold text-[#111111]">No internet connection</h2>
        <p className="text-[13px] text-gray-500 mt-2 leading-relaxed max-w-[270px]">
          Your internet connection is currently not available, please check or try again.
        </p>

        <button
          type="button"
          onClick={onTryAgain}
          className="w-full max-w-[260px] h-12 mt-6 rounded-full bg-[#8B27C9] text-white font-bold text-[15px] shadow-md shadow-[#8B27C9]/25 hover:bg-[#741DAD] active:scale-[0.98] transition-all"
        >
          Try again
        </button>
      </div>
    </div>
  );
}

export function AboutUsScreen({onBack}: {onBack: () => void}) {
  return (
    <div className="h-full w-full bg-white flex flex-col overflow-hidden">
      <header className="px-4 pt-3 pb-3 flex items-center justify-between border-b border-gray-100 shrink-0">
        <BackCircleButton onClick={onBack} />
        <h1 className="text-[18px] font-bold text-[#111111]">About Us</h1>
        <div className="w-9" />
      </header>
      <div className="flex-1 p-6 space-y-4 overflow-y-auto no-scrollbar">
        <div className="py-4 flex justify-center">
          <FetchyLogo variant="light-bg" size="lg" />
        </div>
        <p className="text-[14px] text-gray-600 leading-relaxed">
          Fetchy Delivery connects local restaurants, grocery markets, fashion boutiques, pharmacies, and flower shops across Kyrgyzstan with fast doorstep courier delivery and convenient carryout pickup.
        </p>
        <div className="bg-[#F8F7FA] rounded-2xl p-4 space-y-2 text-[13px] text-gray-700">
          <div className="font-bold text-[#111111]">Service Hours</div>
          <div>Daily 09:00 – 21:00</div>
          <div className="font-bold text-[#111111] pt-2">Headquarters</div>
          <div>Bishkek, Kyrgyzstan</div>
        </div>
      </div>
    </div>
  );
}

export function LogOutModal({
  onCancel,
  onConfirm,
}: {
  onCancel: () => void;
  onConfirm: () => void;
}) {
  return (
    <div className="absolute inset-0 z-50 bg-black/35 backdrop-blur-[2px] flex items-center justify-center px-8">
      <div className="w-full max-w-[300px] bg-white/95 backdrop-blur-md rounded-3xl p-5 shadow-2xl">
        <h3 className="text-[17px] font-bold text-[#111111]">Log out?</h3>
        <p className="text-[13px] text-gray-600 mt-1.5 leading-relaxed">
          You will need to log in again to use Fetchy Delivery.
        </p>
        <div className="grid grid-cols-2 gap-2.5 mt-5">
          <button
            type="button"
            onClick={onCancel}
            className="h-10 rounded-full bg-gray-200/80 text-[#111111] font-semibold text-[14px] hover:bg-gray-300/80"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="h-10 rounded-full bg-gray-100 text-red-500 font-bold text-[14px] hover:bg-red-50"
          >
            Log Out
          </button>
        </div>
      </div>
    </div>
  );
}

export function SideDrawer({
  open,
  onClose,
  onNavigate,
}: {
  open: boolean;
  onClose: () => void;
  onNavigate: (
    target: 'profile' | 'favorites' | 'order_online' | 'tracker' | 'contact' | 'about'
  ) => void;
}) {
  if (!open) return null;

  const items: Array<{
    key: 'profile' | 'favorites' | 'order_online' | 'tracker' | 'contact' | 'about';
    label: string;
    icon: React.ReactNode;
  }> = [
    {key: 'profile', label: 'Profile', icon: <User className="w-5 h-5" />},
    {key: 'favorites', label: 'Favorites', icon: <Heart className="w-5 h-5" />},
    {key: 'order_online', label: 'Order Online', icon: <ShoppingCart className="w-5 h-5" />},
    {key: 'tracker', label: 'Tracker', icon: <Truck className="w-5 h-5" />},
    {key: 'contact', label: 'Contact', icon: <Phone className="w-5 h-5" />},
    {key: 'about', label: 'About Us', icon: <Users className="w-5 h-5" />},
  ];

  return (
    <div className="absolute inset-0 z-50 flex">
      <div className="w-[74%] h-full bg-white shadow-2xl flex flex-col animate-in slide-in-from-left duration-200">
        {/* Purple Header matching IMG_3227 00:14 */}
        <div className="bg-[#8B27C9] px-5 pt-10 pb-5 flex items-start justify-between">
          <div>
            <div className="text-[22px] font-extrabold text-white leading-tight">Fetchy</div>
            <div className="text-[22px] font-extrabold text-white leading-tight -mt-1">Delivery</div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="text-white/90 hover:text-white p-1"
          >
            <X className="w-6 h-6" strokeWidth={2.5} />
          </button>
        </div>

        <nav className="flex-1 divide-y divide-gray-100 py-2">
          {items.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => {
                onClose();
                onNavigate(item.key);
              }}
              className="w-full px-5 py-3.5 flex items-center gap-4 text-left hover:bg-[#FAF5FF] transition-colors"
            >
              <span className="text-[#8B27C9]">{item.icon}</span>
              <span className="text-[15px] font-semibold text-[#111111]">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="px-5 py-4 border-t border-gray-100 flex items-center gap-2 text-xs text-gray-400">
          <Info className="w-3.5 h-3.5" />
          <span>Fetchy Delivery</span>
        </div>
      </div>

      <button
        type="button"
        aria-label="Dismiss drawer"
        onClick={onClose}
        className="flex-1 bg-black/30 backdrop-blur-[1px]"
      />
    </div>
  );
}
