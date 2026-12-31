'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { record, handle } = require('./audit');
const score = v => ({ a: 'Deneme', h: 'Sanal Holding', v, g: 50, f: 2, t: 1 });
const event = (id, before, after) => ({ id, source: 'stub', time: '2026-01-01T00:00:00Z',
  params: { uid: 'test-oyuncu' }, data: { before: { val: () => before }, after: { val: () => after } } });
test('normal değişim geçmişe kaydedilir, alarm olmaz', () => {
  const r = record(event('a', score(1000), score(2000)));
  assert.equal(r.entry.fark, 1000);
  assert.equal(r.report, null);
  assert.equal(r.entry.t, 1767225600000);
});
test('aynı paranın periyodik güncellemesi yok sayılır', () => {
  assert.equal(record(event('a', score(1000), { ...score(1000), t: 2 })), null);
});
test('100 trilyon artış, sonra silme ve yeniden katılma ayrı olaylardır', async () => {
  const rows = new Map();
  const db = { ref: key => ({ transaction: async fn => {
    const v = fn(rows.get(key) ?? null);
    if (v !== undefined) rows.set(key, structuredClone(v));
  } }) };
  const a = event('a', score(1000), score(100_000_000_000_000));
  const b = event('b', score(100_000_000_000_000), null);
  const c = event('c', null, score(1000));
  await handle(b, db); await handle(a, db); await handle(c, db);
  const ra = record(a), rb = record(b);
  assert.deepEqual(rows.get('guvenlik/' + ra.id).nedenler, ['buyuk_artis', 'cok_yuksek_skor']);
  assert.equal(rows.get('guvenlik/' + rb.id).once.v, 100_000_000_000_000);
  assert.equal(rows.get('guvenlik/' + rb.id).tur, 'silme');
  assert.equal(rows.get('guvenlik/' + rb.id).d, 'bekle');
  assert.equal(rows.size, 5);
  rows.get('guvenlik/' + ra.id).d = 'temiz';
  await handle(a, db);
  assert.equal(rows.size, 5);
  assert.equal(rows.get('guvenlik/' + ra.id).d, 'temiz');
});
test('ilk yüksek skor ve oransal sıçrama alarm oluşturur', () => {
  assert.deepEqual(record(event('x', null, score(100_000_000_000))).report.nedenler, ['ilk_yuksek_skor']);
  assert.deepEqual(record(event('y', score(100_000_000), score(1_200_000_000))).report.nedenler, ['buyuk_artis']);
});
test('geçersiz sayılar alarm oluşturur, metin sayıya zorlanmaz', () => {
  for (const v of [Infinity, '100', 900_000_000_000_001, undefined]) {
    const r = record(event('x', score(1), score(v)));
    assert.equal(r.entry.sonra.v, null);
    assert.equal(r.report.k, 'islem');
  }
});
test('yarım kalan yazma tekrar teslim edilince tamamlanır', async () => {
  const rows = new Map(); let fail = true;
  const db = { ref: key => ({ transaction: async fn => {
    if (key.startsWith('guvenlik/') && fail) { fail = false; throw new Error('test hatası'); }
    const v = fn(rows.get(key) ?? null); if (v !== undefined) rows.set(key, v);
  } }) };
  const e = event('retry', score(1), null);
  await assert.rejects(handle(e, db));
  assert.equal(rows.size, 1);
  await handle(e, db);
  assert.equal(rows.size, 2);
});
