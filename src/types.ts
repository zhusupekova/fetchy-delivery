export type CategoryId = 'food' | 'groceries' | 'clothes' | 'pharmacy' | 'flowers';

export type OrderMode = 'delivery' | 'carryout';

export type MainTab = 'home' | 'search' | 'favorites' | 'orders' | 'account';

export type ScreenRoute =
  | {name: 'splash'}
  | {name: 'welcome'}
  | {name: 'signup'}
  | {name: 'login'}
  | {name: 'forgot_password'}
  | {name: 'main'; tab: MainTab}
  | {name: 'category'; categoryId: CategoryId}
  | {name: 'details'; productId: string}
  | {name: 'cart'}
  | {name: 'select_store'; prefillStreet?: string; prefillCity?: string}
  | {name: 'map_picker'}
  | {name: 'track_entry'}
  | {name: 'track_live'; orderId?: string}
  | {name: 'delivery_chat'}
  | {name: 'delivery_call'}
  | {name: 'profile'}
  | {name: 'ratings'}
  | {name: 'address_book'}
  | {name: 'payment_methods'}
  | {name: 'settings'}
  | {name: 'customer_support'}
  | {name: 'change_password'}
  | {name: 'no_internet'}
  | {name: 'about'};

export interface ProductReview {
  id: string;
  author: string;
  rating: number;
  comment: string;
}

export interface Product {
  id: string;
  categoryId: CategoryId;
  name: string;
  shortDesc: string;
  fullDesc: string;
  price: number;
  image?: string;
  illustrationKey?:
    | 'pizza'
    | 'pasta'
    | 'nuggets'
    | 'breakfast'
    | 'fruit'
    | 'veggie'
    | 'snack'
    | 'bag'
    | 'dress'
    | 'hoodie'
    | 'firstaid'
    | 'vitamins'
    | 'sanitizer'
    | 'roses'
    | 'chocolate';
  rating: number;
  reviewCount: number;
  popular?: boolean;
  reviews: ProductReview[];
}

export interface CategoryInfo {
  id: CategoryId;
  title: string;
  image?: string;
  illustrationKey?: 'pharmacy_banner' | 'flowers_banner';
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface OrderItemSnapshot {
  productId: string;
  name: string;
  shortDesc: string;
  price: number;
  quantity: number;
  image?: string;
  illustrationKey?: Product['illustrationKey'];
}

export interface Order {
  id: string;
  trackingCode: string;
  status: 'Pending' | 'Confirmed' | 'Shipped' | 'Delivered';
  createdAtLabel: string;
  items: OrderItemSnapshot[];
  total: number;
  mode: OrderMode;
  addressLabel?: string;
  stepIndex: number; // 0..4
}

export interface SavedAddress {
  id: string;
  houseAddress: string;
  city: string;
  streetNumber: string;
  unit?: string;
  instructions?: string;
}

export interface PaymentCard {
  id: string;
  brand: 'Visa' | 'MasterCard';
  last4: string;
  holder: string;
  isDefault?: boolean;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  avatarUrl?: string;
}

export interface AppSettings {
  pushNotifications: boolean;
  emailUpdates: boolean;
  smsNotifications: boolean;
  locationAccess: boolean;
  language: 'English' | 'Русский' | 'Кыргызча';
}

export interface ChatMessage {
  id: string;
  sender: 'courier' | 'user';
  text: string;
  time: string;
}

export interface UserReviewSubmission {
  id: string;
  rating: number;
  feedback: string;
  createdAt: string;
}
