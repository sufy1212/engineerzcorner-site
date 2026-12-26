/* Engineerz CorneR 3D Lab — Learn + Operate character mode.
   Adds a named male/female engineer who walks to the machine, points at
   parts while learning, and physically reaches to touch controls before
   the page's own (unchanged) operating logic runs. */
(function(){
'use strict';
var tries=0;
function ready(){return window.THREE&&window.__lab3d&&window.__lab3d.scene&&document.getElementById('stage');}
function boot(){if(ready())init();else if(++tries<80)setTimeout(boot,150);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();

function init(){
var L=window.__lab3d,stage=L.stage,scene=L.scene;
var page=(location.pathname.split('/').pop()||'').replace('.html','');
var SPOTS={
 'mv-vcb-panel':{scale:1,entry:[-3.6,4.8],stand:[0.9,2.7],parts:{relay:[-0.9,2.7],vcb:[0.2,2.7],busbar:[1.3,2.9],cable:[1.7,2.7]}},
 'rmu':{scale:1,entry:[-3.8,4.8],stand:[0,2.9],parts:{ring:[-1.5,2.9],tee:[0.4,2.9],tank:[1.6,3.1],cable:[0.9,2.9]}},
 'current-transformer':{scale:.95,entry:[-3.4,4.6],stand:[0.7,2.8],parts:{primary:[-1.2,2.9],core:[0,2.9],term:[1.1,2.8],meter:[1.9,2.8]}},
 'centrifugal-pump':{scale:1,entry:[-4.2,5],stand:[-0.6,3.2],parts:{impeller:[-1.7,3.1],volute:[-0.7,3.2],seal:[0.5,3.2],motor:[1.7,3.2]}},
 'ahu':{scale:1.05,entry:[-4.6,5.4],stand:[0,3.6],parts:{damper:[-2.2,3.6],filter:[-0.8,3.6],coil:[0.7,3.6],fan:[2.1,3.6]}},
 'solar-inverter':{scale:1,entry:[-4.8,5.6],stand:[0.7,3.5],parts:{panels:[-2.9,3.7],mppt:[-0.2,3.5],inverter:[1.0,3.5],grid:[3.1,3.5]}},
 'cable-glands':{scale:.95,entry:[-4.8,5.4],stand:[0,3.5],parts:{locknut:[-3.6,3.5],earth:[-3.1,3.5],oring:[-2.6,3.5],body:[-1.9,3.5],armour:[-1.1,3.5],clamp:[-0.5,3.5],seal:[0.4,3.5],nut:[1.2,3.5],shroud:[2.0,3.5],cable:[2.9,3.5]}},
 'transformer':{scale:1,entry:[-5.0,5.8],stand:[0,3.9],parts:{core:[-1.1,3.9],bushings:[0,4.1],conservator:[-2.4,4.1],breather:[-3.5,3.9],radiators:[2.5,3.9],tap:[1.4,3.9]}},
 'induction-motor':{scale:1,entry:[-5.0,5.8],stand:[0.4,3.9],parts:{stator:[-1.4,3.9],rotor:[0.5,3.9],fan:[-3.4,3.9],terminal:[-1.2,4.1],starter:[-3.9,4.1],overload:[-3.2,4.1]}},
 'mcc-panel':{scale:1,entry:[-5.6,6.2],stand:[0.1,4.6],parts:{incomer:[-4.25,4.6],busbar:[0.1,4.8],bucket:[0.05,4.6],starter:[0.05,4.6],earth:[-4.9,4.6],cable:[0.05,4.4]}}
};
var cfg=SPOTS[page]||SPOTS['mv-vcb-panel'];
var reduced=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- UI ---------- */
var css=document.createElement('style');css.textContent=[
'.lab-modebar{display:flex;gap:10px;flex-wrap:wrap;margin:14px 0 10px}.lab-modebar *,.lab-enter *{box-sizing:border-box;min-width:0}',
'.lab-modebar button{flex:1 1 220px;min-height:52px;border-radius:14px;border:1px solid #155e75;background:linear-gradient(145deg,#0b2239,#071527);color:#e0f2fe;font:700 16px system-ui;cursor:pointer;padding:10px 14px;overflow-wrap:anywhere;line-height:1.3}',
'.lab-modebar button small{display:block;font-weight:500;font-size:12.5px;color:#7dd3fc;margin-top:2px}',
'.lab-modebar button.sel{border-color:#22d3ee;box-shadow:0 0 0 1px #22d3ee,0 8px 28px rgba(34,211,238,.25);background:linear-gradient(145deg,#0e3a5c,#082f49)}',
'.lab-enter{display:none;gap:10px;flex-wrap:wrap;align-items:center;background:linear-gradient(145deg,rgba(14,58,92,.96),rgba(4,20,38,.96));border:1px solid #22d3ee;border-radius:16px;padding:14px;margin:0 0 12px;color:#e0f2fe;box-shadow:0 12px 34px rgba(2,12,27,.35)}',
'.lab-enter.open{display:flex}.lab-enter b{width:100%;font-size:16px}.lab-enter p{width:100%;margin:0;color:#bae6fd;font-size:13.5px;line-height:1.45}',
'.lab-enter input{flex:1 1 170px;min-width:0;min-height:46px;border-radius:11px;border:1px solid #38bdf8;background:#04101f;color:#fff;padding:0 13px;font-size:16px}',
'.lab-enter button{min-height:46px;border-radius:11px;border:1px solid #155e75;background:#0b2239;color:#e0f2fe;font:700 15px system-ui;padding:0 16px;cursor:pointer}',
'.lab-enter button.sel{border-color:#facc15;color:#fde68a;box-shadow:0 0 0 1px #facc15}',
'.lab-enter .go{background:linear-gradient(145deg,#0891b2,#0369a1);border-color:#67e8f9;color:#fff}',
'.lab-enter .msg{width:100%;color:#fde68a;font-size:13.5px;min-height:18px}',
'@media(max-width:560px){.lab-modebar button{flex-basis:100%;font-size:15px}.lab-enter{padding:12px}.lab-enter input{flex-basis:100%}.lab-enter button{flex:1 1 30%;padding:0 8px;font-size:14px;overflow-wrap:anywhere}}'
].join('');document.head.appendChild(css);

var sim=document.querySelector('.lab-sim');if(!sim)return;
var bar=document.createElement('div');bar.className='lab-modebar';bar.setAttribute('role','group');bar.setAttribute('aria-label','3D view mode');
bar.innerHTML='<button type="button" id="lab-mode-machine" class="sel">🗄️ Machine View<small>Full machine · labels · 360° drag &amp; zoom</small></button>'+
'<button type="button" id="lab-mode-inside">👷 Learn + Operate — I Am Inside<small>Your engineer enters, learns parts, touches controls</small></button>';
var panel=document.createElement('div');panel.className='lab-enter';panel.id='lab-enter';
panel.innerHTML='<b>Enter the 3D Lab</b><p>1) Write your name and choose male or female. 2) Tap a part button below — your engineer walks there and points while you read. 3) Press an operating button — your engineer touches the machine first, then the real logic runs. Wrong steps are still blocked.</p>'+
'<input id="lab-name" maxlength="18" placeholder="Your name" autocomplete="name" aria-label="Your name">'+
'<button type="button" id="lab-male" class="sel">👷 Male</button><button type="button" id="lab-female">👷‍♀️ Female</button>'+
'<button type="button" class="go" id="lab-go">Enter 3D →</button><div class="msg" id="lab-msg" role="status"></div>';
sim.parentNode.insertBefore(bar,sim);sim.parentNode.insertBefore(panel,sim);


/* ---------- Label de-overlap: labels/HUD never sit on each other ----------
   Page code sets each label's anchor left/top every frame; this pass only
   adds a smoothed translate offset, pushing overlapping labels apart
   (mostly vertically into staggered rows) and clamping inside the stage. */
(function(){
 var box=document.getElementById('labels');if(!box)return;
 var state=new WeakMap();
 function frame(){
  requestAnimationFrame(frame);
  if(document.hidden)return;
  var W=stage.clientWidth,H=stage.clientHeight;if(!W||!H)return;
  var items=[];
  for(var i=0;i<box.children.length;i++){var e=box.children[i];
   if(e.style.display==='none'||!e.offsetWidth)continue;
   var ax=parseFloat(e.style.left),ay=parseFloat(e.style.top);
   if(!isFinite(ax)||!isFinite(ay))continue;
   var w=e.offsetWidth,h=e.offsetHeight;
   /* anchor rect: CSS translate(-50%,-135%) */
   items.push({e:e,w:w,h:h,x:Math.max(4,Math.min(W-w-4,ax-w/2)),y:Math.max(4,Math.min(H-h-4,ay-h*1.35)),ax:ax,ay:ay});
  }
  if(items.length<2)return;
  items.sort(function(a,b){return a.x-b.x||a.y-b.y;});
  for(var it=0;it<40;it++){
   var moved=false;
   for(var a=0;a<items.length;a++)for(var b=a+1;b<items.length;b++){
    var A=items[a],B=items[b];
    var ox=Math.min(A.x+A.w,B.x+B.w)-Math.max(A.x,B.x);
    var oy=Math.min(A.y+A.h,B.y+B.h)-Math.max(A.y,B.y);
    if(ox<=2||oy<=2)continue;
    moved=true;
    /* push apart along the smaller overlap; prefer vertical rows */
    if(oy<=ox+14){
     var dir=(B.y+B.h/2)>=(A.y+A.h/2)?1:-1,push=(oy+4)/2;
     A.y-=dir*push;B.y+=dir*push;
    }else{
     var dirx=(B.x+B.w/2)>=(A.x+A.w/2)?1:-1,pushx=(ox+4)/2;
     A.x-=dirx*pushx;B.x+=dirx*pushx;
    }
    A.x=Math.max(4,Math.min(W-A.w-4,A.x));B.x=Math.max(4,Math.min(W-B.w-4,B.x));
    A.y=Math.max(4,Math.min(H-A.h-4,A.y));B.y=Math.max(4,Math.min(H-B.h-4,B.y));
   }
   if(!moved)break;
  }
  items.forEach(function(it){
   var dx=(it.x+it.w/2)-it.ax, dy=(it.y+it.h*1.35)-it.ay;
   var prev=state.get(it.e)||{dx:0,dy:0};
   prev.dx+=(dx-prev.dx)*.35;prev.dy+=(dy-prev.dy)*.35;
   state.set(it.e,prev);
   it.e.style.transform='translate(calc(-50% + '+prev.dx.toFixed(1)+'px),calc(-135% + '+prev.dy.toFixed(1)+'px))';
  });
 }
 requestAnimationFrame(frame);
})();

var mode='machine',gender=localStorage.getItem('ec-lab-gender')||'male';
var nameInput=panel.querySelector('#lab-name');nameInput.value=localStorage.getItem('ec-lab-name')||'';
var msg=panel.querySelector('#lab-msg');
function setGender(g){gender=g;panel.querySelector('#lab-male').classList.toggle('sel',g==='male');panel.querySelector('#lab-female').classList.toggle('sel',g==='female');applyGender();}
panel.querySelector('#lab-male').onclick=function(){setGender('male');};
panel.querySelector('#lab-female').onclick=function(){setGender('female');};

/* ---------- Character (detailed, original graphics) ---------- */
var MOBILE=Math.min(innerWidth,innerHeight)<620||/Mobi|Android|iPhone/i.test(navigator.userAgent);
var SEG=MOBILE?14:24,SEG2=MOBILE?10:18;
if(L.renderer){L.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,MOBILE?1.5:2));
 if(THREE.PCFSoftShadowMap)L.renderer.shadowMap.type=THREE.PCFSoftShadowMap;
 L.renderer.toneMappingExposure=Math.max(L.renderer.toneMappingExposure||1,1.08);}
function fabricTex(base,weave){var c=document.createElement('canvas');c.width=c.height=128;var g=c.getContext('2d');
g.fillStyle=base;g.fillRect(0,0,128,128);g.strokeStyle=weave;g.globalAlpha=.35;g.lineWidth=1;
for(var i=0;i<128;i+=4){g.beginPath();g.moveTo(i,0);g.lineTo(i,128);g.stroke();g.beginPath();g.moveTo(0,i);g.lineTo(128,i);g.stroke();}
g.globalAlpha=.12;for(var j=0;j<700;j++){g.fillStyle=Math.random()>.5?'#fff':'#000';g.fillRect(Math.random()*128,Math.random()*128,1.4,1.4);}
var t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(3,3);return t;}
function M(c,r,m,e,map){var o=new THREE.MeshStandardMaterial({color:c,roughness:r==null?.55:r,metalness:m||0,emissive:e||0x000000});
if(map){o.map=map;}o.envMapIntensity=.55;return o;}
function box(p,w,h,d,x,y,z,mat,rx,ry,rz){var o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);o.position.set(x,y,z);o.rotation.set(rx||0,ry||0,rz||0);o.castShadow=true;o.receiveShadow=true;p.add(o);return o;}
function cyl(p,rt,rb,h,x,y,z,mat,rx,ry,rz,seg){var o=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg||SEG),mat);o.position.set(x,y,z);o.rotation.set(rx||0,ry||0,rz||0);o.castShadow=true;p.add(o);return o;}
function sph(p,r,x,y,z,mat,sx,sy,sz){var o=new THREE.Mesh(new THREE.SphereGeometry(r,SEG,SEG2),mat);o.position.set(x,y,z);o.scale.set(sx||1,sy||1,sz||1);o.castShadow=true;p.add(o);return o;}
function tagSprite(text){var c=document.createElement('canvas');c.width=512;c.height=128;var s=new THREE.Sprite(new THREE.SpriteMaterial({transparent:true,depthWrite:false}));
s.scale.set(1.35,.34,1);s.userData.canvas=c;drawTag(s,text);return s;}
function drawTag(s,text){var c=s.userData.canvas,g=c.getContext('2d');g.clearRect(0,0,512,128);
g.fillStyle='rgba(2,20,38,.88)';g.strokeStyle='#facc15';g.lineWidth=5;
g.beginPath();var x=56,y=18,w=400,h=92,r=26;g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();g.fill();g.stroke();
g.fillStyle='#fff';g.font='700 46px system-ui';g.textAlign='center';g.textBaseline='middle';
g.fillText((text||'Engineer').slice(0,18),256,66);
var t=new THREE.CanvasTexture(c);if(s.material.map)s.material.map.dispose();s.material.map=t;s.material.needsUpdate=true;}


