"""Winter foley from resonators, noise and grain envelopes."""
from orchard import *
T=tape()
for start in range(0,360,8):
    for ch,p in enumerate([-.76,.78]):
        t=timebase(10)
        vel=.47+.18*np.sin(.91*t+.7*start)+.18*np.cos(1.64*t+start+ch)
        w=(noise(t,130,490)+.32*noise(t,550,1900)+.083*noise(t,1900,5400))*vel*env(t,2,2)
        pan(T,start,w,.0068,p)
for a in (17.22,26.72,31.16,53.5,76.82,87.04,101.18,112.2,129.4,141.52,147.95,161.54,189.4,209.52,242.33,263.51,273.23,298.8,316.1,325.61,337.13):
    p=rng.uniform(-.8,.8)
    for b in range(2):
        t=timebase(.22)
        pan(T,a+b*.31,glide(t,[1580,2180,1910,1470])*(np.sin(pi*t/t[-1])**2),.0055/(1+b),p)
save(T,'air',.36,.12)
T[:]=0
def whish(a,d=.38,g=.026,p=0,f=1):
    t=timebase(d)
    y=(.57*noise(t,270*f,940*f)+.4*noise(t,570*f,3270*f)+.13*noise(t,3500*f,6400*f))*np.sin(t*pi/d)**1.6
    pan(T,a,y,g,p)
def thud(a,d=.23,g=.19,p=0,f=1):
    t=timebase(d)
    y=glide(t,np.array([183,92,60,55])*f)+.51*noise(t,90*f,360*f)
    pan(T,a,y*env(t,.003,.06)*np.exp(-6*t/d),g,p)
def snap(a,g=.12,p=0,f=1):
    t=timebase(.086)
    y=noise(t,680*f,4380*f)+.76*glide(t,[921*f,452*f,356*f])
    pan(T,a,y*np.exp(-77*t)*env(t,.001,.025),g,p)
def wool(a,g=.04,p=0,d=.35):
    t=timebase(d)
    x=noise(t,1350,4480)*(.48+.17*np.sin(2*pi*t*32)+.23*np.sin(2*pi*t*52))
    x+=.41*noise(t,260,1180)
    pan(T,a,x*env(t,d*.23,d*.55),g,p)
def crunch(a,g=1,p=0,sz=1):
    d=.21*sz;t=timebase(d)
    e=env(t,.012,d*.66)*(.5+.26*np.sin(t*512)+.19*np.cos(t*188))
    y=noise(t,270,1680)+.72*noise(t,1700,6100)
    pan(T,a,y*e,.063*g,p)
    thud(a+.014,d,.116*g,p,1/sz)
    for _ in range(4):snap(a+rng.uniform(.018,.106),rng.uniform(.006,.019)*g,p,rng.uniform(.93,1.52))
def steps(a,b,dt,g=.65,p=-.3,q=.4,sz=1):
    for i,v in enumerate(np.arange(a,b,dt)):
        crunch(v+rng.uniform(-.014,.014),g*(1.15 if i%2==0 else .83),p+(v-a)/(b-a)*(q-p),sz)
def slide(a,d,g=.045,p=-.2,q=.45):
    t=timebase(d);v=t/d
    y=(.52*noise(t,430,1550)+.34*noise(t,2250,7600)+.32*noise(t,120,515))*env(t,.09,.14)
    y*=.64+.18*np.sin(2*pi*t*6.1)+.17*np.sin(2*pi*t*3.4)+.12*np.cos(2*pi*t*17)
    y+=.15*glide(t,[530,880,1140,840])*np.sin(v*pi)**2
    pan(T,a,y*(1-v),g,p)
    pan(T,a,y*v,g,q)
def frrp(a,heavy=False,p=.23,g=1):
    d=.61 if heavy else .39;t=timebase(d)
    f=.69 if heavy else 1
    gr=glide(t,[132*f,108*f,64*f,28*f])
    y=(.48+.24*gr+.25*gr**3)*noise(t,370*f,4510*f)+.47*noise(t,106*f,670*f)+.30*glide(t,[470*f,380*f,230*f,142*f])
    pan(T,a,y*env(t,.018,d*.44),.062*g,p)
    thud(a+d-.095,.13,.086*g,p,1.5*f)

def puff(a,g=1,p=0):
    t=timebase(.63)
    y=noise(t,170,1110)+.29*noise(t,1800,5900)
    pan(T,a,.8*y*env(t,.021,.55),g*.061,p)
    thud(a,.59,g*.22,p,.72)
    for i in range(9):snap(a+.04+rng.uniform(0,.61),.019*g,p+rng.uniform(-.2,.2),rng.uniform(.62,1.55))
