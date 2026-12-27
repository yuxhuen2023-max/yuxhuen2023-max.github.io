/* AFTERIMAGE — the time of a body and the time of its reflection. */
// One print for each local calendar day, sampled at local noon to keep reloads stable.
// x is the side of the light, y is the terminator as a fraction of the chord.
const moonCycle=[[1,.65],[1,0],[1,-.55],[1,-1],[-1,-.55],[-1,0],[-1,.65]];
function chooseMoon(date=new Date()){
 const noon=new Date(date.getFullYear(),date.getMonth(),date.getDate(),12);
 // Short phase series from Meeus, Astronomical Algorithms, ch. 48.
 // D is the mean elongation, M and L the solar and lunar mean anomalies.
 const T=(noon.getTime()-Date.UTC(2000,0,1,12))/(36525*86400000);
 const D=297.8501921+T*(445267.1114034-.0018819*T);
 const M=357.5291092+T*(35999.0502909-.0001536*T);
 const L=134.9633964+T*(477198.8675055+.0087414*T);
 const sin=x=>Math.sin(x*Math.PI/180);
 const angle=D+6.289*sin(L)-2.1*sin(M)+1.274*sin(2*D-L)
             +.658*sin(2*D)+.214*sin(2*L)+.11*sin(D);
 const phase=((angle%360)+360)%360;
 // Keep all seven existing prints. Near conjunction use the adjacent crescent.
 return Math.max(0,Math.min(6,Math.round(phase/45)-1));
}
let moonId=chooseMoon(),moonTimer;
function syncMoon(){
 clearTimeout(moonTimer);
 const now=new Date(),id=chooseMoon(now);
 if(id!==moonId){
  moonId=id;
  if(output){
   output.setMoon();
   if(still)output.draw(drift,0,0);
  }else useMoonPrint();
 }
 const midnight=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1);
 moonTimer=setTimeout(syncMoon,midnight-now+100);
}
function useMoonPrint(){
 const suffix=moonId===3?'':'-'+moonId;
 document.documentElement.style.setProperty('--day-print','url("sea/cover'+suffix+'.webp")');
 document.documentElement.style.setProperty('--night-print','url("sea/depths'+suffix+'.webp")');
}

