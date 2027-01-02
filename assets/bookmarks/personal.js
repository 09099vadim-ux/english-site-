(() => {
  const store='english-site:personal-v1';
  const read=()=>{try{return JSON.parse(localStorage.getItem(store))||{groups:[],cards:{}}}catch{return {groups:[],cards:{}}}};
  let state=read();
  const el=(tag,cls,text)=>{
    const node=document.createElement(tag);
    node.className=cls;
    if(text)node.textContent=text;
    return node;
  };
  const button=(cls,label)=>{
    const node=el('button',cls,label);
    node.type='button';
    return node;
  };
  const editor=el('dialog','personal-dialog');
  editor.setAttribute('aria-labelledby','personal-title');
  editor.innerHTML=`<form>
    <header><h3 id="personal-title"></h3><button type="button" aria-label="Закрыть" data-close>×</button></header>
    <fieldset><legend>Мои группы</legend><div class="mg-checks"></div></fieldset>
    <label>Новая группа<input name="create" maxlength="60" placeholder="Например, для путешествий"></label>
    <fieldset><legend>Пример на карточке</legend>
     <label>Английское предложение<textarea name="english" lang="en" maxlength="800"></textarea></label>
     <label>Перевод<textarea name="russian" maxlength="800"></textarea></label>
    </fieldset>
    <label>Значок рядом со словом · 40 × 40<input type="file" accept="image/png,image/jpeg,image/webp,image/gif" name="picture"></label>
    <div><img width="40" height="40" hidden alt="Ваш значок"><button type="button" data-clear>Убрать значок</button></div>
    <small>Изменения сохраняются в этом браузере. Группы и закладки независимы.</small>
    <p role="alert"></p><footer><button type="button" data-reset>Исходный пример</button><button type="submit">Сохранить</button></footer>
  </form>`;
  document.body.append(editor);
  const form=editor.querySelector('form'),fields=form.elements,preview=form.querySelector('img');
  const error=form.querySelector('[role=alert]');
  const refs=new WeakMap();
  const original=new WeakMap();

  let active;
  function persist(next){
    try{localStorage.setItem(store,JSON.stringify(next));state=next;return true}
    catch{return false}
  }
  function showImage(src){
    preview.hidden=!src;
    if(src)preview.src=src;else preview.removeAttribute('src');
    form.querySelector('[data-clear]').hidden=!src;
  }
  fields.picture.onchange=async()=>{
    const file=fields.picture.files[0];
    if(!file)return;
    const save=form.querySelector('[type=submit]');
    save.disabled=true;
    try{
      const bitmap=await createImageBitmap(file);
      if(fields.picture.files[0]!==file)return;
      const canvas=document.createElement('canvas');
      canvas.width=canvas.height=40;
      const size=Math.min(bitmap.width,bitmap.height);
      canvas.getContext('2d').drawImage(bitmap,(bitmap.width-size)/2,(bitmap.height-size)/2,size,size,0,0,40,40);
      bitmap.close();
      showImage(canvas.toDataURL());error.textContent='';
    }catch{error.textContent='Не удалось открыть изображение.'}
    finally{save.disabled=false}
  };
  form.querySelector('[data-clear]').onclick=()=>{fields.picture.value='';showImage('')};
  form.querySelector('[data-close]').onclick=()=>editor.close();
  editor.onclick=e=>{if(e.target===editor)editor.close()};
  // Preserve old assignments without tying membership to a bookmark.
  const scopeKey=section=>JSON.stringify([location.pathname,section]);
  const catalog=new Map();
  function entries(section){
    if(!catalog.has(section))catalog.set(section,new Map());
    return catalog.get(section);
  }
  function groups(data,section){
    data.sections??={};
    const scope=scopeKey(section);
    if(!data.sections[scope]){
      const names=new Set();
      for(const [key,item] of Object.entries(data.cards)){
        const [file,id]=JSON.parse(key);
        if(file===location.pathname&&id===section&&item.group)names.add(item.group);
      }
      data.sections[scope]=[...new Set([...data.groups.filter(n=>names.has(n)),...names])];
    }
    return data.sections[scope];
  }
  const members=item=>item?.members??(item?.group?[item.group]:[]);
  function saveEntry(data,info,names){
    const item=data.cards[info.key]??={};
    item.examples??={};
    item.members=names;
    delete item.group;
    if(names.length)item.summary={title:info.title,pair:info.pair,meaning:info.meaning,sense:info.sense};
    else delete item.summary;
    return item;
  }
  function addName(list,name){
    if(!name)return 'Введите название группы.';
    if(list.some(x=>x.toLowerCase()===name.toLowerCase()))return 'Такая группа уже есть.';
    if(list.length>=30)return 'В этом разделе уже 30 групп.';
    list.push(name);
    return '';
  }
  const panel=el('section','my-groups');
  panel.id='personal-group-view';
  panel.hidden=true;
  panel.setAttribute('aria-label','Мои группы');
  panel.innerHTML=`<header><h2>Мои группы</h2><button type="button" aria-label="Закрыть">×</button></header>
    <form><input maxlength="60" required placeholder="Название группы" aria-label="Название группы"><button>Создать свою группу</button><output></output></form>
    <div role="alert"></div><nav aria-label="Выбор группы"></nav><div class="mg-main"></div>`;
  document.body.append(panel);
  const main=panel.querySelector('.mg-main'),tabs=panel.querySelector('nav'),notice=panel.querySelector('[role=alert]');
  let section,current='',drag;
  let origin;
  function closeGroups(){
    if(panel.hidden)return;
    panel.hidden=true;
    panel.parentElement?.classList.remove('mg-active');
    origin?.setAttribute('aria-expanded','false');
    document.body.append(panel);
  }
  panel.querySelector('header button').onclick=closeGroups;
  panel.addEventListener('click',e=>e.stopPropagation());
  panel.addEventListener('input',e=>e.stopPropagation());
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&!panel.hidden&&!document.querySelector('dialog[open]')){
      closeGroups();origin?.focus();
    }
  });
  document.addEventListener('click',e=>{
    if(!panel.hidden&&e.target.closest('nav.tabs button,#pv-tabs button,.study-toolbar button')&&!e.target.closest('.personal-filter'))closeGroups();
  },true);
  window.addEventListener('hashchange',closeGroups);
  function update(change){
    const next=read(),list=groups(next,section);
    notice.textContent=change(list,next)||'';
    if(notice.textContent)return;
    if(!persist(next)){notice.textContent='Не удалось сохранить группы. Проверьте свободное место.';return}
    refresh();
  }
  panel.querySelector('form').onsubmit=e=>{
    e.preventDefault();
    const input=e.target.querySelector('input'),name=input.value.trim();
    update(list=>{
      const problem=addName(list,name);
      if(problem)return problem;
      input.value='';current=name;
    });
  };
  function action(label,fn,cls=''){
    const b=button(cls,label);
    b.onclick=fn;
    return b;
  }
  function reorder(name,to){
    update(list=>{
      if(!list.includes(name)||to<0||to>=list.length)return;
      list.splice(list.indexOf(name),1);list.splice(to,0,name);
    });
  }
  function remove(names){
    if(!confirm('Удалить '+(names.length===1?'группу «'+names[0]+'»':'все группы раздела')+'? Слова и закладки сохранятся.'))return;
    update((list,data)=>{
      for(const [key,item] of Object.entries(data.cards)){
        const [file,id]=JSON.parse(key);
        if(file!==location.pathname||id!==section)continue;
        item.members=members(item).filter(x=>!names.includes(x));
        delete item.group;
        if(!item.members.length)delete item.summary;
      }
      data.sections[scopeKey(section)]=list.filter(x=>!names.includes(x));current='';
    });
  }
  function display(){
    const list=groups(state,section);
    if(!list.includes(current))current='';
    panel.querySelector('output').textContent=list.length+' / 30';
    panel.querySelector('form button').disabled=list.length>=30;
    tabs.replaceChildren();
    for(const name of ['',...list]){
      const b=action(name||'Все группы',()=>{current=name;notice.textContent='';display()});
      b.setAttribute('aria-pressed',String(name===current));tabs.append(b);
    }
    const query=main.dataset.group===current?main.querySelector('input')?.value||'':'';
    main.dataset.group=current;
    main.replaceChildren();
    const index=new Map(entries(section));
    function supply(kind,id,title,meaning,en,ru,sense='default'){
      const key=JSON.stringify([location.pathname,section,kind,id]);
      if(!index.has(key))index.set(key,{key,title,meaning:meaning||'',pair:[en||'',ru||''],sense});
      return index.get(key);
    }
    if(section==='tracker'){
      const verbs=new Map();
      for(const d of typeof DATA==='undefined'?[]:DATA){
        if(!d.phrasal)continue;
        const en=d.ex.replace(/[{}]/g,'');
        supply('pv',d.phrasal,d.phrasal,d.gloss,en,d.exRu,d.gloss);
        if(!verbs.has(d.phrasal))verbs.set(d.phrasal,[]);
        verbs.get(d.phrasal).push([d.gloss,en,d.exRu]);
      }
      for(const [key,item] of index){
        const senses=verbs.get(item.title);
        if(senses)index.set(key,{...item,senses,meaning:senses.map(x=>x[0]).join(' · ')});
      }
    }
    if(section==='verbs')for(const v of window.VerbFormsCatalog||[]){
      supply('irr-card',v.word,v.word,v.meaning,v.example.en,v.example.ru);
    }
    if(section==='similar')for(const v of window.PW_DATA||[]){
      const example=v.meanings?.[0]?.examples?.[0]||v.cardExample;
      supply('pw-card','pw-card-'+v.id,v.word,v.shortMeaning,example?.en,example?.ru,v.meanings?.[0]?.title||v.shortMeaning);
    }
    if(section==='english-words')for(const theme of [...(window.__AE_VOCABULARY_DATA__?.themes||[]),...Object.values(window.__AE_VOCABULARY_DATA__?.numbers||{}).map(words=>({words}))]){
      for(const v of theme.words||theme.groups?.flatMap(g=>g.words)||[])supply('tv-card',v.en,v.en,v.ru,v.example,v.translation);
    }
    if(section==='lexicon'){
      const {units}=JSON.parse(document.getElementById('lx-data').textContent);
      for(const v of Object.values(units))supply('nx-word-entry',v.w,v.w,v.tr);
    }
    if(section==='linkers'){
      for(const w of JSON.parse(document.getElementById('lw-data').textContent).words){
        const e=w.senses[0].examples[0];
        const item=supply('lw-card','lw-word-'+w.key,w.expr,w.glossGroups.flat().join(' · '),e.en,e.ru,w.glossGroups[0].join(', '));
        item.senses=w.senses.map((sense,i)=>[w.glossGroups[i].join(', '),sense.examples[0].en,sense.examples[0].ru]);
      }
    }
    for(const [key,item] of Object.entries(state.cards)){
      if(!item.summary||index.has(key))continue;
      const [file,id]=JSON.parse(key);
      if(file===location.pathname&&id===section)index.set(key,{key,...item.summary});
    }
    const all=[...index.values()];
    const has=(info,name)=>members(state.cards[info.key]).includes(name);
    const change=(info,add)=>update((names,data)=>{
      if(!names.includes(current))return 'Группа удалена.';
      const values=new Set(members(data.cards[info.key]));
      if(add)values.add(current);else values.delete(current);
      saveEntry(data,info,[...values]);
    });
    if(!current){
      if(!list.length){main.append(el('p','','Создайте первую группу, затем найдите слово по названию или переводу.'));return}
      main.append(el('p','','Перетащите группу или используйте стрелки. Карточки ниже идут в том же порядке.'));
      list.forEach((name,i)=>{
        const row=el('div','mg-row');
        row.draggable=true;
        row.ondragstart=e=>{drag=name;e.dataTransfer.setData('text/plain',name)};
        row.ondragend=()=>{drag=null};
        row.ondragover=e=>{if(drag){e.preventDefault();row.classList.add('mg-target')}};
        row.ondragleave=()=>row.classList.remove('mg-target');
        row.ondrop=e=>{e.preventDefault();if(drag)reorder(drag,i);drag=null};
        row.append(el('span','','⠿'),action(name,()=>{current=name;display()}),el('span','',String(all.filter(x=>has(x,name)).length)));
        for(const [label,step] of [['↑',-1],['↓',1]]){
          const b=action(label,()=>reorder(name,i+step));
          b.disabled=!list[i+step];b.setAttribute('aria-label',name+(step<0?' выше':' ниже'));row.append(b);
        }
        row.append(action('Удалить',()=>remove([name])));main.append(row);
      });
      main.append(action('Удалить все группы',()=>remove(list),'mg-delete'));
    }else{
      const input=el('input','');input.type='search';input.placeholder='Найти слово или перевод для добавления';
      input.setAttribute('aria-label',input.placeholder);
      const results=el('div','mg-results');
      function search(){
        results.replaceChildren();
        const q=input.value.trim().toLowerCase();
        if(!q)return;
        const found=all.filter(x=>[x.title,x.meaning,...x.pair].join(' ').toLowerCase().includes(q))
          .sort((a,b)=>Number(b.title.toLowerCase().startsWith(q))-Number(a.title.toLowerCase().startsWith(q)));
        if(!found.length)results.textContent='Совпадений нет';
        for(const x of found){
          const row=el('div','mg-result');
          const added=has(x,current);
          row.append(el('span','',x.title+' · '+(x.meaning||x.pair[1]||'')),action(added?'Убрать':'Добавить',()=>change(x,!added)));
          results.append(row);
        }
      }
      input.value=query;input.oninput=search;main.append(input,results,action('Удалить группу',()=>remove([current]),'mg-delete'));search();
    }
    for(const name of current?[current]:list){
      main.append(el('h3','',name));
      const grid=el('div','mg-grid');main.append(grid);
      for(const info of all.filter(x=>has(x,name))){
        const card=el('article',''),saved=state.cards[info.key];
        const title=el('strong','',info.title);title.lang='en';
        const speak=action('🔊',()=>{
          if(window.EnglishVoice)return window.EnglishVoice.say(info.title);
          if(!window.speechSynthesis)return;
          const utterance=new SpeechSynthesisUtterance(info.title);
          utterance.lang='en-US';speechSynthesis.cancel();speechSynthesis.speak(utterance);
        },'mg-speak');
        speak.setAttribute('aria-label','Озвучить '+info.title);
        title.append(speak);
        const bar=el('div','mg-senses'),example=el('div','');
        card.append(title,bar,example);
        const senses=info.senses?.length?info.senses:[[info.meaning,...info.pair]];
        let selected=info;
        function select(i){
          const [label,...pair]=senses[i],sense=senses.length>1?label:info.sense;
          selected={...info,section,pair,sense};
          [...bar.children].forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
          example.replaceChildren();
          (saved.examples?.[sense]||pair).forEach((t,j)=>{const line=el('p','',t);line.lang=j?'ru':'en';example.append(line)});
        }
        senses.forEach(([label],i)=>{
          if(!label)return;
          const b=action(label,()=>select(i));
          const level=info.bands?.[i];
          if(level!=null)b.dataset.cfBand=level;
          bar.append(b);
        });
        select(Math.max(0,senses.findIndex(x=>x[0]===info.sense)));
        card.append(action('Изменить',()=>edit(selected)));
        if(current)card.append(action('Убрать из группы',()=>change(info,false)));
        grid.append(card);
      }
      if(!grid.children.length)grid.append(el('p','','Пока нет слов'));
    }
  }
  function groupFilter(host,id){
    if(host.querySelector(':scope > .personal-filter'))return;
    const b=action('По группам',e=>{
      e.stopPropagation();
      const same=origin===b&&!panel.hidden;
      closeGroups();
      if(same)return;
      origin=b;
      const scope=b.closest('[data-study-catalog],[data-section]');
      const anchor=b.closest('#pv-tabs,.study-toolbar')||b;
      anchor.after(panel);
      panel.hidden=false;
      scope.classList.add('mg-active');
      b.setAttribute('aria-expanded','true');
      state=read();section=id;current='';notice.textContent='';
      panel.querySelector('form').reset();main.replaceChildren();display();panel.querySelector("input").focus({preventScroll:true});
    },'personal-filter');
    b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls',panel.id);
    if(host.matches('[data-section],[data-study-catalog]'))host.prepend(b);
    else host.append(b);
  }
  function edit(info){
    active=info;
    const saved=state.cards[info.key]||{};
    form.reset();
    error.textContent='';
    editor.querySelector('h3').textContent=info.title;
    const checks=form.querySelector('.mg-checks');
    checks.replaceChildren();
    for(const name of groups(state,info.section)){
      const label=el('label',''),box=el('input','');
      box.type='checkbox';box.value=name;box.checked=members(saved).includes(name);
      label.append(box,document.createTextNode(name));checks.append(label);
    }
    const pair=saved.examples?.[info.sense]||info.pair;
    fields.english.value=pair[0];fields.russian.value=pair[1];
    showImage(saved.icon);
    editor.showModal();
  }
  form.querySelector('[data-reset]').onclick=()=>{
    fields.english.value=active.pair[0];fields.russian.value=active.pair[1];
  };
  form.onsubmit=e=>{
    e.preventDefault();
    const group=fields.create.value.trim();
    const pair=[fields.english.value.trim(),fields.russian.value.trim()];
    if(Boolean(pair[0])!==Boolean(pair[1])){error.textContent='Заполните и предложение, и перевод.';return}
    const {key,sense}=active;
    const next=read();
    const names=groups(next,active.section);
    const chosen=[...form.querySelectorAll('.mg-checks input:checked')].map(b=>b.value).filter(n=>names.includes(n));
    if(group){
      error.textContent=addName(names,group);
      if(error.textContent)return;
      chosen.push(group);
    }
    const saved=saveEntry(next,active,chosen);
    saved.icon=preview.getAttribute('src');
    if(!pair[0]||pair.every((text,i)=>text===active.pair[i]))delete saved.examples[sense];
    else saved.examples[sense]=pair;
    next.cards[key]=saved;
    if(!persist(next)){error.textContent='Нет места для сохранения. Попробуйте убрать значок.';return}
    editor.close();
    refresh();
  };
  function paint(info){
    const {card,head,control,key,sense,example}=info;
    const saved=state.cards[key]||{};
    const names=members(saved);
    control.title=names.length?'Изменить группы · '+names.join(' · '):'Группы и свой пример';
    if(control.textContent!=='✎')control.textContent='✎';
    let markers=card.querySelector('.group-badges');
    if(!names.length)markers?.remove();
    else{
      if(!markers){
        markers=el('div','group-badges');
        markers.setAttribute('aria-label','Мои группы');
        const anchor=card.querySelector('.pv-tags,.im-markers,.qn-markers,.irr-badges,.val-badges,.adc-markers,.study-badges,.lw-grammar,.ix-muted,.vvoice-badges,.md1-markers,.vf-markers,.pwr-word-form')||
          [...card.querySelectorAll('.vhub-badge,.vvoice-badge,.face-senses,.personal-switch')].at(-1)||head.closest('header')||head;
        anchor.after(markers);
      }
      if(markers.dataset.names!==JSON.stringify(names)){
        markers.dataset.names=JSON.stringify(names);
        markers.replaceChildren(...names.map(name=>el('span','',name)));
      }
    }
    let icon=card.querySelector('.personal-icon');
    if(saved.icon){
      if(!icon){icon=el('img','personal-icon');icon.alt='';card.append(icon)}
      if(icon.getAttribute('src')!==saved.icon)icon.src=saved.icon;
    }else icon?.remove();
    const pair=saved.examples?.[sense];
    let custom=card.querySelector('.personal-example');
    if(pair){
      if(!custom){
        custom=el('div','personal-example');
        for(const lang of ['en','ru']){
          const line=el('p','');line.lang=lang;custom.append(line);
        }
        if(example)example.after(custom);else control.before(custom);
      }
      pair.forEach((text,i)=>{if(custom.children[i].textContent!==text)custom.children[i].textContent=text});
      custom.classList.toggle('face-folded',!!example?.classList.contains('face-folded'));
    }else custom?.remove();
    example?.classList.toggle('personal-replaced',!!pair);
  }
  function refresh(){
    document.querySelectorAll('.personal-edit').forEach(control=>{
      const info=refs.get(control);
      if(info)paint(info);
    });
    if(!panel.hidden)display();
  }
  function prepareFace(card,kind){
    if(card.querySelector('.face-senses'))return;
    if(kind==='ix-short'){
      card.querySelectorAll('.ix-sense').forEach(node=>node.firstElementChild.dataset.faceTitle=node.dataset.faceTitle);
      return;
    }
    const selector={
      'clc-item':':scope > [lang=ru]','clc-preview':'.clc-translation','im-card':'.im-face header p',
      'qn-card':'.qn-face header p','qa-fcard':'.qa-short','tv-card':'.tv-card-top [lang=ru]','adc-card':'header p'
    }[kind];
    if(!selector)return;
    const label=card.querySelector(selector);
    if(!label)return;
    const strip=el('div','face-senses');
    const b=button('',label.textContent.trim());
    b.setAttribute('aria-pressed','true');strip.append(b);label.replaceWith(strip);
    const sample=card.querySelector('.qa-ex-main,.im-example,.qn-example,.tv-example,.clc-example,.adc-example');
    if(sample){
      b.setAttribute('aria-expanded','true');
      b.title='Показать или скрыть пример';
      b.onclick=e=>{
        e.stopPropagation();
        const folded=b.getAttribute('aria-expanded')==='true';
        b.setAttribute('aria-expanded',String(!folded));
        sample.classList.toggle('face-folded',folded);
        card.querySelector('.personal-example')?.classList.toggle('face-folded',folded);
      };
    }
    if(kind==='qa-fcard'){
      const box=card.querySelector('.qa-ex-main');
      box.querySelector('.qa-ex-en').lang='en';box.querySelector('.qa-ex-ru').lang='ru';
    }
  }
  document.addEventListener('wheel',event=>{
    const bar=event.target.closest('.face-senses,.personal-switch,.mg-senses,.group-badges');
    if(!bar||event.ctrlKey||bar.scrollWidth<=bar.clientWidth)return;
    event.preventDefault();
    bar.scrollLeft+=(Math.abs(event.deltaX)>Math.abs(event.deltaY)?event.deltaX:-event.deltaY)*(event.deltaMode===1?18:1);
  },{passive:false});
  function attach(card,head,kind){
    if(!head||card.closest('dialog,.lx-comparison,.study-compare-grid,.study-primary,.study-usage-grid,.val-compare,.px-guide-result'))return;
    const title=(head.querySelector('.ct-label')||head).textContent.replace(/[🔊☆★]/gu,'').trim();
    if(!title)return;
    const scope=card.closest('[data-study-catalog], [data-section]') || document.body;
    const section=scope.dataset.studyCatalog||scope.dataset.section||kind;
    if(section!=='tracker'&&scope!==document.body){
      const host=scope.querySelector(':scope > .study-toolbar')||scope;
      groupFilter(host,section);
    }
    const key=JSON.stringify([location.pathname,section,kind,card.id||card.dataset.irrId||card.dataset.imId||card.dataset.qnId||card.dataset.vvoiceWord||title]);
    prepareFace(card,kind);
    const choices=[...card.querySelectorAll('.qa-ex-main,.irr-example,.pe-example,.vf-example,.im-example,.adc-example,.study-example,.qn-example,.vhub-example,.val-example,.vvoice-example,.pv-pair,[class$="-example"]')]
      .filter(x=>!x.matches('.personal-example')&&!x.closest('dialog,.pv-layer,.pwr-relation-body,.pwr-panel,details,[class*="-overlay"]')&&!x.closest('.pwr-sense[hidden]')&&!x.closest('[hidden]')?.closest('[data-personal-card]')&&x.querySelector('[lang=en]'));
    let control=card.querySelector('.personal-edit');
    const previous=refs.get(control);
    const sense=card.querySelector('.pwr-sense-tabs [aria-selected=true],.irr-forms [aria-pressed=true],.md1-options [aria-pressed=true],.pv-strip [aria-pressed=true],.vvoice-switch [aria-pressed=true],.personal-switch [aria-pressed=true],.val-variants [aria-pressed=true]')?.textContent.trim()||'default';
    if(previous&&previous.head===head&&previous.sense===sense&&previous.example?.isConnected!==false&&previous.key===key)return;
    if(!control){
      control=card.matches('button')?el('span','personal-edit'):button('personal-edit','✎');
      if(control.tagName==='SPAN'){control.tabIndex=0;control.setAttribute('role','button');control.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();control.click()}}}
      control.setAttribute('aria-label','Изменить карточку · '+title);
      (card.querySelector(':scope > .im-face,:scope > .vhub-face')||card).append(control);
    }
    head.classList.add('personal-heading');
    if((choices.length>1||kind==='lw-card'||kind==='ix-short')&&!card.querySelector('.personal-switch')&&kind!=='pw-card'){
      const strip=el('div','personal-switch');
      choices.forEach((item,i)=>{
        const meaning=item.dataset.faceTitle||card.querySelectorAll('.lw-sense-group')[i]?.textContent||item.querySelector('small,.irr-form-label,[data-meaning]')?.textContent||item.previousElementSibling?.matches('h5,h6,strong')&&item.previousElementSibling.textContent||'Значение '+(i+1);
        const b=button('',meaning);
        b.setAttribute('aria-pressed',String(!i));strip.append(b);
        item.classList.toggle('personal-inactive',i!==0);
      });
      if(kind==='lw-card')card.querySelector('.lw-meaning').replaceWith(strip);
      else if(kind==='ix-short')head.after(strip);
      else choices[0].before(strip);
    }
    if(section!=='english-words'){
      const band=Number(card.dataset.frequency??window.CardFrequency.band(title));
      card.querySelectorAll('.face-senses button,.personal-switch button,.md1-options button,.vvoice-switch button').forEach((b,i)=>{
        const usage=choices[i]?.closest('.ix-sense')?.dataset.usage;
        const level=usage?(/^(Очень часто|Часто)/i.test(usage)?0:/^(Редко|Реже)/i.test(usage)?2:1):Math.min(2,band+(i===0?0:i<3?1:2));
        b.dataset.cfBand=level;
        b.title='Ориентировочная частота · '+window.CardFrequency.labels[level];
      });
    }
    const example=choices.find(x=>!x.classList.contains('personal-inactive'));
    const en=example?.querySelector('[lang=en]'),ru=example?.querySelector('[lang=ru]')||en?.nextElementSibling;
    if(example&&!original.has(example))original.set(example,[en.textContent.trim(),ru?.textContent.trim()||'']);
    const info={key,section,title,card,head,control,kind,example,choices,pair:original.get(example)||['',''],sense:card.querySelector('.personal-switch [aria-pressed=true]')?.textContent||sense};
    info.meaning=[...card.querySelectorAll('.pv-strip button,.personal-switch button,.face-senses button,.pwr-sense-tabs button')].map(x=>x.textContent.trim()).join(' · ')||card.querySelector('.ct-heading + p,.ct-heading + [lang=ru],.lv-meaning,.study-meaning')?.textContent.trim()||'';
    if(kind==='nx-word-entry')info.meaning=head.nextElementSibling?.textContent||'';
    if(kind==='pw-card')info.meaning=[...card.querySelectorAll('.pwr-face .pwr-sense-tabs button')].map(x=>x.textContent).join(' · ');
    let senses=card.querySelector('.personal-switch')?[...card.querySelectorAll('.personal-switch button')].map((b,i)=>{
      const x=choices[i];
      return [b.textContent,x?.querySelector('[lang=en]')?.textContent||'',x?.querySelector('[lang=ru]')?.textContent||''];
    }):null;
    if(kind==='pw-card'){
      senses=[...card.querySelectorAll('.pwr-face [data-pwr-sense]')].map(b=>{
        const item=card.querySelector('#'+CSS.escape(b.getAttribute('aria-controls')));
        return [b.textContent,item?.querySelector('[lang=en]')?.textContent||'',item?.querySelector('[lang=ru]')?.textContent||''];
      });
    }
    const bands=[...card.querySelectorAll('.face-senses button,.personal-switch button,.pv-strip button')].map(b=>b.dataset.cfBand??b.className.match(/freq(\d)/)?.[1]);
    entries(section).set(key,{key,title,meaning:info.meaning,pair:info.pair,sense:info.sense,senses,bands});
    refs.set(control,info);
    paint(info);
  }
  document.addEventListener('click',e=>{
    const tab=e.target.closest('[data-pwr-sense]');
    if(tab)queueMicrotask(()=>{
      const card=tab.closest('.pw-card');
      if(card)attach(card,card.querySelector('.pw-word'),'pw-card');
    });
    const action=e.target.closest('.personal-edit,.personal-switch button');
    if(action){
      const info=refs.get(action.closest('[data-personal-card]')?.querySelector('.personal-edit')||action);
      if(!info)return;
      e.stopPropagation();e.preventDefault();
      if(action.matches('.personal-edit'))edit(info);
      else{
        const buttons=[...action.parentElement.children];
        buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===action)));
        info.choices.forEach((item,i)=>{item.classList.remove('personal-replaced');item.classList.toggle('personal-inactive',buttons[i]!==action)});
        info.card.querySelector('.personal-example')?.remove();
        attach(info.card,info.head,info.kind);
      }
      return;
    }
  },true);
  window.PersonalCards={
    attach(card,head,kind){card.dataset.personalCard=kind;attach(card,head,kind)},
    filters(root){
      const host=root.closest('#pv-tabs')||root.querySelector('#pv-tabs');
      if(host)groupFilter(host,'tracker');
    }
  };
  window.addEventListener('storage',e=>{if(e.key===store){state=read();refresh()}});
})();
