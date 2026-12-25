"""설계도 그림체 도구 (사장님이 고른 그림 방식). 흰 가는 선, 등각 입체, 빗금, 구불 지시선.
새 글 그림: fig_81.py 를 복사해 물건 모양과 번호 이름만 바꾼다. OX,OY(그릴 위치)는 lib 값으로 지정."""
import math
W,H=1200,930; N='#0E1647'; L='#FFFFFF'; C=math.cos(math.radians(30))
OX,OY=590,900
o=[];a=o.append
def path(d,sw=2.2,fill='none',stroke=L,op=1): a(f'<path d="{d}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}" stroke-opacity="{op}"/>')
def pt(p): x,y,z=p; return (OX+(x-y)*C, OY+(x+y)*.5-z)
def D(ps,close=True): return 'M'+'L'.join(f'{u:.1f} {v:.1f}' for u,v in map(pt,ps))+('Z' if close else '')
def line(ps,sw=1.6,op=1): path(D(ps,False),sw,op=op)
def rrect(cx,cy,w,d,r,n=8):
    out=[]
    for (sx,sy,a0) in ((1,1,0),(-1,1,90),(-1,-1,180),(1,-1,270)):
        for i in range(n+1):
            t=math.radians(a0+90*i/n)
            out.append((cx+sx*(w/2-r)+r*math.cos(t), cy+sy*(d/2-r)+r*math.sin(t)))
    return out
def prism(cx,cy,w,d,r,z,h,sw=2.4):
    q=rrect(cx,cy,w,d,r); n=len(q)
    front=[]
    for i in range(n):
        p,s=q[i],q[(i+1)%n]; nx,ny=s[1]-p[1],-(s[0]-p[0])
        if nx+ny>0:
            path(D([(*p,z),(*s,z),(*s,z+h),(*p,z+h)]),1,N,N); front.append((p,s))
    for p,s in front: line([(*p,z),(*s,z)],sw)
    xs=[pt((*p,z)) for p in q]; L_=min(range(n),key=lambda i:xs[i][0]); R=max(range(n),key=lambda i:xs[i][0])
    for i in (L_,R): line([(*q[i],z),(*q[i],z+h)],sw)
    path(D([(*p,z+h) for p in q]),sw,N)
def circ(cx,cy,r,z,sw=1.8,fill=N): path(D([(cx+r*math.cos(t/48*6.2832),cy+r*math.sin(t/48*6.2832),z) for t in range(48)]),sw,fill)
def cyl(cx,cy,r,z,h,sw=2):
    circ(cx,cy,r,z,sw); 
    for t in (135,-45):
        x,y=cx+r*math.cos(math.radians(t)),cy+r*math.sin(math.radians(t)); line([(x,y,z),(x,y,z+h)],sw)
    circ(cx,cy,r,z+h,sw)
def hatch(x,y,z,dx,dy,k=4,gap=7,ln=26):
    for i in range(k):
        line([(x+i*gap*(1-dx),y+i*gap*(1-dy),z),(x+i*gap*(1-dx)+dx*(ln-i*4),y+i*gap*(1-dy)+dy*(ln-i*4),z)],1,.9)
def wav(x1,y1,x2,y2):
    dx,dy=x2-x1,y2-y1
    path(f'M{x1} {y1}C{x1+dx*.45} {y1-14} {x1+dx*.55} {y2+16} {x2} {y2}',1.8)
def label(x,y,num,*names,fs=34):
    for i,t in enumerate((str(num),)+names):
        a(f'<text x="{x}" y="{y+i*(fs+3)}" fill="{L}" font-size="{fs}" text-anchor="middle" font-family="Liberation Sans, Noto Sans CJK KR">{t}</text>')


# --- 세부 묘사 ---
def edge(cx,cy,w,d,r,z,inset=7,sw=1.1):
    q=rrect(cx,cy,w-2*inset,d-2*inset,max(r-inset,3)); line([(x,y,z) for x,y in q+[q[0]]],sw)
def screw(x,y,z): circ(x,y,7,z,1.3); line([(x-4,y+4,z),(x+4,y-4,z)],1.3)
def ticks(cx,cy,w,d,r,z,h):
    # 앞쪽 두 옆면의 짧은 음영선
    for i in range(14):
        x=cx-w/2+r+i*(w-2*r)/13; l=h*(.75 if i%3==0 else .45 if i%3==1 else .28)
        if i<5 or i>10: line([(x,cy+d/2,z+h-3),(x,cy+d/2,z+h-3-l)],.9)
        y=cy-d/2+r+i*(d-2*r)/13
        if i<6 or i>11: line([(cx+w/2,y,z+h-3),(cx+w/2,y,z+h-3-l)],.9)
def cable(pts,off=7):
    for k in (0,off):
        p=[pt((x+k,y,z)) for x,y,z in pts]
        path(f'M{p[0][0]:.1f} {p[0][1]:.1f}C{p[1][0]:.1f} {p[1][1]:.1f} {p[2][0]:.1f} {p[2][1]:.1f} {p[3][0]:.1f} {p[3][1]:.1f}',1.8)
