"""Runaway Snowman! Original variations on a three-note call in D."""
from orchard import *
T=tape()
POS={'bell':.32,'felt':-.17,'mar':.21,'pizz':-.28,'bass':-.055,'harp':.42,'reed':-.28,'flute':.18,'viola':.25,'cello':-.21}
VOL={'bell':.048,'felt':.055,'mar':.068,'pizz':.086,'bass':.083,'harp':.054,'reed':.034,'flute':.034,'viola':.021,'cello':.026}
def note(t,m,d,k,v=1,p=None):
    pan(T,t+rng.uniform(-.013,.013),instrument(m,d,k),VOL[k]*v*rng.uniform(.92,1.04),POS[k] if p is None else p)
def line(t,beat,k,notes,v=1):
    for n in notes:
        if isinstance(n,tuple): pitch,d=n
        else:pitch=n; d=1
        if pitch:note(t,pitch,beat*d*.92,k,v)
        t+=d*beat
def sweep(t,k,notes,d,v=.8,step=.024):
    for i,p in enumerate(notes):note(t+i*step,p,d,k,v)
def tap(t,k=1):
    x=timebase(.103)
    e=(np.sin(x*pi*1070)+.5*np.sin(x*pi*1620)+.35*noise(x,720,2900))*env(x,.002,.021)*np.exp(-49*x)
    pan(T,t,e,.047*k,.19)
def tick(t,v=.8):
    x=timebase(.22)
    pan(T,t,noise(x,3200,7500)*env(x,.01,.14)*np.exp(-18*x),.021*v,-.23)

D0=(38,57,62,66);A=(33,57,61,64);B=(35,54,59,62);G=(31,55,59,62)
E=(40,55,59,64);A7=(33,55,61,64);D9=(38,57,64,66)
call=[74,78,81];answer=[81,76,74]
for j,(root,u,v,w) in enumerate([D0,A,B,G,E,A7]):
    start=4+j*1.5
    note(start,root,.36,'bass',.82)
    note(start+.5,u,.23,'pizz',.72,-.22)
    note(start+1,v,.21,'pizz',.8,.32)
    note(start+1,w,.22,'pizz',.71,.25)
    if j in (0,1,4): tap(start+.75,.8)
    tick(start+1.25,.7)
line(4,.25,'pizz',[62,66,69,0,74,73,69,66,62,0,66,0],.88)
line(7,.25,'flute',[(69,1.5),(0,.5),71,73,(74,2),0,0,78,76,74,69],1.05)
line(10,.25,'mar',[74,78,81,0,85,81,78,76,74,69,66,61],.94)
note(13.25,38,.43,'bass',1.07)
line(16.05,.31,'pizz',[62,69],1.14)
line(16.05,.31,'bell',[74,81],.54)
# Photo waltz, the reprise brings the strings back.
def waltz(start,beat,bright=False):
    for i,(root,u,v,w) in enumerate([D0,G,B,A,D9,G,E,A7]):
        t=start+i*3*beat
        note(t,root,.69,'bass' if bright else 'felt',.65 if bright else .92)
        if i%2==0: note(t+.012,root+12,.42,'felt',.65)
        for j,pair in enumerate([(u,v),(v,w)]):
            sweep(t+(j+1)*beat,'felt',pair,.34,.56)
        if bright and i%2==1: note(t+.4,w+12,.36,'harp',.64)
    line(start+beat,.5*beat,'felt',[(74,1.5),(78,.5),(81,2),0,0,79,78,(76,2),0,0],.77)
    line(start+7*beat,.5*beat,'harp',[69,74,(78,2),76,74,71,69,64,61],.82)
    line(start+12*beat,.5*beat,'felt',[(74,2),78,81,(83,2),0,79,78,(76,2),74],.81)
waltz(18,1)
note(32.5,59,3.8,'cello',.52)
line(38.5,.46,'felt',[71,76,73,(69,2)],.64)
# 6/8 snowboat.
for j,(r,u,v,w) in enumerate([D0,D0,A7,A7,B,G,A,D0]):
    t=42+j*1.5
    note(t,r,.3,'bass',.8)
    note(t+.75,r+7,.27,'bass',.62)
    for q in (.25,.5,1,1.25):
        note(t+q,(v if q<.75 else u),.21,'pizz',.61)
    tap(t+.75,.57)
line(42,.25,'reed',[(62,2),66,(69,2),66,62,64,66,(62,2),0,(61,2),64,(69,2),64,61,62,64,(57,2),0],1.16)
line(48,.25,'reed',[(59,2),62,66,69,71,(67,2),66,(62,2),0,(64,2),61,(57,2),61,(62,3)],1.15)
line(53.25,.25,'bell',call,.53)
note(55.8,50,.47,'bass',.68)
line(58,.35,'mar',[69,66,62],.77)
note(67.52,60,.19,'bass',.64)
note(68.95,38,.21,'pizz',.87)
line(71.5,.27,'harp',[57,62,66],.68)
note(75.05,54,.75,'reed',1.2)
note(76.76,50,.32,'bass',.67)
def tail(t):
    line(t,.62,'viola',[(66,3),64,(62,4),0,0,(59,3),(57,3),(54,2)],.63)
    line(t+1,.6,'felt',[74,69,(66,2),0,0,62],.56)
    note(t+7,47,3.6,'cello',.51)
tail(78)
note(109.8,62,.43,'harp',.77)
line(111.4,.47,'felt',[66,69],.48)

