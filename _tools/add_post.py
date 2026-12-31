#!/usr/bin/env python3
"""탐지 이야기 새 글 1개를 홈페이지에 추가한다.

사용: python3 _tools/add_post.py 글.json
- news-<번호>.html, a/news-<번호>.svg 를 만들고
- news.html 목록 맨 위에 넣고(NEW 표시), 글 수·합계를 고치고
- sitemap.xml, a/new.js(LATEST), _tools/used.json(중복 기록)을 고친다.
중복(같은 event_key 또는 같은 기사 주소)이면 아무것도 바꾸지 않고 멈춘다.
"""
import json, re, sys, os, datetime, html

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
d = json.load(open(sys.argv[1], encoding='utf-8'))

KINDS = {  # kind: (목록 칸, 목록 표시, 1번 제목, 2번 제목)
    'case':   ('s1', '사건 해설', '무슨 일이 있었나', '탐지 전문가 해설'),
    'law':    ('s1', '판례·법',   '어떤 사건이었나', '법원은 이렇게 봤다'),
    'weekly': ('s1', '한 주 정리', '이번 주 사건',     '한 주를 보고'),
    'note':   ('s2', '탐지 노트', '상황',             '화면으로 보는 법'),
    'tip':    ('s2', '자가 점검', '왜 필요한가',       '이렇게 확인하세요'),
    'qa':     ('s2', '궁금증 풀이', '이런 질문',        '답'),
}
need = ['kind', 'cat', 'ttl', 'sum', 'cap', 'what', 'pro', 'ck', 'src', 'event_key', 'urls', 'svg']
miss = [k for k in need if not d.get(k)]
if miss: sys.exit('빠진 항목: ' + ', '.join(miss))
if d['kind'] not in KINDS: sys.exit('kind 는 ' + '/'.join(KINDS) + ' 중 하나')
if d['kind'] in ('case', 'law', 'weekly') and not d['urls']: sys.exit('사건·판례 글은 기사 주소(urls)가 꼭 필요')

used_p = '_tools/used.json'
used = json.load(open(used_p, encoding='utf-8')) if os.path.exists(used_p) else []
keys = {u['event_key'] for u in used}; urls = {x for u in used for x in u.get('urls', [])}
if d['event_key'] in keys or any(u in urls for u in d['urls']):
    sys.exit('중복: 이미 다룬 사건/기사입니다. 다른 사건을 고르세요.')

nums = [int(m) for m in re.findall(r'href="news-(\d+)\.html"', open('news.html', encoding='utf-8').read())]
n = max(nums + [74]) + 1
k = f'news-{n}'
today = d.get('date') or datetime.date.today().isoformat()
sec, label, h1, h2 = KINDS[d['kind']]
E = html.escape
_COMMON = '#유에스올파인드 #몰카탐지 #몰래카메라탐지 #위치추적기탐지 #도청탐지 #불법촬영탐지 #울산몰카탐지 #ALLFIND'.split()
def _merge_tags(own):   # 12/18 공통 필수 해시태그 + 글 주제 해시태그 (_tools/해시태그.md)
    out = []
    for t in _COMMON + own.split():
        if t not in out: out.append(t)
    return ' '.join(out)

# 그림
_svg = d['svg']
for _a, _b in {'#22170a':'#112B53','#0b0f16':'#081221','#EF9F27':'#86C9F4','#5a4a2a':'#3E6E9E','#FAC775':'#CCDBEC','#9aa3b2':'#CCDBEC','#ff6b6b':'#F4983A'}.items():
    _svg = re.sub(_a, _b, _svg, flags=re.I)   # 2231: 썸네일은 항상 3안 색
open(f'a/{k}.svg', 'w', encoding='utf-8').write(_svg)

# 본문
t = open('news-sample.html', encoding='utf-8').read()
a0 = t.find('<article class="art">'); a1 = t.find('</article>') + len('</article>')
P = lambda xs: ''.join(f'<p class="p">{x}</p>' for x in xs)
ck = ''.join(f'<li><em>{i+1}</em><span>{x}</span></li>' for i, x in enumerate(d['ck']))  # 12/15 굵은 글씨가 있어도 한 칸에
law = ''
if d.get('law'):
    law = f'<p class="h3"><i>04</i>법으로는</p><div class="law"><b>{d.get("lawt","관련 법")}</b><p class="p" style="margin:0">{d["law"]}</p></div>'
