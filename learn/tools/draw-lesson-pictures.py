"""Draws the lesson pictures. Everything shares these colours, faces and objects."""
import os, html
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../public/img/lessons/')
V,P,M,I,W='#3b1173','#7b3fd6','#c026d3','#1a1428','#ffffff'
L,LL='#d9c8f4','#c3a9ec'
G,R,Y='#147a4b','#c9362c','#f5b921'
S1,S2,S3='#8d5a3b','#6f4429','#a46a45'
def e(s): return html.escape(s)
def T(x,y,s,size=28,fill=I,w=650,a='middle',extra=''): return f'<text x="{x}" y="{y}" font-size="{size}" font-weight="{w}" fill="{fill}" text-anchor="{a}" {extra}>{e(s)}</text>'
def rr(x,y,w,h,r=12,fill=W,st='',sw=0): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{fill}"'+(f' stroke="{st}" stroke-width="{sw}"' if st else '')+'/>'
def C(x,y,r,fill): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fill}"/>'
def D(d,fill='none',st='',sw=0,extra=''): return f'<path d="{d}" fill="{fill}"'+(f' stroke="{st}" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round"' if st else '')+f' {extra}/>'
def at(x,y,inner,s=1,r=0): return f'<g transform="translate({x} {y}) rotate({r}) scale({s})">{inner}</g>'
def save(name,h,body,bg='#f1eafc',w=720):
    open(OUT+name+'.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" font-family="Inter,system-ui,-apple-system,Segoe UI,Roboto,sans-serif"><rect width="{w}" height="{h}" fill="{bg}"/>{body}</svg>\n')
def arrow(x1,y1,x2,y2,col=V,sw=6):
    import math
    a=math.atan2(y2-y1,x2-x1); h=16
    p=[(x2-h*math.cos(a+k),y2-h*math.sin(a+k)) for k in (.55,-.55)]
    return D(f'M{x1} {y1}L{x2} {y2}','none',col,sw)+D(f'M{p[0][0]:.1f} {p[0][1]:.1f}L{x2} {y2}L{p[1][0]:.1f} {p[1][1]:.1f}','none',col,sw)

# ---------- people: the middle of the shoulders' bottom edge is 0,0
def person(who,mood='ok'):
    skin,shirt={'sade':(S1,M),'chinedu':(S2,V),'mama':(S3,P),'tunde':(S2,'#2f7fb8'),'dayo':(S1,G),'amina':(S3,V),'blessing':(S2,'#d9742b'),'aunty':(S1,'#b0276f'),'thief':(S2,'#2b2438'),'man':(S3,W),'bola':(S1,'#e07b1f'),'iya':(S2,'#1f8a6d'),'amaka':(S1,V),'segun':(S2,'#2f7fb8'),'bimpe':(S3,'#d1306f'),'alhaji':(S2,'#eef2fb'),'ade':(S3,'#5b7fa8'),'halima':(S1,'#2a7f8f')}[who]
    o=''
    if who=='sade': o+=''.join(D(f'M{x} -190C{x-6} -140 {x-4} -90 {x+k} -40','none','#1c1210',13) for x,k in ((-52,-8),(-42,-4),(42,4),(52,8)))
    if who in('amina','halima'): o+=D('M-66 -10C-84 -90 -72 -225 0 -228C72 -225 84 -90 66 -10Z',P if who=='amina' else '#2a7f8f')
    o+=D('M-96 0C-96 -52 -70 -76 -26 -82L26 -82C70 -76 96 -52 96 0Z',shirt)
    if who=='man': o+=D('M-26 -82L0 -50L26 -82','none',L,5)
    o+=D('M-19 -112H19V-82C19 -60 -19 -60 -19 -82Z',skin,extra='')+D('M-19 -98C-8 -88 8 -88 19 -98V-90C8 -78 -8 -78 -19 -90Z','#00000022')
    if who not in('amina','halima'): o+=C(-49,-152,9,skin)+C(49,-152,9,skin)
    o+=f'<ellipse cx="0" cy="-154" rx="48" ry="56" fill="{skin}"/>'
    H='#1c1210'
    if who=='sade': o+=D('M-51 -150C-56 -205 -30 -222 0 -222C30 -222 56 -205 51 -150C44 -176 26 -190 0 -192C-26 -190 -44 -176 -51 -150Z',H)+C(0,-226,20,H)
    if who in('bola','man2'): o+=D('M-49 -158C-54 -206 -28 -222 0 -222C28 -222 54 -206 49 -158C46 -176 40 -184 30 -188L-30 -188C-40 -184 -46 -176 -49 -158Z',H)+D('M-30 -188L-22 -196L-14 -188L-6 -196L2 -188L10 -196L18 -188L26 -196L32 -188Z',H)
    if who=='segun': o+=D('M-52 -174C-52 -216 -26 -226 0 -226C26 -226 52 -216 52 -174Z','#c9362c')+D('M-10 -180H74C76 -170 60 -168 48 -168H-10Z','#a32a22')
    if who=='amaka': o+=''.join(C(x,y,24,H) for x,y in((-42,-186),(-24,-206),(0,-212),(24,-206),(42,-186),(-54,-164),(54,-164)))+D('M-48 -160C-46 -190 46 -190 48 -160C34 -180 -34 -180 -48 -160Z',H)
    if who=='bimpe': o+=D('M-50 -150C-56 -206 -30 -222 0 -222C30 -222 56 -206 50 -150C46 -178 20 -194 -10 -190C-34 -186 -46 -172 -50 -150Z',H)+''.join(D(f'M{x} -176C{x+k} -140 {x+k} -110 {x+k} -70','none',H,9) for x,k in((44,14),(50,22)))+C(60,-66,6,Y)+C(72,-66,6,Y)
    if who=='alhaji': o+=D('M-50 -176C-50 -214 -40 -220 0 -220C40 -220 50 -214 50 -176Z',G)+D('M-50 -180H50','none','#0d5a36',6)+D('M-34 -126C-30 -88 30 -88 34 -126C24 -112 -24 -112 -34 -126Z','#d9d4e2')
    if who=='ade': o+=D('M-50 -152C-56 -206 -30 -222 0 -222C30 -222 56 -206 50 -152C44 -178 26 -190 0 -192C-26 -190 -44 -178 -50 -152Z','#b9b3c6')+C(0,-226,19,'#b9b3c6')
    if who in('chinedu','man','dayo'): o+=D('M-49 -160C-52 -204 -28 -217 0 -217C28 -217 52 -204 49 -160C44 -182 30 -188 0 -188C-30 -188 -44 -182 -49 -160Z',H)
    if who=='tunde': o+=D('M-50 -164C-64 -226 -30 -240 0 -240C30 -240 64 -226 50 -164C44 -184 30 -190 0 -190C-30 -190 -44 -184 -50 -164Z',H)
    if who=='chinedu': o+=f'<g fill="none" stroke="{I}" stroke-width="4"><circle cx="-19" cy="-154" r="14"/><circle cx="19" cy="-154" r="14"/><path d="M-5 -154H5"/></g>'
    if who in('mama','aunty','iya'):
        g={'mama':V,'aunty':'#e08a1e','iya':'#e0a81e'}[who]
        o+=D('M-54 -168C-72 -214 -40 -252 4 -246C52 -256 78 -210 54 -168C30 -184 -30 -184 -54 -168Z',g)+D('M-46 -186C-14 -202 20 -202 50 -188M-34 -216C-8 -226 22 -226 44 -214','none','#ffffff55',5)
        o+=C(-49,-138,5,Y)+C(49,-138,5,Y)
    if who=='blessing': o+=D('M-50 -158C-54 -208 -28 -220 0 -220C28 -220 54 -208 50 -158C40 -184 24 -194 0 -194C-24 -194 -40 -184 -50 -158Z',H)+C(-44,-218,19,H)+C(44,-218,19,H)
    if who in('amina','halima'): o+=D('M-52 -140C-60 -206 -30 -222 0 -222C30 -222 60 -206 52 -140C46 -186 26 -194 0 -194C-26 -194 -46 -186 -52 -140Z',P if who=='amina' else '#2a7f8f')
    if who in('amina','halima'): o+=D('M-49 -150C-46 -84 46 -84 49 -150L58 -120C70 -40 40 -26 0 -26C-40 -26 -70 -40 -58 -120Z',P if who=='amina' else '#2a7f8f')
    if who=='thief': o+=D('M-62 -96C-78 -200 -46 -232 0 -232C46 -232 78 -200 62 -96C54 -160 38 -190 0 -192C-38 -190 -54 -160 -62 -96Z','#2b2438')
    o+=C(-19,-154,5.500,I)+C(19,-154,5.500,I)
    if who=='ade': o+=rr(-36,-166,30,24,9,I)+rr(6,-166,30,24,9,I)+D('M-6 -156H6M-36 -158L-48 -160M36 -158L48 -160','none',I,4)
    b={'worry':'M-30 -172L-12 -178M30 -172L12 -178','calm':'M-29 -174C-23 -178 -15 -178 -10 -174M29 -174C23 -178 15 -178 10 -174','sly':'M-30 -178L-11 -170M30 -178L11 -170'}
    o+=D(b.get({'ok':'calm','happy':'calm','worry':'worry','sly':'sly'}[mood]),'none',H,4.500)
    o+=D('M0 -146C-4 -138 -4 -134 2 -133','none','#00000044',3.500)
    m={'ok':'M-11 -118C-4 -113 4 -113 11 -118','happy':'M-16 -121C-8 -107 8 -107 16 -121Z','worry':'M-11 -112C-4 -119 4 -119 11 -112','sly':'M-12 -116C-2 -112 8 -114 14 -121'}[mood]
    o+=D(m,W if mood=='happy' else 'none','#3a1712',4)
    return o