def breath(a,d=.48,g=.016,p=0):
    t=timebase(d)
    x=.45*noise(t,420,1100)+.35*noise(t,1790,4300)+.22*noise(t,220,560)
    pan(T,a,x*env(t,d*.36,d*.55),g,p)
def paper(a,p=0,g=1):
    snap(a,.033*g,p)
    for i in range(3):wool(a+.07*i,.024*g,p,.17)
    snap(a+.27,.026*g,p,1.62)
def hinge(a,d=.24,p=.12):
    t=timebase(d)
    pan(T,a,(.43*glide(t,[799,1290,944])+noise(t,820,2120)*.32)*env(t,.043,.084),.038,p)
def bell(a,m,v=1):
    pan(T,a,instrument(m,.31,'bell'),.079*v,.07)
    snap(a,.025,0,1.5)
def camera(a,printer=0):
    snap(a,.168,-.075,1.02);thud(a,.133,.17,0,2.12)
    snap(a+.062,.142,.11,1.42);thud(a+.073,.128,.112,0,1.7)
    snap(a+.14,.054,.19,1.1)
    if printer:
        t=timebase(1.45)
        y=glide(t,[96,143,146,145,144,144,104,83])+.45*glide(t,[192,286,292,290,288,288,208,166])
        y+=noise(t,390,2020)*(.3+.17*np.sin(369*t))+.15*noise(t,1700,5940)
        pan(T,printer,y*env(t,.09,.23),.033,-.14)
        paper(printer+.12,-.22,.75);paper(printer+1.04,-.24)
def scribble(a,n):
    for j in range(n):
        d=rng.uniform(.075,.18);t=timebase(d)
        y=noise(t,1300,6300)+.56*noise(t,460,780)
        pan(T,a+.18*j,y*env(t,.021,.07),.014,-.15)
def switch(a):snap(a,.082,.1);snap(a+.04,.046,-.09,1.7)
def skip(a):whish(a,.32,.032,.12);crunch(a+.28,.74,.12,.76)
bell(2,81,.87)
for base in (62,300):
    switch(base-.086)
    for i,m in enumerate([74,78,81]):bell(base+3*i,m)
camera(3,3.5);camera(69,71.78);camera(307,312.13)
breath(0,.28);wool(.74);slide(1.05,1.85,.063);hinge(3.28);switch(4.23)
steps(4.62,12.17,.35,.87,-.52,.36);steps(5.26,12.1,.265,.57,-.64,.21,.74)
slide(5.6,7.1,.059,.12,.72)
for at in (6.1,7.57,8.83,9.47,10.92):whish(at,.4,.042,.24)
wool(9.48,.047,.24,.5);whish(11.52,.84,.10,-.18,.72)
puff(12.83,1.25,.37);puff(13.62,.94,-.19);crunch(15.82,.61,.04,.74)
paper(18.11);wool(20.06);paper(22.51);paper(24.21);paper(24.57);thud(24.84,.17,.13,0,1.34)
whish(25.57,.84,.027);paper(28.4);paper(29.7);scribble(30.3,12);crunch(34.76,.72,-.13)
for i in range(5):thud(33.52+.37*i,.13,.071,-.41,1.78)
switch(36.11);snap(37.76,.07);slide(37.91,1.08,.049);frrp(38.86)
steps(42.07,46.97,.45,.61,.36,-.41);slide(42.14,4.49,.028,.47,-.2)
whish(46.39,.91,.037);wool(48.36,.041,.03,.74);whish(50.65,.36,.047);wool(50.9);thud(50.99,.23,.108)
for i in range(3):wool(54.82+i*.89,.039,.21,.58)
switch(60.29);steps(62.28,65.66,.26,.49,-.52,.22,.68);slide(66.55,1.86,.044)
whish(67.87,.4,.048);puff(68.45,.72);paper(73.18);whish(75.18,.42,.031);paper(78.05);paper(78.64)
for at in [79.36,79.84,80.32]:thud(at,.17,.084,-.1,1.75)
crunch(84.19,.58);wool(85.13);wool(88.95);paper(90.12,-.13,.6)
breath(92.65,.61,.015);wool(94.1,.017,-.1,.71);wool(96.21,.024,.18,.65)
breath(99.76,.76,.017,-.15);paper(102.07,.1,.56);breath(105.5,.61,.012)
wool(107.47,.022);paper(110.32);crunch(112.17,.42,-.11)