# Cap detective theme, 96 BPM.
for j,(r,u,v,w) in enumerate([D0,E,G,A7,B,G,A7,D0]):
    t=114+2.5*j
    note(t,r,.4,'bass',.60)
    note(t+1.25,u,.26,'pizz',.53)
    note(t+1.875,v,.25,'pizz',.62)
    if j in (1,3,5): tick(t+.94,.39)
line(115.25,.3125,'mar',[74,78,(81,2),0,0,76,79,83,0,79,0,76],.82)
line(120.25,.3125,'bell',call,.73)
line(123,.3125,'mar',[81,76,74,0,0,71,74,78],.86)
line(127.75,.3125,'mar',[79,78,74,0,76,73,69,0,62],.83)
line(132.75,.3125,'reed',[54,57,62],.83)
note(137.23,50,.27,'pizz',.63)
line(140.35,.25,'harp',[69,74,78,81,86],.47)
line(153.25,.29,'mar',answer,.82)
for j,(r,u,v,w) in enumerate([B,G,A7,D0]):
    t=156+3*j
    note(t,r,.35,'bass',.62)
    note(t+.75,w,.2,'pizz',.62)
    note(t+1.5,u,.2,'pizz',.48)
    note(t+2.25,v,.19,'mar',.52)
line(160,.34,'felt',[71,74,79,78,76],.68)
line(166.8,.32,'mar',call,.86)
line(170.9,.33,'mar',answer,.72)
for j,(r,u,v,w) in enumerate([D9,G,E,A7,D0,D9]):
    t=174+3*j
    note(t,r+12,2.63,'cello',.4)
    if j%2==0:sweep(t+.72,'felt',[u,v,w],.9,.47,.14)
    else:line(t+.75,.42,'harp',[u,v,w,w+7],.59)
line(181.5,.45,'bell',answer,.49)
line(188,.32,'mar',[74,78,81,0,0,76,74],.61)

# Testing the mat and backing up the camera.
for j,(r,u,v,w) in enumerate([D0,G,E,A7]):
    t=192+2.5*j
    line(t,.3125,'bass',[r,0,r+12,0,r+7,0,0,0],.6)
    line(t,.3125,'pizz',[0,w,v,0,0,u,v,0],.6)
line(193.9,.3,'flute',[74,78,81,83,81,78],.76)
note(203.2,69,.29,'harp',.6)
line(207.38,.32,'bell',answer,.65)
line(209.8,.37,'pizz',[50,57,62,0,0,62,66,69,0,69,74,78],.67)
note(214.5,81,.37,'mar',.97)
line(217,.37,'felt',[69,74,78,0,76,73],.55)
note(220.8,45,.32,'bass',.77)
line(222,.25,'reed',[59,58,57,54],1.07)
line(224.8,.25,'reed',[54,57,58,59],1.06)
note(227.35,47,.35,'bass',.88)
for j,(r,u,v,w) in enumerate([G,A7,D0,A,B,G,A,D0,G,A7,D9,D0]):
    t=228+j*2
    note(t,r,.26,'bass',.65)
    note(t+.5,v,.21,'pizz',.59)
    note(t+1.5,w,.27,'pizz',.52)
    if 2<=j<=5:tap(t+1,.6)
line(229,.5,'flute',[67,71,74,0,73,(69,2)],.78)
line(234,.44,'mar',[69,73,76,0,74,78,81,0,answer[0],76,74],.74)
line(241,.46,'felt',[74,78,81,0,79,78,74],.63)
note(246.78,86,.17,'bell',.76)
note(248.02,38,.32,'bass',.72)
line(251,.31,'pizz',[62,66,69,74],.78)
line(255,.45,'harp',call,.6)
sweep(258.62,'felt',[50,57,64,66],.76,.49)
note(261.0,62,2.5,'viola',.6)

line(264,.6,'felt',[74,69,(66,2),0,0,62],.61)
note(265,47,3.6,'cello',.51)
tail(275.8)
note(282,55,3.2,'cello',.53)
line(283.2,.6,'harp',[59,62,67,71],.66)
line(287.5,.5,'flute',[(78,2),76,(74,2),0,71,69,(66,2)],.89)
line(290.1,.43,'pizz',[50,54,57,62,66],.64)
tick(295.8,.57)
note(296.5,50,.48,'bass',.88)
note(315.68,57,.45,'pizz',.61)
note(317.23,64,.62,'harp',.62)
for i,(r,u,v,w) in enumerate([D9,B,G,A7]):
    t=318+i*3
    note(t,r+12,2.94,'cello',.52)
    note(t,u,2.97,'viola',.6)
    note(t,w,2.98,'viola',.59,-.44)
    sweep(t,'felt',[r,u,v,w],1,.66,.052)
line(318,.61,'harp',[62,66,69,74,78,81],.86)
line(321,.48,'flute',[(81,2),78,(74,3),0,79,78,74,(76,2),73,69],.78)
waltz(330,.75,True)
line(345.9,.32,'pizz',[62,66,69],.94)
line(348.6,.175,'flute',[69,71,73,74,76,78,81,78,76,74,73,71,69],.95)
note(351.1,38,.3,'bass',.81)
line(353.6,.42,'felt',[62,66,69,0,0,74],.57)
line(356.62,.49,'harp',answer,.68)
sweep(358.42,'felt',[38,57,62,66,74],.65,.58)
save(T,'score',room=.94,wet=.28)
