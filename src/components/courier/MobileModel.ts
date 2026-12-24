export type CourierMobTab = 'shift' | 'map' | 'orders' | 'wallet' | 'profile';

export interface CourierOrderRow {
  id: string;
  status: 'В работе' | 'Доставлен' | 'Отменен';
  address: string;
  amount: number;
  date: string;
  customer?: string;
  itemsSummary?: string;
}

export interface TransactionRow {
  dateTime: string;
  type: 'Оплата заказа' | 'Чаевые' | 'Выплата' | 'Бонус';
  orderId: string;
  amount: number;
}

export const PAYOUT_CARDS = [
  { id: 'visa', brand: 'VISA', masked: '•••• 1234', accent: 'bg-[#16C458]' },
  { id: 'elcard', brand: 'ELCARD', masked: '•••• 8821', accent: 'bg-[#8B27C9]' },
];

export const WEEKLY_SERIES = [
  { day: 'Пн', som: 1450, orders: 6 },
  { day: 'Вт', som: 1820, orders: 8 },
  { day: 'Ср', som: 1640, orders: 7 },
  { day: 'Чт', som: 2150, orders: 10 },
  { day: 'Пт', som: 2680, orders: 12 },
  { day: 'Сб', som: 2110, orders: 9 },
  { day: 'Вс', som: 1250, orders: 8 },
];

export interface MapPoint {
  x: number;
  y: number;
}

export const DELIVERY_PATH: MapPoint[] = [
  { x: 92, y: 272 }, // Точка А (ул. Киевская, 145)
  { x: 224, y: 272 }, // Перекрёсток ул. Киевская × ул. Байтик Баатыра
  { x: 224, y: 208 }, // Перекрёсток пр. Чуй × ул. Байтик Баатыра
  { x: 304, y: 208 }, // Перекрёсток пр. Чуй × ул. Ибраимова
  { x: 304, y: 162 }, // Клиент (ул. Ибраимова)
];

export const MINI_DELIVERY_PATH: MapPoint[] = [
  { x: 84, y: 102 },
  { x: 216, y: 102 },
  { x: 216, y: 46 },
  { x: 304, y: 46 },
  { x: 304, y: 22 },
];

export const STAGE_NAV_STATE: Array<{
  pos: MapPoint;
  miniPos: MapPoint;
  angle: number;
  completedEndIdx: number;
  remainingStartIdx: number;
  label: string;
  turn: string;
  eta: string;
}> = [
  {
    pos: { x: 68, y: 272 },
    miniPos: { x: 56, y: 102 },
    angle: 90,
    completedEndIdx: 0,
    remainingStartIdx: 0,
    label: 'Оффер · ул. Киевская, 145',
    turn: 'Примите заказ и направляйтесь к точке А',
    eta: '4 мин до ресторана',
  },
  {
    pos: { x: 92, y: 272 },
    miniPos: { x: 84, y: 102 },
    angle: 90,
    completedEndIdx: 0,
    remainingStartIdx: 0,
    label: 'Точка А · ул. Киевская, 145',
    turn: 'Заберите заказ и двигайтесь по ул. Киевская',
    eta: '8 мин до клиента',
  },
  {
    pos: { x: 224, y: 208 },
    miniPos: { x: 216, y: 46 },
    angle: 90,
    completedEndIdx: 3,
    remainingStartIdx: 2,
    label: 'пр. Чуй × ул. Байтик Баатыра',
    turn: 'Прямо по пр. Чуй, затем налево на ул. Ибраимова',
    eta: '4 мин до клиента',
  },
  {
    pos: { x: 304, y: 162 },
    miniPos: { x: 304, y: 22 },
    angle: 0,
    completedEndIdx: 5,
    remainingStartIdx: 5,
    label: 'Адрес клиента · ул. Ибраимова',
    turn: 'Вы прибыли на место · Передайте заказ',
    eta: 'На месте',
  },
];

export const SURGE_ZONES = [
  { area: 'Центр', mult: '1.3x', orders: 14 },
  { area: 'пр. Чуй', mult: '1.2x', orders: 9 },
  { area: 'мкр. Джал', mult: '1.1x', orders: 6 },
];

export function buildSvgPath(pts: MapPoint[]): string {
  return pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x} ${p.y}`).join(' ');
}

export { formatSomSpaced, useCourierState } from './useCourierState';
