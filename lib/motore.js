/* =========================================================
   MOTORE GRAFICO – shader dedicati per Sole, pianeti, anelli,
   atmosfere, interni e cielo. Leggero abbastanza per i visori.
   ========================================================= */
import * as THREE from 'three';

const NOISE = /* glsl */`
float hash(vec3 p){ p = fract(p*0.3183099 + .1); p *= 17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float noise(vec3 x){ vec3 i=floor(x), f=fract(x); f=f*f*(3.0-2.0*f);
  return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z); }
float fbm(vec3 p){ float a=.5,s=0.; for(int i=0;i<4;i++){ s+=a*noise(p); p=p*2.03+7.1; a*=.5; } return s; }
`;
const DITHER = /* glsl */`gl_FragColor.rgb += (fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/200.;`;
const FIN = `#include <tonemapping_fragment>\n#include <colorspace_fragment>\n${DITHER}`;

export const tempo = { value: 0 };            // orologio condiviso
export const sole = { value: new THREE.Vector3() };   // posizione del Sole nel mondo
const unita = new THREE.SphereGeometry(1, 96, 64);
export const sfera = unita;
export const sferaLeggera = new THREE.SphereGeometry(1, 48, 32);

const VERT = /* glsl */`
varying vec2 vUv; varying vec3 vN,vP,vC,vPole,vO; varying float vR;
void main(){ vUv=uv; vO=position; mat3 m=mat3(modelMatrix);
  vN=normalize(m*normal); vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz;
  vC=(modelMatrix*vec4(0.,0.,0.,1.)).xyz; vPole=normalize(m*vec3(0.,1.,0.)); vR=length(m*vec3(1.,0.,0.));
  gl_Position=projectionMatrix*viewMatrix*w; }`;

