const scenes=[
  {
    set:'living-room',cast:['ellie','spike','ricky'],mood:'wonder',sound:'paper',action:'inspect',table:true,
    shots:['detail','wide','speaker','pair','action','reverse'],
    lines:[
      ['ellie','Splash! The first visitor to my little paper town has fallen straight into the river.'],
      ['spike','I can fish him out. Goodness. Your visitor is a blue button with four very surprised eyes.'],
      ['ellie','His name is Captain Blue. This town folds into a box for Gina. She misses the park on rainy afternoons.'],
      ['ricky','What happens when she opens it?'],
      ['ellie','She gets to take the Captain from the post office to the little house. Except he keeps going swimming.'],
      ['spike','Then the Captain needs a bridge. May I build him one?']
    ]
  },
  {
    set:'kitchen',cast:['spike','ellie','ricky'],mood:'play',sound:'tap',action:'build',table:true,
    shots:['wide','detail','action','reverse','speaker','detail'],
    lines:[
      ['spike','One strip of paper, one end on each bank. Presenting the fastest bridge I have ever built!'],
      ['ricky','I shall slide the Captain onto the middle. His left two eyes seem quite happy.'],
      ['ellie','His right two eyes are getting very close to the water. All four eyes have gone under.'],
      ['spike','The strip dipped in the middle. I can make the next one from my thickest block.'],
      ['ellie','Try closing the lid over that block first. Gina needs to carry this town home in her bag.']
    ]
  },
  {
    set:'living-room',cast:['ricky','spike','ellie'],mood:'hush',sound:'wood',action:'test',table:true,
    shots:['detail','speaker','pair','action','detail','reverse'],
    lines:[
      ['ricky','The block holds the Captain beautifully. The lid is sticking up like a hat on a pineapple.'],
      ['spike','I could build a bigger box. With handles. And wheels. And a garage for the wheels.'],
      ['ellie','Spike, I made it this size because Gina can open it on her lap. That part matters to me.'],
      ['spike','I was fixing the bridge so hard I forgot about the gift. Can we keep your box?'],
      ['ricky','Of course. First we need something thin enough to pack, but stiff enough to cross.']
    ]
  },
  {
    set:'park',cast:['ellie','ricky','spike'],mood:'wonder',sound:'wind',action:'listen',
    shots:['wide','speaker','detail','action','reverse','pair'],
    lines:[
      ['ellie','I brought the box to the bench. The breeze is carrying off that spare scrap!'],
      ['ricky','Got it. One edge crumpled into a long crease. It looks like the roof of a teeny shed.'],
      ['spike','Hold the flat scrap out by one end. See it droop? Now hold the creased scrap the same way.'],
      ['ellie','The roof keeps its nose up. The paper is exactly as thin as it was before.'],
      ['ricky','What if our bridge had several long creases, all running from one bank to the other?']
    ]
  },
  {
    set:'kitchen',cast:['spike','ricky','ellie'],mood:'play',sound:'paper',action:'build',table:true,
    shots:['pair','detail','speaker','action','reverse','detail'],
    lines:[
      ['spike','Ellie, you know how wide the river is. Lay the paper across it before I start.'],
      ['ellie','It reaches both banks with a bit to spare. Keep those two ends where they are.'],
      ['ricky','Fold a long skinny hill. Turn the paper over and fold a valley beside the hill.'],
      ['spike','Another hill, another valley. If I tuck my nose down here I might meet a very tiny goat.'],
      ['ellie','Open those hills a little. Look across the end. You made a row of letter W shapes!']
    ]
  },
  {
    set:'living-room',cast:['ellie','spike','ricky'],mood:'hush',sound:'tap',action:'test',table:true,
    shots:['detail','pair','action','speaker','detail','reverse'],
    lines:[
      ['ellie','Set the folded bridge on both banks. I have Captain Blue at the post office end.'],
      ['spike','Try a little slide. A little more. He is sitting right over the deepest part.'],
      ['ricky','The hills are holding him up! But he cannot get off. One end is bumping against the roof of the house.'],
      ['ellie','My house can move. I left its feet loose so Gina could choose where to live.'],
      ['spike','Shift it one button width. There he goes. First dry crossing in the history of Button Town!']
    ]
  },
  {
    set:'neighborhood',cast:['ellie','spike','gina','ricky'],mood:'warm',sound:'cloth',action:'walk',
    shots:['wide','action','speaker','detail','reverse','pair'],
    lines:[
      ['gina','Something in that little box is rattling very politely. Is somebody asking to come out?'],
      ['ellie','A visitor for your rainy afternoons. Open the lid, then lift the paper by its two ends.'],
      ['gina','It opens like a fan! I can see the post office, the little house, and a river on my lap.'],
      ['ricky','The rattling was Captain Blue. He has been wearing his best four eyes all morning.'],
      ['spike','We found him a bridge. Would you like to choose where the house belongs?'],
      ['gina','Right beside the bench. That is where my friends sit.']
    ]
  },
  {
    set:'living-room',cast:['gina','ellie','spike','ricky'],mood:'warm',sound:'chime',action:'celebrate',table:true,
    shots:['detail','speaker','pair','action','reverse','wide'],
    lines:[
      ['gina','A delivery for the little house. Captain Blue has brought four tiny round windows and they are all himself.'],
      ['ellie','What can he see through his windows?'],
      ['gina','A bench with room for a mouse. A river just wide enough to wonder about. Three friends who listened.'],
      ['spike','And a small garage for a very large set of imaginary wheels?'],
      ['ricky','There is room for one imaginary wheel behind the post office. You must park it very carefully.'],
      ['gina','Tomorrow it might rain. I already know where I am going.']
    ]
  }
];

