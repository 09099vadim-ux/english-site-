window.PVPractice=({ruleFor,componentGloss,logic,bandOf,usageLabels,shade,btn,esc,pair,unique,noteFor,alternatives,baseMeaning,baseInfo,byTerm,root})=>{
 const types=['EN → RU','Пропуск в предложении','RU → EN','Сопоставление','Четыре перевода','Пропущенный компонент','Карточки','Диалог'];
 const FLASH=6,DIALOG=7;
 const section=document.querySelector('[data-section="exercises"]');
 const tab=document.querySelector('nav.tabs [data-tab="tracker"]');
 const tabs=root.querySelector('#pv-tabs');
 section.className='pv-practice-panel';
 section.hidden=true;
 tabs.after(section);
 const legacy=document.createElement('details');
 legacy.innerHTML='<summary>Дополнительная практика · исходные задания и история сессии</summary>';
 legacy.append(...section.childNodes);
 const host=document.createElement('div');
 host.className='pv';host.id='pv-training';
 section.append(host,legacy);
 const descriptions=[
  'Выберите русский перевод или введите его в поле.',
  'Введите фразовый глагол в любой форме. После проверки откройте «Формы», чтобы увидеть нужную для предложения.',
  'Восстановите английское выражение по значению.',
  'Выберите выражение слева, затем перевод справа. Цвет стрелки обозначает пару.',
  'Введите от одного до четырёх выражений. Enter проверяет одно поле, общая кнопка — все заполненные.',
  'Введите пропущенную часть или выберите полное выражение.',
  'Вспомните перевод и нажмите на карточку, чтобы перевернуть её.',
  'Введите английский фразовый глагол в любой форме или откройте варианты ответа.'
 ];
 host.innerHTML='<header><h3>Упражнения · фразовые глаголы</h3>'+btn('dictionary',1,'К словарю')+'</header>'+
  '<div class="pv-filters"><label>Тема<select aria-label="Тема">'+THEMES.map(t=>'<option value="'+t.id+'">'+(t.id==='all'?'Все тематические группы':t.label)+'</option>').join('')+'</select></label><label>Подгруппа<select aria-label="Подгруппа"></select></label><div class="pv-searchbox"><label>Поиск глагола<input id="pv-find-verb" type="search" autocomplete="off" placeholder="Например, get" role="combobox" aria-controls="pv-suggest" aria-expanded="false" aria-autocomplete="list"></label><div role="listbox" id="pv-suggest" hidden></div></div><label>Сложность<select aria-label="Сложность">'+[...legacy.querySelectorAll('#diffBar [data-diff]')].map((x,i)=>'<option value="'+i+'">'+esc(x.querySelector('.diff-name')?.textContent||x.textContent)+'</option>').join('')+'</select></label><label>Частота выражения<select aria-label="Частота выражения"><option value="all">Все</option>'+usageLabels.map((s,i)=>'<option value="'+i+'">'+s+'</option>').join('')+'</select></label></div>'+
  '<div id="pv-modes"></div><div id="pv-task"></div>';
 const [topic,sub,level,frequency]=host.querySelectorAll('select'),task=host.querySelector('#pv-task');
 const norm=s=>s.toLowerCase().replace(/ё/g,'е').replace(/[.!?]+$/,'').replace(/\s+/g,' ').trim();
 const sets=new Map();
 const key='pv-practice-v3';
 function save(){
  try{localStorage.setItem(key,JSON.stringify({sets:[...sets],selection,mode,starts}))}catch{}
 }
 let starts={5:'random',6:'random',7:'en'};
 let mode=0,selection=['all','all','0','all'],timer,activeField=0;
 const inBand=d=>selection[3]==='all'||bandOf(d)===+selection[3];
 const pool=()=>DATA.filter(d=>inBand(d)&&(selection[0]==='all'||d.topics.includes(selection[0]))&&(selection[1]==='all'||d.verb===selection[1]));
 function subgroups(){
  sub.innerHTML='<option value="all">Все базовые глаголы</option>'+unique(DATA.filter(d=>inBand(d)&&(selection[0]==='all'||d.topics.includes(selection[0]))).map(d=>d.verb)).sort().map(v=>'<option>'+v+'</option>').join('');
 }
 subgroups();
 try{
  const saved=JSON.parse(localStorage.getItem(key));
  if(saved&&saved.mode<types.length&&types[saved.mode]&&saved.sets.every(([,s])=>s.items.every(q=>q.ids.every(id=>DATA.some(d=>d.id===id))))){
   if(saved.starts)starts={...starts,...saved.starts};
   selection=saved.selection;selection[3]??='all';frequency.value=selection[3];mode=saved.mode;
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
  const filtered=pool().filter(d=>mode!==DIALOG||PVDialogues.has(d.id));
  const fallback=mode===DIALOG&&!filtered.length;
  const rows=fallback?DATA.filter(d=>inBand(d)&&PVDialogues.has(d.id)):filtered;
  const grouped=mode===3||mode===4,items=[];
  const mixed=shuffle(rows);
  const candidates=mode===5?[0,1].map(m=>mixed.filter(d=>count(d,m)>=3||
   (supplements[d.phrasal]&&m===Number(d.verb==='find')))):null;
  const gaps=shuffle(Array.from({length:10},(_,i)=>i%2));
  if(!mixed.length){sets.set(mode,{items,i:0,score:0});return}
  for(let i=0;i<(grouped?5:10);i++){
   const missing=mode!==5?0:starts[5]==='whole'?2:starts[5]==='random'?gaps[i]:Number(starts[5]==='particle');
   const pool=candidates?.[missing]?.length?candidates[missing]:mixed;
   const next=pool.find(x=>!items.some(item=>item.ids.includes(x.id)))||pool[i%pool.length];
   const choices=grouped?sample(rows,4):[next];
   if(grouped&&choices.length<4)break;
   const d=choices[0];
   const different=x=>x.gloss!==d.gloss&&x.phrasal!==d.phrasal;
   const others=grouped||mode===FLASH?[]:sample(rows.filter(different),3);
   if(!grouped&&mode!==FLASH&&others.length<3)others.push(...sample(DATA.filter(x=>inBand(x)&&different(x)&&!others.some(y=>y.gloss===x.gloss||y.phrasal===x.phrasal)),3-others.length));
   const options=grouped?shuffle(choices):shuffle([d,...others]);

   items.push({past:i%2===1,ids:choices.map(x=>x.id),options:options.map(x=>x.id),missing,answers:choices.map(()=>''),hint:0,checked:false});
  }
  sets.set(mode,{items,i:0,score:0,fallback});
 }
 const get=id=>DATA.find(d=>d.id===id);
 const phrase=(d,q)=>mode!==1?d.phrasal:[q.past?PVGrammar.forms(d.verb,d)[1]:d.id===15?'takes':d.verb,d.phrasal==='remind of'?'us':'',d.particle].filter(Boolean).join(' ');
 const option=(d,q)=>mode===0?d.gloss:phrase(d,q);
 // Tense belongs to the example, not to the learner's input. Some forms
 // (put, set, cut) cannot be disambiguated from spelling alone.
 const patterns={
  present:['Действие происходит регулярно или описывает факт. С этим подлежащим используется начальная форма.','Present Simple','V1',0],
  third:['Подлежащее в третьем лице единственного числа. В настоящем времени окончание получает только глагол.','Present Simple','V1 + s/es',4],
  past:['Событие завершилось в прошлом. В утвердительном предложении нужна вторая форма глагола.','Past Simple','V2',1],
  perfect:['Результат к настоящему моменту важен сейчас. После have или has нужна третья форма.','Present Perfect','V3',2],
  future:['Речь о будущем действии. После will, в том числе в сокращении ’ll, ставят начальную форму.','Future Simple','V1',0],
  progressive:['Действие происходит сейчас. После am, is или are используется форма с -ing.','Present Continuous','V-ing',3],
  passive:['Подлежащее испытывает действие. После was в прошедшем страдательном залоге нужна третья форма.','Past Simple Passive','V3',2],
  modal:['После модального глагола, в том числе при просьбе или отрицании, нужна начальная форма без to.','Modal verb + bare infinitive','V1',0],
  command:['В просьбе или указании глагол стоит в начальной форме без to.','Imperative','V1',0],
  suggest:['Это предложение сделать что-то вместе. После let’s ставят начальную форму.','Let’s + bare infinitive','V1',0],
  infinitive:['Здесь действие названо после to. Время выражает предыдущий глагол.','To-infinitive','V1',0],
  question:['В вопросе время и согласование передаются через do или does. Основной глагол остаётся в начальной форме.','Present Simple · Question','V1',0],
  pastQuestion:['Вопрос о прошлом уже содержит did. Вторую форму после него не ставят.','Past Simple · Question','V1',0],
  better:['После had better или сокращённого ’d better совет выражают начальной формой без to.','Had better + bare infinitive','V1',0],
  plan:['Речь о намерении в прошлом. В конструкции was going to после to нужна начальная форма.','Was going to + infinitive','V1',0]
 };
 function indexPatterns(groups){
  return new Map(Object.entries(groups).flatMap(([name,ids])=>ids.map(id=>[id,name])));
 }
 const cardPatterns=indexPatterns({
  present:[1,19,93,117,118,141],third:[13,115,138,140],
  future:[6,9,95,97,113,128,134,139],progressive:[38,51,73,92],
  command:[22,23,25,48,57,62,64,65,68,76,84,85,90,94,96,100,106,108,112,122,135],
  suggest:[3,20,32,41,43,66],infinitive:[33,37,67,129],passive:[70,107],
  modal:[7,10,14,21,44,79,91,121,124,132,133],question:[81,114,127],past:[184]
 });
 const dialoguePatterns=indexPatterns({
  present:[1,19,48,1122],third:[14],past:[27,87,103,113,148,151,220],
  perfect:[2,28,195,203],future:[45,145,184,394,848],progressive:[92],
  command:[85,215],suggest:[20,46,94,720],infinitive:[106,154,875],
  modal:[7,15,33,57,79,91,97,133,249,903],question:[188],pastQuestion:[84,98],better:[23],plan:[159]
 });
 function verbForms(d){
  const v=d.verb;
  const third=/[^aeiou]y$/.test(v)?v.slice(0,-1)+'ies':v+(/(s|x|z|ch|sh|o)$/.test(v)?'es':'s');
  return [...PVGrammar.forms(v,d),third];
 }
 function englishMatch(d,value,component){
  const forms=verbForms(d);
  const variants={burn:['burnt'],spell:['spelt'],fit:['fitted'],speed:['speeded'],focus:['focussed','focussing']};
  const answer=norm(value);
  return forms.concat(variants[d.verb]||[]).some(v=>answer===v+' '+d.particle||(d.chunk&&answer===v+' '+d.chunk)||
   (component&&answer===v)||(d.phrasal==='remind of'&&answer===v+' us of'));
 }
 function match(d,q,value){
  if(mode===0||mode===3){
   const valid=mode===0?[d.gloss,...d.gloss.split(/[,;]+/)]:[d.gloss];
   return valid.map(norm).includes(norm(value));
  }
  if(mode===5&&q.missing===1&&norm(value)===norm(d.particle))return true;
  return englishMatch(d,value,mode===5&&!q.missing);
 }
 function english(text){
  return esc(text).replace(/[a-zA-Z]+(?:[’'-][a-zA-Z]+)*/g,word=>'<span lang="en">'+word+'</span>');
 }
 function formHelp(d,q){
  let key;
  if(mode===DIALOG)key=dialoguePatterns.get(d.id);
  else if([0,1,2,5].includes(mode))key=q.past?'past':d.id===15?'third':'present';
  else key=cardPatterns.get(d.id)||(d.id<=141?'past':'present');
  const [why,name,label,index]=d.phrasal==='cut out for'?['Форма cut в сочетании с be означает пригодность к занятию.',key==='past'?'Past Simple':'Present Simple','V3',2]:patterns[key];
  const insert=d.id===183?'us':(mode===3||mode===4)?({59:'us',124:'me'}[d.id]||''):'';
  const form=[verbForms(d)[index],insert,d.chunk||d.particle].filter(Boolean).join(' ');
  const senses=byTerm.get(d.phrasal);
  return '<div class="pv-reason pv-form-help"><p>'+english(why)+'</p><p lang="en">'+esc(name)+'</p>'+
   '<p lang="en"><b>'+label+' · '+esc(form)+'</b></p><p>Значение в этом примере — '+esc(d.gloss)+'.</p>'+
   '<small>Значений в словаре — '+senses.length+'</small></div>';
 }
 function directions(){
  const labels=mode===5?[['random','Случайно'],['verb','Пропущен глагол'],['particle','Пропущена частица'],['whole','Всё выражение']]:mode===FLASH?[['random','Случайно'],['en','Сначала английский'],['ru','Сначала русский']]:[['en','Сначала английский'],['ru','Сначала русский']];
  return '<div class="pv-row">'+labels.map(([lang,label])=>btn('direction',lang,label,starts[mode]===lang)).join('')+'</div>';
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
  const tone=mode===3?' style="--row-tone:'+colors[i]+'"':'';
  return '<div class="pv-feedback '+(ok?'good':'bad')+(mode===3?' pv-matched':'')+'"'+tone+' role="status"><b data-index="'+(i+1)+'">'+(ok?'✓ Верно':'✕ Неверно')+'</b>'+
   (!ok?'<div>Ваш ответ — '+esc(answer)+other+'</div>':'')+'<p class="pv-result"><strong lang="en">'+esc(title)+'</strong> — '+esc(d.gloss)+'</p>'+
   '<div class="pv-guides"><details data-reason="'+i+'" '+(q.open?.[i]?'open':'')+'><summary>Логика выражения</summary>'+logic(d)+'</details><details data-reason="form-'+i+'" '+(q.open?.['form-'+i]?'open':'')+'><summary>Формы</summary>'+formHelp(d,q)+'</details></div>'+pair(ex.en,ex.ru,d)+'</div>';
 }
 const synonymMeanings=new Map();
 for(const rows of Object.values(PVSynonyms)){
  for(const [term,gloss,en,ru] of rows){
   if(!synonymMeanings.has(term))synonymMeanings.set(term,new Map());
   synonymMeanings.get(term).set(gloss,[en,ru]);
  }
 }
 // Contrast meanings, not the incidental wording of the sample sentences.
 const contrasts={
  'push down:lower':'называет результат — снижение уровня или положения. У push down важен и способ, давление сверху',
  'work into:incorporate':'подчёркивает включение в состав целого. У work into заметнее процесс постепенной интеграции',
  'give over:hand over':'выделяет сам момент передачи, тогда как give over может означать предоставление в пользование',
  'give up:quit':'часто означает окончательный отказ от занятия. У give up сильнее ощущается отказ от попыток или привычки',
  'give up:stop':'указывает на прекращение действия, тогда как give up часто подразумевает сознательный отказ от него',
  'find out:discover':'выделяет открытие нового факта. Find out также подходит для обычного получения сведений',
  'look for:seek':'формальнее и чаще употребляется с абстрактными целями, а look for естественно звучит и в бытовой речи',
  'look after:care for':'подчёркивает постоянную заботу. Look after может обозначать и краткий присмотр',
  'get along:manage':'прямо называет способность справиться с задачей, тогда как get along описывает, как идут дела',
  'turn down:refuse':'может выражать отказ сделать что-либо. Turn down обычно требует назвать то, от чего отказываются',
  'turn down:reject':'звучит категоричнее и подходит для официального отказа, turn down привычнее в разговоре',
  'bring up:mention':'допускает краткое упоминание, тогда как bring up часто вводит тему для обсуждения',
  'break down:fail':'обозначает любой сбой. Break down подчёркивает, что работающий механизм или процесс перестал функционировать',
  'come across:find':'описывает результат поиска или случайную находку. Для come across случайность существенна',
  'call off:cancel':'нейтрален и подходит для отмены брони или заказа. Call off особенно естественно для отмены намеченного события',
  'run out of:exhaust':'подчёркивает полное расходование запаса. Run out of описывает положение человека, у которого ничего не осталось',
  'pick up:collect':'делает акцент на получении или сборе, а pick up часто подразумевает, что за кем-то или чем-то заезжают',
  'set up:establish':'часто означает официальное учреждение организации. Set up охватывает и практическую подготовку к работе',
  'point out:indicate':'нейтрально указывает на признак, тогда как point out намеренно привлекает внимание собеседника',
  'keep going':'подчёркивает, что человек не сдаётся или движется дальше, даже если трудно',
  'keep on':'показывает продолжение или повторение действия, иногда с оттенком раздражения',
  'carry on':'означает продолжить начатое дело, в том числе после перерыва',
  'carry on with':'называет дело, к которому возвращаются или которое продолжают',
  'go on with':'выделяет продолжение уже начатого занятия',
  'get on with':'часто звучит как призыв заняться делом или вернуться к работе',
  continue:'нейтрально обозначает продолжение без оценки усилий',
  persist:'подчёркивает настойчивость вопреки трудностям или возражениям',
  postpone:'обозначает намеренный перенос на более поздний срок и чаще встречается в официальной речи',
  delay:'допускает и непредвиденную задержку, когда никто не менял план',
  defer:'подчёркивает сознательное решение отложить действие, часто в деловом контексте',
  depart:'указывает на отправление, при этом способ передвижения не важен',
  'lift off':'выделяет сам момент отрыва от поверхности',
  remove:'нейтрально описывает удаление или снятие предмета, часто в инструкциях',
  'slip off':'подразумевает, что вещь легко соскальзывает',
  'peel off':'передаёт усилие, с которым отделяют плотно прилегающую вещь',
  '1:click':'подчёркивает мгновенную симпатию при знакомстве, а не длительные отношения',
  '2:recover':'выделяет возвращение к нормальному состоянию после болезни или потрясения',
  '63:go on':'с формой на -ing продолжает то же действие, а с инфинитивом вводит следующее'
 };
 function synopsis(d,rows){
  if(rows.length===1)return '';
  const text=['У '+d.phrasal+' основной смысл в этом сравнении — «'+d.gloss+'».'];
  const roles=Array.from(PVParticleRoles.get(d.id)?.values()||[]).filter(Boolean);
  if(roles.length&&roles.every(x=>!/[a-z]/i.test(x)))text.push('В сочетании важен оттенок «'+roles.join('», «').toLowerCase()+'».');
  const used=new Set();
  for(const [term,gloss] of rows.slice(1)){
   const related=byTerm.get(term)?.find(x=>x.gloss===gloss);
   const rule=related&&ruleFor(d.id,related.id);
   const cue=contrasts[d.id+':'+term]||contrasts[d.phrasal+':'+term]||(!related&&contrasts[term])||
     (d.id===63&&contrasts[term])||([15,184].includes(d.id)&&contrasts[term]);
   if(cue){text.push('Вариант '+term+' '+cue+'.');continue}
   const tip=rule?.tips[rule.ids.indexOf(related.id)];
   const note=related&&noteFor(related);
   const detail=tip||(note&&/^[А-ЯЁ]/.test(note)&&!/примере|в этом контексте/i.test(note)?note:'');
   if(gloss===d.gloss)text.push('Близкий смысл передаёт и '+term+'.');
   else text.push('У '+term+' акцент на значении «'+gloss+'».');
   if(detail&&!used.has(detail)){text.push(detail);used.add(detail)}
   if(rule&&!used.has(rule.note)&&(!rule.tips.length||rule.ids.length===2)){
    text.push(rule.note);used.add(rule.note);
   }
  }
  if(d.id===63)text.push('Для нейтрального рассказа о продолжении действия эти варианты сближаются. Когда важны упорство, повтор или возвращение к делу, замена меняет акцент.');
  else if(d.id===20)text.push('Варианты сближаются при переносе планов. Если речь только об опоздании, put off меняет смысл.');
  else if(!used.size&&rows.slice(1).some(([t])=>!t.includes(' ')))text.push(d.mode==='s'?'У '+d.phrasal+' местоимение ставится между глаголом и частицей. При замене одним глаголом оно следует за ним.':d.mode==='i'?'У '+d.phrasal+' действие относится к самому подлежащему. Прямая замена возможна, если не приходится вводить объект действия.':'У '+d.phrasal+' дополнение следует после «'+d.particle+'». При замене важно сохранить эту связь с объектом.');
  return '<section class="pv-syn-summary"><h4>Как выбрать и когда можно заменить</h4><p>'+english(text.join(' '))+'</p></section>';
 }
 function synonyms(d,q){
  const main=[d.phrasal,d.gloss,d.ex.replace(/[{}]/g,''),d.exRu];
  const phrasal=alternatives(d,2).map(x=>[x.phrasal,x.gloss,x.ex.replace(/[{}]/g,''),x.exRu]);
  const ordinary=PVSynonyms[d.id]||[];
  if(d.id===63)phrasal.unshift(['keep going','продолжать, не останавливаться','He was tired, but he kept going.','Он устал, но не остановился.']);
  const choices=new Map();
  // Interleave both sources before applying the limit.
  for(let i=0;i<Math.max(phrasal.length,ordinary.length)&&choices.size<8;i++){
   for(const row of [phrasal[i],ordinary[i]]){
    if(!row||choices.size===8)continue;
    const key=norm(row[0]);
    if(key!==norm(d.phrasal)&&!choices.has(key))choices.set(key,row);
   }
  }
  const options=[...choices.values()];
  q.selected??=options.slice(0,3).map((_,i)=>i);
  const rows=[main,...q.selected.map(i=>options[i]).filter(Boolean)];
  const picker=options.map(([term],i)=>{
   const on=q.selected.includes(i);
   return '<button type="button" lang="en" data-pv-synonym="'+i+'" aria-pressed="'+on+'" '+(!on&&rows.length===4?'disabled':'')+'>'+esc(term)+'</button>';
  }).join('');
  const columns=rows.map(([t,g,en,ru])=>{
   const senses=new Map();
   const add=(gloss,en,ru)=>{
    if(gloss&&en&&ru&&norm(gloss)!==norm(g)&&!senses.has(norm(gloss)))senses.set(norm(gloss),[gloss,en,ru]);
   };
   for(const x of byTerm.get(t)||[])add(x.gloss,x.ex.replace(/[{}]/g,''),x.exRu);
   for(const x of baseInfo[t]?.baseSenses||[])add(x.tr,x.en,x.ru);
   for(const [gloss,example] of synonymMeanings.get(t)||[])add(gloss,...example);
   const list=[...senses.values()];
   const extra=list.length?'<div class="pv-other-tabs">'+list.map(([gloss],i)=>btn('other',i,gloss)).join('')+
    '</div><div aria-live="polite">'+list.map(([,en,ru])=>'<div class="pv-other-sense" hidden>'+pair(en,ru)+'</div>').join('')+'</div>':'';
   return '<section><strong lang="en">'+esc(t)+'</strong><p>'+esc(g)+'</p>'+pair(en,ru)+
    (extra?'<details><summary>Другие значения</summary>'+extra+'</details>':'')+'</section>';
  }).join('');
  return '<div class="pv-syn-picker">'+picker+'</div><small>Выбрано '+(rows.length-1)+' из 3. Снимите выделение, чтобы заменить слово.</small>'+
   '<div class="pv-near" style="--columns:'+rows.length+'">'+columns+'</div>'+synopsis(d,rows);
 }
 function flash(d,q){
  const first=starts[FLASH]==='random'?q.first:starts[FLASH];
  const english=(first==='en')!==!!q.flipped;
  const heading=english?d.phrasal:d.gloss,example=english?d.ex.replace(/[{}]/g,''):d.exRu;
  const face='<button type="button" class="pv-face" data-pv-flip="1" lang="'+(english?'en':'ru')+'"><strong>'+esc(heading)+'</strong><span>'+esc(example)+'</span><small lang="ru">↻ Перевернуть</small></button>';
  const buttons=q.flipped?'<div class="pv-row">'+btn('panel','logic','Логика выражения',q.panel==='logic')+btn('panel','syn','Синонимы',q.panel==='syn')+'</div>':'';
  const panel=q.panel?'<section class="pv-card-panel"><button type="button" data-pv-panel="close" aria-label="Закрыть справку">✕</button>'+'<h4><span lang="en">'+esc(d.phrasal)+'</span> — '+esc(d.gloss)+'</h4>'+
   (q.panel==='logic'?logic(d):synonyms(d,q))+'</section>':face;
  return '<div class="pv-flash">'+panel+buttons+'</div>';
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
 function hintParts(d){
  const parts=d.particle.split(' ');
  const clues=['Глагол — '+baseMeaning(d)];
  parts.forEach((part,i)=>{
   const extra=Object.hasOwn(componentGloss,part);
   const prep=['with','to','at','for','from','of','into','onto','against','about','as','toward','upon','without','after'].includes(part)
     ||(i===parts.length-1&&(parts.length>1||d.mode==='n'));
   const role=PVParticleRoles.get(d.id)?.get(part)||componentGloss[part]||PVParticleGuide[part]?.[0]||shade(d);
   clues.push((extra?'Компонент':prep?'Предлог':'Частица')+' — '+role);
  });
  return '<small>('+clues.length+' части · '+clues.map(x=>x.split(' — ')[0].toLowerCase()).join(' + ')+')</small><br>'+clues.map(esc).join('<br>');
 }
 function render(animate=false){
  clearTimeout(timer);
  wireObserver.disconnect();
  if(!sets.has(mode)||mode===DIALOG&&(!sets.get(mode).items.length||
    sets.get(mode).items.some(item=>!PVDialogues.has(item.ids[0]))))create();
  if(mode===FLASH){
   const items=sets.get(mode).items;
   const mix=shuffle(items.map((_,i)=>i%2?'ru':'en'));
   items.forEach((item,i)=>item.first??=mix[i]);
  }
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
  const back='<button type="button" data-pv-back="1" '+(!set.i?'disabled':'')+'>← Назад</button>';
  const move='<div class="pv-step">'+back+btn('next',1,'Далее →')+'</div>';
  const grouped=mode===3||mode===4;
  const header='<div class="pv-head"><strong>'+types[mode]+'</strong>'+
   (q?btn('new',1,'⟳ Новые '+(grouped?'5 заданий':mode===FLASH?'10 карточек':'10 вопросов')):'')+
   '<span>'+Math.min(set.i+1,set.items.length)+' / '+set.items.length+score+'</span></div>';
  if(!q){task.innerHTML=header+(set.items.length?'<div class="pv-ended"><p>Набор завершён.</p>'+btn('new',1,'Новый вопрос')+back+'</div>':mode===DIALOG?'В этой подборке нет диалогов. Выберите другую тему или все базовые глаголы.':'Недостаточно разных вариантов. Расширьте фильтр.');return}
  const rows=q.ids.map(get),d=rows[0];
  const intro=header+'<p>'+(mode===5&&q.missing===2?'Восстановите всё английское выражение по переводу.':descriptions[mode])+'</p>'+(set.fallback?'<p class="pv-fallback">Для выбранного фильтра нет диалогов. Показаны диалоги по всем темам.</p>':'');
  if(mode===FLASH){task.innerHTML=intro+directions()+flash(d,q)+move;return}
  if(mode===4){
   q.done??=rows.map(()=>q.checked);
   if(activeField<0||q.done[activeField])activeField=q.done.indexOf(false);
  }
  const local=PVGrammar.generate(d,{time:q.past?0:1,aspect:0,options:[-1,0,-1]})[0];
  const full=local.en;
  const ru=local.ru;
  const verb=q.past?PVGrammar.forms(d.verb,d)[1]:d.id===15?'takes':d.verb;
  const middle=d.phrasal==='remind of'?' us ':' ';
  const surface=verb+middle+(d.chunk||d.particle);
  const blank=full.replace(surface,'___');
  const partial=d.chunk?full.replace(surface,q.missing?verb+' ___':'___ '+d.chunk):full.replace(surface,(q.missing?verb:'___')+middle+(q.missing?'___':d.particle));
  const gapRu=ru.replace(d.id===13?(q.past?'были похожи':'похожи'):d.id===15?(q.past?'взлетел':'взлетает'):d.forms.split(' ')[+q.past],'___');
  const prompts=[d.phrasal,blank,d.gloss,'','',(q.missing===2?'___':q.missing?d.verb+' ___':'___ '+d.particle)+' · '+d.gloss];
  let h=intro+(mode===5?directions():'')+(mode===DIALOG?directions()+conversation(d,q):prompts[mode]?'<p class="pv-question"><b>'+esc(prompts[mode])+'</b>'+(mode===1?'<small class="pv-tense">'+(q.past?'Past Simple':'Present Simple')+'</small>':'')+'</p>':'');
  const hints=mode===0?[full,gapRu]:mode===1?[ru,partial]:[mode===5&&q.missing!==2?partial:blank,ru];
  const clue=q.explain?hintParts(d):'';
  const field=(r,i)=>'<div class="pv-answer-cell"><label>'+esc(mode===4?r.gloss:'Ответ')+' <input autocomplete="off" data-pv-field="'+i+'" value="'+esc(q.answers[i])+'" '+((q.checked||q.done?.[i])?'disabled':'')+'></label>'+(!q.checked&&!q.done?.[i]&&(window.SpeechRecognition||window.webkitSpeechRecognition)?btn('mic',i,'🎙'):'')+(mode===4?(q.done[i]?feedback(r,q,i):'<button type="button" data-pv-one="'+i+'" '+(q.answers[i].trim()?'':'disabled')+'>Проверить</button>'):'')+'</div>';
  if(mode===4)h+='<div class="pv-step-head">'+move+'</div>';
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
   else if(mode===DIALOG)h+='<div class="pv-hints"><div>'+btn('hint',1,'Перевод '+q.hint+'/2',q.hint>0)+'<p>'+(q.hint===0?'Реплика с пропуском':q.hint===1?'Показать весь перевод':'Скрыть перевод')+'</p></div><div>'+btn('explain',1,'Намёк',q.explain)+(q.explain?'<p>'+clue+'</p>':'')+'</div><div>'+variants+'</div></div>';
   else if(mode!==3)h+='<div class="pv-hints"><div>'+btn('hint',1,'Подсказка '+q.hint+'/2')+hints.slice(0,q.hint).map(s=>'<p>'+esc(s)+'</p>').join('')+'</div><div>'+btn('explain',1,'Уточнить значение',q.explain)+(q.explain?'<p>'+clue+'</p>':'')+'</div><div>'+variants+'</div></div>';
  }else{
   if(mode===3)h+='<div class="pv-step-head">'+move+'</div>';
   if(mode!==4)h+='<div role="status" class="'+(mode===3?'pv-match-results':'')+'">'+rows.map((r,i)=>feedback(r,q,i,[0,1,2,5].includes(mode)?local:null)).join('')+'</div>';
  }
  if(!grouped||mode===3&&!q.checked)h+=move;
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
 const search=host.querySelector('#pv-find-verb'),menu=host.querySelector('#pv-suggest');
 let active=-1;
 function hideList(){
  active=-1;menu.hidden=true;search.setAttribute('aria-expanded','false');search.removeAttribute('aria-activedescendant');
 }
 function selectVerb(verb){
  hideList();search.value='';
  if(verb===sub.value)return;
  sub.value=verb;sub.dispatchEvent(new Event('change',{bubbles:true}));
 }
 function suggest(){
  const q=norm(search.value);
  hideList();
  if(!q)return;
  const matches=[...sub.options].slice(1).filter(o=>o.value.startsWith(q));
  menu.innerHTML=matches.map((o,i)=>'<div id="pv-option-'+i+'" role="option" data-verb="'+esc(o.value)+'">'+esc(o.value)+'</div>').join('')||'<span>Нет совпадений</span>';
  menu.hidden=false;search.setAttribute('aria-expanded','true');
 }
 search.addEventListener('input',suggest);
 search.addEventListener('focus',suggest);
 search.addEventListener('blur',hideList);
 menu.onmousedown=e=>e.preventDefault();
 menu.onclick=e=>{if(e.target.dataset.verb)selectVerb(e.target.dataset.verb)};
 search.onkeydown=e=>{
  e.stopPropagation();
  if(e.key==='Escape'){hideList();return}
  if(menu.hidden)return;
  const options=menu.querySelectorAll('[role=option]');
  if(!options.length)return;
  if(e.key==='Enter'){e.preventDefault();selectVerb(options[Math.max(0,active)].dataset.verb);return}
  if(!['ArrowDown','ArrowUp'].includes(e.key))return;
  e.preventDefault();
  active=(active<0?(e.key==='ArrowDown'?0:options.length-1):active+(e.key==='ArrowDown'?1:-1)+options.length)%options.length;
  options.forEach((o,i)=>o.setAttribute('aria-selected',i===active));
  search.setAttribute('aria-activedescendant',options[active].id);
  options[active].scrollIntoView({block:'nearest'});
 };
 host.onchange=e=>{
  if(!e.target.matches('select'))return;
  if([...sets.values()].some(s=>s.i<s.items.length&&(s.i||s.items[0]?.answers.some(Boolean)))&&!confirm('Сменить фильтр и начать новые наборы?')){
   [topic.value,sub.value,level.value,frequency.value]=selection;return;
  }
  selection=[topic.value,e.target===topic?'all':sub.value,level.value,frequency.value];
  subgroups();
  if(![...sub.options].some(o=>o.value===selection[1]))selection[1]='all';
  sub.value=selection[1];
  search.value='';hideList();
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
  if(!e.target.matches('[data-pv-field]'))return;
  const set=sets.get(mode),q=set.items[set.i];
  activeField=+e.target.dataset.pvField;q.answers[activeField]=e.target.value;
  if(mode===4){
   task.querySelector('[data-pv-one="'+activeField+'"]').disabled=!q.answers[activeField].trim();
   task.querySelector('[data-pv-submit]').disabled=!q.answers.some((x,i)=>!q.done[i]&&x.trim());
  }
  save();
 };
 host.addEventListener('focusin',e=>{if(e.target.matches('[data-pv-field]'))activeField=+e.target.dataset.pvField});
 host.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing&&e.target.matches('input')){e.preventDefault();if(e.target.value.trim())check(mode===4?+e.target.dataset.pvField:null)}};
 host.onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  const a=b.dataset,s=sets.get(mode),q=s?.items[s.i];
  if(a.pvDictionary){document.querySelector('[data-tab="tracker"]').click();return}
  if(a.pvMode){
   mode=+a.pvMode;

   activeField=0;render();return;
  }
  if(a.pvNew){create();activeField=0;render();return}
  if(a.pvBack||a.pvNext){
   s.i=Math.max(0,Math.min(s.items.length,s.i+(a.pvBack?-1:1)));
   activeField=0;render();
   task.scrollIntoView({block:'nearest'});
   return;
  }
  if(!q)return;
  if(a.pvOther!==undefined){
   const box=b.closest('details');
   box.querySelectorAll('[data-pv-other]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
   box.querySelectorAll('.pv-other-sense').forEach((x,i)=>x.hidden=i!==+a.pvOther);
   return;
  }
  if(a.pvDirection){
   if(starts[mode]===a.pvDirection)return;
   starts[mode]=a.pvDirection;
   if(mode===5){create();render();return}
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
  if(a.pvSynonym!==undefined){
   const id=+a.pvSynonym;
   if(q.selected.includes(id))q.selected=q.selected.filter(x=>x!==id);
   else if(q.selected.length<3)q.selected.push(id);
   const left=b.parentElement.scrollLeft;
   render();
   task.querySelector('.pv-syn-picker').scrollLeft=left;
   task.querySelector('[data-pv-synonym="'+id+'"]').focus({preventScroll:true});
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
   if(!q.frozen&&(mode===5&&q.missing!==2||mode===1&&q.hint===2)){
    const d=get(q.ids[0]);
    const choices=shuffle(peers(d,q.missing));
    const extra=unique(choices.map(x=>x.phrasal)).slice(0,3).map(t=>choices.find(x=>x.phrasal===t).id);
    q.options=shuffle([d.id,...extra]);
    if(extra.length<3&&supplements[d.phrasal]&&q.missing===Number(d.verb==='find')){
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
     if(activeField<0||q.done[activeField])activeField=q.done.indexOf(false);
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
 function training(open){
  section.hidden=!open;
  root.classList.toggle('pv-training-open',open);
  const trigger=tabs.querySelector('[data-pv-train]');
  if(trigger)trigger.setAttribute('aria-pressed',String(open));
  if(open){
   tabs.querySelectorAll('[data-pv-view],[data-pv-saved]').forEach(x=>x.setAttribute('aria-pressed','false'));
   history.replaceState(null,'',hash);
   render();
  }else if(location.hash===hash)history.replaceState(null,'','#phrasal');
 }
 tabs.addEventListener('click',e=>{
  if(e.target.closest('.personal-filter')&&root.classList.contains('pv-training-open'))training(false);
 },true);
 tabs.addEventListener('click',e=>{
  if(e.target.closest('[data-pv-train]'))training(true);
  else if(e.target.closest('[data-pv-view],[data-pv-saved]'))training(false);
 });
 const openLink=()=>{
  if(location.hash!==hash)return;
  tab.click();
  training(true);
 };
 document.querySelector('nav.tabs').addEventListener('click',e=>{
  const selected=e.target.closest('[data-tab]');
  if(!selected)return;
  if(selected===tab){
   training(false);
   Phrasal.render();
  }else if(location.hash===hash)history.replaceState(null,'',location.pathname+location.search);
 });
 window.addEventListener('hashchange',openLink);
 setTimeout(openLink);
 render();
};