var person=new THREE.Group();person.visible=false;person.scale.setScalar(cfg.scale);
person.position.set(cfg.entry[0],0,cfg.entry[1]);person.rotation.y=.5;scene.add(person);
/* Materials: woven fabrics, matte skin, glossy helmet, metallic reflective tape */
var skin=M(0xc98a64,.58,0,0,fabricTex('#c98a64','#a96f4c')),
shirt=M(0x2456a6,.82,0,0,fabricTex('#2456a6','#173a73')),
vest=M(0xff7a1a,.68,0,0x2a0d00,fabricTex('#ff7a1a','#c65308')),
pants=M(0x22364f,.86,0,0,fabricTex('#22364f','#14243a')),
boot=M(0x1a1a1c,.42,.08),sole=M(0x0c0c0e,.9),
reflect=M(0xdbe7f3,.22,.85,0x222a33),hairMat=M(0x241611,.88),dark=M(0x111827,.45),
glove=M(0x374151,.8,0,0,fabricTex('#374151','#1f2937')),
white=M(0xffffff,.35),iris=M(0x3b2314,.25),lip=M(0x9a4a42,.55),
glass=new THREE.MeshPhysicalMaterial?new THREE.MeshPhysicalMaterial({color:0xbfe9ff,transparent:true,opacity:.22,roughness:.08,metalness:0}):
new THREE.MeshStandardMaterial({color:0xbfe9ff,transparent:true,opacity:.22,roughness:.08});
/* Soft contact shadow (grounds the character even where scene shadows are soft) */
(function(){var c=document.createElement('canvas');c.width=c.height=256;var g=c.getContext('2d');
var gr=g.createRadialGradient(128,128,8,128,128,124);gr.addColorStop(0,'rgba(0,0,0,.52)');gr.addColorStop(.62,'rgba(0,0,0,.28)');gr.addColorStop(1,'rgba(0,0,0,0)');
g.fillStyle=gr;g.fillRect(0,0,256,256);var sh=new THREE.Mesh(new THREE.PlaneGeometry(1.25,1.05),
new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false}));
sh.rotation.x=-Math.PI/2;sh.position.y=.012;person.add(sh);})();
/* Character-only rim/fill so face and PPE read in every model scene */
var rim=new THREE.PointLight(0x7dd3fc,MOBILE?.35:.5,5);rim.position.set(-1.4,2.5,-1.2);person.add(rim);
var fill=new THREE.PointLight(0xffe3c2,.32,4.5);fill.position.set(1.1,1.9,1.5);person.add(fill);

