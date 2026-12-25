"""81번 손목시계 카메라. 실행: python3 fig_81.py 저장할파일.png"""
import sys,lib
from lib import *
from playwright.sync_api import sync_playwright
a(f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 270 {W} {H}" stroke-linejoin="round" stroke-linecap="round" font-family="Noto Sans CJK KR">')
lib.OX,lib.OY=590,900
# 1 시곗줄 (바닥)
def band(y0,y1,z=0):
    prism(0,(y0+y1)/2,150,abs(y1-y0),24,z,14,2.2)
band(-330,-130); band(130,350)
for yy in (190,225,260,295): circ(0,yy,9,14,1.6)
prism(0,-312,176,50,12,6,16,2)
for x in (-60,-48,48,60):
    line([(x,150,14),(x,330,14)],1,.8)
# 2 시계 몸통
prism(0,0,260,260,62,10,60)
prism(0,0,214,214,48,70,0.1,1.8)
edge(0,0,214,214,48,70,8); ticks(0,0,260,260,62,10,60)
for x,y in ((-78,-78),(78,-78),(-78,78),(78,78)): screw(x,y,70)
for i in range(6):
    xx=4+i*11; line([(xx,130,50),(xx,130,28)],2.2)
for y,w in ((-40,34),(30,56)):
    prism(141,y,22,w,8,28,22,2)
prism(-20,134,60,10,4,30,16,1.6)
hatch(-105,70,70,0,-1,4,9,46); hatch(60,104,40,1,0,3,7,40)
# 3 회로판: 배터리, 메모리
Z=190
prism(0,0,210,210,44,Z,12,2.2)
edge(0,0,210,210,44,Z+12,7); ticks(0,0,210,210,44,Z,12)
for x,y in ((-74,-74),(74,-74),(-74,74)): screw(x,y,Z+12)
for k in range(7):
    line([(-6+k*9,100,Z+12),(-6+k*9,70,Z+12),(20+k*6,44,Z+12),(20+k*6,20,Z+12)],.9)
cyl(-40,30,48,Z+12,16); circ(-40,30,36,Z+28,1.3)
prism(48,-30,66,86,8,Z+12,8,2)
for i in range(6): line([(24+i*9,-70,Z+20),(24+i*9,-54,Z+20)],2)
for x,y in ((52,54),(74,40),(-60,-60),(-34,-70)): prism(x,y,18,12,3,Z+12,7,1.4)
line([(-40,-22,Z+12),(-40,-52,Z+12),(14,-52,Z+12)],1.3)
# 4 시계판 + 렌즈
Z=330
prism(0,0,216,216,46,Z,10,2.2)
circ(0,0,90,Z+10,1.6,'none')
for i in range(12):
    t=i*math.pi/6; line([(74*math.cos(t),74*math.sin(t),Z+10),(86*math.cos(t),86*math.sin(t),Z+10)],2 if i%3==0 else 1.2)
line([(0,0,Z+10),(-52,-4,Z+10)],3.5); line([(0,0,Z+10),(8,-70,Z+10)],2.5); circ(0,0,7,Z+10,2,L)
edge(0,0,216,216,46,Z+10,8)
for i in range(60):
    t=i*math.pi/30; line([(82*math.cos(t),82*math.sin(t),Z+10),(87*math.cos(t),87*math.sin(t),Z+10)],.7)
cable([(66,66,Z),(90,90,Z-50),(130,20,Z-80),(70,-20,Z-118)])
circ(66,66,20,Z+10,1.3); circ(66,66,13,Z+10,2); circ(66,66,5,Z+10,1,L)
# 5 테두리 + 유리
Z=450
prism(0,0,248,248,58,Z,22)
prism(0,0,196,196,42,Z+22,0.1,1.8)
line([(-70,30,Z+22),(20,-60,Z+22)],1.2); line([(-52,48,Z+22),(2,-6,Z+22)],1.2); line([(30,70,Z+22),(72,28,Z+22)],1.2)
hatch(96,-60,Z+22,0,1,3,7,56)
edge(0,0,248,248,58,Z+22,9); ticks(0,0,248,248,58,Z,22)
for x0,y0,l in ((-64,6,70),(-52,20,110),(-30,40,60),(20,52,48)): line([(x0,y0,Z+22),(x0+l*.7,y0-l*.7,Z+22)],.9)
# 분해 점선
for x,y in ((-112,112),(112,-112),(112,112)):
    for z0,z1 in ((72,190),(202,330),(340,450)):
        a(f'<path d="{D([(x*.82,y*.82,z0),(x*.82,y*.82,z1)],False)}" stroke="#fff" stroke-width="1" stroke-opacity=".55" stroke-dasharray="6 7" fill="none"/>')
# 지시선
def at(p): return pt(p)
def lead(p,lx,ly,num,*names):
    u,v=at(p); label(lx,ly,num,*names)
    top=ly-32; bot=ly+len(names)*29+8
    sx=lx+(105 if lx<u else -105); sy=ly+14
    wav(sx,sy,round(u),round(v))
lead((-90,60,472),260,355,12,'앞 유리')
lead((66,66,340),985,575,14,'작은 렌즈','구멍')
lead((-60,60,222),215,640,16,'배터리')
lead((78,-58,210),1010,385,18,'저장 메모리')
lead((141,30,44),985,845,20,'옆 버튼')
lead((-118,118,40),215,890,10,'시계 몸통')
lead((-50,320,14),270,1085,22,'시곗줄')
# 가장자리에 잘린 작은 도면 (보신 그림처럼)
lib.OX,lib.OY=18,455
prism(0,0,130,90,10,0,16,1.8)
for i in range(7): line([(-52+i*13,45,16),(-52+i*13,18,16)],2.4)
circ(38,-18,11,16,1.6)
for n_,x1,y1,x2,y2 in ((502,118,396,66,430),(504,132,500,78,478),(506,96,544,48,490)):
    wav(x1-6,y1-6,x2,y2); label(x1+18,y1,n_,fs=21)
lib.OX,lib.OY=1196,745
cyl(0,0,66,0,22,1.8); cyl(0,0,44,22,26,1.8); circ(0,0,26,48,1.6); circ(0,0,10,48,1,L)
for n_,x1,y1,x2,y2 in ((512,1072,682,1150,718),(520,1060,762,1134,758)):
    wav(x1+24,y1-7,x2,y2); label(x1,y1,n_,fs=21)
a(f'<text x="1170" y="1170" fill="#AEBBE8" font-size="20" text-anchor="end">상황도 · 실제 기기 사진 아님</text>')
a('</svg>')
with sync_playwright() as p:
    br=p.chromium.launch();g=br.new_page(viewport={'width':W,'height':H})
    g.set_content('<style>body{margin:0;background:transparent}</style>'+''.join(o));g.screenshot(path=sys.argv[1],omit_background=True);br.close()
