window.PVGrammar=(()=>{
'use strict';
const times=['Past','Present','Future'],aspects=['Simple','Continuous','Perfect','Perfect Continuous'];
const categories=['Речь','Залог','Каузатив'],choices=[['Прямая','Косвенная'],['Active','Passive'],['have','get','make','let']];
const roles=['Утверждение','Отрицание','Вопрос'];
const irregular={draw:['draw','drew','drawn','drawing']};
for(const line of [
'drive drove driven driving','step stepped stepped stepping','hit hit hit hitting','tear tore torn tearing','blow blew blown blowing','catch caught caught catching','cut cut cut cutting','fit fit fit fitting','flip flipped flipped flipping','lay laid laid laying','lie lay lain lying','read read read reading','sell sold sold selling','send sent sent sending','shit shit shit shitting','split split split splitting','stick stuck stuck sticking','stop stopped stopped stopping','tell told told telling','wear wore worn wearing','bump bumped bumped bumping','butt butted butted butting','chip chipped chipped chipping','slip slipped slipped slipping','wrap wrapped wrapped wrapping',
'zip zipped zipped zipping','get got gotten getting','make made made making','take took taken taking','put put put putting','run ran run running','go went gone going','set set set setting','fall fell fallen falling','hold held held holding','keep kept kept keeping','come came come coming','bring brought brought bringing','stand stood stood standing','eat ate eaten eating','give gave given giving','find found found finding','write wrote written writing','break broke broken breaking','think thought thought thinking','do did done doing','throw threw thrown throwing','deal dealt dealt dealing','drop dropped dropped dropping','sit sat sat sitting','hang hung hung hanging','hear heard heard hearing','see saw seen seeing','leave left left leaving','lag lagged lagged lagging','log logged logged logging','shut shut shut shutting','wake woke woken waking','show showed shown showing','pay paid paid paying','grow grew grown growing','lead led led leading','speak spoke spoken speaking','have had had having','let let let letting'
])irregular[line.split(' ')[0]]=line.split(' ');
function forms(v,sense){
 if(v==='tear'&&sense?.phrasal==='tear up'&&sense.mode==='i')return ['tear','teared','teared','tearing'];
 const past=/[^aeiou]y$/.test(v)?v.slice(0,-1)+'ied':v+(/e$/.test(v)?'d':'ed');
 return irregular[v]||[v,past,past,v.replace(/([^e])e$/,'$1')+'ing'];
}
const cap=s=>s[0].toUpperCase()+s.slice(1);
function spec(d,s){
 const [speech,voice,cause]=s.options;
 return {phrasalVerbId:d.phrasalVerbId,meaningId:d.meaningId,expression:d.phrasal,meaning:d.gloss,tense:times[s.time],aspect:aspects[s.aspect],voice:choices[1][voice],speech:choices[0][speech]||null,causative:choices[2][cause]||null,transitivity:d.mode==='i'?'intransitive':d.mode==='s'?'transitive':'prepositional',separability:d.mode==='s'?'separable':d.mode==='i'?'not applicable':'inseparable',pattern:d.pattern,languages:['en-US','ru']};
}
const prepositionalPassive=/^(look after|look into|look at|look down on|look up to|pick on|call on|deal with|laugh at|talk about|speak about|rely on|pay for|care for|agree on|agree to|listen to|go over|put up with|run through|call for)$/;
function restriction(d,s){
 const [,pass,c]=s.options;
 if(d.chunk&&pass)return 'В этом примере используется раздельная конструкция в активном залоге.';
 if(d.phrasal==='cut out for'&&(s.aspect%2||pass||c>=0))return 'В этом значении используется оборот be cut out for без длительной формы.';
 if(pass&&d.mode==='i')return 'В этом значении нет прямого дополнения, которое могло бы стать подлежащим пассива.';
 if(pass&&d.mode==='n'&&!prepositionalPassive.test(d.phrasal))return 'В этом значении у конструкции нет естественного пассива с данным дополнением.';
 if(pass&&['hold down','give up','take up','make out','bring out','take back'].includes(d.phrasal)&&['steady jobs','smoking','tennis','the sign','the best in us','their words'].includes(d.obj))return 'С этим дополнением пассив меняет смысл идиомы или звучит неестественно.';
 if(c>=0&&pass)return 'Модель с исполнителем требует активного инфинитива. Выберите Active или отключите каузатив.';
 if(c>=0&&(d.subject!=='they'||['pass away','take after','get away with','fall for','consist of'].includes(d.phrasal)))return 'Здесь нет управляемого действия исполнителя. Для этого смысла каузатив не подходит.';
 if(s.aspect%2&&c<0&&['take after','stand for','consist of','believe in','care about','look down on','go with'].includes(d.phrasal))return 'Здесь выражено устойчивое состояние. Длительная форма изменила бы смысл.';
 return '';
}
const causes=[['поручают','поручили','поручат','нам'],['уговаривают','уговорили','уговорят','нас'],['заставляют','заставили','заставят','нас'],['позволяют','позволили','позволят','нам']];
function generate(d,s){
 const reason=restriction(d,s);
 if(reason)return roles.map(()=>({en:'—',ru:reason}));
 const [speech,pass,c]=s.options,t=s.time,a=s.aspect,causal=c>=0;
 let subject=pass?d.obj:d.subject;
 if(pass)subject=subject.replace(/^a(n)? /,'the ');
 const plane=d.id===15;
 if(plane)subject='the plane';
 const singular=plane||(pass&&(!/(s|children)$/.test(subject)||/^(the news|the business|the address|the best in us|their crush|the class|the grass)$/.test(subject)));
 const [v,v2,v3,ing]=forms(causal?choices[2][c]:d.verb,d);
 const be=t===0?(singular?'was':'were'):(singular?'is':'are'),have=t===0?'had':singular?'has':'have';
 let aux='',verb='';
 if(a===0){
  if(pass){aux=t===2?'will':be;verb=(t===2?'be ':'')+v3}
  else if(t===2){aux='will';verb=v}
  else verb=t===0?v2:plane?'takes':v;
 }else if(a===1){
  aux=t===2?'will':be;verb=(t===2?'be ':'')+(pass?'being '+v3:ing);
 }else{
  aux=t===2?'will':have;
  verb=(t===2?'have ':'')+(a===3?'been '+(pass?'being '+v3:ing):pass?'been '+v3:v3);
 }
 if(d.phrasal==='cut out for'){
  aux=a===2?have:t===2?'will':be;
  verb=(a===2?(t===2?'have been ':'been '):t===2?'be ':'')+'cut';
 }
 const tail=[causal?'us'+(c===1?' to':'')+' '+d.verb:'',d.phrasal==='remind of'?'us':'',d.chunk||d.particle,pass?'':d.obj].filter(Boolean).join(' ');
 const [present,past,inf,...rest]=d.forms.split(' ');
 const ruObj=rest.join(' '),perfect=a>=2;
 const [impf,pastImpf,future]=d.ruForms;
 const duration=a===1||a===3;
 const when=a===3?['for some time before that','for some time','for some time by then'][t]:a===2?['by then','','by then'][t]:'';
 const timeRu=perfect?['к тому моменту','','к тому времени'][t]:'';
 return roles.map((_,kind)=>{
  const question=kind===2,negative=kind===1;
  let helper=aux,main=verb;
  if(!helper&&kind){helper=t?(plane?'does':'do'):'did';main=v}
  const join=(...a)=>a.filter(Boolean).join(' ').replace(/\s+/g,' ').trim();
  const predicate=join(negative?'not':'',main,tail,when);
  let en=question?join(helper,subject,predicate):join(subject,helper,predicate);
  let action;
  if(causal){
   const [now,before,later,who]=causes[c];
   action=join(t===2?later:t===0||a===2?before:now,who,inf,ruObj);
  }else if(plane){
   action=duration?['взлетал','взлетает','будет взлетать'][t]:a===2&&t===1?'взлетел':['взлетел','взлетает','взлетит'][t];
  }else if(d.phrasal==='take after')action=join(t===0?'были похожи':t===2?'будут похожи':'похожи','на отца');
  else if(t===2)action=join(duration?'будут '+impf:future,ruObj);
  else action=join(t===0&&duration?pastImpf:t===0||a===2?past:present,ruObj);
  const marker=a===3?'уже некоторое время':a===1&&t!==2?'в это время':timeRu;
  let ru=join(marker,pass?'':plane?'самолёт':d.rsub,negative?'не':'',action);
  const mark=question?'?':'.';
  if(speech===0){
   en=(question?'Alex asks, “':'Alex says, “')+cap(en)+mark+'”';
   ru=(question?'Алекс спрашивает: «':'Алекс говорит: «')+cap(ru)+mark+'»';
  }else if(speech===1){
   en=(question?'Alex asks whether ':'Alex says that ')+join(subject,aux,negative?'not':'',verb,tail,when)+'.';
   ru=question?'Алекс спрашивает, '+join(action.split(' ')[0],'ли',pass?'':plane?'самолёт':d.rsub,action.split(' ').slice(1).join(' '),marker)+'.':'Алекс говорит, что '+ru+'.';
  }else{en=cap(en)+mark;ru=cap(ru)+mark}
  return {en,ru};
 });
}
// Optional same-origin proxy. Only the server holds provider credentials.
let request;
const endpoint=document.querySelector('meta[name="phrasal-api"]')?.content;
function stop(){request?.abort();request=null}
function remote(host,payload,paint,cached=false){
 request?.abort();
 const status=host.querySelector('.pv-status'),button=host.querySelector('.pv-generate');
 if(!endpoint){status.textContent='Локальные примеры · онлайн-генерация не подключена.';button.disabled=true;return}
 async function run(){
  request?.abort();
  const controller=request=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),25000);
  button.disabled=true;status.textContent='Создаём примеры…';
  try{
   const url=new URL(endpoint,location.href);
   if(url.protocol!=='https:'&&!(url.origin===location.origin&&url.protocol==='http:'))throw Error();
   const res=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),signal:controller.signal});
   if(res.status===429)throw Error('limit');
   if(!res.ok)throw Error();
   const {examples,metadata}=await res.json();
   if(request!==controller||!host.isConnected)return;
   const expected=payload.compare||roles;
   if(!metadata||Object.keys(payload).some(k=>JSON.stringify(payload[k])!==JSON.stringify(metadata[k]))||!Array.isArray(examples)||examples.length!==expected.length||examples.some((x,i)=>typeof x.en!=='string'||typeof x.ru!=='string'||!/[a-z]/i.test(x.en)||!/[а-яё]/i.test(x.ru)||x.en.length>500||x.ru.length>500||expected[i]!==x.kind))throw Error();
   paint(examples);status.textContent='Примеры сгенерированы онлайн. Проверьте нюансы по справке.';
  }catch(error){if(request===controller)status.textContent=error.message==='limit'?'Лимит запросов исчерпан. Повторите позже.':'Не удалось получить проверяемый ответ. Сохранены предыдущие примеры. Попробуйте ещё раз.'}
  finally{clearTimeout(timeout);button.disabled=false}
 }
 button.onclick=run;if(!cached)run();else status.textContent='Последние примеры для этого выбора.';
}
const online='<div class="pv-row"><button type="button" class="pv-generate">Сгенерировать новые примеры</button><small class="pv-status" role="status"></small></div>';
function change(s,b,draw){
 const [key,index]=b.dataset.pvControl.split('-'),i=+index;
 if(key.startsWith('choice'))s.group=+key.slice(-1);
 if(key==='opt'||key.startsWith('choice')){
  s.options[s.group]=s.options[s.group]===i&&s.group!==1?-1:i;
  if(s.group===2)s.options[1]=0;
  if(s.group===1&&i===1)s.options[2]=-1;
 }
 else s[key]=i;
 draw();
 document.querySelector('dialog[open] [data-pv-control="'+key+'-'+i+'"]')?.focus({preventScroll:true});
}
function show({target,d,s,picker,labels,esc,btn,pair}){
 request?.abort();
 const bar=(key,items,active)=>'<div class="pv-row">'+items.map((w,i)=>btn('control',key+'-'+i,w,i===active)).join('')+'</div>';
 const meta=spec(d,s),reason=restriction(d,s);
 const note=s.options[1]&&s.aspect===3?'Perfect Continuous Passive грамматически возможен, но крайне громоздок. В разговоре предпочтительнее активная конструкция.':'';
 target.innerHTML=bar('time',['Past (прошедшее)','Present (настоящее)','Future (будущее)'],s.time)+'<div class="pv-controls"><section><b>Аспект</b>'+bar('aspect',aspects,s.aspect)+'</section><section class="pv-extras">'+categories.map((x,i)=>'<div><b>'+x+'</b>'+bar('choice'+i,choices[i],s.options[i])+'</div>').join('')+'</section><aside>'+[meta.tense,meta.aspect,meta.voice,meta.speech,meta.causative].filter(Boolean).join(' · ')+'</aside></div><small>'+note+'</small><div class="pv-grid pv-results" aria-live="polite"></div>'+(reason?'':online);
 const results=target.querySelector('.pv-results');
 const paint=examples=>results.innerHTML=examples.map((x,i)=>'<section><h4>'+roles[i]+' <span>'+['✓','✕','?'][i]+'</span>'+'</h4>'+pair(x.en,x.ru,d)+'</section>').join('');
 const key=JSON.stringify(meta),cached=s.last?.key===key&&s.last.online;
 if(s.last?.key===key){paint(s.last.examples)}
 else{const examples=generate(d,s);paint(examples);s.last={key,examples}}
 if(!reason)remote(target,meta,examples=>{s.last={key,examples,online:true};paint(examples)},cached);
}
return {stop,show,change,generate,forms,restriction,remote,online,spec};
})();
