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
const parts = ['существительное','глагол','прилагательное','наречие'];
const byWord = new Map();
for (const [part, words] of [
  ['существительное','power strength force price cost value job work task taste flavor chance opportunity possibility ability skill talent time moment duration horror thriller crew team staff chaos disorder confusion board trade level floor story ground soil land history tale'],
  ['глагол','await waste start begin commence end finish complete accomplish achieve must should spend bother annoy distract win may might locate place spot'],
  ['прилагательное','high tall fast quick rapid big large huge small little tiny wide broad spacious sad upset depressed happy glad pleased terrifying entire whole full hard solid rigid'],
  ['наречие','maybe perhaps probably']
]) {
  for (const word of words.split(' ')) byWord.set(word,part);
}
function partOf(w) {
  if (['say no','go down on one\'s knees','make money','take for granted','jump to conclusions','put an end to'].includes(norm(w.word))) return 'глагольное выражение';
  const pos = w.pos || w.tags.find(tag=>parts.includes(tag)||tag.includes('глагол'));
  if (pos) return pos;
  if (['have to','used to','be used to','get used to','caused by'].includes(w.word)) return 'глагольная конструкция';
  if (['on time','in time'].includes(w.word)) return 'наречие времени';
  return byWord.get(norm(w.word)) || 'служебное слово или выражение';
}
const alternateContexts = {
  "cost": "перечисляете расходы на покупку",
  "flavor": "добавляете блюду особый вкус",
  "force": "кто-то действует под давлением",
  "issue": "организация официально выпускает документ",
  "might": "осторожно допускаете такую возможность",
  "mistake": "приняли одного человека за другого",
  "mistaken": "человек ошибается в своём суждении",
  "power": "устройство получает энергию от батареи или сети",
  "price": "устанавливаете цену товара",
  "sight": "удалось заметить объект вдали",
  "taste": "описываете, каким блюдо кажется на вкус",
  "upset": "событие нарушило душевное равновесие",
  "value": "дорожите человеком или качеством",
  "work": "говорите о выполнении работы",
  "besides": "добавляете ещё один довод",
  "fast": "подчёркиваете скорость действия",
  "though": "делаете оговорку в конце реплики",
  "wide": "подчёркиваете, насколько широко что-то раскрыто",
  "complete": "описываете полный набор без пропусков",
  "break": "делаете паузу в работе",
  "call-off": "речь об официальной отмене переговоров",
  "chat": "речь о непринуждённой беседе",
  "claim": "пересказываете заявление, требующее проверки",
  "damage": "оцениваете размер ущерба",
  "dropout": "называете человека, бросившего учёбу",
  "end": "указываете конечную точку",
  "fail": "по-разговорному оцениваете провал",
  "figure": "приводите числовой показатель",
  "finish": "описываете покрытие поверхности",
  "fix": "нужно назвать быстрое решение проблемы",
  "freak-out": "называете внезапный приступ паники",
  "glance": "хватило одного короткого взгляда",
  "guess": "ответ основан на догадке",
  "handle": "берётесь за ручку двери или чашки",
  "hope": "сохраняется надежда на успех",
  "hurry": "речь о спешке",
  "look": "речь о взгляде или осмотре",
  "minor": "человек ещё не достиг совершеннолетия",
  "offer": "называете конкретное предложение о работе или помощи",
  "overhaul": "нужен капитальный ремонт",
  "peer": "речь об одном из сверстников",
  "refuse": "официально называете бытовые отходы",
  "rent": "обсуждаете плату за жильё",
  "repair": "говорите о стоимости или результате ремонта",
  "request": "называете конкретную просьбу",
  "scare": "описываете краткий испуг",
  "shock": "новость стала потрясением",
  "start": "указываете момент начала",
  "state": "описываете состояние объекта",
  "stop": "обозначаете остановку на маршруте",
  "surprise": "произошло что-то неожиданное",
  "suspect": "человека подозревают в преступлении",
  "talk": "речь о разговоре или докладе",
  "total": "приводите итоговую сумму",
  "wait": "оцениваете длительность ожидания",
  "walk": "речь о прогулке пешком",
  "waste": "оцениваете расходы как ненужную трату",
  "worth": "оцениваете стоимость имущества",
  "forward": "описываете движение вперёд",
  "backward": "описываете взгляд назад",
  "upward": "показатель растёт",
  "downward": "линия идёт вниз",
  "inward": "движение направлено внутрь",
  "outward": "описываете внешнее проявление",
  "homeward": "речь об обратном пути домой",
  "northward": "описываете движение на север",
  "southward": "речь о миграции на юг",
  "eastward": "маршрут ведёт на восток",
  "westward": "территория расширяется на запад"
};
function explain(w){
  const detail=w.feature.split(/(?=(?:Выберите|Выбирайте|Используйте)\s)/u)[0].trim();
  w.nuance=detail;
  w.advice='Выберите '+w.word+', если '+w.context+'.';
  return w;
}
for(const group of data){
  for(const word of [...group.columns,...(group.choices||[])]){
    word.pos=partOf(word);
    explain(word);
  }
}
const chosenParts = new Map();
const partGroups = new Map();
function speechPart(label) {
  return parts.find(name => label.split(';')[0].includes(name));
}
function readings(group) {
  if (partGroups.has(group.id)) return partGroups.get(group.id);
  const words = group.choices || group.columns;
  const source = sourceGroups.get(group.sourceGroup);
  const result = new Map();
  for (const name of parts) {
    const rows = new Map();
    for (const word of words) {
      const key = norm(word.word);
      if (speechPart(word.pos) === name) {
        rows.set(key,word);
        continue;
      }
      const sense = source?.senses.find(s =>
        speechPart(s.pos) === name && norm(sourceUnits[s.u].w) === key);
      if (!sense || rows.has(key)) continue;
      const spelling={'call off':'call-off','drop out':'dropout','freak out':'freak-out'};
      const form=name==='существительное' ? spelling[key]||word.word :
        name==='прилагательное' ? (key==='mistake'?'mistaken':word.word.split(' / ')[0]) : word.word;
      rows.set(key,explain({
        word:form, context:alternateContexts[norm(form)], pos:sense.pos, meaning:sense.ru, en:sense.en, ru:sense.tr,
        feature:sense.note,
        tags:[name,sense.gov], enRanges:[], ruRanges:[]
      }));
    }
    if (rows.size) result.set(name,[...rows.values()]);
  }
  partGroups.set(group.id,result);
  return result;
}
function partButtons(group) {
  const available=readings(group);
  if (available.size<2) return '';
  const current=chosenParts.get(group.id)||'';
  return '<div class="lxc-word-options" role="group" aria-label="Часть речи в этой группе">'+
    [...available.keys(),''].map(name=>'<button type="button" data-lxc-part="'+name+
      '" aria-pressed="'+(current===name)+'">'+(name?name[0].toUpperCase()+name.slice(1):'Все части речи')+'</button>').join('')+'</div>';
}
function filteredGroup(group) {
  if (!group) return null;
  const words=readings(group).get(chosenParts.get(group.id));
  if (!words) return group;
  return {...group, columns:words.slice(0,4), choices:words.length>4?words:null};
}
function selectionKey(group) {
  return group.id+'/'+(chosenParts.get(group.id)||'');
}
const selections=new Map();
function wordKey(w){return w.choiceKey||norm(w.word);}
function selectedComparison(base){
 const keys=selections.get(selectionKey(base));if(!keys)return base;
 const columns=keys.map(k=>base.choices.find(w=>wordKey(w)===k)).filter(Boolean);
 const same=keys.length===base.columns.length&&keys.every(k=>base.columns.some(w=>wordKey(w)===k));
 if(same)return {...base,columns};
 const selectedWords=new Set(columns.map(w=>norm(w.word)));
 const relevant=(base.selectionRules||[]).filter(r=>r.words.every(w=>selectedWords.has(norm(w))));
 const join=kind=>relevant.filter(r=>r.kind===kind).map(r=>r.words.join(' / ')+' — '+r.context+': '+r.text).join(' ');
 if (!base.selectionRules?.length) return {...base,columns,title:columns.map(w=>w.word).join(' / ')};
 const overview=columns.map(w=>w.word+' — '+w.feature.split(/\s+(?=(?:Выберите|Выбирайте|Используйте)(?:\s|$))/u)[0]).join(' ');
 const interchangeable=join('inter') || base.interchangeable;
 const notInterchangeable=join('non') || base.notInterchangeable;
 return {...base,columns,title:columns.map(w=>w.word).join(' / '),overview,interchangeable,notInterchangeable};
}
function selector(base,c){if(!base.choices)return '';const keys=c.columns.map(wordKey);return '<section class="lxc-word-selector" aria-label="Слова исходной группы"><h5>Выберите слова для сравнения</h5><p>От 2 до 4 слов · особенности каждого слова постоянны</p><div class="lxc-word-options">'+base.choices.map(w=>'<button type="button" data-lxc-word="'+esc(wordKey(w))+'" aria-pressed="'+keys.includes(wordKey(w))+'">'+esc(w.word)+(w.choiceKey?' · '+esc(w.pos):'')+'</button>').join('')+'</div><p class="lxc-selection-status" role="status" aria-live="polite">Выбрано: '+keys.length+' из 4</p></section>';}

