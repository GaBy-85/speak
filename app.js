const $=s=>document.querySelector(s), view=$('#view');
const DAY=864e5, today=()=>{const d=new Date();return Math.floor((d.getTime()-d.getTimezoneOffset()*6e4)/DAY)};
const GOAL=20;
let S={days:{},cards:{},scenes:{},slow:false};
try{Object.assign(S,JSON.parse(localStorage.getItem('speak')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('speak',JSON.stringify(S))}catch(e){}};
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');

/* ---- progreso y repaso ---- */
const NEXT=c=>[3,7,14,30][Math.min(Math.max((c?c.box:0)-1,0),3)];
function grade(id,score){ // 2 bien (3 días o más), 1 casi (1 día), 0 no (10 min)
  const c=S.cards[id]||{box:0};
  const days=score===2?NEXT(c):1;
  c.due=score===0?Date.now()+6e5:new Date().setHours(0,0,0,0)+days*DAY;
  c.box=score===2?Math.min(c.box+1,5):score===1?1:0;
  S.cards[id]=c; S.days[today()]=(S.days[today()]||0)+1; save();
}
const rating=(attr,id)=>`<div class="row rate"><button class="btn" ${attr}="0"><i>😕</i>No<small>10 min</small></button><button class="btn" ${attr}="1"><i>🙂</i>Casi<small>1 día</small></button><button class="btn" ${attr}="2"><i>😏</i>Sí<small>${NEXT(S.cards[id])} días</small></button></div>`;
const dashes=(done,total)=>`<div class="dash">${Array.from({length:total},(_,i)=>`<i class="${i<done?'on':''}"></i>`).join('')}</div>`;
function streak(){let d=today(),n=0;if(!S.days[d])d--;while(S.days[d]){n++;d--}return n}
function card(id){const [k,a,b]=id.split(':');
  if(k==='w'){const w=WORDS.find(x=>x[0]===a);return w&&{id,es:w[3],en:w[2],tag:'Palabra: '+w[0]}}
  if(k==='v'){const v=VERBS.find(x=>x.base===a);return v&&{id,es:v.f[+b][1],en:v.f[+b][0],tag:v.base+' → '+v.past+(v.irr?' (irregular)':'')}}
  if(k==='s'){const s=SCENES.find(x=>x.id===a);const l=s&&s.l[+b];return l&&{id,es:l[2],en:l[3],tag:s.t}}
}
const due=()=>Object.keys(S.cards).filter(k=>S.cards[k].due<=Date.now()).map(card).filter(Boolean);

/* ---- voz: escuchar y grabarte ---- */
function speak(t){
  if(!('speechSynthesis' in window))return alert('Este móvil no permite reproducir la voz.');
  speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(t);u.lang='en-GB';u.rate=S.slow?.65:.92;
  const v=speechSynthesis.getVoices().filter(v=>/^en[-_]GB/.test(v.lang));
  const best=v.find(x=>/Daniel|Serena|Kate|Google UK/.test(x.name))||v[0];if(best)u.voice=best;
  speechSynthesis.speak(u);
}
let rec=null,recUrl=null,mine=null,stream=null;
const release=()=>{stream&&stream.getTracks().forEach(t=>t.stop());stream=null};
function dropRec(){if(rec&&rec.state==='recording'){rec.onstop=null;rec.stop()}rec=null;release();if(recUrl)URL.revokeObjectURL(recUrl);recUrl=null}
async function toggleRec(btn){
  if(rec&&rec.state==='recording'){rec.stop();return}
  dropRec();const here=view.firstElementChild;
  try{stream=await navigator.mediaDevices.getUserMedia({audio:true})}
  catch(e){alert('No puedo usar el micrófono. Revisa el permiso en los ajustes.');return}
  if(view.firstElementChild!==here)return release();
  const parts=[];rec=new MediaRecorder(stream);
  rec.ondataavailable=e=>parts.push(e.data);
  rec.onstop=()=>{release();recUrl=URL.createObjectURL(new Blob(parts,{type:rec.mimeType}));
    btn.classList.remove('rec');btn.textContent='🎙️ Repetir';const p=$('#mine');if(p)p.hidden=false};
  rec.start();btn.classList.add('rec');btn.textContent='⏹ Parar';
}
const playMine=()=>{if(recUrl){mine=new Audio(recUrl);mine.play()}};

/* ---- pantallas ---- */
let tab='home';
const TABS=[['home','🏠','Inicio'],['verbs','⚡','Verbos'],['words','📚','Palabras'],['review','🔁','Repaso']];
function go(t){tab=t;dropRec();('speechSynthesis' in window)&&speechSynthesis.cancel();
  ({home,verbs,words,review})[t]();nav();scrollTo(0,0)}
function nav(){$('#nav').innerHTML=TABS.map(([k,i,n])=>`<button data-go="${k}" class="${k===tab?'on':''}"><span>${i}</span>${n}</button>`).join('')}
const head=(t,sub,back='home')=>`<div class="top"><button class="back" data-go="${back}" aria-label="Volver">‹</button><div><h1 style="font-size:24px">${t}</h1><div class="mut">${sub}</div></div></div>`;

const arc=(r,p,col)=>{const d=`M ${150-r} 150 A ${r} ${r} 0 0 1 ${150+r} 150`;return `<path d="${d}" stroke="${col}" opacity=".16"/>${p>0?`<path d="${d}" stroke="${col}" pathLength="100" stroke-dasharray="${p} 100"/>`:''}`};
const STAGES=['Arranque','Calle','Soltura','Fluidez'];
function home(){
  const n=S.days[today()]||0,d=due().length;
  const learned=p=>Object.keys(S.cards).filter(k=>k.startsWith(p)&&S.cards[k].box>0).length;
  const tot={s:SCENES.reduce((a,s)=>a+s.l.length,0),v:VERBS.length*3,w:WORDS.length};
  const got={s:learned('s:'),v:learned('v:'),w:learned('w:')};
  const all=(got.s+got.v+got.w)/(tot.s+tot.v+tot.w),stage=Math.min(3,Math.floor(all*4)),sp=Math.round((all*4-stage)*100);
  const M=[['Hoy',Math.min(100,n/GOAL*100),'#ff3ea5'],['Conversar',got.s/tot.s*100,'#ffb020'],['Verbos',got.v/tot.v*100,'#14d9a4'],['Palabras',got.w/tot.w*100,'#22b8ff']].map(([a,p,c])=>[a,Math.round(p),c]);
  view.innerHTML=`<div>
  <div class="eyebrow" style="text-align:center">Speak · tu progreso</div>
  <div class="path">${STAGES.map((s,i)=>`<div class="stage ${i<stage?'done':i===stage?'now':''}"><b ${i===stage?`style="--p:${sp}"`:''}><span>${i<stage?'✓':i===stage?sp+'%':'»'}</span></b><small>${s}</small></div>`).join('')}</div>
  <div class="cols"><div>
  <div class="card level"><div class="mut">Etapa actual</div><h1>${STAGES[stage]}</h1>
   <svg viewBox="0 0 300 160" fill="none" stroke-width="13" stroke-linecap="round">${M.map((m,i)=>arc(135-i*19,m[1],m[2])).join('')}</svg>
   <div class="legend">${M.map(([a,p,c])=>`<div style="color:${c}"><b>${p}%</b><small>${a}</small></div>`).join('')}</div></div>
  <div class="card" style="margin-top:12px"><b>Reto de hoy · ${n}/${GOAL}</b>${dashes(Math.min(n,GOAL),GOAL)}<div class="mut">🔥 Racha: ${streak()} ${streak()===1?'día':'días'}</div></div>
  <button class="btn primary full" style="margin-top:12px" ${d?'data-go="review">Repasar '+d+(d===1?' frase':' frases'):'data-go="words">Aprender las 5 de hoy'}</button>
  </div><div>
  <h2>Conversaciones</h2><div class="grid">${SCENES.map(s=>{const k=S.scenes[s.id]||0;return `<button class="card tile" data-scene="${s.id}"><span class="ico">${s.icon}</span><b>${s.t}</b><small>${k}/${s.l.length} frases</small>${dashes(k,s.l.length)}</button>`}).join('')}</div></div></div></div>`;
}

/* conversación */
let sc,step,shown;
function scene(id){sc=SCENES.find(s=>s.id===id);step=0;shown=false;tab='home';nav();drawScene()}
function drawScene(){
  dropRec();
  let h='';
  for(let i=0;i<=Math.min(step,sc.l.length-1);i++){
    const [en,es,want,model,hint]=sc.l[i],cur=i===step,open=!cur||shown;
    h+=`<div class="msg"><div class="av">${sc.icon}</div><div class="bub"><div class="en">${en}</div><div class="es" ${cur?'id="tr" hidden':''}>${es}</div>
      <div class="say"><button class="chip" data-say="${esc(en)}">🔊 Escuchar</button>${cur?'<button class="chip" data-act="tr">Traducir</button>':''}</div></div></div>`;
    h+=`<div class="msg me"><div class="av">🙂</div><div class="bub ${open?'':'todo'}">${open
      ?`<div class="en">${model}</div><div class="es">${want}</div><div class="say"><button class="chip" data-say="${esc(model)}">🔊 Escuchar</button></div>`
      :`<div class="es">Dilo en inglés:</div><div class="en">${want}</div>${hint?`<span class="hint">💡 ${hint}</span>`:''}`}</div></div>`;
  }
  const end=step>=sc.l.length;
  const dock=end?`<div class="card" style="text-align:center"><div class="serif" style="font-size:26px">Conversación completa 🎉</div><div class="row"><button class="btn" data-scene="${sc.id}">Repetir</button><button class="btn primary" data-go="home">Otra</button></div></div>`
   :!shown?`<button class="btn mic full" data-act="rec">🎙️ Grabar mi respuesta</button><div class="row"><button class="btn" id="mine" data-act="mine" hidden>▶️ Oírme</button><button class="btn primary" data-act="show">Ver respuesta</button></div>`
   :`${recUrl?'<button class="btn full" data-act="mine">▶️ Oírme otra vez</button>':''}<p class="mut" style="text-align:center;margin-top:10px">¿Te ha salido?</p>${rating('data-g','s:'+sc.id+':'+step)}`;
  view.innerHTML=`<div>${head(sc.t,sc.s)}<div class="chat">${h}</div><div class="dock">${dock}</div></div>`;
}
function reveal(){ // conserva la grabación
  if(rec&&rec.state==='recording'){rec.addEventListener('stop',reveal,{once:true});rec.stop();return}
  shown=true;const u=recUrl;recUrl=null;rec=null;drawScene();recUrl=u;
  if(u)view.querySelector('.dock').insertAdjacentHTML('afterbegin','<button class="btn full" data-act="mine">▶️ Oírme otra vez</button>');
  speak(sc.l[step][3]);$('.dock').scrollIntoView({block:'end',behavior:'smooth'});
}

/* verbos */
let q='';
function verbs(){
  view.innerHTML=`<div><div class="eyebrow">${VERBS.length} verbos muy usados</div><h1>Verbos en <span class="gold">frases</span></h1>
  <p class="mut" style="margin:8px 0 14px">Ayer, hoy y mañana, sin tablas.</p>
  <input id="q" placeholder="Buscar: parar, drive…" value="${esc(q)}" class="card" style="width:100%;font:inherit;color:var(--ink);padding:14px 18px;outline:none">
  <div class="grid" id="vl" style="margin-top:12px"></div></div>`;
  const fill=()=>{$('#vl').innerHTML=VERBS.filter(v=>(v.es+' '+v.base+' '+v.past).toLowerCase().includes(q.toLowerCase())).map(v=>`<button class="card tile" data-verb="${v.base}"><b class="serif" style="font-size:22px">${v.base}</b><small>${v.es}</small>${v.irr?'<span class="tag">irregular</span>':''}</button>`).join('')};
  $('#q').oninput=e=>{q=e.target.value;fill()};fill();
}
function verb(base){
  const v=VERBS.find(x=>x.base===base),L=['Ahora / siempre','Ayer','Mañana'];
  view.innerHTML=`<div>${head(v.base+' · '+v.past,v.es+(v.irr?' · irregular':''),'verbs')}
  ${v.f.map(([en,es],i)=>`<div class="card tense"><div><div class="lab">${L[i]}</div><div class="en">${en}</div><div class="es">${es}</div></div><button class="round" data-say="${esc(en)}" aria-label="Escuchar">🔊</button></div>`).join('')}
  <button class="btn primary full" data-practice="${v.base}">🎯 Practicar este verbo</button></div>`;
  scrollTo(0,0);
}

/* tarjetas: decir en inglés desde el español */
let deck=[],di=0,dshown=false,dtitle='',dback='home';
function drill(list,title,back){deck=list;di=0;dshown=false;dtitle=title;dback=back;drawDrill()}
function drawDrill(){
  dropRec();
  if(di>=deck.length){view.innerHTML=`<div>${head(dtitle,'Terminado',dback)}<div class="big-card c0 end"><div class="big">¡Hecho! 👏</div><p>Lo que te ha costado volverá en Repaso.</p></div><button class="btn primary full" style="margin-top:16px" data-go="home">Volver al inicio</button></div>`;return}
  const c=deck[di],[k,key]=c.id.split(':'),pic=k==='w'?PICS[key]:k==='s'?SCENES.find(x=>x.id===key).icon:'⚡';
  view.innerHTML=`<div class="drill">${head(dtitle,(di+1)+' de '+deck.length,dback)}${dashes(di,deck.length)}
  <div class="big-card c${di%4}"><div class="eyebrow">${dshown?'En inglés':'Dilo en inglés'}</div>
  ${dshown?`<div class="big">${c.en}</div><p>${c.es}</p><div class="say"><button class="chip" data-say="${esc(c.en)}">🔊 Escuchar</button><span class="chip">${c.tag}</span></div>`:`<div class="big">${c.es}</div>`}
  <div class="pic p${di%4}">${pic}</div></div>
  <div class="dock">${dshown?rating('data-d',c.id)
   :`<button class="btn mic full" data-act="rec">🎙️ Grabarme</button><div class="row"><button class="btn" id="mine" data-act="mine" hidden>▶️ Oírme</button><button class="btn primary" data-act="flip">Ver respuesta</button></div>`}</div></div>`;
}
function flip(){
  if(rec&&rec.state==='recording'){rec.addEventListener('stop',flip,{once:true});rec.stop();return}
  const u=recUrl;recUrl=null;rec=null;dshown=true;drawDrill();recUrl=u;
  if(u)view.querySelector('.dock').insertAdjacentHTML('afterbegin','<button class="btn full" data-act="mine">▶️ Oírme</button>');
  speak(deck[di].en);
}

/* palabras: 5 nuevas al día */
function todayWords(){
  if(!S.wd||S.wd.day!==today()){
    const list=WORDS.filter(w=>!S.cards['w:'+w[0]]).slice(0,5).map(w=>w[0]);
    S.wd={day:today(),list};save();
  }
  return S.wd.list.map(n=>WORDS.find(w=>w[0]===n)).filter(Boolean);
}
function words(){
  const l=todayWords(),seen=WORDS.filter(w=>S.cards['w:'+w[0]]).length;
  view.innerHTML=`<div><div class="eyebrow">${seen} de ${WORDS.length} aprendidas o en repaso</div><h1>5 palabras <span class="gold">de hoy</span></h1>
  <p class="mut" style="margin:8px 0 14px">Cada una en una frase que puedas usar.</p>
  ${l.length?l.map(([w,es,en,tr])=>`<div class="card tense"><div><div class="gold" style="font-size:24px;font-weight:800">${PICS[w]} ${w}</div><div class="es">${es}</div><div class="en" style="font-size:17px;margin-top:8px">${en}</div><div class="es">${tr}</div></div><button class="round" data-say="${esc(w+'. '+en)}" aria-label="Escuchar">🔊</button></div>`).join('')+'<button class="btn primary full" data-act="wdrill">🎯 Practicarlas</button>'
  :'<div class="card flash"><div class="big">¡Todas vistas!</div><div class="mut">Sigue con el Repaso.</div></div>'}</div>`;
}
function review(){
  const d=due();
  if(d.length)return drill(d.slice(0,20),'Repaso','home');
  view.innerHTML=`<div><div class="eyebrow">Repaso</div><h1>Todo <span class="gold">al día</span></h1><div class="card flash"><div class="big">✨</div><div class="mut">Aquí vuelven las frases que practiques, justo antes de que se te olviden.</div></div>
  <label class="card" style="display:flex;justify-content:space-between;margin-top:12px">Voz lenta<input type="checkbox" id="slow" ${S.slow?'checked':''}></label></div>`;
  $('#slow').onchange=e=>{S.slow=e.target.checked;save()};
}

document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.go)go(d.go);
  else if(d.scene)scene(d.scene),scrollTo(0,0);
  else if(d.say)speak(d.say);
  else if(d.verb)verb(d.verb);
  else if(d.practice)drill([0,1,2].map(i=>card('v:'+d.practice+':'+i)),d.practice,'verbs'),scrollTo(0,0);
  else if(d.g!==undefined){grade('s:'+sc.id+':'+step,+d.g);step++;shown=false;S.scenes[sc.id]=Math.max(S.scenes[sc.id]||0,step);save();drawScene();$('.dock').scrollIntoView({block:'end',behavior:'smooth'})}
  else if(d.d!==undefined){grade(deck[di].id,+d.d);di++;dshown=false;drawDrill()}
  else if(d.act==='tr')$('#tr').hidden=false;
  else if(d.act==='rec')toggleRec(b);
  else if(d.act==='mine')playMine();
  else if(d.act==='show')reveal();
  else if(d.act==='flip')flip();
  else if(d.act==='wdrill')drill(todayWords().map(w=>card('w:'+w[0])),'Palabras de hoy','words'),scrollTo(0,0);
});
go('home');
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});

