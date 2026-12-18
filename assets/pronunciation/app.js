(() => {
  const section = document.querySelector('[data-section="pronunciation"]');
  const data = window.PronunciationStudy;
  if (!section || !data) return;
  const audioURL = new URL('american-english.mp3?v=3',document.currentScript.src);
  const recordings = window.PronunciationRecordings || {};
  const recordingBase = new URL('recordings/',document.currentScript.src);
  const tabs = {
    stress: ['Ударение и часть речи', 'В этих парах существительное и глагол пишутся одинаково. Выделенный слог показывает, куда падает ударение в каждом варианте.'],
    silent: ['Немая первая буква', 'При чтении пропускайте выделенную первую букву. Knight и night звучат одинаково. В knight немая первая k, а в night начальная n произносится. Русская подсказка передаёт звучание приблизительно.'],
    ed: ['Произношение -ed', 'После глухого согласного окончание звучит как /t/, после звонкого звука — как /d/. После /t/ или /d/ появляется отдельный слог /ɪd/. Слушайте последний звук основы.'],
  };
  const labels = {
    kn:'kn → /n/', wr:'wr → /r/', h:'Немая h', gn:'gn → /n/', pn:'pn → /n/',
    ps:'ps → /s/', pt:'pt → /t/', wh:'wh → /h/', mn:'mn → /n/', t:'Окончание /t/', d:'Окончание /d/', id:'Окончание /ɪd/',
  };
  const escape = value => String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const normalize = value => value.toLocaleLowerCase().replace(/ё/g,'е');
  const levels = ['A1','A2','B1','B2','C1','C2'];
  let active = 'stress';
  section.innerHTML = `<header class="pron-title"><h3>Произношение</h3><p>Американский английский</p></header>
    <div class="pron-tabs" role="tablist" aria-label="Темы произношения">${Object.entries(tabs).map(([id,[label]],i)=>
      `<button type="button" role="tab" id="pron-tab-${id}" data-pron-tab="${id}" aria-controls="pron-content" aria-selected="${i===0}" tabindex="${i===0?0:-1}">${label}</button>`).join('')}</div>
    <p class="pron-guide"></p>
    <div class="pron-filters"><label>Поиск <input type="search" placeholder="Слово или перевод"></label>
    <label class="pron-group-filter" hidden>Группа <select aria-label="Группа произношения"></select></label>
    <label>Уровень <select data-pron-level aria-label="Уровень произношения"><option value="">Все уровни</option>${levels.map(l=>`<option>${l}</option>`).join('')}</select></label></div>
    <p class="pron-count" role="status"></p><p class="pron-audio-status" role="status"></p>
    <div id="pron-content" role="tabpanel"></div>`;
  const content = section.querySelector('#pron-content');
  const query = section.querySelector('input');
  const level = section.querySelector('[data-pron-level]');
  const category = section.querySelector('.pron-group-filter select');
  const categoryChoice = new Map();
  const status = section.querySelector('.pron-audio-status');

  function audioButton(offset, label, file) {
    return `<button class="pron-play" type="button" data-pron-audio="${offset.join(',')}"${file?` data-pron-recording="${escape(file)}"`:''} aria-pressed="false" aria-label="${escape('Озвучить '+label)}" title="Озвучить">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9zM16 9a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12"/></svg></button>`;
  }

  function stressRow([word,band,first,last,noun,verb]) {
    const versions = [noun,verb].map(([ipa,ru,en,clip],i)=>{
      const type = i===0 ? 'существительное' : 'глагол';
      const recording = recordings[word]?.[i];
      const credits=recording?'<small class="pron-source"><a href="'+escape(recording[1])+
        '" target="_blank" rel="noopener">'+escape(recording[2]||'Wikimedia Commons')+'</a> · '+
        (recording[3].startsWith('https:')?'<a href="'+escape(recording[3])+'" target="_blank" rel="noopener">'+
          escape(recording[3].includes('/by-sa/')?'CC BY-SA '+recording[3].split('/').filter(Boolean).at(-1):'Лицензия')+'</a>':'общественное достояние')+(recording[0].endsWith('.mp3')?' · MP3 Wikimedia':'')+'</small>':
        '<a class="pron-source" href="https://dictionary.cambridge.org/dictionary/english/'+encodeURIComponent(word)+
          '" target="_blank" rel="noopener">Аудио в словаре</a>';

      const spelling = i===0?`<mark>${escape(first)}</mark>${escape(last)}`:`${escape(first)}<mark>${escape(last)}</mark>`;
      return `<section class="pron-reading"><p class="pron-role">${type}</p>
        <div class="pron-wordline"><strong lang="en">${spelling}</strong>${audioButton(clip,word+' · '+type,recording?.[0])}</div>
        <p class="pron-ipa">/${escape(ipa)}/</p><p lang="ru">${escape(ru)}</p><p lang="en">${escape(en)}</p>${credits}</section>`;
    });
    return `<article class="pron-card" aria-label="${escape(word)}"><div class="pron-level">${band}</div><div class="pron-readings">${versions.join('')}</div></article>`;
  }

  function wordRow([,word,ru,hint,ipa,band,clip]) {
    const spelling=active==='silent'?`<mark class="pron-mute">${escape(word[0])}</mark>${escape(word.slice(1))}`:
      `${escape(word.slice(0,-2))}<mark>${escape(word.slice(-2))}</mark>`;
    return `<li class="pron-word"><div class="pron-wordline"><strong lang="en">${spelling}</strong></div><span class="pron-ipa" title="${escape(hint)}">/${escape(ipa)}/</span><span class="pron-meaning" lang="ru">${escape(ru)}</span><span class="pron-level">${band}</span>${audioButton(clip,word)}</li>`;
  }

  function render() {
    stopAudio();
    const text=normalize(query.value.trim());
    const rows=data[active].filter(row=>{
      const fields=active==='stress'?[row[0],row[4][1],row[5][1]]:row.slice(1,3);
      return (!text||fields.some(field=>normalize(field).includes(text)))&&(!level.value||row[active==='stress'?1:5]===level.value)&&(active==='stress'||!category.value||row[0]===category.value);
    });
    const kind=active==='stress'?'пар':'слов';
    section.querySelector('.pron-count').textContent=`Найдено: ${rows.length} из ${data[active].length} (${kind}). Уровни ориентировочные.`;
    if(!rows.length){content.innerHTML='<p>Совпадений нет.</p>';return;}
    if(active==='stress'){content.innerHTML=`<div class="pron-stress-grid">${rows.map(stressRow).join('')}</div>`;return;}
    const groups = new Map();
    for(const row of rows){
      if(!groups.has(row[0]))groups.set(row[0],[]);
      groups.get(row[0]).push(row);
    }
    content.innerHTML='<div class="pron-groups-grid">'+[...groups].map(([id,items])=>`<section class="pron-group"><h4>${labels[id]}</h4><ul>${items.map(wordRow).join('')}</ul></section>`).join('')+'</div>';
  }

  let context, buffer, source, recordingPlayer, playing, request=0;
  function stopAudio() {
    request++;
    if(recordingPlayer){recordingPlayer.pause();recordingPlayer=null;}
    if(source){source.onended=null;source.stop();source=null;}
    playing?.setAttribute('aria-pressed','false');
    playing=null;
    status.textContent='';
  }
  async function play(button) {
    const wasPlaying=playing===button;
    stopAudio();
    if(wasPlaying)return;
    const token=request;
    const [start,end]=button.dataset.pronAudio.split(',').map(Number);
    playing=button;
    button.setAttribute('aria-pressed','true');
    try{
      if(button.dataset.pronRecording){
        try {
          const player=new Audio(new URL(button.dataset.pronRecording,recordingBase));
          recordingPlayer=player;
          player.addEventListener('ended',()=>{if(token===request)stopAudio();},{once:true});
          await player.play();
          return;
        }catch {
          if(token!==request)return;
          recordingPlayer=null;
        }
      }
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      context ||= new AudioContext();
      await context.resume();
      buffer ||= fetch(audioURL).then(response=>{
        if(!response.ok)throw new Error('Audio unavailable');
        return response.arrayBuffer();
      }).then(bytes=>context.decodeAudioData(bytes)).catch(error=>{buffer=null;throw error;});
      const recording=await buffer;
      if(token!==request)return;
      source=context.createBufferSource();
      source.buffer=recording;
      source.connect(context.destination);
      source.onended=()=>{source=null;stopAudio();};
      source.start(0,start,end-start);
    }catch{
      if(token!==request)return;
      stopAudio();
      status.textContent='Не удалось воспроизвести запись. Попробуйте ещё раз.';
    }
  }

  function select(id, updateURL=false) {
    active=tabs[id]?id:'stress';
    section.querySelectorAll('[data-pron-tab]').forEach(button=>{
      const selected=button.dataset.pronTab===active;
      button.setAttribute('aria-selected',String(selected));
      button.tabIndex=selected?0:-1;
    });
    content.setAttribute('aria-labelledby','pron-tab-'+active);
    section.querySelector('.pron-guide').textContent=tabs[active][1];
    category.parentElement.hidden=active==='stress';
    const keys=active==='stress'?[]:[...new Set(data[active].map(row=>row[0]))];
    category.innerHTML='<option value="">Все группы</option>'+keys.map(key=>'<option value="'+key+'">'+labels[key]+'</option>').join('');
    category.value=categoryChoice.get(active)||'';
    if(updateURL)history.replaceState(null,'','#pronunciation/'+active);
    render();
  }
  section.addEventListener('click',event=>{
    const button=event.target.closest('button');
    if(button?.dataset.pronTab)select(button.dataset.pronTab,true);
    if(button?.dataset.pronAudio)play(button);
  });
  const tablist=section.querySelector('[role=tablist]');
  tablist.addEventListener('keydown',event=>{
    if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
    const buttons=[...tablist.children], at=buttons.indexOf(event.target);
    if(at<0)return;
    const next=event.key==='Home'?0:event.key==='End'?buttons.length-1:
      (at+(event.key==='ArrowRight'?1:-1)+buttons.length)%buttons.length;
    event.preventDefault();
    buttons[next].click();
    buttons[next].focus();
  });
  query.addEventListener('input',render);
  level.addEventListener('change',render);
  category.addEventListener('change',()=>{categoryChoice.set(active,category.value);render();});
  const mainTab=document.querySelector('[data-tab="pronunciation"]');
  mainTab.addEventListener('click',()=>history.replaceState(null,'','#pronunciation/'+active));
  document.querySelector('nav.tabs').addEventListener('click',event=>{
    const button=event.target.closest('[data-tab]');
    if(!button||button===mainTab)return;
    stopAudio();
    if(location.hash.startsWith('#pronunciation'))history.replaceState(null,'',location.pathname+location.search);
  });
  function deepLink(){
    const match=/^#pronunciation(?:\/(stress|silent|ed))?$/.exec(location.hash);
    if(!match)return;
    select(match[1]);
    mainTab.click();
  }
  select(active);
  deepLink();
  window.addEventListener('hashchange',deepLink);
})();
