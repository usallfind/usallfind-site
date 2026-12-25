#!/usr/bin/env python3
"""탐지 이야기 도면풍 그림 (12/25 사장님: 배경·설명 모양 통일).
사용: from fig import *  →  im=base('car'); d=ImageDraw.Draw(im); title(d,'사건 도식 · 제목')
      tag(d,(x,y),(상자x,상자y),'① 설명'); im.save('a/news-번호.webp',quality=86)
바탕 도면: _tools/figbase/ car(차 옆모습), watch(손목시계), locker(탈의실), smoke(천장 감지기)
"""
import os
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageOps
T=(1,10,29); OR=(244,152,58); TX=(214,228,244)
HERE=os.path.dirname(os.path.abspath(__file__))
def font(w,s):
    return ImageFont.truetype(f'/usr/share/fonts/opentype/noto/NotoSansCJK-{w}.ttc',s,index=1)
def base(name,mirror=False):
    src=Image.open(os.path.join(HERE,'figbase',name+'.jpg')).convert('RGB')
    if mirror: src=ImageOps.mirror(src)
    src=src.resize((1200,round(src.height*1200/src.width)),Image.LANCZOS)
    bg=src.getpixel((15,15))
    src=src.point([max(0,min(255,round(T[c]+(v-bg[c])*(255-T[c])/(255-bg[c])))) for c in range(3) for v in range(256)])
    im=Image.new('RGB',(1200,800),T)
    m=Image.new('L',src.size,0); ImageDraw.Draw(m).rectangle([0,30,1200,src.height-30],fill=255)
    im.paste(src,(0,(800-src.height)//2+30),m.filter(ImageFilter.GaussianBlur(14)))
    return im
def box(d,x,y,t,col=OR,fill=(12,24,48),s=30):
    ft=font('Bold',s); w=d.textlength(t,font=ft)+36
    d.rounded_rectangle([x,y,x+w,y+s+30],8,fill=fill,outline=col,width=2)
    d.text((x+18,y+(s+30)/2),t,font=ft,fill=col if col==OR else TX,anchor='lm')
    return w
def title(d,t): box(d,28,28,t,(204,219,236),(10,22,46),32)
def tag(d,p,xy,t):
    x,y=xy; w=d.textlength(t,font=font('Bold',30))+36
    d.line([p,(x+w/2,y if p[1]<y else y+60)],fill=OR,width=2)
    for r in (15,8): d.ellipse([p[0]-r,p[1]-r,p[0]+r,p[1]+r],outline=OR,width=3)
    box(d,x,y,t)
def foot(d,t='상황도 · 실제 사진 아님'):
    d.text((1172,775),t,font=font('Regular',20),fill=(150,170,200),anchor='rm')