var hips=new THREE.Group();hips.position.y=.98;person.add(hips);
/* pelvis + belt + buckle */
var pelvis=cyl(hips,.255,.225,.3,0,-.02,0,pants);pelvis.scale.set(1.08,1,.72);
box(hips,.5,.085,.35,0,.13,0,dark);box(hips,.13,.07,.03,0,.13,.185,reflect);
box(hips,.16,.2,.05,-.31,-.05,.02,dark); /* tool pouch */
var torso=new THREE.Group();torso.position.y=.1;hips.add(torso);
/* tapered shirt torso (narrow waist, broad shoulders) */
var chest=cyl(torso,.315,.235,.66,0,.36,0,shirt);chest.scale.set(1.08,1,.64);
var shoulders=sph(torso,.31,0,.66,0,shirt,1.18,.52,.68);
/* hi-vis vest: back/side shell + two open front panels, silver bands, zip gap */
var vestShell=new THREE.Mesh(new THREE.CylinderGeometry(.335,.26,.6,SEG,1,true,Math.PI*.62,Math.PI*1.55),vest);
vestShell.position.y=.36;vestShell.scale.set(1.08,1,.66);vestShell.castShadow=true;vestShell.material.side=THREE.DoubleSide;torso.add(vestShell);
[-1,1].forEach(function(sd){
 var panel=box(torso,.24,.58,.045,.155*sd,.36,.185,vest,0,sd*-.18,sd*.03);
 box(torso,.245,.075,.055,.155*sd,.5,.19,reflect,0,sd*-.18,sd*.03);
 box(torso,.245,.075,.055,.155*sd,.2,.19,reflect,0,sd*-.18,sd*.03);
 box(torso,.13,.13,.03,.16*sd,.08,.215,vest); /* pocket */
});
var backBand=cyl(torso,.345,.345,.075,0,.5,0,reflect);backBand.scale.set(1.08,1,.67);
var backBand2=cyl(torso,.315,.315,.075,0,.2,0,reflect);backBand2.scale.set(1.08,1,.67);
box(torso,.035,.55,.02,0,.36,.215,dark); /* zip */
/* ID badge + radio */
box(torso,.11,.15,.015,-.17,.47,.235,white,0,.15,0);box(torso,.09,.035,.02,-.17,.52,.24,M(0x0891b2,.4));
box(torso,.09,.16,.06,.3,.68,.1,dark);cyl(torso,.008,.008,.22,.33,.86,.1,dark);
/* neck + head with real face */
cyl(torso,.085,.1,.16,0,.78,0,skin);
var headG=new THREE.Group();headG.position.y=.98;torso.add(headG);
sph(headG,.205,0,0,0,skin,.9,1.08,.95);
sph(headG,.13,0,-.13,.045,skin,.82,.72,.8); /* jaw/chin */
sph(headG,.045,-.185,-.01,0,skin,.45,.8,.65);sph(headG,.045,.185,-.01,0,skin,.45,.8,.65); /* ears */
var eyelids=[];
[-1,1].forEach(function(sd){
 sph(headG,.037,.072*sd,.035,.176,white,1,1.15,.55);
 sph(headG,.019,.072*sd,.035,.202,iris,1,1.15,.5);
 sph(headG,.009,.072*sd,.035,.216,dark,1,1.2,.5);
 var hl=sph(headG,.006,.066*sd,.052,.222,new THREE.MeshBasicMaterial({color:0xffffff}));
 var lid=sph(headG,.04,.072*sd,.085,.172,skin,1.05,.28,.55);eyelids.push(lid);
 box(headG,.085,.018,.02,.075*sd,.105,.19,hairMat,0,0,sd*-.12); /* brow */
 sph(headG,.035,.125*sd,-.055,.145,M(0xd99a76,.65),1,.7,.5); /* cheek */
});
var nose=sph(headG,.032,0,-.035,.2,skin,.75,1.25,.9);
var mouth=new THREE.Mesh(new THREE.TorusGeometry(.052,.011,8,20,Math.PI),lip);
mouth.position.set(0,-.105,.178);mouth.rotation.z=Math.PI;headG.add(mouth);
sph(headG,.035,0,-.145,.16,lip,1.25,.45,.6);
/* safety glasses */
[-1,1].forEach(function(sd){
 var lens=box(headG,.115,.085,.012,.075*sd,.035,.215,glass);lens.castShadow=false;
 box(headG,.12,.014,.016,.075*sd,.082,.218,dark);
 box(headG,.014,.014,.2,.145*sd,.07,.1,dark);
});
box(headG,.045,.014,.016,0,.07,.218,dark);
/* hair under helmet + female ponytail (tapered segments) */
var hair=new THREE.Group();headG.add(hair);
sph(hair,.21,0,.055,-.035,hairMat,.94,.95,.98);
var pony=new THREE.Group();pony.position.set(0,.02,-.2);hair.add(pony);
[.075,.065,.052,.038].forEach(function(r,i){sph(pony,r,0,-.14*i-.05,-.045*i,hairMat,1,1.35,1);});
pony.visible=false;
/* helmet: dome, wide brim, crown ridge, vents, badge, chin strap */
var helmet=new THREE.Group();helmet.position.y=.115;headG.add(helmet);
var helmMat=M(0xf7c948,.24,.06);
var dome=new THREE.Mesh(new THREE.SphereGeometry(.235,SEG,SEG2,0,Math.PI*2,0,Math.PI*.58),helmMat);
dome.scale.set(1,.88,1.06);dome.position.y=.015;dome.castShadow=true;helmet.add(dome);
var brim=cyl(helmet,.285,.295,.032,0,-.015,0,helmMat);brim.scale.set(1,1,1.1);
var ridge=cyl(helmet,.045,.045,.34,0,.185,0,helmMat,Math.PI/2);ridge.scale.set(1,1,.65);
[-1,1].forEach(function(sd){box(helmet,.09,.025,.05,.14*sd,.1,.16,dark,0,sd*.5,sd*.25);});
box(helmet,.1,.07,.015,0,.055,.245,white);box(helmet,.07,.02,.02,0,.055,.25,M(0x0891b2,.4));
var strap=new THREE.Mesh(new THREE.TorusGeometry(.17,.012,8,24,Math.PI),dark);
strap.position.set(0,-.16,.02);strap.rotation.set(.25,0,Math.PI);headG.add(strap);
/* ear defenders resting around neck */
var band=new THREE.Mesh(new THREE.TorusGeometry(.17,.016,8,24,Math.PI),dark);
band.position.set(0,.72,.05);band.rotation.set(.5,0,Math.PI);torso.add(band);
[-1,1].forEach(function(sd){var cup=cyl(torso,.075,.075,.055,.17*sd,.66,.12,M(0xf97316,.5),0,0,Math.PI/2);});

