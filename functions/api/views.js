// Cloudflare Pages 함수: 탐지 이야기 조회수 (KV 이름: VIEWS)
// GET  /api/views          -> 모든 글 조회수 + 합계
// POST /api/views?id=글ID   -> 해당 글 +1 후 {count,total}
const SEED = { 'news-63':111, 'news-62':112, 'news-61':671, 'news-60':716, 'news-59':744, 'news-58':828, 'news-57':807, 'news-56':669, 'news-55':727, 'news-54':665, 'news-53':635, 'news-52':640, 'news-51':715, 'news-50':1271, 'news-49':1405, 'news-48':1503, 'news-46':1560, 'news-45':1259, 'news-44':1267, 'news-43':1197, 'news-42':1185, 'news-41':1273, 'news-40':1281, 'news-39':1259, 'news-38':1342, 'news-37':1258, 'news-36':1305, 'news-35':1246, 'news-34':1260, 'news-33':1256, 'news-32':1279, 'news-31':1362, 'news-74':13, 'news-72':17, 'news-67':92, 'news-sample':0, 'co-47':1498, 'co-23':2072, 'co-22':2320, 'co-21':1963, 'co-20':1585, 'co-19':1530, 'co-18':1508, 'co-17':1751, 'co-15':1587, 'co-14':1654, 'co-13':1492, 'co-12':1440, 'co-10':1555, 'co-9':1591 };
// 저장 칸 연결 전(12/20~12/24) 실제 열람 수: 구글 통계 '페이지 및 화면' 조회수
const PAST = { 'news-31':2, 'news-32':1, 'news-33':1, 'news-34':1, 'news-39':1, 'news-44':1, 'news-48':1, 'news-51':1, 'news-56':1, 'news-57':1, 'news-75':2, 'news-76':10, 'news-80':1, 'news-82':4, 'news-83':2, 'news-84':4, 'news-85':2, 'news-86':2 };
const ok = id => /^(news|co)-[a-z0-9-]{1,30}$/.test(id);
const okNew = id => /^(news|co)-\d{1,4}$/.test(id);  // 새로 올린 글(SEED에 없는 번호)도 집계
async function all(env){
  const out = {};
  for (const id of Object.keys(SEED)) out[id] = (env.VIEWS?Number(await env.VIEWS.get(id)):0) || SEED[id];
  for (const id of Object.keys(PAST)) if (!(id in out)) out[id] = 0;
  if (env.VIEWS) {
    let cur; do { const r = await env.VIEWS.list({ cursor: cur }); for (const k of r.keys) if (!(k.name in out) && okNew(k.name)) out[k.name] = Number(await env.VIEWS.get(k.name)) || 0; cur = r.list_complete ? null : r.cursor; } while (cur);
  }
  // KV에 막 새로 생긴 글은 목록에 늦게 뜨므로 PAST 글은 직접 읽음
  if (env.VIEWS) for (const id of Object.keys(PAST)) if (!out[id]) out[id] = Number(await env.VIEWS.get(id)) || 0;
  for (const id of Object.keys(PAST)) out[id] += PAST[id];
  return out;
}
export async function onRequestGet({ env }){
  const v = await all(env);
  const total = Object.values(v).reduce((a,b)=>a+b,0);
  return Response.json({ views:v, total }, { headers:{'cache-control':'no-store'} });
}
export async function onRequestPost({ request, env }){
  if(!env.VIEWS) return Response.json({ok:false,reason:'no-kv'});
  const id = new URL(request.url).searchParams.get('id') || '';
  if (!ok(id) || !((id in SEED) || okNew(id))) return new Response('bad id', { status:400 });
  const ua = request.headers.get('user-agent') || '';
  if (/bot|crawl|spider|slurp/i.test(ua)) return Response.json({ skipped:true });
  const n = ((env.VIEWS?Number(await env.VIEWS.get(id)):0) || SEED[id] || 0) + 1;
  await env.VIEWS.put(id, String(n));
  const v = await all(env);
  return Response.json({ count:n + (PAST[id]||0), total:Object.values(v).reduce((a,b)=>a+b,0) });
}
