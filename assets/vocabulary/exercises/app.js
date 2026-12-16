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
function makeQuestion(ids) {
  return {ids,drafts:ids.map(()=>''),options:shuffled(ids),hints:{preview:false,level:0},result:null};
}
function generate(type,old) {
  const pool=eligible(type), wanted=type.size*type.per;
  const ids=sample(pool,type.id==='matching'?pool.length:wanted,old?.questions.flatMap(q=>q.ids)||[]);
  const questions=[];
  while(ids.length>=type.per && questions.length<type.size){
    const first=ids.shift(), round=[first];
    const seen=new Set([answerKey(API.getWord(first).ru)]);
    for(let i=0;i<ids.length&&round.length<type.per;){
      const label=answerKey(API.getWord(ids[i]).ru);
      if(type.id==='matching'&&seen.has(label)){i++;continue;}
      seen.add(label);round.push(ids.splice(i,1)[0]);
    }
    if(round.length===type.per)questions.push(makeQuestion(round));
  }
  return {type:type.id,source:signature(),index:0,questions,showSummary:false};
}
function bank(){const t=TYPES.find(t=>t.id===state.active);if(!state.banks[t.id]||state.banks[t.id].source!==signature())state.banks[t.id]=generate(t);return state.banks[t.id]}
function sourceName(){return state.source.mode==='all'?'Все темы ('+API.getThemes().length+')':API.getThemes().find(t=>t.id===state.source.topicId).title}
function renderFrame(){root.innerHTML='<header class="vx-heading"><h2>Упражнения</h2><p>Тематический словарь · American English</p></header><div class="vx-source"><div class="vx-source-modes" aria-label="Источник слов"><button type="button" data-vx-mode="all">Все темы ('+API.getThemes().length+')</button><button type="button" data-vx-mode="one">Одна тема</button></div><label id="vx-topic-wrap" hidden>Тематическая группа<select id="vx-topic">'+API.getThemes().map(t=>'<option value="'+t.id+'">'+E(t.title)+'</option>').join('')+'</select></label></div><div id="vx-confirm" hidden></div><nav class="vx-types" role="tablist" aria-label="Тип упражнения">'+TYPES.map((t,i)=>'<button type="button" role="tab" id="vx-tab-'+t.id+'" data-vx-type="'+t.id+'" aria-controls="vx-panel">'+(i+1)+'. '+E(t.title)+'</button>').join('')+'</nav><div id="vx-panel" role="tabpanel"></div>';
 render();}
