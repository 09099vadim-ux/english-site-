window.PVPractice=({shade,btn,esc,pair,unique,noteFor,alternatives,baseMeaning})=>{
 const types=['EN → RU','Пропуск в предложении','RU → EN','Сопоставление','Четыре перевода','Пропущенный компонент','Карточки','Диалог'];
 const FLASH=6,DIALOG=7;
 const section=document.querySelector('[data-section="exercises"]');
 const tab=document.querySelector('nav.tabs [data-tab="exercises"]');
 const legacy=document.createElement('details');
 legacy.innerHTML='<summary>Дополнительная практика · исходные задания и история сессии</summary>';
 legacy.append(...section.childNodes);
 const host=document.createElement('div');
 host.className='pv';host.id='pv-training';
 section.append(host,legacy);
 const descriptions=[
  'Выберите русский перевод или введите его в поле.',
  'Вставьте всё выражение в указанном времени.',
  'Восстановите английское выражение по значению.',
  'Выберите выражение слева, затем перевод справа. Цвет стрелки обозначает пару.',
  'Введите от одного до четырёх выражений. Enter проверяет одно поле, общая кнопка — все заполненные.',
  'Введите пропущенную часть или выберите полное выражение.',
  'Вспомните перевод и нажмите на карточку, чтобы перевернуть её.',
  'Введите английский фразовый глагол в любой форме или откройте варианты ответа.'
 ];
 host.innerHTML='<header><h3>Упражнения · фразовые глаголы</h3>'+btn('dictionary',1,'К словарю')+'</header>'+
  '<div class="pv-filters"><label>Тема<select aria-label="Тема">'+THEMES.map(t=>'<option value="'+t.id+'">'+(t.id==='all'?'Все тематические группы':t.label)+'</option>').join('')+'</select></label><label>Подгруппа<select aria-label="Подгруппа"></select></label><label>Сложность<select aria-label="Сложность">'+[...legacy.querySelectorAll('#diffBar [data-diff]')].map((x,i)=>'<option value="'+i+'">'+esc(x.querySelector('.diff-name')?.textContent||x.textContent)+'</option>').join('')+'</select></label></div>'+
  '<div id="pv-modes"></div><div id="pv-task"></div>';
 const [topic,sub,level]=host.querySelectorAll('select'),task=host.querySelector('#pv-task');
 const norm=s=>s.toLowerCase().replace(/ё/g,'е').replace(/[.!?]+$/,'').replace(/\s+/g,' ').trim();
 const sets=new Map();
 const key='pv-practice-v3';
 function save(){
  try{localStorage.setItem(key,JSON.stringify({sets:[...sets],selection,mode,starts}))}catch{}
 }
 let starts={6:'en',7:'en'};
 let mode=0,selection=['all','all','0'],timer,activeField=0;
 const pool=()=>DATA.filter(d=>(selection[0]==='all'||d.topics.includes(selection[0]))&&(selection[1]==='all'||d.verb===selection[1]));
 function subgroups(){
  sub.innerHTML='<option value="all">Все базовые глаголы</option>'+unique(DATA.filter(d=>selection[0]==='all'||d.topics.includes(selection[0])).map(d=>d.verb)).sort().map(v=>'<option>'+v+'</option>').join('');
 }
 subgroups();
 try{
  const saved=JSON.parse(localStorage.getItem(key));
  if(saved&&saved.mode<types.length&&types[saved.mode]&&saved.sets.every(([,s])=>s.items.every(q=>q.ids.every(id=>DATA.some(d=>d.id===id))))){
   if(saved.starts)starts=saved.starts;
   selection=saved.selection;mode=saved.mode;
   topic.value=selection[0];subgroups();sub.value=selection[1];level.value=selection[2];
   for(const [k,v] of saved.sets)sets.set(k,v);
  }
 }catch{}
 function sample(rows,count){
  const out=[];
  for(const d of shuffle(rows)){
   if(!out.some(x=>x.phrasal===d.phrasal||x.gloss===d.gloss))out.push(d);
   if(out.length===count)break;
  }
  return out;
 }
 const supplements={
  'result from':['come from','stem from','suffer from'],
  'reach out to':['call out to','cry out to','speak out to'],
  'find out about':['find out','find fault with','find out from']
 };
 const peers=(d,m)=>DATA.filter(x=>x.phrasal!==d.phrasal&&x.gloss!==d.gloss&&(m===0?x.particle===d.particle:x.verb===d.verb));
 const count=(d,m)=>unique(peers(d,m).map(x=>x.phrasal)).length;
 const colors=['#377ac6','#cc6b71','#9253bf','#279b8a'];
 let motion;
 function arrows(previous){
  cancelAnimationFrame(motion);
  const box=task.querySelector('.pv-match');if(!box)return;
  box.querySelector('svg')?.remove();
  const bounds=box.getBoundingClientRect();
  const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');
  svg.setAttribute('aria-hidden','true');box.append(svg);
  const wires=[];
  box.querySelectorAll('[data-pv-left]').forEach((left,i)=>{
   const color=colors[i];
   left.style.setProperty('--wire',color);
   const right=box.querySelector('[data-wire="'+i+'"]');if(!right)return;
   const old=previous&&[...box.querySelectorAll('[data-wire]')].find(el=>el.dataset.pvAnswer===previous[i]);
   const a=left.getBoundingClientRect(),b=right.getBoundingClientRect();
   const center=r=>r.top+r.height/2-bounds.top;
   const x=a.right-bounds.left,y=center(a),X=b.left-bounds.left,m=(x+X)/2;
   const start=old?center(old.getBoundingClientRect()):center(b),end=center(b);
   const path=document.createElementNS(ns,'path'),tip=document.createElementNS(ns,'polygon');
   path.setAttribute('stroke',color);path.setAttribute('pathLength','1');
   if(right.disabled)path.style.animation='none';
   tip.setAttribute('fill',color);svg.append(path,tip);
   wires.push(t=>{
    const Y=start+(end-start)*t;
    path.setAttribute('d','M'+x+' '+y+' C'+m+' '+y+' '+m+' '+Y+' '+(X-4)+' '+Y);
    tip.setAttribute('points',X+','+Y+' '+(X-8)+','+(Y-5)+' '+(X-8)+','+(Y+5));
    right.style.setProperty('--wire',t<.5&&previous?colors[previous.indexOf(right.dataset.pvAnswer)]:color);
   });
  });
  const start=performance.now();
  function draw(now){
   const t=Math.min(1,Math.max(0,(now-start)/650));
   wires.forEach(update=>update(t*t*(3-2*t)));
   if(t<1&&box.isConnected)motion=requestAnimationFrame(draw);
  }
  if(previous&&!matchMedia('(prefers-reduced-motion: reduce)').matches)draw(start);
  else wires.forEach(update=>update(1));
 }
 // Only changes to the matching grid affect its wires, not feedback below it.
 const wireObserver=new ResizeObserver(entries=>{
  if(entries[0].target.dataset.measured)arrows();
  entries[0].target.dataset.measured='1';
 });
 function create(){
  const rows=pool().filter(d=>mode!==DIALOG||PVDialogues.has(d.id)),grouped=mode===3||mode===4,items=[];
  const mixed=shuffle(rows);
  if(!mixed.length){sets.set(mode,{items,i:0,score:0});return}
  for(let i=0;i<(grouped?5:10);i++){
   const choices=grouped?sample(rows,4):[mixed[i%rows.length]];
   if(grouped&&choices.length<4)break;
   const d=choices[0],missing=mode!==5?0:count(d,i%2)>=3?i%2:count(d,1-i%2)>=3?1-i%2:count(d,0)>count(d,1)?0:1;
   const different=x=>x.gloss!==d.gloss&&x.phrasal!==d.phrasal;
   const others=grouped||mode===FLASH?[]:sample(rows.filter(different),3);
   if(!grouped&&mode!==FLASH&&others.length<3)others.push(...sample(DATA.filter(x=>different(x)&&!others.some(y=>y.gloss===x.gloss||y.phrasal===x.phrasal)),3-others.length));
   const options=grouped?shuffle(choices):shuffle([d,...others]);

   items.push({past:i%2===1,ids:choices.map(x=>x.id),options:options.map(x=>x.id),missing:supplements[d.phrasal]?(d.verb==="find"?1:0):missing,answers:choices.map(()=>''),hint:0,checked:false});
  }
  sets.set(mode,{items,i:0,score:0});
 }
 const get=id=>DATA.find(d=>d.id===id);
 const phrase=(d,q)=>mode!==1?d.phrasal:[q.past?PVGrammar.forms(d.verb)[1]:d.id===15?'takes':d.verb,d.phrasal==='remind of'?'us':'',d.particle].filter(Boolean).join(' ');
 const option=(d,q)=>mode===0?d.gloss:phrase(d,q);
 const correct=(d,q)=>mode===3||mode===0?d.gloss:phrase(d,q);
 const match=(d,q,x)=>mode===DIALOG?dialogMatch(d,x):[correct(d,q),...(mode===5?[q.missing?d.particle:d.verb]:[]),...(mode===0?[...d.gloss.split(/[,;]+/)]:[])].map(norm).includes(norm(x));
 function dialogMatch(d,value){
  const v=d.verb;
  const third=/[^aeiou]y$/.test(v)?v.slice(0,-1)+'ies':v+(/(s|x|z|ch|sh|o)$/.test(v)?'es':'s');
  return [...PVGrammar.forms(v),third].some(form=>norm(form+' '+d.particle)===norm(value));
 }
 function directions(){
  return '<div class="pv-row">'+['en','ru'].map(lang=>btn('direction',lang,lang==='en'?'Сначала английский':'Сначала русский',starts[mode]===lang)).join('')+'</div>';
 }
 function logic(d){
  const pieces=d.particle.split(' ').map(part=>{
   const meaning=PVParticleGuide[part]?.[0]||({care:'забота',question:'сомнение'})[part];
   return esc(part)+(meaning?' — '+esc(meaning):'');
  });
  return '<div class="pv-reason"><p><b>'+esc(d.verb)+'</b> — '+esc(baseMeaning(d))+'.</p><p><b>'+pieces.join(' · ')+'</b>. '+esc(noteFor(d))+'</p><p><b>'+esc(d.phrasal)+'</b> — '+esc(d.gloss)+'.</p></div>';
 }
 function feedback(d,q,i,local){
  const answer=q.answers[i],ok=match(d,q,answer);
  const title=mode===1?phrase(d,q):d.phrasal;
  // Prefer the sense used in this round when explaining a wrong choice.
  const found=!ok&&[...q.options.map(get),...DATA].find(x=>[x.gloss,x.phrasal].map(norm).includes(norm(answer)));
  const other=found?' ('+esc(norm(answer)===norm(found.gloss)?found.phrasal:found.gloss)+')':'';
  const ex=local||{en:d.ex.replace(/[{}]/g,''),ru:d.exRu};
  if(mode===DIALOG){
   const lines=PVDialogues.get(d.id),at=lines.en.findIndex(x=>x.includes('{'));
   ex.en=lines.en[at].replace(/[{}]/g,'');ex.ru=lines.ru[at].replace(/[{}]/g,'');
  }
  return '<div class="pv-feedback '+(ok?'good':'bad')+'" role="status"><b>'+(ok?'✓ Верно':'✕ Неверно')+'</b>'+
   (!ok?'<div>Ваш ответ — '+esc(answer)+other+'</div>':'')+'<p><strong lang="en">'+esc(title)+'</strong> — '+esc(d.gloss)+'</p>'+
   '<details data-reason="'+i+'" '+(q.open?.[i]?'open':'')+'><summary>Логика выражения</summary>'+logic(d)+'</details>'+pair(ex.en,ex.ru,d)+'</div>';
 }
 function flash(d,q){
  const english=(starts[FLASH]==='en')!==!!q.flipped;
  const related=alternatives(d,2);
  const similar=unique(related.map(x=>x.phrasal)).slice(0,4).map(term=>related.find(x=>x.phrasal===term));
  const rows=similar.length?similar.map(x=>[x.phrasal,x.gloss,x.ex.replace(/[{}]/g,''),x.exRu]):PVSynonyms[d.id].slice(0,4);
  const heading=english?d.phrasal:d.gloss,example=english?d.ex.replace(/[{}]/g,''):d.exRu;
  const face='<button type="button" class="pv-face" data-pv-flip="1" lang="'+(english?'en':'ru')+'"><strong>'+esc(heading)+'</strong><span>'+esc(example)+'</span><small lang="ru">↻ Перевернуть</small></button>';
  const buttons=q.flipped?'<div class="pv-row">'+btn('panel','logic','Логика выражения',q.panel==='logic')+btn('panel','syn','Синонимы',q.panel==='syn')+'</div>':'';
  const panel=q.panel?'<section class="pv-card-panel"><button type="button" data-pv-panel="close" aria-label="Закрыть справку">✕</button>'+'<h4>'+esc(d.phrasal)+' — '+esc(d.gloss)+'</h4>'+
   (q.panel==='logic'?logic(d):'<div class="pv-near">'+rows.map(([t,g,en,ru])=>'<section><strong lang="en">'+esc(t)+'</strong><p>'+esc(g)+'</p>'+pair(en,ru)+'</section>').join('')+'</div>')+'</section>':face;
  return '<div class="pv-flash">'+panel+buttons+'</div>'+btn('next',1,'Далее →');
 }
 function conversation(d,q){
  const data=PVDialogues.get(d.id),lang=starts[DIALOG],other=lang==='en'?'ru':'en';
  const line=(text,gap)=>esc(text).replace(/\{([^}]+)\}/g,gap?'___':'<strong>$1</strong>');
  return '<div class="pv-conversation">'+data[lang].map((text,i)=>{
   const translate=q.checked||q.hint===2||q.hint===1&&text.includes('{');
   return '<div><b>'+(i%2?'B':'A')+'</b><span lang="'+lang+'">'+line(text,!q.checked)+'</span>'+
    (translate?'<span lang="'+other+'">'+line(data[other][i],!q.checked&&q.hint===1)+'</span>':'')+'</div>';
  }).join('')+'</div>';
 }
 function render(animate=false){
  clearTimeout(timer);
  wireObserver.disconnect();
  if(!sets.has(mode))create();
  save();
  const modes=types.map((s,i)=>btn('mode',i,s,i===mode));
  host.querySelector('#pv-modes').innerHTML='<div class="pv-modes">'+modes.join('')+'</div>';
  const set=sets.get(mode),q=set.items[set.i];
  let score=mode===FLASH?'':' · Верно '+set.score;
  if(mode===4){
   const completed=set.items.flatMap(item=>item.ids.flatMap((id,i)=>
    item.checked||item.done?.[i]?[match(get(id),item,item.answers[i])]:[]));
   score=' · Верно '+completed.filter(Boolean).length+' из '+completed.length;
  }
  const header='<div class="pv-head"><strong>'+types[mode]+'</strong>'+
   btn('new',1,'⟳ Новые '+(mode===3||mode===4?'5 заданий':mode===FLASH?'10 карточек':'10 вопросов'))+
   '<span>'+Math.min(set.i+1,set.items.length)+' / '+set.items.length+score+'</span></div>';
  if(!q){task.innerHTML=header+(set.items.length?'Набор завершён.':mode===DIALOG?'В этой подборке нет диалогов. Выберите другую тему или все базовые глаголы.':'Недостаточно разных вариантов. Расширьте фильтр.');return}
  const rows=q.ids.map(get),d=rows[0];
  const intro=header+'<p>'+descriptions[mode]+'</p>';
  if(mode===FLASH){task.innerHTML=intro+directions()+flash(d,q);return}
  if(mode===4){
   q.done??=rows.map(()=>q.checked);
   if(q.done[activeField])activeField=q.done.indexOf(false);
  }
  const local=PVGrammar.generate(d,{time:q.past?0:1,aspect:0,options:[-1,0,-1]})[0];
  const full=local.en;
  const ru=local.ru;
  const verb=q.past?PVGrammar.forms(d.verb)[1]:d.id===15?'takes':d.verb;
  const middle=d.phrasal==='remind of'?' us ':' ';
  const blank=full.replace(verb+middle+d.particle,'___');
  const partial=full.replace(verb+middle+d.particle,(q.missing?verb:'___')+middle+(q.missing?'___':d.particle));
  const gapRu=ru.replace(d.id===13?(q.past?'были похожи':'похожи'):d.id===15?(q.past?'взлетел':'взлетает'):d.forms.split(' ')[+q.past],'___');
  const prompts=[d.phrasal,blank+' · '+(q.past?'Past Simple':'Present Simple'),d.gloss,'','',(q.missing?d.verb+' ___':'___ '+d.particle)+' · '+d.gloss];
  let h=intro+(mode===DIALOG?directions()+conversation(d,q):prompts[mode]?'<p class="pv-question"><b>'+esc(prompts[mode])+'</b></p>':'');
  const hints=mode===0?[full,gapRu]:mode===1?[ru,partial]:[mode===5?partial:blank,ru];
  const clue=(mode!==5||!q.missing?'Действие · '+esc(d.en.replace(new RegExp('\\b'+d.verb+'\\b','gi'),'…'))+'<br>':'')+(mode!==5||q.missing?'Оттенок · '+esc(shade(d)):'');
  const field=(r,i)=>'<div class="pv-answer-cell"><label>'+esc(mode===4?r.gloss:'Ответ')+' <input autocomplete="off" data-pv-field="'+i+'" value="'+esc(q.answers[i])+'" '+((q.checked||q.done?.[i])?'disabled':'')+'></label>'+(!q.checked&&!q.done?.[i]&&(window.SpeechRecognition||window.webkitSpeechRecognition)?btn('mic',i,'🎙'):'')+(mode===4?(q.done[i]?feedback(r,q,i):'<button type="button" data-pv-one="'+i+'" '+(q.answers[i].trim()?'':'disabled')+'>Проверить</button>'):'')+'</div>';
  if(mode===3){
   h+='<div class="pv-match"><div>'+rows.map((r,i)=>btn('left',i,(i+1)+'. '+r.phrasal,activeField===i)).join('')+'</div><div>'+
    q.options.map(get).map(r=>{
     const i=q.checked?rows.indexOf(r):q.answers.indexOf(r.gloss);
     return '<button data-wire="'+i+'" data-pv-answer="'+esc(r.gloss)+'" '+(q.checked?'disabled':'')+' aria-pressed="'+(i>=0)+'">'+esc(r.gloss)+'</button>';
    }).join('')+'</div></div>';
  }else h+='<div class="'+(mode===4?'pv-four-fields':'pv-row')+'">'+rows.map(field).join('')+'</div>';
  const opts=q.fixedOptions||q.options.map(get).map(r=>option(r,q));
  if(!q.checked){
   h+=btn('submit',1,mode===4?'Проверить заполненные':'Проверить →');
   const variants=btn('variants',1,'Варианты ответа',q.variants)+(q.variants?'<div class="pv-row">'+opts.map(x=>btn('answer',x,x)).join('')+'</div>':'');
   if(mode===4)h+='<div class="pv-row">'+variants+'</div>';
   else if(mode===DIALOG)h+='<div class="pv-hints"><div>'+btn('hint',1,'Перевод '+q.hint+'/2',q.hint>0)+'<p>'+(q.hint===0?'Реплика с пропуском':q.hint===1?'Показать весь перевод':'Скрыть перевод')+'</p></div><div>'+btn('explain',1,'Намёк',q.explain)+(q.explain?'<p>'+esc(PVDialogues.get(d.id).clue)+'</p>':'')+'</div><div>'+variants+'</div></div>';
   else if(mode!==3)h+='<div class="pv-hints"><div>'+btn('hint',1,'Подсказка '+q.hint+'/2')+hints.slice(0,q.hint).map(s=>'<p>'+esc(s)+'</p>').join('')+'</div><div>'+btn('explain',1,'Уточнить значение',q.explain)+(q.explain?'<p>'+clue+'</p>':'')+'</div><div>'+variants+'</div></div>';
  }else{
   if(mode!==4)h+='<div role="status">'+rows.map((r,i)=>feedback(r,q,i,mode===1?local:null)).join('')+'</div>';
   h+=btn('next',1,'Далее →');
  }
  task.innerHTML=h;
  if(mode===3){
   if(q.checked)task.querySelectorAll('[data-pv-left]').forEach(b=>b.disabled=true);
   wireObserver.observe(task.querySelector(".pv-match"));
   arrows(animate?q.answers:null);
  }
  const submit=task.querySelector('[data-pv-submit]');
  if(submit&&mode===3)submit.disabled=q.answers.some(x=>!x.trim());
  if(mode===4&&!q.checked){
   submit.disabled=!q.answers.some((x,i)=>!q.done[i]&&x.trim());
   task.querySelectorAll('[data-pv-answer]').forEach(b=>{
    b.draggable=true;b.ondragstart=e=>e.dataTransfer.setData('text/plain',b.dataset.pvAnswer);
   });
   task.querySelectorAll('input:not(:disabled)').forEach(field=>{
    field.ondragover=e=>e.preventDefault();
    field.ondrop=e=>{e.preventDefault();field.value=e.dataTransfer.getData('text/plain');field.dispatchEvent(new Event('input',{bubbles:true}))};
   });
  }
 }
 function check(index=null){
  const s=sets.get(mode),q=s.items[s.i];if(!q||q.checked)return;
  if(mode===4){
   q.answers.forEach((value,i)=>{if((index===null||index===i)&&value.trim())q.done[i]=true});
   q.checked=q.done.every(Boolean);
   render();
   task.querySelector('input:not(:disabled)')?.focus({preventScroll:true});
   return;
  }
  if(q.answers.some(x=>!x.trim())){task.querySelectorAll('input')[q.answers.findIndex(x=>!x.trim())]?.focus();return}
  q.checked=true;if(q.ids.every((id,i)=>match(get(id),q,q.answers[i])))s.score++;
  render(mode===3);
 }
 host.onchange=e=>{
  if(!e.target.matches('select'))return;
  if([...sets.values()].some(s=>s.i<s.items.length&&(s.i||s.items[0]?.answers.some(Boolean)))&&!confirm('Сменить фильтр и начать новые наборы?')){
   [topic.value,sub.value,level.value]=selection;return;
  }
  selection=[topic.value,e.target===topic?'all':sub.value,level.value];
  if(e.target===topic)subgroups();
  sets.clear();activeField=0;render();
 };
 host.addEventListener('toggle',e=>{
  if(!e.target.matches('details[data-reason]')||!task.contains(e.target))return;
  const set=sets.get(mode),q=set.items[set.i];
  q.open??={};
  q.open[e.target.dataset.reason]=e.target.open;
  save();
 },true);
 host.oninput=e=>{
  if(!e.target.matches('input'))return;
  const set=sets.get(mode),q=set.items[set.i];
  activeField=+e.target.dataset.pvField;q.answers[activeField]=e.target.value;
  if(mode===4){
   task.querySelector('[data-pv-one="'+activeField+'"]').disabled=!q.answers[activeField].trim();
   task.querySelector('[data-pv-submit]').disabled=!q.answers.some((x,i)=>!q.done[i]&&x.trim());
  }
  save();
 };
 host.addEventListener('focusin',e=>{if(e.target.matches('input'))activeField=+e.target.dataset.pvField});
 host.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing&&e.target.matches('input')){e.preventDefault();if(e.target.value.trim())check(mode===4?+e.target.dataset.pvField:null)}};
 host.onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  const a=b.dataset,s=sets.get(mode),q=s?.items[s.i];
  if(a.pvDictionary){document.querySelector('[data-tab="tracker"]').click();return}
  if(a.pvMode){mode=+a.pvMode;activeField=0;render();return}
  if(a.pvNew){create();activeField=0;render();return}
  if(!q)return;
  if(a.pvNext){s.i++;activeField=0;render();return}
  if(a.pvDirection){
   if(starts[mode]===a.pvDirection)return;
   starts[mode]=a.pvDirection;
   for(const item of s.items){item.flipped=false;item.panel='';item.hint=0}
   render();return;
  }
  if(a.pvFlip){
   q.flipped=!q.flipped;q.panel='';render();
   const face=task.querySelector('[data-pv-flip]');
   face.focus({preventScroll:true});
   if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
    face.animate([{transform:'perspective(900px) rotateY('+(q.flipped?-78:78)+'deg)',opacity:.3},{transform:'perspective(900px) rotateY(0)',opacity:1}],{duration:240,easing:'ease-out'});
   return;
  }
  if(a.pvPanel){
   q.panel=q.panel===a.pvPanel||a.pvPanel==='close'?'':a.pvPanel;
   render();
   task.querySelector(q.panel?'[data-pv-panel="close"]':'[data-pv-flip]').focus({preventScroll:true});
   return;
  }
  if(q.checked)return;
  if(a.pvOne!==undefined){check(+a.pvOne);return}
  if(a.pvHint){q.hint=q.hint>=2?0:q.hint+1;render()}
  if(a.pvVariants){
   if(!q.frozen&&(mode===5||mode===1&&q.hint===2)){
    const d=get(q.ids[0]);
    const choices=shuffle(peers(d,q.missing));
    const extra=unique(choices.map(x=>x.phrasal)).slice(0,3).map(t=>choices.find(x=>x.phrasal===t).id);
    q.options=shuffle([d.id,...extra]);
    if(extra.length<3&&supplements[d.phrasal]){
     q.fixedOptions=shuffle([phrase(d,q),...supplements[d.phrasal].map(term=>mode===1&&q.past?term.replace(/^\w+/,v=>PVGrammar.forms(v)[1]):term)]);
    }
   }
   q.frozen=true;q.variants=!q.variants;render();
  }
  if(a.pvExplain){q.explain=!q.explain;render()}
  if(a.pvSubmit)check();
  if(a.pvLeft!==undefined){activeField=+a.pvLeft;render();return}
  if(a.pvAnswer){
   if(mode===3)q.answers=q.answers.map(x=>x===a.pvAnswer?'':x);
   if(mode===4&&q.done[activeField])return;
   q.answers[activeField]=a.pvAnswer;
   if(q.ids.length===1)check();
   else{
    const next=q.answers.findIndex((x,i)=>!x&&!q.done?.[i]);
    activeField=next<0?(activeField+1)%4:next;render();
    if(mode===3)task.querySelector(next<0?'[data-pv-submit]':'[data-pv-left="'+activeField+'"]').focus({preventScroll:true});
    else{
     if(q.done[activeField])activeField=q.done.indexOf(false);
     task.querySelectorAll('input')[activeField].focus({preventScroll:true});
    }
   }
  }
  if(a.pvMic){
   const rec=new (window.SpeechRecognition||window.webkitSpeechRecognition)(),field=task.querySelectorAll('input')[+a.pvMic];
   rec.lang=mode===0||mode===3?'ru-RU':'en-US';
   rec.onresult=e=>{if(field.isConnected&&!q.checked){field.value=e.results[0][0].transcript;field.dispatchEvent(new Event('input',{bubbles:true}))}};
   rec.start();
  }
 };
 const hash='#phrasal-exercises';
 const openLink=()=>{if(location.hash===hash)tab.click()};
 document.querySelector('nav.tabs').addEventListener('click',e=>{
  const selected=e.target.closest('[data-tab]');if(!selected)return;
  if(selected===tab){
   history.replaceState(null,'',hash);render();
  }else{
   clearTimeout(timer);
   if(location.hash===hash)history.replaceState(null,'',selected.dataset.tab==='tracker'?'#phrasal':location.pathname+location.search);
  }
 });
 window.addEventListener('hashchange',openLink);
 setTimeout(openLink);
 render();
};