const button=document.createElement('button');button.type='button';button.id='lxViewCompare';button.className='lx-btn';button.textContent='Сравнение';button.setAttribute('aria-pressed','false');button.setAttribute('aria-controls','lxCompareView');nav.insertBefore(button,root.querySelector('#lxViewTrain'));
const panel=document.createElement('div');panel.id='lxCompareView';panel.hidden=true;panel.innerHTML='<header class="lxc-heading"><h4>Сравнение</h4><p>Выберите слова: сопоставьте смысл, употребление и примеры.</p></header><label class="lxc-search" for="lxc-search">Поиск сравнения<input id="lxc-search" type="search" autocomplete="off" placeholder="Например: work, возможность, on time"></label><nav class="lxc-layout" role="tablist" aria-label="Вид тематических групп"><button type="button" role="tab" id="lxc-layout-all" data-lxc-layout="all" aria-selected="true" aria-controls="lxc-picker">Все пять тем</button><button type="button" role="tab" id="lxc-layout-theme" data-lxc-layout="theme" aria-selected="false" aria-controls="lxc-picker" tabindex="-1">По одной теме</button></nav><div class="lxc-theme-buttons" role="group" aria-label="Тема сравнений" hidden></div><p class="lxc-count" role="status" aria-live="polite"></p><div id="lxc-picker" class="lxc-picker" role="group" aria-label="Выберите сравнение"></div><section id="lxc-detail" class="lxc-detail" aria-labelledby="lxc-title"></section>';
cards.after(panel);
const picker=panel.querySelector('#lxc-picker'),detail=panel.querySelector('#lxc-detail'),count=panel.querySelector('.lxc-count');
const naming=document.createElement('select');
naming.setAttribute('aria-label','Подписи сравнений');
naming.innerHTML='<option value="words">Слова сравнения</option><option value="topics">Названия сравнений</option>';
panel.querySelector('.lxc-search').after(naming);
naming.onchange=()=>renderPicker();
const indexes=new Map(data.map(c=>[c.id,norm([c.title,c.sourceTitle,c.summary,...(c.choices||c.columns).flatMap(w=>[w.word,w.meaning,w.en,w.ru,w.feature,...w.tags])].join(' '))]));
function matching(){const phrase=norm(query),tokens=phrase.split(/\s+/).filter(Boolean);const score=c=>norm(c.title).includes(phrase)?0:c.columns.some(w=>norm(w.meaning).includes(phrase))?1:indexes.get(c.id).includes(phrase)?2:3;return data.filter(c=>tokens.every(t=>indexes.get(c.id).includes(t))).sort((a,b)=>score(a)-score(b));}
function marked(text,ranges){let out='',at=0;for(const [start,end] of [...ranges].sort((a,b)=>a[0]-b[0])){if(start<at||start<0||end>text.length||end<=start)continue;out+=esc(text.slice(at,start))+'<span class="lxc-highlight">'+esc(text.slice(start,end))+'</span>';at=end;}return out+esc(text.slice(at));}
function summary(c,text=c.summary){const terms=c.columns.map((w,i)=>({text:w.word,color:colors[i][0]})).filter((w,i,all)=>all.findIndex(v=>norm(v.text)===norm(w.text))===i).sort((a,b)=>b.text.length-a.text.length);let out='',at=0;const pattern=new RegExp('(?<![A-Za-z])('+terms.map(w=>w.text.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')(?![A-Za-z])','gi');for(const m of text.matchAll(pattern)){const word=terms.find(w=>norm(w.text)===norm(m[0]));out+=esc(text.slice(at,m.index))+'<span class="lxc-summary-word" style="color:'+word.color+'">'+esc(m[0])+'</span>';at=m.index+m[0].length;}return out+esc(text.slice(at));}
const sourceUnits = JSON.parse(document.getElementById('lx-data').textContent).units;
const passageColors = [...colors.map(([ink]) => ink), '#85541c', '#376470', '#804563', '#4b6024', '#69482b'];
const stories=JSON.parse(document.getElementById('lx-stories').textContent);
function passage(base,current) {
  const story=base.standalonePassage ? null : stories[base.sourceGroup];
  const extension=base.extraSource?stories[base.extraSource]:base.extension;
  const keys=new Map();
  const palette=[...passageColors,'#a1361c','#306a98','#684fb6','#ad285a','#595b16','#095c52'];
  const canonical=text=>norm(text).split(' / ')[0];
  const used=new Set();
  const segments=lang=>[...(story?.[lang]||[]),...(extension?.[lang]||[])];
  for(const {u} of segments('en')){
    if(!u||keys.has(u))continue;
    const label=canonical(base.sourceGroup && sourceUnits[u]?.w || u);
    const i=current.columns.findIndex(w=>canonical(w.word)===label);
    if(i>=0&&!used.has(i)){keys.set(u,i);used.add(i);}
  }
  function render({text,u}){
    if(!u)return esc(text.replace(/\s+/gu,' '));
    if(!keys.has(u)){
      const i=palette.findIndex((_,index)=>!used.has(index));
      keys.set(u,i);used.add(i);
    }
    return '<strong data-term="'+esc(u)+'" style="color:'+palette[keys.get(u)]+'">'+esc(text)+'</strong>';
  }
  return '<section class="lxc-passage-panel" hidden aria-label="Общий текст" tabindex="-1"><div class="lxc-passage-grid">'+
    [['en','English'],['ru','Русский перевод']].map(([lang,label])=>
      '<section class="lxc-passage-language" lang="'+lang+'"><h5>'+label+'</h5><p lang="'+lang+'">'+
      [story,extension].filter(Boolean).map(block=>block[lang].map(render).join('')).join(' ')+'</p></section>'
    ).join('')+'</div></section>';
}
function conclusion(c){
  if(chosenParts.get(c.id)||selections.has(selectionKey(c))){
    const contrasts=c.columns.map(w=>'<p>'+summary(c,w.word)+' — '+esc(w.meaning)+'. '+esc(w.nuance)+'</p>').join('');
    const part=chosenParts.get(c.id);
    const heading=part ? 'Итог сравнения · '+esc(part) : 'Итог сравнения';
    return '<h5>'+heading+'</h5>'+contrasts;
  }
  return '<h5>Итог сравнения</h5><p>'+summary(c,c.overview)+'</p><p><b>Взаимозаменяемость.</b> '+summary(c,c.interchangeable)+'</p><p><b>Невзаимозаменяемость.</b> '+summary(c,c.notInterchangeable)+'</p>';
}
function pronunciation(word) {
  if (!('speechSynthesis' in window)) return '';
  return [['female','Ж','женский'],['male','М','мужской']].map(([key,label,description]) =>
    '<button class="lxc-speak" type="button" data-lxc-voice="'+key+'" data-lxc-speak="'+esc(word)+'" aria-label="Озвучить '+esc(word)+', '+description+' голос">'+label+'</button>'
  ).join('');
}

function speak(word, voiceType) {
  const synth = window.speechSynthesis;
  const voices = synth.getVoices().filter(voice => /^en(?:-|_)/i.test(voice.lang));
  const names = voiceType === 'female' ? /\bfemale\b|samantha|jenny|aria|zira|ava|emma|allison|susan|victoria/i : /\bmale\b|alex|guy|davis|david|mark|tom|fred|brian|daniel|andrew/i;
  const matched = voices.filter(voice => names.test(voice.name));
  const ranked = matched.map(voice => ({
    voice,
    score: (/^en-US$/i.test(voice.lang)?10:0) +
      (/natural|neural|premium|enhanced/i.test(voice.name)?20:0) +
      ((voiceType==='female'?/jenny|aria|ava|emma/i:/guy|andrew|davis|brian/i).test(voice.name)?4:0)
  })).sort((a,b)=>b.score-a.score);
  const voice = ranked[0]?.voice;
  const status = detail.querySelector('.lxc-voice-status');
  if (!voice) {
    status.textContent = 'Голос этого типа недоступен в браузере или ещё загружается.';
    return;
  }
  status.textContent = '';
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = voice.lang;
  utterance.rate = 0.94;
  utterance.voice = voice;
  synth.cancel();
  synth.speak(utterance);
}

// The chain always describes the whole group, even when only two columns are selected.
function meaningChain(group, inline=false) {
  const words=group.choices || group.columns;
  const steps=group.stages.map(([label,indices],i)=>{
    const entries=indices.map(index=>{
      const w=words[index];
      const gloss=w.gloss || w.meaning.split(/[;(]/)[0].split(',').slice(0,2).join(',').trim() || w.meaning;
      return '<li><b lang="en">'+esc(w.word)+'</b> ('+esc(gloss)+')</li>';
    });
    return '<li style="--step:'+((group.hue||190)+i*36)+'"><ul>'+entries.join('')+'</ul><span aria-hidden="true">'+(i+1)+'</span><strong>'+esc(label)+'</strong></li>';
  });
  return (inline?'<section class="lx-sequence" hidden>':'<details class="lx-sequence"><summary>Цепочка значений</summary>')+
    '<p>Это иллюстрация для запоминания. Порядок показывает ход событий, степень или различия по смыслу. В английском языке такой порядок не закреплён.</p>'+
    '<div class="lx-track" tabindex="0" role="region" aria-label="Этапы по смыслу"><ol>'+steps.join('')+'</ol></div>'+
    '<p>'+esc(group.overview.split(/(?<=[.!?])\s+/u).slice(0,2).join(' '))+'</p>'+(inline?'</section>':'</details>');
}
function renderDetail(){detail.classList.remove('lxc-reading');const base=filteredGroup(data.find(c=>c.id===selected)),c=base?selectedComparison(base):null;if(!c){detail.innerHTML='<p class="lxc-empty">Совпадений нет. Измените запрос или очистите поиск.</p>';return;}
detail.innerHTML='<button type="button" class="lxc-back" data-lxc-back>↑ К списку сравнений</button><header class="lxc-detail-header">'+sourceLink(c)+'<p class="lxc-source">'+esc(c.sourceTitle)+'</p><h4 id="lxc-title" tabindex="-1">'+esc(chosenParts.get(selected)?base.title:c.title)+'</h4></header>'+
 '<nav class="lxc-modes" aria-label="Вид сравнения">'+['Сравнение','Общий текст','Цепочка значений'].map((label,i)=>
 '<button type="button" class="lx-btn" data-lxc-mode="'+i+'" aria-pressed="'+(i===0)+'">'+label+'</button>').join('')+'</nav>'+
 meaningChain(data.find(group=>group.id===selected),true)+passage(base,c)+
 '<div class="lxc-comparison-body"><p class="lxc-voice-status" role="status"></p>'+partButtons(data.find(group=>group.id===selected))+selector(base,c)+'<div class="lxc-columns" style="--lxc-columns:'+c.columns.length+'">'+c.columns.map((w,i)=>'<article class="lxc-word" style="--lxc-ink:'+colors[i][0]+';--lxc-tint:'+colors[i][1]+'"><header><h5 lang="en">'+'<span class="lxc-headword">'+esc(w.word)+'</span><span class="lxc-pronunciation">'+pronunciation(w.word)+'</span></h5>'+'<small class="lxc-pos"'+(!w.pos?' aria-hidden="true"':'')+'>'+esc(w.pos||'')+'</small>'+'<p class="lxc-meaning">'+esc(w.meaning)+'</p></header><div class="lxc-example"><p lang="en">'+marked(w.en,w.enRanges)+'</p><p lang="ru">'+marked(w.ru,w.ruRanges)+'</p></div><section class="lxc-features"><h6>Особенности</h6>'+'<p>'+esc(w.nuance)+'</p><p>'+esc(w.advice)+'</p>'+'</section><ul class="lxc-tags" aria-label="Акценты и контекст">'+w.tags.map(t=>'<li>#'+esc(t.replace(/\s+/g,'_'))+'</li>').join('')+'</ul></article>').join('')+'</div><section class="lxc-summary">'+conclusion(c)+'</section></div>';

}
function sourceLink(c){const group=sourceGroups.get(c.sourceGroup);if(!group)return '';return '<button type="button" class="lxc-source-link" data-lxc-source="'+group.n+'" style="--lxc-button-hue:'+group.hue+'" aria-label="'+esc('Открыть группу: '+group.title)+'" title="'+esc('Открыть группу: '+group.title)+'"><span aria-hidden="true">'+esc(group.icon||'↗')+'</span></button>';}
function renderPicker(){const matches=matching(),available=themes.filter(t=>matches.some(c=>c.theme===t.id));if(layout==='theme'&&!matches.some(c=>c.theme===theme)&&available.length)theme=available[0].id;const visible=layout==='theme'?matches.filter(c=>c.theme===theme):matches;if(!visible.some(c=>c.id===selected))selected=visible[0]?.id||null;
count.textContent=query?'Найдено: '+matches.length+' из '+data.length+'; показано в этом виде: '+visible.length:data.length+' сравнений · 5 тем · все '+sourceGroups.size+' исходных групп';
const themeButtons=panel.querySelector('.lxc-theme-buttons');themeButtons.hidden=layout!=='theme';themeButtons.innerHTML=themes.map(t=>'<button type="button" data-lxc-theme="'+t.id+'" style="--lxc-button-hue:'+t.hue+'" aria-pressed="'+(theme===t.id)+'"'+(query&&!available.includes(t)?' disabled':'')+'>'+esc(t.title)+(query?' ('+matches.filter(c=>c.theme===t.id).length+')':'')+'</button>').join('');
panel.querySelectorAll('[data-lxc-layout]').forEach(b=>{const on=b.dataset.lxcLayout===layout;b.setAttribute('aria-selected',String(on));b.tabIndex=on?0:-1;});picker.className='lxc-picker '+(layout==='all'?'lxc-all-topics':'lxc-one-topic');
picker.innerHTML=(layout==='all'?themes:themes.filter(t=>t.id===theme)).map(t=>{const list=matches.filter(c=>c.theme===t.id);return '<section class="lxc-topic" style="--lxc-button-hue:'+t.hue+'"><h5>'+esc(t.title)+'</h5><div class="lxc-topic-buttons">'+list.map(c=>'<button type="button" data-lxc-id="'+esc(c.id)+'" aria-pressed="'+(c.id===selected)+'" aria-controls="lxc-detail" style="--lxc-button-hue:'+t.hue+'">'+esc(naming.value==='topics'?c.sourceTitle:(c.choices||c.columns).map(w=>w.word).join(' / '))+'</button>').join('')+(list.length?'':'<p class="lxc-topic-empty">Нет совпадений</p>')+'</div></section>';}).join('');renderDetail();}
function activate(){cards.hidden=true;training.hidden=true;panel.hidden=false;for(const b of nav.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b===button));}
function updateHash(){history.replaceState(null,'','#lexicon-comparison'+(selected?'/'+encodeURIComponent(selected):''));}
nav.addEventListener('click',event=>{const b=event.target.closest('button');if(b===button){activate();updateHash();}else if(b?.id==='lxViewCards'||b?.id==='lxViewTrain'){panel.hidden=true;button.setAttribute('aria-pressed','false');if(location.hash.startsWith('#lexicon-comparison'))history.replaceState(null,'','#lexicon-study');}});
picker.addEventListener('click',event=>{const b=event.target.closest('[data-lxc-id]');if(!b)return;selected=b.dataset.lxcId;for(const item of picker.querySelectorAll('button'))item.setAttribute('aria-pressed',String(item===b));renderDetail();updateHash();const box=detail.getBoundingClientRect();if(box.top>innerHeight-100||box.bottom<0){detail.scrollIntoView({block:'start',behavior:'smooth'});detail.querySelector('#lxc-title').focus({preventScroll:true});}});
picker.addEventListener('keydown',event=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;const buttons=[...picker.querySelectorAll('button')],at=buttons.indexOf(event.target);if(at<0)return;event.preventDefault();const next=event.key==='Home'?0:event.key==='End'?buttons.length-1:(at+(event.key==='ArrowRight'?1:-1)+buttons.length)%buttons.length;buttons[next].focus();buttons[next].click();});
panel.querySelector('#lxc-search').addEventListener('input',event=>{query=event.target.value;selected=null;renderPicker();updateHash();});
detail.addEventListener('click',event=>{
 const partButton=event.target.closest('[data-lxc-part]');
 if (partButton) {
   const value=partButton.dataset.lxcPart;
   chosenParts.set(selected,value);
   renderDetail();
   detail.querySelector('[data-lxc-part="'+value+'"]').focus({preventScroll:true});
   return;
 }
 const mode=event.target.closest('[data-lxc-mode]');
 if(mode){
   const active=Number(mode.dataset.lxcMode);
   detail.querySelectorAll('[data-lxc-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b===mode)));
   ['.lxc-comparison-body','.lxc-passage-panel','.lx-sequence'].forEach((selector,i)=>{
     detail.querySelector(selector).hidden=i!==active;
   });
   return;
 }
const audio=event.target.closest('[data-lxc-speak]');if(audio){speak(audio.dataset.lxcSpeak,audio.dataset.lxcVoice);return;}const choice=event.target.closest('[data-lxc-word]');if(choice){const base=filteredGroup(data.find(c=>c.id===selected)),keys=selectedComparison(base).columns.map(wordKey),key=choice.dataset.lxcWord,at=keys.indexOf(key),status=detail.querySelector('.lxc-selection-status');if(at>=0&&keys.length===2){status.textContent='Оставьте минимум два слова для сравнения.';return;}if(at<0&&keys.length===4){status.textContent='Можно сравнить максимум четыре слова. Сначала уберите одно из выбранных.';return;}if(at>=0)keys.splice(at,1);else keys.push(key);selections.set(selectionKey(base),keys);renderDetail();[...detail.querySelectorAll('[data-lxc-word]')].find(b=>b.dataset.lxcWord===key)?.focus({preventScroll:true});return;}const source=event.target.closest('[data-lxc-source]');if(source){const n=+source.dataset.lxcSource,modern=JSON.parse(document.getElementById('lv-modern-data').textContent),t=modern.themes.find(t=>t.groups.includes(n));root.querySelector('#lxViewCards').click();if(t)root.querySelector('[data-lv-theme="'+t.id+'"]')?.click();root.querySelector('[data-lv-group="'+n+'"]')?.click();const card=root.querySelector('#lx-cat-'+String(n).padStart(2,'0'));card?.scrollIntoView({block:'start',behavior:'smooth'});card?.querySelector('.lx-toggle')?.focus({preventScroll:true});return;}if(!event.target.closest('[data-lxc-back]'))return;picker.scrollIntoView({block:'start',behavior:'smooth'});picker.querySelector('[aria-pressed="true"]')?.focus({preventScroll:true});});
panel.addEventListener('click',event=>{const view=event.target.closest('[data-lxc-layout]'),topic=event.target.closest('[data-lxc-theme]');if(view){layout=view.dataset.lxcLayout;if(layout==='theme'&&selected)theme=data.find(c=>c.id===selected).theme;renderPicker();view.focus({preventScroll:true});}else if(topic){theme=topic.dataset.lxcTheme;selected=null;renderPicker();panel.querySelector('[data-lxc-theme="'+theme+'"]').focus({preventScroll:true});}});
panel.addEventListener('keydown',event=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;const b=event.target.closest('[data-lxc-layout]');if(!b)return;event.preventDefault();const buttons=[...panel.querySelectorAll('[data-lxc-layout]')],at=buttons.indexOf(b),next=event.key==='Home'?0:event.key==='End'?buttons.length-1:(at+(event.key==='ArrowRight'?1:-1)+buttons.length)%buttons.length;buttons[next].click();});
function deepLink(){if(!location.hash.startsWith('#lexicon-comparison'))return;const id=decodeURIComponent(location.hash.split('/')[1]||'').replace(/^group-6$/,'group-5');if(data.some(c=>c.id===id)){selected=id;theme=data.find(c=>c.id===id).theme;query='';panel.querySelector('#lxc-search').value='';renderPicker();}document.querySelector('nav.tabs [data-tab="lexicon"]')?.click();activate();requestAnimationFrame(()=>{(id?detail:root).scrollIntoView({block:'start',behavior:'instant'});});}
for (const [id] of sourceGroups) {
  const comparisons = data.filter(comparison => comparison.sourceGroup === id || comparison.extraSource === id);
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
  actions.insertAdjacentHTML("afterend",meaningChain(comparisons[0]));
}
renderPicker();deepLink();window.addEventListener('hashchange',deepLink);
})();
