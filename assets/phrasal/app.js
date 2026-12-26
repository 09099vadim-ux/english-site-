window.Phrasal=(()=>{
'use strict';
const bank=window.PhrasalBank, $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const unique=a=>[...new Set(a)],cap=s=>s[0].toUpperCase()+s.slice(1);
const byTerm=new Map(),settings=new Map(),types={s:'Разделяемые',n:'Неразделяемые',t:'Трёхчастные',i:'Непереходные'};
const frequency=['Основные','Дополнительные','Редкие'],viewLabels=['По базовому глаголу','По частице','По темам','По разделяемости'];
const topics={clothes:'Одежда',travel:'Путешествия',study:'Учёба',tech:'Технологии',emotions:'Эмоции',service:'Сервис',quality:'Качество',process:'Процессы',talk:'Общение'};
const btn=(a,v,title,active=false)=>`<button type="button" data-pv-${a}="${esc(v)}" aria-pressed="${active}">${esc(title)}</button>`;
const pair=(en,ru)=>`<div class="pv-pair"><b lang="en">${esc(en)}</b><div>${esc(ru)}</div></div>`;
const dot=d=>`<i class="pv-dot f${d.freq}" title="${frequency[d.freq]}" aria-label="${frequency[d.freq]}"></i>`;
const labels=d=>d.keys.map(k=>btn('help',k,types[k])).join('');
const example=d=>pair(d.ex.replace(/[{}]/g,''),d.exRu);
const fold=(title,body,open=false)=>`<details ${open?'open':''}><summary>${esc(title)}</summary>${body}</details>`;
const root=$('[data-section="tracker"]'),cards=$('#cards');
let view=0,filter='all',current,main;
const helpWindows=new Map();
const guides=new Map();
const contrasts=[
'For задаёт цель поиска, after — заботу, into — расследование, forward to — ожидание, up to — уважение. После forward to возможна форма на -ing.',
'Для отношений get on with близко к get along with. Over означает восстановление, through — прохождение испытания или успешную связь.',
'Go on сообщает о продолжении, with называет занятие, about часто выдаёт раздражение слушателя.',
'Off отделяет предмет или обозначает отрыв от земли, on добавляет обязанность, over передаёт контроль, up вводит занятие.',
'Off переносит событие, on добавляет одежду, out прекращает горение, forward выдвигает идею. Put up with выражает терпимость.',
'Родители bring up a child, ребёнок grows up. Bring about вызывает изменения, bring back возвращает прежнее.',
'Across — случайная находка, up with — идея, out — выход в свет, down with — начало болезни.',
'Make up создаёт историю или восстанавливает отношения. For после up указывает на компенсацию. Make out требует распознавания, make for задаёт направление.',
'Up и down меняют уровень в разные стороны. Out раскрывает итог, into обозначает превращение.',
'Запас сам runs out. Когда речь о людях, называют ресурс после of. Into — встреча, over — наезд.',
'Think of часто означает появление идеи. Think about подчёркивает процесс размышления. В вопросе о мнении возможны оба.',
'Look at направляет взгляд, look for задаёт поиск, watch предполагает наблюдение, see — восприятие.',
'At указывает на точку, in — на город или страну. Arrive at a decision имеет переносное значение.',
'With указывает на собеседника или мнение, on — на совместное решение, to — на принятые условия.',
'Result in и lead to идут от причины к следствию. Result from меняет направление объяснения.',
'Depend on выражает зависимость или условие. Rely on выделяет доверие. При описании поддержки возможны оба.',
'Care about показывает важность, care for — конкретный уход. В предложении Would you care for…? это вежливое предложение.',
'To вводит собеседника, about — тему. Speak обычно звучит официальнее, talk предполагает обмен репликами.',
'В значении ухода take off подчёркивает внезапность, head out — сам выход. Set off и set out чаще описывают начало пути. Для взлёта самолёта подходит take off.',
'Put on — надеть, take off — снять, try on — проверить посадку. Dress up означает нарядиться, предмет одежды можно не называть.',
'Switch off и turn off взаимозаменяемы для большинства приборов. Shut down подразумевает завершение работы системы.',
'Give up — отказаться от занятия, give away — отдать вещь другому, throw away — избавиться от неё.',
'Pick up описывает неформальное усвоение, take in — понимание информации, take up — начало увлечения.',
'В гостинице check in и check out отмечают прибытие и отъезд. Для учётной записи обычно говорят log in и log out.',
'Write down нейтрально обозначает запись, take down часто связано с диктовкой, put down подходит для внесения данных в список.',
'Call off отменяет событие. Put off переносит его на потом. Hold off часто означает выждать перед решением.',
'Wake up — проснуться, get up — встать с постели, stand up — подняться на ноги из сидячего положения.',
'Break down описывает отказ механизма. Fall apart — разрушение целого. Run down часто относится к разрядке батареи.',
'Fill out означает заполнить бланк. Hand in и turn in подходят для передачи готовой работы преподавателю.',
'Show up и turn up обозначают появление. Drop by предполагает короткий визит.',
'Keep up with — сохранять одинаковый темп. Fall behind — начать отставать, lag behind — уже отставать.'
];
const groups=bank.groups.map((s,i)=>({terms:s.split(' / '),note:contrasts[i]}));
const baseInfo={};
function prepare(){
 Object.assign(THEME_LABEL,topics);
 for(const [id,label] of Object.entries(topics))THEMES.push({id,label});
 document.addEventListener('DOMContentLoaded',()=>{
  for(const v of JSON.parse($('#vf-data').textContent).verbs)baseInfo[v.id]=v;
  for(const d of DATA){
   const sense=baseInfo[d.verb]?.entries.find(e=>e.term===d.phrasal)?.meanings.find(m=>m.tr===d.gloss);
   if(sense){d.detail=sense;d.index+=' '+[sense.logic,sense.register,sense.wordOrder,sense.comparison?.note].join(' ').toLowerCase()}
  }
  render();
 });
 const hints=new Map();
 document.querySelectorAll('[data-section="particles"] .guide-card').forEach(el=>{
  const key=el.querySelector('.pword').textContent.trim();
  guides.set(key,el.querySelector('.desc').textContent);
  el.querySelectorAll('li').forEach(li=>hints.set(li.querySelector('.en')?.textContent,el.querySelector('.logic').textContent));
 });
 bank.rows.forEach(([term,ru,en,topic,mode,obj,forms,subject,rsub,freq,ruForms],i)=>{
  const [verb,...tail]=term.split(' '),particle=tail.join(' '),old=DATA[i];
  const d=old||{id:i+1,verb,phrasal:term,theme:topic,en,ru,ex:cap(subject)+' '+verb+(term==='remind of'?' us':'')+' {'+particle+'}'+(obj?' '+obj:'')+'.',exRu:cap(rsub)+' '+forms.split(' ')[0]+' '+forms.split(' ').slice(3).join(' ')+'.'};
  if(!old)DATA.push(d);
  if(!VERBS.includes(verb))VERBS.push(verb);
  const keys=mode==='n'&&tail.length>1&&!['call into question','take care of'].includes(term)?['t','n']:[mode];
  const pattern=mode==='s'?term+' + noun / '+verb+' + it + '+particle:mode==='i'?term+' · без прямого дополнения':term==='remind of'?'remind someone of something':term+' + объект';
  const meaningId='pv-'+d.id;
  Object.assign(d,{ruForms,meaningId,phrasalVerbId:term.replaceAll(' ','-'),gloss:ru,particle,keys,mode,obj,forms,subject,rsub,freq,pattern,topics:unique([topic||d.theme,d.theme])});
  if(!byTerm.has(term))byTerm.set(term,[]);
  byTerm.get(term).push(d);
  const related=groups.filter(g=>g.terms.includes(term));
  d.related=related;
  if(term==='take off'&&mode==='s')d.topics=['clothes'];
  if(d.id===15)d.topics=['travel'];
  if(d.id===184)d.topics=['clothes'];
  if(d.id===45)d.en='arrange a meeting';
  if(d.id===107)d.en='raise a child';
  if(d.id===61)d.en='delay a decision';
  if(d.id===60)d.en='wait for something better';
  if(d.id===31)d.en='lose charge';
  if(mode==='n'&&tail.length===1&&!['make up','take after','get over','get through'].includes(term))d.pattern='Глагол с предлогом · '+d.pattern;
  if(['look forward to','adapt to','set about','go about','think about','get away with'].includes(term))d.pattern+=' / V-ing';
  if(d.id===15)d.en='leave the ground';
  if(d.id===79)d.en='collect someone';
  if(d.id===85)d.en='switch off';
  if(d.id===86)d.en='arrive';
  if(d.id===87)d.en='reject';
  if(d.id===118)d.en='have a good relationship';
  if(d.id===134)d.en='go to bed';
  if(!old)d.exRu=d.exRu.replace(' .','.');
  if(d.id===45)d.gloss='организовать';
  if(!old&&term==='take off'&&mode==='s'){d.ex='She took {off} her jacket.';d.exRu='Она сняла куртку.'}
  d.tip ||= hints.has(term)?'Ассоциация частицы по справочнику — '+hints.get(term)+'.':related[0]?.note||'Ориентир в контексте — '+d.exRu;
  d.logic=d.tip+' '+(mode==='i'?'Здесь действие описывает само подлежащее, без прямого дополнения.':mode==='s'?'Короткое личное местоимение ставится между глаголом и частицей.':term==='remind of'?'Сначала укажите, кому напомнили, затем о чём.':'Зависимое слово ставится после всей конструкции.');
  if(d.id===293)d.logic='В США об испортившейся еде чаще говорят go bad. Вариант go off характернее для британской речи.';
  if(d.id===13)d.logic='Сходство с родственником выражается через take after + человек. В этом значении обычно используется Simple.';
  if(d.id===15)d.logic='Самолёт отрывается от земли. В этом значении глагол не требует дополнения.';
  if(d.id===184)d.logic='Здесь off передаёт отделение одежды от тела. С местоимением говорите take it off.';
  d.index=[term,d.ru,ru,d.en,d.ex,d.exRu,d.logic,d.pattern,...d.topics.map(k=>THEME_LABEL[k]),...keys.map(k=>types[k]),...related.map(g=>g.terms.join(' ')+' '+g.note)].join(' ').toLowerCase().replace(/[{}]/g,'');
 });
}
function compare(d){
 const regular={watch:pair('We watch the birds.','Мы наблюдаем за птицами.'),see:pair('We see the birds.','Мы видим птиц.')};
 return d.related.map(g=>'<p>'+g.note+'</p><div class="pv-grid">'+g.terms.map(t=>'<section><strong>'+esc(t)+'</strong>'+(regular[t]||byTerm.get(t).map(r=>'<p>'+btn('open',r.id,r.gloss)+'</p><small>'+esc(r.pattern)+'</small>'+example(r)).join(''))+'</section>').join('')+'</div>').join('');
}
function base(d){
 const v=baseInfo[d.verb],x=v?.baseSenses?.[0];
 return '<div class="pv-grid"><section><b>'+d.verb+'</b> '+esc(x?.tr||v?.tr||baseGloss[d.verb])+(x?pair(x.en,x.ru):'')+'</section><section><b>'+d.phrasal+'</b> '+esc(d.gloss)+example(d)+'</section></div><p>'+esc(d.logic)+'</p>';
}
const baseGloss={account:'считать, объяснять',adapt:'приспосабливать',comply:'подчиняться',draw:'рисовать',reach:'достигать',head:'направляться',try:'пробовать',dress:'одевать',button:'застёгивать',zip:'застёгивать молнию',fall:'падать',knock:'стучать',stand:'стоять',eat:'есть',calm:'успокаивать',switch:'переключать',deal:'раздавать',aim:'целиться',arrive:'прибывать',laugh:'смеяться',drop:'ронять',sit:'сидеть',stay:'оставаться',leave:'покидать',lag:'отставать',dispose:'располагать',consist:'состоять',remind:'напоминать',ask:'спрашивать',back:'поддерживать',log:'регистрировать',wake:'просыпаться',end:'заканчивать',depend:'зависеть',listen:'слушать',wait:'ждать',apply:'применять',agree:'соглашаться',believe:'верить',care:'заботиться',focus:'сосредоточиться',result:'проистекать',rely:'полагаться'};
function entry(d,group){
 const others=byTerm.get(d.phrasal).filter(r=>r!==d&&!r.topics.includes(group));
 return `<article class="card" data-id="${d.id}" data-learned="${learned.has(d.id)}">
 <header><button data-pv-open="${d.id}" class="pv-term">${esc(d.phrasal)}</button> <button class="speak-btn" data-speak="${esc(d.phrasal)}" aria-label="Озвучить ${esc(d.phrasal)}">🔊</button></header>
 <div class="pv-tags">${labels(d)}</div><h4>${dot(d)}${esc(d.gloss)}</h4><small>${esc(d.en)}</small>
 ${example(d)}
 ${fold('Нюансы','<p>'+esc(d.logic)+'</p><b>'+esc(d.pattern)+'</b>')}
 ${d.related.length?fold('Сравнения','<button data-pv-open="'+d.id+'" data-compare>Сравнить · '+esc(d.related[0].terms.join(' / '))+'</button>'):''}
 ${fold('С базовым глаголом',base(d))}
 ${view===2&&others.length?fold('Другие значения ('+others.length+')','<h4>Другие значения этого выражения</h4>'+others.map((r,i)=>'<h4>'+(i+1)+'. '+btn('open',r.id,r.gloss)+'</h4>'+labels(r)+example(r)+'<p>'+esc(r.logic)+'</p>'+esc(r.pattern)).join('')):''}
 <label class="check"><input type="checkbox" data-pv-check="${d.id}" ${learned.has(d.id)?'checked':''}> Выучено</label></article>`;
}
const groupKeys=d=>[[d.verb],[d.particle.split(' ')[0]],d.topics,d.keys][view];
const name=k=>view===2?THEME_LABEL[k]:view===3?types[k]:k;
function render(){
 const list=DATA.filter(d=>(state.theme==='all'||d.topics.includes(state.theme))&&(state.verb==='all'||d.verb===state.verb)&&(state.particle==='all'||d.particle===state.particle)&&(!state.unlearned||!learned.has(d.id))&&(byTerm.has(state.search)?d.phrasal===state.search:state.search.split(/\s+/).every(t=>d.index.includes(t))));
 if(state.sort!=='id')list.sort((a,b)=>a[state.sort].localeCompare(b[state.sort]));
 const keys=unique(DATA.flatMap(groupKeys));
 if(view<2)keys.sort();
 $('#pv-tabs').innerHTML=viewLabels.map((s,i)=>btn('view',i,s,i===view)).join('')+btn('train',1,'Упражнения');
 $('#pv-options').innerHTML=[btn('group','all','Все',filter==='all'),...keys.map(k=>btn('group',k,name(k),filter===k))].join('');
 $('#pv-rules').hidden=view!==3;
 $('#pv-guide').hidden=view!==1;
 const explanations={
 s:'Pick up the book. / Pick the book up. — Подними книгу. С личным местоимением только Pick it up. В Pick up it нарушен порядок дополнения.',
 n:'Look after the child. / Look after him. — Присматривай за ребёнком / за ним. В Look the child after дополнение ошибочно отделено от предлога.',
 t:'Put up with the noise. — Мириться с шумом. Дополнение идёт после with. В look forward to после to возможна форма на -ing.',
 i:'The plane took off. — Самолёт взлетел. Здесь нет прямого дополнения. В She took off her jacket («Она сняла куртку») значение уже переходное.'
 };
 const visible=keys.filter(k=>filter==='all'||filter===k);
 cards.innerHTML=visible.map(k=>{
  const rows=list.filter(d=>groupKeys(d).includes(k));
  if(!rows.length)return '';
  return '<section style="--h:'+((keys.indexOf(k)*137+view*67+166)%360)+'"><h3>'+esc(name(k))+' · '+rows.length+'</h3>'+ (view===3?'<p>'+explanations[k]+'</p>':'')+(view===1?'<p>'+esc(guides.get(k)||'Смысл зависит от глагола и контекста.')+'</p>':'')+'<div class="pv-grid">'+rows.map(d=>entry(d,k)).join('')+'</div></section>';
 }).join('')||'<p>Совпадений нет. Измените запрос или фильтр.</p>';
}
function switchTo(i){view=i;filter='all';render()}
function particles(){$('[data-tab="tracker"]').click();switchTo(1)}
function init(){
 prepare();
 root.classList.add('pv');
 root.addEventListener('keydown',e=>{
  if(e.target.matches('[data-pv-view]')&&['ArrowLeft','ArrowRight'].includes(e.key)){
   e.preventDefault();switchTo((view+(e.key==='ArrowRight'?1:3))%4);$('#pv-tabs [aria-pressed="true"]').focus()
  }
 });
 root.insertAdjacentHTML('afterbegin','<h3>Фразовые глаголы</h3><p>Нажмите на выражение для разбора или на метку для грамматической справки.</p><div id="pv-tabs" class="pv-row"></div><details id="pv-filters"><summary>Фильтры и сортировка</summary></details>');
 for(const el of root.querySelectorAll('.filter-block,.sort-row'))$('#pv-filters').append(el);
 $('#search').placeholder='Поиск по словам, переводам, примерам и правилам';
 cards.insertAdjacentHTML('beforebegin','<div id="pv-options" class="pv-row"></div><details id="pv-guide"><summary>Значения частиц и задания</summary><p>Ассоциации помогают запоминать, но смысл идиомы не всегда выводится из значения частицы. Предлог вводит зависимое слово.</p></details><div id="pv-rules"><h3>📘 Как разделяются фразовые глаголы?</h3><div class="pv-grid">'+bank.rules.map(([t,b])=>fold(t,b,true)).join('')+'</div>'+bank.conclusion+'</div>');
 const old=$('[data-section="particles"]');
 $('#pv-guide').append(...old.childNodes);
 old.remove();
 root.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  const a=b.dataset;
  if(a.pvTrain)$('[data-tab="exercises"]').click();
  if(a.pvView)switchTo(+a.pvView);
  if(a.pvGroup){filter=a.pvGroup;render()}
  if(a.pvOpen)openCard(+a.pvOpen,b.hasAttribute('data-compare'));
  if(a.pvHelp)showHelp(a.pvHelp);
 });
 root.addEventListener('change',e=>{
  const id=+e.target.dataset.pvCheck;if(!id)return;
  if(e.target.checked)learned.add(id);else learned.delete(id);
  saveLearned();updateProgress();
  if(state.unlearned)render();
  else root.querySelectorAll('[data-pv-check="'+id+'"]').forEach(x=>{x.checked=learned.has(id);x.closest('article').dataset.learned=x.checked});
 });
 window.PVPractice({root,btn,esc,pair,cap,unique});
 window.addEventListener('hashchange',()=>{if(location.hash==='#particles')particles();else if(location.hash==='#phrasal')$('[data-tab="tracker"]').click()});
 if(['#particles','#phrasal','#tracker'].includes(location.hash))setTimeout(()=>location.hash==='#particles'?particles():$('[data-tab="tracker"]').click());
}
const guidesByType={
 s:[
 ['Существительные','Оба порядка правильны. Короткое название предмета свободно перемещается.','✅ Turn off the light.','Выключи свет.','✅ Turn the light off.','Выключи свет.'],
 ['Личные местоимения','Между глаголом и частицей ставят me, you, him, her, it, us, them. Pick me up, call you back, wake him up, help her out, turn it off, pick us up, bring them back.','❌ Turn off it.','Ошибка в положении it.','✅ Turn it off.','Выключи это.'],
 ['Возвратные местоимения','Myself, yourself, himself, herself, itself, ourselves, yourselves, themselves. Дополнение «себя» ставится внутрь. Усилительное «сам» может стоять в конце.','✅ Calm yourself down.','Успокойся.','✅ I set it up myself.','Я настроил это сам.'],
 ['Другие местоимения','This и that как самостоятельные дополнения обычно ставят внутрь. В группе this box слово this определяет существительное. У somebody, something и everyone порядок зависит от контекста и смыслового ударения.','✅ Pick that up.','Подними это.','✅ Pick up this box.','Подними эту коробку.'],
 ['После частицы','Длинную именную группу удобнее произнести в конце. Заменив её коротким личным местоимением, перенесите его внутрь.','✅ Turn off the light in the hall.','Выключи свет в коридоре.','✅ Turn it off.','Выключи его.']
 ],
 n:[['Порядок слов','Предлог связывает действие с объектом. Существительное и местоимение следуют за предлогом.','❌ She looks her after.','Местоимение разрывает конструкцию.','✅ She looks after her.','Она присматривает за ней.']],
 t:[['Глагол + частица + предлог','В put up with, get away with и look forward to дополнение следует за последним предлогом. После to здесь возможно -ing.','❌ I put up him with.','Нельзя переносить him перед with.','✅ I put up with him.','Я его терплю.']],
 i:[['Без прямого дополнения','Разделять нечего. He woke up — «Он проснулся». Сравните с переходным wake him up — «разбудить его».','✅ The plane took off.','Самолёт взлетел.','✅ She took her jacket off.','Она сняла куртку. Здесь уже есть дополнение.']]
};
function dialog(){
 const el=document.createElement('dialog');el.className='pv';document.body.append(el);
 el.addEventListener('click',e=>{
  if(e.target.closest('[data-pv-close]'))el.close();
  if(e.target===el){const r=el.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)el.close()}
 });
 return el;
}
const close='<button type="button" class="pv-x" data-pv-close aria-label="Закрыть">✕</button>';
function showHelp(k){
 if(!helpWindows.has(k))helpWindows.set(k,dialog());
 const help=helpWindows.get(k);
 help.dataset.pvHelpKind=k;
 const tabs=guidesByType[k];
 function draw(i){
  const [,text,a,b,c,d]=tabs[i];
  help.setAttribute('aria-label',types[k]);
  help.innerHTML=close+'<h3>'+types[k]+'</h3><div class="pv-grid pv-two">'+pair(a,b)+pair(c,d)+'</div><div class="pv-row">'+tabs.map(([t],j)=>btn('rule',j,t,j===i)).join('')+'</div><p>'+text+'</p>';
 }
 draw(0);help.onclick=e=>{if(e.target.dataset.pvRule)draw(+e.target.dataset.pvRule)};help.showModal();
}
const panels=['Логика','Нюансы','Разделяемость','Примеры','Сравнение с базовым','Сравнение с похожими','Формы глагола','Грамматические конструкции'];
function openCard(id,compareMode=false,reset=false){
 const d=DATA.find(r=>r.id===id),all=byTerm.get(d.phrasal);
 if(!settings.has(d.phrasal))settings.set(d.phrasal,{id,tab:0,time:1,aspect:0,group:1,options:[-1,0,-1]});
 const state=settings.get(d.phrasal);
 state.id=id;
 if(compareMode)state.tab=5;else if(reset)state.tab=0;
 if(!main){main=dialog();main.onclose=()=>{window.PVGrammar.stop();delete current.state.last}}
 current={all,state};
 main.setAttribute('aria-label',d.phrasal);
 main.innerHTML=close+'<h2>'+esc(d.phrasal)+' <button class="speak-btn" data-speak="'+esc(d.phrasal)+'" aria-label="Озвучить">🔊</button></h2><p>'+esc(all.map(x=>x.gloss).join(' · '))+'</p><small>'+frequency[Math.min(...all.map(x=>x.freq))]+' значения'+(unique(all.map(x=>x.mode)).length>1?' · Разделяемость зависит от значения':'')+'</small><div class="pv-row pv-nav">'+panels.map((t,i)=>i===5&&!all.some(r=>r.related.length)?'':(i===6?'<span class="pv-break"></span>':'')+btn('tab',i,t)).join('')+'</div><div class="pv-content"></div>';
 main.onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  const a=b.dataset;
  if(a.pvOpen){openCard(+a.pvOpen,false,true);return}
  if(a.pvHelp)return showHelp(a.pvHelp);
  if(a.pvTab){state.tab=+a.pvTab;drawPanel()}
  else if(a.pvSense){state.id=+a.pvSense;drawPanel();main.querySelector('.pv-picker summary')?.focus()}
  else if(a.pvControl)window.PVGrammar.change(state,b,drawPanel);
 };
 main.onkeydown=e=>{
  const buttons=[...main.querySelectorAll('[data-pv-tab]')];
  const i=buttons.indexOf(e.target);
  if(i<0||!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
  e.preventDefault();
  const next=buttons[e.key==='Home'?0:e.key==='End'?buttons.length-1:(i+(e.key==='ArrowRight'?1:-1)+buttons.length)%buttons.length];
  next.click();next.focus();
 };
 drawPanel();main.scrollTop=0;if(!main.open)main.showModal();
}
function drawPanel(){
 const {all,state:s}=current,d=all.find(x=>x.id===s.id);
 main.querySelectorAll('[data-pv-tab]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.pvTab===s.tab));
 const target=main.querySelector('.pv-content');
 const nav=main.querySelector('.pv-nav');
 nav.setAttribute('role','tablist');nav.setAttribute('aria-label','Разделы карточки');
 target.id='pv-active-panel';target.setAttribute('role','tabpanel');
 nav.querySelectorAll('button').forEach(b=>{
  b.id='pv-panel-'+b.dataset.pvTab;b.setAttribute('role','tab');
  b.setAttribute('aria-selected',b.getAttribute('aria-pressed'));
  b.setAttribute('aria-controls',target.id);
  b.tabIndex=+b.dataset.pvTab===s.tab?0:-1;
 });
 target.setAttribute('aria-labelledby','pv-panel-'+s.tab);
 window.PVGrammar.stop();
 const picker=fold('Значения', '<div class="pv-grid">'+all.map(r=>'<button data-pv-sense="'+r.id+'" aria-pressed="'+(s.id===r.id)+'">'+dot(r)+esc(r.gloss)+'</button>').join('')+'</div>').replace('<details','<details class="pv-picker"').replace('Значения','Значения · '+dot(d)+esc(d.gloss));
 if(s.tab>=6){
  window.PVGrammar.show({target,d,s,all,picker,labels,baseInfo,esc,btn,pair,cap});return;
 }
 if(s.tab===5){
  target.innerHTML=picker+compare(d);
  dynamic(target,d,s,'comparison');return;
 }
 target.innerHTML=frequency.map((label,i)=>{
  const rows=all.filter(x=>x.freq===i);if(!rows.length)return '';
  return '<h4>'+label+'</h4>'+rows.map(r=>{
   const note=r.detail?.register|| (r.phrasal==='hang about'?'В США в этом смысле чаще говорят hang around.':r.phrasal==='get on with'?'Для отношений в США чаще говорят get along with.':r.en+' · '+r.gloss);
   return '<section class="pv-sense"><div class="pv-row">'+btn('sense',r.id,r.gloss,s.id===r.id)+labels(r)+'</div>'+
    [()=>'<p>'+esc(r.logic)+'</p>',()=>'<p>'+esc(note)+'</p><p>'+esc(r.detail?.comparison?.note||r.logic)+'</p>',()=>'<p>'+esc(r.pattern)+'</p>'+esc(r.detail?.wordOrder||r.logic),()=>'',()=>base(r)][s.tab]()+
    fold('Примеры и перевод',example(r)+(r.detail?.extra||[]).map(x=>pair(x.en,x.ru)).join(''),s.tab===3)+'</section>';
  }).join('');
 }).join('');
 if(s.tab===3||s.tab===0)dynamic(target,d,s,'meaning');
}
function dynamic(target,d,s,kind){
 const panel=document.createElement('section');
 panel.innerHTML='<div class="pv-grid pv-online"></div>'+window.PVGrammar.online;
 target.append(panel);
 const payload={...window.PVGrammar.spec(d,{time:1,aspect:0,options:[-1,0,-1]}),kind};
 if(kind==='comparison'){
  payload.compare=[d.phrasal,...unique(d.related.flatMap(g=>g.terms)).filter(t=>t!==d.phrasal)].slice(0,4);
 }
 window.PVGrammar.remote(panel,payload,items=>panel.querySelector('.pv-online').innerHTML=items.map(x=>'<section><b>'+esc(x.kind)+'</b>'+pair(x.en,x.ru)+'</section>').join(''));
}
return {init,render,particles};
})();