# ---------- objects
def phone(w,h,inner,screen=W): return rr(-w/2,-h/2,w,h,24,I)+rr(-w/2+9,-h/2+9,w-18,h-18,17,screen)+inner
def lock(col=V,open_=False): return D('M-24 -6V-30C-24 -62 24 -62 24 -30V-6' if not open_ else 'M-24 -6V-36C-24 -68 24 -68 24 -40','none',I,10)+rr(-38,-10,76,60,12,col)+C(0,14,8,W)+rr(-3.500,16,7,18,3,W)
def key(col=V,L_=90): return f'<circle cx="0" cy="0" r="20" fill="none" stroke="{col}" stroke-width="12"/>'+D(f'M20 0H{L_}M{L_-8} 0V18M{L_-28} 0V14','none',col,12)
def tick(col=G): return C(0,0,22,col)+D('M-10 0L-3 8L11 -8','none',W,6)
def cross(col=R): return C(0,0,22,col)+D('M-8 -8L8 8M8 -8L-8 8','none',W,6)
def num(n,col=V): return C(0,0,24,col)+T(0,10,str(n),28,W,750)
def naira(col=G): return C(0,0,26,col)+T(0,11,'₦',30,W,750)
def bubble(x,y,w,h,fill=W,tail='l'):
    t=f'M{x+26} {y+h-4}L{x+8} {y+h+22}L{x+58} {y+h-4}Z' if tail=='l' else f'M{x+w-26} {y+h-4}L{x+w-8} {y+h+22}L{x+w-58} {y+h-4}Z'
    return rr(x,y,w,h,22,fill)+D(t,fill)
floor=lambda y,h=420: D(f'M0 {y}H720V{h}H0Z','#e3d6f8')

# ---------- 1
save('logged-out',400,C(360,220,180,L)+at(230,400,person('sade','worry'),1.450)+at(500,215,phone(190,330,
    C(0,-80,34,R)+D('M-13 -93L13 -67M13 -93L-13 -67','none',W,9)+T(0,-6,"You've been",24)+T(0,24,'logged out',24)+rr(-66,60,132,44,22,V)+T(0,90,'Log in',22,W)),1,6))
save('house',420,floor(350)+D('M360 34L640 170H80Z',V)+rr(112,168,496,196,0,W)+
    ''.join(rr(x,190,104,76,10,'#efe6fd',LL,4)+T(x+52,300,n,24)+at(x+52,228,ic) for x,n,ic in((128,'Money',naira()),(488,'Photos',rr(-28,-20,56,40,6,M)+C(-10,-6,6,W)+D('M-22 16L-2 -2L8 8L16 0L24 16Z',W)))) +
    rr(248,190,96,58,10,'#efe6fd',LL,4)+rr(376,190,96,58,10,'#efe6fd',LL,4)+at(296,216,rr(-26,-16,52,32,10,P)+D('M-14 14L-18 26L0 14Z',P))+at(424,232,C(0,-22,11,S1)+D('M-20 8C-20 -14 20 -14 20 8Z',S1))+
    rr(312,268,96,96,8,P)+at(360,314,lock(I),.62)+T(268,342,'Chats',24,I,650,'middle')+T(454,342,'Name',24)+T(360,398,'Your password is the key',26,V))
def car(col,open_=False): 
    return D('M-74 0C-74 -26 -62 -30 -44 -32L-26 -62H26L46 -32C66 -30 74 -26 74 0Z',col)+D('M-34 -34L-20 -54H-3V-34ZM5 -34V-54H20L34 -34Z','#cfe3f5')+C(-42,2,16,I)+C(42,2,16,I)+C(-42,2,6,W)+C(42,2,6,W)+(D('M-3 -34L-34 -20V22L-3 0Z',col,I,3)+D('M-3 -52V-4H6V-52Z','#fff3c4') if open_ else '')
save('car-doors',340,C(610,66,34,'#efe6fd')+''.join(C(x,y,3,'#ffffffaa') for x,y in((60,50),(150,90),(250,40),(360,80),(470,46),(540,110)))+D('M0 250H720V340H0Z','#2c1c4d')+
    ''.join(at(x,238,car(c,o),1.120)+(at(x,120,cross(R) if o else tick(G))) for x,c,o in((100,P,0),(275,'#5b7fa8',0),(450,M,1),(625,'#8d7ab8',0)))+T(450,308,'Open',28,W)+T(100,308,'Locked',26,LL)+T(275,308,'Locked',26,LL)+T(625,308,'Locked',26,LL),bg='#1a1030')
save('code-trick',330,''.join(at(x,214,person(w,m),.880) for x,w,m in((110,'thief','sly'),(610,'sade','ok')))+at(360,118,rr(-62,-50,124,88,26,G)+D('M-40 34L-52 62L-14 38Z',G)+T(0,6,'App',34,W,750))+
    arrow(190,96,278,96)+arrow(444,96,530,96)+D('M530 244C450 292 270 292 200 250','none',R,6,'stroke-dasharray="2 13"')+arrow(206,253,192,244,R)+
    at(234,58,num(1))+at(487,58,num(2))+at(360,262,num(3,R))+T(110,246,'Thief',26)+T(610,246,'Sade',26)+T(360,322,'She reads him the code',26,R))
