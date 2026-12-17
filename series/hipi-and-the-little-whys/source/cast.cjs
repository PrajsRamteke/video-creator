// Shared, seekable SVG puppets. Local coordinates run from head to shoes.
const Cast = (() => {
  const colors = {
    hipi:['#c9b4db','#554362','#f35460'], buddy:['#ffe9ad','#654025','#f04d50'],
    kitty:['#ffcc60','#a65216','#f768a0'], mimi:['#d2c7cf','#4c404c','#ffd24c'],
    poppy:['#fff2c7','#684735','#49a9fa'], rocky:['#e6a16c','#673a22','#ffc43e'],
    ziggy:['#fffaf7','#302e3a','#438cf5'], gina:['#ffce50','#68401d','#a363cf'],
    ellie:['#b9d5f7','#344f7d','#af6cd4'], ollie:['#e3aa73','#633e26','#85ac53'],
    ricky:['#b5b2ba','#443f4a','#4c93db'], spike:['#ffe5b3','#613f2c','#ff972e']
  };
  const p=(d,f='none',s='none',w=4)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
  const e=(x,y,rx,ry,f,s='none',w=4)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
  const g=(transform,inner,attrs='')=>`<g transform="${transform}" ${attrs}>${inner}</g>`;
  const group=(name,s)=>`<g data-part="${name}">${s}</g>`;
  const line=(d,c,w)=>p(d,'none',c,w);
  const cheek=(x,y,col='#fa98af')=>e(x,y,17,18,col);
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const outlines={
    hipi:'M31 109C33 69 58 45 97 32C139 17 183 21 205 39C234 61 236 92 214 111Q202 122 188 126C193 158 172 180 139 186C83 196 27 172 31 109Z',
    buddy:'M40 90C41 54 62 21 99 16Q136 9 160 37C193 35 220 44 227 72C236 106 211 132 175 153C144 172 107 177 78 165Q36 147 40 90Z',
    kitty:'M29 99C31 69 54 45 84 34C131 13 177 27 198 56C219 86 214 123 191 150C168 178 126 189 85 177Q22 164 29 99Z',
    mimi:'M59 110C61 73 90 51 130 48C164 44 199 61 208 84C213 114 197 145 167 164C132 186 98 181 76 162Q54 141 59 110Z',
    poppy:'M36 100C46 75 79 51 122 48C160 43 193 57 207 80C222 112 198 143 165 159C119 183 65 173 44 148Q23 126 36 100Z',
    rocky:'M30 104C28 63 61 33 104 30C136 26 161 36 176 44C203 49 221 67 220 92C221 122 195 149 161 166C105 191 37 166 30 104Z',
    ziggy:'M32 106C32 68 57 46 92 35C143 21 196 28 212 56C233 93 211 126 176 147C115 186 38 171 32 106Z',
    gina:'M64 82C62 51 93 28 134 32C162 33 186 45 204 57C230 61 235 87 218 106C203 126 171 132 132 129L136 189L80 193L76 129Q66 104 64 82Z',
    ellie:'M38 101C39 57 74 32 122 32C167 31 192 51 202 85C207 101 217 107 225 98Q234 93 235 104C233 126 218 141 193 134C176 165 146 181 103 177C61 173 37 146 38 101Z',
    ollie:'M34 80L40 17L75 34Q124 13 168 32L193 10L204 71C226 113 199 156 163 169C103 192 33 159 31 115Z',
    ricky:'M24 114C37 65 59 40 111 34Q159 27 185 56L215 84Q233 101 212 122C181 151 143 175 105 173Q51 171 24 114Z',
    spike:'M74 99C76 63 106 43 144 46Q186 48 201 79L226 91Q241 103 221 122C191 150 157 171 118 169Q65 166 62 136Z'
  };
  const eyes={hipi:[[95,70],[133,55]],buddy:[[113,65],[150,56]],kitty:[[120,67],[153,54]],mimi:[[133,84],[164,72]],poppy:[[108,88],[141,78]],rocky:[[108,71],[138,58]],ziggy:[[109,73],[138,61]],gina:[[124,57],[149,56]],ellie:[[119,71],[148,60]],ollie:[[95,86],[161,79]],ricky:[[119,78],[148,69]],spike:[[149,70],[174,62]]};
  const mouths={hipi:[136,133],buddy:[151,124],kitty:[155,128],mimi:[149,134],poppy:[151,130],rocky:[148,126],ziggy:[173,120],gina:[165,107],ellie:[156,136],ollie:[134,108],ricky:[162,131],spike:[170,130]};
  function puppet(name,a={}) {
    const [fur,ink,shirt]=colors[name], t=a.t||0, offset=Object.keys(colors).indexOf(name)*.81;
    const bodyInk=['hipi','buddy'].includes(name)?'#862f39':name==='kitty'?'#883353':ink;
    const isDress=['kitty','poppy','gina','ellie'].includes(name), bird=name==='ollie';
    const fill=(d,f=fur)=>p(d,f,ink,4.2);
    const tailPaths={hipi:'M63 258Q36 287 16 271', buddy:'M61 258Q27 278 12 247',kitty:'M61 254Q18 286 12 239',mimi:'M68 259C27 290 35 234 8 246',gina:'M72 257Q45 279 32 263',ellie:'M64 260Q31 286 18 271',ziggy:'M65 254Q48 278 25 266',ricky:'M66 255C17 218 1 252 11 266Q34 286 66 273Z'};
    let tail='';
    if(tailPaths[name]){
      const d=tailPaths[name];
      tail=name==='ricky'?fill(d,'#78747d')+line('M20 247L12 262M36 247L28 268','#48454c',8):line(d,ink,12)+line(d,name==='mimi'?'#ed8aaf':fur,6);
      if(name==='ziggy'||name==='gina')tail+=e(22,265,10,7,ink);
    }
    if(name==='poppy')tail=e(49,255,16,16,fur,ink);
    if(name==='spike')tail=fill('M34 206L19 211L25 186L9 185L20 164L5 157L21 141L5 130L24 114L9 102L29 90L16 75L40 69L31 49L53 49L47 29L72 35L72 13L94 26L106 8L121 26L138 12L147 34L164 22L172 51L143 182L78 233Z','#865b42');
    let ears='',face='';
    if(name==='hipi'){
      ears=g('rotate(-26 56 42)',e(56,42,16,22,fur,ink))+g('rotate(-12 95 23)',e(95,23,16,22,fur,ink));
      face=e(181,63,5.3,6.2,'#6c517f')+e(204,56,4.7,5.6,'#6c517f')+cheek(69,118);
    }
    if(name==='buddy'){
      face=fill('M69 43C53 41 32 66 16 91C1 114 8 139 32 144C54 149 68 135 69 114Q70 74 69 43Z','#9b613e')+e(109,71,24,28,'#aa673f')+g('rotate(-16 206 62)',e(206,62,16,13,'#58321e',ink,2.5));
    }
    if(name==='kitty'||name==='ricky'){
      const cat=name==='kitty';
      ears=fill('M43 78L41 15Q41 11 45 14L95 40Z')+fill('M103 37L123 1Q125 -2 128 3L157 40Z');
      if(!cat)ears+=p('M49 49L48 25L69 39Z M119 28L126 12L138 31Z','#e6a5ba');
      if(cat)face=p('M32 88Q68 89 60 95Q52 98 29 97Z M29 105Q68 105 61 111Q50 117 30 116Z M33 125Q68 118 62 126L40 139Z','#e78124')+cheek(86,116,'#ffa48b')+fill('M165 83Q166 78 185 76Q192 76 188 85L182 95Q179 99 175 94Z','#f35a7d')+line('M200 82L225 72M202 92L228 90M201 102L225 108','#78411f',3.7);
      else face=p('M28 107Q68 57 118 55Q154 55 180 62L208 85Q182 85 153 99Q106 76 40 135Z','#4c4a51')+e(213,88,13,11,'#302d35');
    }
    if(name==='mimi'){
      ears=g('rotate(-12 125 40)',e(125,40,38,38,fur,ink)+e(125,40,26,26,'#f8b3d0'))+g('rotate('+((a.ear||0)-8)+' 66 90)',e(48,72,43,42,fur,ink)+e(48,72,30,29,'#f6b3cd'));
      face=cheek(89,126)+e(203,87,12,12,'#ef80a7',ink,2.5)+line('M207 80L226 64M214 86L235 80M214 95L232 98',ink,3.7);
    }
    if(name==='poppy')ears=g('rotate(-18 64 55)',e(64,15,13,56,fur,ink)+e(64,14,5,42,'#f2cbb9'))+g('rotate(-4 101 51)',e(101,10,13,55,fur,ink)+e(101,10,5,39,'#f2cbb9'));
    if(name==='poppy')face=cheek(69,124,'#ffc9ba')+e(196,87,12,9,'#f786a5');
    if(name==='rocky'){ears=e(53,43,21,21,fur,ink)+e(122,30,21,20,fur,ink);face=cheek(68,111,'#f5a28d')+e(202,70,18,15,'#5b351e',ink,2.5);}
    if(name==='ziggy'){
      ears=g('rotate(-30 49 51)',e(49,51,12,21,fur,ink))+g('rotate(-20 82 34)',e(82,34,12,20,fur,ink));
      face=p('M32 100L57 78L78 68L70 55Q43 67 35 88Z M35 132L79 105L78 121L47 151Z M83 42L105 36L114 164L91 162Z M119 34L142 31L151 160L128 166Z','#34343c')+e(201,64,16,11,'#f88caf')+e(196,65,3,4,'#95425e')+e(207,62,2.6,3.8,'#95425e');
    }
    if(name==='gina'){
      ears=fill('M84 62Q44 57 43 37Q44 25 59 31Q72 36 87 51Z')+line('M99 46L87 13M123 39L119 9',ink,12)+line('M99 46L87 13M123 39L119 9',fur,6)+e(87,12,7,8,'#af692d',ink,3)+e(119,9,7,8,'#af692d',ink,3);
      face=e(83,100,14,13,'#a9662f')+e(97,146,14,12,'#b06c32')+e(90,175,12,9,'#a9662f')+e(211,74,15,9,'#f1908c')+e(205,74,2.5,3,ink)+e(215,72,2.5,3,ink);
    }
    if(name==='ellie'){ears=e(76,35,33,36,fur,ink)+e(43,91,41,42,fur,ink);face=cheek(97,120,'#f6aac7')+line('M196 103L202 101M199 112L205 110','#7296c4',2.8);}
    if(name==='ollie')face=e(94,87,33,34,'#ffdfac')+e(161,80,32,33,'#ffdfac');
    if(name==='spike')face=e(209,90,12,9,'#5b3525')+cheek(119,121,'#f6c69d');
    const blink=a.blink ?? ((t+offset)%3.8>3.61);
    const pupils=a.look??3;
    const eye=([x,y])=>blink?line(`M${x-9} ${y+2}q8 -12 17 -2`,ink,3.6):e(x,y,12.8,14.3,'#fffdf8')+e(x+pupils,y+1,6.5,7.5,'#211d25')+e(x+pupils+2,y-2.3,1.6,1.8,'#fff');
    const [mx,my]=mouths[name], mouthOpen=a.mouth??0;
    const mouth=bird?fill('M122 102Q131 96 143 103L135 120Q131 123 122 102Z','#df9035'):
      g(`translate(${mx} ${my})`,a.surprise?e(0,0,8,11,'#4e2234',ink,2.5):mouthOpen>.17?
        g(`scale(1 ${.35+.65*mouthOpen})`,p('M-24 -8Q-3 4 21 -13Q27 -15 25 -5C24 22 -14 30 -24 0Q-27 -8 -24 -8Z','#502139',ink,3.2)+p('M-13 10Q0 0 14 9Q2 21 -13 10Z','#ff859b')):
        line(a.worried?'M-12 4Q0 -6 13 2':'M-18 -2Q-4 17 11 6Q17 2 19 -5',ink,3.6));
    const contour='<defs><clipPath id="skin-'+name+'">'+p(outlines[name],'white')+'</clipPath></defs><g clip-path="url(#skin-'+name+')">'+p('M10 101Q41 166 102 169Q176 184 230 96V213H0Z',ink).replace('/>',' opacity=".09"/>')+'</g>';
    const head=ears+fill(outlines[name])+contour+face+eyes[name].map(eye).join('')+mouth+(bird?e(95,86,29,30,'none','#332b2b',5)+e(161,79,28,29,'none','#332b2b',5)+line('M124 84L133 82M67 85L38 90','#332b2b',5):'');
    const feet=(side)=>{
      const x=side===0?79:142, lift=side===0?(a.step||0):-(a.step||0);
      return g(`translate(0 ${Math.min(0,lift)}) rotate(${lift*.45} ${x} 259)`,line(`M${x} 252v56`,ink,12)+line(`M${x} 252v55`,fur,5)+
        (bird?line(`M${x} 309l-12 4m12 -4l12 4m-12 -4v7`,'#a96a30',5):e(x+4,312,22,8.4,'#22202a')));
    };
    const body=bird?fill('M53 234Q51 281 112 288Q173 289 176 237Z','#4b6770'):isDress?'':p('M48 243Q45 263 59 271L60 282L97 283L100 274L123 274L124 283L162 281L162 270Q178 265 177 242Z',name==='ricky'?'#777583':'#35537b','#26384f',4.3);
    const top=p(bird?'M76 159Q46 174 47 208L39 251Q102 269 182 252Q178 193 151 162Z':isDress?'M77 160Q65 171 56 200L38 264Q107 274 179 263Q171 209 150 165Z':'M77 160Q61 162 39 186L52 201L60 195Q47 215 46 248Q106 258 181 247Q178 210 166 192L173 188Q163 169 150 162Z',shirt,bodyInk,4);
    function arm(right){
      const angle=right?(a.arm||0):(a.backArm||0), x=right?158:62, sign=right?1:-1;
      if(bird)return g(`translate(${x} 174) rotate(${-sign*angle}) scale(${sign} 1)`,fill('M-2 -6Q14 -10 34 5Q46 20 29 18Q44 35 24 28Q26 40 14 29Q-2 15 -2 -6Z','#ae7449'));
      return g(`translate(${x} 183) rotate(${-sign*angle}) scale(${sign} 1)`,fill('M-5 -2Q-1 -9 6 -4L26 23Q34 19 37 24Q40 28 34 31Q41 35 36 39Q34 42 29 37Q29 45 23 43Q18 42 19 35Q14 39 12 34Q11 32 15 27Z'));
    }
    const bounce=(a.bob||0),lean=(a.lean||0),nod=(a.nod||0);
    return `<g stroke-linejoin="round" stroke-linecap="round" aria-label="${name}">`+group('legs',feet(0)+feet(1))+g(`translate(0 ${bounce}) rotate(${lean} 108 268)`,
      group('tail',g(`rotate(${Math.sin(t*3+offset)*4} 65 252)`,tail))+group('far-arm',arm(true))+group('clothing',body+top)+group('near-arm',arm(false))+group('head',g(`rotate(${nod} 116 163)`,head)))+'</g>';
  }
  return {colors,puppet,p,e,g,line,repeat};
})();
if(typeof module!=='undefined')module.exports=Cast;
