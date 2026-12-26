window.PVPractice=({root,btn,esc,pair,cap,unique})=>{
 const types=['EN → RU','Пропуск в предложении','RU → EN','Сопоставление','Четыре перевода','Пропущенный компонент','Верно / неверно','На скорость','Прослушивание','Диалог','Аудиодиалог','Исправление ошибки'];
 const host=document.createElement('details');
 host.id='pv-training';
 root.insertBefore(host,root.firstChild);
 host.innerHTML='<summary>Упражнения · фразовые глаголы</summary><div class="pv-row"><select aria-label="Тема">'+THEMES.map(t=>'<option value="'+t.id+'">'+t.label+'</option>').join('')+'</select><select aria-label="Подгруппа"></select><select aria-label="Сложность">'+[...document.querySelectorAll('#diffBar [data-diff]')].map((x,i)=>'<option value="'+i+'">'+esc(x.querySelector('.diff-name')?.textContent||x.textContent)+'</option>').join('')+'</select></div><div id="pv-modes" class="pv-row"></div><div id="pv-task"></div>';
 const [topic,sub,level]=host.querySelectorAll('select'),task=host.querySelector('#pv-task');
 const norm=s=>s.toLowerCase().replace(/ё/g,'е').replace(/[.!?]+$/,'').replace(/\s+/g,' ').trim();
 const sets=new Map();
 let mode=0,selection=['all','all','0'],timer,activeField=0;
 const pool=()=>DATA.filter(d=>(selection[0]==='all'||d.topics.includes(selection[0]))&&(selection[1]==='all'||d.verb===selection[1]));
 function subgroups(){
  sub.innerHTML='<option value="all">Все базовые глаголы</option>'+unique(pool().map(d=>d.verb)).sort().map(v=>'<option>'+v+'</option>').join('');
 }
 subgroups();
 function sample(rows,count){
  const out=[];
  for(const d of shuffle(rows)){
   if(!out.some(x=>x.phrasal===d.phrasal||x.gloss===d.gloss))out.push(d);
   if(out.length===count)break;
  }
  return out;
 }
 function create(){
  const rows=pool(),grouped=mode===3||mode===4,items=[];
  const mixed=shuffle(rows);
  for(let i=0;i<(grouped?5:10);i++){
   const choices=grouped?sample(rows,4):[mixed[i%rows.length]];
   if(grouped&&choices.length<4)break;
   const d=choices[0],parts=d.phrasal.split(' '),missing=i%parts.length;
   const different=x=>x.gloss!==d.gloss&&x.phrasal!==d.phrasal&&x.phrasal.split(' ')[missing]!==parts[missing]&&x.phrasal.split(' ')[missing];
   const others=sample(rows.filter(different),3);
   if(others.length<3)others.push(...sample(DATA.filter(x=>different(x)&&!others.some(y=>y.gloss===x.gloss||y.phrasal===x.phrasal)),3-others.length));
   const options=grouped?shuffle(choices):shuffle([d,...others]);
   const bad=options.find(x=>x!==d)||DATA.find(x=>x.verb!==d.verb);
   items.push({past:i%2===1,ids:choices.map(x=>x.id),options:options.map(x=>x.id),bad:bad.id,missing,truth:Math.random()>.5,answers:choices.map(()=>''),hint:0,checked:false});
  }
  sets.set(mode,{items,i:0,score:0});
 }
 const get=id=>DATA.find(d=>d.id===id);
 const phrase=(d,q)=>mode===1&&q.past?PVGrammar.forms(d.verb)[1]+' '+d.particle:d.phrasal;
 const option=(d,q)=>mode===0?d.gloss:phrase(d,q);
 const correct=(d,q)=>mode===3||mode===0?d.gloss:mode===6?(q.truth?'Верно':'Неверно'):phrase(d,q);
 const match=(d,q,x)=>[correct(d,q),...(mode===5?[d.phrasal.split(' ')[q.missing]]:[]),...(mode===0?[d.ru,...d.gloss.split(/[,;]+/)]:[])].map(norm).includes(norm(x));
 const audio=text=>'<button type="button" class="speak-btn" data-speak="'+esc(text)+'" aria-label="Прослушать">🔊</button>';
 function render(){
  clearTimeout(timer);
  if(!sets.has(mode))create();
  host.querySelector('#pv-modes').innerHTML=types.map((s,i)=>btn('mode',i,s,i===mode)).join('');
  const set=sets.get(mode),q=set.items[set.i];
  const header='<div class="pv-row">'+btn('new',1,'⟳ Новые '+(mode===3||mode===4?'5 заданий':'10 вопросов'))+'<span>'+Math.min(set.i+1,set.items.length)+' / '+set.items.length+' · Верно '+set.score+'</span></div>';
  if(!q){task.innerHTML=header+(set.items.length?'Набор завершён.':'Для четырёх разных пар расширьте фильтр.');return}
  const rows=q.ids.map(get),d=rows[0],bad=get(q.bad);
  const local=PVGrammar.generate(d,{time:q.past?0:1,aspect:0,options:[-1,0,-1]})[0];
  const text=d.ex.replace(/[{}]/g,''),ru=mode===1?local.ru:d.exRu;
  const en=cap(d.subject)+' '+phrase(d,q)+(d.phrasal==='remind of'?' us':'')+(d.obj?' '+d.obj:'')+'.';
  const blank=en.replace(phrase(d,q),'___');
  const gapRu=local.ru.replace(new RegExp([...d.forms.split(' ').slice(0,2),'взлетел','взлетает'].join('|'),'i'),'___');
  const prompts=[d.phrasal+' · '+d.en,blank+' · '+d.gloss+' · '+(q.past?'Past Simple':'Present Simple'),d.gloss+' · '+d.verb[0]+'…','','',d.phrasal.split(' ').map((x,i)=>i===q.missing?'___':x).join(' ')+' · '+d.gloss,d.phrasal+' — '+(q.truth?d.gloss:bad.gloss)+'?',d.gloss,'','A: What does “'+d.en+'” mean here? B: '+blank,'','Исправьте выбор выражения · '+blank.replace('___',bad.phrasal)+' · '+d.gloss];
  let h=header+'<p><b>'+esc(prompts[mode])+'</b> '+([8,10].includes(mode)?audio(mode===8?text:'What do they mean by '+d.en+'? '+text):'')+'</p>';
  const hints=[mode===2?blank:mode===1?gapRu:text,mode===2?gapRu:mode===1?d.obj+' · '+d.en:d.en,mode===2?local.ru:ru];
  if(!q.checked&&mode!==6&&mode!==3)h+=btn('hint',1,'Подсказка '+q.hint+'/3')+btn('explain',1,'Уточнить значение')+(q.explain?'<aside>'+esc(d.logic)+btn('explain',1,'✕')+'</aside>':'')+hints.slice(0,q.hint).map(s=>'<p>'+esc(s)+'</p>').join('');
  const field=(r,i)=>'<div><label>'+esc(mode===3?r.phrasal:mode===4?r.gloss+' · '+r.verb[0]+'…':'Ответ')+' <input autocomplete="off" data-pv-field="'+i+'" value="'+esc(q.answers[i])+'" '+(q.checked?'disabled':'')+'></label>'+(!q.checked&&(window.SpeechRecognition||window.webkitSpeechRecognition)?btn('mic',i,'🎙'):'')+'</div>';
  if(mode!==6)h+='<div class="pv-row">'+rows.map(field).join('')+'</div>';
  const opts=mode===6?['Верно','Неверно']:q.options.map(get).map(r=>mode===3?r.gloss:option(r,q));
  if(!q.checked){
   if(mode===6||mode===3||q.hint||(+selection[2]<3&&mode!==4))h+='<div class="pv-row">'+opts.map(x=>btn('answer',x,x)).join('')+'</div>';
   if(mode!==6)h+=btn('submit',1,'Проверить →');
   if(mode===7){
    const sec=[25,18,12,8][+selection[2]]||15;
    h+=' <span>На ответ '+sec+' с</span>';
    if(host.open)timer=setTimeout(()=>check(true),sec*1000);
   }
  }else{
   h+='<div role="status">'+rows.map((r,i)=>{
    const x=q.answers[i],ok=match(r,q,x),found=DATA.find(a=>[a.gloss,a.phrasal].map(norm).includes(norm(x)));
    const full=mode===0||mode===3?r.gloss+' ('+r.phrasal+')':phrase(r,q)+' ('+r.gloss+')';
    return '<div class="pv-feedback '+(ok?'good':'bad')+'">'+(ok?'✓ ':'Твой ответ — '+esc(x||'—')+(found?' ('+esc(norm(x)===norm(found.gloss)?found.phrasal:found.gloss)+')':'')+'<br>Правильный ответ — ')+(mode===6?correct(r,q)+' · ':'')+esc(full)+(mode===1?pair(en,ru):pair(r.ex.replace(/[{}]/g,''),r.exRu))+'</div>';
   }).join('')+'</div>'+btn('next',1,'Далее →');
  }
  task.innerHTML=h;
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
 host.oninput=e=>{if(e.target.matches('input'))sets.get(mode).items[sets.get(mode).i].answers[+e.target.dataset.pvField]=e.target.value};
 host.addEventListener('focusin',e=>{if(e.target.matches('input'))activeField=+e.target.dataset.pvField});
 host.onkeydown=e=>{if(e.key==='Enter'&&e.target.matches('input')){e.preventDefault();check()}};
 host.onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  const a=b.dataset,s=sets.get(mode),q=s?.items[s.i];
  if(a.pvMode){mode=+a.pvMode;activeField=0;render();return}
  if(a.pvNew){create();activeField=0;render();return}
  if(!q)return;
  if(a.pvNext){s.i++;activeField=0;render();return}
  if(q.checked)return;
  if(a.pvHint){q.hint=Math.min(3,q.hint+1);render()}
  if(a.pvExplain){q.explain=!q.explain;render()}
  if(a.pvSubmit)check();
  if(a.pvAnswer){
   if(mode===3)q.answers=q.answers.map(x=>x===a.pvAnswer?'':x);
   q.answers[activeField]=a.pvAnswer;
   if(q.ids.length===1)check();
   else{activeField=(activeField+1)%4;render();task.querySelectorAll('input')[activeField].focus()}
  }
  if(a.pvMic){
   const rec=new (window.SpeechRecognition||window.webkitSpeechRecognition)(),field=task.querySelectorAll('input')[+a.pvMic];
   rec.lang=mode===0||mode===3?'ru-RU':'en-US';
   rec.onresult=e=>{if(field.isConnected&&!q.checked){field.value=e.results[0][0].transcript;field.dispatchEvent(new Event('input',{bubbles:true}))}};
   rec.start();
  }
 };
 host.ontoggle=()=>host.open?render():clearTimeout(timer);
};