save('three-ways',330,''.join(rr(x,24,212,220,22,W) for x in(22,254,486))+
    at(128,52,D('M0 0V84C0 142 -64 142 -64 96','none',I,9)+D('M-64 96L-76 112M-64 96L-50 110','none',I,8)+rr(-20,40,86,56,10,M)+D('M-20 46L23 74L66 46','none',W,5),1.100)+
    at(320,102,key(P,96),1,38)+at(330,96,key(V,96),1,75)+at(316,112,key(M,96),1,8)+
    rr(532,52,120,150,8,'#bcd6ee',V,10)+D('M592 52V202M532 127H652','none',V,8)+D('M604 74L626 92L612 104L638 118L616 116L606 140L604 112L588 100L604 94Z',I)+
    T(128,298,'The trick',30)+T(360,298,'The guess',30)+T(592,298,'The hole',30))
save('long-key',300,rr(24,24,672,108,18,W)+rr(24,152,672,124,18,W)+at(70,78,key(R,130),1)+T(236,88,'Tunde2004',32,I,650,'start')+at(648,78,cross())+
    at(70,196,key(G,520),1)+T(82,252,'goat ladder sunday umbrella',30,I,650,'start')+at(648,200,tick()))
save('two-locks',400,rr(210,20,300,380,10,P)+rr(236,48,248,150,8,'#8f5be0')+rr(236,216,248,184,8,'#8f5be0')+C(250,208,0,W)+at(462,120,lock(V),1.050)+at(462,284,lock(M),1.050)+
    T(100,104,'Password',30)+T(100,136,'You know it',24,'#5a5766',500)+D('M182 124H400','none',V,4,'stroke-dasharray="2 11"')+T(616,268,'Code',30)+T(616,300,'You have it',24,'#5a5766',500)+D('M512 292H546','none',M,4,'stroke-dasharray="2 11"'))
save('stolen-phone',330,''.join(rr(x,40,212,250,22,W)+at(x+106,40,num(n)) for x,n in((22,1),(254,2),(486,3)))+arrow(236,160,250,160)+arrow(468,160,482,160)+
    at(128,190,D('M-62 -34L0 -74L62 -34Z',V)+''.join(rr(k,-28,18,56,3,P) for k in(-50,-20,10,34))+rr(-64,32,128,16,4,V))+
    at(360,176,D('M-44 -58H22L48 -32V58H-44Z',M)+rr(-24,-14,48,46,7,'#ffd9f7')+D('M0 -14V32M-24 9H24','none',M,4))+
    at(592,176,phone(84,136,'')+at(0,6,lock(V),.720),1)+
    T(128,272,'Your bank',28)+T(360,272,'Your network',27)+T(592,272,'Your phone',28))
save('gift-app',340,C(360,180,150,L)+D('M250 150H470V310H250Z',V)+D('M250 150H470V310H250Z','#00000000')+rr(262,162,196,136,4,'#0c0618')+C(322,226,17,W)+C(398,226,17,W)+C(326,229,8,R)+C(402,229,8,R)+D('M302 200L340 210M418 200L380 210','none',R,6)+
    at(360,112,rr(-140,-26,280,48,8,M)+rr(-18,-26,36,48,0,P)+D('M0 -26C-60 -90 -84 -34 0 -26C60 -90 84 -34 0 -26','none',P,12),1,-10)+rr(492,190,190,66,14,W)+T(587,233,'Free data!',30,V)+D('M492 214L462 226L492 236Z',W))
save('hook',360,at(360,240,phone(240,330,rr(-98,-60,196,150,14,'#efe6fd')))+D('M360 0V120C360 214 268 214 268 146','none',I,10)+D('M268 146L252 168M268 146L286 166','none',I,9)+
    rr(292,150,214,84,14,M)+T(399,186,'Your parcel',26,W)+T(399,218,'is waiting!',26,W)+T(150,130,'The hook',28,R)+arrow(170,144,236,176,R,5)+T(604,130,'The bait',28,M)+arrow(590,144,522,176,M,5))
save('link',270,rr(20,40,680,84,42,W)+at(70,78,lock('#8d839c'),.520)+f'<text x="106" y="94" font-size="30" font-weight="600" fill="#8d839c">mybank.com.<tspan fill="{R}" font-weight="800">secure-login.xyz</tspan>/verify</text>'+
    D('M284 112H512','none',R,6)+arrow(398,178,398,132,R)+T(398,212,'The real owner',30,R)+D('M108 112H270','none',LL,6)+T(172,166,'Only decoration',26,'#5a5766'))
save('mask-call',380,C(250,210,160,L)+at(250,380,person('thief','sly'),1.350)+at(352,170,rr(-6,64,12,130,5,I)+f'<ellipse rx="70" ry="82" fill="{W}" stroke="{V}" stroke-width="7"/>'+C(-24,-14,8,V)+C(24,-14,8,V)+D('M-30 20C-14 44 14 44 30 20','none',V,8))+C(352,370,26,S2)+
    at(570,190,phone(180,310,C(0,-66,38,P)+T(0,-54,'₦',36,W,750)+T(0,6,'Your Bank',28)+T(0,38,'calling...',23,'#5a5766',500)+C(-42,100,24,R)+C(42,100,24,G)+D('M-52 100H-32','none',W,6)+D('M34 100L40 107L52 93','none',W,6))))
save('fake-alert',380,at(200,170,phone(220,300,rr(-88,-104,176,128,14,'#efe6fd')+T(0,-68,'SMS',24,V)+T(0,-32,'Credit',26)+T(0,2,'₦48,000',30,G,750)))+at(520,170,phone(220,300,rr(-92,-130,184,56,12,V)+T(0,-94,'My bank',26,W)+T(0,-24,'New money',26)+T(0,26,'₦0',46,R,750)))+at(300,48,cross())+at(620,48,tick())+T(200,358,'Anyone can send this',25,R)+T(520,358,'Believe this one',25,G))
wave=lambda col:''.join(D(f'M{x} {-h}V{h}','none',col,7) for x,h in zip(range(-66,70,14),(8,16,28,18,32,12,24,34,14,8)))
save('voice',380,rr(20,24,328,332,22,W)+rr(372,24,328,332,22,W)+at(184,118,rr(-132,-52,264,104,52,L)+C(-92,0,28,V)+D('M-100 -13V13L-78 0Z',W)+at(38,0,wave(P)))+T(184,226,'New number',28)+T(184,262,'"Send 80,000 now!"',25,R)+at(184,314,cross())+
    at(536,250,person('dayo','happy'),.950)+T(536,290,"Dayo's own number",26)+at(536,324,tick()))
