import test from 'node:test';
import assert from 'node:assert/strict';
import { canPayOut, deliveryFee, dispatchQueue } from '../src/components/courier/dispatch.ts';

test('fees share a minimum, then follow vehicle and basket value', () => {
  assert.equal(deliveryFee(100, 'car'), 150);
  assert.deepEqual(['foot', 'bike', 'car'].map(v => deliveryFee(5000, v)), [360, 400, 460]);
  assert.equal(deliveryFee(undefined, 'foot'), 216);
});

test('switch orders and fall back when the selection is complete', () => {
  const orders = [{ id: 'a', stepIndex: 1 }, { id: 'b', stepIndex: 3 }];
  assert.equal(dispatchQueue(orders, 'b').current.id, 'b');
  orders[1].stepIndex = 4;
  assert.equal(dispatchQueue(orders, 'b').current.id, 'a');
  orders[0].stepIndex = 4;
  assert.equal(dispatchQueue(orders, 'a').current, undefined);
});

test('payout threshold includes exactly 1000 som', () => {
  assert.deepEqual([NaN, Infinity, -5, 999, 1000].map(canPayOut), [false, false, false, false, true]);
});
