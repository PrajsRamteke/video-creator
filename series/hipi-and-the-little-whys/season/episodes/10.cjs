const scenes=[
  {
    set:'shadow-room',cast:['hipi','mimi','buddy'],action:'test',mood:'wonder',sound:'paper',table:true,
    shots:['detail','action','speaker','reverse','detail','pair'],
    lines:[
      ['hipi','Tonight we have one little lamp for the whole lantern walk. Watch my enormous idea.'],
      ['mimi','A heart! A leaf! A wave! You put all our paper pictures in front of it.'],
      ['buddy','Where did the light go? I see a brown potato wearing a handle.'],
      ['hipi','I promised everybody there would be room for their picture. The potato was never promised.'],
      ['mimi','Lift a corner. There is the light underneath, still doing its job.'],
      ['hipi','Then it is my enormous idea that needs a little work.']]
  },{
    set:'living-room',cast:['poppy','gina','buddy','hipi'],action:'inspect',mood:'warm',sound:'paper',table:true,
    shots:['wide','detail','speaker','pair','reverse','action'],
    lines:[
      ['poppy','I made a green leaf because Buddy carried a seed on his scarf. Remember?'],
      ['buddy','Two passengers, no tickets. I made the red heart for everyone who helped me.'],
      ['gina','I made a blue wave for the water under our bridge. It helped us find the reading tree.'],
      ['hipi','Every picture is a story. Choosing just one feels like closing the book too soon.'],
      ['poppy','You have a picture too, Hipi. What is on that little yellow square?'],
      ['hipi','A star. It got a little crooked when I folded it into my pocket.']]
  },{
    set:'kitchen',cast:['kitty','ollie','mimi'],action:'test',mood:'wonder',sound:'tap',table:true,
    shots:['detail','action','pair','detail','reverse','speaker'],
    lines:[
      ['kitty','One paper window in front of our battery light. I can see the red heart glow.'],
      ['ollie','Slide the leaf right over it. The thick paper edges cover pieces of both windows.'],
      ['mimi','Stack all three and there is our potato again. Potatoes are very sneaky.'],
      ['kitty','Put the windows beside each other. Now you can see their shapes.'],
      ['mimi','But the light is over here. That faraway leaf is barely glowing.'],
      ['ollie','What if each window could stand close to the same light, in a different direction?']]
  },{
    set:'living-room',cast:['spike','ricky','rocky','hipi'],action:'build',mood:'play',sound:'wood',table:true,
    shots:['wide','detail','action','speaker','reverse','detail'],
    lines:[
      ['spike','I saved a strip of thick paper. Four square windows with a little tab at the end.'],
      ['ricky','Lay it flat first. Now bend each crease, like turning corners around a tiny house.'],
      ['rocky','The battery lamp fits in the middle. Our lantern has a kitchen with no sandwiches in it.'],
      ['hipi','Heart at the front, leaf on the side, wave at the back. One window left.'],
      ['spike','Your star goes there. Tape the tab shut and that makes four walls.'],
      ['hipi','My pocket star? Perhaps you should pick a straighter one.']]
  },{
    set:'bedroom',cast:['hipi','ellie','mimi'],action:'listen',mood:'hush',sound:'cloth',
    shots:['pair','detail','speaker','reverse','detail','action'],
    lines:[
      ['hipi','Look closely. This point leans left. All the other pictures stand up so nicely.'],
      ['ellie','Why did you fold your star into your pocket in the first place?'],
      ['hipi','I needed both hands to carry everybody else’s pictures. There were quite a few.'],
      ['mimi','Then that bend is the part where you helped us. I would miss it if it disappeared.'],
      ['ellie','My favorite reading cushion has a wonky corner. I can find it with my eyes shut.'],
      ['hipi','Maybe somebody will know this is my star when it comes around.']]
  },{
    set:'shadow-room',cast:['hipi','ollie','kitty','mimi'],action:'test',mood:'warm',sound:'chime',table:true,
    shots:['detail','wide','action','pair','detail','reverse'],
    lines:[
      ['ollie','The lamp is in the middle. I will press its little button. Ready, lantern makers?'],
      ['kitty','I can see the heart from here. Mimi, what is on your side?'],
      ['mimi','My side has the leaf. Turn the lantern slowly and the leaf goes to Kitty.'],
      ['hipi','Here comes the blue wave. Here comes the star. Its bent point looks like it is waving hello.'],
      ['ollie','We did not have to take turns with the light. Just with the view.'],
      ['kitty','Let us take this little house of stories outside.']]
  },{
    set:'neighborhood',cast:['ziggy','gina','poppy','hipi'],action:'walk',mood:'warm',sound:'bell',dusk:true,
    shots:['wide','action','detail','reverse','pair','speaker'],
    lines:[
      ['ziggy','One small ring to start the lantern walk. I checked the pink ribbon twice.'],
      ['gina','Past the red mailbox, around the corner. I know this part even without my map.'],
      ['poppy','There goes my green leaf, floating along the fence like it has somewhere to be.'],
      ['hipi','Take the handle, Poppy. I want to walk beside it and see your view.'],
      ['poppy','A little slower at the corner. Look, the star has turned toward you.'],
      ['hipi','I know that star anywhere. It waves with its left hand.']]
  },{
    set:'park',cast:['hipi','buddy','mimi','ellie'],action:'celebrate',mood:'warm',sound:'chime',dusk:true,
    shots:['wide','pair','detail','reverse','speaker','detail'],
    lines:[
      ['ellie','Everyone is here by the reading tree. Shall we finish with a story?'],
      ['buddy','We carried one here. It has a scarf bus and a bridge and a very small potato.'],
      ['mimi','And the hippo who tried to fit all his friends into a single window.'],
      ['hipi','I thought I had to choose the best picture. Then you showed me the other sides.'],
      ['ellie','What shall we call our story, Hipi?'],
      ['hipi','One Light for Everyone. Come around to this side. There is something I want you to see.']]
  }
];

