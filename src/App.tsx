import {useOrders} from './useOrders';
import React, {useEffect, useState} from 'react';
import {
  Bike,
  Globe,
  Heart,
  Home,
  LayoutDashboard,
  Maximize2,
  Minimize2,
  Monitor,
  Search,
  ShoppingCart,
  Smartphone,
  User,
} from 'lucide-react';
import {
  AccountHubScreen,
  AboutUsScreen,
  AddressBookScreen,
  ChangePasswordScreen,
  CustomerSupportScreen,
  LogOutModal,
  NoInternetScreen,
  PaymentMethodsScreen,
  ProfileScreen,
  RatingsScreen,
  SettingsScreen,
  SideDrawer,
} from './components/AccountScreens';
import {
  ForgotPasswordScreen,
  LoginScreen,
  SignUpScreen,
  SplashScreen,
  WelcomeAuthScreen,
} from './components/AuthScreens';

import type {CourierMobTab} from './components/CourierMobileApp';
import {CourierWebsite} from './components/CourierWebsite';
import {
  CategoryProductsScreen,
  FavoritesScreen,
  HomeScreen,
  ProductDetailsScreen,
  SearchScreen,
} from './components/HomeAndCatalog';
import {CarryoutAddressMap, LiveTrackingMap} from './components/MapComponents';
import {
  CartScreen,
  DeliveryCallScreen,
  DeliveryChatScreen,
  OrdersScreen,
  SelectStoreScreen,
  TrackOrderEntryScreen,
} from './components/OrderAndCartScreens';
import {
  INITIAL_CARDS,
  INITIAL_CHAT_MESSAGES,
  INITIAL_ORDERS,
  INITIAL_USER,
  PRODUCTS,
} from './data/catalog';
import {
  AppSettings,
  CartItem,
  ChatMessage,
  MainTab,
  Order,
  OrderMode,
  PaymentCard,
  SavedAddress,
  ScreenRoute,
  UserProfile,
  UserReviewSubmission,
} from './types';

const CourierDashboard = React.lazy(async () => ({
  default: (await import('./components/CourierDashboard')).CourierDashboard,
}));
const CourierMobileApp = React.lazy(async () => ({
  default: (await import('./components/CourierMobileApp')).CourierMobileApp,
}));

function usePersistentState<T>(key: string, fallback: T): [T, React.Dispatch<React.SetStateAction<T>>] {
  const [state, setState] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : fallback;
    } catch {
      return fallback;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [key, state]);

  return [state, setState];
}

const QUICK_JUMP_SCREENS: Array<{label: string; route: ScreenRoute}> = [
  {label: 'Home', route: {name: 'main', tab: 'home'}},
  {label: 'Welcome Auth', route: {name: 'welcome'}},
  {label: 'Sign Up', route: {name: 'signup'}},
  {label: 'Login', route: {name: 'login'}},
  {label: 'Forgot Password', route: {name: 'forgot_password'}},
  {label: 'Food Menu', route: {name: 'category', categoryId: 'food'}},
  {label: 'Product Details', route: {name: 'details', productId: 'casual-sneakers'}},
  {label: 'Cart', route: {name: 'cart'}},
  {label: 'Orders', route: {name: 'main', tab: 'orders'}},
  {label: 'Select Store', route: {name: 'select_store'}},
  {label: 'Map Picker', route: {name: 'map_picker'}},
  {label: 'Track Entry', route: {name: 'track_entry'}},
  {label: 'Live Map', route: {name: 'track_live'}},
  {label: 'Delivery Chat', route: {name: 'delivery_chat'}},
  {label: 'Delivery Call', route: {name: 'delivery_call'}},
  {label: 'Account', route: {name: 'main', tab: 'account'}},
  {label: 'No Internet', route: {name: 'no_internet'}},
];

