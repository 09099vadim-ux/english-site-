(() => {
  const datasets = [['degree',window.DegreeStudy],['means',window.MeansStudy],['certainty',window.CertaintyStudy]];
  const modules = new Map();
  const esc = value => String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const norm = value => value.toLocaleLowerCase().replace(/ё/g,'е');
  const example = (en,ru) => '<div class="study-example"><p lang="en">'+esc(en)+'</p><p lang="ru">'+esc(ru)+'</p></div>';

  for (const [id,data] of datasets) {
    const root = document.querySelector('[data-study-catalog="'+id+'"]');
    if (!root || !data) continue;
    const groups = new Map(data.groups.map(([key,label,color])=>[key,{label,color}]));
    const all = [...groups.keys()].flatMap(key=>data.entries.filter(record=>record[0]===key));
    const summaryCount=root.closest('details').querySelector('.mx-count');
    if(summaryCount)summaryCount.textContent=all.length+' выражений';
    const records = new Map(all.map(record=>[record[1],record]));
    const hasLevels = all.some(record=>record[6]), views = new Map();
    const defaultView = id==='certainty'?'table':'cards';
    const tint = key => ' style="--study-accent:'+groups.get(key).color+'"';
    const families=id==='means'?[
      ['transport','Транспорт и связь',['public','private','route']],
      ['instrument','Инструмент и приём',['tools','process','help']],
      ['labels','Слова-ярлыки',['how','way','method','means','tool']]
    ]:[];
    let group = 'all', opener, outside=false;

    function tabs(where,names,selected,label) {
      const panel=id+(where==='compare'?'-compare-body':where==='family'?'-subgroups':'-content');
      return '<div class="study-tabs" role="tablist" aria-label="'+esc(label)+'">'+names.map(([key,title])=>
        '<button type="button" role="tab" data-study-'+where+'="'+esc(key)+'" id="'+id+'-'+where+'-'+esc(key)+'" aria-controls="'+panel+
        '" aria-selected="'+(key===selected)+'" tabindex="'+(key===selected?0:-1)+'"'+(where==='group'&&groups.has(key)?tint(key):'')+'>'+esc(title)+'</button>').join('')+'</div>';
    }

    root.innerHTML = (families.length?'<div class="study-families"></div><div id="'+id+'-subgroups"></div>':tabs('group',[['all','Общий список'],...data.groups],'all','Тематические группы'))+
      '<div class="study-controls"></div>'+
      (hasLevels?'<div class="study-filters"><label>Поиск <input type="search" placeholder="Слово или перевод"></label>'+
      '<label data-study-group-filter>Тема <select><option value="">Все темы</option>'+data.groups.map(([key,label])=>'<option value="'+esc(key)+'">'+esc(label)+'</option>').join('')+'</select></label>'+
      '<label>Уровень <select data-study-level><option value="">Все уровни</option>'+['A1','A2','B1','B2','C1','C2'].map(l=>'<option>'+l+'</option>').join('')+'</select></label>'+
      '<label>Порядок <select data-study-order><option value="groups">По группам</option><option value="alpha">По алфавиту</option></select></label></div>':'')+
      '<p class="study-count" role="status"></p><div id="'+id+'-content" role="tabpanel"></div><dialog class="study-dialog" aria-labelledby="'+id+'-dialog-title"></dialog>';
    const controls=root.querySelector('.study-controls'), content=root.querySelector('#'+id+'-content'), dialog=root.querySelector('dialog');

    function related(word, kind) {
      const row = data.comparisons[kind]?.find(([words])=>words.includes(word));
      return row ? {words:row[0].filter(value=>value!==word&&records.has(value)).slice(0,3), note:row[1]} : {words:[],note:''};
    }
    function card(record,showGroup, modal=false) {
      const [key,word,ru,note,en,translation,level,usage,error]=record;
      const anyComparison=['near','contrast'].some(kind=>related(word,kind).words.length);
      return '<article class="study-card"'+tint(key)+'><h5 lang="en">'+esc(word)+'</h5><p class="study-meaning" lang="ru">'+esc(ru)+'</p>'+
        (showGroup||level?'<div class="study-badges">'+(showGroup?'<span>'+esc(groups.get(key).label)+'</span>':'')+(level?'<span title="Ориентировочный уровень">'+esc(level)+'</span>':'')+'</div>':'')+
        '<p class="study-note">'+esc(note)+'</p>'+example(en,translation)+
        (!modal&&error?'<div class="study-error"><p class="study-wrong"><b aria-label="Неверно">✕</b> <span lang="en">'+esc(error[0])+'</span> <span lang="ru">('+esc(error[1])+')</span></p><p class="study-right"><b aria-label="Верно">✓</b> <span lang="en">'+esc(en)+'</span> <span lang="ru">('+esc(translation)+')</span></p></div>':'')+
        (!modal&&(usage?.length||anyComparison)?'<div class="study-actions">'+(usage?.length?'<button type="button" data-study-usage="'+esc(word)+'" aria-haspopup="dialog">С чем употребляется</button>':'')+
        (anyComparison?'<button type="button" data-study-open="'+esc(word)+'" aria-haspopup="dialog">Сравнение</button>':'')+'</div>':'')+'</article>';
    }
    function relationList(word,kind) {
      const {words} = related(word,kind);
      return words.length?'<ul>'+words.map(peer=>'<li><span lang="en">'+esc(peer)+'</span> <span lang="ru">('+esc(records.get(peer)[2])+')</span></li>').join('')+'</ul>':'—';
    }
    function table(rows,showGroup) {
      return '<div class="study-table-wrap" tabindex="0" role="region" aria-label="Общая таблица"><table><thead><tr><th scope="col">Слово</th><th scope="col">Перевод</th><th scope="col">Пример и перевод</th><th scope="col">Когда употребляется</th><th scope="col">Возможна замена</th><th scope="col">Различия по употреблению</th></tr></thead><tbody>'+
        rows.map(([key,word,ru,note,en,translation,level])=>'<tr'+tint(key)+'><th scope="row"><span lang="en">'+esc(word)+'</span>'+
        (showGroup||level?'<small>'+esc([showGroup?groups.get(key).label:'',level].filter(Boolean).join(' · '))+'</small>':'')+
        '</th><td lang="ru">'+esc(ru)+'</td><td>'+example(en,translation)+'</td><td>'+esc(note)+'</td><td>'+relationList(word,'near')+'</td><td>'+relationList(word,'contrast')+'</td></tr>').join('')+'</tbody></table></div>';
    }
    function render() {
      const display=views.get(group)||defaultView;
      if(families.length){
        const family=families.find(([, ,keys])=>keys.includes(group));
        root.querySelector('.study-families').innerHTML=tabs('family',[['all','Общий список'],...families],family?.[0]||'all','Тип способа');
        const subgroups=root.querySelector('#'+id+'-subgroups');
        subgroups.innerHTML=family?tabs('group',data.groups.filter(([key])=>family[2].includes(key)),group,'Подгруппы'):'';
        subgroups.hidden=!family;
      }
      root.querySelectorAll('[data-study-group]').forEach(button=>{
        const on=button.dataset.studyGroup===group;
        button.setAttribute('aria-selected',String(on));button.tabIndex=on?0:-1;
      });
      const types=[['cards','Индивидуальные карточки'],['table','Общая таблица']];
      if(id==='certainty')types.reverse();
      controls.innerHTML=tabs('view',types,display,'Вид материала');
      content.setAttribute('aria-labelledby',id+(families.length&&group==='all'?'-family-':'-group-')+group+' '+id+'-view-'+display);
      const search=norm(root.querySelector('input[type="search"]')?.value.trim()||'');
      const level=root.querySelector('[data-study-level]')?.value;
      const themeSelector=root.querySelector('[data-study-group-filter]');
      if(themeSelector)themeSelector.hidden=group!=='all';
      const target=group==='all'?(themeSelector?.querySelector('select').value||''):group;
      const rows=all.filter(record=>(!target||record[0]===target)&&(!level||record[6]===level)&&(!search||norm([record[1],record[2],record[4],record[5]].join(' ')).includes(search)));
      if(root.querySelector('[data-study-order]')?.value==='alpha')rows.sort((a,b)=>a[1].localeCompare(b[1],'en'));
      root.querySelector('.study-count').textContent='Показано '+rows.length+' из '+all.length+(hasLevels?' · Уровни ориентировочные':'');
      content.innerHTML=!rows.length?'<p>Совпадений нет.</p>':display==='table'?table(rows,group==='all'):
        '<div class="study-grid">'+rows.map(record=>card(record,group==='all'||id==='means')).join('')+'</div>';
    }
    function header(title,word) {
      return '<header class="study-modal-head"><h4 id="'+id+'-dialog-title">'+title+' · <span lang="en">'+esc(word)+'</span></h4>'+
        '<button type="button" data-study-close aria-label="Закрыть">×</button></header>';
    }
    function showCompare(word,kind) {
      const kinds=[['near','Возможна замена'],['contrast','Различия по употреблению']];
      const chosen=kind||kinds[0][0];
      const {words,note}=related(word,chosen);
      const primary=words.length===3;
      dialog.dataset.studyWord=word;
      dialog.innerHTML=header('Сравнение',word)+tabs('compare',kinds,chosen,'Вид сравнения')+
        '<div id="'+id+'-compare-body" role="tabpanel" aria-labelledby="'+id+'-compare-'+chosen+'">'+
        (primary?'<div class="study-primary">'+card(records.get(word),true,true)+'</div>':'')+
        '<div class="study-compare-grid" style="--study-columns:'+(primary?3:words.length+1)+'">'+(primary?words:[word,...words]).map(peer=>card(records.get(peer),true,true)).join('')+
        '</div><p class="study-contrast-note">'+esc(note||'Для этого выражения в подборке нет прямой замены с тем же смыслом.')+'</p></div>';
    }
    function showUsage(word) {
      const record=records.get(word);
      dialog.innerHTML=header('С чем употребляется',word)+'<div class="study-usage-grid">'+record[7].map(([name,ru,en,translation])=>
        '<article class="study-card"'+tint(record[0])+'><h5 lang="en">'+esc(name)+'</h5><p lang="ru">'+esc(ru)+'</p>'+example(en,translation)+'</article>').join('')+'</div>';
    }
    function choose(key) {group=groups.has(key)?key:'all';render();}
    modules.set(id,{choose,root});
    root.addEventListener('click',event=>{
      const b=event.target.closest('button');
      if(!b)return;
      if(b.hasAttribute('data-study-family')){
        choose(families.find(([key])=>key===b.dataset.studyFamily)?.[2][0]);
        root.querySelector('[data-study-family="'+b.dataset.studyFamily+'"]').focus({preventScroll:true});
      }else if(b.hasAttribute('data-study-group')){
        choose(b.dataset.studyGroup);
        if(!b.isConnected)root.querySelector('[data-study-group="'+b.dataset.studyGroup+'"]').focus({preventScroll:true});
      }
      else if(b.hasAttribute('data-study-view')){
        views.set(group,b.dataset.studyView);render();
        controls.querySelector('[data-study-view="'+b.dataset.studyView+'"]').focus({preventScroll:true});
      }else if(b.hasAttribute('data-study-open')||b.hasAttribute('data-study-usage')){
        opener=b;
        if(b.dataset.studyOpen)showCompare(b.dataset.studyOpen);
        else showUsage(b.dataset.studyUsage);
        dialog.showModal();
        dialog.querySelector('[data-study-close]').focus();
      }else if(b.dataset.studyCompare){
        showCompare(dialog.dataset.studyWord,b.dataset.studyCompare);
        dialog.querySelector('[data-study-compare="'+b.dataset.studyCompare+'"]').focus();
      }else if(b.hasAttribute('data-study-close'))dialog.close();
    });
    function backdrop(event){
      const bounds=dialog.getBoundingClientRect();
      return event.target===dialog&&(event.clientX<bounds.left||event.clientX>bounds.right||event.clientY<bounds.top||event.clientY>bounds.bottom);
    }
    dialog.addEventListener('pointerdown',event=>{outside=backdrop(event);});
    dialog.addEventListener('click',event=>{if(outside&&backdrop(event))dialog.close();outside=false;});
    dialog.addEventListener('close',()=>opener?.focus({preventScroll:true}));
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

  const updatedTopics=['means','degree','certainty'].map(id=>modules.get(id)?.root.closest('details')).filter(Boolean);
  if(updatedTopics.length)updatedTopics[0].parentElement.prepend(...updatedTopics);

  function deepLink() {
    const match=/^#(degree|means|certainty)(?:\/([a-z0-9-]+))?$/.exec(location.hash);
    const module=match&&modules.get(match[1]);
    if(!module)return;
    for(const entry of modules.values())entry.root.querySelector('dialog[open]')?.close();
    document.querySelector('nav.tabs [data-tab="meaning"]')?.click();
    const accordion=module.root.closest('details');
    accordion.hidden=false;accordion.open=true;
    module.choose(match[2]);
    accordion.scrollIntoView({block:'start'});
  }
  deepLink();
  window.addEventListener('hashchange',deepLink);
})();
