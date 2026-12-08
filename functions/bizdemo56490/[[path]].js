// 예전 홈페이지(카페24) 주소로 들어온 손님을 새 홈페이지의 같은 글로 보낸다 (검색에 남아 있는 옛 주소 대비)
const MAP = {9:"co-9.html",10:"co-10.html",12:"co-12.html",13:"co-13.html",14:"co-14.html",15:"co-15.html",17:"co-17.html",18:"co-18.html",19:"co-19.html",20:"co-20.html",21:"co-21.html",22:"co-22.html",23:"co-23.html",31:"news-31.html",32:"news-32.html",33:"news-33.html",34:"news-34.html",35:"news-35.html",36:"news-36.html",37:"news-37.html",38:"news-38.html",39:"news-39.html",40:"news-40.html",41:"news-41.html",42:"news-42.html",43:"news-43.html",44:"news-44.html",45:"news-45.html",46:"news-46.html",47:"co-47.html",48:"news-48.html",49:"news-49.html",50:"news-50.html",51:"news-51.html",52:"news-52.html",53:"news-53.html",54:"news-54.html",55:"news-55.html",56:"news-56.html",57:"news-57.html",58:"news-58.html",59:"news-59.html",60:"news-60.html",61:"news-61.html",62:"news-62.html",63:"news-63.html",66:"news-76.html",67:"news-67.html",72:"news-72.html",74:"news-74.html",75:"news-75.html"};
export async function onRequest({ request }) {
  const u = new URL(request.url);
  const idx = Number(u.searchParams.get('com_board_idx'));
  const to = (idx && MAP[idx]) ? '/' + MAP[idx] : (u.searchParams.get('com_board_basic') ? '/news.html' : '/');
  return Response.redirect(new URL(to, u.origin).toString(), 301);
}
