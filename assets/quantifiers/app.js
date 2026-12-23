(()=>{'use strict';function init(){const section=document.querySelector('[data-section="quantifiers"]'),D=window.QuantifierCards;if(!section||!D||section.querySelector('.qn-modern'))return;const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const labels={group:{big:'Много',small:'Мало',other:'Иное'},count:{c:'Исчисляемые',u:'Неисчисляемые',b:'Оба типа'},number:{p:'Множественное',s:'Не множественное',a:'Любое число'}};let tab='all',query='',count='',number='',group='';const byId=new Map(D.map(c=>[c.id,c]));
const help={c:{title:'Исчисляемые существительные',text:'Отдельные предметы, людей или события можно считать: one book — two books, one idea — three ideas, one person — two people. В единственном числе обычно нужен определитель: a book, this idea. Во множественном числе подходят many, (a) few, several.',en:'We have a few chairs, but not much furniture.',ru:'У нас есть несколько стульев, но немного мебели.'},u:{title:'Неисчисляемые существительные',text:'В данном значении вещество, деятельность или понятие представлено без подсчёта отдельных единиц: water, money, advice, information, furniture, equipment, news. Обычно нет a/an и обычного множественного числа. Считать можно порции: two glasses of water, three pieces of advice. Важна английская модель, а не русский перевод.',en:'I need some advice and two pieces of information.',ru:'Мне нужен совет и два отдельных сведения.'},b:{title:'Оба типа существительных',text:'Форма подходит и к исчисляемым, и к неисчисляемым: a lot of books / a lot of water. Это не значит, что допустимо любое число: a lot of book неверно. Исчисляемость зависит от значения: coffee — напиток, two coffees — две порции кофе.',en:'We have a lot of books and a lot of information.',ru:'У нас много книг и много информации.'}};
const root=document.createElement('div');root.className='qn-modern';root.id='quantifier-cards';const legacy=section.querySelector('[data-qa-root="qn"]');if(legacy){const details=document.createElement('details');details.className='qn-legacy';details.innerHTML='<summary>Дополнительные материалы, таблицы и упражнения</summary>';legacy.before(root,details);details.append(legacy);}else section.append(root);
root.innerHTML='<nav class="qn-tabs" role="tablist" aria-label="Группы квантификаторов">'+[['all','Общий список'],['big','Много'],['small','Мало'],['other','Иное']].map(([id,title])=>'<button type="button" role="tab" id="qn-tab-'+id+'" aria-controls="qn-results" data-qn-tab="'+id+'" aria-selected="'+(id===tab)+'">'+title+'</button>').join('')+'</nav><div class="qn-toolbar"><label class="qn-search">Поиск<input type="search" data-qn-search placeholder="Форма, значение или пример"></label><label>Исчисляемость<select data-qn-filter="count"><option value="">Все</option><option value="c">С исчисляемыми</option><option value="u">С неисчисляемыми</option><option value="b">С обоими типами</option></select></label><label>Число существительного<select data-qn-filter="number"><option value="">Все</option><option value="p">Множественное</option><option value="s">Не множественное</option><option value="a">Любое число</option></select></label><label data-qn-category>Значение<select data-qn-filter="group"><option value="">Все</option><option value="big">Много</option><option value="small">Мало</option><option value="other">Иное</option></select></label><button type="button" data-qn-help="c">Что такое исчисляемые?</button><button type="button" data-qn-help="u">Что такое неисчисляемые?</button></div><p class="qn-note">Маркеры описывают существительное в основной конструкции, а не число глагола. «Не множественное» — единственное число или неисчисляемое употребление. После of возможна другая модель; она поясняется в сравнении. «Любое число» означает несколько допустимых моделей, а не любую форму: a lot of books / water, но не a lot of book. «Много / Мало» — смысл формы без отрицания; вопросы и отрицания могут менять смысл всей фразы.</p><div class="qn-global-help" hidden></div><p class="qn-status" role="status" aria-live="polite"></p><div id="qn-results" class="qn-grid" role="tabpanel" aria-labelledby="qn-tab-all"></div>';
const grid=root.querySelector('.qn-grid');
const scenarios={
  "big": [
    {
      "title": "Люди и предметы",
      "rows": [
        [
          "many",
          "Студенты с подработкой"
        ],
        [
          "manyof",
          "Друзья в сфере технологий"
        ],
        [
          "lnumber",
          "Много жалоб на ошибку"
        ],
        [
          "lots",
          "Рестораны в центре"
        ],
        [
          "toomany",
          "Пробки в час пик"
        ],
        [
          "many",
          "Не так много заявок",
          "We didn’t get many applications.",
          "Мы получили не так много заявок.",
          "Заявки можно пересчитать. В отрицании many звучит естественно."
        ],
        [
          "manyof",
          "Знакомые участники встречи",
          "Many of us have met before.",
          "Многие из нас уже встречались.",
          "Группа обозначена местоимением us, поэтому перед ним нужно of."
        ],
        [
          "alot lots",
          "На концерте много семей",
          "There were a lot of families at the concert.",
          "На концерте было много семей.",
          "Обе формы естественны в разговоре о множестве семей. Lots of звучит чуть свободнее."
        ],
        [
          "lnumber",
          "Много заявок в отчёте",
          "A large number of applications arrived late.",
          "Много заявок поступило с опозданием.",
          "В официальном отчёте подчёркиваем большое число отдельных заявок."
        ],
        [
          "toomany",
          "Открытые вкладки мешают",
          "I have too many tabs open.",
          "У меня открыто слишком много вкладок.",
          "Вкладок больше, чем удобно. Too передаёт избыток."
        ]
      ]
    },
    {
      "title": "Вещества и объём",
      "rows": [
        [
          "much",
          "Предстоит много работы"
        ],
        [
          "alot",
          "Дождливая неделя"
        ],
        [
          "agreatdeal",
          "Проект потребовал усилий"
        ],
        [
          "lamount",
          "Поток данных от датчика"
        ],
        [
          "toomuch",
          "Переслащённый напиток"
        ],
        [
          "much",
          "Вопрос о свободном времени",
          "Do you have much free time?",
          "У тебя много свободного времени?",
          "Time здесь обозначает длительность. В вопросе естественно much."
        ],
        [
          "lots alot",
          "Хватает места для гостей",
          "We have lots of room for guests.",
          "У нас много места для гостей.",
          "Room здесь означает пространство. Оба варианта сочетаются с неисчисляемым значением."
        ],
        [
          "agreatdeal",
          "Задача требует терпения",
          "This puzzle takes a great deal of patience.",
          "Эта головоломка требует огромного терпения.",
          "Подчёркиваем значительную степень качества, которое нельзя пересчитать."
        ],
        [
          "lamount",
          "Большой расход воды",
          "The factory uses a large amount of water.",
          "Завод расходует большое количество воды.",
          "Важен измеримый объём вещества, поэтому выбираем amount."
        ],
        [
          "toomuch",
          "Шум мешает уснуть",
          "There’s too much noise to sleep.",
          "Слишком шумно, чтобы заснуть.",
          "Noise обозначает общий шум. Его уровень выше допустимого."
        ]
      ]
    }
  ],
  "small": [
    {
      "title": "Люди и предметы",
      "rows": [
        [
          "few",
          "Зимой почти нет туристов"
        ],
        [
          "afew",
          "Есть вопросы по договору"
        ],
        [
          "toofew",
          "Занятие пришлось отменить"
        ],
        [
          "notenough",
          "Стульев на всех не хватит"
        ],
        [
          "afewof",
          "Коллеги опоздали на звонок"
        ],
        [
          "few",
          "Почти никто не откликнулся",
          "Few neighbors replied.",
          "Мало кто из соседей ответил.",
          "Отсутствие артикля подчёркивает разочарование малым числом ответов."
        ],
        [
          "afew",
          "Остались свободные билеты",
          "We still have a few tickets.",
          "У нас ещё есть несколько билетов.",
          "Акцент на том, что билеты пока есть."
        ],
        [
          "afewof",
          "Выбрать фотографии из альбома",
          "I saved a few of the photos.",
          "Я сохранил несколько из этих фотографий.",
          "Выбираем часть уже известного набора."
        ],
        [
          "toofew",
          "Мало игроков для матча",
          "Too few players showed up for a game.",
          "Для игры пришло слишком мало игроков.",
          "Игроков можно пересчитать, а для игры нужно больше."
        ],
        [
          "notenough",
          "Недостаточно мест в машине",
          "There are not enough seats for everyone.",
          "Мест на всех не хватает.",
          "Важна нехватка относительно числа пассажиров."
        ]
      ]
    },
    {
      "title": "Вещества и время",
      "rows": [
        [
          "little",
          "Надежды почти нет"
        ],
        [
          "alittle",
          "Прошу немного помощи"
        ],
        [
          "abit",
          "Нужно время подумать"
        ],
        [
          "toolittle",
          "Недосып во время экзаменов"
        ],
        [
          "alittleof",
          "Попробовать чужой суп"
        ],
        [
          "little",
          "Почти нет времени",
          "We have little time left.",
          "У нас почти не осталось времени.",
          "Подчёркиваем нехватку времени. Little звучит сдержанно и серьёзно."
        ],
        [
          "alittle abit",
          "Добавить немного молока",
          "Add a little milk.",
          "Добавь немного молока.",
          "Нужна небольшая порция. В разговоре можно также сказать a bit of milk."
        ],
        [
          "abit",
          "Немного удачи",
          "We need a bit of luck.",
          "Нам нужно немного удачи.",
          "Разговорное выражение смягчает оценку количества."
        ],
        [
          "toolittle",
          "Растению темно",
          "This plant gets too little light.",
          "Этому растению достаётся слишком мало света.",
          "Света меньше, чем нужно для роста."
        ],
        [
          "alittleof",
          "Остаток конкретной краски",
          "I used a little of the blue paint.",
          "Я использовал немного синей краски.",
          "Of указывает на часть известного запаса краски."
        ]
      ]
    }
  ],
  "other": [
    {
      "title": "Количество и запас",
      "rows": [
        [
          "plenty",
          "Времени с запасом"
        ],
        [
          "anumber",
          "Ряд сотрудников обратился"
        ],
        [
          "thenumber",
          "Растёт число пользователей"
        ],
        [
          "several",
          "Звонил несколько раз"
        ],
        [
          "some",
          "Нужны яйца для рецепта"
        ],
        [
          "enough",
          "Успеем ли закончить?"
        ],
        [
          "enoughof",
          "Хватит ли синей краски?"
        ],
        [
          "howmany",
          "Сколько человек в команде?"
        ],
        [
          "howmuch",
          "Сколько времени нужно?"
        ],
        [
          "plenty",
          "Мест больше, чем нужно",
          "There’s plenty of space in the garage.",
          "В гараже места с избытком.",
          "Plenty of подчёркивает запас сверх необходимого."
        ]
      ]
    },
    {
      "title": "Часть и целое",
      "rows": [
        [
          "someof",
          "Часть студентов осталась"
        ],
        [
          "all",
          "Правило для всех пассажиров"
        ],
        [
          "allof",
          "Забронированы все номера"
        ],
        [
          "whole",
          "Весь день в лаборатории"
        ],
        [
          "most",
          "Привычки большинства людей"
        ],
        [
          "mostof",
          "Большинство сотрудников компании"
        ],
        [
          "muchof",
          "Часть города без света"
        ],
        [
          "some",
          "Предлагаю чай",
          "Would you like some tea?",
          "Хотите чаю?",
          "Предлагаем реальный напиток и допускаем согласие, поэтому some уместно в вопросе."
        ],
        [
          "allof",
          "Включая всех нас",
          "All of us agreed.",
          "Мы все согласились.",
          "Перед личным местоимением us после all нужно of."
        ],
        [
          "whole",
          "Прочитать книгу целиком",
          "She read the whole book.",
          "Она прочла всю книгу.",
          "Одну книгу рассматриваем как единое целое от начала до конца."
        ]
      ]
    },
    {
      "title": "Каждый и любой",
      "rows": [
        [
          "each",
          "Своя ванная в каждом номере"
        ],
        [
          "eachof",
          "У каждой коробки своя метка"
        ],
        [
          "every",
          "Правило для каждого студента"
        ],
        [
          "any",
          "Есть ли вопросы?"
        ],
        [
          "anyof",
          "Кто-нибудь из вас был в Сиэтле?"
        ],
        [
          "any",
          "Свободный выбор цвета",
          "Pick any color.",
          "Выбери любой цвет.",
          "Подходит любой вариант, ограничений по цвету нет."
        ],
        [
          "each every",
          "Личный ключ для каждого",
          "Each guest gets a key.",
          "Каждый гость получает ключ.",
          "Each выделяет отдельного гостя. Every передаёт то же правило для всех без исключения."
        ],
        [
          "every",
          "Регулярный интервал",
          "The bus comes every ten minutes.",
          "Автобус приходит каждые десять минут.",
          "Every обозначает повторение через одинаковый интервал времени."
        ],
        [
          "eachof",
          "Раздать всем по карте",
          "Each of you gets a map.",
          "Каждый из вас получает карту.",
          "Каждого рассматриваем по отдельности, поэтому глагол стоит в единственном числе."
        ],
        [
          "anyof",
          "Подойдёт любой из ключей",
          "Any of these keys will work.",
          "Подойдёт любой из этих ключей.",
          "Известен набор ключей. Выбор внутри него свободный."
        ]
      ]
    },
    {
      "title": "Два варианта",
      "rows": [
        [
          "both",
          "Достоинства обоих вариантов"
        ],
        [
          "bothof",
          "Два принтера без чернил"
        ],
        [
          "either",
          "Выбрать сторону"
        ],
        [
          "eitherof",
          "Спросить двоих о ключах"
        ],
        [
          "neither",
          "Оба ответа неверны"
        ],
        [
          "neitherof",
          "Оба кандидата без опыта"
        ],
        [
          "both",
          "Закрыты два окна",
          "Both windows are closed.",
          "Оба окна закрыты.",
          "Условие выполняется одновременно для двух предметов."
        ],
        [
          "bothof",
          "Мы вдвоём",
          "Both of us can swim.",
          "Мы оба умеем плавать.",
          "Пара обозначена местоимением us, перед которым требуется of."
        ],
        [
          "either",
          "Любой из двух дней",
          "Either day works for me.",
          "Мне подходит любой из двух дней.",
          "Достаточно выбрать один день. Оба допустимы."
        ],
        [
          "neither",
          "Ни один маршрут не подходит",
          "Neither route is safe.",
          "Ни один из двух маршрутов не безопасен.",
          "Отрицание относится к обоим вариантам. После neither стоит единственное число."
        ]
      ]
    },
    {
      "title": "Отсутствие и добавление",
      "rows": [
        [
          "no",
          "Закончилось молоко"
        ],
        [
          "none",
          "Ответ о числе оставшихся мест",
          "How many seats are left? None.",
          "Сколько мест осталось? Ни одного.",
          "Слово seats уже названо, поэтому можно ответить одним none."
        ],
        [
          "noneof",
          "Никто из коллег не видел письмо"
        ],
        [
          "more",
          "Нужны дополнительные добровольцы"
        ],
        [
          "manymore",
          "Записалось намного больше людей"
        ],
        [
          "muchmore",
          "Работа заняла больше времени"
        ],
        [
          "no",
          "Нет свободных комнат",
          "We have no rooms available.",
          "У нас нет свободных номеров.",
          "No ставим непосредственно перед словом rooms."
        ],
        [
          "noneof",
          "Ни одно из писем",
          "None of the letters arrived.",
          "Ни одно из писем не дошло.",
          "Говорим о конкретном наборе писем, поэтому после none стоит of."
        ],
        [
          "more",
          "Добавка супа",
          "Would you like more soup?",
          "Хотите ещё супа?",
          "More выражает дополнительное количество без указания точной порции."
        ],
        [
          "enoughof",
          "Разговор надоел",
          "I’ve had enough of this argument.",
          "С меня хватит этого спора.",
          "В выражении have had enough of речь о пределе терпения."
        ]
      ]
    },
    {
      "title": "Сравнение количеств",
      "rows": [
        [
          "themost",
          "Команда с максимумом очков"
        ],
        [
          "fewer",
          "Меньше ошибок в программе"
        ],
        [
          "manyfewer",
          "Заметно меньше жалоб"
        ],
        [
          "fewest",
          "Минимум ошибок у команды"
        ],
        [
          "less",
          "Сократить потребление сахара"
        ],
        [
          "muchless",
          "Большая экономия электричества"
        ],
        [
          "least",
          "Минимальный расход топлива"
        ],
        [
          "fewer",
          "Стало меньше машин",
          "There are fewer cars today.",
          "Сегодня машин меньше.",
          "Сравниваем число отдельных машин, поэтому выбираем fewer."
        ],
        [
          "less",
          "Уходит меньше времени",
          "The new route takes less time.",
          "Новый маршрут занимает меньше времени.",
          "Сравниваем длительность как величину, поэтому подходит less."
        ],
        [
          "themost",
          "Больше всего воды",
          "Which crop needs the most water?",
          "Какой культуре нужно больше всего воды?",
          "Из нескольких культур выделяем ту, у которой максимальная потребность в воде."
        ]
      ]
    }
  ]
};
let guiding=false,topic=0,scenario=0;
const guide=document.createElement('div');
guide.className='qn-guide';
root.querySelector('.qn-tabs').after(guide);
function guideAnswer([ids,,en,ru,why]){
  const cards=ids.split(' ').map(id=>byId.get(id));
  return cards.map((c,i)=>{
    const example=c.example;
    let sentence=en||example.en;
    if(i)sentence=sentence.replace(new RegExp(cards[0].form,'i'),m=>m[0]===m[0].toUpperCase()?c.form[0].toUpperCase()+c.form.slice(1):c.form);
    return '<article><h4 lang="en">'+esc(c.form)+'</h4><strong>'+esc(c.meaning)+'</strong><p lang="en">'+esc(sentence)+'</p><p>'+esc(ru||example.ru)+'</p></article>';
  }).join('')+'<p class="qn-why">'+esc(why||cards[0].example.why)+'</p>';
}
function showGuide(){
  root.classList.toggle('qn-guiding',guiding);
  guide.hidden=tab==='all';
  if(guide.hidden)return;
  const buttons=(key,items,current)=>'<div class="qn-'+key+'">'+items.map((label,i)=>'<button type="button" data-guide="'+key+'" data-index="'+i+'" aria-pressed="'+(i===current)+'">'+esc(label)+'</button>').join('')+'</div>';
  const groups=scenarios[tab],rows=groups[topic].rows;
  guide.innerHTML=buttons('mode',['Карточки','Алгоритм выбора'],Number(guiding))+(guiding?
    buttons('topic',groups.map(g=>g.title),topic)+buttons('scenario',rows.map(r=>r[1]),scenario)+
    '<div class="qn-answer" aria-live="polite">'+guideAnswer(rows[scenario])+'</div>':'');
}
guide.addEventListener('click',e=>{
  const b=e.target.closest('[data-guide]');
  if(!b)return;
  const i=Number(b.dataset.index),key=b.dataset.guide;
  if(key==='mode')guiding=!!i;
  if(key==='topic'){topic=i;scenario=0;}
  if(key==='scenario')scenario=i;
  showGuide();
  guide.querySelector('[data-guide="'+key+'"][data-index="'+i+'"]').focus({preventScroll:true});
});

function markers(c,full=true){return '<div class="qn-markers">'+(full?'<span class="qn-marker qn-g-'+c.group+'">'+labels.group[c.group]+'</span>':'')+'<button type="button" class="qn-marker qn-c-'+c.count+'" data-qn-help="'+c.count+'" aria-label="Справка: '+labels.count[c.count]+'">'+labels.count[c.count]+' ⓘ</button><span class="qn-marker qn-n-'+c.number+'">'+labels.number[c.number]+'</span></div>';}
function example(c){return '<div class="qn-example"><p lang="en">'+esc(c.example.en)+'</p><p lang="ru">'+esc(c.example.ru)+'</p></div>';}
function nuance(card) {
  if (card.id === 'enough') return 'Показывает, что количества хватает для цели. Подходит к исчисляемым во множественном числе и к неисчисляемым.';
  if (card.id === 'plenty') return 'Показывает, что чего-то хватает с запасом. Подходит к исчисляемым во множественном числе и к неисчисляемым.';
  if (card.id === 'any') return 'В вопросах и отрицаниях указывает на любое количество. В утверждениях может обозначать свободный выбор.';
  return card.m.split(/(?<=[.!?])\s+(?=[А-ЯЁ«])/u).slice(0, 2).join(' ');
}
function render(){showGuide();const q=query.toLowerCase().replace(/ё/g,'е').trim();const items=D.filter(c=>(tab==='all'||c.group===tab)&&(!group||tab!=='all'||c.group===group)&&(!count||c.count===count||(count!=='b'&&c.count==='b'))&&(!number||c.number===number||(number!=='a'&&c.number==='a'))&&!(count==='u'&&number==='p')&&!(count==='c'&&number==='s'&&c.count==='b'&&!['all','allof','any','anyof','no','some','someof','none','noneof','more'].includes(c.id))&&[c.form,c.meaning,c.feature,c.example.en,c.example.ru].join(' ').toLowerCase().replace(/ё/g,'е').includes(q));root.querySelector('[data-qn-category]').hidden=tab!=='all';root.querySelectorAll('[data-qn-tab]').forEach(b=>{const on=b.dataset.qnTab===tab;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;});grid.setAttribute('aria-labelledby','qn-tab-'+tab);root.querySelector('.qn-status').textContent='Показано '+items.length+' из '+D.filter(c=>tab==='all'||c.group===tab).length;grid.innerHTML=items.map(c=>'<article class="qn-card" data-qn-id="'+c.id+'"><div class="qn-face"><header><h4 lang="en">'+esc(c.form)+'</h4><p>'+esc(c.meaning)+'</p></header>'+markers(c,tab==='all')+example(c)+'<p class="qn-nuance">'+esc(nuance(c))+'</p><button type="button" class="qn-compare" data-qn-open aria-expanded="false">⇄ Сравнение</button></div><div class="qn-overlay" hidden></div></article>').join('')||'<p class="qn-empty">Нет совпадений. Измените поиск или фильтры.</p>';}
function helpBody(key){const h=help[key];return '<h5>'+h.title+'</h5><p>'+esc(h.text)+'</p><p lang="en">'+esc(h.en)+'</p><p lang="ru">'+esc(h.ru)+'</p>';}
function close(card){card.querySelector('.qn-overlay').hidden=true;card.querySelector('.qn-face').hidden=false;card.querySelector('[data-qn-open]').setAttribute('aria-expanded','false');card.querySelector('[data-qn-open]').focus({preventScroll:true});delete card.dataset.qnPane;}
const comparison = document.createElement('dialog');
comparison.className = 'qn-dialog';
comparison.setAttribute('aria-labelledby', 'qn-comparison-title');
root.append(comparison);
let comparisonCard;
let comparisonMode;

function open(card, mode) {
  comparisonCard = card;
  const c = byId.get(card.dataset.qnId);
  comparisonMode = mode || (c.visual.length ? 'visual' : 'semantic');
  const ids = c[comparisonMode];
  const notes = c.comparisonNotes.filter(n => n.ids.length >= 2 && n.ids.every(id => ids.includes(id)));
  const tabs = [['visual', 'Похожие по форме'], ['semantic', 'Близкие по смыслу']];
  comparison.innerHTML = `
    <header class="qn-overlay-head">
      <h4 id="qn-comparison-title">Сравнение · ${esc(c.form)}</h4>
      <button type="button" data-qn-dialog-close aria-label="Закрыть сравнение" autofocus>×</button>
    </header>
    <div class="qn-inner-tabs" role="group" aria-label="Вид сравнения">
      ${tabs.filter(([key]) => c[key].length).map(([key, title]) =>
        `<button type="button" data-qn-dialog-mode="${key}" aria-pressed="${key === comparisonMode}">${title}</button>`).join('')}
    </div>
    <div class="qn-dialog-body">
      <div class="qn-comparison qn-comparison-${ids.length}">
        ${ids.map(id => {
          const word = byId.get(id);
          return `<section><h5 lang="en">${esc(word.form)}</h5>
            <p class="qn-reading">${esc(word.meaning)}</p>
            ${example(word)}<p class="qn-detail-text">${esc(nuance(word))}</p></section>`;
        }).join('')}
      </div>
      ${notes.length ? `<div class="qn-conclusion"><h5>В чём разница</h5><p>${esc(notes[0].text)}</p></div>` : ''}
      ${ids.includes('alot') || ids.includes('lots') ? '<p class="qn-usage-tip">Правильные формы — a lot of и lots of.</p>' : ''}
    </div>`;
  if (!comparison.open) {
    comparison.showModal();
    card.querySelector('[data-qn-open]').setAttribute('aria-expanded', 'true');
  } else {
    comparison.querySelector('[aria-pressed="true"]').focus();
  }
}

comparison.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (button?.hasAttribute('data-qn-dialog-close')) comparison.close();
  if (button?.dataset.qnDialogMode) open(comparisonCard, button.dataset.qnDialogMode);
});
comparison.addEventListener('pointerdown', event => {
  comparison.dataset.onBackdrop = String(event.target === comparison);
});
comparison.addEventListener('click', event => {
  if (event.target === comparison && comparison.dataset.onBackdrop === 'true') comparison.close();
});
comparison.addEventListener('close', () => {
  const trigger = comparisonCard?.querySelector('[data-qn-open]');
  trigger?.setAttribute('aria-expanded', 'false');
  trigger?.focus({preventScroll: true});
});
root.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const card=b.closest('.qn-card');if(b.dataset.qnTab){tab=b.dataset.qnTab;guiding=false;topic=scenario=0;render();}else if(b.hasAttribute('data-qn-open'))open(card);else if(b.dataset.qnHelp){const key=b.dataset.qnHelp;if(card){const overlay=card.querySelector('.qn-overlay');overlay.innerHTML='<header class="qn-overlay-head"><h4>Справка</h4><button type="button" data-qn-help-close aria-label="Закрыть справку">×</button></header><div class="qn-overlay-body">'+helpBody(key)+'</div>';card.querySelector('.qn-face').hidden=true;overlay.hidden=false;overlay.querySelector('button').focus({preventScroll:true});}else{const h=root.querySelector('.qn-global-help');h.hidden=false;h.innerHTML='<button type="button" data-qn-global-close aria-label="Закрыть справку">×</button>'+helpBody(key);h.querySelector('button').focus({preventScroll:true});}}else if(b.hasAttribute('data-qn-help-close')){close(card);}else if(b.hasAttribute('data-qn-global-close')){root.querySelector('.qn-global-help').hidden=true;root.querySelector('[data-qn-help="c"]').focus({preventScroll:true});}});
root.addEventListener('input',e=>{if(e.target.matches('[data-qn-search]')){query=e.target.value;render();}});root.addEventListener('change',e=>{const f=e.target.dataset.qnFilter;if(!f)return;if(f==='count')count=e.target.value;if(f==='number')number=e.target.value;if(f==='group')group=e.target.value;render();});root.addEventListener('keydown',e=>{if(e.key==='Escape'){const card=e.target.closest('.qn-card');if(card&&!card.querySelector('.qn-overlay').hidden){e.preventDefault();const helpClose=card.querySelector('[data-qn-help-close]');if(helpClose)helpClose.click();else close(card);}else if(!root.querySelector('.qn-global-help').hidden)root.querySelector('[data-qn-global-close]').click();}if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)&&e.target.getAttribute('role')==='tab'){e.preventDefault();const bs=[...e.target.parentElement.querySelectorAll('[role="tab"]')],i=bs.indexOf(e.target),next=e.key==='Home'?0:e.key==='End'?bs.length-1:(i+(e.key==='ArrowRight'?1:-1)+bs.length)%bs.length;bs[next].click();bs[next].focus({preventScroll:true});}});
function deep(){if(!location.hash.startsWith('#quantifiers'))return;document.querySelector('[data-tab="quantifiers"]')?.click();const id=location.hash.split('/')[1];if(['all','big','small','other'].includes(id)){tab=id;guiding=id!=='all'&&location.hash.endsWith('/guide');topic=scenario=0;render();}root.scrollIntoView({block:'start'});}render();deep();window.addEventListener('hashchange',deep);
}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();})();
