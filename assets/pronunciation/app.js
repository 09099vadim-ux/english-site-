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
    numbers:['Цифры, числа и даты',''],
    sounds:['Буквы и звуки',''],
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
    const versions = [noun,verb].map(([ipa,ru,en,clip,translation],i)=>{
      const type = i===0 ? 'существительное' : 'глагол';
      const recording = recordings[word]?.[i];
      const spelling = i===0?`<mark>${escape(first)}</mark>${escape(last)}`:`${escape(first)}<mark>${escape(last)}</mark>`;
      return `<section class="pron-reading"><p class="pron-role">${type}</p>
        <div class="pron-wordline"><strong lang="en">${spelling}</strong>${audioButton(clip,word+' · '+type,recording?.[0])}</div>
        <p class="pron-ipa">/${escape(ipa)}/</p><p lang="ru">${escape(ru)}</p><p lang="en">${escape(en)}</p><p class="pron-translated" lang="ru">${escape(translation)}</p></section>`;
    });
    return `<article class="pron-card" aria-label="${escape(word)}"><div class="pron-level">${band}</div><div class="pron-readings">${versions.join('')}</div></article>`;
  }

  function wordRow([,word,ru,hint,ipa,band,clip]) {
    const spelling=active==='silent'?`<mark class="pron-mute">${escape(word[0])}</mark>${escape(word.slice(1))}`:
      `${escape(word.slice(0,-2))}<mark>${escape(word.slice(-2))}</mark>`;
    return `<li class="pron-word"><div class="pron-wordline"><strong lang="en">${spelling}</strong></div><span class="pron-ipa" title="${escape(hint)}">/${escape(ipa)}/</span><span class="pron-meaning" lang="ru">${escape(ru)}</span><span class="pron-level">${band}</span>${audioButton(clip,word)}</li>`;
  }

  const extra=window.PronunciationLessons;
  const topics={
    numbers:[['numbers','Числа'],['dates','Даты и годы']],
    sounds:[['consonants','CH · SH · ZH · S/SI · J · G · KH · CA'],['compare','W · V · WH · TH · F · PH'],['vowels','Две гласные рядом']]
  };
  const selected={numbers:'numbers',sounds:'consonants'};
  const guides={
    numbers:'При отдельном чтении 13–19 выделяйте последний слог и произносите конечный /n/. У десятков ударение падает на первый слог, а на конце слышно /i/. В связной речи ударение может сместиться. Слово twelve запоминайте целиком.',
    dates:'Годы часто делят на две пары цифр. В 1905 ноль читается oh /oʊ/, а в 1900 два нуля передают словом hundred. В 2001–2009 обычно говорят two thousand и единицы. В 2010-х и 2020-х возможны оба способа. Саму цифру 0 называют zero. В американской дате сначала называют месяц, потом день порядковым числительным. Начальные нули в 07/04 не читают.',
    consonants:'Слушайте звук в разных словах. В CH и SH две буквы обычно передают один согласный. ZH и KH встречаются преимущественно в именах и заимствованиях.',
    vowels:'Сравните разные чтения одного сочетания. Две соседние буквы могут обозначать один звук, скольжение между звуками или два разных слога.',
    compare:'Сравните, где проходит воздух и включается ли голос. Прослушайте пары west и vest, wine и vine, wet и vet. У TH есть глухой и звонкий варианты.'
  };
  function recording(text){
    const slug=text.toLowerCase().replace(/[^a-z]+/g,'-').replace(/^-|-$/g,'');
    return audioButton([0,0],text,'guide/'+slug+'.mp3');
  }
  function reading([num,word,ru,en,tr,tip],date=false){
    const split=word.endsWith('teen')?word.length-4:word.endsWith('ty')?({seventy:3,twenty:4}[word]||word.length-2):word.length;
    const spelling=date||!(num>=12&&num<=90&&typeof num==='number')?escape(word):num<12?escape(word):word.endsWith('teen')?word.slice(0,split)+'<mark>teen</mark>':'<mark>'+word.slice(0,split)+'</mark>'+word.slice(split);
    return '<section class="pron-reading"><p class="pron-index">'+escape(num)+'</p><div class="pron-wordline"><strong lang="en">'+spelling+'</strong>'+recording(word)+'</div><p class="pron-ipa">'+escape(date?tip:'/'+tip+'/')+'</p><p lang="ru">'+escape(ru)+'</p><div class="pron-sentence"><span lang="en">'+escape(en)+'</span>'+recording(en)+'</div><p class="pron-translated">'+escape(tr)+'</p></section>';
  }
  const palette=['#307bd3','#c44b81','#008975','#9361c5','#ba5a23','#287f9e','#718327','#ac4760','#5263c8','#138578','#a047a2','#95701a'];
  const groupSelection={consonants:new Set(),compare:new Set(),vowels:new Set()};
  const wordLine=word=>'<div class="pron-wordline"><strong lang="en">'+escape(word)+'</strong>'+recording(word)+'</div>';
  const more=document.createElement('dialog');
  more.className='pron-dialog';
  more.setAttribute('aria-labelledby','pron-dialog-title');
  section.append(more);
  more.addEventListener('close',stopAudio);
  more.addEventListener('click',e=>{if(e.target===more||e.target.closest('[data-dismiss]'))more.close()});
  function showMore(button){
    const [index,variant]=button.dataset.more.split(',').map(Number);
    const [group,,readings]=extra[selected.sounds][index];
    const ipa=readings[variant][0];
    const items=extra.more[group][variant].split('|').map(pair=>{
      const cut=pair.search(/ [А-Яа-яЁё«]/);
      return '<li>'+wordLine(pair.slice(0,cut))+'<p>'+escape(pair.slice(cut+1))+'</p></li>';
    });
    stopAudio();
    more.style.setProperty('--group',palette[index]);
    more.innerHTML='<div><header><h4 id="pron-dialog-title">'+escape(group+' · '+ipa)+'</h4><button type="button" data-dismiss aria-label="Закрыть">×</button></header><ul>'+items.join('')+'</ul></div>';
    more.showModal();
  }
  function renderExtra(text){
    const key=selected[active], date=key==='dates';
    const match=row=>!text||row.some(field=>normalize(String(field)).includes(text));
    const header='<div class="pron-tabs pron-sub">'+topics[active].map(([id,name])=>'<button type="button" aria-pressed="'+(key===id)+'" data-pron-sub="'+id+'">'+name+'</button>').join('')+'</div><p class="pron-caption">'+guides[key]+'</p>';
    let total=0,html='';
    if(active==='numbers'){
      if(date){
        const list=extra.dates.filter(match);
        total=list.length;
        const groups=[...new Set(list.map(row=>row[6]))];
        html=groups.map(name=>'<h4 class="pron-heading">'+name+'</h4><div class="pron-dates">'+list.filter(row=>row[6]===name).map(row=>reading(row,true)).join('')+'</div>').join('');
      }else{
        const pairs=[];
        for(let i=0;i<extra.numbers.length;i+=2){
          const pair=extra.numbers.slice(i,i+2);
          if(pair.some(match))pairs.push(pair);
        }
        const basics=extra.digits.filter(match),values=extra.values.filter(match);
        total=pairs.length*2+basics.length+values.length;
        if(pairs.length)html='<div class="pron-pairs"><h4>12 и числа на -teen</h4><h4>Десятки на -ty</h4>'+pairs.flat().map(row=>reading(row)).join('')+'</div>';
        if(basics.length)html+='<h4 class="pron-heading">Цифры и числа от 0 до 11</h4><div class="pron-dates">'+basics.map(row=>reading(row)).join('')+'</div>';
        if(values.length)html+='<h4 class="pron-heading">Составные числа, дроби и проценты</h4><div class="pron-dates">'+values.map(row=>reading(row)).join('')+'</div>';
      }
    }else{
      const chosen=groupSelection[key];
      const groups=extra[key].map(([group,rule,readings],index)=>{
        if(chosen.size&&!chosen.has(index))return '';
        const columns=readings.map(([ipa,tip,words],variant)=>{
          const visible=match([group,rule,ipa,tip])?words:words.filter(match);
          if(!visible.length)return '';
          total+=visible.length;
          const items=visible.map(([word,ru,sound,hint])=>
            '<li>'+wordLine(word)+'<div class="pron-transcription"><span class="pron-ipa">/'+escape(sound)+'/</span> <span class="pron-rus">≈ '+escape(hint)+'</span></div><p>'+escape(ru)+'</p></li>');
          const silent=ipa==='∅';
          const sound=ipa.replace(/[/.]/g,'').replace('r','ɹ');
          const listen=silent?recording(words[0][0]):audioButton([0,0],'звук '+ipa,'sounds/'+sound+'.mp3');
          return '<section class="pron-variant"><header><div class="pron-wordline"><b>'+(silent?'∅ · '+escape(words[0][0]):escape(ipa))+'</b>'+listen+'</div><p>'+escape(tip)+'</p></header>'+
            '<ul>'+items.join('')+'</ul><button class="pron-more" type="button" aria-haspopup="dialog" data-more="'+index+','+variant+'">Ещё примеры</button></section>';
        }).filter(Boolean);
        if(!columns.length)return '';
        return '<article class="pron-letter" style="--group:'+palette[index]+'"><h4>'+escape(group)+'</h4><p>'+escape(rule)+'</p><div class="pron-variants">'+columns.join('')+'</div></article>';
      }).filter(Boolean);
      html='<div class="pron-tabs pron-picker" role="group" aria-label="Показывать группы">'+
        ['Все',...extra[key].map(row=>row[0])].map((name,i)=>'<button type="button" data-letter="'+(i-1)+'" style="--group:'+(palette[i-1]||'var(--pron-accent)')+'" aria-pressed="'+(i?chosen.has(i-1):!chosen.size)+'">'+escape(name)+'</button>').join('')+'</div>'+
        (total?'<div class="pron-columns" data-count="'+groups.length+'">'+groups.join('')+'</div>':'<p class="pron-caption">Совпадений нет.</p>');
    }
    section.querySelector('.pron-count').textContent=text?'Показано — '+total:'';
    const note=active==='sounds'?'<p class="pron-key">≈ Приблизительно русскими буквами. Ударение отмечено знаком ´, удвоенная гласная подсказывает долготу. Точное звучание слушайте по кнопке рядом со словом.</p>':'';
    content.innerHTML=header+note+(html?html:'<p class="pron-caption">Совпадений нет.</p>');
  }

  function render() {
    stopAudio();
    const text=normalize(query.value.trim());
    if(topics[active])return renderExtra(text);
    const rows=data[active].filter(row=>{
      const fields=active==='stress'?[row[0],row[4][1],row[5][1]]:row.slice(1,3);
      return (!text||fields.some(field=>normalize(field).includes(text)))&&(!level.value||row[active==='stress'?1:5]===level.value)&&(active==='stress'||!category.value||row[0]===category.value);
    });
    const kind=active==='stress'?'пар':'слов';
    section.querySelector('.pron-count').textContent=`Найдено: ${rows.length} из ${data[active].length} (${kind}). Уровни ориентировочные.`;
    if(!rows.length){content.innerHTML='<p>Совпадений нет.</p>';return;}
    if(active==='stress'){content.innerHTML=`<div class="pron-stress-grid">${rows.map(stressRow).join('')}</div><details><summary>Авторы и лицензии аудио</summary>${rows.map(([word])=>(recordings[word]||[]).map(r=>r?'<p>'+escape([word,r[2],r[1],r[3]].join(' · '))+'</p>':'').join('')).join('')}</details>`;return;}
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
          const player=new Audio(new URL(button.dataset.pronRecording+'?v=us2',recordingBase));
          recordingPlayer=player;
          player.addEventListener('ended',()=>{if(token===request)stopAudio();},{once:true});
          await player.play();
          return;
        }catch {
          if(token!==request)return;
          recordingPlayer=null;
          if(end===0)throw new Error('Missing guide recording');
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

  const route=()=> '#pronunciation/'+active+(topics[active]&&active!==selected[active]?'/'+selected[active]:'');
  function select(id, updateURL=false) {
    active=tabs[id]?id:'stress';
    section.querySelectorAll('[data-pron-tab]').forEach(button=>{
      const selected=button.dataset.pronTab===active;
      button.setAttribute('aria-selected',String(selected));
      button.tabIndex=selected?0:-1;
    });
    content.setAttribute('aria-labelledby','pron-tab-'+active);
    section.querySelector('.pron-guide').textContent=tabs[active][1];
    level.parentElement.hidden=!!topics[active];
    category.parentElement.hidden=!!topics[active]||active==='stress';
    const keys=topics[active]||active==='stress'?[]:[...new Set(data[active].map(row=>row[0]))];
    category.innerHTML='<option value="">Все группы</option>'+keys.map(key=>'<option value="'+key+'">'+labels[key]+'</option>').join('');
    category.value=categoryChoice.get(active)||'';
    if(updateURL)history.replaceState(null,'',route());
    render();
  }
  section.addEventListener('click',event=>{
    const button=event.target.closest('button');
    if(button?.hasAttribute('data-letter')){
      const index=Number(button.dataset.letter),chosen=groupSelection[selected.sounds];
      if(index===-1)chosen.clear();
      else if(chosen.has(index))chosen.delete(index);
      else chosen.add(index);
      if(chosen.size===extra[selected.sounds].length)chosen.clear();
      render();
      content.querySelector('[data-letter="'+index+'"]').focus({preventScroll:true});
    }
    if(button?.dataset.more)showMore(button);
    if(button?.dataset.pronTab){query.value='';select(button.dataset.pronTab,true)}
    if(button?.dataset.pronSub){
      const id=button.dataset.pronSub;
      selected[active]=id;
      query.value='';
      render();
      content.querySelector('[data-pron-sub="'+id+'"]').focus({preventScroll:true});
      history.replaceState(null,'','#pronunciation/'+active+'/'+id);
    }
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
  mainTab.addEventListener('click',()=>history.replaceState(null,'',route()));
  document.querySelector('nav.tabs').addEventListener('click',event=>{
    const button=event.target.closest('[data-tab]');
    if(!button||button===mainTab)return;
    stopAudio();
    if(location.hash.startsWith('#pronunciation'))history.replaceState(null,'',location.pathname+location.search);
  });
  function deepLink(){
    const match=/^#pronunciation(?:\/(stress|silent|ed|numbers|sounds)(?:\/([a-z]+))?)?$/.exec(location.hash);
    if(!match)return;
    if(topics[match[1]])selected[match[1]]=topics[match[1]].find(([key])=>key===match[2])?.[0]||topics[match[1]][0][0];
    query.value='';
    select(match[1]);
    mainTab.click();
  }
  select(active);
  deepLink();
  window.addEventListener('hashchange',deepLink);
})();
