// 설날 팝업 폰 영상: 파일 한 개 25MB 제한 때문에 둘로 나눈 원본(a/ny/h.p0, h.p1)을 그대로 이어 보냄. 소리 변경 없음(2027.1.1 끝 화면 로고 교체).
const PARTS = [['/a/ny/h.p0', 13397689], ['/a/ny/h.p1', 13397688]];
const SIZE = 26795377;

export async function onRequest({ request, env }) {
  if (request.method !== 'GET' && request.method !== 'HEAD') return new Response(null, { status: 405 });
  let start = 0, end = SIZE - 1, status = 200;
  const m = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get('Range') || '');
  if (m && (m[1] || m[2])) {
    if (m[1]) { start = +m[1]; if (m[2]) end = Math.min(+m[2], SIZE - 1); }
    else start = Math.max(SIZE - +m[2], 0);
    if (start > end) return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + SIZE } });
    status = 206;
  }
  const headers = { 'Content-Type': 'video/mp4', 'Accept-Ranges': 'bytes', 'Content-Length': String(end - start + 1), 'Cache-Control': 'public, max-age=86400' };
  if (status === 206) headers['Content-Range'] = 'bytes ' + start + '-' + end + '/' + SIZE;
  if (request.method === 'HEAD') return new Response(null, { status, headers });

  const { readable, writable } = new FixedLengthStream(end - start + 1);
  (async () => {
    const w = writable.getWriter();
    try {
      let off = 0;
      for (const [path, len] of PARTS) {
        const a = Math.max(start - off, 0), b = Math.min(end - off + 1, len);
        off += len;
        if (a >= b) continue;
        const res = await env.ASSETS.fetch(new URL(path, request.url));
        if (!res.ok) throw new Error(path);
        await w.write(new Uint8Array(await res.arrayBuffer(), a, b - a));
      }
      await w.close();
    } catch (e) { await w.abort(e); }
  })();
  return new Response(readable, { status, headers });
}