function render(){root.querySelectorAll('[data-vx-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.vxMode===state.source.mode)));root.querySelector('#vx-topic-wrap').hidden=state.source.mode!=='one';root.querySelector('#vx-topic').value=state.source.topicId;root.querySelectorAll('[data-vx-type]').forEach(b=>{const on=b.dataset.vxType===state.active;b.setAttribute('aria-selected',String(on));b.tabIndex=on?0:-1});renderBank()}
function material(q){return '<details class="vx-material"'+(q.hints.preview?' open':'')+'><summary>Материал из словаря</summary>'+q.ids.map(id=>{const w=API.getWord(id);return '<div class="vx-material-word"><b lang="en">'+E(w.en)+'</b> — <span lang="ru">'+E(w.ru)+'</span><p lang="en">'+E(w.example)+'</p><p lang="ru">'+E(w.translation)+'</p></div>'}).join('')+'</details>'}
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
  return answer===answerKey(word.en) ||
    t.id==='complete' && answer===answerKey(word.en.slice(prefixLength(word.en)));
}
function questionFace(t,q){
  return '<div class="vx-questions '+(t.per===4?'vx-four':'')+'">'+q.ids.map((id,i)=>{
    const w=API.getWord(id);
    const title=t.id==='reverse'?w.ru:t.id==='gap'?w.example.replace(pattern(w),'_____'):
      t.id==='complete'?w.en.slice(0,prefixLength(w.en))+'_'.repeat(w.en.length-prefixLength(w.en)):w.en;
    const prompt=t.id==='pictures'?'<img src="'+E(w.image)+'" alt="Изображение '+(i+1)+'" width="128" height="128" loading="eager" decoding="async">':
      '<p class="vx-prompt" lang="'+(t.id==='reverse'?'ru':'en')+'">'+E(title)+'</p>';
    const attr=' id="vx-draft-'+i+'" data-vx-draft="'+i+'" lang="'+t.lang+'"'+(q.result?' disabled':'');
    const control=t.id==='matching'?
      '<select'+attr+'><option value="">Выберите перевод</option>'+q.options.map(option=>{
        const used=q.drafts.includes(option)&&q.drafts[i]!==option;
        return '<option value="'+E(option)+'"'+(q.drafts[i]===option?' selected':'')+(used?' disabled':'')+'>'+E(API.getWord(option).ru)+'</option>';
      }).join('')+'</select>':
      '<input'+attr+' value="'+E(q.drafts[i])+'" autocomplete="off" spellcheck="false">';
    const mark=q.result?'<p class="vx-answer-mark" data-correct="'+q.result.correct[i]+'">'+(q.result.correct[i]?'Верно':'Неверно')+'</p>':'';
    return '<div class="vx-item">'+prompt+'<label class="vx-draft-label" for="vx-draft-'+i+'">'+
      (t.id==='complete'?'Введите слово или недостающие буквы':t.lang==='ru'?'Перевод на русский':'Ответ на английском')+
      '</label>'+control+mark+'</div>';
  }).join('')+'</div>';
}
function feedback(t,q) {
  if (!q.result) return '';
  const count=q.result.correct.filter(Boolean).length;
  const heading=t.per===1?(count?'Верно':'Неверно'):(count+' из '+t.per+' верно');
  return '<section class="vx-feedback" tabindex="-1" aria-label="Результат ответа" data-correct="'+(count===t.per)+'"><h4>'+heading+'</h4>'+
    q.ids.map((id,i)=>{
      const w=API.getWord(id);
      const full=t.id==='gap'?w.example:w.en;
      const ru=t.id==='gap'?w.translation:w.ru;
      const given=t.id==='matching'?API.getWord(q.drafts[i]).ru:q.drafts[i];
      return '<div class="vx-feedback-item">'+(t.per>1?'<b>'+ (i+1)+'. '+(q.result.correct[i]?'Верно':'Неверно')+'</b>':'')+
        (!q.result.correct[i]?'<div>Ваш ответ: <span lang="'+t.lang+'">'+E(given)+'</span></div>':'')+
        '<div lang="en">'+E(full)+'</div><div lang="ru">'+E(ru)+'</div></div>';
    }).join('')+'</section>';
}
function hints(t,q){
  if (q.result || t.id==='matching') return '';
  let content='';
  if (q.hints.level) content=q.ids.map((id,i)=>{
    const w=API.getWord(id);
    const clue=t.id==='gap'&&q.hints.level===1?w.translation:t.lang==='ru'?
      (translations(w.ru)[0]||w.ru).slice(0,q.hints.level===2?2:1)+'…':
      w.en.slice(0,t.id==='complete'?prefixLength(w.en)+1:1)+'…'+
      (q.hints.level===2?' ('+w.en.replace(/\s/g,'').length+' знаков без пробелов)':'');
    return '<li>'+E(clue)+'</li>';
  }).join('');
  return '<div class="vx-hints"><button type="button" data-vx-hint '+(q.hints.level>=2?'disabled':'')+'>'+
    (q.hints.level?'Ещё подсказка':'Подсказка')+'</button>'+(content?'<ol aria-live="polite">'+content+'</ol>':'')+'</div>';
}
function summary(b){
  const total=b.questions.reduce((n,q)=>n+q.ids.length,0);
  const score=b.questions.reduce((n,q)=>n+q.result.correct.filter(Boolean).length,0);
  const assisted=b.questions.filter(q=>q.hints.level).length;
  return '<section class="vx-feedback vx-summary" tabindex="-1"><h4>Итоги набора</h4><p>Правильных ответов: '+score+' из '+total+
    '</p>'+(assisted?'<p>Заданий с подсказками: '+assisted+'</p>':'')+
    (score<total?'<button type="button" data-vx-retry>Повторить ошибки</button>':'')+'</section>';
}
function renderBank(){
  const t=TYPES.find(t=>t.id===state.active),b=bank(),panel=root.querySelector('#vx-panel');
  panel.setAttribute('aria-labelledby','vx-tab-'+t.id);
  if(!b.questions.length){
    panel.innerHTML='<div class="vx-empty"><h3>'+E(t.label)+'</h3><p>В теме «'+E(sourceName())+'» недостаточно подходящих слов для этого упражнения. Выберите другую тему или режим «Все темы».</p></div>';return;
  }
  const q=b.questions[b.index], finished=b.questions.every(item=>item.result), unit=t.per===4?'Раунд':'Вопрос';
  panel.innerHTML='<div class="vx-set-heading"><h3>'+E(t.label)+'</h3><p>'+E(sourceName())+' · '+unit+' '+(b.index+1)+' из '+b.questions.length+'</p></div>'+
    (b.showSummary&&finished?summary(b):'<article class="vx-question"><form class="vx-draft-form">'+questionFace(t,q)+
      (q.result?'':'<div class="vx-submit"><button type="submit">Проверить ответ</button><p class="vx-draft-status" role="status"></p></div>')+
      '</form>'+hints(t,q)+feedback(t,q)+(q.result?material(q):'')+'</article>')+
    '<div class="vx-navigation"><button type="button" data-vx-prev'+(b.index===0?' disabled':'')+'>← Назад</button><nav aria-label="Задания набора">'+
    b.questions.map((item,i)=>'<button type="button" data-vx-index="'+i+'" aria-current="'+(!b.showSummary&&i===b.index?'step':'false')+
      '" data-vx-state="'+(!item.result?'open':item.result.correct.every(Boolean)?'correct':'wrong')+'" aria-label="'+unit+' '+(i+1)+
      (!item.result?'':item.result.correct.every(Boolean)?', верно':', есть ошибки')+'">'+(i+1)+'</button>').join('')+
    '</nav><button type="button" data-vx-next'+(b.showSummary||b.index===b.questions.length-1&&!finished?' disabled':'')+'>'+
    (b.index===b.questions.length-1?'Показать итоги':'Далее →')+'</button>'+
    (finished&&b.index!==b.questions.length-1&&!b.showSummary?'<button type="button" data-vx-summary>Показать итоги</button>':'')+
    '</div><div class="vx-refresh"><button type="button" data-vx-refresh>⟳ Новый набор</button></div>';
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
 else if(b.hasAttribute('data-vx-hint')){const set=bank();set.questions[set.index].hints.level++;renderBank();root.querySelector('[data-vx-hint]:not(:disabled)')?.focus()}
 else if(b.hasAttribute('data-vx-retry')){
   const set=bank();set.questions=set.questions.filter(q=>q.result.correct.some(ok=>!ok)).map(q=>makeQuestion(q.ids));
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
  if(!e.target.hasAttribute('data-vx-draft'))return;
  const set=bank(),q=set.questions[set.index];
  if(q.result)return;
  q.drafts[Number(e.target.dataset.vxDraft)]=e.target.value;
  root.querySelector('.vx-draft-status').textContent='';
  if(set.type==='matching')root.querySelectorAll('select[data-vx-draft]').forEach(select=>{
    for(const option of select.options)option.disabled=!!option.value&&option.value!==select.value&&q.drafts.includes(option.value);
  });
});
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
    root.querySelector('[data-vx-draft="'+missing+'"]').focus();return;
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
