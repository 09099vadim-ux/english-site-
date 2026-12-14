/* Independent comparison view inside the existing Lexicon section. */
(()=>{'use strict';
const root=document.querySelector('[data-section="lexicon"]'),data=window.LexiconComparisonData;
if(!root||!Array.isArray(data)||!data.length||root.querySelector('#lxViewCompare'))return;
const cards=root.querySelector('#lxCardsView'),training=root.querySelector('#lxTrainView'),nav=root.querySelector('.lx-views');
if(!cards||!training||!nav)return;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s).toLowerCase().replace(/ё/g,'е').trim();
const themes=window.LexiconComparisonThemes||[],sourceGroups=new Map(JSON.parse(document.getElementById('lx-data').textContent).cats.map(c=>[c.n,c]));
const colors=[['#286887','#edf5f8'],['#9b4657','#fbf0f2'],['#377253','#eef6f0'],['#735095','#f5f0fa']];
let selected=data[0].id,query='',layout='all',theme=themes[0].id;
const selections=new Map();
function wordKey(w){return w.choiceKey||norm(w.word);}
function selectedComparison(base){
 const keys=selections.get(base.id);if(!keys)return base;
 const columns=keys.map(k=>base.choices.find(w=>wordKey(w)===k)).filter(Boolean);
 const same=keys.length===base.columns.length&&keys.every(k=>base.columns.some(w=>wordKey(w)===k));
 if(same)return {...base,columns};
 const selectedWords=new Set(columns.map(w=>norm(w.word)));
 const relevant=(base.selectionRules||[]).filter(r=>r.words.every(w=>selectedWords.has(norm(w))));
 const join=kind=>relevant.filter(r=>r.kind===kind).map(r=>r.words.join(' / ')+' — '+r.context+': '+r.text).join(' ');
 const overview=columns.map(w=>w.word+' — '+w.feature.split(/\s+(?=(?:Выберите|Выбирайте)(?:\s|$))/u)[0]).join(' ');
 const interchangeable=join('inter')||'Для '+columns.map(w=>w.word).join(' / ')+' в исходном материале не указан общий контекст прямой замены. Близкий русский перевод сам по себе не подтверждает взаимозаменяемость: сравните значения и конструкции в примерах выше.';
 const notInterchangeable=join('non')||columns.map(w=>w.word+' — '+w.meaning+'.').join(' ')+' Эти акценты не следует автоматически переносить с одного слова на другое. Отсутствие отдельного примера замены не означает, что слова несовместимы во всех контекстах.';
 return {...base,columns,title:columns.map(w=>w.word).join(' / '),overview,interchangeable,notInterchangeable};
}
function selector(base,c){if(!base.choices)return '';const keys=c.columns.map(wordKey);return '<section class="lxc-word-selector" aria-label="Слова исходной группы"><h5>Выберите слова для сравнения</h5><p>От 2 до 4 слов · особенности каждого слова постоянны</p><div class="lxc-word-options">'+base.choices.map(w=>'<button type="button" data-lxc-word="'+esc(wordKey(w))+'" aria-pressed="'+keys.includes(wordKey(w))+'">'+esc(w.word)+(w.choiceKey?' · '+esc(w.pos):'')+'</button>').join('')+'</div><p class="lxc-selection-status" role="status" aria-live="polite">Выбрано: '+keys.length+' из 4</p></section>';}

const button=document.createElement('button');button.type='button';button.id='lxViewCompare';button.className='lx-btn';button.textContent='Сравнение';button.setAttribute('aria-pressed','false');button.setAttribute('aria-controls','lxCompareView');nav.insertBefore(button,root.querySelector('#lxViewTrain'));
const panel=document.createElement('div');panel.id='lxCompareView';panel.hidden=true;panel.innerHTML='<header class="lxc-heading"><h4>Сравнение</h4><p>Выберите слова: сопоставьте смысл, употребление и примеры.</p></header><label class="lxc-search" for="lxc-search">Поиск сравнения<input id="lxc-search" type="search" autocomplete="off" placeholder="Например: work, возможность, on time"></label><nav class="lxc-layout" role="tablist" aria-label="Вид тематических групп"><button type="button" role="tab" id="lxc-layout-all" data-lxc-layout="all" aria-selected="true" aria-controls="lxc-picker">Все пять тем</button><button type="button" role="tab" id="lxc-layout-theme" data-lxc-layout="theme" aria-selected="false" aria-controls="lxc-picker" tabindex="-1">По одной теме</button></nav><div class="lxc-theme-buttons" role="group" aria-label="Тема сравнений" hidden></div><p class="lxc-count" role="status" aria-live="polite"></p><div id="lxc-picker" class="lxc-picker" role="group" aria-label="Выберите сравнение"></div><section id="lxc-detail" class="lxc-detail" aria-labelledby="lxc-title"></section>';
cards.after(panel);
const picker=panel.querySelector('#lxc-picker'),detail=panel.querySelector('#lxc-detail'),count=panel.querySelector('.lxc-count');
const indexes=new Map(data.map(c=>[c.id,norm([c.title,c.sourceTitle,c.summary,...(c.choices||c.columns).flatMap(w=>[w.word,w.meaning,w.en,w.ru,w.feature,...w.tags])].join(' '))]));
function matching(){const phrase=norm(query),tokens=phrase.split(/\s+/).filter(Boolean);const score=c=>norm(c.title).includes(phrase)?0:c.columns.some(w=>norm(w.meaning).includes(phrase))?1:indexes.get(c.id).includes(phrase)?2:3;return data.filter(c=>tokens.every(t=>indexes.get(c.id).includes(t))).sort((a,b)=>score(a)-score(b));}
function marked(text,ranges){let out='',at=0;for(const [start,end] of [...ranges].sort((a,b)=>a[0]-b[0])){if(start<at||start<0||end>text.length||end<=start)continue;out+=esc(text.slice(at,start))+'<span class="lxc-highlight">'+esc(text.slice(start,end))+'</span>';at=end;}return out+esc(text.slice(at));}
function summary(c,text=c.summary){const terms=c.columns.map((w,i)=>({text:w.word,color:colors[i][0]})).filter((w,i,all)=>all.findIndex(v=>norm(v.text)===norm(w.text))===i).sort((a,b)=>b.text.length-a.text.length);let out='',at=0;const pattern=new RegExp('(?<![A-Za-z])('+terms.map(w=>w.text.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')(?![A-Za-z])','gi');for(const m of text.matchAll(pattern)){const word=terms.find(w=>norm(w.text)===norm(m[0]));out+=esc(text.slice(at,m.index))+'<span class="lxc-summary-word" style="color:'+word.color+'">'+esc(m[0])+'</span>';at=m.index+m[0].length;}return out+esc(text.slice(at));}
function passage(base, current) {
  if (!base.passage) return '';
  const terms = base.columns.map((word, i) => {
    const currentIndex = current.columns.findIndex(column => norm(column.word) === norm(word.word));
    const literal = word.word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const variants = {
      story: 'story|stories',
      'be used to': "(?:be|am|is|are|was|were|’m|'m) used to"
    };
    return {pattern: variants[word.word] || literal, color: colors[currentIndex < 0 ? i : currentIndex][0]};
  }).sort((a,b) => b.pattern.length - a.pattern.length);
  const pattern = new RegExp('(?<![A-Za-z])(?:' + terms.map(term => '(' + term.pattern + ')').join('|') + ')(?![A-Za-z])', 'gi');
  let en = '', last = 0;
  for (const match of base.passage.en.matchAll(pattern)) {
    const color = terms[match.slice(1).findIndex(Boolean)].color;
    en += esc(base.passage.en.slice(last, match.index)) + '<strong style="color:'+color+'">'+esc(match[0])+'</strong>';
    last = match.index + match[0].length;
  }
  en += esc(base.passage.en.slice(last));
  return '<details class="lxc-passage"><summary>Общий текст</summary><div><p lang="en">'+en+'</p><p lang="ru">'+esc(base.passage.ru)+'</p></div></details>';
}

function pronunciation(word) {
  if (!('speechSynthesis' in window)) return '';
  return '<button class="lxc-speak" type="button" data-lxc-speak="'+esc(word)+'" aria-label="Озвучить '+esc(word)+'" title="Озвучить">🔊</button>';
}

function speak(word) {
  const synth = window.speechSynthesis;
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = 'en-US';
  const voices = synth.getVoices().filter(voice => voice.lang.toLowerCase() === 'en-us');
  utterance.voice = voices.find(voice => /natural|premium|neural/i.test(voice.name)) || voices[0] || null;
  synth.cancel();
  synth.speak(utterance);
}

function renderDetail(){const base=data.find(c=>c.id===selected),c=base?selectedComparison(base):null;if(!c){detail.innerHTML='<p class="lxc-empty">Совпадений нет. Измените запрос или очистите поиск.</p>';return;}
detail.innerHTML='<button type="button" class="lxc-back" data-lxc-back>↑ К списку сравнений</button><header class="lxc-detail-header">'+sourceLink(c)+'<p class="lxc-source">'+esc(c.sourceTitle)+'</p><h4 id="lxc-title" tabindex="-1">'+esc(c.title)+'</h4></header>'+selector(base,c)+passage(base,c)+'<div class="lxc-columns" style="--lxc-columns:'+c.columns.length+'">'+c.columns.map((w,i)=>'<article class="lxc-word" style="--lxc-ink:'+colors[i][0]+';--lxc-tint:'+colors[i][1]+'"><header><h5 lang="en">'+esc(w.word)+pronunciation(w.word)+'</h5>'+'<small class="lxc-pos"'+(!w.pos?' aria-hidden="true"':'')+'>'+esc(w.pos||'')+'</small>'+'<p class="lxc-meaning">'+esc(w.meaning)+'</p></header><div class="lxc-example"><p lang="en">'+marked(w.en,w.enRanges)+'</p><p lang="ru">'+marked(w.ru,w.ruRanges)+'</p></div><section class="lxc-features"><h6>Особенности</h6>'+w.feature.split(/\s+(?=(?:Выберите|Выбирайте)(?:\s|$))/u).map(text=>'<p>'+esc(text)+'</p>').join('')+'</section><ul class="lxc-tags" aria-label="Акценты и контекст">'+w.tags.map(t=>'<li>#'+esc(t.replace(/\s+/g,'_'))+'</li>').join('')+'</ul></article>').join('')+'</div><section class="lxc-summary"><h5>Итог сравнения</h5><p>'+summary(c,c.overview)+'</p><p><b>Взаимозаменяемость.</b> '+summary(c,c.interchangeable)+'</p><p><b>Невзаимозаменяемость.</b> '+summary(c,c.notInterchangeable)+'</p></section>';
}
function sourceLink(c){const group=sourceGroups.get(c.sourceGroup);if(!group)return '';return '<button type="button" class="lxc-source-link" data-lxc-source="'+group.n+'" style="--lxc-button-hue:'+group.hue+'" aria-label="'+esc('Открыть группу: '+group.title)+'" title="'+esc('Открыть группу: '+group.title)+'"><span aria-hidden="true">'+esc(group.icon||'↗')+'</span></button>';}
function renderPicker(){const matches=matching(),available=themes.filter(t=>matches.some(c=>c.theme===t.id));if(layout==='theme'&&!matches.some(c=>c.theme===theme)&&available.length)theme=available[0].id;const visible=layout==='theme'?matches.filter(c=>c.theme===theme):matches;if(!visible.some(c=>c.id===selected))selected=visible[0]?.id||null;
count.textContent=query?'Найдено: '+matches.length+' из '+data.length+'; показано в этом виде: '+visible.length:data.length+' сравнений · 5 тем · все '+sourceGroups.size+' исходных групп';
const themeButtons=panel.querySelector('.lxc-theme-buttons');themeButtons.hidden=layout!=='theme';themeButtons.innerHTML=themes.map(t=>'<button type="button" data-lxc-theme="'+t.id+'" style="--lxc-button-hue:'+t.hue+'" aria-pressed="'+(theme===t.id)+'"'+(query&&!available.includes(t)?' disabled':'')+'>'+esc(t.title)+(query?' ('+matches.filter(c=>c.theme===t.id).length+')':'')+'</button>').join('');
panel.querySelectorAll('[data-lxc-layout]').forEach(b=>{const on=b.dataset.lxcLayout===layout;b.setAttribute('aria-selected',String(on));b.tabIndex=on?0:-1;});picker.className='lxc-picker '+(layout==='all'?'lxc-all-topics':'lxc-one-topic');
picker.innerHTML=(layout==='all'?themes:themes.filter(t=>t.id===theme)).map(t=>{const list=matches.filter(c=>c.theme===t.id);return '<section class="lxc-topic" style="--lxc-button-hue:'+t.hue+'"><h5>'+esc(t.title)+'</h5><div class="lxc-topic-buttons">'+list.map(c=>'<button type="button" data-lxc-id="'+esc(c.id)+'" aria-pressed="'+(c.id===selected)+'" aria-controls="lxc-detail" style="--lxc-button-hue:'+t.hue+'">'+esc(c.title)+'</button>').join('')+(list.length?'':'<p class="lxc-topic-empty">Нет совпадений</p>')+'</div></section>';}).join('');renderDetail();}
function activate(){cards.hidden=true;training.hidden=true;panel.hidden=false;for(const b of nav.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b===button));}
function updateHash(){history.replaceState(null,'','#lexicon-comparison'+(selected?'/'+encodeURIComponent(selected):''));}
nav.addEventListener('click',event=>{const b=event.target.closest('button');if(b===button){activate();updateHash();}else if(b?.id==='lxViewCards'||b?.id==='lxViewTrain'){panel.hidden=true;button.setAttribute('aria-pressed','false');if(location.hash.startsWith('#lexicon-comparison'))history.replaceState(null,'','#lexicon-study');}});
picker.addEventListener('click',event=>{const b=event.target.closest('[data-lxc-id]');if(!b)return;selected=b.dataset.lxcId;for(const item of picker.querySelectorAll('button'))item.setAttribute('aria-pressed',String(item===b));renderDetail();updateHash();const box=detail.getBoundingClientRect();if(box.top>innerHeight-100||box.bottom<0){detail.scrollIntoView({block:'start',behavior:'smooth'});detail.querySelector('#lxc-title').focus({preventScroll:true});}});
picker.addEventListener('keydown',event=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;const buttons=[...picker.querySelectorAll('button')],at=buttons.indexOf(event.target);if(at<0)return;event.preventDefault();const next=event.key==='Home'?0:event.key==='End'?buttons.length-1:(at+(event.key==='ArrowRight'?1:-1)+buttons.length)%buttons.length;buttons[next].focus();buttons[next].click();});
panel.querySelector('#lxc-search').addEventListener('input',event=>{query=event.target.value;selected=null;renderPicker();updateHash();});
detail.addEventListener('click',event=>{const audio=event.target.closest('[data-lxc-speak]');if(audio){speak(audio.dataset.lxcSpeak);return;}const choice=event.target.closest('[data-lxc-word]');if(choice){const base=data.find(c=>c.id===selected),keys=selectedComparison(base).columns.map(wordKey),key=choice.dataset.lxcWord,at=keys.indexOf(key),status=detail.querySelector('.lxc-selection-status');if(at>=0&&keys.length===2){status.textContent='Оставьте минимум два слова для сравнения.';return;}if(at<0&&keys.length===4){status.textContent='Можно сравнить максимум четыре слова. Сначала уберите одно из выбранных.';return;}if(at>=0)keys.splice(at,1);else keys.push(key);selections.set(base.id,keys);renderDetail();[...detail.querySelectorAll('[data-lxc-word]')].find(b=>b.dataset.lxcWord===key)?.focus({preventScroll:true});return;}const source=event.target.closest('[data-lxc-source]');if(source){const n=+source.dataset.lxcSource,modern=JSON.parse(document.getElementById('lv-modern-data').textContent),t=modern.themes.find(t=>t.groups.includes(n));root.querySelector('#lxViewCards').click();if(t)root.querySelector('[data-lv-theme="'+t.id+'"]')?.click();root.querySelector('[data-lv-group="'+n+'"]')?.click();const card=root.querySelector('#lx-cat-'+String(n).padStart(2,'0'));card?.scrollIntoView({block:'start',behavior:'smooth'});card?.querySelector('.lx-toggle')?.focus({preventScroll:true});return;}if(!event.target.closest('[data-lxc-back]'))return;picker.scrollIntoView({block:'start',behavior:'smooth'});picker.querySelector('[aria-pressed="true"]')?.focus({preventScroll:true});});
panel.addEventListener('click',event=>{const view=event.target.closest('[data-lxc-layout]'),topic=event.target.closest('[data-lxc-theme]');if(view){layout=view.dataset.lxcLayout;if(layout==='theme'&&selected)theme=data.find(c=>c.id===selected).theme;renderPicker();view.focus({preventScroll:true});}else if(topic){theme=topic.dataset.lxcTheme;selected=null;renderPicker();panel.querySelector('[data-lxc-theme="'+theme+'"]').focus({preventScroll:true});}});
panel.addEventListener('keydown',event=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;const b=event.target.closest('[data-lxc-layout]');if(!b)return;event.preventDefault();const buttons=[...panel.querySelectorAll('[data-lxc-layout]')],at=buttons.indexOf(b),next=event.key==='Home'?0:event.key==='End'?buttons.length-1:(at+(event.key==='ArrowRight'?1:-1)+buttons.length)%buttons.length;buttons[next].click();});
function deepLink(){if(!location.hash.startsWith('#lexicon-comparison'))return;const id=decodeURIComponent(location.hash.split('/')[1]||'');if(data.some(c=>c.id===id)){selected=id;theme=data.find(c=>c.id===id).theme;query='';panel.querySelector('#lxc-search').value='';renderPicker();}document.querySelector('nav.tabs [data-tab="lexicon"]')?.click();activate();requestAnimationFrame(()=>{(id?detail:root).scrollIntoView({block:'start',behavior:'instant'});});}
for (const [id] of sourceGroups) {
  const comparisons = data.filter(comparison => comparison.sourceGroup === id);
  const groupCard = root.querySelector('#lx-cat-' + String(id).padStart(2,'0'));
  if (!groupCard || !comparisons.length) continue;
  const actions = document.createElement('div');
  actions.className = 'lxc-group-links';
  for (const comparison of comparisons) {
    const link = document.createElement('a');
    link.className = 'lx-btn';
    link.href = '#lexicon-comparison/' + encodeURIComponent(comparison.id);
    link.textContent = comparisons.length === 1 ? '⇄ К сравнению' : '⇄ ' + comparison.title;
    link.addEventListener('click', event => {
      event.preventDefault();
      selected = comparison.id;
      query = '';
      theme = comparison.theme;
      panel.querySelector('#lxc-search').value = '';
      activate();
      renderPicker();
      updateHash();
      detail.scrollIntoView({block:'start'});
      detail.querySelector('#lxc-title').focus({preventScroll:true});
    });
    actions.append(link);
  }
  groupCard.prepend(actions);
}
renderPicker();deepLink();window.addEventListener('hashchange',deepLink);
})();
