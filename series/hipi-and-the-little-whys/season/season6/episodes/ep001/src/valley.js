// Daybreak at the clubhouse. All illustration is generated in local coordinates.
import * as T from 'three'
const TAU=Math.PI*2,{sin,cos,abs,max,min,pow,exp}=Math
const clamp=n=>max(0,min(1,n)),smooth=n=>clamp(n)**2*(3-2*clamp(n))
function dice(seed){return ()=>(seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296}
function paint(w,h,draw){
  const c=document.createElement('canvas')
  c.width=w;c.height=h;draw(c.getContext('2d'),w,h)
  const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;return tex
}
function grad(g,c){c.forEach((col,i)=>g.addColorStop(i/(c.length-1),col));return g}
function disk(g,x,y,r,c,ry=r){
  g.beginPath();g.ellipse(x,y,r,ry,0,0,TAU);g.fillStyle=c;g.fill()
}
function halo(g,x,y,r,...c){disk(g,x,y,r,grad(g.createRadialGradient(x,y,0,x,y,r),c))}
function poly(g,c,ps){
  g.beginPath();for(const p of ps)g.lineTo(...p)
  g.closePath();g.fillStyle=c;g.fill()
}
// Distant ridge. Painted broken light and stipply spruce groves blend into
// the full geometry at the lower edge. Unit radius in angular coordinates.
const W=6144,H=1024,horizon=677,scale=W/TAU
function alpine(g,w,h){
  const rand=dice(737)
  g.fillStyle=grad(g.createLinearGradient(0,0,0,horizon+30),['#125ccf','#0b70ed','#247ff7','#62a8ff','#ffd6e0'])
  g.fillRect(0,0,w,h)
  const x0=w*.5+scale*.30,y0=horizon-.132*scale
  for(let i=0;i<84;i++){
    const x=i===0?w/2+57:i===1?w/2-232:i===2?w/2+475:rand()*w,y=i===0?horizon-180:i===1?horizon-203:i===2?horizon-181:horizon-126-rand()*345
    if(i&&abs(x-x0)<128)continue
    const k=.32+.92*rand(),sign=x<x0?1:-1
    g.save();g.translate(x,y);g.scale(k*sign,k);g.rotate(.03+rand()*.07)
    const puffs=[]
    for(let j=0;j<42;j++){
      const cx=rand()*175-70,r=(.24+.76*rand())*(2+22*exp(-cx*cx/1060))
      puffs.push({cx,cy:-rand()*r*.7,r})
    }
    puffs.sort((a,b)=>a.r-b.r)
    for(const p of puffs)disk(g,p.cx,p.cy,p.r+1.3,'#ffe8d9de',(p.r+1.3)*.68)
    for(const p of puffs){
      const c=grad(g.createRadialGradient(p.cx-p.r*.53,p.cy+p.r*.8,0,p.cx,p.cy,p.r*1.33),['#cbaff0d8','#f0b6d9da','#ffd3cdec','#fff1d4dd'])
      disk(g,p.cx,p.cy,p.r,c,p.r*.68)
    }
    for(let j=0;j<25;j++)disk(g,rand()*175-64,rand()*8-3,rand()*15+2,'#fde0d73c',.7+rand()*2)
    g.restore()
  }
  halo(g,x0,y0,255,'#fff9a7','#ffd9baaa','#ffc4de4d','#f8afe600')
  halo(g,x0,y0,143,'#ffffca','#ffd562','#ffad766b','#fe949900')
  const ray=grad(g.createRadialGradient(x0,y0,24,x0,y0,154),['#fffbd7ea','#ffecaa77','#ffdcd500'])
  for(let i=0;i<26;i++){
    const a=TAU*(i+.41*rand())/26,d=.017+rand()*.059
    poly(g,ray,[[x0,y0],[x0+167*sin(a-d),y0+167*cos(a-d)],[x0+167*sin(a+d),y0+167*cos(a+d)]])
  }
  disk(g,x0,y0,33,'#fffef1')
  function peak(x,top,width,height,depth){
    const n=Math.ceil(width),border=[],slope=rand()*.46+.29
    const ridge=k=>max(0,1-abs(k-slope)/(k>slope?1-slope:slope))
    const f1=rand()*4,f2=rand()*2
    for(let i=0;i<=n;i++){
      const d=abs(i/n-slope)
      const jitter=(sin(f1+i*.127)*3+sin(f2+i*.484)*1.12+sin(i*.93)*.83+rand()*2)*min(.94,d*11)
      border.push(top+height*(1-ridge(i/n))+.83*jitter)
    }
    g.save();g.translate(x-width*slope,0);g.beginPath()
    for(let i=0;i<=n;i++)g.lineTo(i,border[i])
    g.lineTo(n,h);g.lineTo(0,h);g.closePath()
    g.fillStyle=grad(g.createLinearGradient(0,top,0,top+height),depth?['#8798ed','#355fbe','#5d8cdd','#b3c7ff']:['#d2d5ff','#88a9f3','#afc9ff'])
    g.fill();g.clip()
    const summit=n*slope,sun=x<x0?1:-1
    poly(g,'#ffddb253',[[summit,top-8],[summit+sun*width,top+height],[summit+sun*width,top-50]])
    for(let i=0;i<n*1.65;i++){
      const ix=Math.floor(rand()*n),up=ix-summit,lit=sun*up>=0
      const y=border[ix]-4+rand()*height*.77,l=height*(.05+.28*rand()),d=up*.18+sin(ix*.14)*7
      poly(g,lit?'#e5cee345':'#153d8e28',[[ix,y],[ix+d+3+rand()*5,y+l],[ix+d*.45-4,y+l*.6]])
    }
    for(let i=1;i<n-1;i++){
      const up=i-summit,lit=sun*up>=0,k=ridge(i/n),dir=up>0?1:-1
      const a=height*(.024+k*k*.173+rand()*.036+sin(i*.45)*.031),y=border[i]-1.25
      const tint=lit?'#fff3dfcc':'#d0dcffbd'
      poly(g,tint,[[i-1.5,y],[i+1.95,y],[i+dir*a*.47+sin(i*.28)*a*.48,y+a]])
      if(rand()<.39)disk(g,i,y+a+rand()*6,rand()*1.24,'#f6f5ff82')
    }
    for(let i=0;i<n*3.3;i++){
      const ix=~~(rand()*n),y=border[ix]+rand()*height*.68
      disk(g,ix,y,rand()*1.2,'#fffbff4f')
    }
    g.restore()
  }
  for(let x=-120;x<w+170;x+=92+45*rand())peak(x,horizon-115-rand()*52,220+180*rand(),85+40*rand(),0)
  for(let x=-150;x<w+200;x+=147+42*rand())if(abs(x-x0)>=345)peak(x,horizon-90-rand()*78,347+rand()*95,112+rand()*47,1)
  peak(x0+5,y0+5,285,80,0);peak(x0-215,y0-17,372,113,1)
  peak(x0-95,y0-5,241,90,1);peak(x0+132,y0-32,365,111,1)

  for(let l=0;l<3;l++){
    const top=x=>horizon-72+27*l+cos(x*.034+l)*11+13*sin(x*.023+2*l)+3*sin(x*.098+6*l)
    const hill=grad(g.createLinearGradient(0,horizon-97+l*27,0,horizon+l*20),['#e4edff','#668ddb','#89abf0','#c9deff'])
    g.beginPath()
    for(let x=0;x<w;x+=2)g.lineTo(x,top(x))
    g.lineTo(w,h);g.lineTo(0,h);g.closePath();g.fillStyle=hill;g.fill()
    for(let i=0;i<w*.51;i++){
      const x=rand()*w,size=3+l*2+rand()*(9+7*l),y=top(x)+rand()*67
      poly(g,l?'#275dab6b':'#3160ac59',[[x,y-size],[x-size*.29,y],[x+size*.26,y]])
      for(let j=0;j<4;j++){
        const px=x+(rand()-.52)*size*.37,py=y-size+size*(j*.205)
        poly(g,'#c7deffab',[[px,py],[px-size*.14,py+size*.22],[px+size*.11,py+size*.16]])
        disk(g,px+1,py+1,rand()*1.57,'#fff5f8d3')
      }
    }
  }
  halo(g,x0,y0+3,158,'#fffbd579','#ffad833e','#ffa7b100')
  for(let i=0;i<16000;i++)disk(g,rand()*w,horizon-105+rand()*107,rand()*.79,'#ffffffa1')
}
function cyclorama(){
  const tex=paint(W,H,alpine);tex.wrapS=T.RepeatWrapping
  const p=[],uv=[],idx=[],rings=[[-32,0],[(horizon-H)/scale,0],[horizon/scale,1],[32,1]],count=192
  for(let i=0;i<=count;i++){
    const a=TAU*(i/count-.5)
    for(let j=0;j<rings.length;j++){
      const [y,v]=rings[j]
      p.push(sin(a),y,-cos(a));uv.push(i/count,v)
      const u=i*rings.length+j
      if(i<count&&j<rings.length-1)idx.push(u,u+4,u+1,u+4,u+5,u+1)
    }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(p,3))
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx)
  const mat=new T.MeshBasicMaterial({map:tex,side:T.DoubleSide,toneMapped:false,depthWrite:false,fog:false})
  const bg=new T.Mesh(geo,mat)
  bg.renderOrder=-500;bg.frustumCulled=false
  return bg
}
const snowHeight=(x,z)=>{
  const d=max(-z-5,abs(x)-10,z-8)
  return smooth(d/2.8)*(.37+sin(x*.74+z*.51)*.24+.15*cos(z*1.13-x)+.07*cos(2.*x-z))
    +smooth((d-1)/7)*(1.47+.26*cos(x*.92-z*.59)+.27*sin(x*.5+z*.84))+
    smooth((d-7)/4.2)*(.55+.21*cos(x*.74-z*.51))
}
function terrain(footings){
  const rand=dice(62),w=120,h=94,geo=new T.PlaneGeometry(44,34,w,h)
  geo.rotateX(-Math.PI/2);geo.translate(0,0,-4)
  const p=geo.attributes.position,cc=[],col=new T.Color()
  const hi=new T.Color('#fff4e5'),mid=new T.Color('#d5e5ff'),lo=new T.Color('#82a9fb')
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),z=p.getZ(i),y=snowHeight(x,z)
    p.setY(i,y)
    const dx=(snowHeight(x+.05,z)-y)*20,dz=(snowHeight(x,z+.05)-y)*20
    // Broad cel-shaded snowbanks with lavender ambient occlusion at their feet.
    const light=.42+sin(.91*x-z*1.7)*.097+sin(x*.47+z*2.12)*.13+cos(2.1*x-z*3)*.052+rand()*.03
      +smooth(y/.34)*(.52-1.12*dx+1.11*dz)-.31*smooth(abs(z)/3.4)
    col.copy(lo).lerp(mid,clamp(light*1.62)).lerp(hi,smooth((light-.62)/.69))
    if(y>0)for(const [x0,z0,r] of footings){
      const dz=(z-z0)/r,dx=(x-x0)/r
      if(abs(dz)<1.8&&abs(dx)<2.4){
        const occlusion=exp(-1.9*(dx*dx+dz*dz))
        const shadow=exp(-1.7*(dx+.51)**2-2.2*(dz-.34)**2)
        col.multiplyScalar(1-.25*occlusion-.24*shadow)
      }
    }
    cc.push(col.r,col.g,col.b)
  }
  geo.setAttribute('color',new T.Float32BufferAttribute(cc,3));geo.computeVertexNormals()
  const grit=paint(512,512,(g,w,h)=>{
    g.fillStyle='#666';g.fillRect(0,0,w,h)
    for(let i=0;i<26000;i++){
      let a=rand(),v=i<14500?1+3.7*a:.25+1.36*a
      disk(g,rand()*w,rand()*h,v,rand()<.5?'#ffffff48':'#082d6d42',v*(.35+rand()*.6))
    }
    for(let i=0;i<1950;i++)disk(g,rand()*w,rand()*h,.45+rand()*1.21,'#fffeeeea')
  })
  grit.wrapS=grit.wrapT=T.RepeatWrapping;grit.anisotropy=4
  const mat=new T.MeshBasicMaterial({vertexColors:true,toneMapped:false})
  mat.onBeforeCompile=sh=>{
    sh.uniforms.grit={value:grit}
    sh.vertexShader='varying vec3 icePos;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nicePos=position;')
    sh.fragmentShader='uniform sampler2D grit; varying vec3 icePos;\n'+sh.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      vec2 uvIce=icePos.xz;
      float grain=texture2D(grit,uvIce*.44).r;
      float crystals=texture2D(grit,uvIce*.143+vec2(.23)).r;
      diffuseColor.rgb+=.20*(grain-.19)+.11*(crystals-.19);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.97,.91),smoothstep(.48,.79,grain)*.65+smoothstep(.49,.77,crystals)*.33);
    `)
  }
  return new T.Mesh(geo,mat)
}


// Bake the sidelight into the little firs and cabins and issue a single draw.
function village(root){
  const r=dice(931),pos=[],colors=[],indices=[],lights=[],stacks=[],footings=[]
  const ink=new Map()
  function c(code){
    if(!ink.has(code))ink.set(code,new T.Color(code))
    return ink.get(code)
  }
  function v(x,y,z,col){
    pos.push(x,y,z);const mist=smooth((-z-5)/11)*.155
    colors.push(col.r*(1-mist)+.40*mist,col.g*(1-mist)+.54*mist,col.b*(1-mist)+mist)
  }
  const mix=new T.Color()
  function fir(x,z,h,near=true){
    footings.push([x,z,h*.3]);const y=snowHeight(x,z)-h*.062
    const tiers=near?6:3,n=near?(h>2.7?42:23):9,flutes=h>2.7?6:5
    const b=c(near?'#193262':'#325191'),dark=c(near?'#122149':'#2d447d'),a=c(near?'#366592':'#587db6')
    const shade=c('#879ae0'),half=c('#c0d2ff'),snow=c('#f4f6ff'),warm=c('#fff3d7')
    for(let j=0;j<tiers;j++){
      const t=j/(tiers-1),width=h*(.231-.156*t)*(.9+r()*.18)
      const bot=y+h*(.095+t*.69),len=h*(.336-.100*t),phase=r()*TAU
      const levels=near?[[.14,-.024,0],[1,0,1],[.842,.196,2],[.90,.133,2.7],[.98,.165,3],[1,.237,3.6],[.928,.401,4.6],[.54,.67,5],[.03,1,6]]:[[.18,0,0],[1,0,1],[.94,.22,3],[.65,.6,5],[.02,1,6]]
      const base=pos.length/3
      for(let k=0;k<levels.length;k++){
        const [rr,yy,s]=levels[k]
        for(let i=0;i<n;i++){
          const ang=i/n*TAU,px=sin(ang),pz=cos(ang)
          const lobe=pow(.5+.5*cos(flutes*ang+phase),.59)
          const frill=lobe*.278+.102*sin(ang*3+phase)+.05*cos(ang*2)
          const rad=width*rr*(.82+frill)
          const py=bot+len*(yy+(.183-frill)*(1-yy))
          const glow=smooth(.61+px*.53-pz*.30)
          if(s<2.7)mix.copy(s?b:dark).lerp(a,glow*(s===2?.86:.46))
          else {
            mix.copy(shade).lerp(half,clamp((s-3)*.43+.27*lobe))
            mix.lerp(snow,clamp((s-4)*.39+.42*glow-.15*(1-lobe)))
            mix.lerp(warm,glow*max(0,(s-3)/3))
          }
          v(x+px*rad,py,z+pz*rad,mix)
          if(k){
            const u=base+k*n+i,w=base+k*n+(i+1)%n
            indices.push(u-n,w-n,u,w-n,w,u)
          }
        }
      }
    }
  }
  function house(x,z,s,yaw){
    footings.push([x,z,s*.72]);const y=snowHeight(x,z)-s*.19,ca=cos(yaw),sa=sin(yaw)
    const transform=(u,v,w)=>[x+(u*ca+w*sa)*s,y+v*s,z+(w*ca-u*sa)*s]
    function face(code,...points){
      const n=pos.length/3
      for(const p of points)v(...transform(...p),c(code))
      for(let i=2;i<points.length;i++)indices.push(n,n+i-1,n+i)
    }
    function box(u,v,w,dx,dy,dz,front,side,top){
      const l=u-dx/2,a=u+dx/2,d=w-dz/2,f=w+dz/2,b=v+dy
      face(front,[l,v,f],[a,v,f],[a,b,f],[l,b,f])
      face(top,[l,b,d],[a,b,d],[a,b,f],[l,b,f])
      for(const tx of [l,a])face(side,[tx,v,d],[tx,v,f],[tx,b,f],[tx,b,d])
    }
    const timber=r()<.45?'#b36144':'#954b46'
    box(0,0,0,.94,.75,1.01,timber,'#5f425a','#824c44')
    face(timber,[-.47,.75,.505],[.47,.75,.505],[0,1.34,.505])
    for(let i=0;i<5;i++)box(0,.22+.109*i,.508,.94,.016,.013,'#77434c','#654459','#b6765e')
    for(const u of [-.44,.44])box(u,0,.521,.064,.8,.052,'#5d374a','#81515a','#723d3b')
    box(0,.08,.53,.186,.42,.048,'#5d414e','#442a39','#81505d')
    for(const [x1,y1,k] of [[-.272,.43,1],[.272,.43,1],[0,.92,.86]]){
      box(x1,y1-.132*k,.551,.236*k,.287*k,.04,'#522f41','#61394b','#f4e4da')
      for(const d of [-1,1])for(const e of [-1,1]){
        box(x1+d*.047*k,y1+e*.057*k-.035*k,.581,.078*k,.1*k,.025,'#ffec73','#f19432','#ffe6ac')
      }
      box(x1,y1-.169*k,.586,.257*k,.037*k,.094,'#e4ecff','#b8cdf7','#fff5ec')
      lights.push(transform(x1,y1,.61))
    }
    for(const u of [-1,1]){
      for(const j of [0,1]){
        const top=1.34+j*.083,lip=.64+j*.079,e=u*(.566+.018*j),fw=.614+.017*j
        face(j?(u<0?'#d0ddff':'#fff3ec'):'#744344',[0,top,fw],[0,top,-fw],[e,lip,-fw],[e,lip,fw])
        face(j?'#fff7ef':'#572f40',[0,top,fw],[e,lip,fw],[e,lip-.086,fw],[0,top-.086,fw])
        face(j?'#abc4fd':'#572f40',[e,lip,fw],[e,lip-.086,fw],[e,lip-.086,-fw],[e,lip,-fw])
      }
    }
    box(.312,.85,-.12,.18,.515,.18,'#b55c4b','#865461','#bd724a')
    box(.312,1.32,-.12,.234,.096,.238,'#824758','#613856','#ffc783')
    box(.312,1.411,-.12,.25,.066,.25,'#e5ecff','#9fb4f0','#fff4df')
    stacks.push([...transform(.312,1.475,-.12),s])
  }
  const chalets=[[-20,-14],[-16.4,-13.2],[-12.7,-12.5],[-10.8,-13.2],[-8.1,-14.1],[-6.9,-14.7],[-3.25,-12.6],[-1.88,-13.2],[2.64,-13],[3.85,-13.6],[6.46,-12.8],[7.7,-13.7],[11.72,-12.9],[13.3,-13.8],[17,-13],[19,-13.9]]
  for(const [x,z] of chalets)house(x,z,.72+.44*r(),(x%2>0?-.36:.35)+r()*.28)
  for(let i=0;i<95;i++){
    const x=(r()-.5)*42,z=-15.6-r()*2.8
    fir(x,z,.43+pow(r(),2)*1.31,false)
  }
  for(let i=0;i<36;i++){
    const x=r()*37-18.5,z=-9-r()*2.6
    if(chalets.some(h=>abs(h[0]-x)<.94))continue
    fir(x,z,.93+r()*1.59)
  }
  for(const [x,z,h] of [[-5.82,-6.3,4.73],[-6.8,-6.5,3.6],[-7.88,-7.1,4.2],[-4.67,-7.23,1.84],[5.93,-6.14,3.81],[6.95,-6.5,4.31],[7.85,-6.8,2.9],[4.76,-7.1,1.43],[-11,-6,5.2],[11,-6,5.6],[-.62,-8.4,1.51],[.23,-7.98,.88]])fir(x,z,h)
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  geo.setIndex(indices)
  root.add(new T.Mesh(geo,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,toneMapped:false})))
  return {lights,stacks,footings}
}

// A single quad batch keeps the glints stable in scene coordinates.
function glints(root,data){
  const {lights,stacks}=data,p=[],uv=[],attrs=[],idx=[]
  function dot(x,y,z,style,r,t){
    const i=p.length/3
    for(const [u,v] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
      p.push(x,y,z);uv.push(u,v);attrs.push(style,r,t)
    }
    idx.push(i,i+1,i+2,i,i+2,i+3)
  }
  const rand=dice(704)
  for(const [x,y,z] of lights)dot(x,y,z+.055,0,.405,rand()*TAU)
  for(const [x,y,z,s] of stacks){
    const a=rand()
    for(let i=0;i<9;i++)dot(x,y,z,1,.31*s,a+i/9)
  }
  for(let i=0;i<910;i++){
    const x=rand()*18-9,z=rand()*11-7
    dot(x,snowHeight(x,z)+.026,z,2,.008+rand()**2*.025,rand()*TAU)
  }
  const geom=new T.BufferGeometry()
  geom.setAttribute('position',new T.Float32BufferAttribute(p,3))
  geom.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geom.setAttribute('attrs',new T.Float32BufferAttribute(attrs,3));geom.setIndex(idx)
  const m=new T.ShaderMaterial({
    uniforms:{seconds:{value:0}},transparent:true,depthWrite:false,
    vertexShader:`
      uniform float seconds;
      attribute vec3 attrs;
      varying vec2 loc;
      varying vec4 light;
      void main(){
        vec4 pos=modelViewMatrix*vec4(position,1.);
        loc=uv;
        float rad=attrs.y;
        if(attrs.x<.5){
          light=vec4(1.,.48,.045,.78+.06*sin(1.8*seconds+attrs.z));
        }else if(attrs.x<1.5){
          float a=fract(.155*seconds+attrs.z);
          pos.y+=a*rad*4.;
          pos.x+=rad*a*(1.36+sin(seconds*.9+a*6.+position.x)*.42);
          light=vec4(1.,.91,.97,.95*(1.-a));
          rad*=.36+a*1.1;
        }else{
          float f=smoothstep(.72,1.,sin(seconds*1.45+attrs.z));
          light=vec4(1.,1.,1.,.25+.75*f);
          rad*=.32+f;
        }
        pos.xy+=rad*uv;
        gl_Position=projectionMatrix*pos;
      }
    `,
    fragmentShader:`
      varying vec2 loc;varying vec4 light;
      void main(){
        float a=max(0.,1.-length(loc));
        gl_FragColor=vec4(light.rgb,a*(.45+.55*a)*light.a);
        #include <colorspace_fragment>
      }`
  })
  const particles=new T.Mesh(geom,m)
  particles.renderOrder=-12;root.add(particles)
  return t=>m.uniforms.seconds.value=t
}
export function makeValley(){
  const root=new T.Group()
  root.name='Daybreak'
  const sky=cyclorama(),set=new T.Scene(),cabins=village(set),floor=terrain(cabins.footings)
  set.add(sky,floor)
  const sparkle=glints(set,cabins)
  const focus=aperture(root,set)
  function update(t,camera){
    if(camera){
      // Far elements have negligible parallax. Adapt the cyclorama to a
      // narrower lens for the portrait and lift it slightly for the chase.
      const r=Math.min(34,camera.far*.54)
      const close=t>=96&&t<102
      sky.scale.setScalar(r)
      sky.position.copy(camera.position)
      sky.position.y+=r*(t>=6&&t<12?.047:close?-.023:0)
      sky.rotation.y=close?.067:0
    }
    focus(t,camera)
    sparkle(t)
  }
  sky.scale.setScalar(34)
  return {root,update}
}

// Cinematic focus split. Only background geometry is rendered into this
// smaller target. Its depth keeps the foreground frost sharp underfoot.
function aperture(root,set){
  const target=new T.WebGLRenderTarget(16,9,{depthTexture:new T.DepthTexture(16,9)})
  const size=new T.Vector2()
  const uniforms={
    plate:{value:target.texture},distanceMap:{value:target.depthTexture},
    pixel:{value:new T.Vector2()},lens:{value:new T.Vector4()}
  }
  const mat=new T.ShaderMaterial({
    depthWrite:true,depthTest:true,uniforms,
    vertexShader:`
      varying vec2 loc;
      void main(){loc=uv;gl_Position=vec4(position.xy,0.,1.);}
    `,
    fragmentShader:`
      uniform sampler2D plate;
      uniform sampler2D distanceMap;
      uniform vec2 pixel;
      uniform vec4 lens;
      varying vec2 loc;
      void main(){
        float z=texture2D(distanceMap,loc).r;
        float d=lens.x*lens.y/(lens.y-z*(lens.y-lens.x));
        float farBlur=smoothstep(lens.z+2.,lens.z+8.,d);
        vec2 r=pixel*(farBlur*lens.w);
        vec3 c=texture2D(plate,loc).rgb;
        if(farBlur>.01){
          c*=.20;
          c+=.13*(texture2D(plate,loc+vec2(r.x,0.)).rgb+texture2D(plate,loc-vec2(r.x,0.)).rgb+
                   texture2D(plate,loc+vec2(0.,r.y)).rgb+texture2D(plate,loc-vec2(0.,r.y)).rgb);
          c+=.07*(texture2D(plate,loc+r).rgb+texture2D(plate,loc-r).rgb+
                   texture2D(plate,loc+vec2(r.x,-r.y)).rgb+texture2D(plate,loc+vec2(-r.x,r.y)).rgb);
        }
        gl_FragDepth=z;
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`
  })
  const gate=new T.Mesh(new T.PlaneGeometry(2,2),mat)
  gate.frustumCulled=false
  gate.renderOrder=-1000
  root.add(gate)
  gate.onBeforeRender=(renderer,scene,camera)=>{
    const old=renderer.getRenderTarget()
    if(old){size.x=old.width;size.y=old.height}else renderer.getDrawingBufferSize(size)
    const width=min(1408,size.x),height=Math.round(size.y*width/size.x)
    target.setSize(width,height)
    uniforms.pixel.value.set(1/width,1/height)
    renderer.setRenderTarget(target)
    try{renderer.render(set,camera)}finally{renderer.setRenderTarget(old)}
  }
  return (t,camera)=>{
    if(camera)uniforms.lens.value.set(camera.near,camera.far,camera.position.z,t>=96&&t<102?1.82:.91)
  }
}