function prop({scene,t,beat,beatU,C,W}){
  const {p,g,e,line,repeat}=C,ink='#584a52',frame='#ddb985', cream='#fff0c5';
  const progress=n=>Math.min(1,Math.max(0,beat+beatU-n));const smooth=x=>x*x*(3-2*x);
  function shape(which,bright,scale=1){
    const colors=bright?['#ff9192','#b5ef8b','#93ddfb','#ffe68b']:['#d97c85','#88af79','#79aabf','#e6c16c'];
    const paths=['M0 18Q-30 -2 -20 -15Q-10 -26 0 -13Q13 -27 22 -15Q30 -1 0 18Z',
      'M-18 14Q-26 -9 -3 -18Q9 -21 23 -21Q24 8 2 17Q-9 22 -18 14Z',
      'M-23 3Q-14 8 -7 -5Q6 -24 22 -15Q8 -12 11 0Q13 8 25 5Q14 23 -3 15Q-13 9 -23 16Z',
      'M-3 -23L5 -6L23 -7L9 5L15 22L-2 12L-19 23L-13 4L-27 -4L-9 -7Z'];
    return g('scale('+scale+')',p(paths[which],colors[which],bright?'#bc9b78':'#92786e',1.25)+(which===1?line('M-19 20Q-4 2 16 -12','#6e946f',1.2):'')+(which===3?line('M-4 -13L0 -2l8 -1','#f8d886',1):''));
  }
  function square(which,bright=false){return W.r(-36,-36,72,72,frame,ink,2.5,3)+W.r(-30,-30,60,60,bright?'#ffefb3':'#ede1bd','#bc956e',1,2)+shape(which,bright)+repeat(4,i=>e(-32+(i%2)*64,-32+Math.floor(i/2)*64,1.8,1.6,'#a37c5d'));}
  function led(on){return e(0,32,21,5,'#5e506227')+W.r(-17,19,34,11,'#70a6a2',ink,1.8,3)+p('M-13 20Q-13 3 0 1Q13 4 13 20Z',on?'#fff4af':'#ced0bd',ink,1.8)+line('M-9 13q1 -7 5 -8',on?'#fffbd9':'#ece6d2',1.8);}
  function halo(x,y,k){return g('translate('+x+' '+y+') scale('+k+')',e(0,0,68,66,'#ffda7620')+e(0,0,53,52,'#ffdc8036'));}
  function lantern(angle,lit,star=true){
    let out=lit?halo(0,3,1.2):'';
    const points=Array.from({length:4},(_,i)=>{const a=angle+i*Math.PI/2;return {x:Math.sin(a)*56,z:Math.cos(a)*56};});
    const faces=points.map((v,i)=>({v,n:points[(i+1)%4],i})).sort((a,b)=>(a.v.z+a.n.z)-(b.v.z+b.n.z));
    out+=line('M-39 -31Q-39 -89 1 -78Q38 -81 40 -31','#79646a',4);
    for(const {v,n,i} of faces){
      const dx=n.x-v.x, slope=(n.z-v.z)*.20;
      const mx=(v.x+n.x)/2, z=(v.z+n.z)*.10;
      out+=p('M'+v.x+' '+(-40+v.z*.2)+'L'+n.x+' '+(-40+n.z*.2)+'V'+(39+n.z*.2)+'L'+v.x+' '+(39+v.z*.2)+'Z',lit?'#f6d68d':'#d6bb8e',ink,2.6);
      if(Math.abs(dx)>2){
        out+=g('matrix('+(dx/72)+' '+(slope/72)+' 0 1 '+mx+' '+z+')',W.r(-30,-32,60,65,lit?'#fff0b1':'#e6d9b5','#b08c67',1.6,2)+(i===3&&!star?'':shape(i,lit,.96)));
      }
    }
    return out;
  }
  if(scene===0||scene===2){
    const spread=scene===2?smooth(progress(3)):0;
    const stack=scene===0?Math.min(1,progress(1)):Math.min(1,(beat+beatU)/2);
    return halo(-22,12,.75)+g('translate(-17 -4)',led(true))+[2,1,0].map((k,i)=>{
      const x=(k-1)*78*(scene===0?1-stack:spread)-8*k, y=-k*6+(scene===0&&k===0?-36*smooth(progress(4)):0);
      return g('translate('+x+' '+y+') rotate('+(-7+k*7)+') scale(.79)',square(k,(scene===2&&beat===0)||spread>.9&&i===2));
    }).join('')+(scene===0&&beat>=2&&beat<4||scene===2&&beat===2?g('rotate(-5) scale(.76)',p('M-31 -26Q-9 -37 16 -23Q37 -11 26 13Q10 30 -15 23Q-36 13 -31 -26Z','#9a7960',ink,1.8)+e(-12,-10,2,2,'#78624e')+e(11,9,2.5,1.7,'#78624e')):'');
  }
  if(scene===1){return [1,0,2,3].map((k,i)=>g('translate('+(-94+i*63)+' '+(8-8*Math.max(0,Math.sin((t+i)*1.4))*(i===Math.min(beat,3)?1:.15))+') rotate('+(-8+5*i)+') scale(.78)',square(k))).join('');}
  if(scene===3){const fold=smooth(Math.min(1,Math.max(0,(beat+beatU-.6)/2.6)));if(fold>=1)return lantern(.65,false,beat>=4);
    return [0,1,2,3].map((k,i)=>{const depth=Math.abs(i-1.5),x=(-1.5+i)*(59-30*fold),s=.77-(depth*.12*fold);return g('translate('+x+' '+(20-26*fold*depth)+') skewY('+((i-1.5)*8*fold)+') scale('+s+')',square(k));}).join('')+g('translate(6 41) scale(.62)',led(false));}
  if(scene===4){const lift=smooth(progress(4));return g('rotate('+(-12+8*lift+Math.sin(t*1.5)*1.5)+') scale(1.48)',square(3)+p('M-35 -11L7 17L35 4','none','#d8c095',1.45)+p('M-35 -9L7 19L35 6','none','#fff1cf',1));}
  if(scene===5){const on=beat>0||beat===0&&beatU>.64;return g('translate(0 14)',lantern(.25+Math.max(0,(beat+beatU-1.15))*.83,on));}
  const parade=scene===6;
  const wob=(parade?3:1)*Math.sin(t*(parade?3.1:1.3));
  return g('translate('+((parade?12:5)*Math.sin(t*.55))+' '+(7+wob)+') rotate('+wob+')',lantern(.36+t*(parade?.27:.2),true))+
    repeat(6,i=>{const x=-132+i*50+6*Math.sin(i+t*.45),y=-52+20*Math.sin(i*1.2+t*.6);return e(x,y,2.5,2.5,'#ffe6a7').replace('/>',' opacity="'+(.36+.58*(.5+.5*Math.sin(i+t*2)))+'"/>');});
}
module.exports={title:'One Light for Everyone',slug:'one-light-for-everyone',logline:'Hipi has one lamp and a window from every friend. A crooked pocket star helps turn their separate memories into a lantern for the whole parade.',color:'#65577c',scenes,prop};
