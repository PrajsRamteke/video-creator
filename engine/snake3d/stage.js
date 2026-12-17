import * as T from 'three'
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js'
import {actor,cast} from './cast.js'
import {home} from './home.js'
import {clamp,ease,mix,V} from './kit.js'
import * as film from './film.js'
const {direct}=film

// Linear HDR pass. Sample the depth buffer for contact shading, defocus and halation.
const composite=`
varying vec2 tex;
uniform sampler2D colorMap, depthMap;
uniform float focus, aperture, exposure, memory, flare, grain;
uniform vec2 px;
float dist(vec2 uv){
 float z=texture2D(depthMap,uv).r;
 return 5./(50.-49.9*z);
}
float coc(float d){return min(17.,abs(1./d-1./focus)*aperture);}
void main(){
 float d=dist(tex), b=coc(d);
 float angle=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.283;
 vec2 dir=vec2(cos(angle),sin(angle));
 mat2 stepR=mat2(-.73737,.67549,-.67549,-.73737);
 vec3 col=texture2D(colorMap,tex).rgb;
 float sum=1.,ao=0.;
 vec3 glow=vec3(0.);
 for(int i=0;i<32;i++){
  dir=stepR*dir;
  float f=(float(i)+.5)/32.;
  vec2 shift=dir*px;
  vec2 uv=tex+shift*b*sqrt(f);
  float sd=dist(uv);
  float w=smoothstep(.0,.9,b)*smoothstep(b*sqrt(f)-1.5,b*sqrt(f)+.25,coc(sd));
  col+=texture2D(colorMap,uv).rgb*w;
  sum+=w;
  float delta=d-dist(tex+shift*(2.+f*f*55.)*6./d);
  ao+=smoothstep(.014,.085,delta)*(1.-smoothstep(.085,.52,delta));
  glow+=max(vec3(0.),texture2D(colorMap,tex+shift*f*f*56.).rgb-1.);
 }
 col/=sum;
 col*=1.-min(.58,ao*.047);
 col+=glow*.004;
 vec2 p=(tex-.5)*vec2(1.,1.15);
 col=pow(col,vec3(1.065));
 col*=exposure*(1.-.69*dot(p,p));
 gl_FragColor=vec4(col,1.);
 gl_FragColor.rgb=mix(col,vec3(dot(col,vec3(.3,.59,.11)))*vec3(1.55,.92,.45),memory)+vec3(1.,.91,.68)*flare;
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 gl_FragColor.rgb+=(angle/6.283-.5)*grain;
}`
export async function stage({width,height,config,speech}){
 const renderer=new T.WebGLRenderer({powerPreference:'high-performance',preserveDrawingBuffer:true})
 renderer.setSize(width,height);document.body.appendChild(renderer.domElement)
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap
 renderer.toneMapping=T.ACESFilmicToneMapping
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(36,width/height,.1,50)
 const pmrem=new T.PMREMGenerator(renderer)
 scene.environment=pmrem.fromScene(new RoomEnvironment(),.03).texture;pmrem.dispose()
 const room=(film.home||home)(scene)
 const actors=Object.entries(film.cast||cast).map(([name,spec])=>[name,actor(scene,spec)])
 const target=new T.WebGLRenderTarget(width,height,{type:T.HalfFloatType,samples:4,depthTexture:new T.DepthTexture(width,height)})
 const post=new T.Scene(),ortho=new T.OrthographicCamera(-1,1,1,-1,0,1)
 const uniforms={memory:{value:0},flare:{value:0},colorMap:{value:target.texture},depthMap:{value:target.depthTexture},focus:{value:6},aperture:{value:120},exposure:{value:1},px:{value:new T.Vector2(1/1080,1/1920)},grain:{value:config.grain??.011}}
 post.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms,
 vertexShader:'varying vec2 tex;void main(){tex=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:composite})))
 function talk(who,t){
  const q=speech.find(s=>s.who===who&&s.a<=t&&t<=s.b)
  if(!q)return 0
  const i=t*config.fps,j=Math.floor(i)
  return mix(q.values[j],q.values[j+1],i-j)*ease(t,q.a,q.a+.045)*ease(t,q.b,q.b-.055)
 }
 // The score follows the retake, while the mouth follows actual waveform time.
 function atTime(t){
  const keys=config.timing
  if(!keys)return direct(t,talk)
  let k=keys.findIndex(pair=>pair[0]>=t)
  if(k<0)k=keys.length-1
  const [a,x]=keys[Math.max(0,k-1)], [b,y]=keys[k]
  return direct(mix(x,y,a===b?0:(t-a)/(b-a)),who=>talk(who,t))
 }
 const draw=(t,custom,encode=true)=>{
  const shot=atTime(t), {day,props}=shot,cam=custom||shot.cam
  room(day,t,props)
  for(const [name,pose] of actors)pose(shot[name])
  camera.position.set(...cam.eye);camera.lookAt(...cam.at);camera.rotateZ(cam.roll||0)
  uniforms.memory.value=props?.memory||0;uniforms.flare.value=props?.flare||0
  camera.fov=cam.fov||36;camera.updateProjectionMatrix()
  const forward=camera.getWorldDirection(V())
  uniforms.focus.value=V(...(cam.focus||cam.at)).sub(camera.position).dot(forward)
  uniforms.aperture.value=cam.aperture??178;uniforms.exposure.value=cam.exposure??1
  renderer.setRenderTarget(target);renderer.render(scene,camera)
  renderer.setRenderTarget(null);renderer.render(post,ortho)
  if(!encode)return cam
  return renderer.domElement.toDataURL('image/jpeg',.985).split(',')[1]
 }
 draw.shot=atTime
 draw.camera=camera
 draw.canvas=renderer.domElement
 return draw
}
