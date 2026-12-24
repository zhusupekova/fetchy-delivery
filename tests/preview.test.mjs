import test from 'node:test';
import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
import { preview } from 'vite';

test('Fetchy renders and responds to navigation', async (t) => {
  const server = await preview({ preview: { host: '127.0.0.1', port: 0, open: false } });
  t.after(() => server.httpServer.close());
  const browser = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] });
  t.after(() => browser.close());
  const page = await browser.newPage({ viewport: { width: 1360, height: 850 } });
  page.setDefaultTimeout(20000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const response = await page.goto(server.resolvedUrls.local[0], { waitUntil: 'domcontentloaded' });
  assert.equal(response.status(), 200);
  await page.locator('body').getByText('Fetchy', { exact: false }).first().waitFor();
  await page.getByRole('button', { name: /Админ-панель курьера/ }).first().click();
  await page.getByText(/Доход сегодня/).first().waitFor();
  const click = name => page.getByRole('button', { name, exact: true }).first().click();
  await click('Выйти на линию');
  // The seeded delivery is already approaching the customer.
  await click('Завершить доставку');
  await page.getByText('1 752 сом', {exact: true}).first().waitFor(); 
  for (const action of ['Принять заказ', 'Забрал заказ', 'В пути к клиенту', 'Завершить доставку']) {
    await click(action);
  }
  await page.getByText('1 992 сом', {exact: true}).first().waitFor();
  for (const tab of ['Мои заказы', 'Мой доход', 'Поддержка', 'Карта', 'Главная']) {
    await click(tab);
  }
  await page.reload();
  await page.getByRole('button', { name: /Админ-панель курьера/ }).first().click();
  await page.getByText('1 992 сом', {exact: true}).first().waitFor();
  await page.reload();
  await page.getByRole('button', { name: /Приложение курьера/ }).first().click();
  await page.getByText('1 992 сом', {exact: true}).first().waitFor();
  for (const tab of ['Карта', 'Заказы', 'Доход', 'Профиль', 'Смена']) await click(tab);
  assert.deepEqual(errors, []);
});