const spectra=new Map();
function transcript(key){
 if(!timbres[key])key='lunar';
 if(!spectra.has(key))spectra.set(key,Uint8Array.from(atob(timbres[key]),c=>c.charCodeAt(0)));
 return spectra.get(key);
}
const accents=new Map();
function accentsAt(key,time){
 if(!accents.has(key))accents.set(key,Uint8Array.from(atob(shutters[key]),v=>v.charCodeAt(0)));
 const data=accents.get(key);
 const at=Math.max(0,Math.min(data.length/4-1,time/.08));
 const i=(at|0)*4,j=Math.min(data.length-4,i+4),weight=at%1;
 const band=n=>(data[i+n]*(1-weight)+data[j+n]*weight)/255;
 return [band(0),band(1),band(2),band(3)];
}
const exposure={mid:0,hit:0,rim:0,late:0,key:'lunar',phase:0,live:0,bass:0,air:0,x:0,y:0,ghostX:0,ghostY:0,recall:0,age:0,turn:0,scroll:0};
let aimX=0,aimY=0,lastDraw=0,brandTime=0;
function initNegative(){
 syncMoon();
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)syncMoon()});
 window.addEventListener('pageshow',event=>{if(event.persisted)syncMoon()});
 document.addEventListener('pointermove',e=>{
  aimX=(e.clientX/innerWidth-.5)*2;aimY=(e.clientY/innerHeight-.5)*2;

 },{passive:true});
 document.addEventListener('pointerout',e=>{if(!e.relatedTarget)aimX=aimY=0});
}
function optics(){
 const d=exposure,now=performance.now(),dt=Math.min(.1,(now-lastDraw)*.001);
 lastDraw=now;
 const mix=(a,b,speed)=>a+(b-a)*(1-Math.exp(-dt*speed));
 const playing=!!current&&!sound.paused&&!sound.ended&&!sound.seeking;
 const sub=location.hash.split('/')[1];
 const key=current||(timbres[d.catalogue]?d.catalogue:timbres[sub]?sub:'lunar');
 d.key=key;
 const samples=transcript(key);
 if(still){
  brandTime=d.x=d.y=d.ghostX=d.ghostY=d.recall=d.turn=d.bass=d.air=d.live=d.mid=d.hit=d.rim=d.late=0;
  return d;
 }
 d.age+=dt;
 d.x=mix(d.x,aimX,4.5);d.y=mix(d.y,aimY,4);
 d.ghostX=mix(d.ghostX,d.x,1.1);d.ghostY=mix(d.ghostY,d.y,.9);
 d.recall=mix(d.recall,Math.min(1,Math.hypot(d.ghostX-d.x,d.ghostY-d.y)*1.65),6);
 d.turn=mix(d.turn,channel,4.7);
 const alias=scene<2&&main.querySelector('.identity h1 .signature[data-zh]');
 brandTime=mix(brandTime,alias?1:0,alias?4.9:1.65);
 d.scroll=mix(d.scroll,window.scrollY/Math.max(innerHeight,1),4.4);
 d.live=mix(d.live,playing?1:0,3.5);
 d.phase=current?playFraction():(.197+d.age*.003)%1;
 const x=d.phase*383,ix=x|0,q=x-ix;
 const pressure=(i,j)=>{
  let acc=0;
  for(let k=i;k<j;k++){
   const offset=k*384+ix;
   acc+=samples[offset]*(1-q)+samples[Math.min(offset+1,samples.length-1)]*q;
  }
  return acc/((j-i)*255)
 };
 const [lo,mid,hi,edge]=playing?accentsAt(key,sound.currentTime):[0,0,0,0];
 d.bass=mix(d.bass,(.24*pressure(1,22)+.76*lo)*d.live,10);
 d.air=mix(d.air,(.23*pressure(26,50)+.77*hi)*d.live,13);
 d.mid=mix(d.mid,mid,10);
 d.hit=mix(d.hit,edge,edge>d.hit?23:3.3);
 d.rim=mix(d.rim,d.hit,5.8);
 d.late=mix(d.late,d.rim,2.35);
 return d;
}
function exposeNegative(){
 const seed=rand(5,315),polarity=direction();
 const cuts=[[0,0,0],[56,.06,.16],[86,.18,.36],[139,.25,.48],[172,.22,.36],
  [218,.54,.91],[268,.69,.74],[319,.84,.53],[385,.92,.27],[455,1,.075],[532,1,0]].map(([at,x,force],i)=>({
  at,code:i===10?0:22,x,force,delta:polarity,seed,y:.5,span:.2,jump:0,lag:0
 }));
 return {cuts,switchAt:8};
}

