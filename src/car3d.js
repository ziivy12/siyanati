// المشهد الثلاثي الأبعاد: القطع على الشاصي قابلة للضغط، وفوقها هيكل السيارة الحقيقي إن وُجد مجسّمه في models/.
// السيارة التي لا يوجد لها مجسّم أصلي تُعرض بلا هيكل، ولا يوضع لها هيكل مشابه.
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/examples/jsm/libs/meshopt_decoder.module.js';

const V=(x,y,z)=>new T.Vector3(x,y,z),lerp=T.MathUtils.lerp,clamp=T.MathUtils.clamp;
// أبعاد كل فئة لتوزيع القطع: المقدمة عند x السالب، الوحدة متر
const B={
 altima:{wf:-1.435,wr:1.235,r:.355,W:.915,wb:.78,wt:.55,
  top:[[-2.43,.55],[-2.36,.66],[-2.22,.74],[-1.6,.88],[-1.05,.96],[0,.97],[1.2,1.02],[1.7,1.06],[2.25,1.06],[2.38,.98],[2.43,.85]],
  bot:[[-2.43,.40],[-2.34,.24],[-2.1,.19],[2.1,.22],[2.34,.32],[2.43,.46]],
  roof:[[-1.08,.96],[-.30,1.33],[.12,1.42],[.7,1.40],[1.2,1.26],[1.72,1.06]],doors:[-.92,.13,1.05],bp:.13},
 sedan:{wf:-1.47,wr:1.355,r:.335,W:.925,wb:.80,wt:.56,
  top:[[-2.43,.60],[-2.37,.71],[-2.26,.77],[-1.6,.895],[-1.1,.985],[0,1.02],[1.2,1.06],[1.6,1.085],[2.28,1.09],[2.38,1.03],[2.43,.9]],
  bot:[[-2.43,.44],[-2.36,.27],[-2.1,.2],[2.1,.22],[2.34,.3],[2.43,.46]],
  roof:[[-1.12,.98],[-.34,1.35],[.1,1.44],[.7,1.43],[1.2,1.27],[1.68,1.08]],doors:[-.92,.13,1.05],bp:.13},
 suv:{wf:-1.45,wr:1.38,r:.385,W:.96,wb:.86,wt:.68,
  top:[[-2.36,.76],[-2.30,.94],[-2.16,1.02],[-1.6,1.09],[-1.08,1.14],[0,1.18],[1.6,1.22],[2.2,1.22],[2.33,1.1],[2.38,.95]],
  bot:[[-2.36,.5],[-2.28,.33],[-2.0,.27],[2.0,.29],[2.28,.36],[2.38,.52]],
  roof:[[-1.12,1.14],[-.42,1.62],[0,1.74],[1,1.76],[1.75,1.70],[2.08,1.50],[2.30,1.18]],doors:[-.88,.16,1.10],bp:.16},
 pickup:{wf:-1.72,wr:1.5,r:.40,W:.95,wb:.83,wt:.66,
  top:[[-2.68,.8],[-2.62,1.0],[-2.45,1.08],[-1.8,1.14],[-1.28,1.17],[0,1.19],[.88,1.2],[1.0,1.24],[2.5,1.25],[2.62,1.2],[2.66,1.0]],
  bot:[[-2.68,.55],[-2.58,.38],[-2.3,.32],[2.3,.42],[2.6,.5],[2.66,.6]],
  roof:[[-1.3,1.17],[-.7,1.62],[-.35,1.76],[.45,1.77],[.76,1.66],[.94,1.2]],doors:[-1.06,-.1,.82],bp:-.1,bed:[1.02,2.56]},
 hatch:{wf:-1.28,wr:1.27,r:.32,W:.875,wb:.77,wt:.57,
  top:[[-2.04,.64],[-1.98,.79],[-1.86,.86],[-1.4,.95],[-1.0,1.01],[0,1.05],[1.4,1.1],[1.86,1.1],[1.98,1.0],[2.03,.85]],
  bot:[[-2.04,.45],[-1.97,.27],[-1.75,.2],[1.75,.22],[1.96,.3],[2.03,.46]],
  roof:[[-1.04,1.0],[-.38,1.40],[.05,1.50],[.8,1.49],[1.35,1.40],[1.68,1.26],[1.88,1.08]],doors:[-.8,.18,1.0],bp:.18},
 coupe:{wf:-1.43,wr:1.33,r:.345,W:.94,wb:.79,wt:.52,
  top:[[-2.35,.56],[-2.29,.67],[-2.15,.73],[-1.5,.86],[-.92,.94],[0,.97],[1.2,1.0],[1.7,1.02],[2.18,1.03],[2.29,.97],[2.35,.84]],
  bot:[[-2.35,.42],[-2.28,.24],[-2.0,.17],[2.0,.19],[2.26,.27],[2.35,.42]],
  roof:[[-.96,.94],[-.2,1.26],[.18,1.335],[.6,1.31],[1.2,1.15],[1.82,1.02]],doors:[-.72,.62],bp:.62},
 van:{wf:-1.6,wr:1.5,r:.35,W:.985,wb:.90,wt:.72,
  top:[[-2.55,.72],[-2.48,.9],[-2.35,.98],[-1.95,1.05],[-1.55,1.1],[0,1.14],[1.8,1.18],[2.4,1.18],[2.53,1.05],[2.58,.9]],
  bot:[[-2.55,.45],[-2.46,.28],[-2.2,.2],[2.2,.22],[2.5,.3],[2.58,.48]],
  roof:[[-1.6,1.1],[-.75,1.6],[-.25,1.75],[1.4,1.78],[2.1,1.72],[2.36,1.5],[2.5,1.16]],doors:[-1.05,.02,1.2],bp:.02}
};
// استيفاء رتيب ناعم بين النقاط
function curve(p){const n=p.length,d=[],m=[];for(let i=0;i<n-1;i++)d[i]=(p[i+1][1]-p[i][1])/(p[i+1][0]-p[i][0]);
  m[0]=d[0];m[n-1]=d[n-2];for(let i=1;i<n-1;i++)m[i]=d[i-1]*d[i]<=0?0:2*d[i-1]*d[i]/(d[i-1]+d[i]);
  return x=>{if(x<=p[0][0])return p[0][1];if(x>=p[n-1][0])return p[n-1][1];let i=0;while(x>p[i+1][0])i++;const h=p[i+1][0]-p[i][0],t=(x-p[i][0])/h,a=t*t,b=a*t;
    return(2*b-3*a+1)*p[i][1]+(b-2*a+t)*h*m[i]+(3*a-2*b)*p[i+1][1]+(b-a)*h*m[i+1]}}