st=(('Stop it',D('M-26 -8H26V8H-26ZM0 -30V-8M-18 -30H18M-14 8V24','none',R,9)),('Change keys',key(V,46)),('Tell people',D('M-28 -10L20 -32V32L-28 10ZM-16 12V34','none',P,8)),('Report',D('M-24 -34H12L26 -20V34H-24ZM-10 -6H12M-10 12H12','none',M,7)),('Learn',D('M-32 -20C-18 -30 -6 -26 0 -18C6 -26 18 -30 32 -20V26C18 18 6 20 0 28C-6 20 -18 18 -32 26ZM0 -18V28','none',G,7)))
save('first-hour',300,D('M72 112H648','none',LL,8)+''.join(at(72+i*144,112,C(0,0,58,W)+at(-14 if i==1 else 0,0,ic))+at(72+i*144,40,num(i+1))+''.join(T(72+i*144,212+k*30,w,25) for k,w in enumerate(n.split(' '))) for i,(n,ic) in enumerate(st)))
save('shop-keys',350,rr(20,20,328,310,22,W)+rr(372,20,328,310,22,W)+at(130,246,person('mama','happy'),.880)+at(482,246,person('blessing','happy'),.880)+''.join(at(246,y,key(c,64),.900) for y,c in((70,V),(118,M),(166,G)))+at(604,118,key(G,64),.900)+T(184,286,'Mama',28)+T(536,286,'Blessing',28)+T(184,316,'Every door',24,'#5a5766',500)+T(536,316,'Sales only',24,'#5a5766',500))
save('restaurant',350,rr(470,20,230,250,16,V)+rr(494,120,182,12,4,LL)+rr(494,190,182,12,4,LL)+''.join(rr(x,y,38,44,8,c) for x,y,c in((504,76,M),(556,76,P),(608,76,W),(504,146,W),(556,146,M),(608,146,P)))+at(110,268,person('sade','happy'),.900)+at(318,268,person('man','ok'),.900)+rr(382,150,62,46,6,W,V,4)+D('M394 166H432M394 180H422','none',V,4)+arrow(196,130,238,130)+arrow(398,120,458,120)+T(110,308,'Visitor',28)+T(318,308,'Website',28)+T(585,308,'Server',28)+T(585,336,'and database',23,'#5a5766',500))
rows=lambda x,y:''.join(rr(x,y+i*30,w,14,7,R if i==3 else LL) for i,w in enumerate((130,104,142,136,96,122)))
save('watching',360,floor(300,360)+rr(300,40,190,220,12,I)+rr(510,40,190,220,12,I)+rr(312,52,166,196,6,W)+rr(522,52,166,196,6,W)+rows(324,70)+rr(532,150,20,80,4,P)+rr(562,120,20,110,4,P)+rr(592,164,20,66,4,P)+rr(622,86,20,144,4,R)+rr(652,140,20,90,4,P)+rr(380,260,30,40,0,I)+rr(590,260,30,40,0,I)+at(150,306,person('amina','ok'),1.150)+f'<circle cx="394" cy="167" r="0"/>'+rr(316,150,158,34,17,'none',R,5)+T(460,340,'This one is strange',28,R))
door=lambda c:rr(-80,-130,160,260,8,c)+rr(-60,-108,120,90,6,'#ffffff33')+rr(-60,2,120,106,6,'#ffffff33')+C(56,6,9,Y)
save('permission',350,floor(290,350)+at(200,164,door(P))+at(520,164,door(P))+at(296,212,rr(-52,-68,104,136,8,W,V,5)+D('M-32 -42H32M-32 -20H32M-32 2H14','none',LL,7)+D('M-30 42C-18 20 -12 56 0 36C8 24 14 48 32 34','none',V,5))+at(296,122,tick())+at(616,122,cross())+T(200,336,'With permission: a job',25,G)+T(530,336,'Without: a crime',25,R))
sign=lambda x,y,n,t:D(f'M{x} {y}V{y+72}','none','#6b4a2e',9)+rr(x-110,y-36,220,52,10,V)+T(x+4,y-2,t,24,W)+at(x-110,y-38,num(n,M),.750)
save('road',360,D('M0 230C180 180 520 180 720 230V360H0Z','#cfe5d6')+C(600,70,40,'#f7d9f3')+D('M300 360C330 300 180 290 250 252C330 212 470 236 440 196L456 196C500 236 370 226 330 262C300 292 470 300 440 360Z','#5a5766')+sign(140,270,1,'Help one person')+sign(590,262,2,'Learn the basics')+sign(210,128,3,'Practise legally')+sign(560,150,4,'Show your work'))

# ---------- the other courses
def hs(wall,roof,door_,win,extra=''): return D('M0 -96L92 -26H-92Z',roof,I,5)+rr(-74,-26,148,112,0,wall,I,5)+rr(-20,18,40,68,3,door_,I,5)+rr(-58,-4,30,30,3,win,I,5)+rr(28,-4,30,30,3,win,I,5)+extra
bricks=D('M-74 2H74M-74 30H74M-74 58H74M-44 -26V2M10 -26V2M-10 30V58M44 30V58M-48 58V86M40 58V86','none','#b9a9d3',3)
save('three-workers',340,''.join(rr(x,24,212,230,22,W) for x in(22,254,486))+at(128,158,D('M0 -96L92 -26H-92Z',W,I,5)+rr(-74,-26,148,112,0,W,I,5)+bricks+rr(-20,18,40,68,3,W,I,5)+rr(-58,-4,30,30,3,W,I,5)+rr(28,-4,30,30,3,W,I,5))+at(360,158,hs('#f7d9f3',P,M,'#dfe9f7'))+rr(500,38,184,202,14,'#1a1030')+at(592,158,hs('#f7d9f3',P,M,'#ffe27a',''),.950)+T(128,294,'HTML',30)+T(360,294,'CSS',30)+T(592,294,'JavaScript',30)+T(128,324,'builds',24,'#5a5766',500)+T(360,324,'paints',24,'#5a5766',500)+T(592,324,'switches on',24,'#5a5766',500))
win=lambda x:rr(x,24,328,290,16,W,I,5)+D(f'M{x} 62H{x+328}','none',I,5)+''.join(C(x+22+i*18,43,5,c) for i,c in enumerate((R,Y,G)))
serif='font-family="Times New Roman,Times,serif"'
save('before-after',380,win(20)+win(372)+T(36,104,"Bimpe's Braids",32,I,700,'start',serif)+T(36,144,'Neat braids, fair price.',25,I,400,'start',serif)+T(36,178,'Open Monday to Saturday.',25,I,400,'start',serif)+T(36,212,'Book now',25,'#1a3fd0',400,'start',serif+' text-decoration="underline"')+
    D('M375 65H697V160H375Z',V)+T(536,124,"Bimpe's Braids",33,W,800)+T(536,200,'Neat braids, fair price.',24,I,500)+T(536,232,'Open Monday to Saturday.',22,'#5a5766',500)+rr(456,252,160,46,23,M)+T(536,283,'Book now',25,W)+T(184,356,'Only HTML',28)+T(536,356,'HTML and CSS',28))
save('switch',320,rr(120,50,150,190,18,W,V,6)+rr(164,86,54,116,10,L)+rr(168,90,46,54,8,V)+D('M250 262C236 226 206 196 196 156C192 138 214 132 222 148L242 188C262 180 296 190 300 214L306 262Z',S1)+D('M292 142C370 110 420 110 474 130','none',V,6,'stroke-dasharray="2 14"')+C(560,130,86,'#fff0b8')+C(560,120,52,Y)+rr(538,166,44,38,6,I)+D('M544 122L554 138L566 138L576 122','none',W,5)+''.join(D(d,'none',Y,7) for d in('M560 22V38','M462 122H446','M658 122H674','M488 52L478 42','M632 52L642 42'))+T(195,300,'You press',30)+T(560,300,'Something happens',30))
days=(('Mon',30),('Tue',30),('Wed',29),('Thu',30),('Fri',30),('Sat',24),('Sun',10))
save('bread',380,rr(20,20,680,340,20,W)+T(48,62,'Loaves sold',28,I,700,'start')+D('M48 300H672','none',LL,4)+''.join(rr(60+i*89,300-n*5.700,62,n*5.700,8,R if n<11 else P)+T(91+i*89,288-n*5.700,str(n),26)+T(91+i*89,336,d,25,R if n<11 else I) for i,(d,n) in enumerate(days)))
save('three-reasons',320,bubble(22,40,212,170,W)+bubble(254,40,212,170,W)+bubble(486,40,212,170,W,'r')+at(128,110,C(0,-10,34,Y)+rr(-14,22,28,22,5,I)+D('M-10 -10L0 2L10 -10','none',W,5))+at(360,114,C(0,0,44,M)+C(-15,-8,5,W)+C(15,-8,5,W)+D('M-22 10C-10 32 10 32 22 10Z',W))+at(592,116,D('M0 -48L52 -6H-52Z',V)+rr(-38,-8,76,54,0,P)+D('M0 34C-24 18 -20 -2 0 10C20 -2 24 18 0 34Z',W))+T(128,196,'It helps me',26)+T(360,196,'I felt it',26)+T(592,196,"It's home",26)+T(360,282,'Why people stop and watch',28,V))
bus=D('M-150 40V-60C-150 -78 -140 -86 -122 -86H96C130 -86 150 -30 152 0V40Z',Y)+D('M-150 8H152V20H-150Z',I)+''.join(rr(x,-70,46,38,6,'#cfe3f5') for x in(-134,-78,-22,34))+D('M92 -70C116 -66 126 -44 130 -32H92Z','#cfe3f5')+C(-92,42,26,I)+C(92,42,26,I)+C(-92,42,10,W)+C(92,42,10,W)+rr(-122,-24,150,28,6,M)+T(-47,-3,'Buy my drink',21,W,700)
save('advert-bus',350,at(360,110,bus)+D('M0 178H720','none','#b7abc8',5)+rr(24,222,190,96,18,W)+rr(265,222,190,96,18,W)+rr(506,222,190,96,18,W)+T(119,264,'A company',26)+T(119,296,'pays',24,'#5a5766',500)+T(360,264,'YouTube',26)+T(360,296,'keeps a part',24,'#5a5766',500)+T(601,264,'You',26)+T(601,296,'get a part',24,'#5a5766',500)+arrow(218,270,258,270,G)+arrow(459,270,499,270,G))