const littoral=String.raw`
uniform vec2 lunarLight;
// Orthographic projection of a sphere with the lit limb tilted towards the sea.
float moonChord(vec2 point){
 vec2 q=vec2(point.x*lunarLight.x,point.y);
 vec2 disk=vec2(.99027*q.x+.13917*q.y,.99027*q.y-.13917*q.x);
 return disk.x-lunarLight.y*sqrt(max(0.,1.-disk.y*disk.y));
}
float spect(float x,float y){
 return texture(scoreMap,clamp(vec2(x,y),vec2(.002),vec2(.998))).r;
}
float bell(float x){return exp(-abs(x));}
vec3 negativeSea(vec2 pixel,float night,float strain){
 vec2 uv=pixel/size;
 float radius=min(windowBox.w*.352,windowBox.z*.304);
 vec2 p=(pixel-windowBox.xy)/radius;
 float age=lensPhase.y;
 float memory=lensPhase.x;
 float staticN=hash(floor(pixel));
 float row=h(floor(pixel.y*.55)+.1);
 float lane=h(floor(pixel.y*.18)+.8);
 float rip=h(floor(pixel.y*1.02)+.655);
 float bass=soundings.z,air=soundings.w;
 float film=age*.108;
 float misread=pow(max(0.,cos(age*.541-2.37)),25.)*.78+memory*.73;
 vec2 shift=vec2(.111+.087*gaze.x,-.334+.05*gaze.y);
 vec2 ghost=vec2(.07+.27*gaze.z+.16*sin(film*1.7),-.38+.12*gaze.w);
 float cut=.13+sin(film+.5)*.028-.019*bass;
 float depth=p.y-cut;
 float env=spect(.5+p.x*.191,.23+abs(depth)*.39);
 float packet=h(floor(uv.y*63.)+.37);
 float badline=step(.945,row);
 float fracture=bell((p.y+.485)*38.)+bell((p.y+.715)*91.)+bell((p.y+.259-.11*cos(film))*162.);
 float slip=(row-.43)*(.009+.048*env)+(lane-.38)*.014;
 slip+=badline*(rip-.5)*(.19+misread*.44);
 slip+=fracture*(.15+air*.32+.32*misread)*(.36+.7*lane);
 slip+=step(.941,lane)*step(.5,rip)*(packet-.5)*.093;
 float grain=staticN-.5;
 float preEcho=pow(max(0.,cos(age*.593-1.51)),32.);
 float response=pow(max(0.,cos(age*.593-1.83)),29.);
 ghost.x+=preEcho*.135;
 shift.x-=response*.062;
 vec2 a=p-shift;
 a.x-=slip;
 a.x+=response*(.23*step(.77,lane)+.095*step(.36,row))*smoothstep(-.36,-.22,a.y);
 float d=length(a);
 bool partialMoon=lunarLight.y>-.999;
 float chord=partialMoon?moonChord(a):2.;
 float lit=partialMoon?smoothstep(-.023,.023,chord+.026*grain+.015*(row-.5)):1.;
 float height=.018*(fb(a*5.+film*.08)-.5);
 float dist=d-1.+height+.011*grain;
 dist+=.017*beat.y*(lane-.43)+.027*(beat.w-beat.z)-beat.x*.008;

 if(night<.5&&strain<.03&&(p.y< -1.91||depth>1.49||abs(p.x)>3.9)){return vec3(1.);}
 vec3 color=vec3(1.);
 if(night>.5){
  vec2 sky=vec2(uv.x+.09*gaze.z,uv.y+.55);
  color=vec3(.003,.014,.047)+field(sky,t*.48,.0)*.31;
  color+=vec3(.014,.081,.163)*wing(depth,2.1);
  color+=vec3(.012,.079,.168)*bell(dist*3.3)*(.21+.79*lit);
 }
 if(depth<.03){
  // Interference fringes around a torn disc. Time follows the pointer with a delay.
  float b=length(p-ghost+vec2(.28*slip,.01))-(1.088+.02*cos(.38*age));
  float a1=length(p-shift+vec2(.053,.0))-1.094;
  float angle=atan(a.y,a.x);
  float comb=step(.36,h(floor(240.*angle)+.73));
  float lines=bell(b*radius*.94)*(.42+.26*misread)*comb;
  lines+=bell(a1*radius*1.2)*(.3+.24*row)*smoothstep(-.33,.6,a.x);
  float vapor=bell(9.*abs(b))*(.3+.52*misread)*(.56+.48*grain);
  float halo=lines+vapor*.68;
  float curvature=fract(.25+angle*.159154943);
  float soundArc=spect(curvature,.42+.32*sin(a.y*3.97));
  float radiusAt=1.06+.103*beat.w+.055*soundArc;
  float tail=exp(-abs(d-radiusAt)*47.)*beat.z;
  float trail=exp(-abs(d-radiusAt-.052)*64.)*beat.w;
  halo+=(tail*.66+trail*.48)*(.41+.59*comb);
  halo+=soundings.y*bell((d-1.024)*radius*.73)*comb*.33*step(curvature,soundings.x);
  float foam=fb(vec2(3.*p.x,4.*p.y)+vec2(-.11*film,.047*film));
  float etch=step(1.-vapor*.17*(.25+foam),staticN);
  halo+=(etch*.52+.13*wing(dist,56.))*(.5+foam);
  float smoke=fb(p*1.16+vec2(.06*film,1.52));
  float ink=step(.32,foam+grain*.35)*smoothstep(.16,.73,smoke);
  halo+=.32*ink*bell((dist-.01)*11.)*(.38+.75*row);
  halo*=.29+.71*lit;
  color+=night>.5?vec3(.34,.61,.88)*halo:-vec3(.64,.48,.32)*halo;
  if(dist<.11){
   float edge=1.-smoothstep(-.004,.004,dist);
   edge=max(edge,step(.82,staticN)*bell(dist*28.));
   vec2 wet=a;
   wet.y+=.057*slip;
   float core=sqrt(max(0.,1.-.89*dot(wet,wet)));
   vec2 z=wet*vec2(.57,.62)+vec2(.5,.412-.11*core)+vec2(-.04,.029)*film;
   float bend=fb(z+vec2(0.,.13*film));
   float flow=fb(z*vec2(2.2,4.7)+bend*.39-film*.1);
   z.y+=.32*wet.x+.043*(bend-.5)+.034*(flow-.5);
   vec3 sea=field(z,t*.84,.1+strain);
   float trough=fb(vec2(z.x*4.,z.y*38.)+.69*flow);
   float bright=pow(clamp(.33-.38*wet.y+.55*wet.x*lunarLight.x,0.,1.),2.6);
   float spectrum=spect(.5+.42*wet.x,.69+.51*wet.y);
   float scale=.14+bright*1.3+(.34+.8*spectrum)*flow+.23*core;
   vec3 body=vec3(.003,.033,.093)+sea*scale;
   body+=vec3(.16,.42,.87)*bell(dist*32.)*(beat.z+.41*air)*(.54+.52*row);
   body+=vec3(.025,.12,.26)*beat.x*trough;
   body+=vec3(.007,.15,.3)*(foam*.53+.14*grain);
   body+=vec3(.068,.21,.29)*smoothstep(.12,.84,bright)*(.22+.8*trough);
   body*=.62+.5*row;
   body+=vec3(.15,.44,.89)*spectrum*(.33+strain)*step(.885,rip);
   body+=vec3(.65,.85,1.)*bell(dist*155.)*.84;
   body+=vec3(.08,.28,.55)*bell(dist*12.)*bright;
   body+=vec3(.065,.13,.19)*grain;
   body+=vec3(.19,.53,.74)*fracture*max(0.,.35+grain);
   if(night>.5){
    float moonlight=bell((dist+.02)*6.)*(.24+bright+.27*flow);
    body=body*vec3(.086,.36,.52)+sea*vec3(.08,.31,.45);
    body+=vec3(.04,.143,.31)*smoothstep(.47,.75,foam)*(.65+.43*grain);
    body+=vec3(.13,.33,.62)*fracture*(.32+.74*row);
    body+=vec3(.29,.57,.91)*moonlight;
    body+=vec3(.72,.85,1.)*pow(bright,2.2)*(.29+.77*trough);
    body+=vec3(.28,.58,.88)*bell(dist*134.);
   }
   if(partialMoon){
    // The unlit face is a ghost in the paper, darker than the water at night.
    float seam=bell(chord*52.)*(.31+.55*row+.14*grain);
    float ash=bell(dist*31.)*(.37+.63*lane);
    if(night>.5){
     vec3 shade=vec3(.003,.012,.042)+.059*body+.063*sea;
     shade+=vec3(.043,.116,.23)*(ash+.14*fracture);
     body=mix(shade,body,lit)+vec3(.24,.56,.93)*seam;
    }else{
     vec3 shade=vec3(1.)-vec3(.64,.46,.26)*(.025+.043*foam+.154*ash+.042*fracture);
     shade+=.014*grain;
     body=mix(shade,body,lit)-vec3(.15,.063,.00)*seam;
    }
   }
   color=mix(color,body,edge);
  }
 }
 // A train of reflected fragments. The farther from the contact line the longer the memory.
 if(depth>-.15){
  float y=max(0.,depth);
  float perspective=1./(.19+y);
  float wake=fb(vec2(p.x*.62+film*.33,perspective*1.56+.75*film));
  float wave=fb(vec2(p.x*1.09+.42*wake,perspective*5.5+film*.51));
  float vel=fb(vec2(p.x*4.5,perspective*12.+film));
  float salt=fb(vec2(p.x*2.6,wave+.2*age));
  float front=depth+.027*(wave-.5)+.065*(wake-.5)+.008*grain+.012*slip;
  float z=(.46+wake*.78)*(1.+.21*air);
  float chisel=(row-.5)*.52+(rip-.5)*.14+step(.85,lane)*(.48-packet);
  float dx=preEcho*(lane-.43)*1.05+(wave-.5)*1.53+(wake-.5)*.87+.6*chisel;
  float coord=p.x-ghost.x+(.27+y*.81)*dx+slip*2.;
  float reflection=1.-smoothstep(.06,1.14,abs(coord)*(.96+.45*y));
  float mirrorLight=1.;
  if(partialMoon){
   // Fragment the same terminator in the wake, retaining the original waterline.
   vec2 mirrorUV=vec2(coord*(1.+.19*y),clamp(cut-ghost.y-1.49*y+.17*(vel-.5),-.99,.99));
   float limb=moonChord(mirrorUV);
   float coverage=1.-smoothstep(.75,1.26,length(mirrorUV));
   float reflected=smoothstep(-.17,.14,limb+.24*(wave-.5));
   mirrorLight=mix(.16+.84*reflected*coverage,1.,bell(y*20.));
   reflection*=.12+.88*mirrorLight;
   reflection+=.8*coverage*reflected*bell(limb*3.4);
  }
  float reach=1.-smoothstep(.04,.56+.96*z+.37*env,depth);
  float width=1.-smoothstep(.78,2.72+.39*lane,abs(p.x)+chisel+y*1.45+.17*(1.-env));
  float band=spect(p.x*.199+.54,clamp(y*.82,.02,.96));
  float furrow=abs(sin(78.*perspective+.6*wave));
  float sheet=(wave*.51+.33*wake+.15*vel+.17*row+.16*grain+.145*band);
  float crackle=step(.899,rip)*step(.51,lane);
  float fluid=smoothstep(.41,.78,sheet)*(.7+.34*vel);
  float gate=width*reach;
  float solid=gate*(fluid+.62*reflection+.24*(1.-smoothstep(.08,.45,y)));
  solid*=1.-smoothstep(.74,1.38,y-.21*wave);
  float wash=smoothstep(min(.49,.06+.17*y),.56,solid+.16*chisel+.14*grain);
  wash*=smoothstep(-.019,.005,front)*smoothstep(.01,.13,width);
  wash+=gate*step(.71,rip)*step(.64,wave)*.4*smoothstep(-.043,.0,front);
  float far=bell(front*18.)*(1.-smoothstep(.53,3.57,abs(p.x)+.28*chisel));
  float glint=smoothstep(.64,.87,sheet)*(.59+.71*reflection)+.23*crackle;
  glint+=.22*step(.85,furrow)*band;
  float penumbra=wing(coord*(.91+.53*y),2.2);
  if(partialMoon){
   wash*=.22+.78*mirrorLight;
   glint*=.23+.77*mirrorLight;
   penumbra=mix(.12*penumbra,.65+.53*penumbra,mirrorLight);
  }
  float strobe=spect(soundings.x+abs(coord)*.012,min(1.,.13+y*.8));
  float needleLine=bell(abs(p.x+slip*2.4-ghost.x)/(strobe*.045+.002));
  float resonant=soundings.y*(strobe*.81+.32*reflection)*needleLine;
  vec3 seaInk=vec3(.005,.039,.111)+vec3(.013,.195,.37)*fluid;
  seaInk+=vec3(.085,.32,.53)*reflection*glint+.044*grain;
  seaInk+=vec3(.47,.61,.72)*glint*glint*penumbra;
  seaInk*=.72+.48*row;
  seaInk+=vec3(.47,.82,1.)*resonant;
  float cutLine=bell(depth*radius*.68);
  float overtone=bell((depth-.069-.33*beat.w+.025*wave)*39.)*z*(.39+.57*row);
  overtone*=beat.z*(.28+.92*reflection)*width;
  seaInk+=vec3(.19,.37,.59)*overtone;
  float glaze=.41*bell(front*119.)+.23*cutLine;
  if(night<.5){
   color=mix(color,seaInk,clamp(wash+far*.18+glaze*width,.0,1.));
   color=mix(color,vec3(.013,.15,.35),cutLine*(.63+.18*row)*(1.-smoothstep(2.12,3.68,abs(p.x))));
  }else{
   vec3 deep=vec3(.003,.02,.053)+vec3(.021,.107,.235)*fluid;
   deep+=vec3(.013,.136,.39)*(glint+.19*wave)*(.75+crackle);
   deep+=vec3(.065,.3,.52)*penumbra*(.13+fluid);
   deep+=vec3(.51,.82,1.)*penumbra*(.22+glint)*glint;
   deep*=.48+.52*mirrorLight;
   deep+=vec3(.48,.81,1.)*(glaze+.15*far);
   deep+=vec3(.39,.76,1.)*resonant*1.75;
   deep+=vec3(.22,.57,.87)*overtone;
   float falloff=exp(-max(0.,front)*1.6);
   color=mix(color,deep*falloff+vec3(.003,.012,.034),smoothstep(-.01,.015,front));
   color+=vec3(.07,.2,.48)*cutLine;
  }
 }
 if(haunt>.018&&depth>0.&&depth<.81){
  vec2 letter=vec2(.5+(p.x-ghost.x)*.439,.5-(depth-.359)*1.42);
  letter.x+=slip*.44+.112*(1.-haunt)*(rip-.58)+.016*sin(depth*115.+age*.9);
  letter.y+=.03*(row-.5);
  float script=texture(inscription,letter).r*step(.004,letter.x)*step(letter.x,.994);
  float emulsion=haunt*script*(.47+.52*row)*(.74+.26*lane)*step(.104,rip);
  color=mix(color,(night>.5||color.g<.33)?vec3(.64,.88,1.):vec3(.011,.096,.23),emulsion);
 }
 if(night>.5)color+=vec3(.038,.068,.105)*grain;
 return color;
}

// Only the edge of the missing print persists in the reading space.
// Position is offset in units of page width. Circular distance uses physical pixels.
vec3 latent(vec3 water,vec2 screen,float noise){
 float age=lensPhase.y;
 float turn=lensPhase.z;
 float slide=.039*sin(lensPhase.w*.54);
 float room=floor(channel);
 bool contact=room>3.5;
 float shape=min(size.x,size.y);
 vec2 centre=room<1.5?vec2(.08,.54):room<2.5?vec2(1.02,.37):room<3.5?vec2(.035,.65):vec2(.5,.477);
 centre.x+=.039*gaze.z+.064*clamp(channel-turn,-1.,1.);
 centre.y+=.018*gaze.w-slide;
 float r=contact?.35:.53;
 vec2 p=(screen-centre)*size/shape;
 float line=hash(vec2(floor(screen.y*size.y*.58),7.));
 float slice=h(floor(screen.y*size.y*.124)+4.);
 float cell=h(floor(screen.y*41.));
 float grain=noise-.5;
 float miss=smoothstep(.74,.96,slice)*(.4+.6*lensPhase.x);
 float dd=fb(p*3.7+vec2(.009*age,.32*channel));
 float angle=atan(p.y,p.x);
 float index=fract(angle*.15915+.5+channel*.13);
 float contour=spect(index,.24+.14*sin(angle*3.));
 vec2 q=p;
 q.x+=miss*(line-.53)*.04;
 float rad=length(q)/r;
 float dist=rad-1.+.0037*(line-.5)+.009*(dd-.5);
 float envelope=.67+.255*sin(angle*3.1+channel*2.4+.24*age);
 float atmosphere=fb(vec2(.3*age*.06+angle,dist*.67));
 float erode=smoothstep(.17,.69,.53*atmosphere+.24*dd+.42*contour+.18*line);
 float dissolve=(.44+.63*grain)*erode;
 float needle=bell(dist*shape*.42);
 float crackle=step(.38,h(floor(index*637.)))*step(.33,line);
 float imprint=bell((dist+.042+.02*dd)*shape*.59);
 float duplicate=bell((length(p-.016*gaze.xy)/r-1.057)*shape*.5);
 float edge=needle*(.21+.82*crackle)*erode+imprint*.51*crackle+duplicate*.33*crackle;
 float lace=1.-smoothstep(.035,.16,abs(fract((dist+.038*dd)*82.)-.5));
 float coal=bell(dist*4.7);
 float scatter=step(.82,noise)*dd*.6+lace*.53;
 float light=(edge+coal*dissolve*(.36+scatter)+.53*dissolve*bell(dist*19.))*envelope;
 float atten=contact?1.:smoothstep(.05,.46,abs(screen.x-.5))*.82+.18;
 water*=.84+.14*atten;
 water*=1.-.39*(1.-smoothstep(.83,1.,rad));
 vec3 frost=vec3(.185,.486,.89)*(.58+.33*contour+.17*soundings.z+.29*beat.z);
 water+=frost*light*atten*(contact?1.05:.77);
 // Very narrow radial samples from a rotating band of the spectrum.
 if(abs(dist)<.17){
  float loud=spect(index,clamp(.45+4.*dist,.04,.97));
  float cut=1.-smoothstep(.1,.41,abs(fract(index*694.)-.5));
  water+=vec3(.135,.45,.88)*cut*loud*loud*bell(dist*20.)*erode*atten*.66;
 }
 return min(water,vec3(.19,.365,.531));
}
`;

