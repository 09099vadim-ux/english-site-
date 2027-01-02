(() => {
  // Read only rendered text. Never send a selection, answer or note to a server.
  const source=new URL('glossary.js?v=2',document.currentScript.src);
  const scope='#pv-task,.pv-conversation,.dialogue-box,.cs-dialogue,[data-section=exercises],#lxTrainView,[class*="exercise"],[class*="practice"],[class*="quiz-"],[class*="dialogue"],[class*="-task"],[class*="-prompt"],[class*="-sentence"],[class*="ex-"],[lang=en]';
  const skip='input,textarea,select,script,style,[contenteditable=true],.personal-dialog,.ct-heading,.personal-heading,.pron-dialog,.personal-tip,nav';
  const norm=s=>s.toLowerCase().replaceAll('’',"'").trim();
  const common={
    the:'определённый артикль · известный предмет',a:'неопределённый артикль · один из многих',an:'неопределённый артикль перед гласным звуком',
    i:'я',you:'ты, вы',he:'он',she:'она',it:'оно, это',we:'мы',they:'они',us:'нам, нас',me:'меня, мне',him:'его, ему',her:'её, ей',them:'их, им',
    my:'мой',your:'твой, ваш',our:'наш',his:'его',their:'их',its:'его, её (о предмете)',and:'и',or:'или',but:'но',not:'не',
    of:'связь или принадлежность · кого, чего',to:'к, в, до · также перед инфинитивом',for:'для, за, на',with:'с, при помощи',on:'на, в',in:'в, внутри',out:'наружу, вне',at:'у, в, на',up:'вверх',by:'у, к, посредством',from:'из, от, с',this:'этот, это',that:'тот, что',these:'эти',those:'те',
    be:'быть',is:'есть, является · форма be',are:'есть, являются · форма be',am:'форма be после I',was:'был, была, было',were:'были, был',been:'форма be после have',do:'делать · также вспомогательный глагол',does:'делает · также вспомогательный глагол',did:'делал · также вспомогательный глагол в прошлом',will:'показатель будущего времени, воля',can:'мочь, уметь',could:'мог, мог бы',have:'иметь · также вспомогательный глагол',has:'имеет · также вспомогательный глагол',had:'имел · также вспомогательный глагол',
    "don't":'не · do not',"doesn't":'не · does not',"didn't":'не · did not',"can't":'не могу, не может',"i'm":'я · I am',"it's":'это · it is или it has',"i'll":'я буду',"we're":'мы · we are',
    book:'книга, бронировать',work:'работать, работа',like:'нравиться, как, похожий на',time:'время, раз',ready:'готовый',all:'все, весь',everyone:'все, каждый',everybody:'все, каждый','each one':'каждый по отдельности','last night':'прошлой ночью','right now':'прямо сейчас','a lot of':'много','a few':'несколько','a little':'немного','of course':'конечно','in the morning':'утром','thank you':'спасибо','how are you':'как дела','at home':'дома','on time':'вовремя','at work':'на работе','this morning':'сегодня утром'
  };
  const irregular={went:'go',gone:'go',got:'get',gotten:'get',took:'take',taken:'take',made:'make',saw:'see',seen:'see',came:'come',gave:'give',given:'give',bought:'buy',brought:'bring',found:'find',told:'tell',said:'say',wrote:'write',written:'write',broke:'break',broken:'break',left:'leave',ran:'run',knew:'know',known:'know',thought:'think',felt:'feel',met:'meet',ate:'eat',eaten:'eat',children:'child',people:'person',men:'man',women:'woman'};
  const local=new Map(Object.entries(common));
  for(const [term,gloss] of window.PhrasalBank?.rows||[]){
    const key=norm(term);
    if(!local.has(key))local.set(key,gloss);
    else if(!local.get(key).includes(gloss)&&local.get(key).length<120)local.set(key,local.get(key)+' · '+gloss);
  }
  for(const group of window.LexiconComparisonData||[])for(const w of group.choices||group.columns)if(!local.has(norm(w.word)))local.set(norm(w.word),w.meaning);
  let loading,translator,timer,last='',serial=0;
  const tip=document.createElement('aside');
  tip.className='personal-tip';tip.hidden=true;tip.setAttribute('role','tooltip');
  const label=document.createElement('strong'),translation=document.createElement('div');
  tip.append(label,translation);
  const classes={nouns:'Существительное',verbs:'Глагол',adjectives:'Прилагательное',others:'Другие употребления'};
  const curated={
    book:{nouns:'книга, книжка, журнал учёта',verbs:'бронировать, заказывать, регистрировать'},
    work:{nouns:'работа, труд, произведение',verbs:'работать, действовать, добиваться'},
    light:{nouns:'свет, источник света',verbs:'зажигать, освещать',adjectives:'светлый, лёгкий'},
    right:{nouns:'право, правая сторона',adjectives:'правильный, правый',Наречие:'прямо, направо, сразу',verbs:'исправлять, выпрямлять'},
    run:{verbs:'бежать, управлять, запускать, работать, баллотироваться',nouns:'пробежка, серия, тираж'},
    back:{nouns:'спина, задняя часть',verbs:'поддерживать, сдавать назад',adjectives:'задний',Наречие:'назад, обратно'},
    can:{verbs:'мочь, уметь, консервировать',nouns:'банка, бидон'},
    like:{verbs:'любить, нравиться',Предлог:'как, подобно',nouns:'отметка «нравится»'},
    fast:{adjectives:'быстрый, прочный',Наречие:'быстро, крепко',verbs:'поститься',nouns:'пост'},
    play:{verbs:'играть, исполнять, воспроизводить',nouns:'игра, пьеса'},
    a:{Артикль:common.a},an:{Артикль:common.an},the:{Артикль:common.the},
    to:{Предлог:'к, до, в',Частица:'показатель инфинитива'},
    up:{Наречие:'вверх, наверху',Предлог:'вверх по, вдоль',Частица:'в составе фразового глагола может указывать на завершение'}
  };
  const phrases=new Map(Object.entries({
    'break the ice':'растопить лёд, разрядить обстановку','spill the beans':'выдать секрет',
    'a piece of cake':'проще простого, пустяковое дело','under the weather':'неважно себя чувствовать',
    'hit the road':'отправиться в путь','once in a blue moon':'крайне редко','the red book':'красная книга',
    'look forward to':'с нетерпением ждать','get along with':'ладить с кем-либо','give up':'сдаться, отказаться',
    'take care of':'позаботиться о','on the other hand':'с другой стороны','by the way':'кстати'
  }));
  for(const rows of Object.values(window.LexiconPhrases||{}))for(const [en,ru] of rows)phrases.set(norm(en),ru);
  const popup=document.createElement('dialog');
  popup.className='word-details';
  popup.innerHTML='<header><strong lang="en"></strong><button type="button" aria-label="Закрыть">×</button></header><dl></dl>';
  popup.querySelector('button').onclick=()=>popup.close();
  popup.onclick=e=>{if(e.target===popup)popup.close()};
  document.body.append(popup);
  function load(){
    return loading ||= new Promise(resolve=>{
      const script=document.createElement('script');
      script.src=source;
      script.onload=script.onerror=()=>resolve();
      document.head.append(script);
    });
  }
  function lookup(text,full=false){
    const [word,...rest]=text.split(' ');
    const forms=[word,Object.hasOwn(irregular,word)?irregular[word]:null];
    if(/(ies|ied)$/.test(word))forms.push(word.slice(0,-3)+'y');
    if(full&&Object.hasOwn(common,word)&&!Object.hasOwn(curated,word)&&!['work','time','will','have','do','out','up','be','like','right'].includes(word)){
      const part=['i','we','he','it','they','she','me','him','them','you','us'].includes(word)?'Местоимение':
        ['in','at','from','by','of','with','for','on'].includes(word)?'Предлог':
        ['but','and','or'].includes(word)?'Союз':
        ['am','is','are','was','were','been','does','did','has','had'].includes(word)?'Глагол':'Значение';
      return {[part]:common[word]};
    }
    const stem=word.replace(/(ing|ed|es|s|'s)$/,'');
    if(stem!==word)forms.push(word.replace(/s$/,''),stem,stem+'e',stem.replace(/(.)\1$/,'$1'));
    for(const form of forms.filter(Boolean)){
      const term=[form,...rest].join(' ');
      const entry=Object.hasOwn(curated,term)?curated[term]:Object.hasOwn(window.ExerciseGlossary||{},term)?window.ExerciseGlossary[term]:null;
      if(full&&entry){
        if(form===word&&Object.hasOwn(common,word)&&!Object.hasOwn(curated,word)){
          return {Значение:common[word],...entry};
        }
        return entry;
      }
      if(!full&&local.has(term))return local.get(term);
      if(entry)return Object.values(entry).join(' · ');
      if(full&&local.has(term))return {Значение:local.get(term)};
    }
  }
  const hide=()=>{clearTimeout(timer);serial++;last='';tip.hidden=true};
  function aligned(target,key){
    const base=target.closest('[lang=en],.pv-pair>b,.en,.dialogue-bubble')||target;
    const clean=t=>norm(t).replace(/[.?!,]+$/,'').replace(/\s+/g,' ');
    const pair=base.closest('.pv-pair,.md1-example,.study-example,.lv-example,.personal-example,.aux-example,.pv-conversation>div,[class$="-example"]');
    const other=base.nextElementSibling;
    if(base.parentElement?.matches('.mg-grid article')&&clean(base.textContent)===key&&other?.lang==='ru')return other.textContent;
    if(clean(base.textContent)===key){
      const ru=other?.matches('[lang=ru],.aux-ru,.ru,.translation,.pv-pair>div')?other:pair?.querySelector('[lang=ru]');
      if(ru&&/[а-яё]/i.test(ru.textContent))return ru.textContent.trim();
    }
    const marked=target.closest('mark');
    if(marked&&clean(marked.textContent)===key&&pair?.querySelectorAll('[lang=ru] mark').length===1)return pair.querySelector('[lang=ru] mark').textContent;
    return phrases.get(key)||local.get(key);
  }
  // A Blob also works when the downloaded course is opened via file://.
  function phraseWorker(){
    // Download model weights once. Inference stays inside the browser.
    let pipelinePromise;
    async function setup(){
      const {env,pipeline}=await import('https://cdn.jsdelivr.net/npm/@xenova/transformers@2.17.2/dist/transformers.min.js');
      env.allowLocalModels=false;
      env.backends.onnx.wasm.numThreads=1;
      env.backends.onnx.wasm.wasmPaths='https://cdn.jsdelivr.net/npm/@xenova/transformers@2.17.2/dist/';
      env.useBrowserCache=typeof caches!=='undefined';
      const progress_callback=event=>{
        if(event.status!=='progress'||!event.total||!event.file.endsWith('.onnx'))return;
        const percent=Math.floor(event.loaded/event.total*100);
        const part=event.file.includes('encoder')?1:2;
        if(percent!==progress[part]){
          progress[part]=percent;
          self.postMessage({id:latest,percent,part});
        }
      };
      return pipeline('translation','Xenova/opus-mt-en-ru',{quantized:true,progress_callback});
    }
    let latest;
    const progress={};
    self.onmessage=async({data:{id,text}})=>{
      latest=id;
      try{
        pipelinePromise ||= setup();
        const translate=await pipelinePromise;
        if(latest!==id)return;
        const [result]=await translate(text,{max_new_tokens:220});
        self.postMessage({id,translation:result.translation_text});
      }catch{
        pipelinePromise=null;
        self.postMessage({id,translation:''});
      }
    };
  }
  function createWorker(){
    const url=URL.createObjectURL(new Blob(['('+phraseWorker.toString()+')()'],{type:'text/javascript'}));
    const instance=new Worker(url,{type:'module'});
    URL.revokeObjectURL(url);
    return instance;
  }
  let worker;
  function paint(text,result,rect,target){
    label.textContent=text;translation.textContent=result;
    (target.closest('dialog[open]')||document.body).append(tip);
    tip.hidden=false;
    const x=Math.min(innerWidth-tip.offsetWidth-8,rect.left+(rect.width-tip.offsetWidth)/2);
    tip.style.left=Math.max(8,x)+'px';
    tip.style.top=Math.max(6,rect.top>tip.offsetHeight+12?rect.top-tip.offsetHeight-8:Math.min(innerHeight-tip.offsetHeight-6,rect.bottom+8))+'px';
  }
  async function show(text,rect,target,selection=false){
    const key=norm(text).replace(/[.?!,]+$/,''),ticket=++serial;
    const phrase=selection&&/\s/.test(key);
    let result=phrase?aligned(target,key):local.get(key);
    if(!result&&!phrase){await load();result=lookup(key)}
    if(ticket!==serial||!target.isConnected)return;
    if(result)return paint(text,result,rect,target);
    if(!phrase)return paint(text,'Нет в локальном словаре',rect,target);
    paint(text,'Перевожу фразу…',rect,target);
    if(window.Translator){
      try{
        const opts={sourceLanguage:'en',targetLanguage:'ru'};
        if(await Translator.availability(opts)==='available'){
          translator ||= Translator.create(opts);
          result=await (await translator).translate(text);
        }
      }catch{}
    }
    if(ticket!==serial)return;
    const finish=value=>{
      if(ticket!==serial||!target.isConnected)return;
      if(value)phrases.set(key,value);
      paint(text,value||'Не удалось загрузить переводчик. Проверьте подключение к интернету.',rect,target);
    };
    if(result)return finish(result);
    try{
      if(!worker)paint(text,'Загружаю модель перевода для браузера…',rect,target);
      worker ||= createWorker();
      worker.onmessage=({data})=>{
        if(data.id!==ticket||ticket!==serial)return;
        if(data.part){
          paint(text,'Загрузка модели · файл '+data.part+' из 2 · '+data.percent+'%',rect,target);
        }else finish(data.translation);
      };
      worker.onerror=()=>{worker?.terminate();worker=null;finish('')};
      worker.postMessage({id:ticket,text});
    }catch{finish('')}
  }
  function eligible(target){return target?.closest(scope)&&!target.closest(skip)}
  function hit(event){
    const {clientX:x,clientY:y,target}=event;
    if(!eligible(target))return;
    const pos=document.caretPositionFromPoint?.(x,y),range=pos?null:document.caretRangeFromPoint?.(x,y);
    const node=pos?.offsetNode||range?.startContainer,offset=pos?.offset??range?.startOffset;
    if(node?.nodeType!==3||!target.contains(node))return;
    for(const match of node.data.matchAll(/[A-Za-z]+(?:[’'-][A-Za-z]+)*/g)){
      const end=match.index+match[0].length;
      if(offset<match.index||offset>end)continue;
      const r=document.createRange();r.setStart(node,match.index);r.setEnd(node,end);
      const rect=r.getBoundingClientRect();
      if(x<rect.left||x>rect.right||y<rect.top||y>rect.bottom)break;
      return {word:match[0],rect,target};
    }
  }
  document.addEventListener('pointermove',event=>{
    if(event.buttons||event.pointerType==='touch'||!getSelection().isCollapsed||popup.open)return;
    const entry=hit(event);
    if(!entry)return hide();
    const {word,rect,target}=entry;
    const id=word+rect.left+','+rect.top;
    if(last===id)return;
    hide();last=id;
    timer=setTimeout(()=>show(word,rect,target),180);
  });
  document.addEventListener('contextmenu',async event=>{
    const entry=hit(event);
    if(!entry)return;
    event.preventDefault();hide();
    popup.querySelector('strong').textContent=entry.word;
    const list=popup.querySelector('dl');
    list.textContent='Загрузка…';
    popup.showModal();
    await load();
    const meanings=lookup(norm(entry.word),true)||{Значение:'Нет в локальном словаре'};
    list.replaceChildren();
    for(const [part,value] of Object.entries(meanings)){
      const term=document.createElement('dt'),description=document.createElement('dd');
      term.textContent=classes[part]||part;description.textContent=value;
      list.append(term,description);
    }
  });
  document.addEventListener('selectionchange',()=>{
    const s=getSelection();hide();
    if(!s.rangeCount||s.isCollapsed)return;
    const target=s.anchorNode.nodeType===1?s.anchorNode:s.anchorNode.parentElement,text=s.toString().trim().replace(/\s+/g,' ');
    if(!eligible(target)||!/[a-z]/i.test(text)||/[а-яё]/i.test(text)||text.length>600)return;
    const rect=s.getRangeAt(0).getBoundingClientRect();
    timer=setTimeout(()=>show(text,rect,target,true),160);
  });
  document.addEventListener('scroll',hide,true);
  document.addEventListener('pointerdown',hide);
  document.addEventListener('keydown',e=>{if(e.key==='Escape')hide()});
  document.documentElement.addEventListener('mouseleave',hide);
})();