# Discovery. Reuse the exact cap signature on all three passes.
snap(115.31,.083);slide(115.37,1.91);frrp(117.11);snap(120.13,.05)
puff(126.32,.4,.26);wool(128,.038,-.36,1.3);wool(129.6,.041,.37,1.24)
snap(131.21,.052);snap(132.04,.039);breath(134.44)
snap(138.25,.053);slide(138.28,3.29,.061);snap(142.54,.076);snap(144,.042)
wool(145.92,.016,-.27);breath(148.02,.45,.012)
for at in (150.28,168.28):
    snap(at,.054);slide(at+.03,1.35,.059);frrp(at+1.28)
steps(151.43,153.71,.28,.52,-.13,.52,.68);whish(153.63);skip(154.03)
slide(156.76,1.1,.042)
for t0 in [158.11,160.46,161.22]:
    wool(t0,.045,.07,.39);hinge(t0+.03,.18)
wool(162.35,.043,.09,.91);whish(163.36,.62,.047);thud(164.1,.21,.147);crunch(165.86,.64)
snap(167.92,.05);breath(170.39)
wool(174.18,.037,.15,.84);wool(175.76,.046,-.2,.67)
for t0 in (180.17,181.14,182.11):wool(t0,.026,.0,.54)
paper(185.92,.18,.43);hinge(188.32,.26,-.14)
steps(192.02,194.08,.42,.58,-.38,.29,.88);wool(194.36,.047,-.19,1.1)
for at in (195.24,196.62):whish(at,.25,.044);thud(at+.2,.16,.096)
switch(198.33);crunch(199.43,.59,-.05,.65);crunch(199.82,.58,.19,.68)
wool(202.12,.027,.1,.58);slide(205.19,1.36,.069);frrp(206.42,True,.32,1.18)
whish(206.85,.29,.034);wool(207.06,.036,.23,.34)
for at in (210.19,211.38,212.41,214.5):whish(at,.26,.03)
switch(216.52);hinge(218.64,.32);wool(220.77)
for at in (222.11,224.74,226.87):whish(at,.36,.05);hinge(at,.32)
wool(228.68);thud(231.33,.17,.10,-.24,1.57)
steps(234.08,238.27,.53,.66,-.19,.21,.73);switch(238.04)
scribble(240.17,8);scribble(242.15,7);crunch(244.48,.43)
whish(246.28,.47,.032);puff(246.74,.33,.18);crunch(252.03,.71)
puff(254.82,.32,.36);switch(256.32);wool(258.27);wool(259.86,.035,.11,.73)
crunch(261.4,.55);switch(264.32);steps(266.72,268.14,.45,.37,-.23,.04,.68)
for at in [270.54,271.43,272.4]:thud(at,.17,.143,-.38,1.76)
steps(270.67,273.48,.21,.60,-.49,.13,.56);slide(273.34,.46);breath(273.79,.31,.018)
breath(275.58);paper(278.19,.03,.46);wool(282.32,.029);whish(284.07,.67,.031)
crunch(286.03,.64);steps(288.17,290.44,.35,.54,-.24,.33,.87)
wool(289.68,.034,.28,.55);steps(291.71,294.21,.48,.47,.07,-.4,.76)
crunch(294.28,.76,-.34);wool(296.71);breath(299.11,.69,.021,-.15)
steps(300.25,305.6,.32,.91,-.68,.4,.87)
for at in (300.05,302.51,305.47):whish(at,.46,.046,-.05)
puff(305.96,.81,.18);wool(306.21,.036,.25,.37);whish(306.62,.24,.035)
breath(308.03,.76,.019);steps(310.27,312.14,.266,.55,.06,-.24,.72)
paper(313.69,-.05);breath(315.36,.48,.016);paper(318.03,.07,.57)
breath(323.44,.48,.018);wool(326.29,.023,.09,.47);wool(329.15,.025,.2,.87)
paper(330.34);paper(331.24,.12,.67);paper(333.7);paper(335.12)
for at in (336.14,337.35,338.47,340.61):paper(at,.15,.5)
scribble(342.31,10);snap(344.6,.045);snap(345.28,.062)
for at in (345.75,346.43,347.08,347.71):whish(at,.34,.026)
snap(348.06,.075);slide(348.13,.97);steps(348.65,350.71,.23,.73,-.21,.43,.7)
whish(350.47,.48,.047);puff(350.98,.63,.11);switch(355.81);wool(357.7,.022)
frrp(359.10,False,0,.65)
save(T,'foley',.33,.16)