// One indexed surface. Vertices are time-frequency samples of the selected recording.
function reliefPrint(){
 const canvas=document.createElement('canvas');
 canvas.className='spectral-plate';canvas.setAttribute('aria-hidden','true');
 const gl=canvas.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:true,depth:true,powerPreference:'low-power'});
 if(!gl)return null;
 const prog=gl.createProgram();
 function shader(type,src){
  const s=gl.createShader(type);gl.shaderSource(s,'#version 300 es\nprecision highp float;\n'+src);
  gl.compileShader(s);
  if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
  gl.attachShader(prog,s);
 }
 shader(gl.VERTEX_SHADER,`
 uniform sampler2D oldMap,newMap;
 uniform vec4 motion;
 uniform float mirror;
 out vec3 spec;
 float sampleAt(vec2 p){
   float a=texture(oldMap,p).r, b=texture(newMap,p).r;
   return mix(a,b,smoothstep(p.x*.45,p.x*.45+.55,motion.x));
 }
 void main(){
  int u=gl_VertexID % 384,v=gl_VertexID/384;
  vec2 uv=vec2(float(u)/383.,float(v)/55.);
  vec2 loc=(vec2(float(u),float(v))+.5)/vec2(384.,56.);
  float e=sampleAt(loc)*.56+.22*(sampleAt(loc-vec2(.0045,0.))+sampleAt(loc+vec2(.0045,0.)));
  float sy=sin(uv.y*3.14159265);
  float taper=pow(max(0.,sin(uv.x*3.14159265)),.27)*(.82+.18*sy);
  float x=(uv.x-.5)*1.58;
  float z=(uv.y-.5)*1.09;
  float pitch=motion.z,yaw=motion.y;
  float width=cos(yaw)*x-sin(yaw)*z;
  float depth=cos(yaw)*z+sin(yaw)*x;
  float y=pow(max(0.,e),1.28)*1.025*taper+.017+.035*sin(6.*x+z)*sy;
  vec3 d=vec3(width,y*mirror,depth);
  float distance=3.55-(d.z*cos(pitch)+d.y*sin(pitch));
  float scale=3.39/distance;
  vec2 p=vec2(d.x,1.38*(d.y*cos(pitch)-d.z*sin(pitch)))*scale;
  p.y-=.264;
  if(mirror<0.)p.y+=1.03*y*scale;
  gl_Position=vec4(p,clamp((distance-3.56)*.67,-.97,.97),1.);
  spec=vec3(uv,e*taper);
 }
`);
 shader(gl.FRAGMENT_SHADER,`
 in vec3 spec;
 uniform vec2 transport;
 uniform float mirror;
 out vec4 frag;
 float grain(vec2 p){vec3 q=fract(p.xyx*vec3(.131,.108,.146));q+=dot(q,q.yzx+19.19);return fract((q.x+q.y)*q.z);}
 void main(){
  vec2 pos=spec.xy*vec2(383.,55.);
  vec2 cell=abs(fract(pos+.5)-.5);
  vec2 line=cell/max(fwidth(pos),vec2(.001));
  float ridge=1.-smoothstep(.15,1.46,line.y);
  float tooth=1.-smoothstep(.16,.91,line.x);
  float salt=grain(floor(pos+.5));
  float shine=grain(gl_FragCoord.xy);
  float edge=smoothstep(0.,.1,spec.x)*(1.-smoothstep(.9,1.,spec.x));
  float air=smoothstep(.00,.28,spec.z);
  float intensity=pow(spec.z+.025,1.28);
  float mono=spec.x*.57+.43*spec.y;
  vec3 base=mix(vec3(.035,.224,.534),vec3(.18,.67,1.),mono);
  vec3 pearl=mix(vec3(.19,.63,1.),vec3(.89,1.,1.),smoothstep(.15,.69,spec.z));
  float spar=step(.865,salt)*tooth*ridge;
  vec3 ink=mix(base,pearl,intensity*.84+.21);
  float energy=(ridge*(.82+.49*salt)+.147*tooth+.08*shine)*(.29+.6*air+.47*intensity);
  vec3 c=ink*energy+pearl*spar*.62;
  float diff=abs(spec.x-transport.x);
  float pulse=exp(-diff*94.)*.76+exp(-diff*397.)*.83;
  c+=transport.y*vec3(.72,.87,1.)*pulse*(.28+ridge*.76+intensity*.57);
  c+=vec3(.28,.6,.94)*exp(-abs(spec.x-.26-spec.y*.47)*26.)*.37*air;
  float fade=(.31+.69*edge)*(.27+.73*smoothstep(.0,.19,spec.y));
  float alpha=(.32+.47*ridge+.21*air)*fade;
  if(mirror<0.){
   float slit=grain(vec2(floor(gl_FragCoord.y),.23));
   alpha*=.71*slit;
   c*=slit*.57;
  }
  frag=vec4(c*fade,alpha);
 }
`);
 gl.linkProgram(prog);
 if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(prog));
 gl.useProgram(prog);
 const lookup=name=>gl.getUniformLocation(prog,name);
 const tween=lookup('motion'),needle=lookup('transport'),mirror=lookup('mirror');
 const mesh=[];
 for(let z=0;z<55;z++)for(let x=0;x<383;x++){
  const n=z*384+x;mesh.push(n,n+384,n+1,n+1,n+384,n+385)
 }
 const vertices=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,vertices);
 gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(mesh),gl.STATIC_DRAW);
 const images=['oldMap','newMap'].map((name,n)=>{
  const map=gl.createTexture();
  gl.activeTexture(gl.TEXTURE0+n);gl.bindTexture(gl.TEXTURE_2D,map);
  gl.uniform1i(lookup(name),n);
  for(const kind of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,kind,gl.CLAMP_TO_EDGE);
  for(const kind of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,kind,gl.LINEAR);
  return map;
 });
 const state={p:1};
 const softened=new Map();
 function wash(key){
  if(softened.has(key))return softened.get(key);
  const src=transcript(key),data=new Uint8Array(src);
  // Preserve transients, smoothing only the drawn surface along its time axis.
  const row=new Float32Array(384);
  for(let k=0;k<56;k++){
   const at=k*384;
   for(let i=0;i<384;i++)row[i]=src[at+i];
   let a=row[0],b=row[383];
   for(let rep=0;rep<2;rep++){
    a=row[0];for(let i=0;i<384;i++)row[i]=a=a*.688+row[i]*.312;
    b=row[383];for(let i=383;i>=0;i--)row[i]=b=b*.688+row[i]*.312;
   }
   for(let i=0;i<384;i++)data[at+i]=Math.min(255,row[i]*.96+.128*src[at+i]);
  }
  const wet=data.slice();
  for(let i=0;i<data.length;i++){
   const k=Math.floor(i/384);
   data[i]=.61*wet[i]+.195*(wet[k>0?i-384:i]+wet[k<55?i+384:i])
  }
  softened.set(key,data);return data;
 }
 let recorded,printer;
 function update(i,key){
  gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,images[i]);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,384,56,0,gl.RED,gl.UNSIGNED_BYTE,wash(key));
 }
 function select(key){
  if(key!==recorded){
   printer?.kill();
   update(0,recorded||key);update(1,key);
   if(recorded&&motion&&!still){
    state.p=0;
    printer=motion.to(state,{p:1,duration:.67,ease:'power2.inOut'});
   }else state.p=1;
   recorded=key;
  }
  draw();
 }
 function draw(){
  const v=exposure;
  const width=innerWidth<=760?320:Math.min(1210,Math.floor(innerWidth*.88));
  if(canvas.width!==width){canvas.width=width;canvas.height=Math.round(width*.71);gl.viewport(0,0,width,canvas.height)}
  const yaw=-.57+v.x*.212+.064*Math.sin(.17*v.age);
  gl.uniform4f(tween,still?1:state.p,yaw,.402-v.y*.11+.035*Math.sin(.24*v.age),v.age);
  gl.uniform2f(needle,playFraction(),current===recorded?1:0);
  gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);
  gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  for(const side of [-1,1]){
   gl.uniform1f(mirror,side);
   gl.drawElements(gl.TRIANGLES,mesh.length,gl.UNSIGNED_SHORT,0);
  }
 }
 return {canvas,select,draw,changing:()=>state.p<1};
}
let printingPress;
function getPress(){
 if(printingPress===undefined){
  try{printingPress=reliefPrint()}catch(err){console.warn(err);printingPress=null}
 }
 return printingPress;
}