note = '위 글은 보도 내용을 바탕으로 유에스올파인드가 새로 정리하고 해설을 더한 것입니다. 유에스올파인드는 보도된 사건에 관여하지 않았으며, 해설은 일반적인 탐지 원리에 따른 설명입니다. 기사 사진은 사용하지 않았습니다.' if d['urls'] else ''
if d.get('note'): note = d['note']   # 12/18 보도 기사가 아닌 글은 안내문을 직접 지정
inner = f'''<article class="art"><div class="cat"><span>{E(d['cat'])}</span><span class="r">{label}</span></div><h1 class="ttl">{E(d['ttl'])}</h1><p class="meta">유에스올파인드 탐지팀 · 조회 <span data-cnt>0</span></p><p class="sum">{d['sum']}</p>
<div class="fig fig2"><img src="a/{k}.svg" alt="{E(d['cap'])}"><p>{E(d['cap'])}</p></div>
<p class="h3"><i>01</i>{h1}</p>{P(d['what'])}
<p class="h3"><i>02</i>{h2}</p><div class="pro"><div class="who"><img src="a/s3/logo2.webp" alt=""><div><b>유에스올파인드 탐지팀</b><span>불법감청설비탐지업 제2018-61호</span></div></div>{P(d['pro'])}</div>
<p class="h3"><i>03</i>이럴 땐 이렇게</p><ul class="ck">{ck}</ul>
{law}
<p class="src">참고 · {d['src']}<br>{note}</p><p class="tag">{' '.join('<span style="white-space:nowrap">'+E(t)+'</span>' for t in _merge_tags(d.get('tag','')).split())}</p></article>'''
s = t[:a0] + inner + t[a1:]
s = re.sub(r'<body[^>]*>', f'<body data-news="{k}">', s, count=1)
s = re.sub(r'<title>[^<]*</title>', f'<title>{E(d["ttl"])} · 유에스올파인드</title>', s, count=1)
s = re.sub(r'<meta name="description"[^>]*>', '', s)
s = s.replace('</title>', f'</title><meta name="description" content="{E(re.sub("<[^>]+>","",d["sum"]))[:150]}">', 1)
# 글 끝 상담 문구를 이야기 주제에 맞춤 (12/14)
_c = d.get('cat', '') + d.get('ttl', '')
_lead = '차량 점검' if ('위치추적' in _c or '차량' in _c) else ('도청 점검' if '도청' in _c else '몰래카메라 점검')
s = re.sub(r'<p>[^<]*점검 상담 내용은 비밀로 지켜집니다', f'<p>{_lead} 상담 내용은 비밀로 지켜집니다', s)
# 12/25 대표 주소(canonical)는 새 글 주소로
s = re.sub(r'<link rel="canonical"[^>]*>', f'<link rel="canonical" href="https://usallfind.net/{k}">', s, count=1)
open(f'{k}.html', 'w', encoding='utf-8').write(s)

# 목록
L = open('news.html', encoding='utf-8').read()
_thumb = f'a/{k}.webp' if os.path.exists(f'a/{k}.webp') else f'a/{k}.svg'   # 12/15 그림 파일이 있으면 목록에도 그 그림
item = f'<a class="nl" href="{k}.html" data-d="{today}"><img src="{_thumb}" alt=""><div><span>{E(label)} · 조회 <i data-cnt-id="{k}" style="font-style:normal">0</i></span><b>{E(d["ttl"])}</b></div></a>'
m = re.search(rf'<div id="{sec}"><p class="h3"[^>]*>.*?</p>', L)
if not m: sys.exit('news.html 목록 칸을 못 찾음: ' + sec)
L = L[:m.end()] + item + L[m.end():]
L = re.sub(rf'(<div id="{sec}"><p class="h3"[^>]*>.*?<small[^>]*>)(\d+)건', lambda x: x.group(1) + f'{int(x.group(2))+1}건', L, count=1)
L = re.sub(r'· 글 (\d+)개', lambda x: f'· 글 {int(x.group(1))+1}개', L, count=1)
open('news.html', 'w', encoding='utf-8').write(L)

# 사이트맵 · NEW 날짜
sm = open('sitemap.xml', encoding='utf-8').read()
if f'/{k}</loc>' not in sm:
    sm = sm.replace('</urlset>', f'<url><loc>https://usallfind.net/{k}</loc><lastmod>{today}</lastmod></url>\n</urlset>')
    open('sitemap.xml', 'w', encoding='utf-8').write(sm)
nj = open('a/new.js', encoding='utf-8').read()
nj = re.sub(r"LATEST='[0-9-]+'", f"LATEST='{today}'", nj)
open('a/new.js', 'w', encoding='utf-8').write(nj)

used.append({'id': k, 'date': today, 'kind': d['kind'], 'event_key': d['event_key'], 'urls': d['urls'], 'ttl': d['ttl']})
json.dump(used, open(used_p, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('추가됨:', k, d['ttl'])
