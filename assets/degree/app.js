(() => {
  const audioURL=new URL('american-english.mp3?v=1',document.currentScript.src);
  const quantityWords=new Set([...window.QuantityStudy.entries.map(row=>row[1]),'a little time']);
  let narration,audioContext,audioBuffer,audioPlayer,audioButton,playRequest=0;
  async function playWord(button) {
    const turn=++playRequest,old=audioButton;
    if(narration){speechSynthesis.cancel();narration=null;}
    if(audioPlayer){audioPlayer.onended=null;if(audioPlayer instanceof Audio)audioPlayer.pause();else audioPlayer.stop();audioPlayer=null;}
    old?.setAttribute('aria-pressed','false');
    audioButton=null;
    if(old===button)return;
    const word=button.dataset.studySpeak;
    if(quantityWords.has(word)){
      const filename=word.toLowerCase().replace(/[^a-z]+/g,'-');
      const player=new Audio(new URL('quantity-audio/'+filename+'.mp3',audioURL));
      audioPlayer=player;
      audioButton=button;
      button.setAttribute('aria-pressed','true');
      player.onended=()=>{
        if(turn!==playRequest)return;
        button.setAttribute('aria-pressed','false');
        audioButton=audioPlayer=null;
      };
      try{await player.play();return;}catch{
        if(turn!==playRequest)return;
        player.onended();
      }
    }
    const clip=window.SemanticAudio?.[word];
    if(!clip){
      if(!window.speechSynthesis)return;
      narration=new SpeechSynthesisUtterance(button.dataset.studySpeak.replace('…',''));
      narration.lang='en-US';
      audioButton=button;
      button.setAttribute('aria-pressed','true');
      narration.onend=narration.onerror=()=>{
        if(turn===playRequest){button.setAttribute('aria-pressed','false');audioButton=narration=null;}
      };
      speechSynthesis.speak(narration);
      return;
    }
    audioButton=button;
    button.setAttribute('aria-pressed','true');
    try{
      audioContext ||= new AudioContext();
      await audioContext.resume();
      audioBuffer ||= fetch(audioURL).then(response=>{
        if(!response.ok)throw new Error('Audio unavailable');
        return response.arrayBuffer();
      }).then(bytes=>audioContext.decodeAudioData(bytes)).catch(error=>{audioBuffer=null;throw error;});
      const recording=await audioBuffer;
      if(turn!==playRequest)return;
      const source=audioContext.createBufferSource();
      audioPlayer=source;
      source.buffer=recording;
      source.connect(audioContext.destination);
      source.onended=()=>{if(turn===playRequest){button.setAttribute('aria-pressed','false');audioButton=null;audioPlayer=null;}};
      source.start(0,...clip);
    }catch{
      if(turn!==playRequest)return;
      button.setAttribute('aria-pressed','false');audioButton=null;
      const status=button.closest('.study-topic')?.querySelector('.study-audio-status');
      if(status)status.textContent='Не удалось воспроизвести запись. Попробуйте ещё раз.';
    }
  }
  const datasets = [
    ['degree','Степень',window.DegreeStudy],
    ['certainty','Вероятность и уверенность',window.CertaintyStudy],
    ['means','Способ и инструмент',window.MeansStudy],
    ['frequency','Частота',window.FrequencyStudy],
    ['similarity','Сходство и различия',window.SimilarityStudy],
    ['quantity','Количество',window.QuantityStudy],
    ['scale','Общая шкала',window.ScaleStudy]
  ];
  const modules = new Map();
  const esc = value => String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const norm = value => value.toLocaleLowerCase().replace(/ё/g,'е');
  const example = (en,ru) => '<div class="study-example"><p lang="en">'+esc(en)+'</p><p lang="ru">'+esc(ru)+'</p></div>';

  for (const [id,title,data] of datasets) {
    const root = document.querySelector('[data-study-catalog="'+id+'"]');
    if (!root || !data) continue;
    const groups = new Map(data.groups.map(([key,label,color])=>[key,{label,color}]));
    const all = [...groups.keys()].flatMap(key=>data.entries.filter(record=>record[0]===key));
    const previous=root.closest('details');
    const panel=document.createElement('section');
    panel.className='study-topic';
    panel.id='study-topic-'+id;
    panel.dataset.studyTopic=id;
    panel.setAttribute('role','tabpanel');
    panel.setAttribute('aria-labelledby','study-topic-tab-'+id);
    panel.append(...root.parentElement.children);
    previous.replaceWith(panel);
    const records = new Map(all.map(record=>[record[1],record]));
    const hasLevels = all.some(record=>record[6]), views = new Map();
    const defaultView = 'cards';
    const tint = key => ' style="--study-group-accent:'+groups.get(key).color+'"';
    const families=id==='means'?[
      ['transport','Транспорт и связь',['public','private','route']],
      ['instrument','Инструмент и приём',['tools','process','help']],
      ['labels','Слова-ярлыки',['how','way','method','means','tool']]
    ]:[];
    const storageKey='english-site:semantic-bookmarks:'+id;
    let saved=new Set();
    try{
      const names=JSON.parse(localStorage.getItem(storageKey)||'[]');
      if(Array.isArray(names))saved=new Set(names.filter(name=>records.has(name)));
    }catch{}
    let group = 'all', opener, outside=false, bookmarkView=false;
    const modalHistory=[];
    function wordLink(word){
      return '<a class="study-word-link" lang="en" aria-haspopup="dialog" href="#'+id+'/word/'+encodeURIComponent(word)+'" data-study-word-link="'+esc(word)+'">'+esc(word)+'</a>';
    }
    function bookmarkButton(word){
      return '<button class="study-pin" type="button" data-study-pin="'+esc(word)+'" aria-pressed="'+saved.has(word)+
        '" aria-label="'+(saved.has(word)?'Убрать из закладок':'Добавить в закладки')+': '+esc(word)+'"><svg viewBox="0 0 16 19" width="16" height="19" aria-hidden="true"><path d="M3 2h10v15l-5-3-5 3z"/></svg></button>';
    }

    function tabs(where,names,selected,label) {
      const panel=id+(where==='compare'?'-compare-body':where==='family'?'-subgroups':'-content');
      return '<div class="study-tabs" role="tablist" aria-label="'+esc(label)+'">'+names.map(([key,title])=>
        '<button type="button" role="tab" data-study-'+where+'="'+esc(key)+'" id="'+id+'-'+where+'-'+esc(key)+'" aria-controls="'+panel+
        '" aria-selected="'+(key===selected)+'" tabindex="'+(key===selected?0:-1)+'"'+(where==='group'&&groups.has(key)?tint(key):'')+'>'+esc(title)+'</button>').join('')+'</div>';
    }

    root.innerHTML = (families.length?'<div class="study-families"></div><div id="'+id+'-subgroups"></div>':tabs('group',[...data.groups,['all','Общий список']],'all','Тематические группы'))+
      '<div class="study-toolbar"><div class="study-controls"></div><button type="button" data-study-bookmarks aria-pressed="false">Закладки</button></div>'+
      (hasLevels?'<div class="study-filters"><label>Поиск <input type="search" placeholder="Слово или перевод"></label>'+
      '<label data-study-group-filter>Тема <select><option value="">Все темы</option>'+data.groups.map(([key,label])=>'<option value="'+esc(key)+'">'+esc(label)+'</option>').join('')+'</select></label>'+
      '<label>Уровень <select data-study-level><option value="">Все уровни</option>'+['A1','A2','B1','B2','C1','C2'].map(l=>'<option>'+l+'</option>').join('')+'</select></label>'+
      '<label>Порядок <select data-study-order><option value="groups">По группам</option><option value="alpha">По алфавиту</option></select></label></div>':'')+
      '<p class="study-audio-status" role="status"></p><p class="study-count" role="status"></p><div id="'+id+'-content" role="tabpanel"></div><dialog class="study-dialog" aria-labelledby="'+id+'-dialog-title"></dialog>';
    const controls=root.querySelector('.study-controls'), content=root.querySelector('#'+id+'-content'), dialog=root.querySelector('dialog');

    function related(word, kind) {
      const row = data.comparisons[kind]?.find(([words])=>words.includes(word));
      return row ? {words:row[0].filter(value=>value!==word&&records.has(value)).slice(0,3), note:row[1]} : {words:[],note:''};
    }
    function card(record,showGroup, comparison=false) {
      const [key,word,ru,note,en,translation,level,usage,error]=record;
      const anyComparison=['near','contrast'].some(kind=>related(word,kind).words.length);
      const audio='<button type="button" class="study-speak"'+(quantityWords.has(word)?' data-recorded':'')+' data-study-speak="'+esc(word)+'" aria-label="Озвучить '+esc(word)+'" aria-pressed="false">🔊</button>';
      return '<article class="study-card"'+tint(key)+'><header class="study-card-heading"><h5 lang="en">'+(comparison?wordLink(word):esc(word))+'</h5>'+audio+'</header><p class="study-meaning" lang="ru">'+esc(ru)+'</p>'+
        (showGroup?'<div class="study-badges"><span>'+esc(groups.get(key).label)+'</span></div>':'')+
        '<p class="study-note">'+esc(note)+'</p>'+example(en,translation)+
        (!comparison&&(usage?.length||anyComparison||error)?'<div class="study-actions">'+(usage?.length?'<button type="button" data-study-usage="'+esc(word)+'" aria-haspopup="dialog">С чем употребляется</button>':'')+
        (anyComparison?'<button type="button" data-study-open="'+esc(word)+'" aria-haspopup="dialog">Сравнение</button>':'')+
        (error?'<button type="button" data-study-error="'+esc(word)+'" aria-haspopup="dialog">Правильный и ошибочный варианты</button>':'')+'</div>':'')+
        (level||!comparison?'<footer class="study-card-footer">'+(level?'<span class="study-level" title="Ориентировочный уровень">'+esc(level)+'</span>':'')+(!comparison?bookmarkButton(word):'')+'</footer>':'')+'</article>';
    }
    function showError(word) {
      const row=records.get(word), [wrong,literal,detail]=row[8];
      dialog.innerHTML=header('Правильный и ошибочный варианты',word)+
        '<div class="study-error"><p class="study-wrong"><b aria-label="Неверно">✕</b> <span lang="en">'+esc(wrong)+'</span> <span lang="ru">('+esc(literal)+')</span></p>'+
        (detail?'<p class="study-wrong study-error-note">'+esc(detail)+'</p>':'')+
        '<p class="study-right"><b aria-label="Верно">✓</b> <span lang="en">'+esc(row[4])+'</span> <span lang="ru">('+esc(row[5])+')</span></p></div>';
    }
    function relationList(word,kind) {
      const {words} = related(word,kind);
      return words.length?'<ul>'+words.map(peer=>'<li>'+wordLink(peer)+' <span lang="ru">('+esc(records.get(peer)[2])+')</span></li>').join('')+'</ul>':'—';
    }
    function table(rows,showGroup) {
      return '<div class="study-table-wrap" tabindex="0" role="region" aria-label="Общая таблица"><table><thead><tr><th scope="col">Слово</th><th scope="col">Перевод</th><th scope="col">Пример и перевод</th><th scope="col">Когда употребляется</th><th scope="col">Возможна замена</th><th scope="col">Различия по употреблению</th></tr></thead><tbody>'+
        rows.map(([key,word,ru,note,en,translation,level])=>'<tr'+tint(key)+'><th scope="row">'+wordLink(word)+
        (showGroup||level?'<small>'+esc([showGroup?groups.get(key).label:'',level].filter(Boolean).join(' · '))+'</small>':'')+
        '</th><td lang="ru">'+esc(ru)+'</td><td>'+example(en,translation)+'</td><td>'+esc(note)+'</td><td>'+relationList(word,'near')+'</td><td>'+relationList(word,'contrast')+'</td></tr>').join('')+'</tbody></table></div>';
    }
    function render() {
      const display=views.get(group)||defaultView;
      if(families.length){
        const family=families.find(([key, ,keys])=>keys.includes(group)||key===group);
        root.querySelector('.study-families').innerHTML=tabs('family',[...families,['all','Общий список']],family?.[0]||'all','Тип способа');
        const subgroups=root.querySelector('#'+id+'-subgroups');
        subgroups.innerHTML=family&&family[0]!=='labels'?tabs('group',data.groups.filter(([key])=>family[2].includes(key)),group,'Подгруппы'):'';
        subgroups.hidden=!family||family[0]==='labels';
      }
      root.querySelectorAll('[data-study-group]').forEach(button=>{
        const on=button.dataset.studyGroup===group;
        button.setAttribute('aria-selected',String(on));button.tabIndex=on?0:-1;
      });
      const types=[['cards','Индивидуальные карточки'],['table','Общая таблица']];

      controls.innerHTML=tabs('view',types,display,'Вид материала');
      controls.hidden=bookmarkView;
      const bookmarks=root.querySelector('[data-study-bookmarks]');
      bookmarks.setAttribute('aria-pressed',String(bookmarkView));
      bookmarks.textContent='Закладки ('+saved.size+')';
      const filters=root.querySelector('.study-filters');
      if(filters)filters.hidden=bookmarkView;
      if(bookmarkView){
        content.setAttribute('aria-label','Закладки');
        content.removeAttribute('aria-labelledby');
        root.querySelector('.study-count').textContent='Сохранено: '+saved.size;
        content.innerHTML=saved.size?'<div class="study-grid">'+all.filter(record=>saved.has(record[1])).map(record=>card(record,true)).join('')+'</div>':
          '<p class="study-count">Закрепите слово кнопкой закладки на его карточке.</p>';
        return;
      }
      content.removeAttribute('aria-label');
      content.setAttribute('aria-labelledby',id+(families.length&&['all','labels'].includes(group)?'-family-':'-group-')+group+' '+id+'-view-'+display);
      const search=norm(root.querySelector('input[type="search"]')?.value.trim()||'');
      const level=root.querySelector('[data-study-level]')?.value;
      const themeSelector=root.querySelector('[data-study-group-filter]');
      if(themeSelector)themeSelector.hidden=group!=='all';
      const target=group==='all'?(themeSelector?.querySelector('select').value||''):group;
      const rows=all.filter(record=>(!target||record[0]===target||(target==='labels'&&families.find(([key])=>key==='labels')?.[2].includes(record[0])))&&(!level||record[6]===level)&&(!search||norm([record[1],record[2],record[4],record[5]].join(' ')).includes(search)));
      if(root.querySelector('[data-study-order]')?.value==='alpha')rows.sort((a,b)=>a[1].localeCompare(b[1],'en'));
      root.querySelector('.study-count').textContent='Показано '+rows.length+' из '+all.length+(hasLevels?' · Уровни ориентировочные':'');
      content.innerHTML=!rows.length?'<p>Совпадений нет.</p>':display==='table'?table(rows,group==='all'):
        '<div class="study-grid">'+rows.map(record=>card(record,group==='all'||id==='means')).join('')+'</div>';
    }
    function header(title,word) {
      return '<header class="study-modal-head">'+(modalHistory.length>1?'<button type="button" data-study-back aria-label="Назад">←</button>':'')+'<h4 id="'+id+'-dialog-title">'+title+' · <span lang="en">'+esc(word)+'</span></h4>'+
        '<button type="button" data-study-close aria-label="Закрыть">×</button></header>';
    }
    function showCompare(word,kind,focusTab) {
      const kinds=[['near','Возможна замена'],['contrast','Различия по употреблению']];
      const chosen=kind||(related(word,'near').words.length?'near':'contrast');
      const {words,note}=related(word,chosen);
      const primary=words.length===3;
      dialog.dataset.studyWord=word;
      dialog.innerHTML=header('Сравнение',word)+tabs('compare',kinds,chosen,'Вид сравнения')+
        '<div id="'+id+'-compare-body" role="tabpanel" aria-labelledby="'+id+'-compare-'+chosen+'">'+
        (primary?'<div class="study-primary">'+card(records.get(word),true,true)+'</div>':'')+
        '<div class="study-compare-grid" style="--study-columns:'+(primary?3:words.length+1)+'">'+(primary?words:[word,...words]).map(peer=>card(records.get(peer),true,true)).join('')+
        '</div><p class="study-contrast-note">'+esc(note||'Для этого выражения в подборке нет прямой замены с тем же смыслом.')+'</p>'+
        (words.length?'<div class="study-compare-check"><h5>Как проверить в контексте</h5><p>'+
        (chosen==='near'?'Сохраните смысл, форму и регистр исходной фразы. Сначала сравните примеры, затем проверьте, подходит ли другой вариант к тому же слову или дополнению.':
          'Сначала определите, что меняется при подстановке: сила оценки, степень уверенности, способ или грамматическая конструкция. Сверьте это с переводами примеров.')+
        '</p><p><b>Исходный пример.</b> <span lang="en">'+esc(records.get(word)[4])+'</span> <span lang="ru">('+esc(records.get(word)[5])+')</span></p></div>':'')+'</div>';
      if(focusTab)dialog.querySelector('[data-study-compare="'+chosen+'"]').focus();
    }
    function showUsage(word) {
      const record=records.get(word);
      dialog.innerHTML=header('С чем употребляется',word)+'<div class="study-usage-grid">'+record[7].map(([name,ru,en,translation])=>
        '<article class="study-card"'+tint(record[0])+'><h5 lang="en">'+esc(name)+'</h5><p lang="ru">'+esc(ru)+'</p>'+example(en,translation)+'</article>').join('')+'</div>';
    }
    function drawModal(focusTab=false){
      const view=modalHistory.at(-1);
      if(view.type==='compare')showCompare(view.word,view.kind,focusTab);
      else if(view.type==='usage')showUsage(view.word);
      else if(view.type==='error')showError(view.word);
      else dialog.innerHTML=header('Карточка',view.word)+card(records.get(view.word),true);
      if(!dialog.open)dialog.showModal();
      if(!focusTab)dialog.querySelector('[data-study-close]').focus();
    }
    function openModal(type,word,trigger){
      if(!records.has(word))return;
      if(!dialog.open){opener=trigger;modalHistory.length=0;}
      modalHistory.push({type,word});
      drawModal();
    }
    function choose(key) {
      bookmarkView=false;
      const labelKeys=families.find(([family])=>family==='labels')?.[2];
      group=(key==='labels'||labelKeys?.includes(key))?'labels':groups.has(key)?key:'all';
      render();
    }
    modules.set(id,{choose,root,panel,title,openWord:word=>openModal('word',word)});
    root.addEventListener('click',event=>{
      const link=event.target.closest('[data-study-word-link]');
      if(link){
        if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||event.button!==0)return;
        event.preventDefault();
        openModal('word',link.dataset.studyWordLink,link);
        return;
      }
      const b=event.target.closest('button');
      if(!b)return;
      if(b.dataset.studySpeak){playWord(b);return;}
      if(b.dataset.studyError){openModal('error',b.dataset.studyError,b);return;}
      if(b.hasAttribute('data-study-family')){
        choose(['all','labels'].includes(b.dataset.studyFamily)?b.dataset.studyFamily:families.find(([key])=>key===b.dataset.studyFamily)?.[2][0]);
        root.querySelector('[data-study-family="'+b.dataset.studyFamily+'"]').focus({preventScroll:true});
      }else if(b.hasAttribute('data-study-group')){
        choose(b.dataset.studyGroup);
        if(!b.isConnected)root.querySelector('[data-study-group="'+b.dataset.studyGroup+'"]').focus({preventScroll:true});
      }else if(b.hasAttribute('data-study-view')){
        views.set(group,b.dataset.studyView);render();
        controls.querySelector('[data-study-view="'+b.dataset.studyView+'"]').focus({preventScroll:true});
      }else if(b.hasAttribute('data-study-bookmarks')){
        bookmarkView=!bookmarkView;
        render();
      }else if(b.hasAttribute('data-study-pin')){
        const word=b.dataset.studyPin;
        if(saved.has(word))saved.delete(word);else saved.add(word);
        try{localStorage.setItem(storageKey,JSON.stringify([...saved]));}catch{}
        root.querySelector('[data-study-bookmarks]').textContent='Закладки ('+saved.size+')';
        for(const pin of root.querySelectorAll('[data-study-pin]')){
          if(pin.dataset.studyPin!==word)continue;
          pin.setAttribute('aria-pressed',String(saved.has(word)));
          pin.setAttribute('aria-label',(saved.has(word)?'Убрать из закладок':'Добавить в закладки')+': '+word);
        }
        if(bookmarkView){render();if(!b.isConnected)root.querySelector('[data-study-bookmarks]').focus();}
      }else if(b.dataset.studyOpen)openModal('compare',b.dataset.studyOpen,b);
      else if(b.dataset.studyUsage)openModal('usage',b.dataset.studyUsage,b);
      else if(b.dataset.studyCompare){
        modalHistory.at(-1).kind=b.dataset.studyCompare;
        drawModal(true);
      }else if(b.hasAttribute('data-study-back')){
        modalHistory.pop();
        drawModal();
      }else if(b.hasAttribute('data-study-close'))dialog.close();
    });
    function backdrop(event){
      const bounds=dialog.getBoundingClientRect();
      return event.target===dialog&&(event.clientX<bounds.left||event.clientX>bounds.right||event.clientY<bounds.top||event.clientY>bounds.bottom);
    }
    dialog.addEventListener('pointerdown',event=>{outside=backdrop(event);});
    dialog.addEventListener('click',event=>{if(outside&&backdrop(event))dialog.close();outside=false;});
    dialog.addEventListener('close',()=>{if(!dialog.open){modalHistory.length=0;opener?.focus({preventScroll:true});}});
    root.addEventListener('keydown',event=>{
      if(!event.target.matches('[role="tab"]')||!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
      const buttons=[...event.target.parentElement.children], at=buttons.indexOf(event.target);
      const index=event.key==='Home'?0:event.key==='End'?buttons.length-1:(at+(event.key==='ArrowRight'?1:-1)+buttons.length)%buttons.length;
      event.preventDefault();
      buttons[index].click();
      if(buttons[index].isConnected)buttons[index].focus();
    });
    root.querySelector('.study-filters')?.addEventListener('input',render);
    render();
  }

  const nav=document.createElement('div');
  nav.className='study-topic-tabs';
  nav.setAttribute('role','tablist');
  nav.setAttribute('aria-label','Смысловые категории');
  const first=modules.values().next().value;
  if(!first)return;
  first.panel.parentElement.prepend(nav,...[...modules.values()].map(item=>item.panel));
  const list=nav.parentElement;
  const legacy=[...list.querySelectorAll(':scope > details.mx-acc')];
  if(legacy.length){
    const archived=document.createElement('details');
    archived.className='study-archive';
    const summary=document.createElement('summary');
    summary.textContent='Другие смысловые категории';
    archived.append(summary,...legacy);
    list.append(archived);
  }
  for(const [id,module] of modules){
    const button=document.createElement('button');
    button.type='button';
    button.id='study-topic-tab-'+id;
    button.dataset.studyTopic=id;
    button.setAttribute('role','tab');
    button.setAttribute('aria-controls',module.panel.id);
    button.textContent=module.title;
    nav.append(button);
  }

  function showTopic(id,updateURL=false){
    for(const [key,module] of modules){
      const active=key===id;
      if(!active)module.root.querySelector('dialog[open]')?.close();
      module.panel.hidden=!active;
      const button=nav.querySelector('#study-topic-tab-'+key);
      button.tabIndex=active?0:-1;
      button.setAttribute('aria-selected',String(active));
    }
    if(updateURL)history.replaceState(null,'','#'+id);
  }
  nav.addEventListener('click',event=>{
    const button=event.target.closest('button[data-study-topic]');
    if(button)showTopic(button.dataset.studyTopic,true);
  });
  nav.addEventListener('keydown',event=>{
    if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
    const buttons=[...nav.children], index=buttons.indexOf(event.target);
    if(index<0)return;
    const next=event.key==='Home'?0:event.key==='End'?buttons.length-1:
      (index+(event.key==='ArrowRight'?1:-1)+buttons.length)%buttons.length;
    event.preventDefault();
    buttons[next].click();
    buttons[next].focus();
  });
  window.openStudyTopic = (id,term) => {
    const module=modules.get(id);
    if(!module)return null;
    showTopic(id);
    if(term){
      try{module.openWord(term);}catch{}
    }
    return module.panel;
  };
  function deepLink() {
    const match=/^#(degree|means|certainty|frequency|similarity|quantity|scale)(?:\/([a-z0-9-]+)(?:\/([^/]+))?)?$/.exec(location.hash);
    const module=match&&modules.get(match[1]);
    if(!module)return;
    document.querySelector('nav.tabs [data-tab="meaning"]')?.click();
    showTopic(match[1]);
    module.choose(match[2]);
    if(match[2]==='word'&&match[3]){
      try{module.openWord(decodeURIComponent(match[3]));}catch{}
    }
    module.panel.scrollIntoView({block:'start'});
  }
  showTopic(first.panel.dataset.studyTopic);
  deepLink();
  window.addEventListener('hashchange',deepLink);
})();
