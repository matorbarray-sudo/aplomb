/* Moteur partagé : scène 3D pilotée par le défilement, rendez-vous, horaires. */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calme=matchMedia('(prefers-reduced-motion:reduce)').matches;
const lerp=(a,b,t)=>a+(b-a)*t,borne=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),doux=t=>t*t*(3-2*t),alea=(a,b)=>a+Math.random()*(b-a),euro=n=>n.toLocaleString('fr-FR')+' €';
const radios=(nom,liste,rendu,choisi=0)=>liste.map((x,i)=>`<label><input type="radio" name="${nom}" id="${nom}${i}" value="${i}" ${i==choisi?'checked':''}>${rendu(x,i)}</label>`).join('');

/* Espaces insécables devant la ponctuation française */
function typo(){const w=document.createTreeWalker(document.body,4);let n;while(n=w.nextNode())if(!/SCRIPT|STYLE/.test(n.parentNode.nodeName)&&/ [:;?!€»%]|« /.test(n.data))n.data=n.data.replace(/ ([:;?!€»%])/g,'\u00a0$1').replace(/« /g,'«\u00a0')}
addEventListener('load',typo);

/* L'entreprise : valeurs d'exemple, puis entreprise.js (site livré) ou aperçu envoyé par la bibliothèque. */
const ENT={demo:true,nom:'',ville:'',adresse:'12 rue des Exemples',telephone:'01 99 00 12 34',email:'',whatsapp:'',siret:'',responsable:'',hebergeur:'',...(window.ENTREPRISE||{})};
try{const a=JSON.parse(window.name||'null');if(ENT.demo&&a?.metiers)for(const k of ['nom','ville','telephone','adresse'])if(a[k])ENT[k]=String(a[k]).slice(0,60)}catch{}
const tel=n=>'tel:'+String(n).replace(/[^\d+]/g,''),ech=t=>String(t??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');

/* Le nom géant s'ajuste à n'importe quelle longueur, sur une ou deux lignes. */
function identite(origine){
  const n=ENT.nom||origine,W=innerWidth,H=innerHeight;$$('.logo').forEach(e=>e.textContent=n);if(ENT.nom)document.title=ENT.nom+(ENT.ville?', '+ENT.ville:'');
  $$('.enseigne,.enseigneBas').forEach(e=>{if(n==origine){e.textContent=n;e.style.fontSize=e.style.marginTop='';return}
    let L=[n];if(n.length>12&&n.includes(' ')){const m=n.split(' ');let best=1e9;for(let i=1;i<m.length;i++){const a=m.slice(0,i).join(' '),b=m.slice(i).join(' '),q=Math.max(a.length,b.length);if(q<best){best=q;L=[a,b]}}}
    e.replaceChildren(...L.map(t=>{const d=document.createElement('span');d.style.cssText='display:table;margin-inline:'+(getComputedStyle(e).textAlign=='left'?'0':'auto');d.textContent=t;return d}));
    e.style.fontSize='100px';const l=Math.max(...[...e.children].map(d=>d.offsetWidth));e.style.fontSize=Math.min(W*.92/l*100,H*.52/L.length,W*.42)+'px';
    if(e.matches('.enseigne')){e.style.marginTop='';const h=e.getBoundingClientRect().top-e.closest('.scene').getBoundingClientRect().top;if(h<84)e.style.marginTop=84-h+'px'}});
  $$('[data-ent]').forEach(e=>{const v=ENT[e.dataset.ent];if(v)e.textContent=v});$$('a[data-tel]').forEach(e=>{e.href=tel(ENT.telephone);if(e.dataset.tel=='numero')e.textContent=ENT.telephone});
  const p=$('#plan');if(p)p.href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent([n,ENT.adresse,ENT.ville].filter(Boolean).join(' '))}

/* Bas de page : prestations, demande de rendez-vous, questions, horaires, contact, pied. */
function basDePage(o){
  for(const k of ['presta','faq','horaires','heures','fermes'])if(ENT[k])o[k]=ENT[k];
  const dates=[];for(let i=1;dates.length<4&&i<60;i++){const d=new Date();d.setDate(d.getDate()+i);if(!o.fermes.includes(d.getDay()))dates.push(d.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'}).replace(/ 1 /,' 1er '))}
  const auj=h=>h[2].includes(new Date().getDay());
  $('main').insertAdjacentHTML('afterend',`<section class="bande" id="rdv"><div class="tete"><h2>${o.titre}</h2><p>${o.intro}</p></div>
  <div class="presta ${o.mode}">${radios('p',o.presta,p=>`<div><h3>${ech(p[0])}</h3><p>${ech(p[1])}</p><span class="gros">${ech(p[2])}</span></div>`)}</div>
  <div class="quand"><fieldset><legend>Jour</legend><div class="choix">${radios('j',dates,d=>`<span>${d}</span>`)}</div></fieldset><fieldset><legend>Heure</legend><div class="choix">${radios('h',o.heures,d=>`<span>${ech(d)}</span>`)}</div></fieldset></div>
  <form id="demande" novalidate><label>Votre nom<input id="cNom" autocomplete="name"></label><label>Votre téléphone<input id="cTel" type="tel" autocomplete="tel"></label><label>Un mot pour nous<input id="cMot" placeholder="Facultatif"></label><button class="plein" id="valider">${o.bouton}</button></form>
  <p id="merci" role="status"></p><div id="envoi" hidden></div></section>
  <section class="bande" id="infos"><h2>${o.infos}</h2><div class="deux"><div>${o.faq.map((f,i)=>`<details ${i?'':'open'}><summary>${ech(f[0])}</summary><p>${ech(f[1])}</p></details>`).join('')}</div>
  <div class="trouver"><table><tbody>${o.horaires.map(h=>`<tr class="${auj(h)?'jour':''}"><td>${ech(h[0])}${auj(h)?', aujourd\'hui':''}</td><td>${ech(h[1])}</td></tr>`).join('')}</tbody></table>
  <address><a class="gros" data-tel="numero"></a><span><span data-ent="adresse"></span><br><span data-ent="ville"></span></span><a class="btn trait" id="plan" target="_blank" rel="noopener">Voir le plan</a></address></div></div></section>
  <footer><div><span>${ENT.demo?'Entreprise imaginée pour cette démonstration.':'© '+new Date().getFullYear()+' '+ech(ENT.nom)}</span><button id="legal">Mentions légales</button><a href="#haut">Revenir en haut</a></div><div class="gros enseigneBas" aria-hidden="true"></div></footer>
  <dialog id="mentions" aria-labelledby="tMentions"><h2 id="tMentions">Mentions légales</h2><p><b>Éditeur</b><br>${ech(ENT.nom||o.nom)}<br>${ech(ENT.adresse)} ${ech(ENT.ville)}<br>SIRET : ${ech(ENT.siret||'à compléter')}<br>Responsable de la publication : ${ech(ENT.responsable||'à compléter')}</p><p><b>Hébergeur</b><br>${ech(ENT.hebergeur||'à compléter')}</p><p><b>Vos données</b><br>Ce site ne dépose aucun cookie et n'enregistre pas le formulaire. Votre demande part de votre propre messagerie, quand vous l'envoyez.</p><button class="plein">Fermer</button></dialog>`);
  const v=n=>+$(`input[name=${n}]:checked`).value,cache=()=>{$('#merci').textContent='';$('#envoi').hidden=true};
  $('#rdv').addEventListener('input',cache);
  $('#demande').onsubmit=e=>{e.preventDefault();cache();const n=$('#cNom'),t=$('#cTel'),faux=!n.value.trim()?n:t.value.replace(/\D/g,'').length<9?t:null;[n,t].forEach(x=>x.setAttribute('aria-invalid',x==faux));
    if(faux){$('#merci').textContent=faux==n?'Il manque votre nom.':'Il manque un numéro de téléphone valide.';faux.focus();return}
    const m=$('#cMot').value.trim(),msg=`Bonjour, je suis ${n.value.trim()} (${t.value.trim()}). Je souhaite un rendez-vous : ${o.presta[v('p')][0]}, ${dates[v('j')]}, ${o.heures[v('h')]}.${m?' '+m:''}`,z=$('#envoi');z.hidden=false;
    $('#merci').textContent=ENT.demo?'Voici le message qui partirait. En démonstration, rien n\'est envoyé.':'Votre demande est prête, il reste à l\'envoyer :';
    z.innerHTML='<p id="msg"></p><div class="actions"></div>';$('#msg').textContent=msg.replace(/ :/g,'\u00a0:').replace(/(\d) (?=h|\d)/g,'$1\u00a0').replace(/h (?=\d)/g,'h\u00a0');const a=z.lastChild,lien=(txt,href)=>{const l=document.createElement('a');l.className='btn trait';l.textContent=txt;l.href=href;l.target='_blank';l.rel='noopener';a.append(l)};
    if(ENT.whatsapp)lien('Envoyer par WhatsApp','https://wa.me/'+ENT.whatsapp.replace(/\D/g,'')+'?text='+encodeURIComponent(msg));
    if(!ENT.demo){lien('Envoyer par SMS','sms:'+tel(ENT.telephone).slice(4)+'?&body='+encodeURIComponent(msg));if(ENT.email)lien('Envoyer par e-mail','mailto:'+ENT.email+'?subject='+encodeURIComponent('Demande de rendez-vous')+'&body='+encodeURIComponent(msg))}
    const c=document.createElement('button');c.className='trait';c.type='button';c.textContent='Copier le message';c.onclick=()=>navigator.clipboard.writeText(msg).then(()=>c.textContent='Message copié',()=>getSelection().selectAllChildren($('#msg')));a.append(c)};
  /* Fiche lisible par les moteurs de recherche, seulement pour une vraie entreprise */
  if(!ENT.demo){const J=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],m=document.createElement('meta');$('meta[name=description]')?.remove();m.name='description';m.content=ENT.description||`${ENT.nom}, ${ENT.metier||''} à ${ENT.ville}. ${o.presta.map(p=>p[0]).join(', ')}. Tél. ${ENT.telephone}.`;
    const l=document.createElement('script');l.type='application/ld+json';l.textContent=JSON.stringify({'@context':'https://schema.org','@type':ENT.type||'LocalBusiness',name:ENT.nom,telephone:ENT.telephone,email:ENT.email||undefined,url:location.href.split('#')[0],address:{'@type':'PostalAddress',streetAddress:ENT.adresse,addressLocality:ENT.ville},
      openingHoursSpecification:o.horaires.flatMap(h=>(String(h[1]).match(/\d+ h(?: \d+)?\s*[–à-]\s*\d+ h(?: \d+)?/g)||[]).map(x=>{const t=[...x.matchAll(/(\d+) h(?: (\d+))?/g)].map(q=>q[1].padStart(2,'0')+':'+(q[2]||'00'));return{'@type':'OpeningHoursSpecification',dayOfWeek:h[2].map(d=>J[d]),opens:t[0],closes:t[1]}}))});document.head.append(m,l)}
  $('#legal').onclick=()=>$('#mentions').showModal();$('#mentions button').onclick=()=>$('#mentions').close();
  $('nav').lastElementChild.insertAdjacentHTML('beforebegin','<button id="son" aria-pressed="false">Son coupé</button><a class="btn trait appel" data-tel="appel">Appeler</a>');$('#son').onclick=()=>Son.basculer();
  if(!ENT.demo)$$('.fictif').forEach(e=>e.remove());
  const nav=()=>$('nav').classList.toggle('fixe',scrollY>$('#rdv').offsetTop-70);addEventListener('scroll',nav,{passive:true});nav();
  const id=()=>identite(o.nom);id();addEventListener('resize',id);document.fonts?.ready.then(id);
  addEventListener('message',e=>{if(!ENT.demo||e.source!==parent||e.source===window||!e.data?.metiers)return;for(const k of ['nom','ville','telephone','adresse'])if(typeof e.data[k]=='string')ENT[k]=e.data[k].slice(0,60)||(k=='telephone'?'01 99 00 12 34':k=='adresse'?'12 rue des Exemples':'');id()})}

/* Son : tout est synthétisé, et coupé tant que le visiteur ne l'active pas. */
const Son={on:false,c:null,f:{},
  basculer(){if(!this.c){const c=this.c=new (window.AudioContext||webkitAudioContext)(),n=c.sampleRate*2,b=this.b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;this.m=c.createGain();this.m.connect(c.destination)}
    this.on=!this.on;this.c.resume();this.m.gain.setTargetAtTime(this.on?.55:0,this.c.currentTime,.05);const b=$('#son');b.textContent=this.on?'Son activé':'Son coupé';b.setAttribute('aria-pressed',this.on);if(this.on)this.note(520,780,.14,.12)},
  env(g,v,d){const t=this.c.currentTime;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d)},
  bruit(freq,d,v=.3,q=1,type='bandpass'){if(!this.on)return;const c=this.c,s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=this.b;f.type=type;f.frequency.value=freq;f.Q.value=q;this.env(g,v,d);s.connect(f).connect(g).connect(this.m);s.start(0,Math.random());s.stop(c.currentTime+d)},
  note(a,b,d,v=.2,type='sine'){if(!this.on)return;const c=this.c,o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(a,c.currentTime);o.frequency.exponentialRampToValueAtTime(b,c.currentTime+d);this.env(g,v,d);o.connect(g).connect(this.m);o.start();o.stop(c.currentTime+d)},
  /* son continu : volume à zéro pour l'éteindre */
  fond(nom,v,freq,type){if(!this.c)return;let x=this.f[nom];const c=this.c;if(!x){if(!v)return;x=this.f[nom]={g:c.createGain(),f:c.createBiquadFilter()};x.g.gain.value=0;x.f.type='lowpass';if(type){x.s=c.createOscillator();x.s.type=type}else{x.s=c.createBufferSource();x.s.buffer=this.b;x.s.loop=true}x.s.connect(x.f).connect(x.g).connect(this.m);x.s.start()}
    x.g.gain.setTargetAtTime(v,c.currentTime,.06);if(type){x.s.frequency.setTargetAtTime(freq,c.currentTime,.05);x.f.frequency.value=freq*7}else x.f.frequency.setTargetAtTime(freq,c.currentTime,.05)}};
addEventListener('visibilitychange',()=>{if(Son.c)document.hidden?Son.c.suspend():Son.on&&Son.c.resume()});

/* Minuteur de défilement : interpole les poses [section, avancement, valeurs]. */
function Defilement(base,liste,couleur){
  const noms=Object.keys(base),reps=liste.map(([s,p,q])=>({s,p,m:{},...base,...q,fond:couleur(q.fond)})),secs=$$('.scene'),cible={},cur={},d={cible,cur,noms,pos:0,limite:1e9,petit:false,W:1,H:1};let Y=[];
  d.mesure=()=>{d.W=innerWidth;d.H=innerHeight;d.petit=d.W/d.H<.85;Y=reps.map(k=>{const e=secs[k.s];return e.offsetTop+k.p*Math.max(0,e.offsetHeight-d.H)});d.limite=$('#rdv')?.offsetTop??1e9};
  const serre=()=>borne((d.W/d.H-.85)/.75,.5,1),val=(k,n)=>d.petit&&n in k.m?k.m[n]:!d.petit&&n=='x'?k.x*serre():!d.petit&&n=='e'?k.e*lerp(.72,1,(serre()-.5)/.5):k[n];
  d.lire=()=>{let i=0;while(i<reps.length-1&&scrollY>=Y[i+1])i++;const a=reps[i],b=reps[Math.min(i+1,reps.length-1)],t=a==b?0:doux(borne((scrollY-Y[i])/(Y[i+1]-Y[i]||1)));
    noms.forEach(n=>cible[n]=lerp(val(a,n),val(b,n),t));d.pos=lerp(a.s,b.s,t);
    const f=a.fond.map((v,j)=>Math.round(lerp(v,b.fond[j],t)));document.body.style.backgroundColor=`rgb(${f})`;document.documentElement.style.setProperty('--fg',(t<.5?a:b).cl?'var(--clair,#fff)':'var(--ink)')};
  d.suivre=dt=>{const k=calme?1:1-Math.exp(-dt*8);noms.forEach(n=>cur[n]=lerp(cur[n]??cible[n],cible[n],k));return k};
  addEventListener('resize',d.mesure);new ResizeObserver(d.mesure).observe($('main'));d.mesure();d.lire();d.suivre(0);Object.assign(cur,cible);return d}
const hexa=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));

