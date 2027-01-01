(() => {
  // Read only rendered text. Never send a selection, answer or note to a server.
  const source=new URL('glossary.js?v=1',document.currentScript.src);
  const scope='#pv-task,.pv-conversation,.dialogue-box,.cs-dialogue,[data-section=exercises],#lxTrainView,[class*="exercise"],[class*="practice"],[class*="quiz-"],[class*="dialogue"],[class*="-task"],[class*="-prompt"],[class*="-sentence"],[class*="ex-"],[lang=en]';
  const skip='input,textarea,select,script,style,[contenteditable=true],.personal-dialog,#tv-dictionary,.ct-heading,.personal-heading,.pron-dialog,.personal-tip,nav';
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
  const label=document.createElement('strong'),translation=document.createElement('div'),credit=document.createElement('small');
  credit.textContent='Словарные значения · OpenRussian.org · CC BY-SA 4.0';
  tip.append(label,translation,credit);
  function load(){
    return loading ||= new Promise(resolve=>{
      const script=document.createElement('script');
      script.src=source;
      script.onload=script.onerror=()=>resolve();
      document.head.append(script);
    });
  }
  function lookup(text){
    const [word,...rest]=text.split(' ');
    const forms=[word,irregular[word]];
    if(/(ies|ied)$/.test(word))forms.push(word.slice(0,-3)+'y');
    const stem=word.replace(/(ing|ed|es|s|'s)$/,'');
    if(stem!==word)forms.push(word.replace(/s$/,''),stem,stem+'e',stem.replace(/(.)\1$/,'$1'));
    for(const form of forms.filter(Boolean)){
      const term=[form,...rest].join(' ');
      if(local.has(term))return local.get(term);
      if(Object.hasOwn(window.ExerciseGlossary||{},term))return window.ExerciseGlossary[term];
    }
  }
  const hide=()=>{clearTimeout(timer);serial++;last='';tip.hidden=true};
  async function show(text,rect,target){
    const key=norm(text),ticket=++serial;
    if(!local.has(key))await load();
    let result=lookup(key);
    if(!result&&window.Translator){
      try{
        const opts={sourceLanguage:'en',targetLanguage:'ru'};
        if(await Translator.availability(opts)==='available'){
          translator ||= Translator.create(opts);
          result=await (await translator).translate(text);
        }
      }catch{}
    }
    if(ticket!==serial||!target.isConnected)return;
    const words=key.match(/[a-z'-]+/g)||[];
    if(!result&&words.length>1)result='По словам · '+words.map(w=>w+' — '+(lookup(w)||'нет в словаре')).join(' · ');
    label.textContent=text;
    translation.textContent=result||'Нет в локальном словаре';
    credit.hidden=local.has(key);
    (target.closest('dialog[open]')||document.body).append(tip);
    tip.hidden=false;
    const x=Math.min(innerWidth-tip.offsetWidth-8,rect.left+(rect.width-tip.offsetWidth)/2);
    tip.style.left=Math.max(8,x)+'px';
    tip.style.top=Math.max(6,rect.top>tip.offsetHeight+12?rect.top-tip.offsetHeight-8:Math.min(innerHeight-tip.offsetHeight-6,rect.bottom+8))+'px';
  }
  function eligible(target){return target?.closest(scope)&&!target.closest(skip)}
  document.addEventListener('pointermove',event=>{
    if(event.buttons||event.pointerType==='touch'||!getSelection().isCollapsed)return;
    const {clientX:x,clientY:y,target}=event;
    if(!eligible(target))return hide();
    const pos=document.caretPositionFromPoint?.(x,y),range=pos?null:document.caretRangeFromPoint?.(x,y);
    const node=pos?.offsetNode||range?.startContainer,offset=pos?.offset??range?.startOffset;
    if(node?.nodeType!==3||!target.contains(node))return hide();
    for(const match of node.data.matchAll(/[A-Za-z]+(?:[’'-][A-Za-z]+)*/g)){
      const end=match.index+match[0].length;
      if(offset<match.index||offset>end)continue;
      const r=document.createRange();r.setStart(node,match.index);r.setEnd(node,end);
      const rect=r.getBoundingClientRect();
      if(x<rect.left||x>rect.right||y<rect.top||y>rect.bottom)break;
      const id=match[0]+rect.left+','+rect.top;
      if(last===id)return;
      hide();last=id;
      timer=setTimeout(()=>show(match[0],rect,target),180);return;
    }
    hide();
  });
  document.addEventListener('selectionchange',()=>{
    const s=getSelection();hide();
    if(!s.rangeCount||s.isCollapsed)return;
    const target=s.anchorNode.parentElement,text=s.toString().trim().replace(/\s+/g,' ');
    if(!eligible(target)||!/[a-z]/i.test(text)||/[а-яё]/i.test(text)||text.length>180)return;
    const rect=s.getRangeAt(0).getBoundingClientRect();
    timer=setTimeout(()=>show(text.replace(/[.?!,]+$/,''),rect,target),160);
  });
  document.addEventListener('scroll',hide,true);
  document.addEventListener('pointerdown',hide);
  document.addEventListener('keydown',e=>{if(e.key==='Escape')hide()});
  document.documentElement.addEventListener('mouseleave',hide);
})();
