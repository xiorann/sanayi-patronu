'use strict';
const { createHash } = require('node:crypto');

// Bunlar yalnız inceleme eşikleridir; üretim kurallarını doğrulamaz.
const BIG = 100_000_000_000;
const RATIO_MIN = 1_000_000_000;
const EXTREME = 100_000_000_000_000;
const MAX_SCORE = 900_000_000_000_000;
const text = (x, max) => typeof x === 'string' ? x.slice(0, max) : '';
const int = x => Number.isSafeInteger(x) ? x : null;
function snapshot(raw) {
  if (raw === null) return null;
  raw = raw && typeof raw === 'object' ? raw : {};
  const v = int(raw.v);
  return { a: text(raw.a, 18), h: text(raw.h, 26),
    v: v !== null && Math.abs(v) <= MAX_SCORE ? v : null,
    f: int(raw.f), g: int(raw.g) };
}
function classify(before, after) {
  if (after === null) return before === null ? [] : ['skor_silindi'];
  if (after.v === null) return ['gecersiz_skor'];
  if (before === null) return after.v >= BIG ? ['ilk_yuksek_skor'] : [];
  if (before.v === null) return ['gecersiz_skor_duzeldi'];
  const delta = after.v - before.v;
  const reasons = [];
  if (delta >= BIG || (before.v > 0 && delta >= RATIO_MIN && after.v >= 10 * before.v))
    reasons.push('buyuk_artis');
  if (before.v < EXTREME && after.v >= EXTREME) reasons.push('cok_yuksek_skor');
  return reasons;
}
function record(event) {
  const u = event.params.uid;
  if (typeof u !== 'string' || !u || typeof event.id !== 'string' || !event.id)
    throw new Error('Olay kimliği yok');
  const t = Date.parse(event.time);
  if (!Number.isSafeInteger(t) || t <= 0) throw new Error('Olay zamanı yok');
  const before = snapshot(event.data.before.val());
  const after = snapshot(event.data.after.val());
  if (before === null && after === null) return null;
  // Periyodik aynı skorun yazılması ayrı bir para hareketi değildir.
  if (before && after && before.v !== null && before.v === after.v) return null;
  const reasons = classify(before, after);
  const id = createHash('sha256').update(JSON.stringify([event.source || '', event.id])).digest('hex');
  const delta = before && after && before.v !== null && after.v !== null ? after.v - before.v : null;
  const entry = { u, t, tur: before === null ? 'olusturma' : after === null ? 'silme' : 'degisim',
    once: before, sonra: after, fark: delta, nedenler: reasons.length ? reasons : ['normal'] };
  const report = reasons.length ? { ...entry, k: reasons.includes('gecersiz_skor') ? 'islem' : 'bakiye', d: 'bekle' } : null;
  return { id, entry, report };
}
async function handle(event, db) {
  const r = record(event);
  if (!r) return;
  // Aynı olay yeniden teslim edilse bile yeni kayıt oluşturma veya yönetici notunu ezme.
  // İki işlem arasında hata olursa yeniden teslim, eksik olanı tamamlar.
  await db.ref('skorGecmisi/' + r.id).transaction(old => old === null ? r.entry : undefined);
  if (r.report) await db.ref('guvenlik/' + r.id).transaction(old => old === null ? r.report : undefined);
}
module.exports = { record, handle };
