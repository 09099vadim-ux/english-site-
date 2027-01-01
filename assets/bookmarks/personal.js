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
  const pinSelector='.bookmark-pin,[data-study-pin],.pv-save';
  const editor=el('dialog','personal-dialog');
  editor.setAttribute('aria-labelledby','personal-title');
  editor.innerHTML=`<form>
    <header><h3 id="personal-title"></h3><button type="button" aria-label="Закрыть" data-close>×</button></header>
    <label>Группа в закладках<select name="folder"></select></label>
    <label>Новая группа<input name="create" maxlength="60" placeholder="Например, для путешествий"></label>
    <fieldset><legend>Пример на карточке</legend>
     <label>Английское предложение<textarea name="english" lang="en" maxlength="800"></textarea></label>
     <label>Перевод<textarea name="russian" maxlength="800"></textarea></label>
    </fieldset>
    <label>Значок рядом со словом · 40 × 40<input type="file" accept="image/png,image/jpeg,image/webp,image/gif" name="picture"></label>
    <div><img width="40" height="40" hidden alt="Ваш значок"><button type="button" data-clear>Убрать значок</button></div>
    <small>Изменения сохраняются в этом браузере. При выборе группы карточка добавится в закладки.</small>
    <p role="alert"></p><footer><button type="button" data-reset>Исходный пример</button><button type="submit">Сохранить</button></footer>
  </form>`;
  document.body.append(editor);
  const form=editor.querySelector('form'),fields=form.elements,preview=form.querySelector('img');
  const error=form.querySelector('[role=alert]');
  const refs=new WeakMap();
  const original=new WeakMap();
  const filterValues=new Map();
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
  function options(select,value,placeholder){
    select.replaceChildren(new Option(placeholder,''),...state.groups.map(name=>new Option(name,name)));
    select.value=value||'';
  }
  function edit(info){
    active=info;
    const saved=state.cards[info.key]||{};
    form.reset();
    error.textContent='';
    editor.querySelector('h3').textContent=info.title;
    options(fields.folder,saved.group,'Без группы');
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
    const group=fields.create.value.trim()||fields.folder.value;
    const pair=[fields.english.value.trim(),fields.russian.value.trim()];
    if(Boolean(pair[0])!==Boolean(pair[1])){error.textContent='Заполните и предложение, и перевод.';return}
    const {key,card,sense}=active;
    const next=read();
    if(group&&!next.groups.includes(group))next.groups.push(group);
    const saved=next.cards[key]||{examples:{}};
    saved.group=group;saved.icon=preview.getAttribute('src');
    if(!pair[0]||pair.every((text,i)=>text===active.pair[i]))delete saved.examples[sense];
    else saved.examples[sense]=pair;
    next.cards[key]=saved;
    if(!persist(next)){error.textContent='Нет места для сохранения. Попробуйте убрать значок.';return}
    editor.close();
    const pin=card.querySelector(pinSelector);
    if(group&&pin&&pin.getAttribute('aria-pressed')!=='true')pin.click();
    refresh();
  };
  function paint(info){
    const {card,head,control,key,sense,example}=info;
    const saved=state.cards[key]||{};
    const label=saved.group||'✎';
    if(control.textContent!==label)control.textContent=label;
    control.classList.toggle('personal-assigned',!!saved.group);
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
    }else custom?.remove();
    example?.classList.toggle('personal-replaced',!!pair);
    const chosen=filterValues.get(info.section);
    card.classList.toggle('personal-filtered',!!chosen&&saved.group!==chosen);
  }
  function refresh(){
    document.querySelectorAll('.personal-edit').forEach(control=>{
      const info=refs.get(control);
      if(info)paint(info);
    });
    document.querySelectorAll('.ct-tools').forEach(bar=>bar.dispatchEvent(new Event('personal-refresh')));
    document.querySelectorAll('.personal-filter').forEach(select=>options(select,filterValues.get(select.dataset.scope),'Все группы'));
  }
  function groupFilter(host,section){
    if(!host||host.querySelector(':scope > .personal-filter'))return;
    const select=el('select','personal-filter');
    select.dataset.scope=section;
    select.setAttribute('aria-label','Мои группы закладок');
    options(select,filterValues.get(section),'Все группы');
    select.onchange=()=>{filterValues.set(section,select.value);refresh()};
    host.append(select);
  }
  function attach(card,head,kind){
    if(!head||card.closest('dialog,#tv-dictionary,.lx-comparison,.study-compare-grid,.study-primary,.study-usage-grid,.val-compare,.px-guide-result'))return;
    const title=(head.querySelector('.ct-label')||head).textContent.replace(/[🔊☆★]/gu,'').trim();
    if(!title)return;
    const scope=card.closest('[data-study-catalog], [data-section]') || document.body;
    const section=scope.dataset.studyCatalog||scope.dataset.section||kind;
    const key=JSON.stringify([location.pathname,section,kind,card.id||card.dataset.irrId||card.dataset.imId||card.dataset.qnId||card.dataset.vvoiceWord||title]);
    const choices=[...card.querySelectorAll('.irr-example,.pe-example,.vf-example,.im-example,.adc-example,.study-example,.qn-example,.vhub-example,.val-example,.vvoice-example,.pv-pair,[class$="-example"]')]
      .filter(x=>!x.matches('.personal-example')&&!x.closest('dialog,.pv-layer,[hidden],details,[class*="-overlay"]')&&x.querySelector('[lang=en]'));
    let control=card.querySelector('.personal-edit');
    const previous=refs.get(control);
    const sense=card.querySelector('.md1-options [aria-pressed=true],.pv-strip [aria-pressed=true],.vvoice-switch [aria-pressed=true],.personal-switch [aria-pressed=true],.val-variants [aria-pressed=true]')?.textContent.trim()||'default';
    if(previous&&previous.head===head&&previous.sense===sense&&previous.example?.isConnected!==false&&previous.key===key)return;
    if(!control){
      control=card.matches('button')?el('span','personal-edit'):button('personal-edit','✎');
      if(control.tagName==='SPAN'){control.tabIndex=0;control.setAttribute('role','button');control.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();control.click()}}}
      control.title='Группа и свой пример';
      control.setAttribute('aria-label','Изменить карточку · '+title);
      (card.querySelector(':scope > .im-face,:scope > .vhub-face')||card).append(control);
    }
    head.classList.add('personal-heading');
    if(choices.length>1&&!card.querySelector('.personal-switch')){
      const strip=el('div','personal-switch');
      choices.forEach((item,i)=>{
        const meaning=item.querySelector('small,.irr-form-label,[data-meaning]')?.textContent||item.previousElementSibling?.matches('h5,h6,strong')&&item.previousElementSibling.textContent||'Значение '+(i+1);
        const b=button('',meaning);
        b.setAttribute('aria-pressed',String(!i));strip.append(b);
        item.classList.toggle('personal-inactive',i!==0);
      });
      choices[0].before(strip);
    }
    const example=choices.find(x=>!x.classList.contains('personal-inactive'));
    const en=example?.querySelector('[lang=en]'),ru=example?.querySelector('[lang=ru]')||en?.nextElementSibling;
    if(example&&!original.has(example))original.set(example,[en.textContent.trim(),ru?.textContent.trim()||'']);
    const info={key,section,title,card,head,control,kind,example,choices,pair:original.get(example)||['',''],sense:card.querySelector('.personal-switch [aria-pressed=true]')?.textContent||sense};
    refs.set(control,info);
    paint(info);
  }
  document.addEventListener('click',e=>{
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
    const pin=e.target.closest(pinSelector);
    if(pin?.getAttribute('aria-pressed')==='true'){
      const info=refs.get(pin.closest('[data-personal-card]')?.querySelector('.personal-edit'));
      if(info&&state.cards[info.key]?.group){
        const next=read();next.cards[info.key].group='';persist(next);queueMicrotask(refresh);
      }
    }
  },true);
  window.PersonalCards={
    attach(card,head,kind){card.dataset.personalCard=kind;attach(card,head,kind)},
    filters(root){
      const bars='.bookmark-tools,.study-toolbar,#pv-tabs,.ct-tools';
      for(const host of root.matches(bars)?[root]:root.querySelectorAll(bars)){
        if(host.closest('#tv-dictionary')||host.matches('.ct-tools')&&host.closest('[data-section]')?.querySelector('.bookmark-tools')||host.matches('.ct-tools')&&host.closest('[data-study-catalog],.bookmark-view')||host.matches('.ct-tools')&&host.parentElement.closest('.bookmark-panel'))continue;
        const scope=host.closest('[data-study-catalog],[data-section]');
        if(scope)groupFilter(host,scope.dataset.studyCatalog||scope.dataset.section);
      }
    }
  };
  window.addEventListener('storage',e=>{if(e.key===store){state=read();refresh()}});
})();