function hand(parent){var hg=new THREE.Group();hg.position.y=-.42;parent.add(hg);
 cyl(hg,.062,.07,.09,0,.01,0,glove); /* glove cuff */
 sph(hg,.075,0,-.075,0,glove,.9,1.15,.55); /* palm */
 var fingers=[];
 [-.045,-.016,.014,.042].forEach(function(x,i){
  var f=new THREE.Group();f.position.set(x,-.14,0);hg.add(f);
  cyl(f,.0135,.0115,.085-(i===3?.025:0),0,-.04,0,glove);sph(f,.013,0,-.085+(i===3?.025:0),0,glove);
  fingers.push(f);});
 var thumb=new THREE.Group();thumb.position.set(.07,-.07,.01);thumb.rotation.z=-.7;hg.add(thumb);
 cyl(thumb,.014,.012,.07,0,-.032,0,glove);fingers.push(thumb);
 hg.userData.fingers=fingers;return hg;}
function arm(side){var sh=new THREE.Group();sh.position.set(.36*side,.62,0);torso.add(sh);
 sph(sh,.125,0,0,0,vest,1,1.1,1); /* shoulder pad */
 cyl(sh,.095,.078,.38,0,-.19,0,shirt);
 var el=new THREE.Group();el.position.y=-.39;sh.add(el);sph(el,.078,0,0,0,shirt);
 cyl(el,.072,.06,.34,0,-.17,0,shirt);cyl(el,.066,.066,.07,0,-.33,0,reflect); /* cuff band */
 var hd=hand(el);
 sh.rotation.z=side*.14;el.rotation.x=-.22;return{sh:sh,el:el,hand:hd};}