# ================= Software development =================
GR='#5a5766'
card=lambda x,y,w,h,f=W:rr(x,y,w,h,22,f)
code=lambda x,y,s,z=26,f=I,a='middle':f'<text x="{x}" y="{y}" font-size="{z}" font-weight="650" fill="{f}" text-anchor="{a}" font-family="ui-monospace,Menlo,Consolas,monospace">{e(s)}</text>'
pot=lambda:D('M-52 -20H52V20C52 44 34 50 0 50C-34 50 -52 44 -52 20Z','#4a4458')+rr(-60,-30,120,14,7,I)+D('M-20 -44C-30 -56 -10 -62 -20 -76M4 -44C-6 -56 14 -62 4 -76M28 -44C18 -56 38 -62 28 -76','none','#b7abc8',5)
book=lambda:rr(-50,-40,100,84,6,M)+rr(-42,-32,84,68,3,W)+D('M0 -32V36M-34 -16H-8M-34 0H-8M-34 16H-8M10 -16H34M10 0H34M10 16H34','none',LL,4)
ring=lambda:D('M-46 -20C-54 -8 -54 8 -46 20M46 -20C54 -8 54 8 46 20','none',R,6)
save('iya-bola-rush',400,C(360,220,190,L)+at(360,400,person('iya','worry'),1.500)+at(130,170,ring()+phone(66,112,C(0,-14,14,G)+T(0,34,'...',22)),1.250,-10)+at(590,170,ring()+phone(66,112,C(0,-14,14,G)+T(0,34,'...',22)),1.250,10)+''.join(at(x,y,rr(-46,-30,92,60,4,'#e8d3ae')+D('M-32 -10H28M-32 6H12','none','#8a6a3c',4),1,r) for x,y,r in((92,340,-12),(170,362,8),(560,356,-8),(640,336,14)))+T(608,56,'12 to 3 pm',30,V))
save('front-back-book',350,''.join(card(x,24,212,220) for x in(22,254,486))+at(128,226,person('bola','happy'),.620)+rr(40,196,176,34,6,P)+rr(40,190,176,12,4,V)+at(360,150,pot(),1.150)+at(592,140,book(),1.250)+arrow(236,120,250,120)+arrow(468,120,482,120)+T(128,286,'Frontend',30)+T(360,286,'Backend',30)+T(592,286,'Database',30)+T(128,320,'the counter',24,GR,500)+T(360,320,'the kitchen',24,GR,500)+T(592,320,'the book',24,GR,500))
save('team',380,''.join(at(x,y,person(w,'happy'),.640)+T(x,y+32,a,24)+(T(x,y+60,b,24) if b else '') for x,y,w,a,b in((110,160,'amaka','Product','manager'),(360,160,'bimpe','Designer',''),(600,160,'segun','Tester',''),(262,330,'bola','Frontend',''),(490,330,'chinedu','Backend',''))))
save('two-countries',360,at(140,170,phone(170,270,C(0,-54,34,G)+D('M-22 -50A22 22 0 0 1 22 -50Z',W)+T(0,20,'Android',28)+T(0,62,'Kotlin',30,G)))+at(580,170,phone(170,270,C(0,-54,34,'#8d839c')+C(0,-54,18,W)+T(0,20,'iPhone',28)+T(0,62,'Swift',30,R)))+D('M232 214C300 130 420 130 488 214','none',V,16)+''.join(D(f'M{x} {y}V214','none',V,5) for x,y in((284,172),(322,154),(360,150),(398,154),(436,172)))+D('M232 214H488','none',V,10)+T(360,262,'One code',30,V)+T(360,296,'for both',30,V))
def seg(a0,a1,col):
    import math
    x=lambda a:360+122*math.cos(math.radians(a)); y=lambda a:196+122*math.sin(math.radians(a))
    a=math.radians(a1); tx,ty=-math.sin(a),math.cos(a); X,Y_=x(a1),y(a1)
    return D(f'M{x(a0):.1f} {y(a0):.1f}A122 122 0 0 1 {X:.1f} {Y_:.1f}','none',col,12)+D(f'M{X-18*tx-14*math.cos(a):.1f} {Y_-18*ty-14*math.sin(a):.1f}L{X:.1f} {Y_:.1f}L{X-18*tx+14*math.cos(a):.1f} {Y_-18*ty+14*math.sin(a):.1f}','none',col,10)
