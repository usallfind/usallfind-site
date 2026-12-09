# 2231: 3안 색 (남색 바탕·하늘색 선·주황 포인트)
G='#86C9F4';G2='#CCDBEC';L='#3E6E9E';R='#F4983A';M='#CCDBEC'
defs='''<defs><radialGradient id="bg" cx="50%" cy="45%" r="70%"><stop offset="0" stop-color="#112B53"/><stop offset="1" stop-color="#081221"/></radialGradient><pattern id="gr" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#86C9F4" stroke-opacity=".06"/></pattern></defs><rect width="640" height="320" fill="url(#bg)"/><rect width="640" height="320" fill="url(#gr)"/>'''
st=f'fill="none" stroke="{G}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"'
sl=f'fill="none" stroke="{L}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"'
def tag(x,y,t,c=R):
  w=len(t)*13+24
  return f'<g><rect x="{x}" y="{y}" width="{w}" height="26" rx="13" fill="{c}" fill-opacity=".15" stroke="{c}"/><text x="{x+w/2}" y="{y+18}" text-anchor="middle" font-size="13" fill="{c}" font-family="sans-serif" font-weight="700">{t}</text></g>'
def ping(x,y,c=R): return f'<circle cx="{x}" cy="{y}" r="6" fill="{c}"/><circle cx="{x}" cy="{y}" r="14" fill="none" stroke="{c}" stroke-opacity=".6"/><circle cx="{x}" cy="{y}" r="24" fill="none" stroke="{c}" stroke-opacity=".3"/>'
def txt(x,y,t,c=M,s=12,a='start',w=400): return f'<text x="{x}" y="{y}" font-size="{s}" fill="{c}" font-family="sans-serif" text-anchor="{a}" font-weight="{w}">{t}</text>'
def ray(x,y,x2,y2,x3,y3): return f'<path d="M{x} {y}L{x2} {y2}M{x} {y}L{x3} {y3}" stroke="{R}" stroke-dasharray="6 6" stroke-opacity=".7" fill="none"/>'
def svg(body): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 320">{defs}{body}</svg>'
def person(x,y,c=L): return f'<g fill="none" stroke="{c}" stroke-width="2"><circle cx="{x}" cy="{y}" r="10"/><path d="M{x} {y+10}v34M{x-16} {y+22}h32M{x} {y+44}l-12 30M{x} {y+44}l12 30"/></g>'
def phone(x,y,c=G): return f'<rect x="{x}" y="{y}" width="20" height="34" rx="4" fill="none" stroke="{c}" stroke-width="2.2"/>'
def stalls(n=3,x0=120,top=70,w=110):
  s=f'<path d="M80 280h480" {st}/>'
  for i in range(n): s+=f'<path d="M{x0+i*w} {top}v190" {sl}/>'
  s+=f'<path d="M{x0} {top}h{n*w}" {sl}/>'
  return s
def bars(vals,labels,x0=120,base=260,h=180,title=''):
  m=max(vals);s=f'<path d="M100 {base}h440" {st}/>'
  bw=min(60,360//len(vals))
  for i,(v,l) in enumerate(zip(vals,labels)):
    hh=v/m*h; x=x0+i*(bw+24)
    c=R if i==len(vals)-1 else G
    s+=f'<rect x="{x}" y="{base-hh}" width="{bw}" height="{hh}" fill="{c}" fill-opacity=".25" stroke="{c}"/>'+txt(x+bw/2,base+18,l,M,12,'middle')+txt(x+bw/2,base-hh-8,f'{v:,}',G2,12,'middle')
  return s
def wave(): # spectrum + waterfall
  s=f'<rect x="80" y="40" width="480" height="110" {sl}/><rect x="80" y="160" width="480" height="120" {sl}/>'
  s+=f'<path d="M80 140 '+' '.join(f'L{80+i*8} {140-(4 if i%7 else 9)}' for i in range(60))+'" stroke="#5a7a9a" fill="none"/>'
  s+=f'<rect x="470" y="60" width="18" height="80" fill="{G}" fill-opacity=".35"/><rect x="470" y="160" width="18" height="120" fill="{G}" fill-opacity=".35"/>'
  s+=f'<rect x="290" y="80" width="40" height="60" fill="{R}" fill-opacity=".25" stroke="{R}"/>'
  for yy in range(170,280,18): s+=f'<rect x="296" y="{yy}" width="28" height="5" fill="{R}" fill-opacity=".8"/>'
  return s