// The timeline is the same measurement seen from above.
const paperStrips=new Map();
function frequencyInk(context,w,h,id,at,selected){
 if(!timbres[id]||w<29)return;
 if(!paperStrips.has(id)){
  const c=document.createElement('canvas');c.width=384;c.height=56;
  const p=c.getContext('2d'),im=p.createImageData(384,56),rows=transcript(id);
  for(let j=0;j<56;j++)for(let i=0;i<384;i++){
   const b=(j*384+i)*4,amp=rows[(55-j)*384+i]/255;
   im.data[b]=48+amp*90;
   im.data[b+1]=112+amp*105;
   im.data[b+2]=230+amp*25;
   im.data[b+3]=235*amp*amp;
  }
  p.putImageData(im,0,0);
  paperStrips.set(id,c);
 }
 const strip=paperStrips.get(id),width=w-16;
 context.save();
 context.globalAlpha=selected?.64:.78;
 context.drawImage(strip,8,0,width,h*.68);
 context.scale(1,-1);
 context.globalAlpha=.24;
 context.drawImage(strip,8,-h,width,h*.47);
 if(selected&&at>0){
  context.globalAlpha=.68;context.globalCompositeOperation='lighter';
  context.drawImage(strip,0,0,384*at,56,8,-h,width*at,h*.38);
 }
 context.restore();
}