save('game-loop',400,seg(-60,30,V)+seg(65,150,M)+seg(180,252,P)+at(360,74,num(1))+at(478,262,num(2,M))+at(242,262,num(3,P))+T(360,190,'60 times',30)+T(360,224,'a second',26,GR,500)+T(360,34,'What did they press?',26)+T(590,258,'Move',25)+T(590,288,'everything',25)+T(112,268,'Draw it again',25)+at(360,356,D('M-90 18V-14C-90 -24 -84 -28 -74 -28H60C80 -28 90 -4 92 18Z',Y)+''.join(rr(x,-20,26,18,4,'#cfe3f5') for x in(-80,-48,-16,16))+C(-54,20,14,I)+C(54,20,14,I),.900))
save('everywhere',380,''.join(card(x,y,216,162) for x,y in((20,16),(252,16),(484,16),(136,200),(368,200)))+at(128,80,rr(-26,-48,52,90,8,I)+rr(-18,-40,36,24,3,'#bfe6cf')+''.join(C(-12+12*i,-4+13*j,4,W) for i in range(3) for j in range(3)))+at(360,78,rr(-52,-40,104,66,7,I)+rr(-44,-32,88,50,3,'#cfe3f5')+rr(-66,28,132,10,5,'#8d839c'))+at(592,80,rr(-38,-32,76,64,16,P)+C(-15,-4,8,W)+C(15,-4,8,W)+D('M-12 16H12M0 -32V-46','none',W,5)+C(0,-50,6,M))+at(244,268,car(M),.900)+at(476,262,D('M-44 24C-70 24 -70 -8 -44 -10C-40 -40 6 -46 16 -18C50 -26 62 24 30 24Z',LL))+T(128,158,'Machines',26)+T(360,158,'Laptops',26)+T(592,158,'AI',26)+T(244,342,'Cars',26)+T(476,342,'The cloud',26))
save('translator',330,at(110,250,person('bola','ok'),.800)+card(200,60,150,70)+code(275,104,'say hello',22,V)+at(410,150,rr(-54,-56,108,112,18,V)+T(0,-6,'Transl-',24,W)+T(0,24,'ator',24,W))+rr(516,70,180,140,14,I)+code(606,116,'01101000',26,'#7fe0a8')+code(606,150,'01100101',26,'#7fe0a8')+code(606,184,'01101100',26,'#7fe0a8')+arrow(296,150,346,150)+arrow(468,150,508,150)+T(110,290,'You',28)+T(410,290,'Language',28)+T(606,290,'Computer',28))
hut=lambda x,y,c,n,l:rr(x-96,y-10,192,84,6,W)+D(f'M{x-110} {y-8}L{x} {y-66}L{x+110} {y-8}Z',c)+T(x,y+26,n,25)+T(x,y+58,l,23,GR,550)
save('street',400,floor(380,400)+hut(124,86,V,'Web','JavaScript')+hut(360,86,M,'AI, data','Python')+hut(596,86,G,'Phones','Kotlin, Swift')+D('M0 200H720','none','#cbbbe6',26)+D('M20 200H700','none',W,4,'stroke-dasharray="20 22"')+hut(124,296,'#e07b1f','Games','C#, C++')+hut(360,296,'#2f7fb8','Banks','Java')+hut(596,296,R,'Machines','C, C++'))
jar=lambda x,c:rr(x-18,-30,36,52,7,c)+rr(x-14,-42,28,14,4,I)
save('library-framework',360,card(20,20,328,320)+card(372,20,328,320)+at(110,150,pot(),1)+at(240,170,jar(-26,M)+jar(22,G)+jar(70,Y))+rr(414,60,244,150,4,'#e8effa',V,6)+D('M536 60V140M414 140H600M600 140V210','none',V,6)+T(474,108,'Room',23,GR,550)+T(596,108,'Room',23,GR,550)+T(506,184,'Kitchen',23,GR,550)+T(184,262,'Library',30)+T(184,300,"You're in charge",25,GR,500)+T(536,262,'Framework',30)+T(536,300,'Follow the plan',25,GR,500))
plate=lambda y,c,a,b:D(f'M360 {y-46}L640 {y}L360 {y+46}L80 {y}Z',c)+D(f'M80 {y}V{y+20}L360 {y+66}L640 {y+20}V{y}L360 {y+46}Z','#00000033')+T(360,y-4,a,28,W)+T(360,y+24,b,23,'#ffffffcc',550)
save('stack',380,plate(290,G,'Database','MongoDB')+plate(190,P,'Backend','Node, Express')+plate(90,M,'Frontend','React'))
save('github',350,at(160,150,D('M-96 -70H40L20 -30L46 0L30 40H-96Z',I)+D('M-84 -58H26L10 -30L32 0L20 28H-84Z','#bcd6ee')+D('M56 -70H96V40H46L62 0L36 -30Z',I)+rr(-116,48,236,16,8,'#8d839c')+D('M-50 -58L-30 -20L-46 28M-30 -20L-10 -8','none',I,4))+arrow(300,140,372,140,G)+D('M432 250C370 250 366 172 424 164C424 84 540 70 566 136C640 120 680 250 606 250Z',W)+''.join(rr(446,y,160,30,8,c)+T(526,y+22,n,22,W) for y,c,n in((132,LL,'Monday'),(168,P,'Tuesday'),(204,V,'Wednesday')))+T(160,304,'The laptop broke',27,R)+T(530,304,"The work didn't",27,G))
stp=(('Ask',D('M-26 -20H26V12H-2L-16 28V12H-26Z',P)),('Draw',D('M-24 24L-18 4L16 -30L30 -16L-4 18Z',M)),('Build',D('M-28 4H-2V26H-28ZM2 4H28V26H2ZM-14 -22H12V0H-14Z','#e07b1f')),('Test',D('M-18 -4L-4 12L22 -20','none',G,10)),('Go live',D('M0 -32C16 -16 18 4 12 18H-12C-18 4 -16 -16 0 -32ZM-12 8L-26 24L-10 20M12 8L26 24L10 20',R)),('Listen',D('M-8 26C-20 26 -22 10 -16 2C-26 -30 26 -36 24 -8C22 8 8 6 6 18C4 26 0 28 -8 26Z',V)))
save('six-steps',330,''.join(at(130+(i%3)*230,(72 if i<3 else 228),C(0,0,48,W)+at(0,0,ic)+at(-46,-34,num(i+1),.800)+T(0,80,n,27)) for i,(n,ic) in enumerate(stp))+''.join(arrow(x,y,x+60,y,LL) for y in(72,228) for x in(204,434)))
save('three-roads',380,floor(330,380)+''.join(at(x,330,person(w,'happy'),.900)+rr(x-76,20,152,56,12,c)+T(x,57,n,28,W) for x,w,c,n in((124,'bola',V,'Web'),(360,'segun',G,'Games'),(596,'bimpe',M,'Design')))+T(124,364,'Bola',26)+T(360,364,'Segun',26)+T(596,364,'Bimpe',26))
save('ai-page',380,rr(150,20,420,340,16,W,I,5)+D('M150 66H570','none',I,5)+''.join(C(174+i*20,43,6,c) for i,c in enumerate((R,Y,G)))+rr(153,68,414,72,0,V)+T(360,114,'Iya Bola Foods',32,W,800)+T(190,186,'Jollof',26,I,600,'start')+T(530,186,'₦1,500',26,I,600,'end')+T(190,232,'Pizza',26,I,600,'start')+T(530,232,'₦4,500',26,I,600,'end')+T(360,284,'Best Restaurant 2024',26,M)+T(360,332,'Call 0700 111 2222',26,I,600)+''.join(f'<ellipse cx="{x}" cy="{y}" rx="{w}" ry="25" fill="none" stroke="{R}" stroke-width="6"/>' for x,y,w in((360,223,192),(360,275,156),(360,323,140)))+at(98,223,cross(),1.200)+at(98,275,cross(),1.200)+at(98,323,cross(),1.200))
nd=lambda x,y,c,n,w=132:rr(x-w/2,y-30,w,60,30,c)+T(x,y+10,n,27,W)
save('dev-map',380,D('M100 190H470','none',LL,14)+D('M470 190C530 190 520 74 600 74M470 190H600M470 190C530 190 520 306 600 306','none',LL,14)+nd(92,190,V,'HTML')+nd(258,190,P,'CSS')+nd(436,190,M,'JavaScript',176)+nd(612,74,V,'Web')+nd(612,190,G,'Mobile')+nd(612,306,'#e07b1f','Games')+T(92,132,'Start',28,V)+arrow(92,142,92,156,V,5))

