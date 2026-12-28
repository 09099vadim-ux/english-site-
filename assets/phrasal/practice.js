window.PVPractice=({shade,root,btn,esc,pair,cap,unique})=>{
 const types=['EN → RU','Пропуск в предложении','RU → EN','Сопоставление','Четыре перевода','Пропущенный компонент','Верно / неверно','На скорость','Прослушивание','Диалог','Аудиодиалог','Исправление ошибки'];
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
  'Введите четыре выражения или откройте подсказку и распределите варианты по полям.',
  'Введите пропущенную часть или выберите полное выражение.',
  'Соответствует ли перевод выражению в этом контексте?',
  'Подберите английское выражение до окончания отсчёта.',
  'Прослушайте предложение и укажите фразовый глагол в начальной форме.',
  'Восстановите пропущенное выражение в ответе собеседника.',
  'Прослушайте диалог и назовите выражение в начальной форме.',
  'Исправьте выделенную ошибку. Введите верное выражение.'
 ];
 host.innerHTML='<header><h3>Упражнения · фразовые глаголы</h3>'+btn('dictionary',1,'К словарю')+'</header>'+
  '<div class="pv-filters"><label>Тема<select aria-label="Тема">'+THEMES.map(t=>'<option value="'+t.id+'">'+(t.id==='all'?'Все тематические группы':t.label)+'</option>').join('')+'</select></label><label>Подгруппа<select aria-label="Подгруппа"></select></label><label>Сложность<select aria-label="Сложность">'+[...legacy.querySelectorAll('#diffBar [data-diff]')].map((x,i)=>'<option value="'+i+'">'+esc(x.querySelector('.diff-name')?.textContent||x.textContent)+'</option>').join('')+'</select></label></div>'+
  '<div id="pv-modes"></div><div id="pv-task"></div>';
 const [topic,sub,level]=host.querySelectorAll('select'),task=host.querySelector('#pv-task');
 const norm=s=>s.toLowerCase().replace(/ё/g,'е').replace(/[.!?]+$/,'').replace(/\s+/g,' ').trim();
 const sets=new Map();
 const key='pv-practice-v3';
 function save(){
  try{localStorage.setItem(key,JSON.stringify({sets:[...sets],selection,mode}))}catch{}
 }
 let mode=0,selection=['all','all','0'],timer,activeField=0;
 const pool=()=>DATA.filter(d=>(selection[0]==='all'||d.topics.includes(selection[0]))&&(selection[1]==='all'||d.verb===selection[1]));
 function subgroups(){
  sub.innerHTML='<option value="all">Все базовые глаголы</option>'+unique(DATA.filter(d=>selection[0]==='all'||d.topics.includes(selection[0])).map(d=>d.verb)).sort().map(v=>'<option>'+v+'</option>').join('');
 }
 subgroups();
 try{
  const saved=JSON.parse(localStorage.getItem(key));
  if(saved&&saved.mode<6&&types[saved.mode]&&saved.sets.every(([,s])=>s.items.every(q=>q.ids.every(id=>DATA.some(d=>d.id===id))))){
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
 function arrows(){
  const box=task.querySelector('.pv-match');if(!box)return;
  box.querySelector('svg')?.remove();
  const bounds=box.getBoundingClientRect();
  let paths='';
  box.querySelectorAll('[data-pv-left]').forEach((left,i)=>{
   const color=colors[i];
   left.style.setProperty('--wire',color);
   const right=box.querySelector('[data-wire="'+i+'"]');if(!right)return;
   right.style.setProperty('--wire',color);
   const a=left.getBoundingClientRect(),b=right.getBoundingClientRect();
   const x=a.right-bounds.left,y=a.top+a.height/2-bounds.top,X=b.left-bounds.left,Y=b.top+b.height/2-bounds.top,m=(x+X)/2;
   paths+='<path stroke="'+color+'" pathLength="1" d="M'+x+' '+y+' C'+m+' '+y+' '+m+' '+Y+' '+(X-4)+' '+Y+'"/><polygon fill="'+color+'" points="'+X+','+Y+' '+(X-8)+','+(Y-5)+' '+(X-8)+','+(Y+5)+'"/>';
  });
  box.insertAdjacentHTML('beforeend','<svg aria-hidden="true">'+paths+'</svg>');
 }
 new ResizeObserver(arrows).observe(task);
 function create(){
  const rows=pool(),grouped=mode===3||mode===4,items=[];
  const mixed=shuffle(rows);
  if(!mixed.length){sets.set(mode,{items,i:0,score:0});return}
  for(let i=0;i<(grouped?5:10);i++){
   const choices=grouped?sample(rows,4):[mixed[i%rows.length]];
   if(grouped&&choices.length<4)break;
   const d=choices[0],parts=d.phrasal.split(' '),missing=count(d,i%2)>=3?i%2:count(d,1-i%2)>=3?1-i%2:count(d,0)>count(d,1)?0:1;
   const different=x=>x.gloss!==d.gloss&&x.phrasal!==d.phrasal;
   const others=sample(rows.filter(different),3);
   if(others.length<3)others.push(...sample(DATA.filter(x=>different(x)&&!others.some(y=>y.gloss===x.gloss||y.phrasal===x.phrasal)),3-others.length));
   const options=grouped?shuffle(choices):shuffle([d,...others]);
   const bad=options.find(x=>x!==d)||DATA.find(x=>x.verb!==d.verb);
   items.push({past:i%2===1,ids:choices.map(x=>x.id),options:options.map(x=>x.id),bad:bad.id,missing:supplements[d.phrasal]?(d.verb==="find"?1:0):missing,truth:Math.random()>.5,answers:choices.map(()=>''),hint:0,checked:false});
  }
  sets.set(mode,{items,i:0,score:0});
 }
 const get=id=>DATA.find(d=>d.id===id);
 const phrase=(d,q)=>mode!==1?d.phrasal:[q.past?PVGrammar.forms(d.verb)[1]:d.id===15?'takes':d.verb,d.phrasal==='remind of'?'us':'',d.particle].filter(Boolean).join(' ');
 const option=(d,q)=>mode===0?d.gloss:phrase(d,q);
 const correct=(d,q)=>mode===3||mode===0?d.gloss:mode===6?(q.truth?'Верно':'Неверно'):phrase(d,q);
 const match=(d,q,x)=>[correct(d,q),...(mode===5?[q.missing?d.particle:d.verb]:[]),...(mode===0?[...d.gloss.split(/[,;]+/)]:[])].map(norm).includes(norm(x));
 const audio=text=>'<button type="button" class="speak-btn" data-speak="'+esc(text)+'" aria-label="Прослушать">🔊</button>';
 function render(){
  clearTimeout(timer);
  if(!sets.has(mode))create();
  save();
  const modes=types.map((s,i)=>btn('mode',i,s,i===mode));
  host.querySelector('#pv-modes').innerHTML='<div class="pv-modes">'+modes.slice(0,6).join('')+'</div>';
  const set=sets.get(mode),q=set.items[set.i];
  const header='<div class="pv-head"><strong>'+types[mode]+'</strong>'+btn('new',1,'⟳ Новые '+(mode===3||mode===4?'5 заданий':'10 вопросов'))+'<span>'+Math.min(set.i+1,set.items.length)+' / '+set.items.length+' · Верно '+set.score+'</span></div>';
  if(!q){task.innerHTML=header+(set.items.length?'Набор завершён.':'Недостаточно разных вариантов. Расширьте фильтр.');return}
  const rows=q.ids.map(get),d=rows[0],bad=get(q.bad);
  const local=PVGrammar.generate(d,{time:q.past?0:1,aspect:0,options:[-1,0,-1]})[0];
  const full=[0,1,2,5].includes(mode)?local.en:d.ex.replace(/[{}]/g,'');
  const ru=local.ru;
  const verb=q.past?PVGrammar.forms(d.verb)[1]:d.id===15?'takes':d.verb;
  const middle=d.phrasal==='remind of'?' us ':' ';
  const blank=full.replace(verb+middle+d.particle,'___');
  const partial=full.replace(verb+middle+d.particle,(q.missing?verb:'___')+middle+(q.missing?'___':d.particle));
  const gapRu=ru.replace(d.id===13?(q.past?'были похожи':'похожи'):d.id===15?(q.past?'взлетел':'взлетает'):d.forms.split(' ')[+q.past],'___');
  const prompts=[d.phrasal,blank+' · '+(q.past?'Past Simple':'Present Simple'),d.gloss,'','',(q.missing?d.verb+' ___':'___ '+d.particle)+' · '+d.gloss];
  let h=header+'<p>'+descriptions[mode]+'</p><p class="pv-question"><b>'+esc(prompts[mode])+'</b></p>';
  const hints=mode===0?[full,gapRu]:mode===1?[ru,partial]:[mode===5?partial:blank,ru];
  const clue=(mode!==5||!q.missing?'Действие · '+esc(d.en.replace(new RegExp('\\b'+d.verb+'\\b','gi'),'…'))+'<br>':'')+(mode!==5||q.missing?'Оттенок · '+esc(shade(d)):'');
  const field=(r,i)=>'<div><label>'+esc(mode===3?r.phrasal:mode===4?r.gloss:'Ответ')+' <input autocomplete="off" data-pv-field="'+i+'" value="'+esc(q.answers[i])+'" '+(q.checked?'disabled':'')+'></label>'+(!q.checked&&(window.SpeechRecognition||window.webkitSpeechRecognition)?btn('mic',i,'🎙'):'')+'</div>';
  if(mode===3){
   h+='<div class="pv-match"><div>'+rows.map((r,i)=>btn('left',i,(i+1)+'. '+r.phrasal,activeField===i)).join('')+'</div><div>'+
    q.options.map(get).map(r=>{
     const i=q.answers.indexOf(r.gloss);
     return '<button data-wire="'+i+'" data-pv-answer="'+esc(r.gloss)+'" '+(q.checked?'disabled':'')+' aria-pressed="'+(i>=0)+'">'+esc(r.gloss)+'</button>';
    }).join('')+'</div></div>';
  }else if(mode!==6)h+='<div class="'+(mode===4?'pv-four-fields':'pv-row')+'">'+rows.map(field).join('')+'</div>';
  const opts=q.fixedOptions|| (mode===6?['Верно','Неверно']:q.options.map(get).map(r=>mode===3?r.gloss:option(r,q)));
  if(!q.checked){
   h+=btn('submit',1,'Проверить →');
   const variants=btn('variants',1,'Варианты ответа',q.variants)+(q.variants?'<div class="pv-row">'+opts.map(x=>btn('answer',x,x)).join('')+'</div>':'');
   if(mode===4)h+='<div class="pv-row">'+variants+'</div>';
   else if(mode!==3)h+='<div class="pv-hints"><div>'+btn('hint',1,'Подсказка '+q.hint+'/2')+hints.slice(0,q.hint).map(s=>'<p>'+esc(s)+'</p>').join('')+'</div><div>'+btn('explain',1,'Уточнить значение',q.explain)+(q.explain?'<p>'+clue+'</p>':'')+'</div><div>'+variants+'</div></div>';
  }else{
   h+='<div role="status">'+rows.map((r,i)=>{
    const x=q.answers[i],ok=match(r,q,x),found=DATA.find(a=>[a.gloss,a.phrasal].map(norm).includes(norm(x)));
    const full=mode===0||mode===3?r.gloss+' ('+r.phrasal+')':phrase(r,q)+' ('+r.gloss+')';
    return '<div class="pv-feedback '+(ok?'good':'bad')+'">'+(ok?'✓ ':'Твой ответ — '+esc(x||'—')+(found?' ('+esc(norm(x)===norm(found.gloss)?found.phrasal:found.gloss)+')':'')+'<br>Правильный ответ — ')+(mode===6?correct(r,q)+' · ':'')+esc(full)+(mode===1?pair(full,ru):pair(r.ex.replace(/[{}]/g,''),r.exRu))+'</div>';
   }).join('')+'</div>'+btn('next',1,'Далее →');
  }
  task.innerHTML=h;if(mode===3)arrows();
  const submit=task.querySelector('[data-pv-submit]');
  if(submit&&rows.length>1)submit.disabled=q.answers.some(x=>!x.trim());
  if(mode===4&&!q.checked){
   task.querySelectorAll('[data-pv-answer]').forEach(b=>{
    b.draggable=true;b.ondragstart=e=>e.dataTransfer.setData('text/plain',b.dataset.pvAnswer);
   });
   task.querySelectorAll('input').forEach(field=>{
    field.ondragover=e=>e.preventDefault();
    field.ondrop=e=>{e.preventDefault();field.value=e.dataTransfer.getData('text/plain');field.dispatchEvent(new Event('input',{bubbles:true}))};
   });
  }
 }
 function check(timeout=false){
  const s=sets.get(mode),q=s.items[s.i];if(!q||q.checked)return;
  if(!timeout&&q.answers.some(x=>!x.trim())){task.querySelectorAll('input')[q.answers.findIndex(x=>!x.trim())]?.focus();return}
  q.checked=true;if(q.ids.every((id,i)=>match(get(id),q,q.answers[i])))s.score++;
  render();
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
 host.oninput=e=>{
  if(!e.target.matches('input'))return;
  const set=sets.get(mode),q=set.items[set.i];
  q.answers[+e.target.dataset.pvField]=e.target.value;
  if(mode===4)task.querySelector('[data-pv-submit]').disabled=q.answers.some(x=>!x.trim());
  save();
 };
 host.addEventListener('focusin',e=>{if(e.target.matches('input'))activeField=+e.target.dataset.pvField});
 host.onkeydown=e=>{if(mode!==4&&e.key==='Enter'&&e.target.matches('input')){e.preventDefault();check()}};
 host.onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  const a=b.dataset,s=sets.get(mode),q=s?.items[s.i];
  if(a.pvDictionary){document.querySelector('[data-tab="tracker"]').click();return}
  if(a.pvMode){mode=+a.pvMode;activeField=0;render();return}
  if(a.pvNew){create();activeField=0;render();return}
  if(!q)return;
  if(a.pvNext){s.i++;activeField=0;render();return}
  if(q.checked)return;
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
   q.answers[activeField]=a.pvAnswer;
   if(q.ids.length===1)check();
   else{
    const next=q.answers.findIndex(x=>!x);
    activeField=next<0?(activeField+1)%4:next;render();
    if(mode===3)task.querySelector(next<0?'[data-pv-submit]':'[data-pv-left="'+activeField+'"]').focus({preventScroll:true});
    else task.querySelectorAll('input')[activeField].focus({preventScroll:true});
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
