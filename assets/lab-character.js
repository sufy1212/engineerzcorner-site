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
 'ahu':{scale:1.05,entry:[-4.6,5.4],stand:[0,3.6],parts:{damper:[-2.2,3.6],filter:[-0.8,3.6],coil:[0.7,3.6],fan:[2.1,3.6]}}
};
var cfg=SPOTS[page]||SPOTS['mv-vcb-panel'];
var reduced=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- UI ---------- */
var css=document.createElement('style');css.textContent=[
'.lab-modebar{display:flex;gap:10px;flex-wrap:wrap;margin:14px 0 10px}',
'.lab-modebar button{flex:1 1 220px;min-height:52px;border-radius:14px;border:1px solid #155e75;background:linear-gradient(145deg,#0b2239,#071527);color:#e0f2fe;font:700 16px system-ui;cursor:pointer;padding:10px 14px}',
'.lab-modebar button small{display:block;font-weight:500;font-size:12.5px;color:#7dd3fc;margin-top:2px}',
'.lab-modebar button.sel{border-color:#22d3ee;box-shadow:0 0 0 1px #22d3ee,0 8px 28px rgba(34,211,238,.25);background:linear-gradient(145deg,#0e3a5c,#082f49)}',
'.lab-enter{display:none;gap:10px;flex-wrap:wrap;align-items:center;background:linear-gradient(145deg,rgba(14,58,92,.96),rgba(4,20,38,.96));border:1px solid #22d3ee;border-radius:16px;padding:14px;margin:0 0 12px;color:#e0f2fe;box-shadow:0 12px 34px rgba(2,12,27,.35)}',
'.lab-enter.open{display:flex}.lab-enter b{width:100%;font-size:16px}.lab-enter p{width:100%;margin:0;color:#bae6fd;font-size:13.5px;line-height:1.45}',
'.lab-enter input{flex:1 1 170px;min-height:46px;border-radius:11px;border:1px solid #38bdf8;background:#04101f;color:#fff;padding:0 13px;font-size:16px}',
'.lab-enter button{min-height:46px;border-radius:11px;border:1px solid #155e75;background:#0b2239;color:#e0f2fe;font:700 15px system-ui;padding:0 16px;cursor:pointer}',
'.lab-enter button.sel{border-color:#facc15;color:#fde68a;box-shadow:0 0 0 1px #facc15}',
'.lab-enter .go{background:linear-gradient(145deg,#0891b2,#0369a1);border-color:#67e8f9;color:#fff}',
'.lab-enter .msg{width:100%;color:#fde68a;font-size:13.5px;min-height:18px}',
'@media(max-width:560px){.lab-modebar button{flex-basis:100%}.lab-enter button{flex:1}}'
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

var mode='machine',gender=localStorage.getItem('ec-lab-gender')||'male';
var nameInput=panel.querySelector('#lab-name');nameInput.value=localStorage.getItem('ec-lab-name')||'';
var msg=panel.querySelector('#lab-msg');
function setGender(g){gender=g;panel.querySelector('#lab-male').classList.toggle('sel',g==='male');panel.querySelector('#lab-female').classList.toggle('sel',g==='female');applyGender();}
panel.querySelector('#lab-male').onclick=function(){setGender('male');};
panel.querySelector('#lab-female').onclick=function(){setGender('female');};

/* ---------- Character (detailed, original graphics) ---------- */
function M(c,r,m,e){return new THREE.MeshStandardMaterial({color:c,roughness:r==null?.55:r,metalness:m||0,emissive:e||0x000000});}
function box(p,w,h,d,x,y,z,mat,rx,ry,rz){var o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);o.position.set(x,y,z);o.rotation.set(rx||0,ry||0,rz||0);o.castShadow=true;o.receiveShadow=true;p.add(o);return o;}
function cyl(p,rt,rb,h,x,y,z,mat,rx,ry,rz,seg){var o=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg||24),mat);o.position.set(x,y,z);o.rotation.set(rx||0,ry||0,rz||0);o.castShadow=true;p.add(o);return o;}
function sph(p,r,x,y,z,mat,sx,sy,sz){var o=new THREE.Mesh(new THREE.SphereGeometry(r,28,20),mat);o.position.set(x,y,z);o.scale.set(sx||1,sy||1,sz||1);o.castShadow=true;p.add(o);return o;}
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
var skin=M(0xc68863,.62),shirt=M(0x2563eb,.72),vest=M(0xf97316,.62,0,0x2a0d00),pants=M(0x1f3550,.78),
boot=M(0x171717,.5),reflect=new THREE.MeshBasicMaterial({color:0xe2e8f0}),hairMat=M(0x241611,.85),dark=M(0x111827,.5);
var hips=new THREE.Group();hips.position.y=1.02;person.add(hips);
box(hips,.52,.3,.34,0,0,0,pants);box(hips,.54,.09,.36,0,.16,0,dark); /* belt */
var torso=new THREE.Group();torso.position.y=.12;hips.add(torso);
var chest=box(torso,.62,.72,.38,0,.42,0,shirt);
box(torso,.66,.62,.42,0,.42,0,vest);box(torso,.67,.09,.43,0,.55,0,reflect);box(torso,.67,.09,.43,0,.28,0,reflect);
box(torso,.12,.6,.44,0,.42,0,reflect);
var headG=new THREE.Group();headG.position.y=1.02;torso.add(headG);
sph(headG,.27,0,0,0,skin,.92,1.05,.96);
sph(headG,.045,-.1,.03,.24,dark);sph(headG,.045,.1,.03,.24,dark);
sph(headG,.035,0,-.05,.27,skin);
var mouth=new THREE.Mesh(new THREE.TorusGeometry(.07,.013,8,20,Math.PI),M(0x7f1d1d,.6));
mouth.position.set(0,-.12,.24);mouth.rotation.z=Math.PI;headG.add(mouth);
var hair=new THREE.Group();headG.add(hair);
sph(hair,.285,0,.07,-.045,hairMat,.96,.92,.98);
var pony=cyl(hair,.075,.05,.55,0,-.18,-.3,hairMat,.5);pony.visible=false;
var helmet=new THREE.Group();helmet.position.y=.17;headG.add(helmet);
var helmMat=M(0xfacc15,.3,.05);
sph(helmet,.31,0,.02,0,helmMat,1,.72,1);cyl(helmet,.37,.37,.045,0,-.03,0,helmMat);
box(helmet,.1,.09,.5,0,.16,0,helmMat);
function arm(side){var sh=new THREE.Group();sh.position.set(.37*side,.68,0);torso.add(sh);
sph(sh,.13,0,0,0,vest);cyl(sh,.105,.09,.46,0,-.23,0,shirt);
var el=new THREE.Group();el.position.y=-.47;sh.add(el);sph(el,.095,0,0,0,shirt);
cyl(el,.085,.07,.42,0,-.21,0,skin);var hand=sph(el,.105,0,-.48,0,skin,.82,1.12,.9);
sh.rotation.z=side*.13;el.rotation.x=-.18;return{sh:sh,el:el,hand:hand};}
function leg(side){var hip=new THREE.Group();hip.position.set(.16*side,-.12,0);hips.add(hip);
cyl(hip,.135,.11,.52,0,-.26,0,pants);var knee=new THREE.Group();knee.position.y=-.52;hip.add(knee);
cyl(knee,.105,.085,.46,0,-.23,0,pants);box(knee,.17,.11,.34,0,-.5,.07,boot);
return{hip:hip,knee:knee};}
var armL=arm(-1),armR=arm(1),legL=leg(-1),legR=leg(1);
var nameTag=tagSprite(nameInput.value||'Engineer');nameTag.position.y=2.62;person.add(nameTag);
var ring=new THREE.Mesh(new THREE.RingGeometry(.42,.52,48),
new THREE.MeshBasicMaterial({color:0x22d3ee,transparent:true,opacity:.75,side:THREE.DoubleSide,depthWrite:false}));
ring.rotation.x=-Math.PI/2;ring.position.y=.025;person.add(ring);
var glow=new THREE.PointLight(0x67e8f9,.55,4.5);glow.position.set(0,2.2,.6);person.add(glow);
function applyGender(){pony.visible=gender==='female';chest.scale.x=gender==='female'?.9:1;
helmMat.color.set(gender==='female'?0xffffff:0xfacc15);hair.scale.set(gender==='female'?1.02:.96,gender==='female'?1.05:.9,1);}
setGender(gender);

