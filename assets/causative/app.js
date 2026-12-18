/* Causative stage 1: isolated, offline-compatible navigation and cards. */
(function(){'use strict';
const root=document.getElementById('cau-section'),data=window.AECausativeData;if(!root||!data)return;
const E=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pair=x=>'<div class="cau-example"><p class="cau-en" lang="en">'+E(x.en)+'</p><p class="cau-ru" lang="ru">'+E(x.ru)+'</p></div>';
const innerLabels={logic:'Значение и логика',forms:'Формы и грамматика',nuances:'Тонкости и нюансы',similar:'Похожие конструкции',errors:'Типичные ошибки'};
const times={past:'Past',present:'Present',future:'Future'},aspects={simple:'Simple',continuous:'Continuous',perfect:'Perfect','perfect-continuous':'Perfect Continuous'};
let selected=data.cards[0].id,prefs={},main='core',view='theory';
try{const s=JSON.parse(sessionStorage.getItem('causative-stage1')||'{}');if(data.cards.some(c=>c.id===s.selected))selected=s.selected;if(s.prefs&&typeof s.prefs==='object')prefs=s.prefs}catch{}
function settings(){const p=prefs[selected]||{};return prefs[selected]={inner:innerLabels[p.inner]?p.inner:'logic',time:times[p.time]?p.time:'present',aspect:aspects[p.aspect]?p.aspect:'simple',mode:p.mode||'affirm'}}
function save(){try{sessionStorage.setItem('causative-stage1',JSON.stringify({selected,prefs}))}catch{}}
function tab(key,value,label,active,controls){return '<button type="button" role="tab" id="cau-'+key+'-'+value+'" data-cau-'+key+'="'+value+'" aria-selected="'+active+'" aria-controls="'+controls+'" tabindex="'+(active?'0':'-1')+'">'+E(label)+'</button>'}
function intro(){root.querySelector('#cau-intro').innerHTML=data.intro.map(x=>'<article class="cau-intro-block"><h4>'+E(x.title)+'</h4><p>'+E(x.text)+'</p>'+(x.examples?x.examples.map(pair).join(''):'')+(x.cases?'<button type="button" data-cases>Ситуации и примеры</button>':'')+(x.choices?'<dl class="cau-choices">'+x.choices.map(([a,b])=>'<div><dt>'+E(a)+'</dt><dd lang="en">'+E(b)+'</dd></div>').join('')+'</dl>':'')+'</article>').join('')}
function card(){const c=data.cards.find(x=>x.id===selected),p=settings();cardHost.innerHTML='<nav class="cau-tabs cau-constructions" role="tablist" aria-label="Семь основных конструкций">'+data.cards.map(x=>tab('choice',x.id,x.title,x.id===selected,'cau-active-card')).join('')+'</nav><details class="cau-disclosure cau-legend"><summary>V1, V3 и роли участников</summary><p>V1 — базовая форма: repair — чинить. V3 — причастие прошедшего времени: repaired — починенный; оно используется после объекта действия. У правильных глаголов V2 и V3 имеют окончание -ed; у неправильных форму проверяют отдельно: cut–cut–cut — резать, стричь.</p><p>Исполнитель сам выполняет действие, а объект действия его получает. Объектом бывает и человек, например пациент при осмотре; время задаётся формой have, get или другого каузативного глагола.</p></details><article id="cau-active-card" role="tabpanel" aria-labelledby="cau-choice-'+c.id+'"><header class="cau-card-heading"><h3 lang="en">'+E(c.title)+'</h3><p>'+E(c.meaning)+'</p><p class="cau-formula">'+E(c.formula)+'</p>'+pair(c.example)+'</header><nav class="cau-tabs cau-inner" role="tablist" aria-label="Содержимое карточки">'+Object.entries(innerLabels).map(([k,l])=>tab('inner',k,l,k===p.inner,'cau-card-body')).join('')+'</nav><div id="cau-card-body" role="tabpanel"></div></article>';inner();save()}
function grammar(c,p){const f=c.forms[p.time+'-'+p.aspect];return '<div class="cau-grammar" data-time="'+p.time+'"><nav class="cau-tabs cau-time" role="tablist" aria-label="Время">'+Object.entries(times).map(([k,l])=>tab('time',k,l,k===p.time,'cau-forms-result')).join('')+'</nav><nav class="cau-tabs cau-aspect" role="tablist" aria-label="Аспект">'+Object.entries(aspects).map(([k,l])=>tab('aspect',k,l,k===p.aspect,'cau-forms-result')).join('')+'</nav><div id="cau-forms-result" role="tabpanel" aria-labelledby="cau-aspect-'+p.aspect+'"><h4 class="cau-centered">'+times[p.time]+' '+aspects[p.aspect]+'</h4>'+(f.status?'<p class="cau-status">'+E(f.status)+'</p>':'')+'<nav class="cau-tabs" role="tablist" aria-label="Вид предложения">'+['Утверждение','Отрицание','Вопрос'].map((l,i)=>tab('mode',['affirm','negative','question'][i],l,p.mode===['affirm','negative','question'][i],'cau-mode-example')).join('')+'</nav><div id="cau-mode-example">'+f.examples.filter((_,i)=>['affirm','negative','question'][i]===p.mode).map((x,i)=>'<section class="cau-form-column">'+pair(x)+'</section>').join('')+'</div><div class="cau-explanation"><h5>Грамматическое пояснение</h5><p>'+E(f.explanation)+'</p>'+(f.nuance?'<p>'+E(f.nuance)+'</p>':'')+'</div>'+(f.alternative?'<div class="cau-alternative"><h5>Проще сказать</h5>'+pair(f.alternative)+'<p>'+E(f.alternativeNote)+'</p></div>':'')+'</div></div>'}
function similar(c){const defs=[...data.cards,...data.extra],ids=[c.id,...c.compare];return '<div class="cau-three">'+ids.map(id=>{const x=defs.find(x=>x.id===id);return '<section class="cau-compare-column"><h4 lang="en">'+(data.cards.includes(x)?'<button class="cau-link" data-study-card="'+x.id+'">'+E(x.title)+'</button>':E(x.title))+'</h4><p>'+E(x.meaning)+'</p><p class="cau-formula">'+E(x.formula)+'</p>'+pair(data.comparisons[id])+'<p class="cau-detail">'+E(x.unique)+(x.roles?' '+E(x.roles):'')+'</p></section>'}).join('')+'</div><div class="cau-comparison-summary">'+c.summary.map((s,i)=>'<section><h5>'+['Что общего?','В чём различия?','Когда какую выбрать?'][i]+'</h5><p>'+E(s)+'</p></section>').join('')+'</div>'}
function inner(){const c=data.cards.find(x=>x.id===selected),p=settings(),body=cardHost.querySelector('#cau-card-body');cardHost.querySelectorAll('[data-cau-inner]').forEach(b=>{const a=b.dataset.cauInner===p.inner;b.setAttribute('aria-selected',a);b.tabIndex=a?0:-1});body.setAttribute('aria-labelledby','cau-inner-'+p.inner);
if(p.inner==='logic')body.innerHTML='<div class="cau-logic"><h4>Значение</h4><p>'+E(c.logic)+'</p><h4>Кто участвует</h4><p>'+E(c.roles)+'</p><h4>Почему именно такой порядок слов?</h4><p>'+E(c.order)+'</p></div>';
else if(p.inner==='forms')body.innerHTML=grammar(c,p);
else if(p.inner==='nuances')body.innerHTML='<div class="cau-nuances">'+c.nuances.map(b=>'<section class="cau-nuance"><h4>'+E(b.title)+'</h4><p>'+E(b.text)+'</p>'+pair(b.example)+'</section>').join('')+'</div>'+(c.moreExamples?.length?'<details class="cau-disclosure"><summary>Ещё примеры употребления</summary><div class="cau-two">'+c.moreExamples.map(pair).join('')+'</div></details>':'');
else if(p.inner==='similar')body.innerHTML=similar(c);
else body.innerHTML='<div class="cau-errors">'+c.errors.map(x=>'<section class="cau-error"><h4>'+(x.other?(x.why.startsWith('Оба')?'Оба варианта правильны':'Правильно грамматически, но другая модель или смысл'):'Типичная ошибка')+'</h4><p class="cau-label">'+(x.other?'Другой вариант':'Неправильно')+'</p><p class="cau-en '+(x.other?'':'cau-wrong')+'" lang="en">'+E(x.wrong)+'</p>'+(x.wrongRu?'<p class="cau-ru" lang="ru">'+E(x.wrongRu)+'</p>':'')+'<div class="cau-two"><div><strong>'+(x.other?'Другой смысл':'✗ Ошибка')+'</strong>'+pair({en:x.wrong,ru:x.wrongRu||('Задуманный смысл: '+x.ru)})+'</div><div><strong>✓ Правильно</strong>'+pair({en:x.right,ru:x.ru})+'</div></div>'+'<p>'+E(x.why)+'</p></section>').join('')+'</div>';save()}
function selectTab(key,value){if(key==='view'){view=value;root.querySelector('#cx-p7-theory').hidden=view!=='theory';root.querySelector('#cx-p7-practice').hidden=view!=='practice'}else if(key==='main'){main=value;root.querySelectorAll('[data-cau-pane]').forEach(p=>p.hidden=p.dataset.cauPane!==main)}else if(key==='choice'){selected=value;card()}else{const p=settings();p[key]=value;inner()}
root.querySelectorAll('[data-cau-'+key+']').forEach(b=>{const a=b.getAttribute('data-cau-'+key)===value;b.setAttribute('aria-selected',a);b.tabIndex=a?0:-1});save()}
root.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;for(const key of ['view','main','choice','inner','time','aspect','mode']){const v=b.getAttribute('data-cau-'+key);if(v!==null){const id=b.id;selectTab(key,v);root.querySelector('#'+id)?.focus({preventScroll:true});break}}});
root.addEventListener('keydown',e=>{const b=e.target.closest('.cau-tabs [role=tab]');if(!b||!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();e.stopPropagation();const tabs=[...b.closest('[role=tablist]').querySelectorAll('[role=tab]')],i=tabs.indexOf(b),n=e.key==='Home'?0:e.key==='End'?tabs.length-1:(i+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;tabs[n].click()});
function deepLink(){const hash=location.hash,legacy=/^#cx-p7-(\d+)$/.exec(hash);if(!['#causative','#causative-practice','#cx-p7','#cx-p7-theory','#cx-p7-practice'].includes(hash)&&!legacy)return;document.querySelector('nav.tabs [data-tab=causative]')?.click();selectTab('view',hash.endsWith('-practice')?'practice':'theory');if(legacy){const n=Number(legacy[1]),panes={9:'table',10:'grammar',11:'grammar',12:'spoken',13:'passive',14:'passive',15:'comparison',16:'grammar',17:'spoken',18:'algorithm'};selectTab('main',panes[n]||'core');if(n>=2&&n<=8){selected=data.cards[n-2].id;settings().inner='logic';card()}const node=document.getElementById(hash.slice(1));if(node?.classList.contains('cau-topic'))node.parentElement.querySelectorAll('nav button')[[...node.parentElement.querySelectorAll(':scope > details')].indexOf(node)]?.click();if(node?.tagName==='DETAILS')node.open=true}}
function setupStudy(){
 const byId=id=>data.cards.find(c=>c.id===id);
 const dialog=document.createElement('dialog');
 dialog.className='cau-dialog';
 dialog.innerHTML='<button type="button" class="cau-close" aria-label="Закрыть">×</button><div class="cau-dialog-content"></div>';
 root.append(dialog);
 const content=dialog.lastElementChild,home=cardHost.parentNode,anchor=cardHost.nextSibling;
 let previous=null;
 dialog.firstElementChild.onclick=()=>dialog.close();
 dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
 dialog.onclose=()=>{if(previous){home.insertBefore(cardHost,anchor);selected=previous;previous=null;card()}content.replaceChildren()};
 function show(id){
   if(id){if(!previous)previous=selected;selected=id;content.replaceChildren(cardHost);card()}
   else content.innerHTML='<h3>Ситуации и примеры</h3><div class="cau-study-grid">'+data.intro.find(x=>x.cases).cases.map((x,i)=>{const c=byId(['have-done','have-person','get-person','make-person','let-person','help-person','get-done','have-done'][i]);return '<section><h4>'+E(x.title)+'</h4>'+link(c)+'<p class="cau-formula">'+E(c.formula)+'</p>'+pair(x.example)+'</section>'}).join('')+'</div>';
   if(!dialog.open)dialog.showModal();
 }
 const link=c=>'<button class="cau-link" data-study-card="'+c.id+'">'+E(c.title)+'</button>';
 root.querySelectorAll('.oo-en, .cau-choices dd').forEach(el=>{
   if(el.closest('button'))return;
   const name=el.textContent.trim().toLowerCase(),c=data.cards.find(c=>c.title.toLowerCase()===name);
   if(c)el.innerHTML=link(c);
 });
 const shades=['#eee7ff','#e1efff','#e3f5ea','#fff0e3','#ffe6ea','#dbf2f1','#f5e6f4'];
 data.cards.forEach((c,i)=>root.style.setProperty('--'+c.id,shades[i]));
 root.querySelectorAll('#cx-p7-9 tr td:first-child').forEach(cell=>{
   const c=data.cards.find(x=>x.title.toLowerCase()===cell.textContent.trim().toLowerCase());if(c)cell.innerHTML=link(c);
 });
 function column(c,example,note){return '<section style="--shade:var(--'+c.id+')">'+link(c)+'<p>'+E(c.meaning)+'</p><p class="cau-formula">'+E(c.formula)+'</p>'+pair(example)+'<p>'+E(note)+'</p></section>'}
 function topicTabs(name){
   const pane=root.querySelector('[data-cau-pane="'+name+'"]'),blocks=[...pane.querySelectorAll(':scope > details')];
   const bar=document.createElement('nav');bar.className='cau-tabs';pane.prepend(bar);
   blocks.forEach((block,i)=>{
     const btn=document.createElement('button');btn.textContent=block.querySelector('summary').textContent.trim();bar.append(btn);
     btn.onclick=()=>blocks.forEach((d,j)=>{d.hidden=i!==j;d.open=i===j;bar.children[j].setAttribute('aria-pressed',i===j)});
     block.classList.add('cau-topic');
   });bar.firstChild?.click();
 }
 ['grammar','spoken','passive'].forEach(topicTabs);
 const comparison=root.querySelector('#cx-p7-15');comparison.open=true;
 const compareHost=comparison.querySelector('.oo-body'),chosen=new Set(data.cards.slice(0,2).map(c=>c.id));
 function compare(){
  const cards=data.cards.filter(c=>chosen.has(c.id));
  compareHost.innerHTML='<p>Выберите от двух до четырёх конструкций. Во всех примерах речь идёт о ремонте одной машины.</p><div class="cau-picks">'+data.cards.map(c=>'<button data-pick="'+c.id+'" aria-pressed="'+chosen.has(c.id)+'" '+((chosen.size>=4&&!chosen.has(c.id)||chosen.size<=2&&chosen.has(c.id))?'disabled':'')+'>'+E(c.title)+'<small>'+E(c.meaning)+'</small></button>').join('')+'</div><div class="cau-study-grid">'+cards.map(c=>column(c,data.comparisons[c.id],c.unique)).join('')+'</div><p><b>Что меняется при выборе конструкции?</b> '+cards.map(c=>E(data.comparisons[c.id].ru)+' — '+E(c.meaning)+'.').join(' ')+'</p>';
 }
 compare();
 const contexts=[
 ['Сервис и результат',[
 ['Отдать машину в ремонт','have-done,get-done'],['Заказать ремонт и назвать мастера','have-person'],['Добиться ремонта после отказа','get-person,get-done'],['Организовать работу или помочь лично','have-person,help-person'],['Разрешить начать ремонт','let-person']]],
 ['Поручение и уговоры',[
 ['Попросить перезвонить','have-person',1],['Убедить человека помочь','get-person',1],['Не добиться согласия','get-person',0],['Передать просьбу через другого','get-person',2],['Дать поручение в рамках работы','have-person',0]]],
 ['Влияние на человека',[
 ['Заставить вопреки желанию','make-person',0],['Вызвать невольную реакцию','make-person',1],['Попросить разрешения','let-person',0],['Отказать в разрешении','let-person',1],['Помочь справиться вместе','help-person',1]]],
 ['Роль участника',[
 ['Пострадать из-за чужого действия','have-done',3],['Назвать исполнителя услуги','have-done',4],['Описать ремонт в процессе','get-done',1],['Сказать, что человека вынудили','make-person',3],['Объяснить, какая вещь помогает','help-person',2]]]
 ];
 const algorithm=root.querySelector('#cx-p7-18 .oo-body'),chooser=document.createElement('div');algorithm.append(chooser);
 chooser.innerHTML='<div class="cau-picks">'+contexts.map(([title,rows],i)=>'<section><h4>'+title+'</h4>'+rows.map(([label],j)=>'<button data-context="'+i+'-'+j+'" aria-pressed="false">○ '+label+'</button>').join('')+'</section>').join('')+'</div><div class="cau-study-grid" aria-live="polite"></div>';
 root.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.hasAttribute('data-cases'))show();
  if(b.dataset.studyCard)show(b.dataset.studyCard);
  if(b.dataset.pick){const id=b.dataset.pick;if(chosen.has(id))chosen.delete(id);else chosen.add(id);compare();compareHost.querySelector('[data-pick="'+id+'"]').focus()}
  if(b.dataset.context){const [i,j]=b.dataset.context.split('-'),[,ids,n]=contexts[i][1][j];chooser.querySelectorAll('button').forEach(x=>{x.setAttribute('aria-pressed',x===b);x.firstChild.textContent=(x===b?'●':'○')+x.textContent.slice(1)});chooser.lastElementChild.innerHTML=ids.split(',').map(id=>{const c=byId(id),detail=c.nuances[n];return column(c,detail?.example||data.comparisons[id],detail?.text||c.unique)}).join('')}
 });
}

let cardHost=root.querySelector('#cau-card-host');
intro();card();setupStudy();deepLink();window.addEventListener('hashchange',deepLink);
})();
