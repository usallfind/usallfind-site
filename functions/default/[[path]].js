// 예전 홈페이지 첫 화면 주소(/default/)는 새 첫 화면으로
export async function onRequest({ request }) {
  return Response.redirect(new URL('/', request.url).toString(), 301);
}