function shape(k){const s=B[k],x0=s.top[0][0],x1=s.top.at(-1)[0],top=curve(s.top),bot=curve(s.bot),roof=curve(s.roof),e=4.8,g=3.6;
  const w=curve([[x0,s.W*.56],[x0+.07,s.W*.75],[x0+.25,s.W*.885],[x0+.65,s.W*.975],[x0+1.2,s.W],[x1-1.0,s.W],[x1-.45,s.W*.965],[x1-.14,s.W*.87],[x1-.04,s.W*.74],[x1,s.W*.58]]);
  const r0=s.roof[0][0],r1=s.roof.at(-1)[0];
  const side=(x,y)=>{const yc=(top(x)+bot(x))/2,h=(top(x)-bot(x))/2,q=clamp(Math.abs((y-yc)/h),0,1);return w(x)*(1-.045*Math.max(0,(y-yc)/h))*Math.pow(1-Math.pow(q,e),1/e)};
  const topY=(x,z)=>{const yc=(top(x)+bot(x))/2,h=(top(x)-bot(x))/2;return yc+h*Math.pow(1-Math.pow(clamp(Math.abs(z)/w(x),0,1),e),1/e)};
  const gw=(x,t)=>lerp(s.wb,s.wt,t),gb=x=>top(x)-.015,gh=x=>Math.max(roof(x)-gb(x),.001);
  const glass=(x,t)=>gw(x,t)*Math.pow(1-Math.pow(clamp(t,0,1),g),1/g);
  return{...s,k,x0,x1,top,bot,roof,w,r0,r1,side,topY,glass,gb,gh,gw,e,g}}
const PANO={night:{amb:.75,sun:[.55,.7,1],i:1.2,rim:[.72,.86,1],gr:[.085,.105,.145],fade:[.17,.21,.28]},dusk:{amb:1,sun:[1,.72,.45],i:2.2,rim:[1,.93,.86],gr:[.13,.11,.12],fade:[.76,.50,.33]},
 dawn:{amb:.95,sun:[1,.78,.85],i:1.7,rim:[.95,.93,1],gr:[.12,.115,.15],fade:[.52,.38,.42]},day:{amb:1.1,sun:[1,.95,.85],i:2.4,rim:[1,1,1],gr:[.17,.17,.18],fade:[.73,.62,.47]}};

