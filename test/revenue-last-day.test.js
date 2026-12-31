// Test tái hiện báo lỗi của chị Ba: báo cáo thiếu các đơn trả trong ngày cuối.
const test = require('node:test');
const assert = require('node:assert/strict');
const { startApp } = require('./helpers');

test('tái hiện: báo cáo 14/12 đến 15/12 thiếu đơn trả trong ngày cuối', async () => {
  const app = await startApp();                                  // dữ liệu mẫu data/sample-data.json
  const r = await app.call('GET', '/reports/revenue?from=2026-12-14&to=2026-12-15');
  await app.close();
  assert.deepEqual(r.body.orders.map(d => d.id), [6, 7, 8, 9]); // đơn 6, 7 trả ngày 14/12; đơn 8, 9 trả ngày 15/12
  assert.equal(r.body.total_amount, 382000);                    // 81.000 + 75.000 + 125.000 + 101.000
});
