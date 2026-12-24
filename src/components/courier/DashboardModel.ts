export type DashTab = 'home' | 'orders' | 'income' | 'support' | 'map';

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
  { id: 'visa', brand: 'VISA', masked: '**** **** **** 1234', color: 'bg-[#16C458]' },
  { id: 'elcard', brand: 'ELCARD', masked: '**** **** **** 8821', color: 'bg-[#9333EA]' },
];

// Customer orders can contain English catalog labels, including saved orders.
export const courierLabels: Record<string, string> = {
  'Ma Si - 48 pcs': 'Сет «Ма Си», 48 шт.',
  'Samder Burger Combo': 'Бургер-комбо «Самдер»',
  'Pepperoni Pizza': 'Пицца «Пепперони»',
  'Pasta Carbonara': 'Паста «Карбонара»',
  'Chicken Nuggets': 'Куриные наггетсы',
  'Breakfast Box': 'Набор для завтрака',
  'Fruit Mix': 'Фруктовое ассорти',
  'Veggie Pack': 'Овощной набор',
  'Snack Mix': 'Набор закусок',
  'Everyday Bag': 'Повседневная сумка',
  'Summer Dress': 'Летнее платье',
  'Oversize Hoodie': 'Худи оверсайз',
  'Casual Sneakers': 'Повседневные кроссовки',
  'First Aid Kit': 'Аптечка',
  'Vitamin C Complex': 'Комплекс с витамином С',
  'Hand Sanitizer': 'Антисептик для рук',
  'Pink Rose Bouquet': 'Букет розовых роз',
  'Gift Chocolate Box': 'Подарочная коробка шоколада',
  Cola: 'Кола',
};

export function courierSummary(text: string) {
  return Object.entries(courierLabels)
    .reduce((result, [name, label]) => result.replaceAll(name, label), text)
    .replace(/(\d+)\s*pcs\b/gi, '$1 шт.');
}

export function courierAddress(address?: string) {
  return (address?.trim() || 'Бишкек, Кыргызстан').replace(/Bishkek,\s*Kyrgyzstan/gi, 'Бишкек, Кыргызстан');
}

export const deliveryTips = [
  ['Проверьте адрес', 'Перед приёмом заказа убедитесь, что сможете доставить его по указанному адресу.'],
  ['Заберите заказ', 'Сверьте номер и состав заказа при получении. Затем нажмите «Забрал заказ».'],
  ['Уточните место встречи', 'Если в адресе нет номера дома или подъезда, напишите клиенту перед выездом.'],
  ['Передайте заказ', 'Завершите доставку только после того, как клиент получит заказ.'],
];

export const INITIAL_DASH_ORDERS: CourierOrderRow[] = [
  {
    id: '#54891',
    status: 'Доставлен',
    address: 'ул. Киевская, 145',
    amount: 150,
    date: '2025-10-23',
    customer: 'Айгерим К.',
    itemsSummary: 'Ma Si - 48 pcs × 1',
  },
  {
    id: '#54890',
    status: 'Доставлен',
    address: 'пр. Чуй, 200',
    amount: 210,
    date: '2025-10-23',
    customer: 'Бакыт М.',
    itemsSummary: 'Pepperoni Pizza × 2, Cola',
  },
  {
    id: '#54889',
    status: 'Отменен',
    address: 'мкр. Тунгуч, 10',
    amount: 0,
    date: '2025-10-22',
    customer: 'Эльдар Т.',
    itemsSummary: 'Fruit Mix × 1',
  },
  {
    id: '#54888',
    status: 'Доставлен',
    address: 'ул. Байтик Баатыра, 70',
    amount: 120,
    date: '2025-10-22',
    customer: 'Мадина А.',
    itemsSummary: 'Breakfast Box × 1',
  },
];

export const INITIAL_TRANSACTIONS: TransactionRow[] = [
  { dateTime: '23.10.2025, 18:30', type: 'Оплата заказа', orderId: '#54891', amount: 150 },
  { dateTime: '23.10.2025, 18:30', type: 'Чаевые', orderId: '#54891', amount: 50 },
  { dateTime: '23.10.2025, 17:15', type: 'Оплата заказа', orderId: '#54890', amount: 210 },
  { dateTime: '23.10.2025, 16:00', type: 'Выплата', orderId: '—', amount: -5000 },
  { dateTime: '22.10.2025, 19:00', type: 'Бонус', orderId: '—', amount: 300 },
  { dateTime: '22.10.2025, 18:10', type: 'Оплата заказа', orderId: '#54888', amount: 120 },
  { dateTime: '22.10.2025, 15:30', type: 'Оплата заказа', orderId: '#54887', amount: 180 },
  { dateTime: '22.10.2025, 15:30', type: 'Чаевые', orderId: '#54887', amount: 100 },
];

export const PEAK_HOURS = [
  { hour: '10:00', count: 2, bonus: '1.0x', tone: 'bg-[#D1FADF] text-gray-600' },
  { hour: '11:00', count: 4, bonus: '1.0x', tone: 'bg-[#A6F4C5] text-gray-700' },
  { hour: '12:00', count: 6, bonus: '1.2x', tone: 'bg-[#4ADE80] text-gray-800' },
  { hour: '13:00', count: 8, bonus: '1.3x', tone: 'bg-[#16C458] text-white' },
  { hour: '14:00', count: 6, bonus: '1.2x', tone: 'bg-[#4ADE80] text-gray-800' },
  { hour: '15:00', count: 4, bonus: '1.0x', tone: 'bg-[#A6F4C5] text-gray-700' },
  { hour: '16:00', count: 4, bonus: '1.0x', tone: 'bg-[#A6F4C5] text-gray-700' },
  { hour: '17:00', count: 6, bonus: '1.2x', tone: 'bg-[#4ADE80] text-gray-800' },
  { hour: '18:00', count: 8, bonus: '1.3x', tone: 'bg-[#16C458] text-white' },
  { hour: '19:00', count: 8, bonus: '1.3x', tone: 'bg-[#16C458] text-white' },
  { hour: '20:00', count: 4, bonus: '1.1x', tone: 'bg-[#A6F4C5] text-gray-700' },
];

export const MAP_ZONES = [
  { id: 'center', label: 'Центр (+1.3x)', orders: 14, x: 295, y: 190, r: 58, color: '#16C458' },
  { id: 'chuy', label: 'пр. Чуй (+1.2x)', orders: 9, x: 445, y: 145, r: 44, color: '#9333EA' },
  { id: 'dzhal', label: 'мкр. Джал', orders: 6, x: 155, y: 275, r: 40, color: '#16C458' },
];

export { formatSomSpaced, useCourierState } from './useCourierState';
