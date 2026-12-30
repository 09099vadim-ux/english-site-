(() => {
  'use strict';
  const root = document.getElementById('wordOrderGrid');
  const section = root?.closest('[data-section="wordorder"]');
  const lessons = window.WordOrderLessons;
  const contexts = window.WordOrderContexts;
  if (!section || !lessons || !contexts || typeof WORD_ORDER === 'undefined') return;

  const escape = value => String(value).replace(/[&<>"']/g,char=>({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
  })[char]);
  const example = (en,ru) => '<div class="wox-example"><p lang="en">'+escape(en)+'</p><p lang="ru">'+escape(ru)+'</p></div>';
  const id = 'word-order-catalog';
  const hues = [210,152,188,253,7,320,36,64,277,19,166,116,302,86,184];
  const contextGroups = [
    ['Базовая фраза',[0,20,21,4,24],204],
    ['Дополнения, место и время',[1,2,23,3,22],167],
    ['Прямые и косвенные вопросы',[5,6,25,26,29],255],
    ['Уточнение и реакция',[7,27,28,8,9],327],
    ['Инверсия и усиление',[10,11,30,12,31],18],
    ['Порядок с акцентом',[13,32,14,18,33],282],
    ['Связь частей предложения',[15,16,35,36,17],137],
    ['Продолжение и краткий ответ',[37,34,19,38,39],44]
  ];
  root.classList.add('wox');
  const tabGroups = [[0,1,14,'algorithm'],[2,7,3,8],[6,13,12,4],[5,9,10,11]];
  function tab(i) {
    const algorithm = i === 'algorithm';
    const [icon,name] = algorithm ? ['⌘','Алгоритм выбора'] : i===14 ? ['−','Отрицательные предложения'] : lessons[i];
    return '<button type="button"'+(algorithm?'':treatment(i))+' role="tab" id="wox-tab-'+i+'" aria-controls="wox-panel" data-wox-tab="'+i+
      '" aria-selected="'+(i===0)+'" tabindex="'+(i===0?0:-1)+'"><span aria-hidden="true">'+icon+'</span> '+escape(name)+'</button>';
  }
  root.innerHTML = '<div id="'+id+'" class="wox-tabs" role="tablist" aria-label="Порядок слов">'+
    tabGroups.map(group=>'<div class="wox-tab-group" role="presentation">'+group.map(tab).join('')+'</div>').join('')+
    '</div><div id="wox-panel" role="tabpanel" aria-labelledby="wox-tab-0"></div>';
  const panel = root.querySelector('#wox-panel');
  let selectedContext;

  function treatment(index) {
    return ' style="--wox-hue:'+hues[index]+'"';
  }
  function titleBlock(icon,title){
    return '<header class="wox-title"><h4>'+escape(title)+'</h4><span class="wox-symbol" aria-hidden="true">'+escape(icon)+'</span></header>';
  }
  // Negative concord in Russian and standard American English.
  const negatives={
    0:['I didn’t hear anything.','Я ничего не слышал.','Отрицание уже выражено в didn’t. Слово anything обозначает то, чего я не услышал.'],
    3:['Didn’t you tell anyone?','Ты никому не сказал?','Вопрос начинается с отрицательного didn’t, поэтому дальше достаточно anyone.'],
    4:['Never have I seen anything like it.','Я никогда не видел ничего подобного.','Never уже отрицает действие. В начало выходит have без not, а после seen нужно anything.'],
    5:['Not only did she call, but she also wrote.','Она не только позвонила, но и написала.','Not относится к only. Оба действия произошли. После not only нужен обратный порядок did she, и добавлять not к did не нужно.'],
    8:['Nobody called, did they?','Никто не позвонил, правда?','Nobody делает первую часть отрицательной. В обычном вопросе на подтверждение после запятой ставят положительное did they.'],
    13:['She didn’t go, and neither did I.','Она не пошла, и я тоже.','Здесь две части со своими подлежащими. Первую отрицает didn’t, вторую — neither. В сочетании neither did I второе not не нужно.'],
    14:['I didn’t see anyone.','Я никого не видел.','В русском «не» сочетается с «никого». В стандартном американском английском didn’t уже выражает отрицание. Поэтому дальше ставят anyone.']
  };
  function negativeNote(index){
    const row=negatives[index];
    if(!row)return '';
    return '<aside class="wox-negative"><h5>Одно отрицание для одного смысла</h5><p>В стандартном американском английском для одного отрицания в пределах одной части предложения обычно достаточно одного показателя. После not выбирайте anyone, anything или ever. Слова nobody, nothing и never уже сами выражают отрицание.</p>'+
      example(row[0],row[1])+'<p>'+row[2]+'</p></aside>';
  }
  function negativeLesson(){
    return '<article class="wox-lesson"'+treatment(14)+'>'+titleBlock('−','Отрицательные предложения')+
      '<div class="wox-formula"><b lang="en">Subject + auxiliary + not + verb</b><p>Подлежащее → вспомогательный глагол → not → смысловой глагол</p></div>'+
      negativeNote(14)+'<h5>Два способа выразить одну мысль</h5><div class="wox-examples">'+
      example('She didn’t say anything.','Она ничего не сказала.')+example('She said nothing.','Она ничего не сказала.')+'</div>'+
      '<p>Сначала отрицание несёт didn’t, а say остаётся в начальной форме. Во втором случае отрицание уже есть в nothing, поэтому глагол сам выражает прошедшее время — said.</p>'+
      '<h5>Где меняется смысл</h5>'+example('I can’t say I disagree.','Не могу сказать, что я не согласен.')+
      '<p>Здесь собеседник осторожно выражает согласие. Отрицания относятся к разным действиям. В некоторых диалектах США можно также услышать I didn’t see nobody в смысле «Я никого не видел». Для нейтральной речи и письменных заданий выбирайте I didn’t see anyone.</p></article>';
  }
  function lesson(index) {
    if(index===14)return negativeLesson();
    const [icon,title,en,ru,logic,russian] = lessons[index];
    const original = WORD_ORDER[index];
    const examples = original.examples.map(item=>[item.en,item.ru]);
    for (const context of contexts.filter(item=>item[1]===index)) {
      for(let i=0;i<context[4].length&&examples.length<5;i+=2){
        if(!examples.some(item=>item[0]===context[4][i]))examples.push(context[4].slice(i,i+2));
      }
    }
    return '<article class="wox-lesson"'+treatment(index)+'>'+titleBlock(icon,title)+'<div class="wox-formula"><b lang="en">'+escape(en)+
      '</b><p lang="ru">'+escape(ru)+'</p></div><div class="wox-examples">'+examples.map(([sentence,translation])=>example(sentence,translation)).join('')+
      '</div><h5>Почему в английском используется такой порядок</h5><p lang="ru">'+escape(logic)+'</p>'+
      (index===7?'<h5>Если указано происхождение</h5><p>Происхождение обычно указывают после цвета, перед материалом и назначением. Например, в <span lang="en">a red Italian leather bag</span> («красная итальянская кожаная сумка») <span lang="en">red</span> — цвет, <span lang="en">Italian</span> — происхождение, а <span lang="en">leather</span> — материал.</p>':'')+
      '<h5>Пояснение</h5><p>'+escape(window.WordOrderLogic[index])+'</p>'+
      negativeNote(index)+(russian?'<h5>Сравнение с русским</h5><p>'+escape(russian)+'</p>':'')+'</article>';
  }

  function algorithm() {
    return '<p class="wox-count">'+contexts.length+' ситуаций · '+contextGroups.length+' групп</p><div class="wox-contexts">'+contextGroups.map(([name,indices,hue])=>
      '<section style="--wox-group-hue:'+hue+'"><h4>'+escape(name)+'</h4>'+indices.map(i=>{
        const [,,title]=contexts[i];
        return '<button type="button" data-wox-context="'+i+'" aria-controls="wox-answer" aria-pressed="false">'+
          '<span class="wox-dot" aria-hidden="true"></span>'+escape(title)+'</button>';
      }).join('')+'</section>').join('')+
      '</div><div id="wox-answer" class="wox-answer" tabindex="-1" aria-live="polite">Выберите ситуацию.</div>';
  }

  function showContext(index, scroll) {
    selectedContext=index;
    const [,lessonIndex,title,logic,examples,wrong,correction] = contexts[index];
    const [icon,name,formula,translation] = lessons[lessonIndex];
    for(const button of root.querySelectorAll('[data-wox-context]'))button.setAttribute('aria-pressed',String(Number(button.dataset.woxContext)===index));
    const answer = root.querySelector('#wox-answer');
    const pairs = [];
    for(let i=0;i<examples.length;i+=2) pairs.push(example(examples[i],examples[i+1]));
    answer.style.setProperty('--wox-hue', hues[lessonIndex]);
    answer.innerHTML = titleBlock(icon,name)+'<div class="wox-formula"><b lang="en">'+escape(formula)+'</b><p>'+escape(translation)+'</p></div>'+
      '<p><b>'+escape(title)+'.</b> '+escape(logic)+'</p><p>'+escape(window.WordOrderLogic[lessonIndex])+'</p><div class="wox-examples">'+pairs.join('')+'</div>'+
      (wrong?'<div class="wox-examples wox-corrections"><section><h5>✗ Неверный порядок</h5>'+example(wrong[0],'Буквально: '+wrong[1])+
        '</section><section><h5>✓ Правильный вариант</h5>'+example(...(correction||examples.slice(0,2)))+'</section></div>':'');
    if([10,11,12,27,31,38,39].includes(index))answer.insertAdjacentHTML('beforeend',negativeNote(lessonIndex));
    if(scroll)answer.scrollIntoView({block:'nearest'});
  }

  function openTab(key, focus=false) {
    for(const button of root.querySelectorAll('[data-wox-tab]')){
      const active=button.dataset.woxTab===key;
      button.setAttribute('aria-selected',String(active));
      button.tabIndex=active?0:-1;
      if(active&&focus)button.focus({preventScroll:true});
    }
    panel.setAttribute('aria-labelledby','wox-tab-'+key);
    panel.innerHTML=key==='algorithm'?algorithm():lesson(Number(key));
    if(key==='algorithm'&&selectedContext!==undefined)showContext(selectedContext,false);
  }

  root.addEventListener('click',event=>{
    const button=event.target.closest('button');
    if(button?.dataset.woxTab)openTab(button.dataset.woxTab);
    if(button?.dataset.woxContext!==undefined)showContext(Number(button.dataset.woxContext),true);
  });
  root.addEventListener('keydown',event=>{
    if(!event.target.matches('[data-wox-tab]')||!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
    const tabs=[...root.querySelectorAll('[data-wox-tab]')];
    const at=tabs.indexOf(event.target);
    const next=event.key==='Home'?0:event.key==='End'?tabs.length-1:
      (at+(event.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;
    event.preventDefault();
    openTab(tabs[next].dataset.woxTab,true);
  });

  function deepLink(){
    const match=/^#word-order-catalog(?:\/(algorithm|negative))?$/.exec(location.hash);
    if(!match)return;
    document.querySelector('nav.tabs [data-tab="wordorder"]')?.click();
    openTab(match[1]==='negative'?'14':match[1]||'0');
    root.querySelector('#'+id).scrollIntoView({block:'start'});
  }
  openTab('0');
  deepLink();
  window.addEventListener('hashchange',deepLink);
})();
