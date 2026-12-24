import type { Order } from '../../types';

type Vehicle = 'foot' | 'bike' | 'car';
const rates = { foot: 90, bike: 100, car: 115 };

export function deliveryFee(total: number | undefined, vehicle: Vehicle) {
  const rate = rates[vehicle];
  if (total === undefined) return Math.round((240 * rate) / 100);
  return Math.max(150, Math.round((total * 8 * rate) / 10000));
}

export function dispatchQueue(orders: Order[], selectedId: string | null) {
  const activeCustomerQueue = orders.filter((order) => order.stepIndex < 4);
  const selected = activeCustomerQueue.find((order) => order.id === selectedId);
  return { activeCustomerQueue, current: selected ?? activeCustomerQueue.at(0) };
}

export function canPayOut(balance: number) {
  return Number.isFinite(balance) && balance >= 1000;
}
