import * as T from 'three'

// Pigments are authored in display space. Bring them back to linear before
// sending them through the scene's colour-space conversion.
const vertex = `
varying vec3 vN,vP,vD;
varying vec2 vUv;
uniform float jaw;
void main(){
 vP=position;
 vUv=uv;
 vN=normalize(normalMatrix*normal);
 vec3 p=position;
 #ifdef MUZZLE
  p.y-=jaw*.105*smoothstep(.0,1.,-p.y)*(.5+.5*p.z);
 #endif
 vec4 mv=modelViewMatrix*vec4(p,1.);
 vD=-mv.xyz;
 gl_Position=projectionMatrix*mv;
}`

const common = `
varying vec3 vN,vP,vD;
varying vec2 vUv;
uniform vec3 pigment;
uniform float gloss,weave,kind;
uniform vec4 features;
uniform vec4 lips;
uniform float jaw;
const vec3 ink=vec3(.145,.04,.11);
float aastep(float c,float x){float w=max(.0005,fwidth(x)*.62);return smoothstep(c-w,c+w,x);}
float disc(vec2 d, float r){return 1.-aastep(r,length(d));}
vec3 paint(vec3 base,vec3 N,vec3 V){
 vec3 L=normalize(vec3(-.45,.82,.6));
 float diffuse=dot(N,L);
 float view=max(.0,dot(V,N));
 vec3 shade=base*vec3(.64,.584,.763)+vec3(.073,.028,.106);
 float ratio=smoothstep(-.74,.52,diffuse)*.85+.15*smoothstep(-.03,.1,diffuse);
 vec3 col=mix(shade,base,ratio);
 col+=vec3(.075,.068,.054)*smoothstep(.4,1.,diffuse);
 float sheen=max(.0,dot(N,normalize(V+L)));
 col+=vec3(.9,.76,.62)*gloss*(.16*pow(sheen,8.)+.70*pow(sheen,74.));
 col+=vec3(.055,.05,.125)*max(0.,-N.y)*(1.-view);
 float edge=1.-smoothstep(.215,.462,view);
 float sun=smoothstep(-.55,.24,N.x*.51+N.y*.87);
 col=mix(col,vec3(1.,.711,.37),.54*edge*sun);
 col+=vec3(1.,.81,.47)*sun*(1.-smoothstep(.126,.329,view))*.88;
 return col;
}
vec4 outColor(vec3 c){
 c=clamp(c,0.,1.);
 return vec4(mix(c/12.92,pow((c+.055)/1.055,vec3(2.4)),step(.04045,c)),1.);
}
`
const skin=`
void main(){
 vec3 N=normalize(vN), V=normalize(vD), c=pigment;
 vec2 uv=vUv;
 // Knitted chevrons, seams and layered pigments live on the surface.
 if(kind==1.){
  float h=.572+.068*(4.*abs(fract(uv.x*12.)-.5)-1.);
  c=mix(c,vec3(1.,.805,.15),1.-aastep(.045,abs(uv.y-h)));
  c=mix(c,vec3(.067,.275,.213),1.-aastep(.023,abs(uv.y-.235)));
 }else if(kind==2.){
  float f=fract(uv.y*7.);
  c=mix(c,vec3(.99,.978,1.),1.-aastep(.178,abs(f-.50)));
 }else if(kind==3.){
  float rib=cos(uv.x*6.283185*35.);
  c*=.935+.08*rib*(1.-smoothstep(.001,.012,fwidth(uv.x)));
  c-=vec3(.13)*smoothstep(.68,.98,-rib)*(1.-smoothstep(.001,.009,fwidth(uv.x)));
 }else if(kind==4.){
  float width=.115+.16*smoothstep(-.20,.74,vP.y);
  c=mix(c,vec3(1.,.951,.827),1.-aastep(width,abs(vP.x-.035*vP.y)));
  vec2 blaze=(vP.xy-vec2(-.405,.123))/vec2(.449,.459);
  c=mix(c,vec3(.635,.282,.148),1.-aastep(1.,length(blaze)));
 }else if(kind==5.){
  float f=fract(uv.y*6.);
  c=mix(c,vec3(.997,.989,.998),1.-aastep(.185,abs(f-.5)));
 }else if(kind==6.){
  float f=vP.x-vP.y*.72;
  c=mix(c,vec3(.883,.999,1.),.88*(1.-aastep(.070,abs(f+.26)))+.62*(1.-aastep(.018,abs(f+.046))));
  c+=vec3(.1,.08,.08)*vP.y;
 }else if(kind==7.){
  c=mix(c,vec3(.9,.991,.99),.73*(1.-aastep(.065,abs(vP.x-vP.y*.72+.4))));
 }else if(kind==8.){
  c=mix(c,vec3(1.,.808,.098),1.-aastep(.059,abs(uv.y-.5-.074*(4.*abs(fract(uv.x*6.)-.5)-1.))));
 }
 vec3 col=paint(c,N,V);
 if(weave>.0){
  vec2 stitch=uv*vec2(120.,73.);
  float ribs=sin(stitch.x*6.28318+abs(fract(stitch.y)-.5)*2.5);
  float crossy=cos(stitch.y*6.28318+sin(stitch.x*3.1415));
  float falloff=1.-smoothstep(.15,.62,length(fwidth(stitch)));
  col+=weave*falloff*(.032*ribs+.018*crossy);
 }
 gl_FragColor=outColor(col);
 #include <colorspace_fragment>
}`