function prop({scene,t,u,beat,beatU,C,W}){
  const {p,e,g,line}=C,{r}=W;
  const ink='#564859',blue='#5e9dc2',yellow='#e9bb70',paper='#f5e7b8',green='#89ad83',river='#8ac7cf';
  const n=beat+beatU;
  const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);};
  const go=(a,b)=>ease((n-a)/(b-a));
  const shape=(d,fill,w=1.9)=>p(d,fill,ink,w);
  const button=(x,y,z=1,angle=0)=>g('translate('+x+' '+y+') rotate('+angle+') scale('+z+')',
    e(0,2,13,10,'#477a9a',ink,1.7)+e(0,0,13,10,blue,ink,1.65)+e(0,0,10.5,7.4,'none','#a2d3e1',1)+
    [-3,3].flatMap(x=>[-2.4,2.4].map(y=>e(x,y,1.45,1.55,'#3b5f76'))).join(''));
  const twinkle=(x,y,s)=>g('translate('+x+' '+y+') scale('+s+')',p('M0 -6L1.4 -1.5L5 0L1.6 1.6L0 6L-1.4 1.5L-5 0L-1.3 -1.6Z','#fff1c2'));
  const building=(x,y,c,post=false)=>g('translate('+x+' '+y+')',
    shape('M-15 -15l20 -5l15 9v28l-22 5l-13 -7Z',c)+shape('M-18 -14l13 -19l22 1l8 20l-18 3l-10 -13l-10 13Z',post?'#b86d60':'#8a88ac')+
    p('M-1 18V5l8 -2v13Z','#9c7769')+r(-10,-9,5,6,'#c9e5db',ink,.85)+
    (post?g('translate(10 -9)',r(-5,-3,11,7,paper,ink,.85,1)+line('M-5 -3l5 4l6 -4',ink,.8)):''));
  function box(houseShift=0){
    return e(-1,67,141,8,'#674f5c24')+shape('M-143 -4L-110 -30L132 -20L147 30L114 58L-134 44Z','#bf8a68',2.7)+
      shape('M-142 -5L-110 -32L132 -21L141 17L110 44L-135 32Z','#dcb281',2.3)+
      p('M-130 -6L-107 -23L123 -13L131 14L105 34L-126 24Z',green)+
      p('M-45 -20Q-60 -6 -49 4T-53 27L45 31Q62 17 53 5T59 -17Z',river)+
      line('M-33 18q12 3 21 0m23 -23q11 -2 18 1', '#d7eee0',1.65)+building(-91,-20,'#dba57e',true)+building(83+houseShift,-13,'#f1ce91')+
      shape('M88 11l21 -4l8 4l-22 5Z','#bd9069',1)+line('M95 15v6m17 -10v6',ink,1.7);
  }
  const bridge=(sag,fold=0)=>{
    const middle=3+sag;
    let s=shape('M-61 -4Q0 '+middle+' 57 0L62 10Q0 '+(middle+13)+' -57 7Z',fold>0?'#e2c683':paper);
    s+=p('M-57 7Q0 '+(middle+13)+' 62 10L62 14Q0 '+(middle+17)+' -57 11Z','#cba56c',ink,1.2);
    if(fold>0)s+=Array.from({length:4},(_,j)=>{const d=j*3.3;return line('M-61 '+(-3+d)+'Q0 '+(middle+d)+' '+(57+j*1.3)+' '+d,j%2?'#ccaa70':'#fff1c9',1.25);}).join('');
    return s;
  };
  const lid=(height,closed)=>g('translate(0 '+height+') scale(1 '+closed+')',shape('M-141 -21L-106 -48L131 -36L144 5L111 30L-134 16Z','#e6bc8a',2.5)+shape('M-120 -18L-100 -35L115 -25L125 0L106 16L-116 5Z','#edd1a1',1.2)+twinkle(-51,-14,1.5)+twinkle(-27,-5,.85)+e(28,-11,10,8,'#a2bdaf',ink,1.15));
  const splash=(x,y,start)=>{const k=Math.max(0,1-Math.abs(n-start)*2.8);return k?g('translate('+x+' '+y+') scale('+k+')',line('M-10 0l-7 -8m21 5l7 -12m3 14l10 -4','#e1f2e5',3)):'';};
  if(scene===3){
    const bend=go(.5,1.5), lift=Math.sin(t*2)*2;
    return e(0,64,130,6,'#75614e29')+g('translate(-69 -20) rotate('+(-7-6*Math.sin(t))+')',shape('M-54 -3Q0 -3 43 24L48 37Q0 8 -53 10Z','#ecdfbb'))+
      g('translate(54 '+(6+lift)+') rotate('+(-13*bend)+')',shape('M-57 0L50 -7L59 4L-48 16Z',paper)+
      p('M-51 8L52 '+(-5*bend)+'L59 4L-48 16Z','#d2b77b',ink,1.2))+
      line('M-119 43q17 -3 28 2m140 -60q14 -7 26 -4','#96b4a4',1.7);
  }
  if(scene===4){
    const folds=Math.min(6,Math.floor(go(1.6,4)*6.5)), wider=go(3.85,4.8);
    let s=e(-1,61,130,8,'#715f5322')+shape('M-115 -37L96 -59L129 28L-82 57Z',paper,2.4);
    for(let j=0;j<folds;j++){
      const y=-36+j*14, d=6+wider*3;
      s+=p('M'+(-114+j*5)+' '+y+'L'+(97+j*5)+' '+(y-22)+'l3 '+d+'l-210 23Z',j%2?'#d8bd80':'#f4dfaa','#aa926e',1.2);
    }
    return s+button(-118,50,.73)+twinkle(108,45,go(4,4.9));
  }
  if(scene===2){
    const block=shape('M-60 -22L50 -31L68 -17L-44 -7Z','#cf9976')+shape('M-60 -22l16 15l112 -10V4L-45 14L-60 2Z','#bb8668');
    return box()+block+button(1,-22,.78)+lid(-43-6*Math.sin(t*1.3),.32)+
      line('M92 -45l6 -8m-2 14l11 -2','#d89c60',2);
  }
  if(scene===0||scene===1){
    const cross=scene===0?go(.03,.75):go(.65,2.05);
    const dip=scene===0?cross:go(1.36,2.65);
    const x=-71+69*cross, sag=scene===0?0:32*dip;
    return box()+(scene===1?bridge(sag):'')+button(x,1+26*dip,.77,25*dip)+splash(x,21,scene===0?.6:2.05);
  }
  if(scene===6&&n<1.12){
    return box()+lid(1+.8*Math.sin(t*11),1)+g('translate('+(-3+Math.sin(t*11)*2)+' 0)',line('M-148 0l-4 -5m-1 12l4 2m294 -11l6 -5', '#af9477',2));
  }
  const moved=scene===5?go(3.25,4.65)*22:scene===6?go(4.3,5.65)*12:12;
  const position=scene===5?-77+73*go(.1,2.15)+82*go(3.7,4.85):scene===6?-67+12*go(2.5,4.3):-74+153*go(0,2.5);
  return box(moved)+bridge(0,1)+button(position,-5-Math.sin(t*5)*.7,.81,-3*Math.sin(t*2))+
    (scene===6&&n<2?lid(-32*go(1.12,1.94),1-go(1.12,1.94)*.95):'')+
    (scene===7?g('translate(-93 35)',e(0,0,5,4,'none','#af927e',1.4)): '');
}

module.exports={title:'The Bridge for One Blue Button',slug:'the-bridge-for-one-blue-button',logline:'A four-eyed button must cross a pocket-sized river, and Spike learns what matters most about Ellie’s gift.',color:'#8a7556',scenes,prop};
