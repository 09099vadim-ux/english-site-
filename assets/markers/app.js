(()=>{'use strict';function init(){const root=document.querySelector('[data-section="markers"]'),D=window.IntroductoryData;if(!root||!D||root.querySelector('.im-app'))return;const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));const byId=new Map(D.cards.map(c=>[c.id,c])),groups=new Map(D.groups.map(g=>[g.id,g])),registers={neutral:'Нейтральное',spoken:'Разговорное',formal:'Формальное'};let mode='list',group='all',query='',level='',register='',func='',lastGroup=D.groups[0].id,openCard=null;const choices=new Map();const app=document.createElement('div');app.className='im-app';app.id='introductory-words';root.querySelector('.s-title').textContent='Вводные слова и конструкции';root.querySelector('.s-sub').textContent='Комментарии к высказыванию и формулы организации речи: семь групп, разговорные и письменные модели.';
// Replace the obsolete mixed catalogue while keeping separate exercise hosts intact.
const old=[...root.children].filter(e=>!e.matches('.s-title,.s-sub,.iq-host'));old.forEach(e=>e.remove());root.append(app);const exerciseHosts=[...root.querySelectorAll(':scope > .iq-host')];if(exerciseHosts.length){const exercises=document.createElement('details');exercises.className='im-exercises';exercises.innerHTML='<summary>Упражнения</summary>';root.append(exercises);exerciseHosts.forEach(host=>exercises.append(host));}
app.innerHTML='<nav class="im-modes" role="tablist" aria-label="Вид раздела"><button type="button" role="tab" data-im-mode="list" aria-selected="true" aria-controls="im-content">Общий список</button><button type="button" role="tab" data-im-mode="dynamic" aria-selected="false" aria-controls="im-content">Динамическое сравнение</button></nav><nav class="im-groups" role="tablist" aria-label="Тематические группы"></nav><label class="im-search">Поиск<input type="search" data-im-search placeholder="Выражение, перевод или пример"></label><div class="im-toolbar"><label>Уровень<select data-im-filter="level"><option value="">Все</option>'+['A1','A2','B1','B2','C1','C2'].map(x=>'<option>'+x+'</option>').join('')+'</select></label><label>Стиль<select data-im-filter="register"><option value="">Все</option>'+Object.entries(registers).map(([id,title])=>'<option value="'+id+'">'+title+'</option>').join('')+'</select></label><label>Функция<select data-im-filter="func"><option value="">Все</option>'+D.functions.map(g=>'<option value="'+g.id+'">'+esc(g.title)+'</option>').join('')+'</select></label><button type="button" data-im-reset>Сбросить фильтры</button></div><p class="im-status" role="status" aria-live="polite"></p><div id="im-content"></div>';
const content=app.querySelector('#im-content');
const dialog = document.createElement('dialog');
dialog.className = 'im-dialog';
dialog.setAttribute('aria-labelledby', 'im-dialog-title');
app.append(dialog);
dialog.addEventListener('close', () => {
  const button = openCard?.querySelector('[data-im-info]');
  openCard = null;
  button?.setAttribute('aria-expanded', 'false');
  button?.focus({preventScroll:true});
});
let backdropDown = false;
dialog.addEventListener('pointerdown', event => { backdropDown = event.target === dialog; });
dialog.addEventListener('click', event => {
  if (backdropDown && event.target === dialog) dialog.close();
});
function theme(c){const g=groups.get(c.group);return '--im-tint:'+g.bg+';--im-hue:'+g.hue;}
function markers(c){return '<div class="im-markers"><span class="im-badge im-level-'+c.level+'" title="Ориентировочный уровень данного употребления">'+c.level+'</span><span class="im-badge im-reg-'+c.register+'">'+registers[c.register]+'</span><span class="im-badge im-function" style="--im-hue:'+D.functions.find(f=>f.id===c.functionKey).hue+'">'+esc(c.function)+'</span></div>';}
function position(c){return '<div class="im-positions" aria-label="Расположение в предложении">'+['Начало','Середина','Конец'].map((title,i)=>'<span class="'+(c.positions[i]?'im-yes':'im-no')+'"><b aria-hidden="true">'+(c.positions[i]?'✓':'×')+'</b> '+title+'<span class="im-sr">: '+(c.positions[i]?'обычная позиция':'не показана в этой модели')+'</span></span>').join('')+'</div>';}
function example(c){return '<div class="im-example"><p lang="en">'+esc(c.en)+'</p><p lang="ru">'+esc(c.ru)+'</p></div>';}
function speechButton(c){
  return '<button type="button" class="im-speak" data-im-speak="'+esc(c.word)+'" aria-label="Озвучить '+esc(c.word)+'">🔊</button>';
}
function shortNote(text){
  return (text.match(/.*?[.!?](?=\s|$)|.+$/g)||[text]).slice(0,2).join(' ').trim();
}
function mini(c, link=true){return '<header><h5 lang="en"><span class="im-spoken-word">'+(link?'<button type="button" class="im-word-link" data-im-word="'+esc(c.id)+'">'+esc(c.word)+'</button>':esc(c.word))+speechButton(c)+'</span></h5><p class="im-meaning">'+esc(c.meaning)+'</p></header>'+markers(c)+example(c)+position(c)+'<p class="im-nuance">'+esc(shortNote(c.note))+'</p>';}
function card(c){return '<article class="im-card" data-im-id="'+c.id+'" style="'+theme(c)+'"><div class="im-face"><header><h4 lang="en"><span class="im-spoken-word">'+esc(c.word)+speechButton(c)+'</span></h4><p>'+esc(c.meaning)+'</p></header>'+markers(c)+example(c)+position(c)+'<button type="button" class="im-info" data-im-info aria-expanded="false">ⓘ Справка и сравнение</button></div></article>';}
function matches(c){return (!level||c.level===level)&&(!register||c.register===register)&&(!func||c.functionKey===func)&&[c.word,c.meaning,c.note,c.en,c.ru].join(' ').toLowerCase().replace(/ё/g,'е').includes(query.toLowerCase().replace(/ё/g,'е').trim());}
function relationText(ids){const set=new Set(ids);const valid=D.relations.map(r=>({...r,selected:r.ids.filter(id=>set.has(id))})).filter(r=>r.selected.length>=2);let html='<section class="im-summary"><h5>Итог сравнения</h5><p>'+ids.map(id=>{const c=byId.get(id);return '<b>'+esc(c.word)+'</b> — '+esc(c.note);}).join(' ')+'</p>';for(const kind of ['similar','contrast']){const list=valid.filter(r=>r.kind===kind);if(list.length)html+='<p><b>'+(kind==='similar'?'Возможная замена в контексте.':'Различия, мешающие прямой замене.')+'</b> '+list.map(r=>r.ids.every(id=>set.has(id))?esc(r.text):esc(r.selected.map(id=>byId.get(id).word).join(' / '))+': '+(r.kind==='similar'?'возможная замена в контексте «':'различие в контексте «')+esc(r.context)+'». '+esc(r.kind==='similar'?'Стиль и точный акцент различаются: учитывайте пояснения к выбранным формам выше.':'Прямая замена может изменить отношение, порядок или акцент; сравните пояснения выше.')).join(' ')+'</p>';}if(!valid.length)html+='<p>Общая тематическая функция не означает прямой замены. Здесь сопоставлены значения, стиль и позиции выбранных выражений; отдельная взаимозаменяемость этой комбинации не утверждается.</p>';return html+'</section>';}
function selectedIds(){if(!choices.has(group))choices.set(group,D.cards.filter(c=>c.group===group).slice(0,2).map(c=>c.id));return choices.get(group);}
const filterColors = {
  level:{A1:'#edf5dc',A2:'#deefe5',B1:'#dfedf8',B2:'#e8e4fa',C1:'#f8e9df',C2:'#f3dfe9'},
  register:{neutral:'#e8eef5',spoken:'#e1f0e2',formal:'#f5e4d8'}
};
function updateFilterColors(){
  for(const select of app.querySelectorAll('[data-im-filter]')){
    const key=select.dataset.imFilter;
    const color=value=>{
      if(!value)return '#f5f7f8';
      if(key!=='func')return filterColors[key]?.[value]||'#f5f7f8';
      return 'hsl('+D.functions.find(item=>item.id===value)?.hue+' 42% 92%)';
    };
    select.style.backgroundColor=color(select.value);
    for(const option of select.options)option.style.backgroundColor=color(option.value || '');
  }
}
function render(){openCard=null;updateFilterColors();app.querySelectorAll('[data-im-mode]').forEach(b=>{const on=b.dataset.imMode===mode;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;});app.querySelector('.im-groups').innerHTML=(mode==='list'?'<button type="button" role="tab" data-im-group="all" aria-selected="'+(group==='all')+'" aria-controls="im-content">Все группы</button>':'')+D.groups.map(g=>'<button type="button" role="tab" data-im-group="'+g.id+'" style="--im-hue:'+g.hue+'" aria-selected="'+(group===g.id)+'" aria-controls="im-content">'+esc(g.title)+'</button>').join('');app.querySelectorAll('[data-im-group]').forEach(b=>b.tabIndex=b.dataset.imGroup===group?0:-1);const items=D.cards.filter(c=>(group==='all'||c.group===group)&&matches(c));app.querySelector('.im-status').textContent='Найдено: '+items.length+' из '+D.cards.length;if(mode==='list'){content.innerHTML='<div class="im-grid">'+items.map(card).join('')+'</div>'+(items.length?'':'<p class="im-empty">Нет совпадений. Измените поиск или фильтры.</p>');return;}const ids=selectedIds();content.innerHTML='<p class="im-dynamic-note">Выберите от двух до четырёх выражений одной группы. Фильтры сужают кнопки выбора; уже выбранные выражения сохраняются до удаления.</p><div class="im-options" role="group" aria-label="Слова для сравнения">'+[...new Set([...items.map(c=>c.id),...ids])].map(id=>{const c=byId.get(id);return '<button type="button" data-im-choice="'+id+'" aria-pressed="'+ids.includes(id)+'">'+esc(c.word)+'</button>';}).join('')+'</div><p class="im-selection-status" role="status" aria-live="polite">Выбрано '+ids.length+' из 4</p><div class="im-dynamic-columns" style="--im-columns:'+ids.length+'">'+ids.map(id=>{const c=byId.get(id);return '<article class="im-dynamic-word" style="'+theme(c)+'">'+mini(c)+'</article>';}).join('')+'</div>'+relationText(ids);}
function open(card,kind){openCard=card;const c=byId.get(card.dataset.imId),relations=c.relations.map(i=>D.relations[i]),kinds=['similar','contrast'].filter(k=>relations.some(r=>r.kind===k));if(!kind)kind=kinds[0]||'usage';const rs=relations.filter(r=>r.kind===kind),peers=[...new Set(rs.flatMap(r=>r.ids))].filter(id=>id!==c.id).slice(0,kind==='contrast'?1:3),shown=[c.id,...peers];const relevant=rs.filter(r=>r.ids.every(id=>shown.includes(id)));const overlay=dialog;overlay.innerHTML='<header class="im-overlay-head"><h4 id="im-dialog-title">'+esc(c.word)+'</h4><button type="button" data-im-close aria-label="Закрыть справку">×</button></header>'+(kinds.length?'<nav class="im-inner-tabs" role="tablist" aria-label="Вид сравнения">'+kinds.map(k=>'<button type="button" role="tab" data-im-kind="'+k+'" aria-selected="'+(kind===k)+'">'+(k==='similar'?'Близкие: возможна замена':'Похожие: другой смысл')+'</button>').join('')+'</nav>':'')+'<div class="im-overlay-body">'+(peers.length!==1?'<section class="im-current" style="'+theme(c)+'">'+mini(c)+'</section>':'')+(peers.length?'<div class="im-peers">'+(peers.length===1?[c.id,...peers]:peers).map(id=>{const w=byId.get(id);return '<section style="'+theme(w)+'">'+mini(w)+'</section>';}).join('')+'</div><section class="im-comparison-note"><h5>В чём разница</h5>'+(relevant.length?relevant.map(r=>'<p>'+esc(r.text)+'</p>').join(''):'<p>'+peers.map(id=>esc(byId.get(id).note)).join(' ')+'</p>')+'</section>':'')+'<section class="im-usage"><h5>Позиция и пунктуация</h5><p>'+esc(c.positionNote)+'</p><p>'+esc(c.punct)+'</p></section></div>';card.querySelector('[data-im-info]').setAttribute('aria-expanded','true');if(!dialog.open)dialog.showModal();overlay.querySelector('[data-im-close]').focus({preventScroll:true});}
let wordOpener;
function openWord(id,trigger){
  const card=byId.get(id);
  if(!card)return;
  if(!dialog.open)wordOpener=trigger;
  dialog.innerHTML='<header class="im-overlay-head"><h4 id="im-dialog-title">'+esc(card.word)+
    '</h4><button type="button" data-im-close aria-label="Закрыть карточку">×</button></header>'+
    '<div class="im-overlay-body"><section class="im-current" style="'+theme(card)+'">'+mini(card,false)+
    '<p>'+esc(card.punct)+'</p></section></div>';
  if(!dialog.open)dialog.showModal();
  dialog.querySelector('[data-im-close]').focus();
}
dialog.addEventListener('close',()=>{wordOpener?.focus({preventScroll:true});wordOpener=null;});
function speakWord(word){
  if(!window.speechSynthesis)return;
  const audio=new SpeechSynthesisUtterance(word);
  audio.lang='en-US';
  audio.rate=.94;
  const us=window.speechSynthesis.getVoices().filter(v=>v.lang.toLowerCase()==='en-us');
  audio.voice=us.find(v=>/neural|natural|premium|enhanced/i.test(v.name))||us[0]||null;
  speechSynthesis.cancel();
  speechSynthesis.speak(audio);
}

app.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.imSpeak)speakWord(b.dataset.imSpeak);else if(b.dataset.imWord)openWord(b.dataset.imWord,b);else if(b.dataset.imMode){mode=b.dataset.imMode;if(mode==='dynamic'&&group==='all')group=lastGroup;render();}else if(b.dataset.imGroup){group=b.dataset.imGroup;if(group!=='all')lastGroup=group;render();app.querySelector('[data-im-group="'+group+'"]').focus({preventScroll:true});}else if(b.hasAttribute('data-im-info'))open(b.closest('.im-card'));else if(b.hasAttribute('data-im-close'))dialog.close();else if(b.dataset.imKind)open(openCard,b.dataset.imKind);else if(b.dataset.imChoice){const ids=selectedIds(),id=b.dataset.imChoice,at=ids.indexOf(id),status=app.querySelector('.im-selection-status');if(at<0&&ids.length===4){status.textContent='Максимум четыре выражения: сначала уберите одно из выбранных.';return;}if(at>=0&&ids.length===2){status.textContent='Для сравнения оставьте минимум два выражения.';return;}if(at>=0)ids.splice(at,1);else ids.push(id);render();app.querySelector('[data-im-choice="'+id+'"]').focus({preventScroll:true});}else if(b.hasAttribute('data-im-reset')){query=level=register=func='';app.querySelector('[data-im-search]').value='';app.querySelectorAll('select').forEach(s=>s.value='');render();}});
app.addEventListener('input',e=>{if(e.target.matches('[data-im-search]')){query=e.target.value;render();}});app.addEventListener('change',e=>{const key=e.target.dataset.imFilter;if(key==='level')level=e.target.value;if(key==='register')register=e.target.value;if(key==='func')func=e.target.value;render();});app.addEventListener('keydown',e=>{if(e.key==='Escape'&&dialog.open){e.preventDefault();e.stopPropagation();dialog.close();return;}if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key)||e.target.getAttribute('role')!=='tab')return;e.preventDefault();const bs=[...e.target.parentElement.querySelectorAll('[role="tab"]')],i=bs.indexOf(e.target),next=e.key==='Home'?0:e.key==='End'?bs.length-1:(i+(e.key==='ArrowRight'?1:-1)+bs.length)%bs.length;const attr=bs[next].hasAttribute('data-im-group')?'data-im-group':bs[next].hasAttribute('data-im-kind')?'data-im-kind':'data-im-mode',value=bs[next].getAttribute(attr),card=e.target.closest('.im-card');bs[next].click();(card||app).querySelector('['+attr+'="'+value+'"]')?.focus({preventScroll:true});});
function deep(){if(!location.hash.startsWith('#introductory'))return;document.querySelector('[data-tab="markers"]')?.click();const parts=location.hash.split('/');if(parts[1]==='dynamic'){mode='dynamic';group=groups.has(parts[2])?parts[2]:lastGroup;}else{mode='list';group=groups.has(parts[1])?parts[1]:'all';}render();app.scrollIntoView({block:'start'});}render();deep();window.addEventListener('hashchange',deep);
}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();})();