function leg(side){var hip=new THREE.Group();hip.position.set(.145*side,-.1,0);hips.add(hip);
 cyl(hip,.125,.095,.44,0,-.22,0,pants);
 var knee=new THREE.Group();knee.position.y=-.45;hip.add(knee);
 sph(knee,.095,0,0,.035,dark,1.05,1.15,.65); /* knee pad */
 cyl(knee,.09,.07,.4,0,-.2,0,pants);
 var ank=cyl(knee,.078,.078,.06,0,-.36,0,reflect);
 var foot=new THREE.Group();foot.position.y=-.42;knee.add(foot);
 box(foot,.155,.045,.34,0,-.035,.055,sole);
 box(foot,.15,.1,.27,0,.025,.03,boot);sph(foot,.075,0,.02,.165,boot,1,.78,1); /* steel toe */
 box(foot,.16,.035,.1,0,-.055,-.09,sole); /* heel */
 return{hip:hip,knee:knee,foot:foot};}
var armL=arm(-1),armR=arm(1),legL=leg(-1),legR=leg(1);
var nameTag=tagSprite(nameInput.value||'Engineer');nameTag.position.y=2.52;person.add(nameTag);
var ring=new THREE.Mesh(new THREE.RingGeometry(.4,.5,SEG*2),
new THREE.MeshBasicMaterial({color:0x22d3ee,transparent:true,opacity:.75,side:THREE.DoubleSide,depthWrite:false}));
ring.rotation.x=-Math.PI/2;ring.position.y=.025;person.add(ring);
var glow=new THREE.PointLight(0x67e8f9,.4,4);glow.position.set(0,2.1,.6);person.add(glow);
person.traverse(function(o){if(o.isMesh){o.castShadow=true;if(o.material!==glass)o.receiveShadow=true;}});
function applyGender(){pony.visible=gender==='female';
 chest.scale.x=gender==='female'?.96:1.08;shoulders.scale.x=gender==='female'?.98:1.18;
 helmMat.color.set(gender==='female'?0xf8fafc:0xf7c948);
 hair.scale.set(gender==='female'?1.03:.96,gender==='female'?1.06:.92,1);}
