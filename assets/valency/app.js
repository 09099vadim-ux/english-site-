(() => {
  const {groups,entries,comparisons} = window.ValencyStudy;
  const byWord=new Map(entries.map(row=>[row[1],row]));
  const byGroup=new Map(groups.map(([id,label,color])=>[id,{label,color}]));
  const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const pair=(en,ru)=>'<div class="val-example"><p lang="en">'+esc(en)+'</p><p lang="ru">'+esc(ru)+'</p></div>';
  const labels=[['all','Общий список'],...groups];
  const histories={
    go:'Форма went исторически связана с другим глаголом, wend. Современные to и through выбирают по направлению и маршруту.',
    come:'Come восходит к древнеанглийскому cuman. Значение движения к выбранной точке помогает различать come to и come from.',
    listen:'У listen древнеанглийские корни. Современная модель listen to закрепилась как способ назвать источник или объект внимания.',
    depend:'Depend пришёл через французский из латыни, где исходная идея связана с тем, что нечто «висит» на опоре. В современном английском опору называют после on.',
    discuss:'В истории discuss лежит латинский глагол со значением «растрясти, разогнать». Современное «разбирать тему» использует прямое дополнение.',
    resemble:'Resemble пришло через старофранцузский. В современном английском объект сходства стоит после глагола без отдельного предлога.',
    contact:'Contact пришло в английский как существительное со значением соприкосновения. В современном переходном глаголе человек или организация становятся прямым дополнением.',
    enter:'Enter пришло через французский из латыни. В обычной модели место входа можно назвать непосредственно после enter.',
  };
  window.mountValencyStudy = host => {
    let group='all', view='cards', focusReturn, pointerOutside=false;
    const history=[];
    host.innerHTML='<section class="val-study"><header class="vhub-intro"><h4>Переходность и предлоги</h4><p>Переходный глагол может принимать прямое дополнение. У непереходного его нет. Предлог может вводить самостоятельное обстоятельство или быть частью устойчивой модели. Один глагол может менять модель в зависимости от значения.</p></header>'+
      '<div class="val-groups" role="tablist" aria-label="Группы управления">'+labels.map(([key,title],i)=>
      '<button id="val-group-'+key+'" type="button" role="tab" aria-controls="val-results" aria-selected="'+(i===0)+'" tabindex="'+(i===0?0:-1)+'" data-val-group="'+key+'">'+esc(title)+'</button>').join('')+'</div>'+
      '<div class="val-tools"><div role="group" aria-label="Вид списка"><button type="button" data-val-view="cards" aria-pressed="true">Индивидуальные карточки</button><button type="button" data-val-view="table" aria-pressed="false">Общая таблица</button></div>'+
      '<label>Поиск <input type="search" placeholder="Глагол или перевод"></label></div><p class="val-count" role="status"></p><div id="val-results" role="tabpanel"></div><dialog class="val-modal" aria-labelledby="val-dialog-title"></dialog></section>';
    const root=host.querySelector('.val-study'), results=root.querySelector('#val-results'), dialog=root.querySelector('dialog'), search=root.querySelector('input');
    const wordLink=word=>'<button class="val-word-link" type="button" data-val-word="'+esc(word)+'" lang="en" aria-haspopup="dialog">'+esc(word)+'</button>';
    function card(row,compact=false){
      const [key,word,meaning,type,pattern,en,ru,logic,variants]=row, info=byGroup.get(key);
      const selected=Math.max(0,variants?.findIndex(example=>example[1]===en)??0);
      return '<article class="val-card" style="--val-accent:'+info.color+'" data-val-card="'+esc(word)+'"><h5>'+(compact?wordLink(word):'<span lang="en">'+esc(word)+'</span>')+'</h5>'+
        '<p class="val-meaning" lang="ru">'+esc(meaning)+'</p><div class="val-badges"><span>'+esc(type)+'</span><span>'+esc(info.label)+'</span></div>'+
        '<p class="val-pattern">'+esc(pattern)+'</p>'+
        (!compact&&variants?.length?'<div role="group" class="val-preps" aria-label="Предлоги глагола '+esc(word)+'">'+variants.map(([prep],i)=>
          '<button type="button" data-val-prep="'+i+'" aria-pressed="'+(i===selected)+'">'+esc(prep)+'</button>').join('')+'</div>':'')+
        '<div class="val-live-example" aria-live="polite">'+(compact||!variants?.length?pair(en,ru):pair(...variants[selected].slice(1)))+'</div>'+
        (compact?'<p>'+esc(logic)+'</p>':'<div class="val-actions"><button type="button" data-val-compare="'+esc(word)+'" aria-haspopup="dialog">Справка и сравнение</button><button type="button" data-val-history="'+esc(word)+'" aria-haspopup="dialog">История и логика</button></div>')+
        '</article>';
    }
    function table(rows){
      return '<div class="val-table" role="region" aria-label="Таблица управления" tabindex="0"><table><thead><tr>'+
        ['Глагол','Значение и переходность','Управление','Пример и перевод'].map(title=>'<th scope="col">'+title+'</th>').join('')+
        '</tr></thead><tbody>'+rows.map(([key,word,meaning,type,pattern,en,ru])=>'<tr><th scope="row">'+wordLink(word)+'</th>'+
          '<td>'+esc(meaning)+'<small>'+esc(type)+'</small></td><td>'+esc(pattern)+'<small>'+esc(byGroup.get(key).label)+'</small></td><td>'+pair(en,ru)+'</td></tr>').join('')+'</tbody></table></div>';
    }
    function render(){
      for(const tab of root.querySelectorAll('[data-val-group]')){
        const on=tab.dataset.valGroup===group;
        tab.setAttribute('aria-selected',String(on));tab.tabIndex=on?0:-1;
      }
      for(const button of root.querySelectorAll('[data-val-view]'))button.setAttribute('aria-pressed',String(button.dataset.valView===view));
      const query=search.value.toLowerCase().trim();
      const rows=entries.filter(row=>(group==='all'||group===row[0])&&(!query||row.slice(1,7).join(' ').toLowerCase().includes(query)));
      root.querySelector('.val-count').textContent='Показано '+rows.length+' из '+entries.length;
      results.setAttribute('aria-labelledby','val-group-'+group);
      results.innerHTML=!rows.length?'<p>Совпадений нет.</p>':view==='table'?table(rows):'<div class="val-grid">'+rows.map(row=>card(row)).join('')+'</div>';
    }
    function show(){
      const {word,mode}=history.at(-1), record=byWord.get(word);
      const back=history.length>1?'<button type="button" data-val-back aria-label="Назад">←</button>':'';
      const title=mode==='compare'?'Справка и сравнение':mode==='history'?'История и логика':'Карточка';
      let body='';
      if(mode==='word')body=card(record);
      else if(mode==='history'){
        body='<div class="val-history">'+(histories[word]?'<h5>Происхождение</h5><p>'+esc(histories[word])+'</p>':'')+
          '<h5>Почему употребляется так</h5><p>'+esc(record[7])+'</p>'+
          '<p class="val-pattern">'+esc(record[4])+'</p>'+pair(record[5],record[6])+'</div>';
      }else{
        const [words,note]=comparisons.find(([words])=>words.includes(word));
        const peers=words.filter(other=>other!==word);
        body=(peers.length===3?'<div class="val-primary">'+card(record,true)+'</div>':'')+
          '<div class="val-compare" style="--val-cols:'+(peers.length===3?3:peers.length+1)+'">'+
          (peers.length===3?peers:[word,...peers]).map(item=>card(byWord.get(item),true)).join('')+'</div><p class="val-summary">'+esc(note)+'</p>';
      }
      dialog.innerHTML='<header class="val-modal-head">'+back+'<h4 id="val-dialog-title">'+title+' · <span lang="en">'+esc(word)+'</span></h4>'+
        '<button type="button" data-val-close aria-label="Закрыть">×</button></header>'+body;
      if(!dialog.open)dialog.showModal();
      dialog.querySelector('[data-val-close]').focus();
    }
    function open(word,mode,button){
      if(!dialog.open){focusReturn=button;history.length=0;}
      history.push({word,mode});show();
    }
    root.addEventListener('click',event=>{
      const b=event.target.closest('button');
      if(!b)return;
      if(b.dataset.valGroup){group=b.dataset.valGroup;render();}
      else if(b.dataset.valView){view=b.dataset.valView;render();}
      else if(b.hasAttribute('data-val-prep')){
        const card=b.closest('[data-val-card]'), record=byWord.get(card.dataset.valCard);
        const [,en,ru]=record[8][Number(b.dataset.valPrep)];
        card.querySelector('.val-live-example').innerHTML=pair(en,ru);
        for(const button of card.querySelectorAll('[data-val-prep]'))button.setAttribute('aria-pressed',String(button===b));
      }else if(b.dataset.valWord)open(b.dataset.valWord,'word',b);
      else if(b.dataset.valCompare)open(b.dataset.valCompare,'compare',b);
      else if(b.dataset.valHistory)open(b.dataset.valHistory,'history',b);
      else if(b.hasAttribute('data-val-back')){history.pop();show();}
      else if(b.hasAttribute('data-val-close'))dialog.close();
    });
    function backdrop(event){
      const rect=dialog.getBoundingClientRect();
      return event.target===dialog&&(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom);
    }
    dialog.addEventListener('pointerdown',event=>{pointerOutside=backdrop(event);});
    dialog.addEventListener('click',event=>{if(pointerOutside&&backdrop(event))dialog.close();pointerOutside=false;});
    dialog.addEventListener('close',()=>focusReturn?.focus({preventScroll:true}));
    root.querySelector('.val-groups').addEventListener('keydown',event=>{
      if(!event.target.matches('[data-val-group]')||!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
      const tabs=[...event.currentTarget.children], at=tabs.indexOf(event.target);
      const index=event.key==='Home'?0:event.key==='End'?tabs.length-1:(at+(event.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;
      event.preventDefault();tabs[index].click();tabs[index].focus();
    });
    search.addEventListener('input',render);
    render();
  };
})();
