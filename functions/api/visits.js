/* صندوق — عدّاد الزوار: Pages Function + Workers KV
   GET  /api/visits  → { count }   قراءة الإجمالي
   POST /api/visits  → { count }   يزوّد زائر واحد ويرجّع الإجمالي
   مفيش كوكيز ولا IP ولا User-Agent بيتخزنوا: رقم صحيح واحد بس. */

const KEY = 'visits_total';
const HEADERS = {
  'content-type': 'application/json; charset=utf-8',
  'cache-control': 'no-store',
  'x-content-type-options': 'nosniff'
};

async function handle(ctx, hit) {
  try {
    const raw = await ctx.env.SANDOUQ_VISITS.get(KEY);
    let total = parseInt(raw, 10);
    if (!Number.isFinite(total) || total < 0) total = 0;
    if (hit) {
      total += 1;
      await ctx.env.SANDOUQ_VISITS.put(KEY, String(total));
    }
    return new Response(JSON.stringify({ count: total }), { headers: HEADERS });
  } catch (err) {
    return new Response(JSON.stringify({ count: null }), { status: 503, headers: HEADERS });
  }
}

export function onRequestGet(ctx) {
  return handle(ctx, false);
}

export function onRequestPost(ctx) {
  return handle(ctx, true);
}