/* ---- conversación libre con Claude o Gemini (sin API) ---- */
const prompt_=s=>`Quiero practicar inglés hablado. Mi nivel es intermedio bajo. ${s?`Situación: "${s.t}". ${s.s}. Tú haces de la otra persona y yo respondo como yo mismo. Empieza tú con "${s.l[0][0]}".`:'Proponme una situación real (mi trabajo de policía local o un viaje) y empieza tú.'} Habla despacio, con frases cortas y de una en una, y espera mi respuesta. Si me equivoco en algo que impida entenderme o en el tiempo del verbo, dime en español y en una línea cómo se dice, y sigue. No me des lecciones de gramática.`;
const freeTalk=id=>`<div class="card free"><b>💬 Conversación libre</b><div class="mut">Se copian las instrucciones. Pégalas en el chat y activa la voz. Necesita internet.</div><div class="row"><a class="btn primary" data-ai="${id}" href="https://claude.ai/new" target="_blank" rel="noopener">Claude</a><a class="btn" data-ai="${id}" href="https://gemini.google.com/app" target="_blank" rel="noopener">Gemini</a></div></div>`;
document.addEventListener('click',e=>{
  const a=e.target.closest('[data-ai]');if(!a)return;
  const text=prompt_(SCENES.find(s=>s.id===a.dataset.ai));
  const manual=()=>window.prompt('Copia estas instrucciones y pégalas en el chat:',text);
  navigator.clipboard?navigator.clipboard.writeText(text).catch(manual):manual();
});
const _scene=drawScene,_home=home;
drawScene=function(){_scene();view.firstElementChild.insertAdjacentHTML('beforeend',freeTalk(sc.id))};
home=function(){_home();view.querySelector('.cols>div').insertAdjacentHTML('beforeend',freeTalk(''))};
go(tab);

