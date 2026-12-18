import numpy as np, soundfile as sf, json,sys,math
from scipy.signal import butter,sosfilt,iirpeak,lfilter
from pathlib import Path
sr=24000
def sample(t):return round(t*sr)
def stamp(t):
 a=round(t*1000);return f'{a//3600000:02}:{a//60000%60:02}:{a//1000%60:02},{a%1000:03}'
# Cues follow a line. The renderer uses the same clock for contacts, accents and cutaways.
marks=['02 roll 08 run 09 flap 17 wood 18 roll 25 think 26 roll 30 run 32 run 36 run 39 wood 310 roll 42 bump 44 drum 54 sand 57 sand 58 flap 510 roll 60 bump 64 wood 67 plink 610 wood 72 plink 79 roll']
length={'tune':3.65,'scuttle':1.8,'think':1.85,'sand':1.65,'flap':1,'bump':2.1,'roll':2.3,'wood':1.35,'drum':1.7,'blow':1.8,'wind':2.5,'tick':3.7,'march':3.55,'run':1.3,'echo':1.55,'clap':3.25,'solo':3.7,'sea':2.75,'hum':2,'drop':1.3,'plink':1.4,'rain':3.15}
def make(ep):
 n=int(ep);rng=np.random.default_rng(351+n)
 folder=Path('work')/ep; out=Path('../../output/season-4')/('ep'+ep);out.mkdir(exist_ok=True)
 lines=json.loads((folder/'takes.json').read_text());cue=(marks[0] if n==1 else json.loads(Path('cues.json').read_text())[ep]).split();events=dict(zip(cue[::2],cue[1::2]))
 title=Path(ep+'.txt').read_text().split('|')[0]
 t=.7;subs=[];scene=-1
 for i,l in enumerate(lines):
  if scene!=l['s']:
   if i:t+=.72
   scene=l['s'];j=0
  l.update(t=t,j=j);txt=l['text'];l['end']=t+l['dur']
  subs.append(f"{i+1}\n{stamp(t)} --> {stamp(l['end'])}\n{txt}")
  event=events.get(str(scene)+str(j),'');l['event']=event
  gap=.25+rng.uniform(.04,.24)+(.26 if txt[-1]=='?' else .03)+(.33 if '...' in txt else 0)
  if len(txt)<12:gap*=.75
  if n==1 and not event and any(q in txt.lower() for q in ['watch','show us','can you point','can you see','your finger','with us','close one eye','guess','what can you hear','follow the dot','look closely','hold your','turn our backs','what happens']):gap+=1.55
  t=l['end']+gap+length.get(event,0)
  if i==1:opening=t;t+=6
  j+=1
 end=t+1;total=math.ceil(end+7.5)
 (out/'captions.en.srt').write_text('\n\n'.join(subs)+'\n')
 (folder/'edit.json').write_text(json.dumps(dict(lines=lines,title=title,opening=opening,end=end,total=total)))
 voice=np.zeros((sr*total,2),'f');music=np.zeros_like(voice);fx=np.zeros_like(voice)
 def add(bus,t,x,v=1,pan=0):
  k=sample(t);m=min(len(bus)-k,len(x))
  if m>0 and k>=0:bus[k:k+m]+=x[:m,None]*np.array([1-pan,1+pan])*v
 def tone(t,key,d,v=.05,kind='bell',pan=0,bus=fx):
  x=np.arange(sample(d))/sr;f=440*2**((key-69)/12)
  a=2*np.pi*f*x
  if kind=='reed':
   a+=.075*np.sin(33*x);y=(np.sin(a)+.19*np.sin(2*a)+.1*np.sin(3*a))*np.sin(np.pi*x/d)**.62
  elif kind=='drum':y=np.sin(a+7*(1-np.exp(-60*x)))*np.exp(-9*x)
  elif kind=='bass':y=(np.sin(a)+.24*np.sin(2*a))*np.exp(-3.8*x)
  elif kind=='wood':y=(np.sin(a)+.33*np.sin(2.7*a))*np.exp(-16*x)
  else:y=(np.sin(a)+.26*np.sin(2.01*a)+.18*np.sin(3.96*a)*np.exp(-4*x))*np.exp(-3.1*x)
  y*=np.minimum(1,x*165)*np.minimum(1,(d-x)*24)
  add(bus,t,y,v,pan)
 def air(t,d,v,lo,hi,pan=0):
  x=rng.standard_normal(sample(d));x=sosfilt(butter(2,[lo,hi],fs=sr,btype='bandpass',output='sos'),x)
  add(fx,t,x*np.sin(np.linspace(0,np.pi,len(x)))**1.5,v/(np.std(x)+.001),pan)
 def theme(t,final=False):
  for i,k in enumerate([72,76,79,81,79,76,74,72,69,74,76,72]):
   u=t+[0,.32,.64,1.28,1.6,1.92,2.56,2.88,3.2,3.84,4.16,4.48][i]
   tone(u,k,1.55,.068,'bell',(-1)**i*.22,music)
   tone(u,k-12,1.2 if i==11 else .34,.038,'reed',.1,music)
  for i,k in enumerate([48,55,41,48,45,52,43,48]):
   tone(t+i*.64,k,.75,.06,'bass',-.15,music);tone(t+i*.64+.32,k+19,.3,.04,'wood',.25,music)
 theme(opening);theme(end)
 # Tidal wash and breezes, far gulls
 for i in range(0,total,4):
  air(i,6.3,.004,80,860+i%7*120,.28*np.sin(i))
  air(i+1,4,.0016,900,5250,-.3)
  if i%16==8:
   for k in range(2):
    x=np.arange(sample(.55))/sr
    add(fx,i+.63*k,np.sin(2*np.pi*(990*x-265*x*x+3*np.sin(9*x)))*np.sin(np.pi*x/.55)**2,.007,.45)
 # Score in short phrases with rests at dialogue and sound demonstrations
 step=[.43,.32,.39,.48,.31,.51,.46,.37,.41,.44][n-1]
 scale=[0,2,4,7,9,12,14,16];root=[60,62,55,65,60,58,57,62,63,60][n-1]
 for s in range(8):
  group=[l for l in lines if l['s']==s]
  start=group[0]['t'];stop=group[-1]['end']
  if s==0:start=opening+6
  for bar,u in enumerate(np.arange(start,stop-2,8*step)):
   if bar%4==2 or (s==5 and bar%2==0):continue
   k=[0,3,4,2,0,1,3,0][(bar+s+n)%8];b=root+scale[k]
   for i in [0,3,6] if n%2 else [0,4]:
    tone(u+i*step,b-24+(7 if i==3 else 0),.83,.045,'bass',-.1,music)
   for i in [1,5]:
    for d in (0,7):tone(u+i*step,b-12+d,.5,.019,'wood',.25,music)
   for j,i in enumerate([[0,2,3,5],[1,3,4,6],[0,1,4,5,6]][(n+s+bar)%3]):
    key=root+scale[(k+[0,1,3,2,1][j]+n)%6]
    tone(u+i*step,key,step*1.45,.024,['wood','bell','reed'][(n+s)%3],-.27,music)
 for l in lines:
  x=sf.read(l['file'],dtype='float32')[0];x=sosfilt(butter(2,75,fs=sr,btype='highpass',output='sos'),x)
  x=np.tanh(x*.109/(np.mean(x*x)**.5+.001))
  t=l['t'];u=l['end']+.18;ev=l['event'];p=-.055 if l['w']=='H' else .055
  quiet=False
  if quiet:x=x*.58+rng.normal(0,.011,len(x))*np.minimum(1,np.abs(x)*16)
  add(voice,t,x,1,p);add(voice,t+.061,x,.044,-.24);add(voice,t+.099,x,.028,.3)
  if l['dur']>3.55:air(t-.189,.18,.007,700,4500,p)
  if l['j']==0 and l['s']>0:
   air(t-1.36,.65,.009,200,1700)
   for r in range(3):tone(t-1.14+r*.28,46+r%2*4,.25,.053,'drum',p)
  if n==1 and (l['s'],l['j']) in [(0,8),(0,10),(3,0),(3,1),(3,2),(3,3),(3,6),(3,7)]:
   for k,r in enumerate(np.arange(.1,l['dur'],.255)):
    tone(t+r,46+4*(k%2),.14,.032,'drum',(-1)**k*.23)
    air(t+r,.096,.012,360,2600,.14)
  if n==2 and 1<=l['s']<=5 and l['place']!='studio':
   air(t,l['dur']+.55,.009,1100,6100,p)
  if n==3 and ev=='drum':
   for j,r in enumerate([0,.32,.84]):
    tone(u+r,51 if j<2 else 81,.75,.112,'drum' if j<2 else 'bell',-.2 if j<2 else .2)
  if ev=='roll':
   for k in range(13):
    tone(u+.16*k,54+k,.2,.028,'wood',-.52+k*.08)
  if ev=='tune':
   for r,k in enumerate([72,76,79]):tone(u+.69*r,k,2.3,.114,'bell',.24*r-.24)
  if ev in ('clap','echo','solo'):
   if ev=='echo':add(fx,u+.19,x,.48,.53);add(fx,u+.51,x,.145,-.37)
   if ev=='clap':
    for r in [0,.23,.81,1.55,1.78,2.36]:air(u+r,.095,.056 if r<1 else .022,550,5200,.4 if r>1 else -.3)
   if ev=='solo':
    for r,k in enumerate([65,69,72,77]):tone(u+r*.47,k,1.48 if r==3 else .55,.094,'reed');tone(u+r*.47+.5,k,.93,.029,'reed',.6)
  if ev=='hum':tone(u,48,1.8,.091,'reed')
  if ev in ('sea','wind','blow'):air(u,length[ev]-.1,.033,210,1350 if ev=='sea' else 3000)
  if ev in ('drop','plink','rain'):
   for r in range(5 if ev=='rain' else 1):
    h=u+.51+.54*r;tone(h,76 if ev=='plink' or r%2 else 60,.65,.103,'bell' if ev=='plink' or r%2 else 'drum');air(h,.09,.025,1500,4600)
  if not (n==3 and ev=='drum') and ev in ('tick','march','drum','wood','bump','roll','run','scuttle','sand','flap'):
   pattern=dict(tick=[0,.84,1.68,2.52],march=[0,.84,1.68,2.52],drum=[0,.27,.78],bump=[.57,1.49],wood=[0,.58])
   for i,r in enumerate(pattern.get(ev,np.arange(0,length[ev]-.1,.14))):
    drum=ev in ['march','drum','bump','run']
    tone(u+r,44+i%2*4 if drum else 78+i%3*3,.43,.087 if drum or ev=='tick' else .023,'drum' if drum else 'wood',.25*(-1)**i)
    air(u+r,.135,.014,550,4300)
 # EQ, dynamic space for voices and soft peak control
 env=np.zeros(total*100)
 for l in lines:
  a=round(l['t']*100);b=round((l['end']+length.get(l['event'],0))*100);env[a:b]=1
 env=np.repeat(np.convolve(env,np.ones(37)/37,'same'),240)[:,None]
 mid=sosfilt(butter(2,[580,3900],fs=sr,btype='bandpass',output='sos'),music,axis=0)
 y=voice+fx+(music-.46*mid*env)*(1-.56*env)
 y*=np.minimum(1,np.arange(len(y))[::-1]/sr)[:,None]
 y=.92*np.tanh(1.45*y);sf.write(folder/'mix.wav',y,sr,subtype='PCM_24')
 print(ep,total,flush=True)
for ep in sys.argv[1:]:make(ep)