/* ---------- PIANETA ---------- */
export function matPianeta(o) {
  const d = {};
  if (o.rilievo) d.RILIEVO = 1; if (o.maschere) d.TERRA = 1; if (o.anelli) d.ANELLI = 1; if (o.gas) d.GAS = 1; if (o.atm) d.ARIA = 1;
  return new THREE.ShaderMaterial({ defines: d, vertexShader: VERT, uniforms: {
    tMap: { value: o.map }, tNor: { value: o.rilievo || null }, tMask: { value: o.maschere || null }, tRing: { value: o.anelli || null },
    uRing: { value: new THREE.Vector2(...(o.anelliR || [1, 2])) }, uNS: { value: o.forza || 1 }, uSun: sole, uT: tempo,
    uDir: { value: new THREE.Vector4(0, 0, 0, 0) }, uAtm: { value: new THREE.Vector3(...(o.atm || [0, 0, 0])) }, uAtmK: { value: o.atmK || 0 },
    uHover: { value: 0 }, uFade: { value: 1 }, uWedge: { value: 0 }, uFill: { value: o.fill ?? .035 }, uI: { value: o.luce || 1.95 }, uUo: { value: 0 }, uDentro: { value: new THREE.Color(o.dentro || '#806040') } },
    fragmentShader: NOISE + /* glsl */`
uniform sampler2D tMap,tNor,tMask,tRing; uniform vec2 uRing; uniform vec3 uSun,uAtm; uniform vec4 uDir;
uniform vec3 uDentro; uniform float uNS,uT,uAtmK,uHover,uFade,uWedge,uFill,uI,uUo;
varying vec2 vUv; varying vec3 vN,vP,vC,vPole,vO; varying float vR;
void main(){
  if(uWedge>.001 && abs(atan(vO.x,vO.z))<uWedge) discard;
  if(!gl_FrontFacing){ vec3 N0=-normalize(vN); float k=.25+.6*max(dot(N0,normalize(uDir.xyz)),0.)+.25*pow(1.-max(dot(N0,normalize(cameraPosition-vP)),0.),2.); gl_FragColor=vec4(texture2D(tMap,vUv).rgb*.12*k+uDentro*k*uFade*.5,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    return; }
  vec2 uv=vUv+vec2(uUo,0.);
  vec3 Ng=normalize(vN), N=Ng, V=normalize(cameraPosition-vP);
  vec3 L=uDir.w>.5?normalize(uDir.xyz):normalize(uSun-vC);
  vec3 T=normalize(cross(vPole,Ng)+1e-5), B=cross(Ng,T);
  float mu=max(dot(Ng,V),0.), ndg=dot(Ng,L);
  vec3 alb=texture2D(tMap,uv).rgb;
  #ifdef RILIEVO
    vec3 n=texture2D(tNor,uv).xyz*2.-1.; N=normalize(T*n.x*uNS+B*n.y*uNS+Ng*n.z);
  #endif
  float ndl=dot(N,L), day;
  #ifdef GAS
    day=pow(max(ndg*.93+.07,0.),.9)*mix(.5,1.,pow(mu,.45));
  #elif defined(ARIA)
    day=max(ndl*.95+.05,0.)*smoothstep(-.12,.16,ndg);
  #else
    day=max(ndl,0.)*smoothstep(-.03,.06,ndg);
  #endif
  #ifdef ANELLI
    vec3 q=vP-vC; float dn=dot(L,vPole);
    if(abs(dn)>.01){ float t=-dot(q,vPole)/dn; if(t>0.){ float rr=(length(q+L*t)/vR-uRing.x)/(uRing.y-uRing.x);
      if(rr>0.&&rr<1.) day*=1.-.82*texture2D(tRing,vec2(rr,.5)).a; } }
  #endif
  vec3 c;
  #ifdef TERRA
    vec2 cu=uv+vec2(uT*.00045,0.);
    float cl=texture2D(tMask,cu).b; cl=smoothstep(.06,.95,cl);
    float cs=texture2D(tMask,cu+vec2(dot(L,T),dot(L,B))*.0035).b;
    vec2 wm=texture2D(tMask,uv).rg; float wat=wm.x;
    alb=mix(alb,alb*vec3(.82,.95,1.15),wat);
    c=alb*(uFill+day*uI*(1.-.55*cs*(1.-cl)));
    vec3 H=normalize(L+V); float hh=max(dot(Ng,H),0.);
    c+=vec3(1.,.93,.8)*(pow(hh,190.)*.75+pow(hh,26.)*.11)*wat*(1.-cl)*smoothstep(0.,.2,ndg)*uI*.5;
    c=mix(c,vec3(.93,.95,1.)*(uFill+pow(max(ndg*.9+.1,0.),.8)*uI*.92),cl*.93);
    c+=vec3(1.,.66,.3)*wm.y*wm.y*2.6*smoothstep(.06,-.16,ndg)*(1.-cl*.75);
  #else
    c=alb*(uFill+day*uI);
  #endif
  #ifdef ARIA
    vec3 ac=mix(uAtm,vec3(1.,.42,.16),smoothstep(.28,-.08,ndg)*.65);
    c+=ac*pow(1.-mu,3.2)*uAtmK*smoothstep(-.22,.4,ndg);
    c=mix(c,uAtm*day*uI*.5,.05*uAtmK);
  #endif
  c*=uFade; c+=vec3(1.,.86,.6)*uHover*(.012+pow(1.-mu,2.5)*.9);
  gl_FragColor=vec4(c,1.);
  ${FIN}
}` });
}

/* ---------- ALONE DELL'ATMOSFERA ---------- */
export function alone(o, dir) {
  const m = new THREE.ShaderMaterial({ side: THREE.BackSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: VERT,
    uniforms: { uSun: sole, uDir: { value: dir || new THREE.Vector4() }, uAtm: { value: new THREE.Vector3(...o.atm) }, uK: { value: o.atmK }, uH: { value: o.atmH }, uFade: { value: 1 } },
    fragmentShader: /* glsl */`uniform vec3 uSun,uAtm; uniform vec4 uDir; uniform float uK,uH,uFade; varying vec3 vP,vC; varying float vR;
void main(){ float R=vR/(1.+uH); vec3 d=normalize(vP-cameraPosition), oc=vC-cameraPosition; float t=dot(oc,d); vec3 q=cameraPosition+d*t-vC; float b=length(q)/R;
  float h=(b-1.)/uH; if(h>1.||b<.99) discard; h=max(h,0.); vec3 L=uDir.w>.5?normalize(uDir.xyz):normalize(uSun-vC); float s=dot(normalize(q),L);
  vec3 c=mix(uAtm,vec3(1.,.45,.2),smoothstep(.2,-.25,s)*.6);
  gl_FragColor=vec4(c*exp(-h*4.2)*(1.-h)*smoothstep(-.38,.45,s)*uK*uFade,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}` });
  const s = new THREE.Mesh(sferaLeggera, m); s.scale.setScalar(1 + o.atmH); s.renderOrder = 2; return s;
}

