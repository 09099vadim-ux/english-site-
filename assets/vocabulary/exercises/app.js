(function(){'use strict';
const root=document.getElementById('tv-exercises');if(!root)return;
const API=window.AEVocabulary;
const TYPES=[
{id:'meaning',title:'Слово → перевод',size:10,per:1,label:'Английское слово → русский перевод',lang:'ru'},
{id:'gap',title:'Пропуск в предложении',size:10,per:1,label:'Английское предложение с пропуском',lang:'en'},
{id:'reverse',title:'Перевод → слово',size:10,per:1,label:'Русское значение → английское слово',lang:'en'},
{id:'matching',title:'Сопоставление',size:5,per:4,label:'Сопоставление четырёх пар',lang:'ru'},
{id:'pictures',title:'Четыре иллюстрации',size:5,per:4,label:'Четыре иллюстрации → английские слова',lang:'en'},
{id:'complete',title:'Дополни слово',size:10,per:1,label:'Дополни английское слово',lang:'en'}];
let loaded=false,loading,pendingAction=null;
const state={source:{mode:'all',topicId:'kitchen'},active:'meaning',banks:{}};
const E=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const normalized=s=>s.toLowerCase().trim();
const shuffled=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
const signature=()=>state.source.mode==='all'?'all':state.source.topicId;
const pattern=w=>new RegExp('\\b'+w.en.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b','i');
function eligible(type){const pool=API.getWords().filter(w=>state.source.mode==='all'||w.topicId===state.source.topicId);return pool.filter(w=>type.id==='pictures'?!!w.image:type.id==='gap'?pattern(w).test(w.example):type.id==='complete'?/^[a-z]{4,}$/i.test(w.en):true)}
function sample(pool,total,old=[]){const previous=new Set(old),seen=new Set(),out=[];for(const w of [...shuffled(pool.filter(w=>!previous.has(w.id))),...shuffled(pool.filter(w=>previous.has(w.id)))]){const key=normalized(w.en);if(seen.has(key))continue;seen.add(key);out.push(w.id);if(out.length===total)break}return out}
function makeQuestion(ids,type) {
  const word=API.getWord(ids[0]);
  return {ids,drafts:ids.map(()=>''),options:shuffled(ids),
    choices:['meaning','gap','reverse'].includes(type)?choiceValues(type,word):[],
    spelling:type==='complete'?spellingChoices(word.en):[],maskStart:Math.random()<.5,
    hints:{preview:false,level:0},result:null,selected:null};
}
function generate(type,old) {
  const pool=eligible(type), wanted=type.size*type.per;
  const recent=old?.questions.flatMap(q=>q.ids)||[];
  const aligned=['gap','reverse'].includes(type.id)?pool.filter(word=>russianGap(word)&&pattern(word).test(word.example)):[];
  const preferred=aligned.length>=wanted?aligned:pool;
  const ids=sample(preferred,type.id==='matching'?preferred.length:wanted,recent);
  const questions=[];
  while(ids.length>=type.per && questions.length<type.size){
    const first=ids.shift(), round=[first];
    const seen=new Set(translations(API.getWord(first).ru));
    for(let i=0;i<ids.length&&round.length<type.per;){
      const labels=translations(API.getWord(ids[i]).ru);
      if(type.id==='matching'&&labels.some(label=>seen.has(label))){i++;continue;}
      labels.forEach(label=>seen.add(label));round.push(ids.splice(i,1)[0]);
    }
    if(round.length===type.per)questions.push(makeQuestion(round,type.id));
  }
  return {type:type.id,source:signature(),index:0,questions,showSummary:false};
}
function bank(){const t=TYPES.find(t=>t.id===state.active);if(!state.banks[t.id]||state.banks[t.id].source!==signature())state.banks[t.id]=generate(t);return state.banks[t.id]}
function sourceName(){return state.source.mode==='all'?'Все темы ('+API.getThemes().length+')':API.getThemes().find(t=>t.id===state.source.topicId).title}
function renderFrame(){root.innerHTML='<header class="vx-heading"><h2>Упражнения</h2><p>Тематический словарь · American English</p></header><div class="vx-source"><div class="vx-source-modes" aria-label="Источник слов"><button type="button" data-vx-mode="all">Все темы ('+API.getThemes().length+')</button><button type="button" data-vx-mode="one">Одна тема</button></div><label id="vx-topic-wrap" hidden>Тематическая группа<select id="vx-topic">'+API.getThemes().map(t=>'<option value="'+t.id+'">'+E(t.title)+'</option>').join('')+'</select></label></div><div id="vx-confirm" hidden></div><nav class="vx-types" role="tablist" aria-label="Тип упражнения">'+TYPES.map((t,i)=>'<button type="button" role="tab" id="vx-tab-'+t.id+'" data-vx-type="'+t.id+'" aria-controls="vx-panel">'+(i+1)+'. '+E(t.title)+'</button>').join('')+'</nav><div id="vx-panel" role="tabpanel"></div>';
 render();}
function render(){root.querySelectorAll('[data-vx-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.vxMode===state.source.mode)));root.querySelector('#vx-topic-wrap').hidden=state.source.mode!=='one';root.querySelector('#vx-topic').value=state.source.topicId;root.querySelectorAll('[data-vx-type]').forEach(b=>{const on=b.dataset.vxType===state.active;b.setAttribute('aria-selected',String(on));b.tabIndex=on?0:-1});renderBank()}
function material(q){return '<details class="vx-material"'+(q.hints.preview?' open':'')+'><summary>Подсказка: материал из словаря</summary>'+q.ids.map(id=>{const w=API.getWord(id);return '<div class="vx-material-word"><b lang="en">'+E(w.en)+'</b> — <span lang="ru">'+E(w.ru)+'</span><p lang="en">'+E(w.example)+'</p><p lang="ru">'+E(w.translation)+'</p></div>'}).join('')+'</details>'}
function answerKey(text) {
  return normalized(text).normalize('NFKC').replace(/ё/g,'е').replace(/[‘’]/g,"'")
    .replace(/[‐‑–—]/g,'-').replace(/\s+/g,' ').replace(/[.!?;:]+$/,'');
}
function translations(text) {
  return [...new Set([text, ...text.split(/\s*(?:;|,|\s\/\s)\s*/),
    ...text.split(/\s*(?:;|,|\s\/\s)\s*/).map(part=>part.replace(/\s*\([^)]*\)/g,''))]
    .map(answerKey).filter(Boolean))];
}
const prefixLength = word => Math.max(2, Math.floor(word.length/2));
function evaluate(t,q,i) {
  const word = API.getWord(q.ids[i]), answer = answerKey(q.drafts[i]);
  if (t.id==='matching') return q.drafts[i]===word.id;
  if (t.id==='meaning') return translations(word.ru).includes(answer);
  return answer===answerKey(word.en) || t.id==='reverse'&&API.getWords().some(candidate=>
    answerKey(candidate.en)===answer&&answerKey(candidate.ru)===answerKey(word.ru)) ||
    t.id==='complete' && answer===answerKey(q.maskStart?word.en.slice(0,word.en.length-prefixLength(word.en)):word.en.slice(prefixLength(word.en)));
}
function questionFace(t,q){
  if(t.id==='matching')return matchingFace(q);
  const fields=q.ids.map((id,i)=>{
    const w=API.getWord(id), keep=prefixLength(w.en), missing=w.en.length-keep;
    const title=t.id==='reverse'?w.ru:t.id==='gap'?englishGap(w):
      t.id==='complete'?(q.maskStart?'_'.repeat(missing)+w.en.slice(missing):w.en.slice(0,keep)+'_'.repeat(missing)):w.en;
    const prompt=t.id==='pictures'?'<img src="'+E(w.image)+'" alt="Изображение '+(i+1)+'" width="128" height="128" decoding="async">':
      '<p class="vx-prompt" lang="'+(t.id==='reverse'?'ru':'en')+'">'+E(title)+'</p>';
    return '<div class="vx-item"'+(t.id==='pictures'?' data-vx-picture-target="'+i+'"':'')+'>'+prompt+
      (t.id==='reverse'&&!q.result?clarify(w,q):'')+
      '<label class="vx-draft-label" for="vx-draft-'+i+'">'+
      (t.id==='complete'?'Введите слово или недостающие буквы':t.lang==='ru'?'Перевод на русский':'Ответ на английском')+
      '</label><div class="vx-input-row"><input id="vx-draft-'+i+'" data-vx-draft="'+i+'" lang="'+t.lang+
      '" value="'+E(q.drafts[i])+'" autocomplete="off" spellcheck="false"'+(q.result?' disabled':'')+'>'+
      (!q.result&&q.choices.length?'<button type="button" class="vx-options-toggle" data-vx-reveal="options" aria-expanded="'+!!q.hints.options+'" aria-label="Четыре варианта ответа" title="Четыре варианта ответа"><svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" aria-hidden="true"><rect x="2" y="2" width="5" height="5" rx="1"/><rect x="11" y="2" width="5" height="5" rx="1"/><rect x="2" y="11" width="5" height="5" rx="1"/><rect x="11" y="11" width="5" height="5" rx="1"/></svg></button>':'')+
      (q.result?'':speakButton(i))+(q.result||t.per!==1?'':'<button type="submit" class="vx-send" aria-label="Проверить ответ" title="Проверить ответ">→</button>')+'</div></div>';
  }).join('');
  return '<div class="vx-questions '+(t.per===4?'vx-four':'')+'">'+fields+'</div>'+
    (!q.result&&q.choices.length&&q.hints.options?choicesHTML(q.choices,q.drafts[0]):'');
}
function bilingual(en,ru,language){
  const english='<span lang="en">'+E(en)+'</span>', russian='<span lang="ru">'+E(ru)+'</span>';
  return language==='ru'?russian+' ('+english+')':english+' ('+russian+')';
}
function feedback(t,q) {
  if(!q.result)return '';
  const count=q.result.correct.filter(Boolean).length;
  const heading=t.per===1?(count?'✓ Правильный ответ!':'Неправильный ответ'):(count+' из '+t.per+' верно');
  return '<section class="vx-feedback" tabindex="-1" aria-label="Результат ответа" data-correct="'+(count===t.per)+'"><h4>'+heading+'</h4>'+
    q.ids.map((id,i)=>{
      const w=API.getWord(id),correct=q.result.correct[i],given=q.drafts[i];
      const entry=t.id==='matching'?API.getWord(given):API.getWords().find(candidate=>
        t.lang==='ru'?translations(candidate.ru).includes(answerKey(given)):answerKey(candidate.en)===answerKey(given));
      const givenLabel=entry?bilingual(t.lang==='ru'?entry.en:given,t.lang==='ru'?(t.id==='matching'?entry.ru:given):entry.ru,t.lang):
        '<span lang="'+t.lang+'">'+E(given)+'</span>';
      return '<div class="vx-feedback-item" data-correct="'+correct+'">'+
        (t.per>1?'<b>'+(i+1)+'. '+(correct?'✓ Верно':'Неверно')+'</b>':'')+
        (!correct?'<div>Твой ответ: '+givenLabel+'</div>':'')+
        '<div>'+(correct?'':'Правильный ответ: ')+bilingual(w.en,w.ru,t.lang)+'</div>'+
        (t.id==='gap'?'<div lang="en">'+E(w.example)+'</div><div lang="ru">'+E(w.translation)+'</div>':'')+'</div>';
    }).join('')+'</section>';
}
const SpeechInput=window.SpeechRecognition||window.webkitSpeechRecognition;
let microphone=null,drag=null;
const activeQuestion=()=>{const set=bank();return set.questions[set.index];};
const speakButton=i=>SpeechInput?'<button type="button" class="vx-mic" data-vx-mic="'+i+'" aria-label="Продиктовать ответ '+(i+1)+'" title="Продиктовать ответ">🎙</button>':'';
function englishGap(word){return word.example.replace(new RegExp(pattern(word).source,'gi'),'_____');}
function russianGap(word){
  const text=word.translation||'';
  const tokens=text.match(/[А-Яа-яЁё]+/g)||[];
  for(const solution of translations(word.ru)){
    if(solution.includes(' ')){
      const i=answerKey(text).indexOf(solution);
      if(i>=0)return text.slice(0,i)+'_____'+text.slice(i+solution.length);
      continue;
    }
    const matches=tokens.filter(token=>{
      const key=answerKey(token);
      if(key===solution)return true;
      if(solution.length<4||key.length<4)return false;
      const stem=solution.replace(/(?:иями|ами|ого|ому|ыми|ими|ая|ый|ий|ое|ее|ою|ую|ые|ие|ов|ей|а|я|о|е|ь|й|ы|и|у|ю)$/,'');
      return stem.length>=3&&key.replace(/(?:иями|ами|ого|ому|ыми|ими|ая|ый|ий|ое|ее|ою|ую|ые|ие|ов|ей|а|я|о|е|ь|й|ы|и|у|ю)$/,'')===stem;
    });
    if(matches.length===1)return text.replace(matches[0],'_____');
  }
  return '';
}
function choiceValues(type,word){
  const values=[type==='meaning'?word.ru:word.en];
  const known=new Set(translations(word.ru));
  const use=candidate=>{
    if(translations(candidate.ru).some(meaning=>known.has(meaning)))return;
    if(type==='gap'&&englishGap(word).toLowerCase().includes(candidate.en.toLowerCase()))return;
    const label=type==='meaning'?candidate.ru:candidate.en;
    if(!values.some(value=>answerKey(value)===answerKey(label)))values.push(label);
  };
  const shuffledWords=shuffled(API.getWords());
  shuffledWords.filter(candidate=>candidate.topicId===word.topicId).forEach(candidate=>{if(values.length<4)use(candidate);});
  shuffledWords.forEach(candidate=>{if(values.length<4)use(candidate);});
  return shuffled(values);
}
function spellingChoices(word){
  const existing=new Set(API.getWords().map(item=>answerKey(item.en)));
  const letters=word.split(''), choices=new Set();
  for(let i=1;i<letters.length;i++){
    const j=i-1;
    choices.add(word.slice(0,i)+word.slice(i+1));
    choices.add(word.slice(0,i)+letters[i]+word.slice(i));
    if(letters[j]!==letters[i])choices.add(word.slice(0,j)+letters[i]+letters[j]+word.slice(i+1));
    if(/[aeiou]/i.test(letters[i]))choices.add(word.slice(0,i)+(letters[i]==='e'?'a':'e')+word.slice(i+1));
  }
  return shuffled([word,...shuffled([...choices].filter(choice=>!existing.has(answerKey(choice)))).slice(0,3)]);
}
function choicesHTML(items,selected){
  return '<div class="vx-choice-bank" role="group" aria-label="Варианты ответа">'+items.map(value=>
    '<button type="button" data-vx-answer="'+E(value)+'" aria-pressed="'+(value===selected)+'">'+E(value)+'</button>').join('')+'</div>';
}
const pairColors=['#367bad','#a45a89','#318777','#a26938'];
const palette=i=>' style="--vx-pair:'+pairColors[i]+'"';
function matchingFace(q){
  return '<div class="vx-matching"><div><h4>Английские слова</h4>'+q.ids.map((id,i)=>
    '<button type="button"'+palette(i)+' data-vx-match="'+i+'" aria-pressed="'+(q.selected===i)+'"'+(q.result?' disabled':'')+'><span lang="en">'+E(API.getWord(id).en)+'</span>'+
    (q.drafts[i]?'<span class="vx-pair-status"> → '+E(API.getWord(q.drafts[i]).ru)+'</span>':'')+'</button>').join('')+
    '</div><div><h4>Русские значения</h4>'+q.options.map(id=>{
      const i=q.drafts.indexOf(id);
      return '<button type="button"'+(i>=0?palette(i):'')+' data-vx-match-value="'+E(id)+'"'+(q.result?' disabled':'')+'>'+E(API.getWord(id).ru)+'</button>';
    }).join('')+'</div><svg class="vx-pair-lines" aria-hidden="true"></svg></div>';
}
const matchResize = new ResizeObserver(drawPairs);
function drawPairs(){
  const area=root.querySelector('.vx-matching');
  if(!area)return;
  const svg=area.querySelector('svg'),bounds=area.getBoundingClientRect();
  const first=[...area.querySelectorAll('[data-vx-match]')],second=[...area.querySelectorAll('[data-vx-match-value]')];
  svg.innerHTML=activeQuestion().drafts.map((id,i)=>{
    const target=second.find(button=>button.dataset.vxMatchValue===id);
    if(!target||!bounds.width)return '';
    const left=first[i].getBoundingClientRect(),right=target.getBoundingClientRect();
    const x1=left.right-bounds.left,x2=right.left-bounds.left,y1=left.top+left.height/2-bounds.top,y2=right.top+right.height/2-bounds.top;
    const middle=(x1+x2)/2, color=pairColors[i];
    return '<path class="vx-pair-curve" pathLength="1" d="M'+x1+' '+y1+' C'+middle+' '+y1+' '+middle+' '+y2+' '+x2+' '+y2+'" stroke="'+color+'"/>'+
      '<path d="M'+(x1+6)+' '+(y1-4)+' L'+x1+' '+y1+' l6 4 M'+(x2-6)+' '+(y2-4)+' L'+x2+' '+y2+' l-6 4" stroke="'+color+'"/>';
  }).join('');
}
function imageHint(word,q){
  if(!word.image)return '';
  return '<button type="button" class="vx-image-hint" data-vx-reveal="image" aria-pressed="'+!!q.hints.image+'" aria-label="Показать иллюстрацию">'+
    '<img src="'+E(word.image)+'" alt="" width="128" height="128"><span>'+(q.hints.image?'Скрыть иллюстрацию':'Показать иллюстрацию')+'</span></button>';
}
function reveal(q,key,label,value){
  if(!value)return '';
  return '<button type="button" data-vx-reveal="'+key+'" aria-expanded="'+!!q.hints[key]+'">'+(q.hints[key]?'Скрыть: ':'')+label+'</button>'+
    (q.hints[key]?'<div class="vx-clue">'+value+'</div>':'');
}
function hintColumn(content, illustration=false){
  return content?'<div class="vx-hint-column'+(illustration?' vx-hint-illustration':'')+'">'+content+'</div>':'';
}
function hints(t,q){
  if(q.result||t.id==='matching')return '';
  const w=API.getWord(q.ids[0]);
  let body='';
  if(t.id==='meaning')body=hintColumn(imageHint(w,q),true)+hintColumn(reveal(q,'example','Английский пример','<span lang="en">'+E(w.example)+'</span>'));
  if(t.id==='complete')body=hintColumn(reveal(q,'translation','Русское значение',E(w.ru)))+
    hintColumn(imageHint(w,q),true)+hintColumn(reveal(q,'spelling','Варианты написания',choicesHTML(q.spelling,q.drafts[0])));
  if(t.id==='pictures')body=hintColumn(reveal(q,'pictureWords','Показать четыре слова','<div class="vx-choice-bank">'+q.options.map((id,i)=>
    '<button type="button"'+palette(i)+' data-vx-picture="'+E(id)+'" aria-pressed="'+(q.selected===id)+'">'+E(API.getWord(id).en)+'</button>').join('')+'</div>'));
  if(t.id==='gap'||t.id==='reverse'){
    const masked=russianGap(w);
    const clues=[...(t.id==='reverse'&&pattern(w).test(w.example)?[['Пример с пропуском',englishGap(w),'en']]:[]),
      ...(masked?[['Перевод с пропуском',masked,'ru']]:[]),['Полный перевод',w.translation,'ru']];
    body=clues.map(([label,value,lang],i)=>i>q.hints.level?'':hintColumn(
      '<button type="button" data-vx-hint="'+i+'" aria-expanded="'+(i<q.hints.level)+'">'+E(label)+'</button>'+
      (i<q.hints.level?'<p class="vx-clue" lang="'+lang+'">'+E(value)+'</p>':''))).join('');
  }
  return body?'<div class="vx-hints">'+body+'</div>':'';
}
function clarify(word,q){
  if(!q.hints.clarify)return '<button type="button" data-vx-reveal="clarify" aria-expanded="false">Уточнить значение</button>';
  return '<div class="vx-clarify"><span lang="ru">'+E(russianGap(word)||word.translation)+'</span> <button type="button" data-vx-reveal="clarify" aria-label="Скрыть уточнение">×</button></div>';
}
function writeAnswer(i,value){
  const q=activeQuestion();
  if(!q||q.result)return;
  q.drafts[i]=value;
  const input=root.querySelector('[data-vx-draft="'+i+'"]');
  if(input)input.value=value;
  root.querySelectorAll('[data-vx-answer]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.vxAnswer===value)));
  root.querySelector('.vx-draft-status').textContent='';
}
function pictureAnswer(i,id){
  const q=activeQuestion();
  if(!q||q.result||!q.ids.includes(id))return;
  const word=API.getWord(id).en;
  q.drafts.forEach((value,j)=>{if(j!==i&&answerKey(value)===answerKey(word))writeAnswer(j,'');});
  writeAnswer(i,word);
  q.selected=null;
  root.querySelectorAll('[data-vx-picture]').forEach(button=>button.setAttribute('aria-pressed','false'));
}
function dictate(i,button){
  if(!SpeechInput||microphone)return;
  const q=activeQuestion(), type=state.active, recognition=new SpeechInput();
  const status=root.querySelector('.vx-draft-status');
  recognition.lang=type==='meaning'?'ru-RU':'en-US';
  recognition.onstart=()=>{status.textContent='Слушаю…';button.setAttribute('aria-pressed','true');};
  recognition.onresult=event=>{
    if(state.active!==type||activeQuestion()!==q||q.result)return;
    writeAnswer(i,event.results[0][0].transcript);
    status.textContent='Речь распознана. Проверьте текст и отправьте ответ.';
  };
  recognition.onerror=()=>{status.textContent='Распознавание недоступно. Ответ можно ввести вручную.';};
  recognition.onend=()=>{microphone=null;button.removeAttribute('aria-pressed');};
  microphone=recognition;
  try{recognition.start();}
  catch{microphone=null;status.textContent='Микрофон недоступен. Ответ можно ввести вручную.';}
}
function summary(b){
  const total=b.questions.reduce((n,q)=>n+q.ids.length,0);
  const score=b.questions.reduce((n,q)=>n+q.result.correct.filter(Boolean).length,0);
  const assisted=b.questions.filter(q=>(q.hints.level||Object.values(q.hints).some(value=>value===true))).length;
  return '<section class="vx-feedback vx-summary" tabindex="-1"><h4>Итоги набора</h4><p>Правильных ответов: '+score+' из '+total+
    '</p>'+(assisted?'<p>Заданий с подсказками: '+assisted+'</p>':'')+
    (score<total?'<button type="button" data-vx-retry>Повторить ошибки</button>':'')+'</section>';
}
function renderBank(){
  const t=TYPES.find(t=>t.id===state.active),b=bank(),panel=root.querySelector('#vx-panel');
  matchResize.disconnect();
  endDrag();
  panel.setAttribute('aria-labelledby','vx-tab-'+t.id);
  if(!b.questions.length){
    panel.innerHTML='<div class="vx-empty"><h3>'+E(t.label)+'</h3><p>В теме «'+E(sourceName())+'» недостаточно подходящих слов для этого упражнения. Выберите другую тему или режим «Все темы».</p></div>';return;
  }
  const q=b.questions[b.index], finished=b.questions.every(item=>item.result), unit=t.per===4?'Раунд':'Вопрос';
  panel.innerHTML='<div class="vx-set-heading"><h3>'+E(t.label)+'</h3><p>'+E(sourceName())+' · '+unit+' '+(b.index+1)+' из '+b.questions.length+'</p></div>'+
    (b.showSummary&&finished?summary(b):'<article class="vx-question"><form class="vx-draft-form">'+questionFace(t,q)+hints(t,q)+
      (q.result?'':'<div class="vx-submit">'+(t.per===4?'<button type="submit">Проверить ответ</button>':'')+'<p class="vx-draft-status" role="status"></p></div>')+
      '</form>'+feedback(t,q)+(q.result?material(q):'')+'</article>')+
    '<div class="vx-navigation"><button type="button" data-vx-prev'+(b.index===0?' disabled':'')+'>← Назад</button><nav aria-label="Задания набора">'+
    b.questions.map((item,i)=>'<button type="button" data-vx-index="'+i+'" aria-current="'+(!b.showSummary&&i===b.index?'step':'false')+
      '" data-vx-state="'+(!item.result?'open':item.result.correct.every(Boolean)?'correct':'wrong')+'" aria-label="'+unit+' '+(i+1)+
      (!item.result?'':item.result.correct.every(Boolean)?', верно':', есть ошибки')+'">'+(i+1)+'</button>').join('')+
    '</nav><button type="button" data-vx-next'+(b.showSummary||b.index===b.questions.length-1&&!finished?' disabled':'')+'>'+
    (b.index===b.questions.length-1?'Показать итоги':'Далее →')+'</button>'+
    (finished&&b.index!==b.questions.length-1&&!b.showSummary?'<button type="button" data-vx-summary>Показать итоги</button>':'')+
    '</div><div class="vx-refresh"><button type="button" data-vx-refresh>⟳ '+(t.per===4?'Новые 5 заданий':'Новые 10 вопросов')+'</button></div>';
  const matching=panel.querySelector('.vx-matching');
  if(matching){
    matchResize.observe(matching);
    matching.querySelectorAll('button').forEach(button=>matchResize.observe(button));
    drawPairs();
  }

}
function hasUnfinished(){return Object.values(state.banks).some(b=>b.questions.some(q=>!q.result))}
function requestAction(action){if(action.kind==='source'?hasUnfinished():state.banks[action.typeId]?.questions.some(q=>!q.result)){pendingAction=action;const box=root.querySelector('#vx-confirm');box.hidden=false;box.setAttribute('role','alertdialog');box.setAttribute('aria-labelledby','vx-confirm-title');box.innerHTML='<h3 id="vx-confirm-title">'+(action.kind==='source'?'Сменить источник слов?':'Создать новый набор?')+'</h3><p>'+(action.kind==='source'?'Текущие незавершённые наборы и черновики будут заменены. Новые вопросы появятся при открытии каждого типа упражнения.':'Будет заменён только набор этой вкладки. Его черновики исчезнут, остальные пять вкладок сохранятся.')+'</p><button type="button" data-vx-confirm>Заменить</button><button type="button" data-vx-cancel>Отмена</button>';box.querySelector('[data-vx-cancel]').focus({preventScroll:true});}else apply(action)}
function apply(action){if(action.kind==='source'){state.source={...action.source};state.banks={}}else state.banks[action.typeId]=generate(TYPES.find(t=>t.id===action.typeId),state.banks[action.typeId]);pendingAction=null;root.querySelector('#vx-confirm').hidden=true;render()}
root.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!loaded)return;
 if(b.dataset.vxType){state.active=b.dataset.vxType;render();root.querySelector('[data-vx-type='+state.active+']').focus({preventScroll:true})}
 else if(b.dataset.vxMode){if(b.dataset.vxMode!==state.source.mode)requestAction({kind:'source',source:{mode:b.dataset.vxMode,topicId:state.source.topicId}})}
 else if(b.hasAttribute('data-vx-confirm')&&pendingAction){apply(pendingAction);root.querySelector('[data-vx-type='+state.active+']').focus({preventScroll:true})}
 else if(b.hasAttribute('data-vx-cancel')){pendingAction=null;root.querySelector('#vx-confirm').hidden=true;render();root.querySelector('[data-vx-type='+state.active+']').focus({preventScroll:true})}
 else if(b.hasAttribute('data-vx-refresh'))requestAction({kind:'refresh',typeId:state.active});
 else if(b.hasAttribute('data-vx-hint')){
   const level=Number(b.dataset.vxHint),hints=activeQuestion().hints;
   hints.level=level<hints.level?level:level+1;
   renderBank();root.querySelector('[data-vx-hint="'+level+'"]')?.focus();
 }
 else if(b.dataset.vxReveal){const q=activeQuestion(),key=b.dataset.vxReveal;q.hints[key]=!q.hints[key];renderBank();root.querySelector('[data-vx-reveal="'+key+'"]')?.focus();}
 else if(b.hasAttribute('data-vx-answer')){writeAnswer(0,b.dataset.vxAnswer);}
 else if(b.hasAttribute('data-vx-mic')){dictate(Number(b.dataset.vxMic),b);}
 else if(b.hasAttribute('data-vx-match')){
   activeQuestion().selected=Number(b.dataset.vxMatch);
   root.querySelectorAll('[data-vx-match]').forEach(button=>button.setAttribute('aria-pressed',String(button===b)));
   root.querySelector('[data-vx-match-value]')?.focus();
 }
 else if(b.hasAttribute('data-vx-match-value')){
   const q=activeQuestion(),id=b.dataset.vxMatchValue;
   if(q.selected===null){root.querySelector('.vx-draft-status').textContent='Сначала выберите английское слово.';return;}
   const previous=q.drafts.indexOf(id);
   if(previous!==-1)q.drafts[previous]='';
   q.drafts[q.selected]=id;q.selected=null;renderBank();
   const remaining=q.drafts.indexOf('');
   root.querySelector(remaining<0?'[type=submit]':'[data-vx-match="'+remaining+'"]')?.focus();
 }
 else if(b.hasAttribute('data-vx-picture')){
   activeQuestion().selected=b.dataset.vxPicture;
   root.querySelectorAll('[data-vx-picture]').forEach(button=>button.setAttribute('aria-pressed',String(button===b)));
 }
 else if(b.hasAttribute('data-vx-retry')){
   const set=bank();set.questions=set.questions.filter(q=>q.result.correct.some(ok=>!ok)).map(q=>makeQuestion(q.ids,set.type));
   set.index=0;set.showSummary=false;renderBank();root.querySelector('[data-vx-draft]')?.focus();
 }
 else if(b.hasAttribute('data-vx-index')||b.hasAttribute('data-vx-prev')||b.hasAttribute('data-vx-next')||b.hasAttribute('data-vx-summary')){
   const set=bank();
   set.showSummary=b.hasAttribute('data-vx-summary')||b.hasAttribute('data-vx-next')&&set.index===set.questions.length-1;
   if(b.hasAttribute('data-vx-index'))set.index=Number(b.dataset.vxIndex);
   else if(b.hasAttribute('data-vx-prev'))set.index--;
   else if(b.hasAttribute('data-vx-next')&&!set.showSummary)set.index++;
   renderBank();
   root.querySelector(set.showSummary?'.vx-summary':'[data-vx-draft]:not(:disabled), .vx-feedback')?.focus();
 }
});
root.addEventListener('input',e=>{
  if(e.target.hasAttribute('data-vx-draft'))writeAnswer(Number(e.target.dataset.vxDraft),e.target.value);
});
root.addEventListener('click',e=>{
  const target=e.target.closest('[data-vx-picture-target]');
  if(!target||state.active!=='pictures'||e.target.closest('[data-vx-mic]'))return;
  const q=activeQuestion();
  if(q?.selected)pictureAnswer(Number(target.dataset.vxPictureTarget),q.selected);
});
root.addEventListener('keydown',e=>{
  if(state.active!=='pictures'||!e.target.hasAttribute('data-vx-draft')||e.key!==' '||!activeQuestion()?.selected)return;
  e.preventDefault();pictureAnswer(Number(e.target.dataset.vxDraft),activeQuestion().selected);
});
function endDrag(){
  drag?.ghost?.remove();
  root.querySelector('.vx-drop-ready')?.classList.remove('vx-drop-ready');
  drag=null;
}
root.addEventListener('pointerdown',e=>{
  const button=e.target.closest('[data-vx-picture]');
  if(!button||e.button!==0||drag)return;
  drag={id:button.dataset.vxPicture,pointer:e.pointerId,x:e.clientX,y:e.clientY,button,ghost:null};
  button.setPointerCapture(e.pointerId);
});
root.addEventListener('pointermove',e=>{
  if(!drag||drag.pointer!==e.pointerId)return;
  if(!drag.ghost&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6)return;
  if(!drag.ghost){
    const ghost=document.createElement('span');
    ghost.className='vx-drag-ghost';
    ghost.textContent=drag.button.textContent;
    ghost.setAttribute('aria-hidden','true');
    ghost.style.setProperty('--vx-pair',drag.button.style.getPropertyValue('--vx-pair'));
    document.body.append(ghost);
    drag.ghost=ghost;
  }
  drag.ghost.style.transform='translate('+e.clientX+'px,'+e.clientY+'px) translate(-50%,-50%)';
  const target=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-vx-picture-target]');
  root.querySelector('.vx-drop-ready')?.classList.remove('vx-drop-ready');
  if(target)target.classList.add('vx-drop-ready');
});
root.addEventListener('pointerup',e=>{
  if(!drag||drag.pointer!==e.pointerId)return;
  const moved=!!drag.ghost;
  const target=moved&&document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-vx-picture-target]');
  if(target)pictureAnswer(Number(target.dataset.vxPictureTarget),drag.id);
  if(moved){const stopClick=event=>{if(event.target.closest('[data-vx-picture]'))event.stopImmediatePropagation();};root.addEventListener('click',stopClick,{capture:true,once:true});setTimeout(()=>root.removeEventListener('click',stopClick,true),0);}
  endDrag();
});
root.addEventListener('pointercancel',endDrag);
root.addEventListener('lostpointercapture',endDrag);
root.addEventListener('change',e=>{if(e.target.id==='vx-topic'&&e.target.value!==state.source.topicId)requestAction({kind:'source',source:{mode:'one',topicId:e.target.value}})});
root.addEventListener('toggle',e=>{if(e.target.classList.contains('vx-material')){const b=bank();if(b.questions[b.index])b.questions[b.index].hints.preview=e.target.open}},true);
root.addEventListener('submit',e=>{
  if(!e.target.matches('.vx-draft-form'))return;
  e.preventDefault();
  const t=TYPES.find(type=>type.id===state.active),set=bank(),q=set.questions[set.index];
  if(q.result)return;
  const missing=q.drafts.findIndex(answer=>!answer.trim());
  if(missing!==-1){
    root.querySelector('.vx-draft-status').textContent=t.per===1?'Введите ответ.':'Заполните все четыре ответа.';
    root.querySelector('[data-vx-draft="'+missing+'"],[data-vx-match="'+missing+'"]')?.focus();return;
  }
  q.result={correct:q.ids.map((_,i)=>evaluate(t,q,i))};
  renderBank();
  root.querySelector('.vx-feedback').focus();
});
root.addEventListener('keydown',e=>{if(e.key==='Escape'&&pendingAction){e.preventDefault();root.querySelector('[data-vx-cancel]').click();return}const b=e.target.closest('[data-vx-type]');if(!b)return;let i=TYPES.findIndex(t=>t.id===b.dataset.vxType);if(e.key==='ArrowRight')i=(i+1)%TYPES.length;else if(e.key==='ArrowLeft')i=(i-1+TYPES.length)%TYPES.length;else if(e.key==='Home')i=0;else if(e.key==='End')i=TYPES.length-1;else return;e.preventDefault();root.querySelector('[data-vx-type='+TYPES[i].id+']').click()});
async function init(){if(loaded)return;if(loading)return loading;root.innerHTML='<p role="status">Загружаем общую базу словаря…</p>';loading=(async()=>{try{await API.load();loaded=true;renderFrame()}catch(e){loading=null;root.innerHTML='<p role="alert">'+E(e.message)+'. Откройте другую вкладку и вернитесь, чтобы повторить загрузку.</p>';console.error(e)}})();return loading}
root.addEventListener('vocab:open',init);
// The state contains only current IDs, drafts and UI state. No historical banks or duplicated word data.
window.AEVocabularyExercises=Object.freeze({getState:()=>state,types:TYPES.map(t=>({...t}))});
})();