const eye=`
void main(){
 vec2 p=vP.xy;
 float x=features.x,y=features.y,blink=features.z,lid=features.w;
 float upper=mix(1.-lid*.68,-.21,blink)-(.46-.51*lid)*p.x*p.x;
 float lower=mix(-1.,-.21,blink)+.37*p.x*p.x;
 float R=length(p);
 if(p.y>upper+.045 || p.y<lower-.03 || vP.z<-.01) discard;
 vec2 m=p-vec2(x,y);
 m.y*=1.045;
 float r=length(m);
 vec3 col=mix(vec3(.995,.981,1.),vec3(.76,.642,.77),smoothstep(.57,1.,R)*.32+.36*smoothstep(upper-.27,upper,p.y));
 vec3 iris=mix(vec3(.128,.038,.079),vec3(1.,.648,.05),smoothstep(-.10,.55,-m.y));
 float radial=atan(m.y,m.x);
 iris+=vec3(.067,.043,.022)*smoothstep(.36,.65,r)*sin(radial*22.);
 col=mix(col,ink,1.-aastep(.656,r));
 col=mix(col,iris,1.-aastep(.599,r));
 col=mix(col,vec3(.087,.021,.043),1.-aastep(.418,length(m-vec2(0.,.034))));
 col=mix(col,vec3(1.),disc(m-vec2(.197,.272),.174));
 vec2 s=abs(m-vec2(-.245,-.342));
 col=mix(col,vec3(1.,.98,.9),1.-aastep(.015,(s.x+.050)*(s.y+.050)));
 float contour=max(aastep(.923,R),max(aastep(upper-.046,p.y),1.-aastep(lower,p.y)));
 col=mix(col,ink,contour);
 gl_FragColor=outColor(col);
 #include <colorspace_fragment>
}`
const muzzle=`
float roundBox(vec2 p,vec2 b,float r){vec2 d=abs(p)-b+r;return length(max(d,0.))+min(max(d.x,d.y),0.)-r;}
void main(){
 vec3 col=paint(pigment,normalize(vN),normalize(vD));
 if(vP.z>.0){
  float joy=lips.x, roundness=lips.y, wide=lips.z, hipi=lips.w;
  float halfW=mix(.404,.181,roundness)*(.75+.23*joy+.17*wide+.121*jaw);
  vec2 p=vP.xy-vec2(0.,.036);
  float nx=p.x/halfW;
  float w=abs(nx);
  float corners=joy*.185*(1.-.79*jaw);
  float top=.208*jaw+corners*nx*nx-.10*jaw*nx*nx;
  float arc=sqrt(max(.0,1.-nx*nx));
  float gap=jaw*.958*mix(arc,1.-nx*nx,.39);
  float high=top+mix(.0,.22*jaw*arc,roundness);
  float low=high-gap;
  float mask=max(w-1.,max(p.y-high,low-p.y));
  float l=max(.022,.03-.009*jaw);
  float edge=min(abs(high-p.y),abs(low-p.y));
  float cornerDist=length(vec2(abs(p.x)-halfW,p.y-(corners+.106*jaw)));
  float stroke=max(1.-aastep(l*.96,edge),1.-aastep(.028,cornerDist));
  vec3 cavity=mix(vec3(.162,.013,.071),vec3(.509,.041,.129),smoothstep(.0,.8,-p.y));
  float tongue=disc((p-vec2(-.09,-.589*jaw-.082))/vec2(.31,.335*jaw+.01),1.);
  cavity=mix(cavity,vec3(.995,.30,.375),tongue);
  float tx=abs(p.x)-min(.176,halfW*.49);
  float tooth=roundBox(vec2(tx,p.y-high+.057),vec2(.064,.098),.048);
  if(hipi>.5 && roundness<.71){
   float show=max(1.-aastep(.0,tooth),0.)*(1.-aastep(.0,p.y-high));
   if(jaw<.145) col=mix(col,vec3(1.,.953,.92),show);
   cavity=mix(cavity,vec3(1.,.976,.926),show);
  }
  col=mix(col,cavity,1.-aastep(.0,mask));
  col=mix(col,ink,max(stroke*(1.-aastep(1.,w)),1.-aastep(.033,cornerDist)));
 }
 gl_FragColor=outColor(col);
 #include <colorspace_fragment>
}`
export function inks(){
 const cache=new Map()
 const lips={value:new T.Vector4(.75,0,0,0)},jaw={value:0}
 const stroke=new T.ShaderMaterial({
  side:T.BackSide,vertexShader:`
  void main(){
   vec4 p=modelViewMatrix*vec4(position,1.);
   vec3 n=normalize(normalMatrix*normal);
   p.xyz+=n*.0115;
   gl_Position=projectionMatrix*p;
  }`,fragmentShader:`
   void main(){
    gl_FragColor=vec4(.033,.0038,.017,1.);
    #include <colorspace_fragment>
   }`
 })
 function mat(c,g=0,w=0,k=0,part='skin'){
  const key=[c,g,w,k,part].join('/')
  if(cache.has(key))return cache.get(key)
  const color=new T.Color(c).convertLinearToSRGB()
  const m=new T.ShaderMaterial({
   defines:part==='muzzle'?{MUZZLE:1}:{},
   uniforms:{lips,jaw,features:{value:new T.Vector4(0,0,0,0)},pigment:{value:new T.Vector3(color.r,color.g,color.b)},gloss:{value:g},weave:{value:w},kind:{value:k}},
   vertexShader:vertex,fragmentShader:common+(part==='muzzle'?muzzle:part.startsWith('eye')?eye:skin)
  })
  cache.set(key,m)
  return m
 }
 return {stroke,mat,lips,jaw}
}
