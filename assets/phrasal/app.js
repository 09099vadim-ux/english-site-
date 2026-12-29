window.Phrasal=(()=>{
'use strict';
Object.assign(PVParticles,{
 around:['вокруг','в разные стороны','без чёткой цели'],
 as:['в роли','в качестве','впечатление'],
 against:['против','сопротивление','столкновение']
});
const bank=window.PhrasalBank, $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const unique=a=>[...new Set(a)],cap=s=>s[0].toUpperCase()+s.slice(1);
const byTerm=new Map(),settings=new Map(),types={s:'Разделяемые',n:'Неразделяемые',t:'Трёхчастные',i:'Непереходные'};
const frequency=['Часто','Реже','Редко'],viewLabels=['По базовому глаголу','По частице','По темам','По разделяемости'];
const topics={clothes:'Одежда',travel:'Путешествия',study:'Учёба',tech:'Технологии',emotions:'Эмоции',service:'Сервис',quality:'Качество',process:'Процессы',talk:'Общение'};
const btn=(a,v,title,active=false)=>`<button type="button" data-pv-${a}="${esc(v)}" aria-pressed="${active}">${esc(title)}</button>`;
const ruExamples=('ладим|пережила|встретимся|сошлись|уехали|отвечу|дозвонился|помирились|наверстаю|разобрать|направились|сбежал|похожа|присмотреть|взлетел|взялась|принял руководство|занялся|беру свои слова назад|отложим|мириться|Убери|Надень|потушил|запишите|выдвинула|случайно встретил|закончилось|переехала|сбежал|села|прогоним|прижаться|успешно провёл|вышли|выкарабкался|объединить усилия|происходит|сработала|встречались|рассмотрим|прошёл через|вернёмся|продолжать|назначил|отправились|изложила|Откладывай|задержал|установил|разваливается|отстал|влюбился|поссорились|упало|обратился|подожди|сдерживала|задержала|выжидали|отложили|Держись|продолжал|Продолжай|Держись подальше|придерживаться|снизить|ходите|сбила|нокаутировали|опрокинул|снизили|стучит|умер|потерял сознание|передай|пролетело|обошли|забрать|выбрала|придираешься|ковырялся|уловил|Включи|Выключи|опоздал|отклонили|превратилась|обернулось|Переверни|присмотреть|ищу|с нетерпением жду|Найди|рассмотрим|смотри на других свысока|перезвоню|отменили|обратился|Позвони|вызвали|наткнулся|придумала|сбылась|снизились|Заходи|выросла|Верни|привело|сбил|привлекли|встаньте|буду рядом|означает|выделяется|ушёл в отставку|сводим концы с концами|лажу|вышли|сошло с рук|воспринять|запишите|отложила|соединить|побежала за|подъехала|подойти|возьму|обойтись без|наступила|согласился|удержаться|успеваю|лягу спать|Осторожно|всплыла|удался|выявляет|заступлюсь|требует|вспоминаю').split('|');
const quoteRE=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
function marked(text,d,english,link=false){
 if(!d||!text||text==='—')return esc(text);
 const render=w=>link&&english?jump(d,w):'<mark class="pv-hit">'+esc(w)+'</mark>';
 if(english){
  const [v,...parts]=d.phrasal.split(' ');
  if(d.chunk)parts.splice(0,parts.length,...d.chunk.split(' '));
  const third=/[^aeiou]y$/.test(v)?v.slice(0,-1)+'ies':v+(/(s|x|z|ch|sh|o)$/.test(v)?'es':'s');
  const forms=unique([...PVGrammar.forms(v),third,...(v==='slip'?['slipped']:v==='fit'?['fitted']:[])]).map(quoteRE);
  if(!parts.length){
   return esc(text).replace(new RegExp('\\b('+forms.join('|')+')\\b','i'),render);
  }
  const re=new RegExp('\\b('+forms.join('|')+')(\\s+(?:[a-z0-9’\x27-]+\\s+){0,9}?)('+parts.join('\\s+')+')\\b','i');
  const m=re.exec(text);
  if(!m)return esc(text);
  return esc(text.slice(0,m.index))+(m[2].trim()?render(m[1])+esc(m[2])+render(m[3]):render(m[0]))+esc(text.slice(m.index+m[0].length));
 }
 const forms=(d.forms||'').split(' ');
 const words=[d.ruTarget,text===d.exRu&&ruExamples[d.id-1],...forms.slice(0,3),...(d.ruForms||[]),d.gloss?.split(' ')[0],...(['take off','take after'].includes(d.phrasal)?['взлетит','взлетел','взлетает','взлетал','взлетать','похожи','сняла']:[])].filter(Boolean);
 for(const w of words){
  const m=new RegExp('(?<![а-яё])'+quoteRE(w)+'(?![а-яё])','i').exec(text);
  if(m)return esc(text.slice(0,m.index))+render(m[0])+esc(text.slice(m.index+m[0].length));
 }
 return esc(text);
}
function sign(ok){return '<span class="pv-sign '+(ok?'good':'bad')+'" aria-label="'+(ok?'Верно':'Ошибка')+'">'+(ok?'✓':'✕')+'</span> '}
function pair(en,ru,d,link=false){
 const icon=/^[✅❌✓✕]/.test(en)?sign(/^[✅✓]/.test(en)):'';
 return `<div class="pv-pair"><b lang="en">${icon}${marked(en.replace(/^[✅❌✓✕]\s*/,''),d,true,link)}</b><div>${marked(ru,d,false,link)}</div></div>`;
}
const noteFor=d=>PVSenseNotes.get(d.id)||d.en||'';
const firstLine=t=>t.split(/(?<=[.!?])\s/)[0];
const jump=(d,label)=>'<button type="button" class="pv-link" data-jump="'+d.id+'">'+esc(label)+'</button>';
const relatedCards=new Map();
function follow(id){
 const d=DATA[id-1]||relatedCards.get(id);
 if(!d)return;
 if(id<0){
  const mini=dialog();
  mini.innerHTML=close+'<h2>'+esc(d.phrasal)+'</h2><h3>'+esc(d.gloss)+'</h3>'+example(d)+'<p>'+esc(d.en)+'</p>';
  mini.onclose=()=>mini.remove();mini.showModal();return;
 }
 if(!main?.open){openCard(id,false,true);return}
 const parent=main,previous=current,saved=settings.get(d.phrasal);
 settings.delete(d.phrasal);
 main=null;
 openCard(id,false,true);
 const child=main;
 child.onclose=()=>{
  PVGrammar.stop();child.remove();main=parent;current=previous;
  if(saved)settings.set(d.phrasal,saved);
 };
}
function linkedNote(text,rows){
 const entries=new Map([...byTerm].map(([key,list])=>[key,list[0]]));
 for(const row of rows)entries.set(row.phrasal,row);
 const pattern=new RegExp('\\b('+[...entries.keys()].sort((a,b)=>b.length-a.length).map(quoteRE).join('|')+')\\b','gi');
 return text.split(pattern).map((part,i)=>i%2?jump(entries.get(part.toLowerCase()),part):esc(part)).join('');
}
function lessonRows(html){
 const translation={'Turn off it.':'Выключи это.','Look him after.':'Присматривай за ним.',"I can&#x27;t put it up with.":'Я не могу с этим мириться.'};
 const chunks=html.split(/(<p>[✅❌][\s\S]*?<\/p>)/).filter(Boolean);
 let out='',group=[];
 function flush(){if(group.length)out+='<div class="pv-rule-row">'+group.join('')+'</div>';group=[]}
 for(const part of chunks){
  const m=part.match(/^<p>([✅❌]) <i>(.*?)<\/i> — (.*?)<\/p>$/);
  if(!m){flush();out+=part;continue}
  const en=m[2].replaceAll('&#x27;',"'");
  const ru=translation[m[2]]||m[3];
  const terms=[
   ['turn off','выключи'],['calm down','успокоил'],['figure out','разобрался'],
   ['look after','присматривай'],['put up with','мириться'],['take off','взлетел']
  ];
  const [phrasal,verb]=terms.find(([term])=>marked(en,{phrasal:term},true).includes('<mark'))||[];
  const d=phrasal?{phrasal,forms:verb+' вылетел снял',gloss:'успокоился'}:null;
  group.push('<div><b lang="en">'+sign(m[1]==='✅')+marked(en,d,true)+'</b><div>'+marked(ru,d,false)+'</div></div>');
 }
 flush();return out;
}

const labels=d=>d.keys.map(k=>btn('help',k,types[k])).join('');
const example=(d,link=false)=>pair(d.ex.replace(/[{}]/g,''),d.exRu,d,link);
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
 Object.keys(THEME_LABEL).forEach(themeColor);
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
 bank.rows.forEach(([term,ru,en,topic,mode,obj,forms,subject,rsub,freq,ruForms,explicit=false],i)=>{
  // The key includes every particle, in order, even when two glosses coincide.
  term=term.trim().toLowerCase().replace(/\s+/g,' ');
  const [verb,...tail]=term.split(' '),particle=tail.join(' '),old=DATA[i];
  const d=old||{id:i+1,verb,phrasal:term,theme:topic,en,ru,ex:cap(subject)+' '+verb+(term==='remind of'?' us':'')+' {'+particle+'}'+(obj?' '+obj:'')+'.',exRu:cap(rsub)+' '+forms.split(' ')[0]+' '+forms.split(' ').slice(3).join(' ')+'.'};
  if(!old)DATA.push(d);
  d.chunk=PVPatterns.get(d.id);
  if(d.chunk)d.ex=d.ex.replace('{'+particle+'}','{'+d.chunk+'}');
  if(term==='cut out for')d.ex='They are cut {out for} this job.';
  d.explicit=explicit;
  if(term==='hold up'&&obj==='traffic')ru='задерживать движение';
  if(term==='keep up'&&mode==='i')ru='поспевать за группой';
  if(!VERBS.includes(verb))VERBS.push(verb);
  const keys=mode==='n'&&tail.length>1&&!['call into question','take care of'].includes(term)?['t','n']:[mode];
  const pattern=d.chunk?verb+' '+d.chunk+' '+obj:mode==='s'?term+' + noun / '+verb+' + it + '+particle:mode==='i'?term+' · без прямого дополнения':term==='remind of'?'remind someone of something':term+' + объект';
  const meaningId='pv-'+d.id;
  Object.assign(d,{verb,phrasal:term,ruForms,meaningId,phrasalVerbId:term.replaceAll(' ','-'),gloss:ru,particle,keys,mode,obj,forms,subject,rsub,freq,pattern,topics:unique([topic||d.theme,d.theme])});
  if(!byTerm.has(term))byTerm.set(term,[]);
  byTerm.get(term).push(d);
  const related=groups.filter(g=>g.terms.includes(term));
  d.related=related;
  if(d.id===184)d.topics=['clothes'];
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
  if(d.id===184){d.ex='She took {off} her jacket.';d.exRu='Она сняла куртку.'}
  d.tip ||= hints.has(term)?'Ассоциация частицы по справочнику — '+hints.get(term)+'.':related[0]?.note||'Ориентир в контексте — '+d.exRu;
  d.logic=d.tip+' '+(mode==='i'?'Здесь действие описывает само подлежащее, без прямого дополнения.':mode==='s'?'Короткое личное местоимение ставится между глаголом и частицей.':term==='remind of'?'Сначала укажите, кому напомнили, затем о чём.':'Зависимое слово ставится после всей конструкции.');
  if(d.id===293)d.logic='В США об испортившейся еде чаще говорят go bad. Вариант go off характернее для британской речи.';
  if(d.id===13)d.logic='Сходство с родственником выражается через take after + человек. В этом значении обычно используется Simple.';
  if(d.id===15)d.logic='Самолёт отрывается от земли. В этом значении глагол не требует дополнения.';
  if(d.id===184)d.logic='Здесь off передаёт отделение одежды от тела. С местоимением говорите take it off.';
  const extra=PVExtraExamples.get(d.id);
  d.index=[extra?.en,extra?.ru,d.explicit?"нецензурная лексика мат":"",term,d.ru,ru,d.en,d.ex,d.exRu,d.logic,d.pattern,...d.topics.map(k=>THEME_LABEL[k]),...keys.map(k=>types[k]),...related.map(g=>g.terms.join(' ')+' '+g.note)].join(' ').toLowerCase().replace(/[{}]/g,'');
 });
}
const baseExamples={
 "fall": [
  "Leaves fall in October.",
  "В октябре опадают листья."
 ],
 "knock": [
  "Please knock first.",
  "Сначала постучите."
 ],
 "stand": [
  "We stand near the window.",
  "Мы стоим у окна."
 ],
 "eat": [
  "We eat together.",
  "Мы едим вместе."
 ],
 "calm": [
  "Music calms me.",
  "Музыка меня успокаивает."
 ],
 "switch": [
  "Can we switch seats?",
  "Можем поменяться местами?"
 ],
 "deal": [
  "Deal the cards.",
  "Раздай карты."
 ],
 "aim": [
  "Aim carefully.",
  "Целься осторожно."
 ],
 "arrive": [
  "They arrive tomorrow.",
  "Они приезжают завтра."
 ],
 "laugh": [
  "The children laugh.",
  "Дети смеются."
 ],
 "drop": [
  "Don't drop the glass.",
  "Не урони стакан."
 ],
 "sit": [
  "Please sit here.",
  "Сядьте здесь."
 ],
 "stay": [
  "Stay here.",
  "Останься здесь."
 ],
 "leave": [
  "We leave tomorrow.",
  "Мы уезжаем завтра."
 ],
 "lag": [
  "The video lags.",
  "Видео запаздывает."
 ],
 "dispose": [
  "They disposed the chairs in a circle.",
  "Они расставили стулья по кругу."
 ],
 "consist": [
  "The team consists of five people.",
  "Команда состоит из пяти человек."
 ],
 "remind": [
  "Please remind me tomorrow.",
  "Напомни мне завтра."
 ],
 "ask": [
  "Ask a question.",
  "Задай вопрос."
 ],
 "back": [
  "We back the plan.",
  "Мы поддерживаем план."
 ],
 "log": [
  "Log every call.",
  "Регистрируйте каждый звонок."
 ],
 "wake": [
  "I wake early.",
  "Я рано просыпаюсь."
 ],
 "end": [
  "Classes end at noon.",
  "Занятия заканчиваются в полдень."
 ],
 "depend": [
  "It depends.",
  "Зависит от обстоятельств."
 ],
 "listen": [
  "Just listen.",
  "Просто послушай."
 ],
 "wait": [
  "Wait here.",
  "Подожди здесь."
 ],
 "apply": [
  "Apply the cream gently.",
  "Осторожно нанесите крем."
 ],
 "agree": [
  "We agree.",
  "Мы согласны."
 ],
 "believe": [
  "I believe you.",
  "Я тебе верю."
 ],
 "care": [
  "I really care.",
  "Мне правда не всё равно."
 ],
 "focus": [
  "I need to focus.",
  "Мне надо сосредоточиться."
 ],
 "result": [
  "Delays may result.",
  "Возможны задержки."
 ],
 "rely": [
  "You can rely on me.",
  "Можешь на меня положиться."
 ],
 "head": [
  "We head north.",
  "Мы направляемся на север."
 ],
 "try": [
  "Try this soup.",
  "Попробуй этот суп."
 ],
 "dress": [
  "They dress the baby.",
  "Они одевают малыша."
 ],
 "button": [
  "Button your coat.",
  "Застегни пальто."
 ],
 "account": [
  "They accounted him a friend.",
  "Они считали его другом."
 ],
 "adapt": [
  "We adapt quickly.",
  "Мы быстро приспосабливаемся."
 ],
 "comply": [
  "They agreed to comply.",
  "Они согласились подчиниться."
 ],
 "reach": [
  "They reached the summit.",
  "Они достигли вершины."
 ]
};
// Russian equivalents keyed by the sentence, including nonliteral translations.
const baseTargets={
 "Они играют в теннис.":"играют",
 "Они толкают тележку.":"толкают",
 "Я получил твоё сообщение сегодня утром.": "получил",
 "Становится холодно.": "становится",
 "Во сколько ты добрался домой?": "добрался",
 "Я не понимаю эту шутку.": "понимаю",
 "Он сделал деревянный стул.": "сделал",
 "Эта песня делает меня счастливым.": "делает",
 "Возьми книгу с полки.": "возьми",
 "Она принимает это лекарство после завтрака.": "принимает",
 "Поездка занимает двадцать минут.": "занимает",
 "Поставь чашки на стол.": "поставь",
 "Как бы сказать это вежливо?": "сказать",
 "Я бегаю в парке каждое утро.": "бегаю",
 "Она управляет небольшим бизнесом.": "управляет",
 "Двигатель работает ровно.": "работает",
 "Вода стекала по стене.": "стекала",
 "Потяни дверь на себя.": "потяни",
 "Во время бега он потянул мышцу.": "потянул",
 "Мы ездим на работу на автобусе.": "ездим",
 "Молоко испортилось.": "испортилось",
 "Поставь стакан на стол.": "поставь",
 "Поставь будильник на семь.": "поставь",
 "Школа задаёт высокие стандарты.": "задаёт",
 "В октябре опадают листья.": "опадают",
 "Подержи сумку, пока я открываю дверь.": "подержи",
 "Каждый понедельник мы проводим встречу.": "проводим",
 "Эта бутылка вмещает два литра.": "вмещает",
 "Они придерживаются разных взглядов на этот вопрос.": "придерживаются",
 "Сохрани чек на случай, если он понадобится.": "сохрани",
 "Продолжай пытаться.": "продолжай",
 "Держи дверь закрытой.": "держи",
 "Сначала постучите.": "постучите",
 "По пути домой мы прошли мимо библиотеки.": "прошли",
 "Передай мне соль, пожалуйста.": "передай",
 "Она сдала экзамен по вождению.": "сдала",
 "Совет принял новый закон.": "принял",
 "Выбери цвет, который тебе нравится.": "выбери",
 "Мы собрали яблоки на ферме.": "собрали",
 "Поверни ручку вправо.": "поверни",
 "Листья пожелтели.": "пожелтели",
 "Посмотри на экран.": "посмотри",
 "Ты выглядишь уставшим.": "выглядишь",
 "Я позвоню тебе после обеда.": "позвоню",
 "Она позвала детей в дом.": "позвала",
 "Они назвали дочь Майей.": "назвали",
 "Приходи ко мне в кабинет в три.": "приходи",
 "Её семья родом из Техаса.": "родом",
 "Его мечта сбылась.": "сбылась",
 "Принеси завтра тетрадь.": "принеси",
 "Эта новость дала нам надежду.": "дала",
 "Мы стоим у окна.": "стоим",
 "Мы едим вместе.": "едим",
 "Дай мне ключи, пожалуйста.": "дай",
 "Она выступила с презентацией на конференции.": "выступила",
 "От шума у меня заболела голова.": "заболела",
 "Я нашёл ключи под диваном.": "нашёл",
 "Она сочла тест трудным.": "сочла",
 "Она работает в больнице.": "работает",
 "Принтер не работает.": "работает",
 "Твой план сработал.": "сработал",
 "Она пишет отчёты для команды.": "пишет",
 "Я каждую неделю пишу бабушке.": "пишу",
 "Музыка меня успокаивает.": "успокаивает",
 "Он разбил стакан.": "разбил",
 "Не нарушай обещание.": "нарушай",
 "Давай прервёмся на обед.": "прервёмся",
 "Можем поменяться местами?": "поменяться",
 "Я думаю над твоим предложением.": "думаю",
 "Я думаю, что ты прав.": "думаю",
 "Я выполнил всю работу сам.": "выполнил",
 "Этот маленький стол подойдёт.": "подойдёт",
 "Тебе нравится кофе?": "нравится",
 "Брось мне мяч.": "брось",
 "В субботу мы устраиваем вечеринку.": "устраиваем",
 "Раздай карты.": "раздай",
 "Целься осторожно.": "целься",
 "Они приезжают завтра.": "приезжают",
 "Дети смеются.": "смеются",
 "Не урони стакан.": "урони",
 "Сядьте здесь.": "сядьте",
 "Повесь пальто на крючок.": "повесь",
 "Над камином висит картина.": "висит",
 "Ты слышишь музыку?": "слышишь",
 "Я слышал, что ты нашёл новую работу.": "слышал",
 "Суд рассмотрит дело в понедельник.": "рассмотрит",
 "Отсюда я вижу горы.": "вижу",
 "Я понимаю, что ты имеешь в виду.": "понимаю",
 "Завтра я иду к врачу.": "иду",
 "Останься здесь.": "останься",
 "Мы уезжаем завтра.": "уезжаем",
 "Видео запаздывает.": "запаздывает",
 "Они расставили стулья по кругу.": "расставили",
 "Команда состоит из пяти человек.": "состоит",
 "Напомни мне завтра.": "напомни",
 "Перед уходом проверь адрес.": "проверь",
 "Новые правила помогли сдержать распространение болезни.": "сдержать",
 "Задай вопрос.": "задай",
 "Мы поддерживаем план.": "поддерживаем",
 "Регистрируйте каждый звонок.": "регистрируйте",
 "Закрой окно, пожалуйста.": "закрой",
 "Магазин закрывается в восемь.": "закрывается",
 "Наполни бутылку водой.": "наполни",
 "Нам нужно скоро найти человека на эту должность.": "найти",
 "Она передала мне билет.": "передала",
 "Я рано просыпаюсь.": "просыпаюсь",
 "Покажи мне свой рисунок.": "покажи",
 "Результаты показывают, что лечение помогает.": "показывают",
 "Занятия заканчиваются в полдень.": "заканчиваются",
 "Зависит от обстоятельств.": "зависит",
 "Просто послушай.": "послушай",
 "Подожди здесь.": "подожди",
 "Я оплатил счёт вчера.": "оплатил",
 "Планировать заранее выгодно.": "выгодно",
 "Осторожно нанесите крем.": "нанесите",
 "Мы согласны.": "согласны",
 "Мы разговаривали целый час.": "разговаривали",
 "Давай обсудим цены.": "обсудим",
 "Я тебе верю.": "верю",
 "Мне правда не всё равно.": "не всё равно",
 "Мне надо сосредоточиться.": "сосредоточиться",
 "Дети быстро растут.": "растут",
 "Мы выращиваем помидоры на заднем дворе.": "выращиваем",
 "Она устала ждать.": "устала",
 "Возможны задержки.": "возможны",
 "Она провела нас к выходу.": "провела",
 "Он руководит командой из десяти человек.": "руководит",
 "Плохое планирование может привести к задержкам.": "привести",
 "Можешь на меня положиться.": "положиться",
 "Могу я поговорить с руководителем?": "поговорить",
 "Она говорит по-испански.": "говорит",
 "Он выступил на конференции.": "выступил",
 "Мы направляемся на север.": "направляемся",
 "Попробуй этот суп.": "попробуй",
 "Они одевают малыша.": "одевают",
 "Застегни пальто.": "застегни",
 "Застегни куртку на молнию перед выходом.": "застегни",
 "Мимо нас быстро промчался велосипедист.": "промчался",
 "Они считали его другом.": "считали",
 "Мы быстро приспосабливаемся.": "приспосабливаемся",
 "Они согласились подчиниться.": "подчиниться",
 "Она нарисовала мне карту.": "нарисовала",
 "Он задёрнул шторы.": "задёрнул",
 "Фестиваль привлекает посетителей со всего мира.": "привлекает",
 "Они достигли вершины.": "достигли",
 "Можешь понести эту сумку?": "понести",
 "Некоторые насекомые переносят болезни.": "переносят",
 "Этот магазин продаёт товары той марки?": "продаёт",
 "Они ловят рыбу.": "ловят",
 "Я убрал кухню после ужина.": "убрал",
 "Они расчищают дорожку.": "расчищают",
 "Тихо закрой дверь.": "закрой",
 "Они завершили сделку в пятницу.": "завершили",
 "Перед встречей посчитай стулья.": "посчитай",
 "Каждый голос имеет значение.": "имеет значение",
 "Нарежь хлеб тонкими ломтиками.": "нарежь",
 "Нам нужно сократить расходы.": "сократить",
 "Думаю, у нас есть время.": "думаю",
 "Эти туфли идеально подходят мне по размеру.": "подходят",
 "Этот план соответствует нашим потребностям.": "соответствует",
 "Они установили на дверь новый замок.": "установили",
 "Они идут за гидом.": "идут",
 "Они вступают в команду.": "вступают",
 "Они пинают мяч.": "пинают",
 "Они стелют ковёр.": "стелют",
 "Они разрешают нам остаться.": "разрешают",
 "Они лежат неподвижно.": "лежат",
 "Вдоль дороги стоят деревья.": "стоят",
 "Они опаздывают на автобус.": "опаздывают",
 "Мы передвинули диван ближе к окну.": "передвинули",
 "В прошлом году они переехали в Денвер.": "переехали",
 "Её история меня тронула.": "тронула",
 "Смешай муку с молоком.": "смешай",
 "Не смешивай деловые отношения и личные удовольствия.": "смешивай",
 "Она легко общается с новыми людьми.": "общается",
 "Они указывают на север.": "указывают",
 "Распечатай два экземпляра отчёта.": "распечатай",
 "Газета опубликовала её письмо.": "опубликовала",
 "Я внимательно прочитал инструкцию.": "прочитал",
 "Я воспринял его молчание как согласие.": "воспринял",
 "Они катят мяч.": "катят",
 "Они продают цветы.": "продают",
 "Я отправил файл по электронной почте.": "отправил",
 "Из-за громкого шума собака бросилась бежать.": "бросилась бежать",
 "Они подписывают договор.": "подписывают",
 "Дождь замедляет движение.": "замедляет",
 "Они сортируют почту.": "сортируют",
 "Здесь водители часто превышают скорость.": "превышают скорость",
 "Они правильно пишут моё имя.": "пишут",
 "Они делят счёт.": "делят",
 "Они наклеивают этикетки на банки.": "наклеивают",
 "Они останавливают автобус.": "останавливают",
 "Запускай двигатель, когда будешь готов.": "запускай",
 "Скажи мне, как тебя зовут.": "скажи",
 "Дедушка рассказал нам смешную историю.": "рассказал",
 "Я не могу определить разницу.": "определить",
 "Я использую этот инструмент, чтобы открыть крышку.": "использую",
 "В хорошую погоду я хожу на работу пешком.": "хожу",
 "Она выгуливает собаку каждый вечер.": "выгуливает",
 "Они греют руки.": "греют",
 "Они носят очки.": "носят",
 "Они устраивают беспорядок в комнате.": "устраивают",
 "Они завинчивают крышку.": "завинчивают",
 "Собаки ссут на улице.": "ссут",
 "Они трахаются.": "трахаются",
 "Птицы гадят на машины.": "гадят",
 "Они вечно ноют.": "ноют",
 "Дуют холодные ветры.": "дуют",
 "Они внесли за него залог.": "внесли",
 "Они переворачивают блины.": "переворачивают",
 "Они легко впадают в панику.": "впадают в панику",
 "Они цепляют верёвку за перила.": "цепляют",
 "Они чистят зубы.": "чистят",
 "Свечи горят.": "горят",
 "Они ударяются головой.": "ударяются",
 "Козы бодаются.": "бодаются",
 "Они скалывают лёд.": "скалывают",
 "Они охлаждают напитки.": "охлаждают",
 "Они хорошо справляются.": "справляются",
 "Они переходят улицу.": "переходят",
 "Они дремлют на диване.": "дремлют",
 "Они всех обманывают.": "обманывают",
 "Они нам помогают.": "помогают",
 "Пожалуйста, запри дверь.": "запри",
 "Заблокируй колёса, прежде чем перемещать пациента.": "заблокируй",
 "Они складывают брёвна в кучу.": "складывают",
 "Они улаживают споры.": "улаживают",
 "Они скользят на льду.": "скользят",
 "Заверни подарок в синюю бумагу.": "заверни",
 "Съёмки завершились в пятницу.": "завершились"
};
function basePair(verb,en,ru){
 return pair(en,ru,{phrasal:verb,ruTarget:baseTargets[ru]});
}
const baseUsage=new Map(PVContrasts.usage);
// Match the ordinary sense and its example as a unit.
const baseIndex=new Map();
for(const [index,ids] of [
 [1,[2,63,64,76,88,99,101,109,133,140,194,262,265,296,319,321,325,327,394,415,472,501,502,508,604,605,686]],
 [2,[5,6,7,119,188,190,191,248,253,270,360,401,402,403,405,407,409,412,417,600,687]],
 [3,[418]]
])for(const id of ids)baseIndex.set(id,index);
function baseMeaning(d){
 const v=baseInfo[d.verb],senses=v?.baseSenses||[];
 return (senses[baseIndex.get(d.id)]||senses[0])?.tr||v?.tr||baseGloss[d.verb]||PVNewBases[d.verb]?.[0];
}
function choiceReason(d,meaning){
 const specific={
  1:'В примере well показывает, насколько хорошо люди ладят друг с другом.',
  2:'В сочетании got over the breakup разрыв — это то, с чем она справилась, а не её новое состояние.',
  15:'Время on time относится именно к взлёту, а не к посадке пассажира в самолёт.',
  184:'Здесь куртка уже на человеке, поэтому take off описывает снятие, а take могло бы означать «взять с собой».',
  3:'В приглашении на кофе together показывает, что собеседники собираются встретиться, а не получить что-то.',
  20:'Слова until Monday указывают на новый срок встречи, поэтому здесь нужно put off.',
  41:'Отчёт здесь проверяют по пунктам, а go само по себе не передаёт идею проверки.',
  63:'В He kept talking факт продолжения сохраняется, а on обращает внимание на то, что говорящий всё никак не замолкал.',
  75:'Причина from the heat подсказывает, что человек потерял сознание, а не прошёл мимо.',
  108:'Без back просьба принести книгу осталась бы, но из неё не было бы понятно, что книгу возвращают.',
  205:'Make a story может описывать создание рассказа, а make up a story подчёркивает, что события выдуманы.',
  279:'Слова without saying goodbye усиливают оттенок внезапного ухода, который передаёт take off.',
  481:'Здесь инструменты раскладывают так, чтобы их все было видно, а lay само по себе описывает лишь то, как предмет кладут.',
  729:'В сочетании с a rebellion глагол put down означает подавление мятежа, а put сам по себе такого смысла не имеет.',
  87:'Говорящий отклонил предложение, тогда как turn без down указывало бы на поворот.'
 };
 if(specific[d.id])return specific[d.id];
 const note=noteFor(d);
 if(!baseUsage.has(d.id)){
  const context=d.ex.split('}').pop().trim().replace(/[.!?]$/,'');
  const cue=context&&context.length<46&&d.ex.includes('}')?' рядом с «'+context+'»':'';
  return note+' В этом примере'+cue+' сочетание «'+d.phrasal+'» передаёт смысл «'+d.gloss+'», который по одному «'+d.verb+'» не всегда очевиден.';
 }
 if(meaning===d.gloss)return 'В этом примере «'+d.particle+'» уточняет действие. '+firstLine(note);
 return 'Здесь важно передать смысл «'+d.gloss+'». '+firstLine(note);
}
function base(d){
 const v=baseInfo[d.verb],senses=v?.baseSenses||[];
 const x=senses[baseIndex.get(d.id)]||senses[0];
 const meaning=baseMeaning(d);
 const simple=baseExamples[d.verb]||PVNewBases[d.verb]?.slice(1);
 const other=senses.filter(y=>y!==x).map(y=>'<section><b>'+esc(y.tr)+'</b>'+basePair(d.verb,y.en,y.ru)+'</section>');
 const more=other.length?'<details class="pv-base-more"><summary>Другие значения '+esc(d.verb)+'</summary>'+other.join('')+'</details>':'';
 const contrast=baseUsage.get(d.id)||usagePattern(d);
 const why=choiceReason(d,meaning);
 const text=ink(d.verb,0)+' — «'+esc(meaning)+'», '+ink(d.phrasal,1,d)+' — «'+esc(d.gloss)+'». '+esc(contrast)+' '+esc(why);
 return '<div class="pv-compare count2"><section><strong>'+d.verb+'</strong><p>'+esc(meaning)+'</p>'+(x?basePair(d.verb,x.en,x.ru):basePair(d.verb,...simple))+'</section><section><strong>'+jump(d,d.phrasal)+'</strong><p>'+esc(d.gloss)+'</p>'+example(d,true)+'</section></div><p class="pv-conclusion">'+text+'</p>'+more;
}
function usagePattern(d){
 if(d.mode==='i')return 'В этом значении «'+d.phrasal+'» описывает действие или состояние самого подлежащего. Прямое дополнение не требуется.';
 if(d.mode==='s')return 'При замене дополнения коротким местоимением поставьте его между «'+d.verb+'» и «'+d.particle+'». Частица нужна и при таком порядке слов.';
 return 'В этом значении дополнение следует за «'+d.particle+'». Если убрать эту часть, связь с дополнением изменится или фраза станет неполной.';
}
const baseGloss={account:'считать, объяснять',adapt:'приспосабливать',comply:'подчиняться',draw:'рисовать',reach:'достигать',head:'направляться',try:'пробовать',dress:'одевать',button:'застёгивать',zip:'застёгивать молнию',fall:'падать',knock:'стучать',stand:'стоять',eat:'есть',calm:'успокаивать',switch:'переключать',deal:'раздавать',aim:'целиться',arrive:'прибывать',laugh:'смеяться',drop:'ронять',sit:'сидеть',stay:'оставаться',leave:'покидать',lag:'отставать',dispose:'располагать',consist:'состоять',remind:'напоминать',ask:'спрашивать',back:'поддерживать',log:'регистрировать',wake:'просыпаться',end:'заканчивать',depend:'зависеть',listen:'слушать',wait:'ждать',apply:'применять',agree:'соглашаться',believe:'верить',care:'заботиться',focus:'сосредоточиться',result:'проистекать',rely:'полагаться'};
const chosen=new Map(), rank='get make go take come see give find think look work put keep call run ask turn leave bring hear set stand pay try meet feel show hold talk write sit believe lead live start stay play help move pick fall break reach happen agree listen eat wait pass grow speak check pull deal throw depend fill forget laugh wake apply hang drop beat hand shut care switch draw remind dress focus knock arrive aim rely result account adapt consist end zip calm comply dispose lag log button back head'.split(' ');
const shades={along:'совместность, движение рядом',over:'переход через границу, пересмотр',together:'объединение',back:'возврат к исходному состоянию или ответ',away:'удаление, исчезновение',through:'прохождение до конца',up:'подъём, усиление или завершение',out:'выход наружу, обнаружение или исчерпание',for:'цель или объект поиска',off:'отделение, прекращение или старт',after:'следование или забота',care:'забота о ком-либо',on:'контакт или продолжение',down:'движение вниз, ослабление или фиксация',forward:'движение вперёд или ожидание',into:'переход внутрь или изменение состояния',ahead:'продвижение или разрешение продолжить',aside:'отведение в сторону',apart:'разъединение',behind:'отставание',onto:'переход на поверхность',to:'направление или адресат',at:'точка приложения действия',by:'близость, опора или способ',in:'движение внутрь, включение',across:'пересечение пути или случайная встреча',true:'осуществление',about:'тема или предмет действия',without:'отсутствие',with:'участие или взаимодействие',of:'связь с объектом, источником или составом',from:'источник или отделение'};
const shade=d=>shades[d.particle.split(' ')[0]]||'связь с объектом';
const strip=d=>'<div class="pv-strip">'+byTerm.get(d.phrasal).map(r=>'<button class="freq'+r.freq+'" data-pv-sense="'+r.id+'" aria-pressed="'+(r===d)+'">'+esc(r.gloss)+'</button>').join('')+'</div>';
const badges=d=>'<div class="pv-tags">'+(d.mode==='i'?'':btn('help',d.mode,'Переходный'))+labels(d)+(d.explicit?'<span class="pv-explicit">Нецензурная лексика</span>':'')+'</div>';
// Build the palette once from the complete inventory, independent of filters.
const hues=[211,333,171,264,195,350,230,156,311,185,249,217,340,166,286,201,356,238,178,320,192,270,151,223,300,189,344,203,255,162,326,180,216];
const stems=unique(bank.rows.map(([term])=>term.split(' ')[0])).sort();
const initials=unique(stems.map(v=>v[0]));
const stemTones=new Map(stems.map(v=>{
 const family=stems.filter(w=>w[0]===v[0]);
 const index=family.indexOf(v);
 return [v,'hsl('+hues[initials.indexOf(v[0])]+' '+(58+index*3)+'% '+(35+(index*7)%13)+'%)'];
}));
const partTones=new Map(Object.keys(PVParticles).map((p,i)=>[p,'hsl('+hues[i%hues.length]+' 67% '+(hues[i]<200?33:44)+'%)']));
const components=d=>d.particle.split(' ').filter(x=>partTones.has(x));
const particleKey=d=>components(d)[0]||d.particle;
const themeHues=new Map(),modeColors={s:'#097f96',n:'#9956bc',t:'#c44975',i:'#3374c4'};
function themeColor(k){
 if(!themeHues.has(k))themeHues.set(k,hues[themeHues.size%hues.length]);
 return 'hsl('+themeHues.get(k)+' 62% 40%)';
}

// Editorial bands apply to the expression as a whole, independently of sense frequency.
const usageLabels=['Самые частые','Распространённые','Редкие'];
const usage={enabled:true,sync:false,band:'all'};
const bandOf=d=>PVUsage.get(d.phrasal)??1;
function usageOrder(a,b,sort,byParticle,direction){
 if(!usage.enabled)return sort(a,b);
 if(usage.sync){
  const key=d=>byParticle?particleKey(d)[0]:d.verb[0];
  const primary=order==='popular'?priority(a.verb)-priority(b.verb)||a.verb.localeCompare(b.verb):direction*key(a).localeCompare(key(b));
  if(primary)return primary;
 }
 return bandOf(a)-bandOf(b)||sort(a,b);
}
function drawUsage(){
 const box=$('#pv-usage');
 box.hidden=view===1&&particleMode===1&&!savedOnly;
 box.innerHTML='<span>Частота</span>'+btn('usage','power',usage.enabled?'Вкл':'Выкл',usage.enabled)+
  btn('usage','sync','Синхронизация',usage.sync)+btn('usage','all','Все',usage.band==='all')+
  usageLabels.map((s,i)=>btn('usage',String(i),s,usage.band===String(i))).join('');
 box.querySelector('[data-pv-usage="sync"]').title='Сначала первая буква или базовый глагол, затем частота выражения';
 box.querySelectorAll('button:not([data-pv-usage="power"])').forEach(b=>b.disabled=!usage.enabled);
}
const storageKey='pv-bookmarks-v1';
let favorites=new Map(),savedOnly=false,priorSearch='',columns=4;
function savePreferences(){
 try{localStorage.setItem('pv-usage',JSON.stringify(usage));localStorage.setItem(storageKey,JSON.stringify([...favorites]));localStorage.setItem('pv-columns',columns)}catch{}
}
function loadPreferences(){
 try{
  const prefs=JSON.parse(localStorage.getItem('pv-usage'));
  if(prefs&&['all','0','1','2'].includes(prefs.band))Object.assign(usage,prefs);
  columns=[1,2,3,4,5].includes(+localStorage.getItem('pv-columns'))?+localStorage.getItem('pv-columns'):4;
  const stored=localStorage.getItem(storageKey);
  favorites=new Map(stored?JSON.parse(stored):DATA.filter(d=>learned.has(d.id)).map(d=>[d.phrasal,d.id]));
  if(!stored)savePreferences();
 }catch{}
}
function star(key){
 const on=favorites.has(key);
 return '<button class="pv-save" data-save="'+esc(key)+'" aria-label="Закладка · '+esc(key)+'" aria-pressed="'+on+'" title="'+(on?'Убрать из закладок':'В закладки')+'">'+(on?'★':'☆')+'</button>';
}
const normalize=t=>t.toLowerCase().replace(/ё/g,'е').replace(/\s+/g,' ').trim();
function score(d,q){
 if(!q)return 0;
 const title=normalize(/[а-я]/.test(q)?d.gloss:d.phrasal);
 if(title===q)return 0;
 if((' '+title+' ').includes(' '+q+' '))return 1;
 if(title.startsWith(q))return 2;
 const terms=q.split(' ');
 if(terms.every(t=>title.includes(t)))return 3;
 if(terms.every(t=>normalize(d.ex+' '+d.exRu).includes(t)))return 4;
 return terms.every(t=>normalize(d.index).includes(t))?5:Infinity;
}
function fit(){
 const width=cards.clientWidth;
 if(!width)return;
 const n=Math.min(columns,Math.max(1,Math.floor((width+12)/232)));
 const scale=Math.min(1+(4-n)*.09,(width-12*(n-1))/(n*288));
 cards.style.setProperty('--pv-n',n);
 cards.style.setProperty('--pv-scale',n===1?Math.max(1,scale):n===4?Math.min(1,scale):scale);
 cards.style.setProperty('--pv-limit',(n*(326+Math.max(0,4-n)*35)+(n-1)*12)+'px');
}
// Measure once per expression. Only long titles need to shrink.
const titleWidths=new Map();
const measure=document.createElement('canvas').getContext('2d');
function titleWidth(term){
 if(!titleWidths.has(term)){
  measure.font='bold 100px "Times New Roman",serif';
  titleWidths.set(term,(measure.measureText(term).width/100+.2).toFixed(3));
 }
 return titleWidths.get(term);
}
function entry(d){
 const accent=view===0?stemTones.get(d.verb):view===1?partTones.get(filter==='all'?particleKey(d):filter)||'#7284a0':view===2?themeColor(filter==='all'?d.topics[0]:filter):modeColors[filter==='all'?d.keys[0]:filter];
 const term=view===0?'<em>'+d.verb+'</em> '+d.particle:view===1?d.verb+' '+d.particle.split(' ').map(x=>partTones.has(x)?'<em style="color:'+partTones.get(x)+'">'+x+'</em>':x).join(' '):view===2?'<em>'+d.phrasal+'</em>':d.phrasal;
 return `<article class="card" ${accent?'style="--tone-card:'+accent+'"':''} data-id="${d.id}">
 <i class="pv-crown" aria-hidden="true"></i><span class="pv-band band${bandOf(d)}" title="Частота выражения · ${usageLabels[bandOf(d)]}" aria-label="Частота выражения · ${usageLabels[bandOf(d)]}">${['◆◆◆','◆◆','◆'][bandOf(d)]}</span><header><button class="pv-term" style="--term-em:${titleWidth(d.phrasal)}" data-pv-open="${d.id}">${term}</button><span class="pv-actions"><button class="speak-btn" data-speak="${d.phrasal}" aria-label="Озвучить">🔊</button></span>
 <button class="pv-info" data-pv-open="${d.id}" aria-label="Подробнее">ⓘ</button>
 ${star(d.phrasal)}</header>
 ${strip(d)}${badges(d)}${example(d)}
 <div class="pv-row">${btn('quick','forms','Формы')+btn('quick','compare','Сравнение')}</div><div class="pv-layer" hidden></div></article>`;
}
let particleMode=0;
let order='asc';
const priority=v=>rank.includes(v)?rank.indexOf(v):999;
const groupKeys=d=>[[d.verb],components(d).length?components(d):[d.particle],d.topics,d.keys][view];
const name=k=>view===2?THEME_LABEL[k]:view===3?types[k]:view===1&&k==='true'?'true (прилагательное)':k;
function render(){
 drawUsage();
 const q=normalize(state.search);
 const scores=new Map(DATA.map(d=>[d.id,score(d,q)]));
 const list=DATA.filter(d=>(!usage.enabled||usage.band==="all"||bandOf(d)===+usage.band)&&(!savedOnly||favorites.has(d.phrasal))&&(state.theme==='all'||d.topics.includes(state.theme))&&(state.verb==='all'||d.verb===state.verb)&&(state.particle==='all'||d.particle===state.particle)&&Number.isFinite(scores.get(d.id)));
 const direction=order.endsWith('desc')?-1:1;
 const byParticle=order.startsWith('part-');
 const sort=(a,b)=>(byParticle?direction*particleKey(a).localeCompare(particleKey(b)):0)||(order==='popular'?priority(a.verb)-priority(b.verb):0)||direction*a.phrasal.localeCompare(b.phrasal);
 list.sort((a,b)=>scores.get(a.id)-scores.get(b.id)||usageOrder(a,b,sort,byParticle,direction));
 const training=root.classList.contains('pv-training-open');
 const keys=unique(DATA.flatMap(groupKeys));
 if(view===1)keys.sort((a,b)=>direction*a.localeCompare(b));
 $('#pv-tabs').innerHTML=viewLabels.map((s,i)=>btn('view',i,s,!training&&!savedOnly&&i===view)).join('')+btn('train',1,'Упражнения',training)+btn('saved',1,'★ Закладки · '+favorites.size,!training&&savedOnly);
 const particleTabs=$('#pv-particle-tabs');
 particleTabs.hidden=view!==1||savedOnly;
 particleTabs.innerHTML=['Фразовые глаголы','Частицы и предлоги'].map((t,i)=>btn('part',i,t,i===particleMode)).join('');
 $('#pv-guide').hidden=true;
 const guide=view===1&&particleMode&&!savedOnly;
 const items=guide||savedOnly?Object.entries(PVParticleGuide).filter(([k,info])=>(!savedOnly||favorites.has(k))&&normalize([k,...info].join(' ')).includes(q)).sort(([a],[b])=>direction*a.localeCompare(b)):[];
 const particleDeck=items.length?'<section style="--h:207"><div class="pv-grid pv-deck pv-particles">'+items.map(([k,[meaning,...tags]])=>'<article style="--tone-card:'+partTones.get(k)+'"><i class="pv-crown" aria-hidden="true"></i>'+star(k)+'<h3 lang="en">'+k+' <button class="speak-btn" data-speak="'+k+'" aria-label="Озвучить '+k+'">🔊</button> <small lang="ru">('+esc(meaning)+')</small></h3><ol>'+tags.map(tag=>tag.split('|')).map(([name,note])=>'<li><b>'+esc(name)+'</b> <span>('+esc(note)+')</span></li>').join('')+'</ol></article>').join('')+'</div></section>':'';
 const counter=$('#pv-total');
 if(guide){
  $('#pv-options').innerHTML='';
  counter.textContent='Частицы и предлоги · '+items.length+' из '+Object.keys(PVParticleGuide).length;
  cards.innerHTML=particleDeck||'<p>Совпадений нет.</p>';
  return;
 }
 $('#pv-options').innerHTML=(view&&!savedOnly?[btn('group','all','Все',filter==='all'),...keys.map(k=>btn('group',k,name(k),filter===k))].join(''):'');
 const groups=new Map();
 for(const d of list){
  if(!savedOnly&&view&&filter!=='all'&&!groupKeys(d).includes(filter))continue;
  if(!groups.has(d.phrasal))groups.set(d.phrasal,[]);
  groups.get(d.phrasal).push(d);
 }
 const rows=[...groups.values()].map(rs=>{
  const first=rs[0],id=savedOnly?favorites.get(first.phrasal):chosen.get(first.phrasal);
  return rs.find(r=>r.id===id&&scores.get(r.id)===scores.get(first.id))||first;
 });
 counter.textContent='Глаголы · '+rows.length+' из '+byTerm.size+(savedOnly?' · Частицы · '+items.length:'');
 if(view<2||q||savedOnly){
  const deck=rows.length?'<section style="--h:207"><div class="pv-grid pv-deck">'+rows.map(entry).join('')+'</div></section>':'';
  cards.innerHTML=(deck+particleDeck)||(savedOnly&&!favorites.size?'<p>Нажмите ☆ на карточке глагола или частицы, чтобы сохранить её здесь.</p>':'<p>Совпадений нет.</p>');
  return;
 }
 cards.innerHTML=(view?keys:['']).map((k,i)=>{
  const items=view?rows.filter(d=>(filter==='all'?groupKeys(d)[0]:filter)===k):rows;
  if(!items.length)return '';
  return '<section style="--pv-accent:'+(view===2?themeColor(k):modeColors[k])+'">'+(view?'<h3>'+esc(name(k))+' · '+items.length+'</h3>':'')+'<div class="pv-grid pv-deck">'+items.map(entry).join('')+'</div></section>';
 }).join('')||'<p>Совпадений нет. Измените запрос или фильтр.</p>';
}
function toggleSaved(){
 savedOnly=!savedOnly;
 if(savedOnly)priorSearch=state.search;
 $('#search').value=state.search=savedOnly?'':priorSearch;
 render();
}
function switchTo(i){if(savedOnly){savedOnly=false;$('#search').value=state.search=priorSearch}view=i;particleMode=0;filter='all';render()}
function particles(){$('[data-tab="tracker"]').click();switchTo(1)}
// The English line sets the alignment of the whole translation pair.
const lineObserver=new ResizeObserver(entries=>{
 for(const {target,contentRect} of entries){
  if(contentRect.width)target.parentElement.classList.toggle('pv-wrap',contentRect.height>parseFloat(getComputedStyle(target).lineHeight)*1.45);
 }
});
function watchPairs(container){
 const selector='.pv-pair>b[lang=en]';
 const watch=(node,add)=>{
  if(node.nodeType!==1)return;
  const update=b=>add?lineObserver.observe(b):lineObserver.unobserve(b);
  if(node.matches(selector))update(node);
  node.querySelectorAll(selector).forEach(update);
 };
 new MutationObserver(records=>{
  for(const record of records){
   record.removedNodes.forEach(n=>watch(n,false));
   record.addedNodes.forEach(n=>watch(n,true));
  }
 }).observe(container,{childList:true,subtree:true});
 container.addEventListener('wheel',e=>{
  const strip=e.target.closest('.pv-strip, .pv-tags');
  if(!strip||e.ctrlKey)return;
  // Capture the wheel even at either end. Keep native horizontal gestures.
  e.preventDefault();
  const step=e.deltaMode===1?32:e.deltaMode===2?strip.clientWidth:1;
  const delta=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.shiftKey?e.deltaY:-e.deltaY;
  strip.scrollLeft+=delta*step;
 },{passive:false});
}
function init(){
 watchPairs(cards);
 prepare();
 document.getElementById('pv-expression-count').textContent=byTerm.size;
 root.classList.add('pv');
 root.addEventListener('keydown',e=>{
  if(e.target.matches('[data-pv-view]')&&['ArrowLeft','ArrowRight'].includes(e.key)){
   e.preventDefault();switchTo((view+(e.key==='ArrowRight'?1:3))%4);$('#pv-tabs [aria-pressed="true"]').focus()
  }
 });
 root.insertAdjacentHTML('afterbegin','<h3>Фразовые глаголы</h3><p>Нажмите на выражение для разбора или на метку для грамматической справки.</p><div id="pv-tabs" class="pv-row"></div><details id="pv-filters"><summary>Фильтры и сортировка</summary></details>');
 $('#pv-filters').hidden=true;
 const sort=$('#sortSelect').closest('.sort-row');
 $('#pv-tabs').after(sort);
 loadPreferences();
 const chooser=$('#sortSelect');
 chooser.insertAdjacentHTML('afterend','<div id="pv-usage" role="group" aria-label="Частота выражений"></div><output id="pv-total"  aria-live="polite"></output><label class="pv-count">В ряд <select id="pv-columns" class="sort-select">'+[1,2,3,4,5].map(i=>'<option>'+i+'</option>').join('')+'</select></label>');
 $('#pv-columns').value=columns;
 $('#pv-columns').onchange=e=>{columns=+e.target.value;savePreferences();fit()};
 new ResizeObserver(fit).observe(cards);
 fit();
 chooser.innerHTML='<option value="asc">A → Z (глагол)</option><option value="desc">Z → A (глагол)</option><option value="part-asc">A → Z (частица)</option><option value="part-desc">Z → A (частица)</option><option value="popular">По распространённости основы (оценка)</option>';
 chooser.addEventListener('change',()=>{order=chooser.value;render()});
 $('#search').placeholder='Поиск по словам, переводам, примерам и правилам';
 cards.insertAdjacentHTML('beforebegin','<div id="pv-particle-tabs" class="pv-row"></div><div id="pv-options" class="pv-row"></div><details id="pv-guide"><summary>Значения частиц и задания</summary><p>Ассоциации помогают запоминать, но смысл идиомы не всегда выводится из значения частицы. Предлог вводит зависимое слово.</p></details>');
 const old=$('[data-section="particles"]');
 $('#pv-guide').append(...old.childNodes);
 old.remove();
 root.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  const a=b.dataset;
  if(a.jump)return follow(+a.jump);
  if(a.pvUsage){
   if(a.pvUsage==='power')usage.enabled=!usage.enabled;
   else if(a.pvUsage==='sync')usage.sync=!usage.sync;
   else usage.band=a.pvUsage;
   savePreferences();render();return;
  }
  if(a.pvSaved){toggleSaved();return}
  if(a.save){
   const key=a.save;
   if(favorites.has(key))favorites.delete(key);else favorites.set(key,Number(b.closest('article').dataset.id)||0);
   savePreferences();
   if(savedOnly)render();else{
    b.outerHTML=star(key);
    $('[data-pv-saved]').textContent='★ Закладки · '+favorites.size;
   }
   return;
  }
  if(a.pvTrain)return;
  if(a.pvView)switchTo(+a.pvView);
  if(a.pvPart!==undefined){particleMode=+a.pvPart;filter='all';$('#search').value='';state.search='';render();return}
  if(a.pvGroup){filter=a.pvGroup;render()}
  if(a.pvOpen)openCard(+a.pvOpen,b.hasAttribute('data-compare'));
  const card=b.closest('article[data-id]');if(!card)return;
  const d=DATA[+card.dataset.id-1];
  if(a.pvHelp)showHelp(a.pvHelp,d);
  if(a.pvSense){chosen.set(d.phrasal,+a.pvSense);if(savedOnly){favorites.set(d.phrasal,+a.pvSense);savePreferences()}const holder=card.parentElement;card.outerHTML=entry(DATA[+a.pvSense-1]);holder.querySelector('[data-id="'+a.pvSense+'"] [aria-pressed=true]')?.scrollIntoView({block:'nearest',inline:'nearest'})}
  if(a.pvQuick||a.quit||a.pvCmp||a.candidate)quick(card,b,d);
 });
 window.PVPractice({bandOf,usageLabels,shade,btn,esc,pair,unique,noteFor,alternatives,baseMeaning,baseInfo,byTerm,root});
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
 const el=document.createElement('dialog');el.className='pv';watchPairs(el);document.body.append(el);
 el.addEventListener('click',e=>{
  if(e.target.closest('[data-pv-close]'))el.close();
  if(e.target===el){const r=el.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)el.close()}
 });
 return el;
}
const close='<button type="button" class="pv-x" data-pv-close aria-label="Закрыть">✕</button>';
const sample=(d,time,aspect=0)=>PVGrammar.generate(d,{time,aspect,options:[-1,0,-1]})[0];
function four(d){
 if(d.phrasal==='cut out for')return '<p>Здесь cut — причастие в устойчивом обороте be cut out for. Меняется форма be.</p>'+example(d);
 const examples=[sample(d,1),sample(d,0),sample(d,1,2),sample(d,1,1)];
 return '<div class="pv-forms">'+PVGrammar.forms(d.verb).map((w,i)=>{
  let x=examples[i];
  const word=w+' '+(d.phrasal==='remind of'?'someone of':d.particle);
  if(!i&&d.id===15)x={en:'The planes take off.',ru:'Самолёты взлетают.'};
  if(x.en==='—'&&i===3){
   const gerunds={13:['Taking after your dad can be a good thing.','Быть похожим на папу иногда полезно.'],96:['Looking down on newcomers hurts the team.','Пренебрежение к новичкам вредит команде.'],114:['I remember that symbol standing for peace.','Помню, что этот символ означал мир.'],162:['I can see this rug going with the sofa.','Думаю, этот ковёр подойдёт к дивану.'],182:['We need a team consisting of four members.','Нам нужна команда из четырёх человек.'],234:['Believing in teamwork makes a difference.','Вера в командную работу многое меняет.'],235:['Caring about quality matters.','Заботиться о качестве важно.']};
   const g=gerunds[d.id];if(g)x={en:g[0],ru:g[1]};
  }
  return '<section><small>'+['V1','V2','V3','V-ing'][i]+'</small><strong>'+esc(word)+'</strong><p>'+esc(d.gloss)+'</p>'+pair(x.en,x.ru,d)+'</section>';
 }).join('')+'</div>';
}
const compareNames=['С базовым','Из одной группы','С похожими','Значения'];
// Only link senses explicitly paired by context; a shared topic is insufficient.
const near=new Map();
for(const ids of PVContrasts.clusters)for(const id of ids){
 if(!near.has(id))near.set(id,new Set());
 for(const other of ids)if(other!==id)near.get(id).add(other);
}
function reference([phrasal,gloss,ex,exRu,en='']){
 const row={id:-1-relatedCards.size,verb:phrasal.split(' ')[0],phrasal,gloss,ex,exRu,en};
 relatedCards.set(row.id,row);
 return row;
}
const familyReferences=PVContrasts.family.map(reference);
const extraMatches={
 'взлетать':[['lift off','оторваться от земли','The rocket lifted off at dawn.','Ракета оторвалась от земли на рассвете.','Часто о ракетах и вертикальном взлёте.']],
 'снять одежду':[['slip off','легко снять','She slipped off her shoes.','Она легко сняла туфли.','Без усилия, часто незаметно.'],['peel off','стянуть с себя','He peeled off his wet socks.','Он стянул мокрые носки.','О тесной или прилипшей одежде.']],
 'быстро уйти':[['rush off','умчаться','She rushed off after lunch.','После обеда она поспешно ушла.','Подчёркнута спешка.']],
 'выключить':[['power down','отключать питание','We powered down the server.','Мы отключили питание сервера.','О технике.']]
};
for(const [gloss,list] of Object.entries(extraMatches))extraMatches[gloss]=list.map(r=>{
 const item=reference(r);
 item.ruTarget=({'lift off':'оторвалась','slip off':'легко сняла','peel off':'стянул','rush off':'поспешно ушла','power down':'отключили питание'})[item.phrasal];
 return item;
});
function alternatives(d,mode){
 if(mode===3)return byTerm.get(d.phrasal).filter(x=>x!==d);
 const ids=near.get(d.id)||new Set();
 if(mode===2)return [...(extraMatches[d.gloss]||[]),...Array.from(ids,id=>DATA[id-1])].filter(x=>x.phrasal!==d.phrasal);
 const rank=x=>ids.has(x.id)?0:x.topics?.some(t=>d.topics.includes(t))?1:2;
 return [...DATA,...familyReferences].filter(x=>x.verb===d.verb&&x.phrasal!==d.phrasal).sort((a,b)=>rank(a)-rank(b));
}
const ink=(word,i,d)=>'<strong class="pv-ink c'+(i%6)+'">'+(d?jump(d,word):esc(word))+'</strong>';
const cmpState=new Map();
function comparison(d,mode=0,compact=false){
 const nav='<div class="pv-row">'+compareNames.map((x,i)=>btn('cmp',i,x,mode===i)).join('')+'</div>';
 if(!mode)return nav+base(d);
 const same=mode===1,all=mode===3;
 const candidates=alternatives(d,mode);
 const key=d.id+'-'+mode+'-'+compact,limit=compact?2:5;
 const options=all?[]:unique(candidates.map(x=>x.phrasal)).map(t=>candidates.find(x=>x.phrasal===t));
 if(!cmpState.has(key))cmpState.set(key,options.slice(0,limit).map(x=>x.id));
 const selected=cmpState.get(key);
 const rows=[d,...(all?candidates:selected.map(id=>options.find(r=>r.id===id)).filter(Boolean))];
 const choose=all?'':'<div class="pv-row">'+options.map(x=>'<button data-candidate="'+x.id+'" data-key="'+key+'" aria-pressed="'+selected.includes(x.id)+'" '+(selected.length>=limit&&!selected.includes(x.id)?'disabled':'')+'>'+x.phrasal+'</button>').join('')+'</div>';
 const notes=d.related.filter(g=>!all&&rows.length>1&&g.terms.every(term=>rows.some(x=>x.phrasal===term))).map(g=>g.note);
 const blocks=rows.map((x,i)=>'<section class="tone'+(i%6)+'">'+ink(x.phrasal,i,x)+'<p>'+esc(same&&x!==d&&x.id>0?unique([x.gloss,...byTerm.get(x.phrasal).map(r=>r.gloss)]).slice(0,3).join(' · '):x.gloss)+'</p>'+example(x,true)+'</section>');
 const focus=ink(d.phrasal,0,d)+' — «'+esc(d.gloss)+'». '+esc(firstLine(noteFor(d)));
 const contrasts=rows.slice(1).map((x,i)=>ink(x.phrasal,i+1,x)+' — «'+esc(x.gloss)+'»').join(', ');
 const intro=all?'В других ситуациях меняется перевод':same?'Та же основа с другими частицами':'Близкие варианты для этого контекста';
 const empty=all?'В словаре пока указано одно значение этого выражения.':same?'В этой группе пока нет других сочетаний с той же основой.':'Для этого значения нет достаточно близкой пары в подборке.';
 const contrast=contrasts?' '+intro+' — '+contrasts+'.':' '+(options.length?'Выберите выражения выше.':empty);
 const detail=notes.length?linkedNote(firstLine(notes[0]),rows):rows.length===2&&noteFor(rows[1])!==noteFor(d)?esc(firstLine(noteFor(rows[1]))):'';
 return nav+choose+'<div class="pv-compare count'+rows.length+'">'+blocks.join('')+'</div><p class="pv-conclusion">'+focus+contrast+' '+detail+'</p>';

}
function orderExample(d){
 const x=sample(d,1);
 if(d.chunk)return pair(x.en,x.ru,d)+'<p>Порядок слов в этом примере — '+esc(d.pattern)+'.</p>';
 if(d.mode==='i')return pair(x.en,x.ru,d)+'<p>В этом смысле нет объекта, который можно было бы переставить.</p>';
 const pronoun=/client$|expert$|child$|friend$|person$|teacher$|man$|woman$|people$|children$/.test(d.obj)?'them':/s$/.test(d.obj)&&!/(news|tennis|business|address|us|grass)$/.test(d.obj)?'them':'it';
 const misplaced=d.mode==='s'?d.phrasal+' '+pronoun:d.verb+' '+d.obj+' '+d.particle;
 const correct=d.mode==='s'?d.verb+' '+pronoun+' '+d.particle:d.phrasal+' '+d.obj;
 if(d.phrasal==='remind of')return pair(x.en,x.ru,d)+'<p>Сначала ставим того, кому напомнили, затем of и предмет воспоминания.</p>';
 const wrong=x.en.replace(d.phrasal+' '+d.obj,misplaced);
 const right=x.en.replace(d.phrasal+' '+d.obj,correct);
 if(wrong===x.en)return pair(x.en,x.ru,d);
 const why=d.mode==='s'?'Личное местоимение ставится между глаголом и частицей.':'Дополнение нельзя ставить между глаголом и предлогом.';
 return '<div class="pv-grid pv-two">'+pair('✕ '+wrong,x.ru,d)+pair('✓ '+right,x.ru,d)+'</div><p>'+why+'</p>';
}
function rules(d,k,i=0){
 const tabs=guidesByType[k], [,text,a,b,c,tr]=tabs[i];
 const n=k==='s'?Math.min(i,2):{n:3,t:4,i:5}[k];
 const nav='<div class="pv-row">'+tabs.map(([t],j)=>btn('rule',j,t,j===i)).join('')+'</div>';
 const title='<h3>'+types[k]+' · '+d.phrasal+' — '+esc(d.gloss)+'</h3>';
 const specific=i===0&&d.mode!=='i'?orderExample(d):'';
 const lesson=i<3?bank.rules[n][1].replace('<p>---</p>',''):'<p>'+text+'</p><div class="pv-grid pv-two">'+pair(a,a.includes('❌')?tr:b)+pair(c,tr)+'</div>';
 const duplicate=lesson.includes(d.ex.replace(/[{}]/g,''));
 return '<section class="pv-rules">'+title+nav+(specific||(duplicate?'':example(d)))+lessonRows(lesson)+'</section>';
}
function showHelp(k,d){
 if(!helpWindows.has(k))helpWindows.set(k,dialog());
 const help=helpWindows.get(k);
 const draw=i=>help.innerHTML=close+rules(d,k,i);
 help.setAttribute('aria-label',types[k]);draw(0);
 help.onclick=e=>{if(e.target.dataset.pvRule)draw(+e.target.dataset.pvRule)};
 help.showModal();
}
function compareClick(b){
 if(!b.dataset.candidate)return;
 const ids=cmpState.get(b.dataset.key),id=+b.dataset.candidate;
 if(ids.includes(id))ids.splice(ids.indexOf(id),1);else ids.push(id);
}
function quick(card,b,d){
 const layer=card.querySelector('.pv-layer'),a=b.dataset;
 if(a.quit){layer.hidden=true;return}
 compareClick(b);
 layer.hidden=false;
 layer.dataset.mode=a.pvCmp??(a.pvQuick?'0':layer.dataset.mode);
 layer.innerHTML='<button data-quit="1" class="pv-x" aria-label="Закрыть">✕</button><h4>'+d.phrasal+' · '+esc(d.gloss)+'</h4>'+(a.pvQuick==='forms'?four(d):comparison(d,+layer.dataset.mode,true));
 layer.scrollTop=0;
}
const synSelection=new Map();
function synAdvice(d,terms){
 const alternatives=terms.map(([t])=>t);
 if(d.id===15)return 'Если важен момент отрыва от земли, обратите внимание на движение вверх. В расписании важнее время отправления, которое может отличаться от времени взлёта.';
 if(d.id===184)return 'В обычной просьбе снять куртку достаточно нейтрального глагола. Более точный выбор зависит от того, легко ли снимается одежда и каким движением её снимают.';
 if(d.phrasal==='put off'&&alternatives.includes('postpone'))return 'Если встреча просто началась позже, это задержка. При переносе меняется план, а новое время могут назначить и позднее.';
 if(d.mode==='s')return 'В исходном выражении местоимение ставится внутри сочетания. '+(alternatives.every(t=>!t.includes(' '))?'Сравните с однословной заменой в примере выше, где частицы уже нет.':'При замене проверьте положение дополнения по примеру.');
 if(d.mode==='i')return 'Здесь действие относится к самому подлежащему. При замене сохраните этот смысл и проверьте, как переданы обстоятельства действия.';
 return 'В исходном выражении дополнение следует после «'+d.particle+'». При замене проверьте управление по английскому примеру — предлог может измениться или исчезнуть.';
}
function synonyms(d){
 const choices=window.PVSynonyms[d.id];
 if(!synSelection.has(d.id))synSelection.set(d.id,new Set(choices.slice(0,5).map((_,i)=>i)));
 const active=synSelection.get(d.id);
 const tone=i=>' style="--syn:hsl('+[212,330,162,270,24,185,349][i]+' 62% 39%)"';
 const row=(i,term,meaning,en,ru)=>'<section'+tone(i)+'><strong lang="en">'+esc(term)+'</strong><p>'+esc(meaning)+'</p>'+pair(en,ru,i===0?d:null)+'</section>';
 const options=choices.map(([term],i)=>'<button data-syn="'+i+'"'+tone(i+1)+' aria-pressed="'+active.has(i)+'" '+(!active.has(i)&&active.size>=5?'disabled':'')+'>'+esc(term)+'</button>').join('');
 const rows=[row(0,d.phrasal,d.gloss,d.ex.replace(/[{}]/g,''),d.exRu)];
 const names=[];
 choices.forEach(([term,meaning,en,ru],i)=>{
  if(!active.has(i))return;
  rows.push(row(i+1,term,meaning,en,ru));
  names.push('<b'+tone(i+1)+'>'+esc(term)+'</b>');
 });
 const first=choices[[...active][0]];
 const guide=first?'<h4>Как выбрать</h4>'+esc(firstLine(noteFor(d)))+' В этом контексте «'+esc(d.gloss)+'» можно передать через '+names.join(', ')+'. '+esc(synAdvice(d,choices.filter((_,i)=>active.has(i)))):'Выберите синонимы для сравнения.';
 return '<div class="pv-syn"><div class="pv-row">'+options+'</div>'+(choices.length>5?'<p>Можно добавить пять вариантов. Снимите выделение, чтобы заменить один из них.</p>':'')+'<div class="pv-compare count'+rows.length+'">'+rows.join('')+'</div><aside aria-live="polite">'+guide+'</aside></div>';

}
const panels=['Значение','','Разделяемость','','','Сравнение','Формы глагола','Грамматические конструкции','Синонимы'];
function openCard(id,compareMode=false,reset=false){
 const d=DATA.find(r=>r.id===id),all=byTerm.get(d.phrasal);
 if(!settings.has(d.phrasal))settings.set(d.phrasal,{id,tab:0,time:1,aspect:0,group:1,options:[-1,0,-1]});
 const state=settings.get(d.phrasal);
 state.id=id;state.rule=0;
 if(compareMode)state.tab=5;else if(reset)state.tab=0;
 if(!main){main=dialog();main.onclose=()=>{window.PVGrammar.stop();delete current.state.last}}
 current={all,state};
 main.setAttribute('aria-label',d.phrasal);
 main.innerHTML=close+'<h2>'+esc(d.phrasal)+' <button class="speak-btn" data-speak="'+esc(d.phrasal)+'" aria-label="Озвучить">🔊</button></h2><div class="pv-current"></div><div class="pv-row pv-nav">'+[0,2,5,8,6,7].map(i=>!panels[i]?'':btn('tab',i,panels[i])).join('')+'</div><div class="pv-content"></div>';
 main.onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  const a=b.dataset;
  if(a.jump)return follow(+a.jump);
  if(a.pvOpen){openCard(+a.pvOpen,false,true);return}
  if(a.pvHelp)return showHelp(a.pvHelp,DATA[state.id-1]);
  if(a.syn!==undefined){
   const active=synSelection.get(state.id),i=+a.syn;
   if(active.has(i))active.delete(i);else if(active.size<5)active.add(i);
   drawPanel();main.querySelector('[data-syn="'+i+'"]').focus({preventScroll:true});return;
  }
  if(a.pvRule){state.rule=+a.pvRule;drawPanel()}
  if(a.pvCmp||a.candidate){compareClick(b);state.cmp=+(a.pvCmp??state.cmp);drawPanel()}
  if(a.pvTab){state.tab=+a.pvTab;drawPanel()}
  else if(a.pvSense){state.id=+a.pvSense;state.rule=0;drawPanel()}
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
 const prefix='pv-'+document.querySelectorAll('dialog.pv[open]').length+'-'+d.id;
 target.id=prefix+'-active-panel';target.setAttribute('role','tabpanel');
 nav.querySelectorAll('button').forEach(b=>{
  b.id=prefix+'-panel-'+b.dataset.pvTab;b.setAttribute('role','tab');
  b.setAttribute('aria-selected',b.getAttribute('aria-pressed'));
  b.setAttribute('aria-controls',target.id);
  b.tabIndex=+b.dataset.pvTab===s.tab?0:-1;
 });
 target.setAttribute('aria-labelledby',prefix+'-panel-'+s.tab);
 window.PVGrammar.stop();
 main.style.setProperty('--tone-card',view===1?partTones.get(filter==='all'?particleKey(d):filter)||'#2368aa':view===2?themeColor(d.topics[0]):view===3?modeColors[d.keys[0]]:stemTones.get(d.verb));
 main.querySelector('.pv-current').innerHTML=strip(d)+badges(d);
 const active=main.querySelector('.pv-strip [aria-pressed=true]');
 active.parentElement.scrollLeft=active.offsetLeft-active.parentElement.offsetLeft;
 if(s.tab===8){target.innerHTML=synonyms(d);return}
 if(s.tab===7)return PVGrammar.show({target,d,s,esc,btn,pair});
 if(s.tab===6){target.innerHTML=four(d);return}
 if(s.tab===2){target.innerHTML=rules(d,d.keys[0],s.rule||0);return}
 if(s.tab===5){
  target.innerHTML=comparison(d,s.cmp||0);
  if(document.querySelector('meta[name="phrasal-api"]'))dynamic(target,d,s,'comparison');
  return;
 }
 const extra=PVExtraExamples.get(d.id);
 target.innerHTML='<div class="pv-meaning"><h3>'+esc(d.gloss)+'<span class="freq'+d.freq+'" style="color:var(--tone)">'+frequency[d.freq]+'</span></h3>'+example(d)+'<p>'+esc(noteFor(d))+' '+esc(d.detail?.logic||d.pattern)+'</p>'+(d.detail?.register?'<p>'+esc(d.detail.register)+'</p>':'')+'</div>'+(extra?pair(extra.en,extra.ru,{...d,ruTarget:extra.ruTarget}):'')+(d.detail?.extra||[]).map(x=>pair(x.en,x.ru,d)).join('');
 dynamic(target,d,s,'meaning');
}
function dynamic(target,d,s,kind){
 const panel=document.createElement('section');
 panel.innerHTML='<div class="pv-grid pv-online"></div>'+window.PVGrammar.online;
 target.append(panel);
 const payload={...window.PVGrammar.spec(d,{time:1,aspect:0,options:[-1,0,-1]}),kind};
 if(kind==='comparison'){
  payload.compare=[...target.querySelectorAll('.pv-compare strong,.pv-two section>b')].map(el=>el.textContent);
 }
 window.PVGrammar.remote(panel,payload,items=>panel.querySelector('.pv-online').innerHTML=items.map(x=>'<section><b>'+esc(x.kind)+'</b>'+pair(x.en,x.ru,d)+'</section>').join(''));
}
return {init,render,particles};
})();
