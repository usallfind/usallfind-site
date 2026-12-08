// 예전 홈페이지(카페24) 주소로 들어온 손님을 새 홈페이지의 같은 글로 보낸다 (검색에 남아 있는 옛 주소 대비)
const MAP = {9:"about.html#history",10:"about.html#history",12:"about.html#history",13:"about.html#history",14:"about.html#history",15:"about.html#history",17:"about.html#history",18:"about.html#history",19:"about.html#history",20:"about.html#history",21:"about.html#history",22:"about.html#history",23:"about.html#history",31:"news-31.html",32:"news-32.html",33:"news-33.html",34:"news-34.html",35:"news-35.html",36:"news-36.html",37:"news-37.html",38:"news-38.html",39:"news-39.html",40:"news-40.html",41:"news-41.html",42:"news-42.html",43:"news-43.html",44:"news-44.html",45:"news-45.html",46:"news-46.html",47:"about.html#history",48:"news-48.html",49:"news-49.html",50:"news-50.html",51:"news-51.html",52:"news-52.html",53:"news-53.html",54:"news-54.html",55:"news-55.html",56:"news-56.html",57:"news-57.html",58:"news-58.html",59:"news-59.html",60:"news-60.html",61:"news-61.html",62:"news-62.html",63:"news-63.html",66:"news-76.html",67:"news-67.html",72:"news-72.html",74:"news-74.html",75:"news-75.html"};
export async function onRequest({ request }) {
  const u = new URL(request.url);
  const idx = Number(u.searchParams.get('com_board_idx'));
  const to = (idx && MAP[idx]) ? '/' + MAP[idx] : (u.searchParams.get('com_board_basic') ? '/news.html' : '/');
  return Response.redirect(new URL(to, u.origin).toString(), 301);
}