/* ---------- Movement / touch animation ---------- */
var entered=false,walking=false,walkT=0,from=new THREE.Vector3(),to=new THREE.Vector3(),targetRy=Math.PI,afterWalk=null;
var reach=0,reaching=false,pointing=false,busy=false,phase=0;
function walkTo(x,z,done){from.copy(person.position);to.set(x,0,z);
var dx=x-from.x,dz=z-from.z;if(Math.hypot(dx,dz)>.05)person.rotation.y=Math.atan2(dx,dz);
walking=true;walkT=0;afterWalk=done||null;}
function touchThen(done){reaching=true;reach=0;setTimeout(function(){reaching=false;if(done)done();},reduced?60:950);}
function goOperate(done){if(!entered){if(done)done();return;}
busy=true;walkTo(cfg.stand[0],cfg.stand[1],function(){person.rotation.y=Math.PI;touchThen(function(){busy=false;if(done)done();});});}
function goPart(part){if(!entered)return;var s=cfg.parts[part]||cfg.stand;
walkTo(s[0],s[1],function(){person.rotation.y=Math.PI;pointing=true;setTimeout(function(){pointing=false;},1600);});}

panel.querySelector('#lab-go').onclick=function(){
var name=(nameInput.value||'Engineer').trim().slice(0,18)||'Engineer';
localStorage.setItem('ec-lab-name',name);localStorage.setItem('ec-lab-gender',gender);
drawTag(nameTag,name);person.visible=true;entered=true;
person.position.set(cfg.entry[0],0,cfg.entry[1]);
msg.textContent=name+' entered. Tap a part to learn, then press an operating button and watch the hand touch.';
walkTo(cfg.stand[0],cfg.stand[1],function(){person.rotation.y=Math.PI;});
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

var clock=new THREE.Clock(),t=0;
function ease(x){return x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;}
(function animate(){requestAnimationFrame(animate);var dt=Math.min(clock.getDelta(),.05);t+=dt;
if(!reduced&&auto&&Date.now()-lastTouch>6000&&L.rotate)L.rotate(dt*.12); /* idle 360 auto-rotate */
if(person.visible){
 ring.material.opacity=.5+.3*Math.sin(t*3);ring.scale.setScalar(1+.06*Math.sin(t*3));
 if(walking){walkT+=dt/(reduced?.4:2.6);var k=ease(Math.min(1,walkT));
  person.position.lerpVectors(from,to,k);phase+=dt*9;
  legL.hip.rotation.x=Math.sin(phase)*.55;legR.hip.rotation.x=-Math.sin(phase)*.55;
  legL.knee.rotation.x=Math.max(0,-Math.sin(phase))*.7;legR.knee.rotation.x=Math.max(0,Math.sin(phase))*.7;
  armL.sh.rotation.x=-Math.sin(phase)*.45;armR.sh.rotation.x=Math.sin(phase)*.45;
  hips.position.y=1.02+Math.abs(Math.sin(phase))*.05;
  if(walkT>=1){walking=false;person.rotation.y=targetRy;
   legL.hip.rotation.x=legR.hip.rotation.x=legL.knee.rotation.x=legR.knee.rotation.x=0;
   armL.sh.rotation.x=armR.sh.rotation.x=0;hips.position.y=1.02;
   if(afterWalk){var f=afterWalk;afterWalk=null;f();}}}
 else if(reaching){reach=Math.min(1,reach+dt*1.7);var r=Math.sin(reach*Math.PI);
  armR.sh.rotation.x=-1.35*r;armR.el.rotation.x=-.15*r;torso.rotation.x=.14*r;headG.rotation.x=-.08*r;}
 else if(pointing){armR.sh.rotation.x=-1.15;armR.el.rotation.x=-.05;torso.rotation.x=.06;}
 else{armR.sh.rotation.x*=.85;armR.el.rotation.x=-.18;torso.rotation.x*=.85;
  hips.position.y=1.02+Math.sin(t*1.6)*.012; /* alive idle breathing */
  armL.sh.rotation.x=Math.sin(t*1.6)*.04;}
}
})();}
})();