/* ---- Teacher Emma: cercana y sin IA. Clase: palabras, situación y repaso ---- */
const FACE=`<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="32" fill="#5b16e8"/><path d="M13 36C9 8 55 8 51 36v12H13z" fill="#3a2416"/><circle cx="32" cy="34" r="15" fill="#f2c29b"/><path d="M17 30c10 0 18-4 22-10 2 5 5 8 9 10-1-22-30-22-31 0z" fill="#3a2416"/><g fill="none" stroke="#1b1630" stroke-width="1.6"><circle cx="26" cy="34" r="4.6"/><circle cx="39" cy="34" r="4.6"/><path d="M30.6 34h3.8"/></g><path d="M27 42q5 4 10 0" fill="none" stroke="#a8433f" stroke-width="2" stroke-linecap="round"/><path d="M14 64c2-20 34-20 36 0z" fill="#ffcf4d"/></svg>`;
const teacher=(txt,say)=>`<div class="teacher"><div class="face">${FACE}</div><div class="bub"><small>Teacher Emma</small><div>${txt}</div>${say?`<button class="chip" data-say="${esc(say)}">🔊 ${say}</button>`:''}</div></div>`;
function tip(en){
  if(/\b(I|You|We|It|He|She)'ll\b|\bwill\b/i.test(en))return "Para el futuro, <b>'ll</b> delante del verbo. Dilo pegado: <i>I'll</i> suena «áil».";
  if(/^(Did|Do|Does)\b|\? *$/.test(en))return "Es una pregunta: sube un poco el tono al final.";
  if(/n't\b/.test(en))return "En la negación, marca bien el <b>n't</b> para que no se entienda lo contrario.";
  const past=['was','were','rained',...VERBS.map(v=>v.past).filter(p=>p!=='left')];
  if(en.toLowerCase().split(/[^a-z]+/).some(w=>past.includes(w)))return "Hablas del pasado. Fíjate en cómo cambia el verbo.";
  return "Dila de un tirón, sin pararte entre palabras. Repítela dos veces.";
}
const REACT=["Tranquilo, a todos nos pasa. La repetimos luego.","¡Casi! Ya la tienes en la punta de la lengua.","<b>Well done!</b> Así me gusta."];
let phase=0,last=null,misses=new Set();
/* la situación del día: alterna trabajo, viajes y vida diaria */
function lessonToday(){
  if(!S.lesson||S.lesson.day!==today()){
    const n=S.classes||0,[theme,ids]=THEMES[n%3];
    S.lesson={day:today(),theme,id:ids[Math.floor(n/3)%ids.length],done:false};save();
  }
  return S.lesson;
}
todayWords=()=>LESSONS[lessonToday().id].map(x=>WORDS.find(w=>w[0]===x[0]));
const _go=go,_drill=drill,_open=scene,_draw=drawDrill,_drawScene=drawScene,_homeBase=home;
go=t=>{phase=0;_go(t)};
drill=(...a)=>{phase=0;_drill(...a)};
scene=id=>{phase=0;_open(id)};
function startClass(){
  misses=new Set();last=null;
  drill(todayWords().map(w=>card('w:'+w[0])),'1 · Palabras','home');phase=1;drawDrill();scrollTo(0,0);
}
function startTalk(){scene(lessonToday().id);phase=2;last=null;drawScene();scrollTo(0,0)}
function startReview(){
  const ids=[...misses,...due().slice(0,5).map(c=>c.id)];
  const list=[...new Set(ids)].map(card).filter(Boolean);
  drill(list,'3 · Repaso','home');phase=3;last=null;drawDrill();scrollTo(0,0);
}
function finish(){
  if(!lessonToday().done){S.lesson.done=true;S.classes=(S.classes||0)+1;save()}
}
drawDrill=()=>{
  _draw();if(!phase)return;
  const root=view.firstElementChild,c=deck[di];
  if(!c){
    if(phase===1){root.innerHTML=head('1 · Palabras','Hechas')+teacher('¡Muy bien! Ya tienes las palabras. Ahora úsalas: yo te hablo y tú contestas.')+'<button class="btn primary full" data-act="talk">Ir a la situación ›</button>'}
    else{finish();root.innerHTML=head('Clase completada','Buen trabajo')+teacher('<b>Great job!</b> Hoy has hablado en inglés, y eso es lo que cuenta. Mañana más.','See you tomorrow!')+'<button class="btn primary full" data-go="home">Volver al inicio</button>'}
    return;
  }
  const msg=dshown?(last===null?tip(c.en):tip(c.en)):di===0?(phase===1?'<b>Hello!</b> Empezamos con 5 palabras de hoy. Dilas en voz alta, sin vergüenza.':'Repasamos lo que se ha resistido. Tú puedes.'):last===null?'Tu turno.':REACT[last];
  root.querySelector('.big-card').insertAdjacentHTML('beforebegin',teacher(msg));
};
drawScene=()=>{
  _drawScene();
  const dock=view.querySelector('.dock'),end=step>=sc.l.length;
  if(shown&&!end)dock.insertAdjacentHTML('beforebegin',teacher(tip(sc.l[step][3])));
  else if(phase===2&&!end)dock.insertAdjacentHTML('beforebegin',teacher(step===0?'Ahora la situación. Contesta como te salga, que aquí nadie te examina.':REACT[last]||'Sigue, vas bien.'));
  if(phase===2&&end)dock.innerHTML=teacher('¡Conversación terminada! Vamos con el repaso final.')+'<button class="btn primary full" data-act="rev">Repasar fallos ›</button>';
};
home=()=>{
  _homeBase();
  const l=lessonToday(),s=SCENES.find(x=>x.id===l.id),h=new Date().getHours();
  view.querySelector('.path').insertAdjacentHTML('afterend',`<div class="card lesson">${teacher(`<b>${h<14?'Good morning':h<21?'Good afternoon':'Good evening'}!</b> ${l.done?'Hoy ya has hecho la clase. ¡Bien por ti!':'Tengo tu clase lista, son unos 10 minutos.'}`)}<div class="today"><span>${s.icon}</span><div><small>${l.theme}</small><b>${s.t}</b></div></div><button class="btn primary full" data-act="class">▶ ${l.done?'Repetir la clase':'Empezar la clase'}</button></div>`);
};
document.addEventListener('click',e=>{const a=e.target.closest('button')?.dataset.act;
  if(a==='class')startClass();else if(a==='talk')startTalk();else if(a==='rev')startReview()});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const {d,g}=b.dataset;
  if(d===undefined&&g===undefined)return;last=+(d??g);
  if(phase&&last<2)misses.add(d!==undefined?deck[di].id:'s:'+sc.id+':'+step)},true);
go(tab);