export function createScene(canvas,opt={}){
  const small=opt.small??Math.min(innerWidth,innerHeight)<700,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const R=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'});R.localClippingEnabled=true;
  R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.05;R.setPixelRatio(Math.min(devicePixelRatio,small?1.75:2));
  const S=new T.Scene(),C=new T.PerspectiveCamera(32,1,.05,400);
  const U={rim:{value:new T.Color(1,1,1)},cut:{value:9},fade:{value:1}};
  const clip=new T.Plane(V(-1,0,0),9);
  // ---- المواد
  const std=(c,m,r,x={})=>new T.MeshStandardMaterial({color:c,metalness:m,roughness:r,clippingPlanes:[clip],...x});
  const M={steel:std(0xaab4c0,.95,.3),alu:std(0xd5dbe2,.85,.38),dark:std(0x2a3038,.6,.5),rub:std(0x14171b,.05,.85),plas:std(0x3a424d,.2,.6),seat:std(0x39424e,.1,.8,{transparent:true,opacity:.5,depthWrite:false})};
  const SM={ok:std(0x9db4cc,.75,.32,{emissive:0x16324d,emissiveIntensity:.5}),soon:std(0xffdf9c,.55,.35,{emissive:0xffb84d,emissiveIntensity:.32}),late:std(0xff8a70,.5,.36,{emissive:0xff2f12,emissiveIntensity:.42}),on:std(0xff5a38,.3,.32,{emissive:0xff2a0e,emissiveIntensity:1}),dim:std(0x7f8fa1,.6,.45,{transparent:true,opacity:.32,depthWrite:false})};
  const vs=`varying vec3 n,v,p;void main(){vec4 m=modelMatrix*vec4(position,1.);p=m.xyz;n=normalize(mat3(modelMatrix)*normal);v=normalize(cameraPosition-m.xyz);gl_Position=projectionMatrix*viewMatrix*m;}`;
  const body=(tint,lo,hi,pw)=>new T.ShaderMaterial({uniforms:{...U,tint:{value:new T.Color(tint)},k:{value:V(lo,hi,pw)}},vertexShader:vs,transparent:true,depthWrite:false,side:T.DoubleSide,
    fragmentShader:`varying vec3 n,v,p;uniform vec3 rim,tint,k;uniform float cut,fade;void main(){if(p.x>cut)discard;
     vec3 N=normalize(n);float d=abs(dot(N,normalize(v))),f=pow(1.-d,k.z);float sky=smoothstep(-.1,1.,N.y)*.16;
     vec3 c=mix(tint,rim,clamp(f+sky,0.,1.));float a=mix(k.x,k.y,clamp(f+sky*.8,0.,1.));float e=smoothstep(.10,.0,cut-p.x)*step(cut,8.);
     c=mix(c,vec3(1.,.35,.2),e);a=max(a*(gl_FrontFacing?1.:.45),e*.9);gl_FragColor=vec4(c,a*fade);
     #include <colorspace_fragment>
     }`});
  const mb=body(0x0c1624,.10,.95,1.9),mg=body(0x1c3a5c,.05,.6,2.2);
  const real=new T.MeshPhysicalMaterial({color:0xffffff,clearcoat:.55,clearcoatRoughness:.16,envMapIntensity:1.05,clippingPlanes:[clip]}),rimM=new T.MeshStandardMaterial({color:0xffffff,envMapIntensity:1.1,clippingPlanes:[clip]}),pane=new T.MeshPhysicalMaterial({color:0x0b0f14,metalness:.1,roughness:.04,envMapIntensity:1.6,transparent:true,opacity:.86,clippingPlanes:[clip]});
  // ---- الخلفية والأرض
  const cyl=new T.Mesh(new T.CylinderGeometry(150,150,52,96,1,true),new T.MeshBasicMaterial({side:T.BackSide,toneMapped:false,fog:false}));cyl.position.y=26-52*.10/.72+.6;S.add(cyl);
  const dome=new T.Mesh(new T.SphereGeometry(260,24,12),new T.MeshBasicMaterial({side:T.BackSide,toneMapped:false}));S.add(dome);
  const gu={gr:{value:new T.Color()},fd:{value:new T.Color()},off:{value:0},hot:{value:0}};
  const ground=new T.Mesh(new T.CircleGeometry(150,96),new T.ShaderMaterial({uniforms:gu,transparent:true,vertexShader:'varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec2 p;uniform vec3 gr,fd;uniform float off;float h(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);}float ns(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
    void main(){float x=p.x+off,z=p.y,w=fwidth(z);float n=ns(vec2(x,z)*38.)*.5*smoothstep(.06,.0,w)+.25*smoothstep(.0,.06,w)+ns(vec2(x,z)*9.)*.3+ns(vec2(x,z)*1.3)*.4;vec3 road=gr*(.72+.5*n);
     float ln=smoothstep(.07+w,.07,abs(abs(z)-3.55));float ds=smoothstep(.06+w,.06,abs(z-1.95))*smoothstep(.0,.04,fract(x*.16)-.55)+smoothstep(.06+w,.06,abs(z+1.95))*smoothstep(.0,.04,fract(x*.16)-.55);
     road=mix(road,vec3(.75),(ln*.75+ds*.6)*(.7+.3*n));float e=smoothstep(3.9,4.6,abs(z)+ns(vec2(x,z)*2.)*.5);vec3 sand=fd*(.62+.5*n);vec3 c=mix(road,sand,e);
     float r=length(p);c=mix(c,fd,smoothstep(10.,75.,r)*.9);gl_FragColor=vec4(c,1.-smoothstep(60.,130.,r));}`}));
  ground.rotation.x=-Math.PI/2;ground.renderOrder=-2;S.add(ground);
  const sc=document.createElement('canvas');sc.width=256;sc.height=128;{const x=sc.getContext('2d'),q=x.createRadialGradient(128,64,8,128,64,64);q.addColorStop(0,'rgba(0,0,0,.85)');q.addColorStop(.55,'rgba(0,0,0,.55)');q.addColorStop(1,'rgba(0,0,0,0)');x.setTransform(2,0,0,1,-128,0);x.fillStyle=q;x.fillRect(0,0,256,128)}
  const shadow=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:new T.CanvasTexture(sc),transparent:true,depthWrite:false}));shadow.rotation.x=-Math.PI/2;shadow.position.y=.006;shadow.renderOrder=-1;S.add(shadow);
  const sun=new T.DirectionalLight(0xffffff,2);sun.position.set(4,6,5);const hemi=new T.HemisphereLight(0xcfe0ff,0x40362e,1);S.add(sun,hemi);
  const pm=new T.PMREMGenerator(R),tl=new T.TextureLoader();let env=null,zen;
  // ---- بناء السيارة
  const car=new T.Group();S.add(car);let shell=new T.Group(),inner=new T.Group(),P={},sh=shape('sedan'),wheels=[],real3=null;
  const tube=(pts,r,m,close=false,seg)=>new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts,close,'catmullrom',.1),seg||Math.max(24,pts.length*4),r,6,close),m);
  const box=(w,h,d,m,x=0,y=0,z=0,r=.015)=>{const o=new T.Mesh(new RoundedBoxGeometry(w,h,d,2,Math.min(r,w/2.1,h/2.1,d/2.1)),m);o.position.set(x,y,z);return o};
  const cy=(r1,r2,h,m,x=0,y=0,z=0,ax='y',n=28)=>{const o=new T.Mesh(new T.CylinderGeometry(r1,r2,h,n),m);if(ax==='x')o.rotation.z=Math.PI/2;if(ax==='z')o.rotation.x=Math.PI/2;o.position.set(x,y,z);return o};
  const tor=(r,t,m,x,y,z,ax='z',arc=Math.PI*2)=>{const o=new T.Mesh(new T.TorusGeometry(r,t,10,40,arc),m);if(ax==='x')o.rotation.y=Math.PI/2;if(ax==='y')o.rotation.x=Math.PI/2;o.position.set(x,y,z);return o};
  const pipe=(pts,r,m)=>tube(pts.map(p=>V(...p)),r,m,false,pts.length*10);
  function part(k,at,ex,objs,view){const g=new T.Group();g.position.set(...at);objs.flat(9).forEach(o=>g.add(o));g.traverse(o=>{if(o.isMesh){o.userData.base=o.material}});
    const q=P[k];if(q){q.nodes.push({g,at:V(...at),ex:V(...ex)});}else P[k]={k,nodes:[{g,at:V(...at),ex:V(...ex)}],view:view||{d:2.6}};inner.add(g);return g}
  const gl=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder),cache={};let skin=null,ghost=null;
  const load=n=>cache[n]??=gl.loadAsync(`${opt.base||''}models/${n}.glb`).then(g=>{const o={wheels:{},body:[]};g.scene.updateMatrixWorld(true);g.scene.traverse(m=>{if(!m.isMesh)return;const a=m.material;if(a.map&&!real.map){Object.assign(real,{map:a.map,metalnessMap:a.metalnessMap,roughnessMap:a.roughnessMap,metalness:a.metalness,roughness:a.roughness});a.map.anisotropy=8;real.needsUpdate=true;Object.assign(rimM,{map:a.map,metalnessMap:a.metalnessMap,roughnessMap:a.roughnessMap,metalness:a.metalness,roughness:a.roughness});rimM.needsUpdate=true}
    const w=/^wheel_(\w\w)/.exec(m.name);if(w)o.wheels[w[1]]=m;else o.body.push(m)});return o});
  function dress(o){shell.clear();skin=new T.Group();ghost=new T.Group();for(const m of o.body){const gls=!m.material.map&&/glass|window/i.test(m.name+m.material.name),a=new T.Mesh(m.geometry,gls?pane:real),b=new T.Mesh(m.geometry,gls?mg:mb);for(const q of[a,b]){m.matrixWorld.decompose(q.position,q.quaternion,q.scale)}a.renderOrder=gls?4:2;b.renderOrder=gls?7:6;skin.add(a);ghost.add(b)}shell.add(skin,ghost);
    // لوحة خلفية باسم الموقع، تُثبَّت على سطح الصندوق
    const rc=new T.Raycaster();skin.updateMatrixWorld(true);const hit=y=>{rc.set(V(4,y,0),V(-1,0,0));return rc.intersectObjects(skin.children,true)[0]?.point},a=hit(.84),b=hit(.72);if(a&&b){const c=document.createElement('canvas');c.width=512;c.height=172;const x=c.getContext('2d');x.fillStyle='#f3c613';x.fillRect(0,0,512,172);x.strokeStyle='#111';x.lineWidth=10;x.strokeRect(9,9,494,154);x.fillStyle='#111';x.font='700 104px Alexandria,Tahoma,sans-serif';x.textAlign='center';x.textBaseline='middle';x.direction='rtl';x.fillText('صيانتي',256,84);
      const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const m=new T.Mesh(new T.PlaneGeometry(.46,.155),new T.MeshStandardMaterial({map:t,roughness:.5,metalness:.1,clippingPlanes:[clip]}));m.position.set(Math.max(a.x,b.x)+.012,.782,0);m.rotation.set(0,Math.PI/2,0);m.rotateX(-Math.atan2(b.x-a.x,.12));skin.add(m)}}
  function wheel(s,x,q){const g=new T.Group(),r=s.r,rr=r*.735,tw=.115,m=M.steel;
    if(real3){const m=real3.wheels[(x<0?'f':'r')+(q>0?'l':'r')];if(m){const w=new T.Mesh(m.geometry,rimM);w.scale.copy(m.getWorldScale(new T.Vector3()));w.userData.keep=1;const tr=new T.Group();tr.add(w);return{tr,g,at:m.getWorldPosition(new T.Vector3())}}}
    const pr=[[rr,-tw],[r*.90,-tw],[r*.975,-tw*.72],[r,-tw*.3],[r,tw*.3],[r*.975,tw*.72],[r*.90,tw],[rr,tw],[rr,-tw]].map(a=>new T.Vector2(...a));
    const ty=new T.Mesh(new T.LatheGeometry(pr,64),M.rub);ty.rotation.x=Math.PI/2;const tr=new T.Group();tr.add(ty);for(const o of[-.35,0,.35])tr.add(tor(r+.001,.004,M.dark,0,0,o*tw*1.2));
    const rim=new T.Group();rim.add(tor(rr*.97,.014,M.alu,0,0,tw*.9),tor(rr*.97,.012,M.alu,0,0,-tw*.9));for(let i=0;i<5;i++)for(const d of[-.13,.13]){const b=box(rr*.93,.026,.03,M.alu,rr*.49,0,0,.008),h=new T.Group();b.rotation.z=-d*.35;h.add(b);h.rotation.z=i*Math.PI*.4+d;h.position.z=tw*.62;rim.add(h)}rim.add(cy(.045,.045,.05,M.alu,0,0,tw*.62,'z'));
    if(q<0){rim.rotation.y=Math.PI}g.add(rim);return{tr,g}}
  const spring=(h,r,n)=>{const p=[];for(let i=0;i<=n*14;i++){const a=i/14*Math.PI*2;p.push(V(Math.cos(a)*r,h*i/(n*14)-h/2,Math.sin(a)*r))}return tube(p,.0085,M.steel,false,n*22)};
  function build(o){const s=sh,ev=o.fuel==='ev',lon=o.layout==='long',top=s.top(s.wf),ey=Math.min(top-.47,.66),ex=lon?s.wf+.02:s.wf-.10,L=[];
    // إطارات وفرامل ومساعدات
    wheels=[];for(const x of[s.wf,s.wr])for(const q of[1,-1]){const z=q*(s.W-.135),w=wheel(s,x,q),fr=x<0?-1:1,wp=w.at||{x,y:s.r,z};
      const g=part('tire',[wp.x,wp.y,wp.z],[fr*.25,0,q*.85],[w.tr,w.g],{d:2.6,pick:0});wheels.push(g);w.g.traverse(m=>m.userData.keep=1);
      part('brake',[x,s.r,z-q*.055],[fr*.25,0,q*.42],[cy(s.r*.50,s.r*.50,.022,M.steel,0,0,0,'z',48),cy(.075,.075,.07,M.dark,0,0,0,'z'),box(.10,.17,.075,M.alu,s.r*.40*(x<0?1:-1),.05,0,.02)],{d:1.9});
      const th=(x<0?s.top(x):s.top(x))-s.r-.12;part('shock',[x+(x<0?.04:-.02),s.r+.06+th/2,q*(s.W-.36)],[fr*.1,.55,q*.25],[cy(.028,.028,th*.9,M.dark),cy(.013,.013,th*1.05,M.steel,0,.06),spring(th*.62,.062,6),cy(.075,.075,.02,M.steel,0,th*.36),cy(.072,.06,.02,M.steel,0,-th*.33)],{d:2.1})}
    // عمود التوجيه والمقود
    part('align',[s.wf+.24,s.r+.02,0],[0,.10,0],[cy(.026,.026,1.0,M.alu,0,0,0,'z'),pipe([[0,0,.5],[-.12,0,.66]],.013,M.steel),pipe([[0,0,-.5],[-.12,0,-.66]],.013,M.steel),pipe([[.02,.02,.30],[.42,.30,.36],[.78,s.gb(s.wf+1)-.30,.37]],.014,M.steel),(()=>{const g=new T.Group();g.add(tor(.18,.016,M.dark,0,0,0,'x'),box(.03,.05,.32,M.dark),box(.03,.17,.05,M.dark,0,-.08));g.position.set(.84,s.gb(s.wf+1)-.26,.37);g.rotation.z=.38;return g})()],{d:2.8});
    // هيكل داخلي محايد: مقاعد وعادم
    const seat=(x,z)=>{const g=new T.Group(),b=box(.13,.56,.46,M.seat,.24,.33,0,.05);b.rotation.z=-.24;g.add(box(.48,.13,.48,M.seat,0,.02,0,.05),b,box(.09,.15,.24,M.seat,.335,.66,0,.04));g.position.set(x,s.bot(0)+.30+(['sedan','coupe','altima'].includes(s.k)?0:.12),z);return g};
    const c0=lerp(s.r0,s.r1,.40);for(const z of[.38,-.38])L.push(seat(c0,z));if(s.k!=='coupe')for(const z of[.40,-.40])L.push(seat(c0+.86,z));if(s.k==='van')for(const z of[.40,-.40])L.push(seat(c0+1.72,z));
    L.push(box(.30,.24,1.36,M.seat,s.r0+.50,s.gb(s.r0+.5)-.15,0,.08));
    part('obd',[s.r0+.62,s.gb(s.r0+.6)-.36,.42],[.1,-.05,.5],[box(.035,.05,.095,M.plas,0,0,0,.008),...[-1,0,1].map(i=>box(.006,.008,.012,M.steel,-.02,.008,i*.024,.001)),...[-1,0,1].map(i=>box(.006,.008,.012,M.steel,-.02,-.012,i*.024,.001))],{d:1.3});
    part('cabin',[s.r0+.40,s.gb(s.r0+.4)-.20,-.36],[.1,.55,-.35],[box(.05,.20,.26,M.plas,0,0,0,.01),...Array.from({length:9},(_,i)=>box(.056,.18,.008,M.alu,0,0,-.112+i*.028,.002))],{d:1.6});
    part('bfluid',[s.r0-.10,top-.10,.44],[.1,.55,.2],[box(.11,.075,.08,M.plas,0,.02,0,.015),cy(.026,.026,.03,M.dark,0,.07),cy(.022,.022,.17,M.alu,.02,-.045,0,'x'),cy(.115,.115,.08,M.dark,.15,-.04,0,'x')],{d:1.5});
    part('batt',[s.wf+(lon?-.34:.30),top-.23,.55],[0,.62,.30],[box(.17,.19,.25,M.plas,0,0,0,.012),box(.175,.03,.255,M.dark,0,.09,0,.01),cy(.012,.012,.03,M.steel,.045,.115,.08),cy(.012,.012,.03,M.steel,.045,.115,-.08)],{d:1.6});
    part('cool',[s.x0+.27,lerp(s.bot(s.x0+.3),s.top(s.x0+.3),.50),0],[-.62,.05,0],[box(.045,s.top(s.x0+.3)-s.bot(s.x0+.3)-.16,1.06,M.alu,0,0,0,.01),...Array.from({length:12},(_,i)=>box(.052,.008,1.0,M.dark,0,-.19+i*.034,0,.002)),cy(.032,.032,.045,M.dark,.0,(s.top(s.x0+.3)-s.bot(s.x0+.3)-.16)/2+.015,.34),pipe([[.03,.10,.36],[.18,.16,.34],[.34,.12,.22]],.02,M.rub),pipe([[.03,-.14,-.36],[.18,-.16,-.34],[.32,-.10,-.24]],.02,M.rub)],{d:2.2});
    const mz=ev?.0:-.14;
    if(ev){part('motor',[s.wf,s.r+.10,0],[-.1,.60,0],[cy(.17,.17,.44,M.alu,0,0,0,'z',40),...[-.14,-.05,.05,.14].map(z=>tor(.172,.007,M.steel,0,0,z)),box(.34,.13,.42,M.plas,.02,.22,0,.03)],{d:2.2});
      part('gear',[s.wf+.02,s.r+.05,.34],[0,.25,.45],[cy(.15,.15,.16,M.alu,0,0,0,'z',40),cy(.10,.10,.20,M.steel,.14,-.02,0,'z',36)],{d:1.8});
      part('hv',[(s.wf+s.wr)/2,s.bot(0)+.09,0],[0,-.0,1.15],[box(s.wr-s.wf-.86,.11,1.36,M.dark,0,0,0,.03),...Array.from({length:12},(_,i)=>box((s.wr-s.wf-1.0)/6-.03,.03,.60,M.alu,-(s.wr-s.wf-1.0)/2+(i%6+.5)*(s.wr-s.wf-1.0)/6,.06,i<6?.33:-.33,.01))],{d:4.2})}
    else{const E=new T.Group(),w=lon?.62:.36,d=lon?.36:.58;const blk=[box(w,.24,d,M.alu,0,0,0,.03),box(w*.92,.15,d*.95,M.steel,0,.185,0,.025),box(w*.80,.07,d*.90,M.dark,0,.285,0,.02)];for(let i=0;i<5;i++)blk.push(lon?box(.012,.20,d+.02,M.steel,-w/2+.07+i*w/4.6,0,0,.004):box(w+.02,.20,.012,M.steel,0,0,-d/2+.06+i*d/4.7,.004));
      const pos=[ex,ey,lon?0:mz];blk.forEach(b=>E.add(b));E.position.set(...pos);E.userData.ex=V(-.1,.30,0);E.userData.at=E.position.clone();inner.add(E);inner.userData.engine=E;
      const along=i=>lon?[-w*.33+i*w*.22,0]:[0,-d*.33+i*d*.22];
      part('oil',[pos[0],pos[1]-.19,pos[2]],[-.1,-.02,.0],[box(w*.90,.12,d*.86,M.dark,0,0,0,.03),box(w*.60,.05,d*.6,M.dark,0,-.075,0,.02),cy(.012,.012,.02,M.steel,.05,-.105),cy(.042,.042,.10,M.alu,-w/2-.04,.06,d*.18,'x'),pipe([[w*.36,.08,-d*.30],[w*.42,.30,-d*.32],[w*.38,.52,-d*.32]],.007,M.steel),tor(.022,.006,M.steel,w*.38,.55,-d*.32,'z')],{d:1.9});
      if(o.fuel==='diesel'){part('plug',[pos[0],pos[1]+.34,pos[2]],[0,.62,0],[0,1,2,3].map(i=>{const[x,z]=along(i);return[cy(.010,.010,.16,M.steel,x,0,z),cy(.018,.018,.05,M.alu,x,.07,z)]}),{d:1.5});
        part('ffilt',[pos[0]+.26,top-.18,-.44],[.1,.6,-.25],[cy(.05,.05,.17,M.alu),cy(.055,.055,.025,M.dark,0,.095),pipe([[0,.10,0],[-.06,.16,.05],[-.16,.12,.12]],.009,M.rub)],{d:1.5})}
      else part('plug',[pos[0],pos[1]+.35,pos[2]],[0,.62,0],[0,1,2,3].map(i=>{const[x,z]=along(i);return[box(lon?.05:.09,.05,lon?.09:.05,M.dark,x,.045,z,.012),cy(.014,.014,.09,M.alu,x,-.02,z),cy(.020,.020,.022,M.steel,x,-.035,z,'y',6),cy(.009,.009,.05,M.steel,x,-.085,z)]}),{d:1.5});
      part('pcv',[pos[0]+(lon?.12:.10),pos[1]+.345,pos[2]+(lon?.13:.24)],[.18,.45,.16],[cy(.019,.019,.055,M.plas,0,0,0,'x'),pipe([[.02,0,0],[.08,.035,0],[.15,-.03,-.03]],.010,M.rub)],{d:1.2});
      const bz=lon?0:-d/2-.05,bx=lon?-w/2-.05:0,A=lon?'x':'z',pl=(r,a,b)=>lon?cy(r,r,.035,M.steel,0,b,a,'x'):cy(r,r,.035,M.steel,a,b,0,'z');
      const bp=[[0,-.10,.085],[.13,.0,.05],[.12,.17,.042],[-.10,.18,.055],[-.15,.02,.045]];const hull=bp.map(([a,b,r])=>{const l=Math.hypot(a,b-.05)||1,ux=a/l,uy=(b-.05)/l;return lon?V(0,b+uy*r,a+ux*r):V(a+ux*r,b+uy*r,0)});
      part('belt',[pos[0]+bx,pos[1],pos[2]+bz],lon?[-.42,.1,0]:[-.05,.1,-.55],[...bp.map(([a,b,r])=>pl(r,a,b)),tube(hull,.011,M.rub,true,80)],{d:1.5});
      part('mount',[pos[0],pos[1]-.10,pos[2]],[0,-.02,-.02],[[-1,1].map(q=>[box(.10,.05,.09,M.rub,lon?.05:0,.02,q*(d/2+.10),.012),box(.13,.018,.12,M.steel,lon?.05:0,-.015,q*(d/2+.10),.004)]),box(.10,.05,.09,M.rub,w/2+.08,-.02,0,.012)],{d:2});
      part('afilt',[lon?ex-.05:ex-.05,top-.16,-.50],[0,.62,-.30],[box(.26,.10,.21,M.plas,0,-.02,0,.02),box(.25,.035,.20,M.alu,0,.045,0,.008),...Array.from({length:9},(_,i)=>box(.006,.045,.18,M.dark,-.10+i*.025,.048,0,.001)),pipe([[.10,.0,.10],[.16,.04,.20],[.14,.03,.32]],.035,M.rub)],{d:1.6});
      const cvt=o.trans==='cvt';if(lon){part('gear',[ex+.68,ey-.10,0],[.15,-.02,.85],[cy(.19,.14,.24,M.alu,-.20,0,0,'x',36),cy(.13,.10,.52,M.alu,.16,-.01,0,'x',32),...[0,1,2,3].map(i=>tor(.135-.006*i,.007,M.steel,.0+i*.11,-.01,0,'x')),box(.30,.05,.24,M.dark,.10,-.14,0,.015)],{d:2.4});
        const rd=s.wr;part('diff',[rd,s.r+.02,0],[.35,.05,0],[cy(.12,.12,.15,M.alu,0,0,0,'z',32),cy(.07,.05,.16,M.alu,-.14,0,0,'x'),cy(.026,.026,s.W*2-.5,M.steel,0,0,0,'z')],{d:2.4});inner.add(cy(.03,.03,rd-ex-1.2,M.steel,(ex+1.05+rd-.15)/2,s.r+.05,0,'x'));
        if(o.drive==='4x4')part('transfer',[ex+1.12,ey-.13,-.10],[.05,-.02,-.75],[box(.22,.22,.24,M.alu,0,0,0,.04),cy(.05,.05,.12,M.steel,-.14,-.02,-.05,'x')],{d:2.2})}
      else{part('gear',[ex+.04,ey-.07,mz+d/2+.17],[.05,.05,.72],cvt?[box(.40,.30,.20,M.alu,0,0,0,.06),cy(.115,.06,.05,M.steel,-.09,.03,.11,'z',36),cy(.09,.05,.05,M.steel,.11,-.03,.11,'z',36),tube([V(-.09,.145,.125),V(.11,.055,.125),V(.195,-.03,.125),V(.11,-.115,.125),V(-.09,-.085,.125),V(-.205,.03,.125)],.012,M.dark,true,70)]:[box(.36,.28,.20,M.alu,0,0,0,.07),cy(.15,.11,.10,M.alu,0,0,.12,'z',36),...[0,1,2].map(i=>tor(.125-.012*i,.006,M.steel,0,0,.10+i*.03)),box(.24,.04,.18,M.dark,0,-.15,0,.012)],{d:2});
        inner.add(cy(.022,.022,s.W*2-.44,M.steel,s.wf,s.r,0,'z'));
        if(o.drive==='awd'){part('diff',[s.wr,s.r+.02,0],[.35,.05,0],[cy(.10,.10,.14,M.alu,0,0,0,'z',32),cy(.06,.045,.14,M.alu,-.12,0,0,'x'),cy(.022,.022,s.W*2-.5,M.steel,0,0,0,'z')],{d:2.4});inner.add(cy(.024,.024,s.wr-s.wf-.3,M.steel,(s.wf+s.wr)/2,s.r+.02,0,'x'))}}
      inner.add(pipe([[pos[0]+.18,pos[1]-.12,-.06],[s.wf+.55,s.bot(0)+.06,-.10],[.3,s.bot(0)+.05,-.16],[s.wr-.35,s.bot(0)+.07,-.20],[s.wr+.32,s.bot(1)+.10,-.34]],.028,M.steel),cy(.095,.095,.46,M.steel,s.wr+.56,s.bot(1.5)+.12,-.40,'x',30),pipe([[s.wr+.78,s.bot(1.5)+.11,-.44],[s.x1-.02,s.bot(1.5)+.10,-.46]],.026,M.steel),cy(.075,.075,.34,M.steel,-.35,s.bot(0)+.06,-.13,'x',26));
      if(o.turbo)part('turbo',[pos[0]+(lon?.05:.22),pos[1]+.06,lon?-.27:mz-.02],[.22,.40,lon?-.3:0],[tor(.065,.036,M.steel,0,0,0,'z'),cy(.035,.05,.09,M.alu,0,0,.05,'z'),tor(.055,.03,M.alu,0,0,-.10,'z'),cy(.03,.03,.12,M.dark,0,0,-.05,'z')],{d:1.4});
      if(o.fuel==='hybrid')part('hv',[s.wr-.42,s.bot(0)+.36,0],[.2,.75,0],[box(.34,.20,.92,M.dark,0,0,0,.03),...Array.from({length:6},(_,i)=>box(.30,.03,.11,M.alu,0,.11,-.35+i*.14,.008))],{d:2.4})}
    L.forEach(o=>inner.add(o));inner.traverse(o=>{if(o.isMesh&&!o.userData.base)o.userData.base=o.material})}
  // ---- الحالة
  let cfg={},st={},sel=null,boom=0,boomT=0,cutT=9,see=0,seeT=0,xray=false,tok=0,yaw=-.66,pitch=.12,dist=8,tgt=V(0,.72,0),yT=-.66,pT=.12,dT=8,tT=V(0,.72,0),idle=0,run=true,vis=true,last=0,raf=0,shift=[0,0],drive=0,dirty=1;
  function paint(){for(const k in P){const q=P[k],s=st[k];for(const n of q.nodes)n.g.traverse(o=>{if(!o.isMesh)return;const base=o.userData.base,keep=base===M.rub||base===M.dark||o.userData.keep;o.material=sel===k?(keep&&k!=='tire'?base:(k==='tire'&&base!==M.rub?base:SM.on)):sel&&boomT<.5?SM.dim:s&&!keep?SM[s]:s&&k==='tire'&&base===M.rub?M.rub:base})}
    inner.children.forEach(g=>{if(Object.values(P).some(q=>q.nodes.some(n=>n.g===g)))return;g.traverse(o=>{if(o.isMesh)o.material=sel&&boomT<.5&&o.userData.base!==M.seat?SM.dim:o.userData.base})});dirty=1}
  function home(){const a=C.aspect*(1-2*Math.abs(shift[0])),f=T.MathUtils.degToRad(C.fov)/2,L=(sh.x1-sh.x0)/2+.35;return Math.max(L/Math.tan(f)/a*(a<1?1.12:1.02),7.2)*(1+boomT*.38)}
  function center(k){const q=P[k],n=q.nodes;if(n.length===1)return n[0].at.clone().addScaledVector(n[0].ex,boom);const f=n.find(m=>m.at.z>0&&m.at.x<0)||n[0];return f.at.clone().addScaledVector(f.ex,boom)}
  const api={
    get parts(){return Object.keys(P)},
    async setCar(o){const ch=!cfg.body||['body','layout','fuel','trans','drive','turbo','model'].some(k=>cfg[k]!==o[k]);cfg={...o};if(!ch)return;const my=++tok;let m=null;if(o.model){try{m=await load(o.model)}catch(e){console.warn('model',e)}}if(my!==tok)return;
      real3=m;sh=shape(m&&B[o.shape]?o.shape:o.body);inner.traverse(q=>{if(!m||q.geometry&&!Object.values(m.wheels).some(w=>w.geometry===q.geometry))q.geometry?.dispose()});inner.clear();shell.clear();skin=ghost=null;P={};if(m)dress(m);build(o);shadow.scale.set((sh.x1-sh.x0)*1.28,sh.W*2*1.55,1);if(sel&&!P[sel])sel=null;paint();U.cut.value=calm?9:sh.x0-.05;cutT=9;see=seeT=m&&!xray&&!sel?0:1;if(!sel)api.select(null);opt.onCar?.(!!m)},
    get real(){return!!real3},xray(b){xray=b;seeT=xray||sel||boomT||!real3?1:0;dirty=1},
    setStatus(s){st=s;paint()},
    select(k){sel=k&&P[k]?k:null;idle=0;if(sel){const c=center(k),v=P[k].view;tT.copy(c);dT=v.d*(C.aspect<1?1.85:1);if(boomT){dT=home()*.8;tT.lerp(V(0,.75,0),.55)}yT=yaw+((c.z>=0?1:-1)*(c.x<0?.75:.75)-0);const want=Math.atan2(c.x*.45,(c.z<-.05?-1:1));yT=want+Math.round((yaw-want)/(Math.PI*2))*Math.PI*2;pT=['oil','hv','mount','diff','transfer'].includes(k)?.05:['plug','batt','bfluid','afilt','pcv'].includes(k)?.52:.24}
      else{tT.set((sh.x0+sh.x1)/2,['sedan','coupe','altima'].includes(sh.k)?.64:.80,0).y+=boomT*.10;dT=home();pT=.11+boomT*.14}seeT=xray||sel||boomT||!real3?1:0;paint()},
    explode(b){boomT=b?1:0;api.select(sel)},
    setTime(n){const p=PANO[n];U.rim.value.setRGB(...p.rim);sun.color.setRGB(...p.sun);sun.intensity=p.i;hemi.intensity=p.amb;gu.gr.value.setRGB(...p.gr);gu.fd.value.setRGB(...p.fade);S.environmentIntensity=n==='night'?1.7:.95;
      return new Promise(ok=>tl.load(`${opt.base||''}img/pano-${n}${small?'-s':''}.webp`,t=>{t.colorSpace=T.SRGBColorSpace;t.wrapS=T.MirroredRepeatWrapping;t.repeat.x=2;t.anisotropy=8;cyl.material.map?.dispose();cyl.material.map=t;cyl.material.needsUpdate=true;
        const e=document.createElement('canvas');e.width=1;e.height=1;const x=e.getContext('2d');x.drawImage(t.image,0,0,t.image.width,4,0,0,1,1);const d=x.getImageData(0,0,1,1).data;dome.material.color.setRGB(d[0]/255,d[1]/255,d[2]/255,T.SRGBColorSpace);
        env?.dispose();const v=car.visible;car.visible=shadow.visible=false;env=pm.fromScene(S,0,.1,400,{position:V(0,.8,0)});car.visible=v;shadow.visible=true;S.environment=env.texture;dirty=1;ok()},undefined,ok))},
    shift(x,y){shift=[x,y];api.resize()},drive(v){drive=v},
    resize(){const r=canvas.getBoundingClientRect(),w=Math.max(1,Math.round(r.width)),h=Math.max(1,Math.round(r.height));R.setSize(w,h,false);C.aspect=w/h;C.fov=C.aspect<1?36:30;C.setViewOffset(w,h,-shift[0]*w,-shift[1]*h,w,h);C.updateProjectionMatrix();if(!sel)dT=home();dirty=1},
    project(k){if(!P[k])return null;const p=center(k).project(C),r=canvas.getBoundingClientRect();return{x:(p.x+1)/2*r.width,y:(1-p.y)/2*r.height,on:p.z<1}},
    snap(){yaw=yT;pitch=pT;dist=dT;tgt.copy(tT);boom=boomT;see=seeT;U.cut.value=9;frame(last,true)},look(y,p){yT=y;if(p!=null)pT=p;idle=0},pause(b){run=!b;if(run)kick()},
    stats:()=>R.info.render,dispose(){cancelAnimationFrame(raf);R.dispose()}};
  function frame(t,once){const dt=Math.min(.05,(t-last)/1000||.016);last=t;if(!once)raf=requestAnimationFrame(frame);if(!once&&(!run||!vis||document.hidden))return;
    idle+=dt;const e=1-Math.exp(-dt*4.2);if(!calm&&!sel&&!boomT&&idle>2.5&&opt.spin!==false)yT+=dt*.10;
    yaw+=(yT-yaw)*e;pitch+=(pT-pitch)*e;dist+=(dT-dist)*e;tgt.lerp(tT,e);boom+=(boomT-boom)*(1-Math.exp(-dt*5));if(Math.abs(boom-boomT)>.002&&sel&&!boomT)tT.copy(center(sel));
    for(const k in P)for(const n of P[k].nodes)n.g.position.copy(n.at).addScaledVector(n.ex,boom);const E=inner.userData.engine;if(E?.parent===inner&&E.userData.at)E.position.copy(E.userData.at).addScaledVector(E.userData.ex,0);
    see+=(seeT-see)*(1-Math.exp(-dt*6));if(Math.abs(see-seeT)<.004)see=seeT;shell.position.y=boom*.95;U.fade.value=see*lerp(1,.42,boom)*(sel?.62:1);
    if(skin){skin.visible=see<.995;ghost.visible=see>.005;real.transparent=see>.005;real.opacity=1-see;real.depthWrite=see<.5;pane.opacity=.86*(1-see);}const hid=see<=.02&&skin;for(const g of inner.children)g.visible=!hid||wheels.includes(g);
    if(U.cut.value<cutT){U.cut.value+=dt*4.2;if(U.cut.value>sh.x1+.2)U.cut.value=9}clip.constant=U.cut.value;SM.on.emissiveIntensity=.75+.35*Math.sin(t/260);
    if(drive){gu.off.value=(gu.off.value-dt*drive)%100;for(const w of wheels)w.rotation.z+=dt*drive/sh.r}
    const cp=Math.cos(pitch);C.position.set(tgt.x+Math.sin(yaw)*cp*dist,Math.max(.10,tgt.y+Math.sin(pitch)*dist),tgt.z+Math.cos(yaw)*cp*dist);C.lookAt(tgt);R.render(S,C);opt.onFrame?.(api)}
  const kick=()=>{cancelAnimationFrame(raf);last=performance.now();raf=requestAnimationFrame(frame)};
  // ---- اللمس والماوس
  let dn=null;canvas.style.touchAction='pan-y';
  canvas.addEventListener('pointerdown',e=>{dn={x:e.clientX,y:e.clientY,yaw:yT,pit:pT,m:0,t:e.pointerType};idle=0});
  addEventListener('pointermove',e=>{if(!dn)return;const dx=e.clientX-dn.x,dy=e.clientY-dn.y;dn.m=Math.max(dn.m,Math.hypot(dx,dy));if(dn.m>6){yT=dn.yaw-dx*.0062;if(dn.t==='mouse')pT=clamp(dn.pit+dy*.004,.02,1.1);idle=0}},{passive:true});
  addEventListener('pointercancel',()=>dn=null);
  addEventListener('pointerup',e=>{if(!dn)return;const tap=dn.m<7;dn=null;if(!tap||e.target!==canvas)return;const r=canvas.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;let b=null,bd=e.pointerType==='mouse'?34:46;
    for(const k in P)for(const n of P[k].nodes){const p=n.at.clone().addScaledVector(n.ex,boom).project(C),d=Math.hypot((p.x+1)/2*r.width-x,(1-p.y)/2*r.height-y);if(d<bd){bd=d;b=k}}opt.onPick?.(b)});
  new IntersectionObserver(a=>{vis=a[0].isIntersecting}).observe(canvas);new ResizeObserver(()=>api.resize()).observe(canvas);
  car.add(shell,inner);api.resize();kick();return api}
export const BODIES=Object.keys(B);