/* ---------- ANELLI ---------- */
export function anelli(tex, r0, r1, luce = 2.2, op = 1) {
  const g = new THREE.RingGeometry(r0, r1, 160, 1); g.rotateX(-Math.PI / 2);
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ side: THREE.DoubleSide, transparent: true, depthWrite: false,
    uniforms: { tMap: { value: tex }, uR: { value: new THREE.Vector2(r0, r1) }, uSun: sole, uDir: { value: new THREE.Vector4() }, uI: { value: luce }, uOp: { value: op }, uFade: { value: 1 } },
    vertexShader: `varying vec3 vO,vP,vC,vPole; varying float vR; void main(){ vO=position; mat3 m=mat3(modelMatrix); vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vC=(modelMatrix*vec4(0.,0.,0.,1.)).xyz; vPole=normalize(m*vec3(0.,1.,0.)); vR=length(m*vec3(1.,0.,0.)); gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: /* glsl */`uniform sampler2D tMap; uniform vec2 uR; uniform vec3 uSun; uniform vec4 uDir; uniform float uI,uOp,uFade; varying vec3 vO,vP,vC,vPole; varying float vR;
void main(){ float x=(length(vO.xz)-uR.x)/(uR.y-uR.x); vec4 t=texture2D(tMap,vec2(clamp(x,.001,.999),.5));
  vec3 L=uDir.w>.5?normalize(uDir.xyz):normalize(uSun-vC), V=normalize(cameraPosition-vP), q=vP-vC;
  float lit=dot(L,vPole)*dot(V,vPole)>0.?1.:.42*(1.-t.a*.55); lit*=.45+.55*min(1.,abs(dot(L,vPole))*3.);
  float a=dot(q,L); if(a<0.) lit*=mix(.03,1.,smoothstep(vR*.93,vR*1.0,length(q-L*a)));
  gl_FragColor=vec4(t.rgb*vec3(1.1,.95,.76)*(lit*uI+.02)*uFade, t.a*uOp);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}` }));
  m.renderOrder = 3; return m;
}

/* ---------- SOLE ---------- */
export function matSole(map) {
  return new THREE.ShaderMaterial({ toneMapped: false, vertexShader: VERT,
    uniforms: { tMap: { value: map }, uT: tempo, uHover: { value: 0 }, uFade: { value: 1 }, uWedge: { value: 0 }, uUo: { value: 0 } },
    fragmentShader: NOISE + /* glsl */`uniform sampler2D tMap; uniform float uT,uHover,uFade,uWedge,uUo; varying vec2 vUv; varying vec3 vN,vP,vO;
void main(){ if(uWedge>.001 && abs(atan(vO.x,vO.z))<uWedge) discard;
  float mu=max(dot(normalize(vN),normalize(cameraPosition-vP)),0.);
  float px=length(fwidth(vO)); vec3 p=vO*7.;
  vec3 w=vec3(noise(p+uT*.05),noise(p+9.2-uT*.04),noise(p+3.7))*1.3;
  float big=fbm(vO*3.2+w*.35+uT*.012)*.35+fbm(vO*11.+w*1.1-uT*.02)*.65;
  float g=noise(vO*46.+w*2.+vec3(0.,uT*.35,0.))*.6+noise(vO*95.-w*3.+uT*.5)*.4; g=mix(.5,g,1.-smoothstep(.004,.03,px));
  float sp=texture2D(tMap,vUv+vec2(uUo,0.)).r; sp=smoothstep(.25,.93,sp);
  float k=.3+big*1.12+(g-.5)*.55; k*=mix(.18,1.,sp); k*=.42+.58*pow(mu,.55);
  vec3 c=mix(vec3(.42,.045,0.),vec3(1.,.36,.05),smoothstep(.05,.6,k)); c=mix(c,vec3(1.,.72,.24),smoothstep(.45,.95,k)); c=mix(c,vec3(1.,.95,.72),smoothstep(.85,1.35,k));
  c+=vec3(1.,.3,.05)*pow(1.-mu,4.)*.5;
  gl_FragColor=vec4((c+uHover*.12)*uFade,1.);
  #include <colorspace_fragment>
}` });
}
export function corona(R, ampiezza = 5, forza = 1, dietro = 0) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false,
    uniforms: { uT: tempo, uA: { value: ampiezza }, uK: { value: forza }, uB: { value: dietro } },
    vertexShader: `varying vec2 vQ; uniform float uA,uB; void main(){ vQ=position.xy*uA; vec4 c=viewMatrix*modelMatrix*vec4(0.,0.,0.,1.); float s=length(modelMatrix[0].xyz); vec3 z=normalize(-c.xyz), x=normalize(cross(vec3(0.,1.,0.),z)), y=cross(z,x); c.xyz+=(x*position.x+y*position.y)*uA*s-z*uB*s; gl_Position=projectionMatrix*c; }`,
    fragmentShader: NOISE + /* glsl */`uniform float uT,uA,uK; varying vec2 vQ;
void main(){ float r=length(vQ); if(r>uA) discard; vec2 a=vQ/max(r,1e-3); float e=max(r-1.,0.);
  float st=noise(vec3(a*3.2,uT*.03+r*.12))*.6+noise(vec3(a*9.,uT*.05-r*.25))*.4; st=pow(st,1.6)*2.1;
  float i=exp(-e*2.6)*(.55+st*.8)+exp(-e*1.0)*.12*(.6+st*.6); i*=smoothstep(uA,uA*.35,r);
  vec3 c=mix(vec3(1.,.34,.08),vec3(1.,.72,.4),exp(-e*1.4));
  gl_FragColor=vec4(c*i*uK,1.);
  #include <colorspace_fragment>
}` }));
  m.scale.setScalar(R); m.renderOrder = 1; m.frustumCulled = false; return m;
}

/* ---------- INTERNI (strati nel laboratorio) ---------- */
const TIPI = { ferro: 0, liquido: 1, magma: 1, roccia: 2, suolo: 2, metallo: 3, gas: 4, ghiaccio: 3, plasma: 5, convezione: 6, velo: 7, aria: 7 };
export function matInterno(l, r0, r1, dir) {
  const velo = TIPI[l.kind] === 7;
  return new THREE.ShaderMaterial({ side: velo ? THREE.FrontSide : THREE.DoubleSide, transparent: velo, depthWrite: !velo, blending: velo ? THREE.AdditiveBlending : THREE.NormalBlending,
    vertexShader: VERT.replace('varying float vR;', 'varying float vR; uniform float uCapA;').replace('vO=position;', 'float ca=cos(uCapA),sa=sin(uCapA); vO=vec3(position.x*ca+position.z*sa,position.y,-position.x*sa+position.z*ca);'),
    uniforms: { uT: tempo, uC: { value: new THREE.Color(l.col) }, uGlow: { value: l.glow || 0 }, uK: { value: TIPI[l.kind] ?? 2 }, uR: { value: new THREE.Vector2(r0, r1) }, uDir: { value: dir }, uWedge: { value: 0 }, uFade: { value: 1 }, uHover: { value: 0 }, uCapA: { value: 0 }, uCap: { value: 0 }, uVk: { value: l.n === 'Corona' ? .16 : l.kind === 'aria' ? .5 : 1 } },
    fragmentShader: NOISE + /* glsl */`uniform vec3 uC; uniform vec2 uR; uniform vec4 uDir; uniform float uT,uGlow,uK,uWedge,uFade,uHover,uCap,uVk; varying vec3 vN,vP,vO,vC;
void main(){
  if(uCap<.5 && uWedge>.001 && abs(atan(vO.x,vO.z))<uWedge) discard;
  vec3 V=normalize(cameraPosition-vP), N=normalize(vN); if(dot(N,V)<0.) N=-N; float mu=dot(N,V);
  float r=length(vO), x=clamp((r-uR.x)/max(uR.y-uR.x,1e-4),0.,1.); vec3 p=vO/uR.y; vec3 c=uC;
  if(uK>6.5){ float a=(uCap>.5?.30:.10+pow(1.-mu,2.4)*.75)*uVk; gl_FragColor=vec4(c*a*(uFade+uHover*.6),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    return; }
  float n,g=uGlow;
  if(uK<.5){ n=fbm(p*9.); c*=.62+n*.75; c+=vec3(.18,.1,.03)*pow(noise(p*42.),6.)*2.; }
  else if(uK<1.5){ vec3 w=vec3(fbm(p*3.+uT*.03),fbm(p*3.+5.-uT*.025),fbm(p*3.+9.)); n=fbm(p*5.+w*2.6+uT*.02); float v=smoothstep(.42,.72,n); c=mix(c*vec3(.42,.26,.2),c*1.25+vec3(.12,.06,0.),v); g*=.35+v*1.25; }
  else if(uK<2.5){ n=fbm(p*7.)*.65+noise(p*38.)*.35; c*=.45+n*.95; float cr=smoothstep(.47,.5,fbm(p*4.+3.))*smoothstep(.55,.5,fbm(p*4.+3.)); c+=vec3(.55,.2,.05)*cr*(1.-x)*.55; }
  else if(uK<3.5){ vec3 w=vec3(fbm(p*2.+uT*.02),fbm(p*2.+4.),fbm(p*2.+8.-uT*.02)); n=fbm(p*4.+w*3.); c*=.5+n*1.05; c+=vec3(.5)*pow(n,5.)*1.4; }
  else if(uK<4.5){ n=fbm(vec3(p.xz*1.2,p.y*9.)+uT*.01); c*=.7+n*.5; c*=mix(1.12,.86,x); }
  else if(uK<5.5){ n=fbm(p*12.+uT*.2); c*=.75+n*.55; g*=1.; }
  else { float an=atan(vO.y,length(vO.xz)); n=sin(an*26.+sin(x*5.+uT*.3)*1.2)*sin(x*3.14); float m=fbm(p*8.+uT*.08); c*=.62+.32*smoothstep(-.6,.9,n)+m*.35; }
  c*=mix(1.18,.86,x);
  float d=max(dot(N,normalize(uDir.xyz)),0.);
  vec3 o=c*(.20+d*1.05)+c*g*.95; if(uK>4.5) o=c*(.3+g*.42+d*.12)*mix(vec3(1.),vec3(1.,.72,.42),x);
  if(uCap>.5){ float e=fwidth(r)*1.4+.0012; float ln=smoothstep(e*1.6,0.,uR.y-r)+smoothstep(e*1.6,0.,r-uR.x)*step(.001,uR.x)*.5; o=mix(o,vec3(1.,.93,.8)*1.15,ln*.5); }
  o*=uFade; o+=c*uHover*.55;
  gl_FragColor=vec4(o,1.);
  ${FIN}
}` });
}

/* ---------- CIELO REALE ---------- */
const EPS = 23.4393 * Math.PI / 180;
export function versoCielo(ra, de, out = new THREE.Vector3()) {   // gradi equatoriali → mondo (y = polo dell'eclittica)
  const a = ra * Math.PI / 180, d = de * Math.PI / 180, x = Math.cos(d) * Math.cos(a), y = Math.cos(d) * Math.sin(a), z = Math.sin(d);
  return out.set(x, -y * Math.sin(EPS) + z * Math.cos(EPS), -(y * Math.cos(EPS) + z * Math.sin(EPS)));
}
export function cielo(viaLattea, dati) {
  const G = new THREE.Group(), buio = { value: 1 };
  viaLattea.generateMipmaps = false; viaLattea.minFilter = THREE.LinearFilter; viaLattea.wrapS = THREE.RepeatWrapping;
  const s = new THREE.Mesh(new THREE.SphereGeometry(500, 48, 32), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, depthTest: false, toneMapped: false, uniforms: { tMap: { value: viaLattea }, uB: buio },
    vertexShader: 'varying vec3 vD; void main(){ vD=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `uniform sampler2D tMap; uniform float uB; varying vec3 vD; void main(){ vec3 d=normalize(vD); float c=${Math.cos(EPS).toFixed(6)}, s=${Math.sin(EPS).toFixed(6)};
      float ye=-d.z, ze=d.y; float y=ye*c-ze*s, z=ye*s+ze*c; float ra=atan(y,d.x), de=asin(clamp(z,-1.,1.));
      vec3 t=texture2D(tMap,vec2(fract(1.25-ra/6.2831853),de/3.14159265+.5)).rgb; float l=dot(t,vec3(.3,.5,.2));
      t=mix(vec3(l),t,.55)*vec3(1.08,.98,.92); t=pow(t,vec3(1.05))*.95*uB; gl_FragColor=vec4(t+vec3(.0012,.0016,.003),1.);
      #include <colorspace_fragment>
      ${DITHER} }` }));
  s.renderOrder = -10; G.add(s);
  const n = dati.stelle.length / 4, P = new Float32Array(n * 3), C = new Float32Array(n * 3), M = new Float32Array(n), v = new THREE.Vector3();
  for (let i = 0; i < n; i++) {
    const [ra, de, mag, bv] = dati.stelle.slice(i * 4, i * 4 + 4); versoCielo(ra, de, v).multiplyScalar(450); P.set([v.x, v.y, v.z], i * 3);
    const t = Math.min(Math.max((bv + .3) / 2, 0), 1), c = t < .35 ? [.62 + t * 1.08, .76 + t * .68, 1] : [1, 1 - (t - .35) * .72, 1 - (t - .35) * 1.35]; C.set(c, i * 3); M[i] = mag;
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('color', new THREE.BufferAttribute(C, 3)); g.setAttribute('mag', new THREE.BufferAttribute(M, 1));
  const px = { value: 1 };
  const pts = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, uniforms: { uPx: px, uB: buio },
    vertexShader: 'attribute float mag; attribute vec3 color; varying vec3 vC; uniform float uPx; void main(){ float k=clamp((6.2-mag)/7.5,0.,1.); vC=color*(.16+1.5*k*k+k*.35); gl_PointSize=uPx*(1.9+k*k*9.); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: 'varying vec3 vC; uniform float uB; void main(){ float r=length(gl_PointCoord-.5)*2.; float a=exp(-r*r*5.)*1.25; gl_FragColor=vec4(vC*a*uB,1.);\n#include <colorspace_fragment>\n}' }));
  pts.renderOrder = -9; pts.frustumCulled = false; G.add(pts);
  const L = []; const a = new THREE.Vector3(), b = new THREE.Vector3();
  for (const c of dati.cost) for (const seg of c.l) for (let i = 1; i < seg.length; i++) { versoCielo(...seg[i - 1], a); versoCielo(...seg[i], b); const q = Math.min(.018 / a.distanceTo(b), .3); L.push(...a.clone().lerp(b, q).multiplyScalar(440).toArray(), ...b.clone().lerp(a, q).multiplyScalar(440).toArray()); }
  const cost = new THREE.Group(); const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(L, 3));
  const lin = new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: 0x86a9d6, transparent: true, opacity: .42, depthWrite: false, toneMapped: false })); lin.renderOrder = -8; cost.add(lin); cost.visible = false; G.add(cost);
  return { gruppo: G, buio, px, cost };
}

/* ---------- ORBITA con scia ---------- */
export function orbita(d, col = 0x9fb4cc) {
  const N = 256, P = [], A = []; for (let i = 0; i <= N; i++) { const a = i / N * Math.PI * 2; P.push(Math.cos(a) * d, 0, Math.sin(a) * d); A.push(i / N); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('a', new THREE.Float32BufferAttribute(A, 1));
  const l = new THREE.Line(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, toneMapped: false, uniforms: { uA: { value: 0 }, uC: { value: new THREE.Color(col) }, uH: { value: 0 } },
    vertexShader: 'attribute float a; varying float vA; void main(){ vA=a; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: 'uniform float uA,uH; uniform vec3 uC; varying float vA; void main(){ float k=fract(uA-vA); gl_FragColor=vec4(uC,mix(.1,.62,pow(1.-k,3.))+uH*.4);\n#include <colorspace_fragment>\n}' }));
  l.frustumCulled = false; return l;
}

/* ---------- DISSOLVENZA E COMFORT ---------- */
export function velo() {
  const m = new THREE.Mesh(new THREE.SphereGeometry(.2, 24, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, transparent: true, depthTest: false, depthWrite: false, toneMapped: false, uniforms: { uF: { value: 0 }, uV: { value: 0 } },
    vertexShader: 'varying vec3 vD; void main(){ vD=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: 'uniform float uF,uV; varying vec3 vD; void main(){ float a=acos(clamp(-normalize(vD).z,-1.,1.)); float v=smoothstep(.45,.95,a)*uV; gl_FragColor=vec4(0.,0.,0.,max(uF,v)); }' }));
  m.renderOrder = 999; m.visible = false; return m;
}
