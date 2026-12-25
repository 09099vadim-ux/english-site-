(() => {
  'use strict';
  const root = document.querySelector('[data-section="adverbs"]');
  const data = window.AdverbCatalog;
  const relations = window.AdverbRelations;
  if (!root || !data || !relations) return;

  const groups = new Map(data.groups.map(group => [group.id, group]));
  const records = data.groups.flatMap(group => data.records.filter(card => card.group === group.id)
    .sort((a, b) => a.level.localeCompare(b.level) || a.word.localeCompare(b.word)));
  const byId = new Map(records.map(card => [card.id, card]));
  const byWord = new Map();
  for (const card of records) if (!byWord.has(card.word)) byWord.set(card.word, card);
  const esc = value => String(value ?? '').replace(/[&<>"']/g, char =>
    ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'})[char]);
  const dimensions = {
    level: { label:'Уровень', values:{A1:'A1',A2:'A2',B1:'B1',B2:'B2',C1:'C1',C2:'C2'} },
    formation: { label:'Образование', values:{ly:'Суффикс -ly',ily:'-y → -ily',le:'-le → -ly',flat:'Та же форма',phrase:'Выражение',other:'Другая форма'} },
    register: { label:'Стиль', values:{neutral:'Нейтральное',spoken:'Разговорное',formal:'Формальное'} },
    position: { label:'Позиция', values:{after:'После определяемого',before:'Перед определяемым',middle:'Середина фразы',edge:'Начало / конец'} },
    target: { label:'Что уточняет', values:{verb:'Действие / состояние',modifier:'Признак / степень',clause:'Высказывание',mixed:'Зависит от контекста'} }
  };
  const views = {list:'Карточки', compare:'Алгоритм сравнения'};
  const modeNames = {form:'Образование',similar:'Похожие',opposite:'Противоположные'};
  const relationsByMode = Object.fromEntries(Object.keys(modeNames).map(mode => [
    mode, relations[mode].map(([words,note]) => ({words:words.split('|'),note}))
  ]));
  const state = {group:'all', mode:'list', groupFilter:'', query:'', filters:{}, selections:new Map()};
  const adjectives = window.AdjectiveCatalog;
  const overrides = new Map();
  let globalPart = 'adv';
  const meaningChanges = {
    hardly:'Hard как наречие означает «усердно», а hardly — «едва, почти не».',
    lately:'Late обозначает опоздание или позднее время. Lately означает «в последнее время».',
    pretty:'Как наречие pretty означает «довольно», как прилагательное — «красивый».',
    just:'Значение «только что» отличается от признака «справедливый».',
    still:'Как наречие still может означать «всё ещё», как прилагательное — «неподвижный».',
    fairly:'В этом примере fairly показывает степень, а fair описывает справедливость.',
    closely:'Closely часто означает «внимательно». Близость в пространстве можно выразить наречием close.',
    widely:'Widely означает «широко, повсеместно». В сочетании wide open употребляют wide.',
    actually:'Actual значит «фактический», actually часто вводит уточнение или поправку.',
    readily:'Ready описывает готовность, readily может означать «охотно» или «без труда».',
    together:'В разговорной речи together о человеке означает «собранный». Наречие означает «вместе».',
    arguably:'Arguable — «спорный». Arguably показывает, что у утверждения есть основания.',
    practically:'Practical описывает практичность. Practically может означать «почти».',
    incidentally:'Incidental описывает второстепенный признак. Incidentally может вводить замечание со значением «кстати».',
    ostensibly:'Ostensible называет заявленную причину, а ostensibly намекает, что она может быть не настоящей.',
    shortly:'Shortly часто значит «вскоре». Short описывает длину или длительность.',
    well:'Good описывает качество предмета, well — качество действия. Well также бывает прилагательным в значении «здоровый».',
    virtually:'Virtually в значении «практически» не связано с виртуальной средой.',
    barely:'Barely означает «едва». Bare описывает отсутствие покрытия.',
    nearly:'Nearly означает «почти». Near указывает на близость.',
    highly:'Highly передаёт высокую степень. Для высоты в пространстве используют high.'
  };
  function adjective(word, source) {
    const [meaning,en,ru] = adjectives.words[word];
    return {word,meaning,en,ru,id:source?.id,group:source?.group,level:source?.level,
      adjective:true,register:source?.register,positionLabel:'Перед существительным',
      note:'Здесь '+word+' называет признак существительного и отвечает на вопрос «какой?».'
    };
  }
  function displayCard(source) {
    const word=adjectives.pairs[source.word];
    return word && (overrides.get(source.id)||globalPart)==='adj' ? adjective(word,source) : source;
  }
  function partSwitch(card) {
    const id=card?.id||'all';
    if(card&&!adjectives.pairs[byId.get(id).word])return '';
    const selected=card?(card.adjective?'adj':'adv'):globalPart;
    return '<span class="adc-switch" role="group" aria-label="'+(card?'Форма слова '+esc(card.word):'Форма всех карточек')+'">'+
      [['adv','Наречие'],['adj','Прилагательное']].map(([value,label])=>
        '<button type="button" data-part="'+value+'" data-scope="'+id+'" aria-pressed="'+(value===selected)+'" title="'+label+'" aria-label="'+label+'">'+
        (card?label[0]:label)+'</button>').join('')+'</span>';
  }
  function formation(source) {
    const a=adjectives.pairs[source.word], b=source.word;
    if(!a)return null;
    let rule;
    if(a===b)rule='Форма не меняется. Роль слова определяется тем, что оно описывает.';
    else if(a+'s'===b)rule='В этой паре наречие оканчивается на -s.';
    else if(a+'ly'===b)rule='К прилагательному добавляется -ly.';
    else if(a.endsWith('y')&&a.slice(0,-1)+'ily'===b)rule='Конечная -y меняется на -i перед -ly.';
    else if(a.endsWith('le')&&a.slice(0,-1)+'y'===b)rule='В конце -le буква e заменяется на y.';
    else if(a.endsWith('ic')&&a+'ally'===b)rule='К основе на -ic добавляется -ally.';
    else rule='Эту пару лучше запомнить целиком.';
    return {items:[adjective(a,source),source],note:a+' → '+b+'. '+rule+' '+(meaningChanges[b]||'В первом примере описан предмет или человек, во втором уточняется действие, признак или всё высказывание.')};
  }
  let dialogCard;

  const app = document.createElement('div');
  app.id = 'adverb-catalog';
  const legacy = document.createElement('div');
  legacy.hidden = true;
  for (const child of [...root.children]) {
    if (!child.matches('.s-title,.iq-host')) legacy.append(child);
  }
  root.querySelector('.s-title').after(app, legacy);

  function dropdown(key, label, entries) {
    return '<label'+(key==='groupFilter'?' data-adv-group-filter':'')+'>'+label+
      '<select data-adv-filter="'+key+'"><option value="">Все</option>'+
      entries.map(([id,text])=>'<option value="'+esc(id)+'">'+esc(text)+'</option>').join('')+'</select></label>';
  }
  function tabs(attribute, values, active, label) {
    return '<div class="adc-tabs" role="tablist" aria-label="'+label+'">'+
      values.map(([key,text])=>'<button type="button" role="tab" data-adv-'+attribute+'="'+key+
        '" aria-selected="'+(key===active)+'" tabindex="'+(key===active?0:-1)+'">'+esc(text)+'</button>').join('')+'</div>';
  }

  app.innerHTML = tabs('group', [['all','Общий список · '+records.length], ...data.groups.map(g=>
    [g.id,g.label+' · '+records.filter(card=>card.group===g.id).length])], 'all', 'Группы слов')+
    '<div class="adc-mode" hidden>'+tabs('mode',Object.entries(views),'list','Вид тематической группы')+'</div>'+
    '<div class="adc-search-row"><label class="adc-search">Поиск<input type="search" placeholder="Слово, перевод или пример"></label>'+partSwitch()+'</div><div class="adc-filters">'+
    Object.entries(dimensions).map(([key,f])=>dropdown(key,f.label,Object.entries(f.values))).join('')+
    dropdown('groupFilter','Тематическая группа',data.groups.map(g=>[g.id,g.label]))+
    '<button type="button" data-adv-reset>Сбросить</button></div>'+

    '<p class="adc-count" role="status"></p><div class="adc-content"></div>'+
    '<dialog class="adc-dialog" aria-labelledby="adc-dialog-title"></dialog>';
  const main = app.querySelector('.adc-content');
  const dialog = app.querySelector('dialog');

  function updateTabs(attribute, active) {
    app.querySelectorAll('[data-adv-'+attribute+']').forEach(button => {
      const current = button.getAttribute('data-adv-'+attribute)===active;
      button.setAttribute('aria-selected',String(current));
      button.tabIndex = current ? 0 : -1;
    });
  }

  function markerHue(key,value) {
    const index = Math.max(0,Object.keys(dimensions[key].values).indexOf(value));
    return {level:210,formation:121,register:31,position:172,target:300}[key]+index*12;
  }

  function colorFilters() {
    for(const select of app.querySelectorAll('select[data-adv-filter]')){
      const key=select.dataset.advFilter;
      const hue=value=>key==='groupFilter'?(groups.get(value)?.hue||210):markerHue(key,value);
      select.style.setProperty('--adc-marker',hue(select.value));
      for(const option of select.options)option.style.backgroundColor='hsl('+hue(option.value)+' 35% 93%)';
    }
  }

  function markers(card) {
    if (card.adjective) return '<div class="adc-markers">'+(card.level?'<span class="adc-badge">'+esc(card.level)+'</span>':'')+(card.register?'<span class="adc-badge" style="--adc-marker:31">'+esc(dimensions.register.values[card.register])+'</span>':'')+'<span class="adc-badge" style="--adc-marker:277">Прилагательное</span><span class="adc-badge" style="--adc-marker:172">Признак предмета</span></div>';
    return '<div class="adc-markers"><span class="adc-badge">Наречие</span>'+Object.entries(dimensions).map(([key,dimension])=>{
      const text = key==='position'?card.positionLabel:dimension.values[card[key]];
      const hue = markerHue(key,card[key]);
      return '<span class="adc-badge" title="'+dimension.label+'" style="--adc-marker:'+hue+'">'+esc(text)+'</span>';
    }).join('')+'</div>';
  }

  function markedExample(card) {
    const index = card.en.toLowerCase().search(new RegExp('\\b'+card.word.toLowerCase()+'\\b'));
    if (index < 0) return esc(card.en);
    const end = index+card.word.length;
    return esc(card.en.slice(0,index))+'<mark>'+esc(card.en.slice(index,end))+'</mark>'+esc(card.en.slice(end));
  }

  function compactNote(note) {
    const sentences = note.match(/.*?[.!?](?=\s|$)|.+$/g) || [note];
    const short = sentences.slice(0,2).join(' ').trim();
    const rest = sentences.slice(2).join(' ').trim();
    return '<p class="adc-note">'+esc(short)+'</p>'+
      (rest?'<details class="adc-note"><summary>Подробнее</summary><p>'+esc(rest)+'</p></details>':'');
  }

  function face(card, comparison = false) {
    const group = groups.get(card.group);

    return '<article class="adc-card" style="--adc-hue:'+(group?.hue||210)+'"><header>'+
      '<h4 lang="en">'+esc(card.word)+'</h4><p lang="ru">'+esc(card.meaning)+'</p></header>'+
      '<div class="adc-example"><p lang="en">'+markedExample(card)+'</p><p lang="ru">'+esc(card.ru)+'</p></div>'+
      markers(card)+'<p class="adc-position"><b>Расположение</b> · '+esc(card.positionLabel || 'В примере')+'</p>'+
      (comparison?compactNote(card.note):
        '<footer><button type="button" data-adv-open="'+card.id+'">Сравнение и тонкости</button>'+
        partSwitch(card)+'</footer>')+'</article>';
  }

  function matches(card) {
    const group = state.group==='all'?state.groupFilter:state.group;
    return (!group||card.group===group)&&
      Object.entries(state.filters).every(([key,value])=>!value||card[key]===value)&&
      [card.word,card.meaning,card.en,card.ru,adjectives.pairs[card.word],...(adjectives.words[adjectives.pairs[card.word]]||[])].join(' ').toLowerCase().replace(/ё/g,'е')
        .includes(state.query.toLowerCase().replace(/ё/g,'е').trim());
  }

  function render() {
    colorFilters();
    updateTabs('group',state.group);
    updateTabs('mode',state.mode);
    app.querySelector('.adc-mode').hidden = state.group==='all';
    app.querySelector('[data-adv-group-filter]').hidden = state.group!=='all';
    for(const button of app.querySelectorAll('[data-scope=all]'))button.setAttribute('aria-pressed',String(button.dataset.part===globalPart));
    const items = records.filter(matches).map(displayCard);
    const count=items.filter(card=>card.adjective).length;
    app.querySelector('.adc-count').textContent = 'Найдено: '+items.length+' из '+records.length+
      (count||globalPart==='adj'?' · Прилагательных: '+count+' · Наречий: '+(items.length-count):'');
    if (state.group==='all'||state.mode==='list') {
      main.innerHTML = items.length?'<div class="adc-grid">'+items.map(card=>face(card)).join('')+'</div>':
        '<p>По этим фильтрам ничего не найдено.</p>';
      return;
    }
    const ids = state.selections.get(state.group) || [];
    const choices = [...new Set([...items.map(card=>card.id),...ids])].map(id=>displayCard(byId.get(id)));
    main.innerHTML = '<p>Выберите от двух до четырёх слов этой группы. Выбранные слова остаются видимыми при поиске.</p>'+
      '<div class="adc-choices" role="group" aria-label="Слова для сравнения">'+choices.map(card=>
        '<button type="button" data-adv-choice="'+card.id+'" aria-pressed="'+ids.includes(card.id)+'">'+esc(card.word)+'</button>').join('')+'</div>'+
      '<p class="adc-selection" role="status">Выбрано '+ids.length+' из 4</p>'+
      (ids.length>=2?'<div class="adc-comparison" data-size="'+ids.length+'">'+ids.map(id=>face(displayCard(byId.get(id)),true)).join('')+'</div>'+
        '<div class="adc-conclusion"><strong>Что учитывать при выборе</strong>'+
        ids.map(id=>{const c=displayCard(byId.get(id));return '<p><b>'+esc(c.word)+'</b> — '+esc(c.meaning)+'. '+esc(c.positionLabel)+'.</p>';}).join('')+'</div>':'');
  }

  function related(card, mode) {
    if(mode==='form'){
      const pair=formation(byId.get(card.id));
      if(pair)return pair;
    }
    if(card.adjective){
      const peers=[...new Set(adjectives[mode].filter(row=>row.includes(card.word)).flat())]
        .filter(word=>word!==card.word).slice(0,3).map(word=>adjective(word));
      return peers.length?{peers,note:mode==='similar'?'Близкие признаки могут отличаться по оттенку и сочетаемости. Сравните существительные в примерах.':'Сопоставьте противоположные признаки в контексте примеров.'}:null;
    }
    const entry = relationsByMode[mode].find(relation=>relation.words.includes(card.word));
    if (!entry) return null;
    const peers = entry.words.filter(word=>word!==card.word).slice(0,3)
      .map(word=>{
        if (mode==='form'&&relations.forms[word]) {
          const [meaning,en,ru] = relations.forms[word];
          return {word,meaning,en,ru,adjective:true,note:'В этом примере слово описывает признак, а не способ действия.'};
        }
        return records.find(item=>item.word===word&&item.group===card.group)||byWord.get(word);
      }).filter(Boolean);
    return peers.length ? {...entry, peers} : null;
  }

  function showDialog(card, mode) {
    dialogCard = card;
    const hasForm = Boolean(related(card,'form'));
    const modes = Object.entries(modeNames).filter(([id])=>id!=='form'||hasForm);
    mode ||= modes[0][0];
    const comparison = related(card, mode);
    const note = comparison?.note || (mode==='similar'?
      'В справочнике пока нет подобранного близкого аналога для этого значения. Смотрите пример и позицию слова.':
      'У этого значения нет отмеченного прямого антонима. Противоположную мысль часто выражают другой конструкцией.');
    const items=comparison?.items||[card,...(comparison?.peers||[])];
    dialog.innerHTML = '<header class="adc-dialog-head"><h4 id="adc-dialog-title">'+esc(card.word)+
      '</h4><button type="button" data-adv-close aria-label="Закрыть сравнение">×</button></header>'+
      tabs('relation',modes,mode,'Виды сравнения')+
      '<div class="adc-dialog-body"><div class="adc-comparison" data-size="'+items.length+'">'+
      items.map(item=>face(item,true)).join('')+'</div>'+
      '<p class="adc-conclusion">'+esc(note)+'</p></div>';
    if (!dialog.open) dialog.showModal();
    else dialog.querySelector('[aria-selected="true"]').focus();
  }

  let outsideDown = false;
  dialog.addEventListener('pointerdown', event => {outsideDown=event.target===dialog;});
  dialog.addEventListener('click', event => {
    if (outsideDown && event.target===dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    app.querySelector('[data-adv-open="'+dialogCard?.id+'"]')?.focus({preventScroll:true});
  });
  app.addEventListener('click', event => {
    const b = event.target.closest('button');
    if (!b) return;
    if (b.dataset.part) {
      const {scope,part}=b.dataset;
      if(scope==='all'){
        globalPart=part;
        overrides.clear();
        render();
      }else{
        overrides.set(scope,part);
        b.closest('.adc-card').outerHTML=face(displayCard(byId.get(scope)));
        main.querySelector('[data-scope="'+scope+'"][data-part="'+part+'"]').focus({preventScroll:true});
      }
    } else if (b.dataset.advClose!==undefined) dialog.close();
    else if (b.dataset.advGroup) {
      state.group=b.dataset.advGroup;
      state.mode='list';
      render();
    } else if (b.dataset.advMode) {
      state.mode=b.dataset.advMode;
      render();
    } else if (b.dataset.advOpen) showDialog(displayCard(byId.get(b.dataset.advOpen)));
    else if (b.dataset.advRelation) showDialog(dialogCard,b.dataset.advRelation);
    else if (b.dataset.advChoice) {
      const id=b.dataset.advChoice;
      const ids=state.selections.get(state.group)||[];
      if (ids.length===4&&!ids.includes(id)) {
        main.querySelector('.adc-selection').textContent='Можно выбрать максимум четыре слова.';
        return;
      }
      state.selections.set(state.group,ids.includes(id)?ids.filter(item=>item!==id):[...ids,id]);
      render();
      main.querySelector('[data-adv-choice="'+id+'"]')?.focus({preventScroll:true});
    } else if (b.hasAttribute('data-adv-reset')) {
      overrides.clear();globalPart='adv';
      state.query='';
      state.groupFilter='';
      state.filters={};
      app.querySelector('input[type=search]').value='';
      for (const select of app.querySelectorAll('select')) select.value='';
      render();
    }
  });
  app.addEventListener('input',event=>{
    if (event.target.type==='search') {state.query=event.target.value;render();}
  });
  app.addEventListener('change',event=>{
    const key=event.target.dataset.advFilter;
    if (!key) return;
    if (key==='groupFilter') state.groupFilter=event.target.value;
    else state.filters[key]=event.target.value;
    render();
  });
  app.addEventListener('keydown',event=>{
    if (!event.target.matches('[role=tab]') || !['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
    const buttons=[...event.target.parentElement.querySelectorAll('[role=tab]')];
    const current=buttons.indexOf(event.target);
    const next=event.key==='Home'?0:event.key==='End'?buttons.length-1:
      (current+(event.key==='ArrowRight'?1:-1)+buttons.length)%buttons.length;
    event.preventDefault();
    buttons[next].click();
    if(buttons[next].isConnected) buttons[next].focus();
  });

  function deepLink() {
    if (!/^#adverb-catalog(?:\/|$)/.test(location.hash)) return;
    document.querySelector('nav.tabs [data-tab="adverbs"]')?.click();
    const requested=location.hash.split('/')[1];
    if(groups.has(requested)) state.group=requested;
    else state.group='all';
    state.mode='list';
    render();
    app.scrollIntoView({block:'start'});
  }
  render();
  deepLink();
  window.addEventListener('hashchange',deepLink);
})();
