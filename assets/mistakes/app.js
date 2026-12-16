(() => {
  'use strict';
  const root = document.getElementById('mistakesGrid');
  if (!root || typeof COMMON_MISTAKES === 'undefined') return;
  const escape = value => String(value ?? '').replace(/[&<>"']/g,char=>({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
  })[char]);
  const scopes=[206,164,322,37];
  const subgroups = {
    0:[
      ['Описание и состояние',[1,2,5,13,15]],
      ['Подлежащее, вопрос и отрицание',[3,6,14,20]],
      ['Предлоги и управление',[7,8,9,10,11,12]],
      ['Речь, опыт и длительность',[17,18,19]]
    ],
    2:[
      ['Вежливые просьбы',[4]],
      ['Ударение в числительных',[16]],
      ['Знакомство и приветствие',[22]],
      ['Согласие с отрицанием',[23]]
    ]
  };
  const labels = [
    'Как назвать возраст','Усиление глагола','Вопрос о названии','Тон просьбы',
    'Описание самочувствия','Подлежащее из двух участников','Управление глагола answer','Предлог после depend',
    'Направление со словом home','Язык после speak','Предлоги времени','Управление глагола discuss',
    'Согласие с помощью глагола agree','Двойное отрицание','Разница между bored и boring','Ударение в thirteen и thirty',
    'Адресат после say и tell','Поездка и пребывание','Длительность до настоящего момента','Согласование с somebody и nobody',
    'Магазин и журнал','Ответ при знакомстве','Согласие с отрицанием','Сериал и хлопья','Произношение percent',
    'Притяжательное its и сокращение it’s','Their, there и they’re','Сравнение с than','Результат и влияние',
    'Терять или свободный','Притяжательное your и сокращение you’re','Have в модальной конструкции',
    'Меньше с исчисляемыми словами','Who и whom в вопросах','Пример или уточнение','Who’s и whose',
    'Предлог into и сочетание in to','Принимать и исключать','Пустыня и десерт','Принцип и директор'
  ];
  const overrides = {
    4:['Вежливость просьбы',false,'Give me a pen, please — грамматически правильная прямая просьба. С незнакомым человеком или коллегой Can I have …? и Could you …? обычно звучат мягче.'],
    18:['Опыт поездки: been to и been in',false,'Been to обычно говорит об опыте посещения места. Been in описывает нахождение там и подходит, например, если вы ещё там и говорите о длительности пребывания.'],
    22:['Как ответить при знакомстве',false,'Me too понятно и иногда встречается. You too или Nice to meet you too — привычные ответы, которые прямо возвращают собеседнику его приветствие.'],
    33:['Less и fewer',false,'Fewer предпочтительно в отредактированном тексте с исчисляемым множественным числом: fewer people (меньше людей). Less естественно с неисчисляемыми словами, а также с мерами, ценами и временем: less than ten minutes (меньше десяти минут). Less people встречается в разговоре.'],
    34:['Who и whom в вопросах',false,'В повседневном английском Who did you give the book to? — обычный и правильный вопрос. Whom употребляется как дополнение преимущественно в формальной речи. После предлога в формальном вопросе обычна модель To whom …? (Кому …?).']
  };
  const pair=(en,ru)=>'<div class="wox-example"><p lang="en">'+escape(en)+'</p><p lang="ru">'+escape(ru)+'</p></div>';
  root.classList.add('wox','error-guide');
  root.innerHTML='<nav class="wox-tabs" role="tablist" aria-label="Группы типичных ошибок">'+COMMON_MISTAKES.map((group,i)=>
    '<button type="button" role="tab" id="errors-tab-'+i+'" aria-controls="errors-panel" data-error-tab="'+i+'" style="--error-hue:'+scopes[i%4]+'" aria-selected="false" tabindex="-1">'+escape(group.group)+'</button>').join('')+
    '</nav><div id="errors-panel" role="tabpanel"></div>';
  const content=root.querySelector('#errors-panel');

  function renderError(item,index){
    const text=window.MistakeTranslations[item.num];
    const [title,isError,reason]=overrides[item.num]||[item.title,true,item.why];
    const additional=window.MistakeExtraExamples[item.num];
    const examples=item.examples?.length?item.examples.slice(0,2).map(example=>pair(example.en,example.ru)):
      [pair(additional[0],additional[1]),pair(additional[2],additional[3])];
    return '<article class="error-entry"><div class="error-example-head">'+
      '<p><span class="error-indicator" aria-hidden="true">'+(isError?'✕':'◇')+'</span><span class="error-sr">'+
      (isError?'Неверная или неподходящая форма: ':'Вариант из разговора: ')+'</span><b>'+(index+1)+'.</b> <span lang="en">'+escape(item.wrong)+'</span></p>'+
      '<h4>'+escape(labels[item.num-1]||title)+'</h4></div><p class="error-literal" lang="ru">'+
      escape((isError?'Буквально или с тем же смыслом: ':'')+text[0])+'</p>'+
      '<h5>Пояснение</h5><p>'+escape(reason)+'</p><h5>'+(isError?'Правильные варианты':'Другие варианты')+'</h5>'+
      '<div class="wox-examples error-examples">'+pair(item.right,text[1])+examples.join('')+'</div>'+
      '<p><b>Контекст.</b> '+escape(text[2])+'</p></article>';
  }

  let selectedGroup=0;
  const activeSubgroups=new Map();
  function select(index,focus) {
    selectedGroup=index;
    for(const tab of root.querySelectorAll('[data-error-tab]')){
      const active=Number(tab.dataset.errorTab)===index;
      tab.setAttribute('aria-selected',String(active));tab.tabIndex=active?0:-1;
      if(active&&focus)tab.focus();
    }
    content.style.setProperty('--error-hue',scopes[index%4]);
    content.setAttribute('aria-labelledby','errors-tab-'+index);
    const groups=subgroups[index], items=COMMON_MISTAKES[index].items;
    if(!groups){
      content.innerHTML=items.map(renderError).join('');
      return;
    }
    const active=activeSubgroups.get(index)||0;
    content.innerHTML='<nav class="wox-tabs error-subgroups" role="tablist" aria-label="Темы внутри группы">'+groups.map(([name],i)=>
      '<button type="button" role="tab" id="errors-sub-'+i+'" aria-controls="errors-subpanel" data-error-sub="'+i+'" aria-selected="'+(i===active)+
      '" tabindex="'+(i===active?0:-1)+'">'+escape(name)+'</button>').join('')+
      '</nav><div id="errors-subpanel" role="tabpanel" aria-labelledby="errors-sub-'+active+'">'+
      groups[active][1].map(id=>items.find(item=>item.num===id)).map(renderError).join('')+'</div>';

  }
  root.addEventListener('click',event=>{
    const button=event.target.closest('[data-error-tab],[data-error-sub]');
    if(!button)return;
    if(button.hasAttribute('data-error-tab'))select(Number(button.dataset.errorTab));
    else {
      const index=Number(button.dataset.errorSub);
      activeSubgroups.set(selectedGroup,index);
      select(selectedGroup);
      root.querySelector('[data-error-sub="'+index+'"]').focus({preventScroll:true});
    }
  });
  root.addEventListener('keydown',event=>{
    if(!event.target.matches('[data-error-tab],[data-error-sub]')||!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
    const tabs=[...event.target.parentElement.children], index=tabs.indexOf(event.target), count=tabs.length;
    const next=event.key==='Home'?0:event.key==='End'?count-1:(index+(event.key==='ArrowRight'?1:-1)+count)%count;
    event.preventDefault();
    if(tabs[next].hasAttribute('data-error-tab'))select(next,true);
    else tabs[next].click();
  });
  select(0);
  if(location.hash==='#typical-errors'){
    document.querySelector('nav.tabs [data-tab="mistakes"]')?.click();
    root.scrollIntoView({block:'start'});
  }
})();