function Scene3D(o){
  const T=THREE,R=new T.WebGLRenderer({canvas:$('#scene'),alpha:true,antialias:true});R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
  const S=new T.Scene(),cam=new T.PerspectiveCamera(33,1,.1,80);cam.position.set(...(o.oeil||[0,2,9.4]));cam.lookAt(...(o.vise||[0,0,0]));
  {const e=new T.Scene();e.add(new T.Mesh(new T.SphereGeometry(10,24,12),new T.MeshBasicMaterial({color:o.env||'#8f8f95',side:T.BackSide})));[[-6,5,4,5],[6,3,5,2],[0,9,0,5]].forEach(p=>{const m=new T.Mesh(new T.BoxGeometry(p[3],p[3],p[3]*.6),new T.MeshBasicMaterial({color:'#fff'}));m.position.set(p[0],p[1],p[2]);m.lookAt(0,0,0);e.add(m)});S.environment=new T.PMREMGenerator(R).fromScene(e,.03).texture}
  const ciel=new T.HemisphereLight('#fff',o.reflet||'#999',.9),jour=new T.DirectionalLight('#fff',2.5);S.add(ciel,jour,jour.target);jour.position.set(-4,7,5);jour.castShadow=true;jour.shadow.mapSize.set(2048,2048);jour.shadow.radius=4;jour.shadow.bias=-.0005;jour.shadow.normalBias=.03;const z=o.ombre||4;Object.assign(jour.shadow.camera,{left:-z,right:z,top:z,bottom:-z,near:.5,far:30});
  const P=new T.Group();S.add(P);
  const d=Defilement({x:0,y:0,e:1,rx:0,ry:0,rz:0,...o.base},o.poses,hexa);
  let qualite=1;const taille=()=>{R.setPixelRatio(Math.max(.8,Math.min(devicePixelRatio,d.W<760?1.75:2)*qualite));R.setSize(d.W,d.H,false);cam.aspect=d.W/d.H;cam.updateProjectionMatrix()};addEventListener('resize',taille);taille();
  const a={T,R,S,cam,P,d,cur:d.cur,ciel,jour,souris:{x:0,y:0},
    mat:(c,p={})=>new T.MeshPhysicalMaterial({color:c,roughness:.45,envMapIntensity:.6,...p}),
    mesh(g,m,par=P,x=0,y=0,z=0){const q=new T.Mesh(g,m);q.position.set(x,y,z);q.castShadow=q.receiveShadow=true;par.add(q);return q},
    groupe(par=P,x=0,y=0,z=0){const g=new T.Group();g.position.set(x,y,z);par.add(g);return g},
    /* boîte aux arêtes arrondies */
    boite(l,h,p,r=.08,seg=4){r=Math.min(r,l/2-.001,h/2-.001,p/2-.001);const s=new T.Shape(),x=l/2-r,y=h/2-r;s.absarc(x,y,.0001,0,Math.PI/2);s.absarc(-x,y,.0001,Math.PI/2,Math.PI);s.absarc(-x,-y,.0001,Math.PI,Math.PI*1.5);s.absarc(x,-y,.0001,Math.PI*1.5,Math.PI*2);const g=new T.ExtrudeGeometry(s,{depth:p-2*r,bevelEnabled:true,bevelSize:r,bevelThickness:r,bevelSegments:seg,curveSegments:seg});g.translate(0,0,-(p-2*r)/2);return g},
    /* tuyau aux coudes arrondis */
    tuyau(pts,ep,coude=.4,seg=300){const c=new T.CurvePath(),v=pts.map(p=>new T.Vector3(...p));let deb=v[0];for(let i=1;i<v.length-1;i++){const A=v[i].clone().add(v[i-1].clone().sub(v[i]).setLength(coude)),B=v[i].clone().add(v[i+1].clone().sub(v[i]).setLength(coude));c.add(new T.LineCurve3(deb,A));c.add(new T.QuadraticBezierCurve3(A,v[i],B));deb=B}c.add(new T.LineCurve3(deb,v[v.length-1]));return new T.TubeGeometry(c,seg,ep,20)},
    /* réserve de particules */
    particules(n,g=new T.IcosahedronGeometry(1,1),m=new T.MeshBasicMaterial({color:'#fff'})){const I=new T.InstancedMesh(g,m,n);I.frustumCulled=false;S.add(I);const L=Array.from({length:n},()=>({t:0,s:0,g:0,p:new T.Vector3,v:new T.Vector3})),c=new T.Color('#fff'),M=new T.Matrix4;let k=0;L.forEach((_,i)=>I.setColorAt(i,c));
      return{jet(p,v,t,s,g=6,coul='#fff',grossit=0){const q=L[k=(k+1)%n];q.p.set(...p);q.v.set(...v);q.t=q.d=t;q.s=s;q.g=g;q.gr=grossit;I.setColorAt(k,c.set(coul));I.instanceColor.needsUpdate=true},
      pas(dt,choc){L.forEach((q,i)=>{if(q.t>0){q.t-=dt;q.v.y-=q.g*dt;q.p.addScaledVector(q.v,dt);choc?.(q)}const z=q.t>0?q.s*Math.min(1,q.t*4)*(1+q.gr*(1-q.t/q.d)):0;M.makeScale(z,z,z).setPosition(q.p);I.setMatrixAt(i,M)});I.instanceMatrix.needsUpdate=true}}},
    rayon:new T.Raycaster,vise(e){a.rayon.setFromCamera({x:e.clientX/d.W*2-1,y:1-e.clientY/d.H*2},cam);return a.rayon},
    plan(e,z=0){const r=a.vise(e).ray,t=(z-r.origin.z)/r.direction.z;return r.at(t,new T.Vector3)},
    horsUI:e=>!!e.target.closest('a,button,label,input,dialog,.panneau,.bande,footer,nav')};
  if(o.sol!=null){const m=new T.Mesh(new T.PlaneGeometry(60,60).rotateX(-Math.PI/2),new T.ShadowMaterial({opacity:o.solForce||.2}));m.position.y=o.sol;m.receiveShadow=true;a.sol=m;S.add(m)}
  addEventListener('pointermove',e=>{if(e.pointerType=='mouse'){a.souris.x=e.clientX/d.W*2-1;a.souris.y=e.clientY/d.H*2-1}});
  /* prise à la main : debut(e) renvoie vrai si l'on attrape quelque chose */
  a.prise=(debut,bouge,fin)=>{let t=null;addEventListener('pointerdown',e=>{if(!a.horsUI(e)&&scrollY<d.limite&&debut(e)){t={x:e.clientX,y:e.clientY};document.body.classList.add('tient')}});addEventListener('pointermove',e=>{if(t){bouge(e,e.clientX-t.x,e.clientY-t.y);t={x:e.clientX,y:e.clientY}}});['pointerup','pointercancel'].forEach(n=>addEventListener(n,()=>{if(t){t=null;document.body.classList.remove('tient');fin?.()}}));addEventListener('dragstart',e=>e.preventDefault())};
  let av=performance.now(),ne=calme?1:0,som=0,nb=0,chaud=0;
  /* entrée en scène avec un léger rebond, et finesse d'image réduite si l'appareil peine */
  const rebond=t=>1+2.2*(t-1)**3+1.2*(t-1)**2;
  const mesurer=v=>{if(chaud++<45||v>.25||qualite<.5)return;som+=v;if(++nb==50){if(som/nb>.03){qualite*=.75;taille()}som=nb=0}};
  a.lancer=image=>{const f=t=>{requestAnimationFrame(f);const vrai=(t-av)/1000,dt=Math.min(.04,vrai);av=t;if(scrollY>d.limite||document.hidden)return;mesurer(vrai);ne=Math.min(1,ne+Math.min(.2,vrai)/1.1);d.lire();d.suivre(dt);const c=d.cur;P.position.set(c.x,c.y,0);P.scale.setScalar(Math.max(.001,c.e*rebond(ne)));P.rotation.set(c.rx,c.ry,c.rz);image(dt,t/1000,c);R.render(S,cam);a.apres?.()};requestAnimationFrame(f)};
  return a}
