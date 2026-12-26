// 첫 화면 날씨 배경용: 울산 현재 날씨를 MET Norway(CC BY 4.0)에서 받아 30분 보관. 손님 정보는 보내지 않음.
const SRC = 'https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=35.538&lon=129.311';

export function pick(data, now) {
  const list = data.properties.timeseries;
  let cur = list[0];
  for (const e of list) if (Date.parse(e.time) <= now) cur = e;
  const s = (cur.data.next_1_hours || cur.data.next_6_hours).summary.symbol_code;
  if (/snow|sleet/.test(s)) return 'snow';
  if (/rain/.test(s)) return 'rain';
  if (/^(clearsky|fair)/.test(s)) return /_night$/.test(s) ? 'night' : 'sun';
  return 'cloud';
}

export async function onRequestGet({ request, waitUntil }) {
  const cache = caches.default;
  const key = new Request(new URL('/wx', request.url).toString());
  const hit = await cache.match(key);
  if (hit) return hit;
  let k = null;
  try {
    const r = await fetch(SRC, { headers: { 'User-Agent': 'usallfind.net usallfind@naver.com' }, cf: { cacheTtl: 1800, cacheEverything: true } });
    if (r.ok) k = pick(await r.json(), Date.now());
  } catch (e) {}
  const res = new Response(JSON.stringify({ k }), { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=' + (k ? 1800 : 300) } });
  waitUntil(cache.put(key, res.clone()));
  return res;
}