# ================= HTML =================
save('tag',290,rr(26,60,170,96,16,V)+code(111,120,'<h1>',40,W)+rr(210,60,296,96,16,W)+T(358,120,'Iya Bola Foods',34)+rr(520,60,174,96,16,V)+code(607,120,'</h1>',40,W)+T(111,204,'Open',30,V)+T(358,204,'What is inside',30)+T(607,204,'Close',30,V)+T(607,240,'see the slash /',24,GR,500))
save('headings',350,rr(40,30,180,250,8,V)+rr(52,30,8,250,0,'#ffffff44')+T(140,140,'Iya Bola',27,W)+T(140,172,'Foods',27,W)+T(130,322,'h1: the cover',27)+rr(290,30,390,250,10,W)+T(316,76,'Our food',32,P,800,'start')+T(346,120,'Rice',26,M,700,'start')+D('M346 138H560','none',LL,7)+T(346,176,'Swallow',26,M,700,'start')+D('M346 194H600','none',LL,7)+T(316,244,'How to order',32,P,800,'start')+code(656,76,'h2',28,P,'end')+code(656,120,'h3',28,M,'end')+code(656,176,'h3',28,M,'end')+code(656,244,'h2',28,P,'end')+T(485,322,'h2: chapters, h3: parts inside',27))
save('link-door',330,floor(290,330)+rr(250,30,200,260,6,V)+rr(266,46,168,244,3,P)+rr(284,96,132,82,8,W)+T(350,130,'Order on',25)+T(350,162,'WhatsApp',25)+C(416,214,8,Y)+T(116,120,'What people',27)+T(116,152,'read',27)+arrow(170,140,274,140,V,5)+arrow(458,216,520,216,G,6)+at(602,170,rr(-60,-50,120,88,24,G)+D('M-38 34L-50 62L-12 38Z',G)+T(0,6,'Chat',30,W))+code(602,270,'href',34,G))
save('alt-call',350,at(120,350,person('bola','happy'),1.150)+at(176,196,rr(-13,-32,26,64,6,I),1,-14)+bubble(238,36,284,132,W)+T(380,82,'"Jollof rice, with',25)+T(380,114,'fried plantain',25)+T(380,146,'and an egg"',25)+C(610,240,92,W)+C(610,240,74,'#efe6fd')+D('M560 236C572 192 634 188 652 228C660 262 584 280 560 236Z','#e2621b')+C(636,262,20,W)+C(636,262,9,Y)+D('M578 278C590 266 606 266 612 280','none',Y,12))
save('lists',350,card(20,20,328,310)+card(372,20,328,310)+at(94,120,D('M-40 -20H40L48 60H-48Z',M)+D('M-18 -20C-18 -56 18 -56 18 -20','none',V,7))+''.join(C(172,y-9,7,V)+T(190,y,n,27,I,600,'start') for y,n in((92,'Rice'),(134,'Pepper'),(176,'Tomatoes')))+at(450,128,pot(),.850)+''.join(T(520,y,f'{i+1}.',27,V,800,'start')+T(552,y,n,27,I,600,'start') for i,(y,n) in enumerate(((92,'Fry'),(134,'Add water'),(176,'Add rice'))))+code(184,250,'<ul>',36,V)+T(184,292,'Any order',26,GR,500)+code(536,250,'<ol>',36,V)+T(536,292,'In this order',26,GR,500))
sus=(('Not','closed'),('Wrong','order'),('Missing','quote'),('Spelling',''),('Wrong','file name'))
save('suspects',330,''.join(at(80+i*140,150,rr(-62,-118,124,236,10,W)+rr(-46,-104,92,96,6,'#ddd0f0')+C(0,-64,22,I)+D('M-34 -8C-34 -40 34 -40 34 -8Z',I)+T(0,-54,'?',30,W,800)+T(0,40,a,24)+T(0,70,b,24)+T(0,104,str(i+1),26,R,800)) for i,(a,b) in enumerate(sus))+T(360,308,'Nearly always one of these five',26,R))
save('table',330,''.join(rr(200+(j*190),40+i*66,186,62,4,(V if i==0 else (L if i==1 else W))) for i in range(3) for j in range(2))+T(293,81,'Food',27,W)+T(483,81,'Price',27,W)+T(293,147,'Jollof',27)+T(483,147,'₦1,500',27)+T(293,213,'Amala',27)+T(483,213,'₦1,800',27)+code(640,80,'th',34,V)+D('M582 70H602','none',V,5)+code(98,148,'tr',34,P)+D('M124 138H190','none',P,5)+code(640,212,'td',34,GR)+D('M582 202H602','none',GR,5)+T(360,282,'th: heading, tr: row, td: box',27))
cel=lambda x,y,w,h,c,n='',f=I:rr(x,y,w-4,h-4,4,c)+(T(x+w/2-2,y+h/2+7,n,25,f) if n else '')
save('spans',330,cel(40,40,130,160,V,'Saturday',W)+cel(170,40,150,80,W,'Yam')+cel(170,120,150,80,W,'Fried rice')+cel(400,40,100,80,W,'Friday')+cel(500,40,90,80,W,'Akara')+cel(590,40,90,80,W,'Ofada')+cel(400,120,100,80,W,'Sunday')+cel(500,120,180,80,V,'In church',W)+code(180,256,'rowspan',32,V)+T(180,292,'stands tall',26,GR,500)+code(540,256,'colspan',32,V)+T(540,292,'lies down',26,GR,500))
save('page-shape',420,rr(140,20,440,380,14,W,I,5)+rr(154,34,412,92,8,V)+code(176,72,'header',28,W,'start')+rr(330,82,222,34,8,P)+code(441,107,'nav',24,W)+rr(154,138,412,176,8,'#efe6fd')+code(176,174,'main',28,V,'start')+rr(176,190,368,50,8,W)+code(360,223,'section',24,GR)+rr(176,250,368,50,8,W)+code(360,283,'section',24,GR)+rr(154,326,412,60,8,'#4a4458')+code(176,365,'footer',28,W,'start')+T(70,90,'Head',28)+T(70,236,'Belly',28)+T(70,366,'Feet',28))
fp=lambda x,y:at(x,y,''.join(D(f'M{-r} {r*1.1}C{-r*1.2} {-r*1.3} {r*1.2} {-r*1.3} {r} {r*1.1}','none',M,6) for r in(12,26,40,54)))
save('class-id',350,card(20,20,328,310)+card(372,20,328,310)+''.join(at(x,218,person(w,'happy').replace(c,V),.600) for x,w,c in((92,'bola','#e07b1f'),(184,'bimpe','#d1306f'),(276,'segun','#2f7fb8')))+fp(536,126)+code(184,262,'class',34,V)+T(184,300,'Many can wear it',25,GR,500)+code(536,262,'id',34,M)+T(536,300,'Only one has it',25,GR,500))
save('families',330,card(20,20,328,290)+card(372,20,328,290)+''.join(rr(56,y,256,44,6,c)+code(184,y+31,n,24,W) for y,c,n in((44,V,'<h2>'),(94,P,'<p>'),(144,M,'<ul>')))+D('M400 78H448M400 128H430M596 128H672M560 78H672','none',LL,9)+rr(456,56,96,44,22,M)+code(504,86,'<a>',24,W)+rr(438,106,150,44,22,P)+code(513,136,'<strong>',24,W)+D('M400 178H650','none',LL,9)+T(184,236,'Block',30)+T(184,272,'Takes the whole row',25,GR,500)+T(536,236,'Inline',30)+T(536,272,'Sits in a line',25,GR,500))
sk=lambda x,y,w,h:f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="3" fill="none" stroke="#4a4458" stroke-width="4" stroke-dasharray="60 3 20 2"/>'
save('newspaper',420,rr(120,16,480,388,4,'#fffdf5')+''.join(D(f'M120 {y}H600','none','#dfe6f2',2) for y in range(46,400,30))+sk(140,34,440,66)+T(360,76,'Name of paper, menu',26,'#4a4458')+sk(140,114,270,96)+T(275,170,'Story 1',26,'#4a4458')+sk(140,222,270,104)+T(275,268,'Story 2',26,'#4a4458')+T(275,300,'"quote"',24,M)+sk(424,114,156,212)+T(502,160,'Events',26,'#4a4458')+D('M440 184H564M440 214H564M440 244H564M502 184V276','none','#4a4458',3)+sk(140,340,440,48)+T(360,374,'How to reach us',26,'#4a4458')+at(640,330,D('M-14 60L-20 84L4 74L60 -50L42 -58Z',Y)+D('M-20 84L-14 60L4 74Z','#4a4458'),1))
save('form-parts',340,card(150,24,420,216)+T(180,72,'Your name',28,I,700,'start')+rr(180,88,360,56,10,'#f6f1fd',LL,4)+T(200,126,'Ada|',28,I,500,'start')+rr(180,166,220,52,26,V)+T(290,201,'Book my plate',25,W)+code(66,72,'label',27,P)+D('M108 64H168','none',P,5)+code(646,126,'input',27,M)+D('M552 116H596','none',M,5)+code(500,201,'button',27,V)+D('M412 192H442','none',V,5)+T(360,300,'The question, the space, the send',27))
save('pattern',300,rr(60,40,290,84,14,V)+code(205,96,'[A-Z]{3}',40,W)+rr(370,40,290,84,14,M)+code(515,96,'[0-9]{4}',40,W)+T(205,172,'3 capital letters',27)+T(515,172,'4 numbers',27)+rr(250,204,220,64,12,W)+code(360,248,'EPE2027',36,I))
save('get-post',350,card(20,20,328,310)+card(372,20,328,310)+rr(52,60,264,140,6,'#fff6df','#d8c48e',4)+D('M184 74V186','none','#d8c48e',4)+T(116,112,'food:',25)+T(116,144,'jollof',25)+rr(258,72,44,50,3,M)+D('M200 144H300M200 168H280','none','#8a6a3c',4)+rr(414,60,244,140,6,V)+D('M414 64L536 140L658 64','none',W,6)+C(536,140,22,R)+at(536,146,lock(W),.300)+T(184,248,'GET',34,V)+T(184,288,'Anyone can read it',25,GR,500)+T(536,248,'POST',34,V)+T(536,288,"It's inside",25,GR,500))
def ph3(w,h): return rr(0,0,w,h,6,'#cfe3f5')+C(w*.75,h*.26,h*.12,Y)+D(f'M0 {h}L{w*.3} {h*.45}L{w*.5} {h*.7}L{w*.68} {h*.5}L{w} {h}Z',G)
save('srcset',350,at(40,60,ph3(80,54))+at(24,142,ph3(130,86))+at(14,250,ph3(150,80))+''.join(arrow(190,y,300,y) for y in(86,184,290))+at(360,86,phone(56,90,''))+at(372,184,rr(-60,-42,120,84,10,I)+rr(-52,-34,104,68,4,W))+at(384,284,rr(-70,-46,140,84,8,I)+rr(-62,-38,124,68,4,W)+rr(-88,40,176,12,6,'#8d839c'))+T(494,96,'Small phone',28,I,650,'start')+T(494,194,'Tablet',28,I,650,'start')+T(494,298,'Laptop',28,I,650,'start'))
save('graph',400,rr(130,40,540,330,4,W)+''.join(D(f'M{x} 40V370','none','#d6e3f5',2) for x in range(130,671,30))+''.join(D(f'M130 {y}H670','none','#d6e3f5',2) for y in range(40,371,30))+arrow(130,40,420,40,V)+arrow(130,40,130,340,M)+T(440,30,'x: across',28,V,700,'start')+T(64,220,'y:',28,M)+T(64,252,'down',28,M)+T(100,34,'0,0',26)+rr(190,130,150,150,0,V)+C(520,210,70,Y)+C(520,210,6,I)+D('M520 210H590','none',I,4)+T(554,200,'r',26))
save('details',330,rr(90,30,540,76,14,W)+D('M124 56L140 68L124 80Z',V)+T(160,78,'Do you deliver on Sunday?',28,I,650,'start')+rr(90,122,540,170,14,W)+D('M120 150L144 150L132 168Z',V)+T(160,170,'Can I pay when it comes?',28,I,650,'start')+rr(116,196,488,74,10,'#efe6fd')+T(140,242,"Yes, if it's below ₦10,000",27,V,600,'start'))
sun=C(0,0,24,Y)+''.join(D('M0 -34V-44','none',Y,6,f'transform="rotate({a})"') for a in range(0,360,45))
save('everyone',360,''.join(card(x,20,212,236) for x in(22,254,486))+at(128,256,person('ade','happy'),.860)+D('M184 90C194 102 194 120 184 132M198 80C214 98 214 124 198 142','none',M,6)+at(360,256,person('blessing','happy'),.860)+at(318,224,C(0,-22,19,S3)+D('M-26 26C-30 -6 28 -6 28 26Z',Y))+at(592,256,person('alhaji','ok'),.860)+at(662,58,sun,.800)+T(128,300,'By listening',26)+T(360,300,'With one hand',26)+T(592,300,'In bright sun',26)+T(360,340,'One page for everybody',27,V))
save('link-preview',380,card(24,24,316,330,'#e4dcf4')+card(380,24,316,330,'#e4dcf4')+rr(44,70,276,70,12,W)+T(60,112,'http://iyabola...',26,'#1a3fd0',500,'start')+T(182,220,'Who sent this?',27,R)+at(182,280,cross(),1.200)+rr(400,48,276,220,12,W)+rr(400,48,276,112,12,'#f7d7bd')+C(538,104,44,W)+D('M508 104C516 78 552 76 566 98C570 118 522 126 508 104Z','#e2621b')+C(556,114,9,Y)+T(416,196,'Iya Bola Foods',26,I,800,'start')+T(416,228,'Hot jollof every',22,GR,500,'start')+T(416,254,'day from 11am',22,GR,500,'start')+at(538,312,tick(),1.200))
save('paths',400,rr(60,30,600,340,8,W,V,8)+D('M360 34V150M360 220V366M64 210H200M270 210H356','none',V,8)+rr(300,362,120,16,0,'#f1eafc')+T(208,84,'img',32,M)+rr(136,104,150,56,8,L)+T(211,141,'logo.png',26)+T(140,262,'pages',30,P)+rr(130,284,160,56,8,L)+T(210,321,'menu.html',26)+T(516,84,'The house',28,GR)+rr(430,250,184,56,8,V)+T(522,287,'index.html',26,W)+D('M470 246C460 170 400 180 316 140','none',G,6,'stroke-dasharray="2 13"')+arrow(326,145,300,134,G)+code(530,150,'img/logo.png',24,G)+D('M236 280V176','none',M,6,'stroke-dasharray="2 13"')+arrow(236,186,236,168,M)+rr(250,186,190,38,8,'#fbe3f9')+code(345,213,'../img/logo.png',20,M))
save('weight',360,''.join(T(200,y+36,n,28,I,650,'end')+rr(220,y,w,52,10,c) for y,n,w,c in((26,'Pictures',460,R),(96,'Video, maps',300,'#e07b1f'),(166,'Scripts',140,P),(236,'Your HTML',14,G)))+T(450,62,'The goat',28,W)+T(360,336,'Always begin from the top',28,V))
save('ai-check',380,rr(30,24,290,332,14,W,I,5)+D('M30 68H320','none',I,5)+rr(33,70,284,60,0,V)+T(175,110,"Tolu's Tailoring",27,W)+rr(54,150,242,96,10,'#fdeeec',R,5)+T(175,190,'"The best!"',26)+T(175,224,'Sandra K.',26,R)+D('M54 276H290M54 304H250M54 332H270','none',LL,9)+''.join(at(396,y,tick(),.800)+T(430,y+9,n,28,I,650,'start') for y,n in((52,'Facts'),(108,'Claims'),(164,'Links'),(220,'Structure'),(276,'People'),(332,'On a phone'))))
print(len(os.listdir(OUT)))