setGender(gender);

/* ---------- Movement / touch animation ---------- */
var entered=false,walking=false,walkT=0,walkDur=1,from=new THREE.Vector3(),to=new THREE.Vector3(),targetRy=Math.PI,desiredRy=.5,afterWalk=null;
var reach=0,reaching=false,pointing=false,busy=false,phase=0,blinkT=2.4,blink=0;
function walkTo(x,z,done){from.copy(person.position);to.set(x,0,z);
var dx=x-from.x,dz=z-from.z,dist=Math.hypot(dx,dz);
if(dist>.05)desiredRy=Math.atan2(dx,dz);
walkDur=reduced?.35:Math.max(.75,Math.min(3.4,dist/1.25));
walking=true;walkT=0;afterWalk=done||null;}
function touchThen(done){reaching=true;reach=0;setTimeout(function(){reaching=false;if(done)done();},reduced?60:1180);}
function goOperate(done){if(!entered){if(done)done();return;}
busy=true;walkTo(cfg.stand[0],cfg.stand[1],function(){desiredRy=Math.PI;touchThen(function(){busy=false;if(done)done();});});}
function goPart(part){if(!entered)return;var s=cfg.parts[part]||cfg.stand;
walkTo(s[0],s[1],function(){desiredRy=Math.PI;pointing=true;setTimeout(function(){pointing=false;},1600);});}