export default function App() {
  const [routeStack, setRouteStack] = useState<ScreenRoute[]>([{name: 'main', tab: 'home'}]);
  const [orderMode, setOrderMode] = usePersistentState<OrderMode>('fetchy_mode', 'delivery');
  const [user, setUser] = usePersistentState<UserProfile>('fetchy_user', INITIAL_USER);
  const [cart, setCart] = usePersistentState<CartItem[]>('fetchy_cart', []);
  const [favoriteIds, setFavoriteIds] = usePersistentState<string[]>('fetchy_favorites', [
    'ma-si-48',
    'samder-burger',
    'pepperoni-pizza',
    'breakfast-box',
  ]);
  const [orders, setOrders] = useOrders(INITIAL_ORDERS);
  const [addresses, setAddresses] = usePersistentState<SavedAddress[]>('fetchy_addresses', []);
  const [cards, setCards] = usePersistentState<PaymentCard[]>('fetchy_cards', INITIAL_CARDS);
  const [reviews, setReviews] = usePersistentState<UserReviewSubmission[]>('fetchy_reviews', []);
  const [recentSearches, setRecentSearches] = usePersistentState<string[]>('fetchy_searches', []);
  const [settings, setSettings] = usePersistentState<AppSettings>('fetchy_settings', {
    pushNotifications: true,
    emailUpdates: false,
    smsNotifications: false,
    locationAccess: true,
    language: 'English',
  });
  const [chatMessages, setChatMessages] = usePersistentState<ChatMessage[]>(
    'fetchy_chat',
    INITIAL_CHAT_MESSAGES
  );

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [expandedDesktop, setExpandedDesktop] = useState(false);
  const [workspaceMode, setWorkspaceMode] = useState<
    'website' | 'dashboard' | 'courier_app' | 'mobile_app'
  >('website');
  const [courierMobTab, setCourierMobTab] = useState<CourierMobTab>('shift');
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [courierName, setCourierName] = usePersistentState<string>('fetchy_courier_name', 'Азамат');
  const [courierCity, setCourierCity] = usePersistentState<string>('fetchy_courier_city', 'Бишкек');
  const [courierVehicle, setCourierVehicle] = usePersistentState<'foot' | 'bike' | 'car'>(
    'fetchy_courier_vehicle',
    'bike'
  );
  const [pendingPromo, setPendingPromo] = useState<string | null>(null);

  const currentRoute = routeStack[routeStack.length - 1];
  const pendingOrdersCount = orders.filter((o) => o.stepIndex < 4).length;

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2200);
  };

  const pushRoute = (next: ScreenRoute) => {
    setRouteStack((prev) => [...prev, next]);
  };

  const replaceRoot = (next: ScreenRoute) => {
    setRouteStack([next]);
  };

  const popRoute = () => {
    setRouteStack((prev) => (prev.length > 1 ? prev.slice(0, -1) : [{name: 'main', tab: 'home'}]));
  };

  const switchMainTab = (tab: MainTab) => {
    setRouteStack([{name: 'main', tab}]);
  };

  const completeAuthSplash = (nextUser?: Partial<UserProfile>) => {
    if (nextUser) {
      setUser((prev) => ({...prev, ...nextUser}));
    }
    setRouteStack([{name: 'splash'}]);
    setTimeout(() => {
      setRouteStack([{name: 'main', tab: 'home'}]);
    }, 900);
  };

  const addToCart = (productId: string, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.productId === productId);
      if (existing) {
        return prev.map((item) =>
          item.productId === productId ? {...item, quantity: item.quantity + quantity} : item
        );
      }
      return [...prev, {productId, quantity}];
    });
    const prod = PRODUCTS.find((p) => p.id === productId);
    notify(`${prod?.name || 'Item'} added to cart`);
  };

  const updateCartQty = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId ? {...item, quantity: item.quantity + delta} : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const toggleFavorite = (productId: string) => {
    setFavoriteIds((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const placeOrder = (discountSom = 0, deliveryFee = 0) => {
    if (cart.length === 0) return;
    const snapshots = cart
      .map((entry) => {
        const prod = PRODUCTS.find((p) => p.id === entry.productId);
        if (!prod) return null;
        return {
          productId: prod.id,
          name: prod.name,
          shortDesc: prod.shortDesc,
          price: prod.price,
          quantity: entry.quantity,
          image: prod.image,
          illustrationKey: prod.illustrationKey,
        };
      })
      .filter(Boolean) as Order['items'];

    const subtotal = snapshots.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const total = Math.max(0, subtotal + deliveryFee - discountSom);
    const now = new Date();
    const label = now.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }) +
      ' at ' +
      now.toLocaleTimeString('en-US', {hour: 'numeric', minute: '2-digit'});

    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      trackingCode: `FD-${Math.floor(10000 + Math.random() * 90000)}`,
      status: 'Pending',
      createdAtLabel: label,
      items: snapshots,
      total,
      mode: orderMode,
      addressLabel: addresses[0]?.houseAddress || 'Bishkek, Kyrgyzstan',
      stepIndex: 0,
    };

    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const activeOrder: Order =
    (currentRoute.name === 'track_live' && currentRoute.orderId
      ? orders.find((o) => o.id === currentRoute.orderId)
      : orders[0]) || INITIAL_ORDERS[0];

  const showBottomTabBar =
    currentRoute.name === 'main' ||
    currentRoute.name === 'category' ||
    currentRoute.name === 'details' ||
    currentRoute.name === 'select_store' ||
    currentRoute.name === 'map_picker' ||
    currentRoute.name === 'profile' ||
    currentRoute.name === 'ratings' ||
    currentRoute.name === 'address_book' ||
    currentRoute.name === 'payment_methods' ||
    currentRoute.name === 'settings' ||
    currentRoute.name === 'customer_support' ||
    currentRoute.name === 'change_password' ||
    currentRoute.name === 'no_internet';

  const activeTab: MainTab =
    currentRoute.name === 'main'
      ? currentRoute.tab
      : currentRoute.name === 'profile' ||
          currentRoute.name === 'ratings' ||
          currentRoute.name === 'address_book' ||
          currentRoute.name === 'payment_methods' ||
          currentRoute.name === 'settings' ||
          currentRoute.name === 'customer_support' ||
          currentRoute.name === 'change_password' ||
          currentRoute.name === 'no_internet'
        ? 'account'
        : 'home';

  const renderScreen = () => {
    switch (currentRoute.name) {
      case 'splash':
        return <SplashScreen />;

      case 'welcome':
        return (
          <WelcomeAuthScreen
            onGoogle={() => completeAuthSplash()}
            onFacebook={() => completeAuthSplash()}
            onApple={() => completeAuthSplash()}
            onGoSignUp={() => pushRoute({name: 'signup'})}
            onGoLogin={() => pushRoute({name: 'login'})}
          />
        );

      case 'signup':
        return (
          <SignUpScreen
            onBack={popRoute}
            onSignUp={(name, email) => completeAuthSplash({name, email})}
            onGoLogin={() => replaceRoot({name: 'login'})}
          />
        );

      case 'login':
        return (
          <LoginScreen
            onBack={popRoute}
            onLogin={(email) => completeAuthSplash({email})}
            onForgotPassword={() => pushRoute({name: 'forgot_password'})}
            onGoSignUp={() => pushRoute({name: 'signup'})}
          />
        );

      case 'forgot_password':
        return <ForgotPasswordScreen onBackToLogin={popRoute} />;

      case 'main':
        if (currentRoute.tab === 'home') {
          return (
            <HomeScreen
              orderMode={orderMode}
              cartCount={cartCount}
              favoriteIds={favoriteIds}
              activeOrder={orders.find((o) => o.stepIndex < 4)}
              onOpenActiveOrder={(orderId) => pushRoute({name: 'track_live', orderId})}
              onOpenDrawer={() => setDrawerOpen(true)}
              onOpenCart={() => pushRoute({name: 'cart'})}
              onSelectDeliveryMode={() => {
                setOrderMode('delivery');
                pushRoute({name: 'select_store'});
              }}
              onSelectCarryoutMode={() => {
                setOrderMode('carryout');
                pushRoute({name: 'map_picker'});
              }}
              onOpenTracker={() => pushRoute({name: 'track_entry'})}
              onSelectPromo={(promoId) => {
                if (promoId === 'sushi-discount') {
                  setPendingPromo('SUSHI20');
                  notify('Promo SUSHI20 (-20%) ready in cart');
                  pushRoute({name: 'category', categoryId: 'food'});
                } else if (promoId === 'groceries-fast') {
                  pushRoute({name: 'category', categoryId: 'groceries'});
                } else {
                  setPendingPromo('FETCHY10');
                  notify('Free delivery from 1500 som');
                  pushRoute({name: 'cart'});
                }
              }}
              onOpenSearch={() => switchMainTab('search')}
              onOpenCategory={(categoryId) => pushRoute({name: 'category', categoryId})}
              onOpenProduct={(productId) => pushRoute({name: 'details', productId})}
              onToggleFavorite={toggleFavorite}
            />
          );
        }
        if (currentRoute.tab === 'search') {
          return (
            <SearchScreen
              recentSearches={recentSearches}
              onBack={() => switchMainTab('home')}
              onSelectSearchTerm={(term) =>
                setRecentSearches((prev) => [term, ...prev.filter((t) => t !== term)].slice(0, 6))
              }
              onOpenProduct={(productId) => pushRoute({name: 'details', productId})}
              onQuickAdd={(productId) => addToCart(productId, 1)}
            />
          );
        }
        if (currentRoute.tab === 'favorites') {
          return (
            <FavoritesScreen
              favoriteIds={favoriteIds}
              onBack={() => switchMainTab('home')}
              onOpenProduct={(productId) => pushRoute({name: 'details', productId})}
            />
          );
        }
        if (currentRoute.tab === 'orders') {
          return (
            <OrdersScreen
              orders={orders}
              onStartOrder={() => switchMainTab('home')}
              onTrackOrder={(orderId) => pushRoute({name: 'track_live', orderId})}
              onReorder={(order) => {
                order.items.forEach((item) => addToCart(item.productId, item.quantity));
                pushRoute({name: 'cart'});
              }}
            />
          );
        }
        return (
          <AccountHubScreen
            user={user}
            onOpenProfile={() => pushRoute({name: 'profile'})}
            onOpenOrders={() => switchMainTab('orders')}
            onOpenRatings={() => pushRoute({name: 'ratings'})}
            onOpenAddressBook={() => pushRoute({name: 'address_book'})}
            onOpenPayments={() => pushRoute({name: 'payment_methods'})}
            onOpenSettings={() => pushRoute({name: 'settings'})}
            onOpenSupport={() => pushRoute({name: 'customer_support'})}
            onOpenChangePassword={() => pushRoute({name: 'change_password'})}
            onOpenNoInternet={() => pushRoute({name: 'no_internet'})}
            onRequestLogout={() => setShowLogoutModal(true)}
          />
        );

      case 'category':
        return (
          <CategoryProductsScreen
            categoryId={currentRoute.categoryId}
            onBack={popRoute}
            onOpenProduct={(productId) => pushRoute({name: 'details', productId})}
            onQuickAdd={(productId) => addToCart(productId, 1)}
          />
        );

      case 'details': {
        const product = PRODUCTS.find((p) => p.id === currentRoute.productId) || PRODUCTS[0];
        return (
          <ProductDetailsScreen
            product={product}
            isFavorite={favoriteIds.includes(product.id)}
            onBack={popRoute}
            onToggleFavorite={() => toggleFavorite(product.id)}
            onAddToCart={(qty) => {
              addToCart(product.id, qty);
              popRoute();
            }}
          />
        );
      }

      case 'cart': {
        const defaultCard = cards.find((c) => c.isDefault) || cards[0];
        return (
          <CartScreen
            cart={cart}
            orderMode={orderMode}
            addressLabel={addresses[0]?.houseAddress || 'Bishkek, Kyrgyzstan'}
            paymentLabel={
              defaultCard ? `${defaultCard.brand} •••• ${defaultCard.last4}` : 'Visa •••• 1234'
            }
            initialPromo={pendingPromo}
            onBack={popRoute}
            onUpdateQty={updateCartQty}
            onPlaceOrder={(discountSom, deliveryFee) => {
              placeOrder(discountSom, deliveryFee);
              setPendingPromo(null);
            }}
            onBrowseItems={() => replaceRoot({name: 'main', tab: 'home'})}
            onTrackPlacedOrder={() => pushRoute({name: 'track_live'})}
          />
        );
      }

      case 'select_store':
        return (
          <SelectStoreScreen
            prefillStreet={currentRoute.prefillStreet}
            prefillCity={currentRoute.prefillCity}
            onBack={popRoute}
            onSaveAddress={(addr) => {
              setAddresses((prev) => [{...addr, id: `addr-${Date.now()}`}, ...prev]);
              notify('Delivery address saved');
              replaceRoot({name: 'main', tab: 'home'});
            }}
          />
        );

      case 'map_picker':
        return (
          <CarryoutAddressMap
            onBack={popRoute}
            onConfirm={(city, street) => {
              pushRoute({
                name: 'select_store',
                prefillCity: city,
                prefillStreet: `${city}, ${street}, Kyrgyzstan`,
              });
            }}
          />
        );

      case 'track_entry':
        return (
          <TrackOrderEntryScreen
            defaultCode={orders[0]?.trackingCode || 'FD-48291'}
            onBack={popRoute}
            onTrack={(code) => {
              const found = orders.find(
                (o) => o.trackingCode.toLowerCase() === code.toLowerCase()
              );
              pushRoute({name: 'track_live', orderId: found?.id || orders[0]?.id});
            }}
          />
        );

      case 'track_live':
        return (
          <LiveTrackingMap
            order={activeOrder}
            courierName={courierName}
            onBack={popRoute}
            onOpenCall={() => pushRoute({name: 'delivery_call'})}
            onOpenChat={() => pushRoute({name: 'delivery_chat'})}
            onOpenRatings={() => pushRoute({name: 'ratings'})}
            onAdvanceStep={(stepIndex) => {
              setOrders((prev) =>
                prev.map((o) =>
                  o.id === activeOrder.id
                    ? {
                        ...o,
                        stepIndex,
                        status: stepIndex >= 4 ? 'Delivered' : stepIndex >= 3 ? 'Shipped' : 'Confirmed',
                      }
                    : o
                )
              );
            }}
          />
        );

      case 'delivery_chat':
        return (
          <DeliveryChatScreen
            messages={chatMessages}
            onBack={popRoute}
            onOpenCall={() => pushRoute({name: 'delivery_call'})}
            onSendMessage={(text) => {
              const now = new Date();
              const time = `${String(now.getHours()).padStart(2, '0')}.${String(
                now.getMinutes()
              ).padStart(2, '0')}`;
              const userMsg: ChatMessage = {
                id: `m-${Date.now()}`,
                sender: 'user',
                text,
                time,
              };
              setChatMessages((prev) => [...prev, userMsg]);
              setTimeout(() => {
                setChatMessages((prev) => [
                  ...prev,
                  {
                    id: `m-${Date.now() + 1}`,
                    sender: 'courier',
                    text: 'Got it, I am 5 minutes away from your gate!',
                    time,
                  },
                ]);
              }, 700);
            }}
          />
        );

      case 'delivery_call':
        return (
          <DeliveryCallScreen
            courierName={courierName}
            onBack={popRoute}
            onOpenChat={() => pushRoute({name: 'delivery_chat'})}
          />
        );

      case 'profile':
        return (
          <ProfileScreen
            user={user}
            onBack={popRoute}
            onSave={(updated) => {
              setUser(updated);
              notify('Profile saved');
              popRoute();
            }}
          />
        );

      case 'ratings':
        return (
          <RatingsScreen
            reviews={reviews}
            onBack={popRoute}
            onSubmitReview={(rating, feedback) => {
              setReviews((prev) => [
                {
                  id: `rev-${Date.now()}`,
                  rating,
                  feedback,
                  createdAt: 'Just now',
                },
                ...prev,
              ]);
              notify('Thank you for your review!');
              popRoute();
            }}
          />
        );

      case 'address_book':
        return (
          <AddressBookScreen
            addresses={addresses}
            onBack={popRoute}
            onAddNew={() => pushRoute({name: 'select_store'})}
            onDeleteAddress={(id) =>
              setAddresses((prev) => prev.filter((addr) => addr.id !== id))
            }
          />
        );

      case 'payment_methods':
        return (
          <PaymentMethodsScreen
            cards={cards}
            onBack={popRoute}
            onAddCard={(card) => {
              setCards((prev) => [...prev, {...card, id: `card-${Date.now()}`}]);
              notify('Card added');
            }}
            onSetDefault={(id) =>
              setCards((prev) => prev.map((c) => ({...c, isDefault: c.id === id})))
            }
          />
        );

      case 'settings':
        return (
          <SettingsScreen
            settings={settings}
            onBack={popRoute}
            onUpdateSettings={setSettings}
            onOpenSupport={() => pushRoute({name: 'customer_support'})}
          />
        );

      case 'customer_support':
        return (
          <CustomerSupportScreen
            onBack={popRoute}
            onOpenTracker={() => pushRoute({name: 'track_entry'})}
            onOpenChat={() => pushRoute({name: 'delivery_chat'})}
          />
        );

      case 'change_password':
        return (
          <ChangePasswordScreen
            onBack={popRoute}
            onSavePassword={() => {
              notify('Password changed');
              popRoute();
            }}
          />
        );

      case 'no_internet':
        return (
          <NoInternetScreen
            onBack={popRoute}
            onTryAgain={() => {
              notify('Connection restored');
              popRoute();
            }}
          />
        );

      case 'about':
        return <AboutUsScreen onBack={popRoute} />;
    }
  };

  return (
    <div className="min-h-dvh w-full bg-[#F1ECF7] flex flex-col">
      {workspaceMode !== 'dashboard' && (
      <div className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-purple-100 px-3 sm:px-6 h-12 flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-1 bg-[#F3EFF8] p-1 rounded-xl overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={() => setWorkspaceMode('website')}
            className={`px-3 py-1.5 rounded-lg text-[12px] font-bold flex items-center gap-1.5 whitespace-nowrap transition-colors ${
              workspaceMode === 'website'
                ? 'bg-[#8B27C9] text-white shadow-sm'
                : 'text-gray-600 hover:text-[#111111]'
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            <span>Сайт (Курьерам)</span>
          </button>
          <button
            type="button"
            onClick={() => setWorkspaceMode('dashboard')}
            className="px-3 py-1.5 rounded-lg text-[12px] font-bold flex items-center gap-1.5 whitespace-nowrap transition-colors text-gray-600 hover:text-[#111111]"
          >
            <LayoutDashboard className="w-3.5 h-3.5" />
            <span>
              Админ-панель курьера{pendingOrdersCount > 0 ? ` (${pendingOrdersCount})` : ''}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setWorkspaceMode('courier_app')}
            className={`px-3 py-1.5 rounded-lg text-[12px] font-bold flex items-center gap-1.5 whitespace-nowrap transition-colors ${
              workspaceMode === 'courier_app'
                ? 'bg-[#129642] text-white shadow-sm'
                : 'text-gray-600 hover:text-[#111111]'
            }`}
          >
            <Bike className="w-3.5 h-3.5" />
            <span>
              Приложение курьера{pendingOrdersCount > 0 ? ` (${pendingOrdersCount})` : ''}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setWorkspaceMode('mobile_app')}
            className={`px-3 py-1.5 rounded-lg text-[12px] font-bold flex items-center gap-1.5 whitespace-nowrap transition-colors ${
              workspaceMode === 'mobile_app'
                ? 'bg-[#111111] text-white shadow-sm'
                : 'text-gray-600 hover:text-[#111111]'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>Клиент (Fetchy)</span>
          </button>
        </div>

        {workspaceMode === 'website' && (
          <div className="hidden md:flex items-center gap-1 bg-[#F3EFF8] p-1 rounded-xl shrink-0">
            <button
              type="button"
              onClick={() => setPreviewDevice('desktop')}
              className={`px-2.5 py-1 rounded-lg text-[12px] font-semibold flex items-center gap-1 transition-colors ${
                previewDevice === 'desktop'
                  ? 'bg-white text-[#111111] shadow-sm'
                  : 'text-gray-500 hover:text-[#111111]'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              <span>Desktop</span>
            </button>
            <button
              type="button"
              onClick={() => setPreviewDevice('mobile')}
              className={`px-2.5 py-1 rounded-lg text-[12px] font-semibold flex items-center gap-1 transition-colors ${
                previewDevice === 'mobile'
                  ? 'bg-white text-[#111111] shadow-sm'
                  : 'text-gray-500 hover:text-[#111111]'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>Моб. версия</span>
            </button>
          </div>
        )}
      </div>

      )}

      {workspaceMode === 'website' ? (
        <div className="flex-1 w-full overflow-y-auto">
          <CourierWebsite
            onOpenDashboard={() => setWorkspaceMode('dashboard')}
            onRegisterCourier={(name, city, veh) => {
              setCourierName(name);
              setCourierCity(city);
              if (veh) setCourierVehicle(veh);
            }}
            forceMobilePreview={previewDevice === 'mobile'}
          />
        </div>
      ) : workspaceMode === 'dashboard' ? (
        <div className="h-dvh w-full overflow-hidden">
          <React.Suspense fallback={<p role="status">Загрузка кабинета…</p>}>
            <CourierDashboard
              courierName={courierName}
              courierCity={courierCity}
              vehicle={courierVehicle}
              setVehicle={setCourierVehicle}
              customerOrders={orders}
              customerChatMessages={chatMessages}
              onSendCustomerChat={(text) => {
                const now = new Date();
                const time = `${String(now.getHours()).padStart(2, '0')}.${String(
                  now.getMinutes()
                ).padStart(2, '0')}`;
                setChatMessages((prev) => [
                  ...prev,
                  {
                    id: `m-${Date.now()}`,
                    sender: 'courier',
                    text,
                    time,
                  },
                ]);
              }}
              onAdvanceCustomerOrder={(orderId, stepIndex) => {
                setOrders((prev) =>
                  prev.map((o) =>
                    o.id === orderId
                      ? {
                          ...o,
                          stepIndex,
                          status:
                            stepIndex >= 4
                              ? 'Delivered'
                              : stepIndex >= 3
                                ? 'Shipped'
                                : 'Confirmed',
                        }
                      : o
                  )
                );
              }}
              onOpenWebsite={() => setWorkspaceMode('website')}
              forceMobilePreview={previewDevice === 'mobile'}
            />
          </React.Suspense>
        </div>
      ) : workspaceMode === 'courier_app' ? (
        <div className="flex-1 w-full flex flex-col lg:flex-row items-center justify-center lg:gap-10 lg:p-6">
          <div className="relative bg-white overflow-hidden flex flex-col w-full h-[calc(100dvh-48px)] md:w-[402px] md:h-[820px] md:max-h-[88dvh] md:rounded-[48px] md:border-[10px] md:border-[#1A1822] md:shadow-[0_25px_70px_rgba(16,80,45,0.22)]">
            <div className="hidden md:flex items-center justify-between px-7 pt-2.5 pb-1.5 bg-white z-30 shrink-0 select-none">
              <div className="w-10" />
              <div className="w-28 h-[26px] rounded-full bg-black mx-auto flex items-center justify-end pr-2.5">
                <div className="w-2.5 h-2.5 rounded-full bg-[#1C1B29] ring-1 ring-white/10" />
              </div>
              <div className="w-10" />
            </div>

            <main className="flex-1 relative overflow-hidden">
              <React.Suspense fallback={<p role="status">Загрузка кабинета…</p>}>
            <CourierMobileApp
                  courierName={courierName}
                  courierCity={courierCity}
                  vehicle={courierVehicle}
                  onChangeVehicle={setCourierVehicle}
                  customerOrders={orders}
                  customerChatMessages={chatMessages}
                  activeTab={courierMobTab}
                  onTabChange={setCourierMobTab}
                  onSendCustomerChat={(text) => {
                    const now = new Date();
                    const time = `${String(now.getHours()).padStart(2, '0')}.${String(
                      now.getMinutes()
                    ).padStart(2, '0')}`;
                    setChatMessages((prev) => [
                      ...prev,
                      {
                        id: `m-${Date.now()}`,
                        sender: 'courier',
                        text,
                        time,
                      },
                    ]);
                  }}
                  onAdvanceCustomerOrder={(orderId, stepIndex) => {
                    setOrders((prev) =>
                      prev.map((o) =>
                        o.id === orderId
                          ? {
                              ...o,
                              stepIndex,
                              status:
                                stepIndex >= 4
                                  ? 'Delivered'
                                  : stepIndex >= 3
                                    ? 'Shipped'
                                    : 'Confirmed',
                            }
                          : o
                      )
                    );
                  }}
                  onOpenDashboard={() => setWorkspaceMode('dashboard')}
                  onOpenCustomerApp={() => setWorkspaceMode('mobile_app')}
                />
          </React.Suspense>
            </main>
          </div>

          <aside className="hidden lg:flex flex-col w-[340px] bg-white rounded-3xl p-6 shadow-sm border border-emerald-100 gap-4">
            <div>
              <h2 className="text-[18px] font-extrabold text-[#111111]">
                Fetchy <span className="text-[#16C458]">Courier App</span>
              </h2>
              <p className="text-[12px] text-gray-500 mt-0.5">
                {courierName} · {courierCity} · {pendingOrdersCount} активн. заказов
              </p>
            </div>

            <div className="border-t border-gray-100 pt-3">
              <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-2.5">
                Экраны курьера
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                {(
                  [
                    {id: 'shift', label: 'Смена и оффер'},
                    {id: 'map', label: 'Навигатор'},
                    {id: 'orders', label: 'Мои заказы'},
                    {id: 'wallet', label: 'Доход и вывод'},
                    {id: 'profile', label: 'Профиль курьера'},
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setCourierMobTab(item.id)}
                    className={`px-3 py-2 rounded-xl text-left text-[12px] font-semibold transition-colors ${
                      courierMobTab === item.id
                        ? 'bg-[#16C458] text-white'
                        : 'bg-[#F6F8F7] text-gray-700 hover:bg-[#E9FBEF] hover:text-[#129642]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-gray-100 pt-3 space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
                Синхронизация с экосистемой
              </p>
              <p className="text-[12px] text-gray-500 leading-relaxed">
                Статусы доставки и чат с клиентом мгновенно отражаются на карте отслеживания в приложении клиента Fetchy.
              </p>
              <button
                type="button"
                onClick={() => setWorkspaceMode('mobile_app')}
                className="w-full py-2.5 rounded-xl bg-[#F3E8FA] text-[#8B27C9] text-[12px] font-bold hover:bg-[#EAD8F6] transition-colors"
              >
                Проверить у клиента (Fetchy) →
              </button>
            </div>
          </aside>
        </div>
      ) : (
        <div className="flex-1 w-full flex flex-col lg:flex-row items-center justify-center lg:gap-10 lg:p-6">
          {/* Mobile Device Viewport (edge-to-edge on mobile, realistic iPhone shell on desktop) */}
          <div
            className={`relative bg-white overflow-hidden flex flex-col transition-all duration-300 ${
              expandedDesktop
                ? 'w-full h-[calc(100dvh-48px)] lg:w-[92vw] lg:max-w-[960px] lg:h-[86dvh] lg:rounded-[32px] lg:shadow-2xl lg:border lg:border-purple-200'
                : 'w-full h-[calc(100dvh-48px)] md:w-[402px] md:h-[820px] md:max-h-[88dvh] md:rounded-[48px] md:border-[10px] md:border-[#1A1822] md:shadow-[0_25px_70px_rgba(40,12,70,0.28)]'
            }`}
          >
        {/* iOS Status Bar (visible on desktop simulator frame) */}
        {!expandedDesktop && (
          <div className="hidden md:flex items-center justify-between px-7 pt-2.5 pb-1.5 bg-transparent z-30 shrink-0 select-none relative">
            <span className="text-[13px] font-bold tracking-tight text-current">
              {currentRoute.name === 'main' && currentRoute.tab === 'home' ? '' : ''}
            </span>
            {/* Dynamic Island */}
            <div className="w-28 h-[26px] rounded-full bg-black mx-auto flex items-center justify-end pr-2.5">
              <div className="w-2.5 h-2.5 rounded-full bg-[#1C1B29] ring-1 ring-white/10" />
            </div>
            <div className="w-10" />
          </div>
        )}

        {/* Active Screen */}
        <main className="flex-1 relative overflow-hidden">{renderScreen()}</main>

        {/* Floating iOS-Style Bottom Tab Bar matching IMG_3226–IMG_3231 */}
        {showBottomTabBar && (
          <nav
            aria-label="Bottom navigation"
            className="absolute bottom-3 left-3 right-3 z-40 bg-white/92 backdrop-blur-md border border-gray-200/80 rounded-[28px] shadow-[0_8px_28px_rgba(0,0,0,0.1)] px-2 py-1.5 grid grid-cols-5 items-center"
          >
            {(
              [
                {id: 'home', label: 'Home', icon: Home},
                {id: 'search', label: 'Search', icon: Search},
                {id: 'favorites', label: 'Favorites', icon: Heart},
                {id: 'orders', label: 'Orders', icon: ShoppingCart},
                {id: 'account', label: 'Account', icon: User},
              ] as const
            ).map(({id, label, icon: Icon}) => {
              const isActive = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => switchMainTab(id)}
                  className={`flex flex-col items-center justify-center py-1 rounded-2xl transition-colors ${
                    isActive
                      ? 'bg-[#EEF5FF] text-[#1D74F5]'
                      : 'text-[#111111]/80 hover:text-[#8B27C9]'
                  }`}
                >
                  <Icon
                    className={`w-[20px] h-[20px] ${
                      isActive ? 'fill-[#1D74F5]/15 stroke-[#1D74F5]' : ''
                    }`}
                    strokeWidth={2}
                  />
                  <span className="text-[10px] font-semibold mt-0.5 tracking-tight">{label}</span>
                </button>
              );
            })}
          </nav>
        )}

        {/* Side Drawer Overlay */}
        <SideDrawer
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          onNavigate={(target) => {
            if (target === 'profile') pushRoute({name: 'profile'});
            if (target === 'favorites') switchMainTab('favorites');
            if (target === 'order_online') switchMainTab('home');
            if (target === 'tracker') pushRoute({name: 'track_entry'});
            if (target === 'contact') pushRoute({name: 'customer_support'});
            if (target === 'about') pushRoute({name: 'about'});
          }}
        />

        {/* Log Out Confirmation Modal */}
        {showLogoutModal && (
          <LogOutModal
            onCancel={() => setShowLogoutModal(false)}
            onConfirm={() => {
              setShowLogoutModal(false);
              replaceRoot({name: 'welcome'});
            }}
          />
        )}

        {/* Subtle Feedback Toast */}
        {toast && (
          <div className="absolute top-14 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-[#111111]/90 text-white text-[12px] font-semibold shadow-lg whitespace-nowrap pointer-events-none">
            {toast}
          </div>
        )}
      </div>

      {/* Desktop Companion Quick-Screen Inspector (hidden on mobile viewports) */}
      <aside className="hidden lg:flex flex-col w-[340px] bg-white rounded-3xl p-6 shadow-sm border border-purple-100/80 gap-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-[18px] font-extrabold text-[#111111]">
              Fetchy <span className="text-[#8B27C9]">Delivery</span>
            </h2>
            <p className="text-[12px] text-gray-500 mt-0.5">
              Interactive app replica · {orders.length} orders · {cartCount} in cart
            </p>
          </div>
          <button
            type="button"
            onClick={() => setExpandedDesktop((v) => !v)}
            aria-label="Toggle viewport size"
            className="w-9 h-9 rounded-xl bg-[#F3E8FA] text-[#8B27C9] flex items-center justify-center hover:bg-[#EAD8F6] transition-colors"
            title={expandedDesktop ? 'Switch to iPhone Frame' : 'Expand Viewport'}
          >
            {expandedDesktop ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>

        <div className="border-t border-gray-100 pt-3">
          <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-2.5">
            Jump to Screen
          </p>
          <div className="grid grid-cols-2 gap-1.5">
            {QUICK_JUMP_SCREENS.map((item) => {
              const isCurrent =
                currentRoute.name === item.route.name &&
                (currentRoute.name !== 'main' ||
                  (item.route.name === 'main' && currentRoute.tab === item.route.tab));
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => setRouteStack([item.route])}
                  className={`px-3 py-2 rounded-xl text-left text-[12px] font-semibold transition-colors ${
                    isCurrent
                      ? 'bg-[#8B27C9] text-white'
                      : 'bg-[#F8F7FA] text-gray-700 hover:bg-[#EAD8F6]/60 hover:text-[#8B27C9]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </aside>
        </div>
      )}
    </div>
  );
}
