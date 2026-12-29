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
    skin,shirt={'sade':(S1,M),'chinedu':(S2,V),'mama':(S3,P),'tunde':(S2,'#2f7fb8'),'dayo':(S1,G),'amina':(S3,V),'blessing':(S2,'#d9742b'),'aunty':(S1,'#b0276f'),'thief':(S2,'#2b2438'),'man':(S3,W)}[who]
    o=''
    if who=='sade': o+=''.join(D(f'M{x} -190C{x-6} -140 {x-4} -90 {x+k} -40','none','#1c1210',13) for x,k in ((-52,-8),(-42,-4),(42,4),(52,8)))
    if who=='amina': o+=D('M-66 -10C-84 -90 -72 -225 0 -228C72 -225 84 -90 66 -10Z',P)
    o+=D('M-96 0C-96 -52 -70 -76 -26 -82L26 -82C70 -76 96 -52 96 0Z',shirt)
    if who=='man': o+=D('M-26 -82L0 -50L26 -82','none',L,5)
    o+=D('M-19 -112H19V-82C19 -60 -19 -60 -19 -82Z',skin,extra='')+D('M-19 -98C-8 -88 8 -88 19 -98V-90C8 -78 -8 -78 -19 -90Z','#00000022')
    if who not in('amina',): o+=C(-49,-152,9,skin)+C(49,-152,9,skin)
    o+=f'<ellipse cx="0" cy="-154" rx="48" ry="56" fill="{skin}"/>'
    H='#1c1210'
    if who=='sade': o+=D('M-51 -150C-56 -205 -30 -222 0 -222C30 -222 56 -205 51 -150C44 -176 26 -190 0 -192C-26 -190 -44 -176 -51 -150Z',H)+C(0,-226,20,H)
    if who in('chinedu','man','dayo'): o+=D('M-49 -160C-52 -204 -28 -217 0 -217C28 -217 52 -204 49 -160C44 -182 30 -188 0 -188C-30 -188 -44 -182 -49 -160Z',H)
    if who=='tunde': o+=D('M-50 -164C-64 -226 -30 -240 0 -240C30 -240 64 -226 50 -164C44 -184 30 -190 0 -190C-30 -190 -44 -184 -50 -164Z',H)
    if who=='chinedu': o+=f'<g fill="none" stroke="{I}" stroke-width="4"><circle cx="-19" cy="-154" r="14"/><circle cx="19" cy="-154" r="14"/><path d="M-5 -154H5"/></g>'
    if who in('mama','aunty'):
        g=V if who=='mama' else '#e08a1e'
        o+=D('M-54 -168C-72 -214 -40 -252 4 -246C52 -256 78 -210 54 -168C30 -184 -30 -184 -54 -168Z',g)+D('M-46 -186C-14 -202 20 -202 50 -188M-34 -216C-8 -226 22 -226 44 -214','none','#ffffff55',5)
        o+=C(-49,-138,5,Y)+C(49,-138,5,Y)
    if who=='blessing': o+=D('M-50 -158C-54 -208 -28 -220 0 -220C28 -220 54 -208 50 -158C40 -184 24 -194 0 -194C-24 -194 -40 -184 -50 -158Z',H)+C(-44,-218,19,H)+C(44,-218,19,H)
    if who=='amina': o+=D('M-52 -140C-60 -206 -30 -222 0 -222C30 -222 60 -206 52 -140C46 -186 26 -194 0 -194C-26 -194 -46 -186 -52 -140Z',P)
    if who=='amina': o+=D('M-49 -150C-46 -84 46 -84 49 -150L58 -120C70 -40 40 -26 0 -26C-40 -26 -70 -40 -58 -120Z',P)
    if who=='thief': o+=D('M-62 -96C-78 -200 -46 -232 0 -232C46 -232 78 -200 62 -96C54 -160 38 -190 0 -192C-38 -190 -54 -160 -62 -96Z','#2b2438')
    o+=C(-19,-154,5.500,I)+C(19,-154,5.500,I)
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
print(len(os.listdir(OUT)))