panel.querySelector('#lab-go').onclick=function(){
var name=(nameInput.value||'Engineer').trim().slice(0,18)||'Engineer';
localStorage.setItem('ec-lab-name',name);localStorage.setItem('ec-lab-gender',gender);
drawTag(nameTag,name);person.visible=true;entered=true;
person.position.set(cfg.entry[0],0,cfg.entry[1]);
msg.textContent=name+' entered. Tap a part to learn, then press an operating button and watch the hand touch.';
walkTo(cfg.stand[0],cfg.stand[1],function(){desiredRy=Math.PI;});
stage.scrollIntoView({behavior:reduced?'auto':'smooth',block:'center'});};

/* Intercept operating buttons: character touches first, original logic after. */
var bypass=false;
document.addEventListener('click',function(e){
var btn=e.target.closest?e.target.closest('.lab-actions button'):null;
if(!btn||mode!=='inside'||!entered||bypass)return;
if(busy){e.preventDefault();e.stopPropagation();return;}
e.preventDefault();e.stopPropagation();
goOperate(function(){bypass=true;btn.click();bypass=false;});
},true);
/* Learn: part buttons move/point the character (original info still shows). */
document.addEventListener('click',function(e){
var btn=e.target.closest?e.target.closest('[data-part]'):null;
if(btn&&mode==='inside'&&entered)goPart(btn.getAttribute('data-part'));
});

/* ---------- Modes + 360 alive ---------- */
var lastTouch=Date.now(),auto=true;
['pointerdown','wheel','touchstart'].forEach(function(ev){stage.addEventListener(ev,function(){lastTouch=Date.now();},{passive:true});});
function setMode(m){mode=m;
bar.querySelector('#lab-mode-machine').classList.toggle('sel',m==='machine');
bar.querySelector('#lab-mode-inside').classList.toggle('sel',m==='inside');
panel.classList.toggle('open',m==='inside');
person.visible=(m==='inside'&&entered);
if(m==='inside'&&!entered)setTimeout(function(){nameInput.focus({preventScroll:true});},60);}
bar.querySelector('#lab-mode-machine').onclick=function(){setMode('machine');};
bar.querySelector('#lab-mode-inside').onclick=function(){setMode('inside');};

var clock=new THREE.Clock(),t=0,stageVisible=true;
if(window.IntersectionObserver)new IntersectionObserver(function(en){stageVisible=en[0].isIntersecting;}).observe(stage);
function ease(x){return x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;}
function smooth(x){x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);}
function damp(cur,target,lambda,dt){return cur+(target-cur)*(1-Math.exp(-lambda*dt));}
function dampAngle(cur,target,lambda,dt){var d=((target-cur+Math.PI*3)%(Math.PI*2))-Math.PI;
 return cur+d*(1-Math.exp(-lambda*dt));}
