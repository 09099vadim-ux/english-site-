(() => {
  'use strict';
  const root = document.getElementById('mistakesGrid');
  if (!root || typeof COMMON_MISTAKES === 'undefined') return;
  const escape = value => String(value ?? '').replace(/[&<>"']/g,char=>({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
  })[char]);
  const scopes=[206,164,322,37];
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

  function renderError(item){
    const text=window.MistakeTranslations[item.num];
    const [title,isError,reason]=overrides[item.num]||[item.title,true,item.why];
    const additional=window.MistakeExtraExamples[item.num];
    const examples=item.examples?.length?item.examples.slice(0,2).map(example=>pair(example.en,example.ru)):
      [pair(additional[0],additional[1]),pair(additional[2],additional[3])];
    return '<article class="error-entry"><h4>'+item.num+'. '+escape(title)+'</h4>'+
      '<h5>'+(isError?'Неверная или неподходящая форма':'Вариант из разговора')+'</h5>'+pair(item.wrong,(isError?'Буквально или с тем же смыслом: ':'')+text[0])+
      '<h5>Пояснение</h5><p>'+escape(reason)+'</p><h5>'+(isError?'Правильные варианты':'Другие варианты')+'</h5>'+
      '<div class="wox-examples error-examples">'+pair(item.right,text[1])+examples.join('')+'</div>'+
      '<p><b>Контекст.</b> '+escape(text[2])+'</p></article>';
  }

  function select(index,focus) {
    for(const tab of root.querySelectorAll('[data-error-tab]')){
      const active=Number(tab.dataset.errorTab)===index;
      tab.setAttribute('aria-selected',String(active));tab.tabIndex=active?0:-1;
      if(active&&focus)tab.focus();
    }
    content.style.setProperty('--error-hue',scopes[index%4]);
    content.setAttribute('aria-labelledby','errors-tab-'+index);
    content.innerHTML=COMMON_MISTAKES[index].items.map(renderError).join('');
  }
  root.addEventListener('click',event=>{
    const button=event.target.closest('[data-error-tab]');
    if(button)select(Number(button.dataset.errorTab));
  });
  root.addEventListener('keydown',event=>{
    if(!event.target.matches('[data-error-tab]')||!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
    const count=COMMON_MISTAKES.length, index=Number(event.target.dataset.errorTab);
    const next=event.key==='Home'?0:event.key==='End'?count-1:(index+(event.key==='ArrowRight'?1:-1)+count)%count;
    event.preventDefault();select(next,true);
  });
  select(0);
  if(location.hash==='#typical-errors'){
    document.querySelector('nav.tabs [data-tab="mistakes"]')?.click();
    root.scrollIntoView({block:'start'});
  }
})();