function curl(handObj,k){handObj.userData.fingers.forEach(function(f,i){f.rotation.x=-1.15*k*(i===4?.7:1);});}
(function animate(){requestAnimationFrame(animate);
 if(document.hidden||!stageVisible){clock.getDelta();return;} /* mobile battery/perf */
 var dt=Math.min(clock.getDelta(),.05);t+=dt;
 if(!reduced&&auto&&Date.now()-lastTouch>6000&&L.rotate)L.rotate(dt*.12);
 if(person.visible){
  ring.material.opacity=.5+.3*Math.sin(t*3);ring.scale.setScalar(1+.06*Math.sin(t*3));
  person.rotation.y=dampAngle(person.rotation.y,desiredRy,walking?7:4.5,dt);
  /* blinking + breathing, always alive */
  blinkT-=dt;if(blinkT<0){blink=1;blinkT=2.2+Math.random()*2.6;}
  blink=Math.max(0,blink-dt*7);var lidK=Math.sin(Math.min(1,blink)*Math.PI);
  eyelids.forEach(function(l){l.position.y=.085-.045*lidK;l.scale.y=.28+.75*lidK;});
  var breath=Math.sin(t*1.7);
  if(walking){walkT+=dt/walkDur;var k=ease(Math.min(1,walkT));
   var prevX=person.position.x,prevZ=person.position.z;
   person.position.lerpVectors(from,to,k);
   var stepDist=Math.hypot(person.position.x-prevX,person.position.z-prevZ);
   phase+=stepDist*4.6; /* stride locked to ground speed: no foot sliding */
   var sw=Math.sin(phase),sw2=Math.sin(phase+Math.PI);
   legL.hip.rotation.x=sw*.58;legR.hip.rotation.x=sw2*.58;
   legL.knee.rotation.x=Math.max(0,-sw)*.85+.06;legR.knee.rotation.x=Math.max(0,-sw2)*.85+.06;
   legL.foot.rotation.x=-sw*.28;legR.foot.rotation.x=-sw2*.28;
   armL.sh.rotation.x=sw2*.5;armR.sh.rotation.x=sw*.5;
   armL.el.rotation.x=-.35-Math.max(0,sw2)*.35;armR.el.rotation.x=-.35-Math.max(0,sw)*.35;
   curl(armL.hand,.25);curl(armR.hand,.25);
   hips.position.y=.98+Math.abs(Math.cos(phase))*.045;
   hips.rotation.z=Math.sin(phase)*.045;torso.rotation.y=Math.sin(phase)*.09;
   torso.rotation.x=.07;headG.rotation.y=-Math.sin(phase)*.06;headG.rotation.x=.03;
   if(walkT>=1){walking=false;desiredRy=targetRy;
    if(afterWalk){var f=afterWalk;afterWalk=null;f();}}}
  else if(reaching){reach=Math.min(1,reach+dt/1.18);
   /* anticipation -> reach -> touch hold -> retract */
   var r=reach<.16?-0.12*smooth(reach/.16):
         reach<.52?smooth((reach-.16)/.36):
         reach<.72?1:1-smooth((reach-.72)/.28);
   armR.sh.rotation.x=damp(armR.sh.rotation.x,-1.32*r,14,dt);
   armR.sh.rotation.z=damp(armR.sh.rotation.z,.14-.3*r,10,dt);
   armR.el.rotation.x=damp(armR.el.rotation.x,-.5+.42*r,14,dt);
   armL.sh.rotation.x=damp(armL.sh.rotation.x,.22*r,8,dt);
   torso.rotation.x=damp(torso.rotation.x,.16*r,8,dt);
   torso.rotation.y=damp(torso.rotation.y,-.14*r,8,dt);
   headG.rotation.x=damp(headG.rotation.x,-.1*r,8,dt);
   headG.rotation.y=damp(headG.rotation.y,.18*r,8,dt);
   hips.position.y=damp(hips.position.y,.98-.025*r,8,dt);
   curl(armR.hand,reach>.48&&reach<.74?.85:.15);curl(armL.hand,.2);}
  else if(pointing){
   armR.sh.rotation.x=damp(armR.sh.rotation.x,-1.18+Math.sin(t*2.2)*.035,9,dt);
   armR.el.rotation.x=damp(armR.el.rotation.x,-.08,9,dt);
   torso.rotation.x=damp(torso.rotation.x,.07,7,dt);
   headG.rotation.x=damp(headG.rotation.x,-.14,7,dt);
   curl(armR.hand,.55);}
  else{ /* idle: damped return, weight shift, glance */
   legL.hip.rotation.x=damp(legL.hip.rotation.x,.03,7,dt);
   legR.hip.rotation.x=damp(legR.hip.rotation.x,-.03,7,dt);
   legL.knee.rotation.x=damp(legL.knee.rotation.x,.05,7,dt);
   legR.knee.rotation.x=damp(legR.knee.rotation.x,.05,7,dt);
   legL.foot.rotation.x=damp(legL.foot.rotation.x,0,7,dt);
   legR.foot.rotation.x=damp(legR.foot.rotation.x,0,7,dt);
   armL.sh.rotation.x=damp(armL.sh.rotation.x,Math.sin(t*1.7)*.045,6,dt);
   armR.sh.rotation.x=damp(armR.sh.rotation.x,-Math.sin(t*1.7)*.045,6,dt);
   armL.sh.rotation.z=damp(armL.sh.rotation.z,-.14,6,dt);
   armR.sh.rotation.z=damp(armR.sh.rotation.z,.14,6,dt);
   armL.el.rotation.x=damp(armL.el.rotation.x,-.24,6,dt);
   armR.el.rotation.x=damp(armR.el.rotation.x,-.24,6,dt);
   curl(armL.hand,.18);curl(armR.hand,.18);
   hips.position.y=.98+breath*.011;hips.rotation.z=damp(hips.rotation.z,Math.sin(t*.55)*.018,4,dt);
   torso.rotation.x=damp(torso.rotation.x,breath*.012,5,dt);
   torso.rotation.y=damp(torso.rotation.y,Math.sin(t*.4)*.035,4,dt);
   chest.scale.z=.64+breath*.012;
   headG.rotation.y=damp(headG.rotation.y,Math.sin(t*.33)*.16,3.5,dt);
   headG.rotation.x=damp(headG.rotation.x,Math.sin(t*.47)*.035,3.5,dt);}
 }
})();}
})();
