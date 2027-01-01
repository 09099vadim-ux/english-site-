(() => {
  const groups=[
    ['max','Всё и без предела','#8359bd'],
    ['high','Большинство и много','#357dc1'],
    ['mid','Часть и несколько','#138972'],
    ['low','Мало и единицы','#bf7437'],
    ['zero','Ничего и ноль','#bd4c70']
  ];
  const entries=[];
  function add(key,lines){
    for(const line of lines.trim().split('\n')){
      const [word,ru,note,en,tr,level]=line.split('|');
      entries.push([key,word,ru,note,en,tr,level]);
    }
  }
  add('max',`
all|все, всё|Вся группа или весь объём без исключений.|All the seats are taken.|Все места заняты.|A1
every|каждый|Охватывает всю группу. Существительное в единственном числе.|Every seat is taken.|Каждое место занято.|A1
each|каждый по отдельности|Акцент на отдельных участниках группы.|Each guest got a key.|Каждый гость получил ключ.|A2
both|оба, обе|Вся группа состоит из двух.|Both doors are locked.|Обе двери заперты.|A1
the whole|весь, целый|Один предмет или период целиком.|I read the whole book.|Я прочитал всю книгу.|A2
the entire|весь, целиком|Подчёркивает полный охват, часто в нейтральной письменной речи.|The entire team showed up.|Пришла вся команда.|B1
every single|все до одного|Усиление перед существительным в единственном числе.|I checked every single page.|Я проверил все страницы до одной.|B1
countless|бесчисленные|Так много отдельных вещей, что их трудно сосчитать.|We made countless attempts.|Мы предприняли бесчисленное множество попыток.|B2
innumerable|неисчислимые|Книжное слово перед существительным во множественном числе.|There are innumerable ways to help.|Помочь можно бесчисленным множеством способов.|C1
an endless supply of|неиссякаемый запас|Часто преувеличение. Запас словно никогда не кончается.|She has an endless supply of ideas.|У неё неиссякаемый запас идей.|B2
an infinite number of|бесконечно много|В математике у количества действительно нет предела.|There are an infinite number of points on a line.|На прямой бесконечно много точек.|C1
unlimited|неограниченный|Верхняя граница не задана.|We have unlimited access.|У нас неограниченный доступ.|B2`);
  add('high',`
almost all|почти все, почти всё|Остаётся небольшое исключение.|Almost all the lights were on.|Горел почти весь свет.|A2
the vast majority of|подавляющее большинство|Намного больше половины, точная доля не указана.|The vast majority of voters agreed.|Подавляющее большинство избирателей согласилось.|B2
most|большинство, большая часть|Перед конкретной группой с the добавьте of.|Most of the work is done.|Большая часть работы сделана.|A2
more than half|больше половины|Уточняет нижнюю границу доли.|More than half the class voted.|Проголосовало больше половины класса.|B1
many|много|С исчисляемыми во множественном числе.|How many tickets do we need?|Сколько билетов нам нужно?|A1
much|много|С неисчисляемыми, особенно в вопросах и отрицаниях.|We don’t have much time.|У нас мало времени.|A1
a lot of|много|И с предметами, и с веществами. Обычно в разговоре.|We got a lot of snow.|У нас выпало много снега.|A1
lots of|много, масса|Непринуждённый вариант с обоими типами существительных.|Lots of people walked home.|Многие пошли домой пешком.|A2
a great deal of|очень много|С неисчисляемыми, часто об усилиях и времени.|It took a great deal of effort.|Это потребовало больших усилий.|B2
a large number of|большое количество|Перед исчисляемыми во множественном числе.|A large number of flights were canceled.|Отменили много рейсов.|B1
a large amount of|большой объём|Перед неисчисляемым существительным.|It uses a large amount of water.|На это уходит много воды.|B1
numerous|многочисленные|Письменный вариант перед существительным во множественном числе.|We received numerous requests.|Мы получили множество запросов.|B2
a multitude of|множество|Подчёркивает обилие, часто и разнообразие.|We faced a multitude of problems.|Мы столкнулись с множеством проблем.|C1
plenty of|более чем достаточно|Количество оценивают относительно потребности.|There’s plenty of room.|Места больше чем достаточно.|A2
tons of|уйма, куча|Разговорное преувеличение, без буквального взвешивания.|I have tons of homework.|У меня куча домашней работы.|B1
a bunch of|куча, целая группа|В США часто о неопределённом числе людей или предметов.|A bunch of friends came over.|Ко мне зашла целая компания друзей.|B1
loads of|масса, уйма|Неформально о большом количестве.|We had loads of fun.|Мы отлично повеселились.|B1
a ton of|очень много|В разговоре усиливает оценку объёма.|It saved us a ton of time.|Это сэкономило нам уйму времени.|B1
more than enough|с лихвой, выше крыши|Запас превышает то, что нужно.|We have more than enough food.|Еды у нас с лихвой хватит.|B1
too many|слишком много штук|Лишние предметы можно пересчитать.|I packed too many shirts.|Я взял слишком много рубашек.|A2
too much|слишком много|Избыток вещества, времени или другой неисчисляемой величины.|I added too much salt.|Я добавил слишком много соли.|A2
a heaping spoonful of|ложка с горкой|Описывает, насколько наполнена ложка.|Add a heaping spoonful of sugar.|Добавь ложку сахара с горкой.|B2`);
  add('mid',`
half of|половина|Две равные части целого.|Half of the pizza is gone.|Половину пиццы уже съели.|A2
some|несколько, некоторое количество|Точное число или объём не сообщают.|I brought some snacks.|Я принёс немного закусок.|A1
several|несколько|Обычно больше двух, точной верхней границы нет.|I called several times.|Я звонил несколько раз.|A2
a number of|ряд, несколько|С множественным числом и глаголом во множественном числе.|A number of stores are closed.|Ряд магазинов закрыт.|B1
a few|несколько|Есть небольшое число предметов. Акцент на их наличии.|I have a few ideas.|У меня есть несколько идей.|A2
a handful of|горстка, считаные|Буквально помещается в ладони или образно о небольшой группе.|Only a handful of fans stayed.|Осталась лишь горстка болельщиков.|B2
enough|достаточно|Ровно столько или больше, сколько нужно для цели.|Do we have enough gas?|Нам хватит бензина?|A2
a dozen|дюжина|Ровно двенадцать штук.|I bought a dozen eggs.|Я купил дюжину яиц.|B1
a pool of|круг, общий запас|Группа для отбора или совместного использования. Размер не задан.|We have a pool of candidates.|У нас есть круг кандидатов.|B2
a portion of|часть, порция|Доля целого без точного размера.|Save a portion of your income.|Откладывай часть дохода.|B1`);
  add('low',`
a couple of|пара, два|Обычно два. В неформальном разговоре иногда несколько.|Give me a couple of minutes.|Дай мне пару минут.|A2
a pair of|пара|Два связанных предмета или один парный предмет.|I bought a pair of socks.|Я купил пару носков.|A2
one|один, одна штука|Заменяет уже названный исчисляемый предмет.|I’ll take one.|Возьму одну штуку.|A1
a single|один-единственный|Подчёркивает, что предмет всего один.|A single light was on.|Горела одна-единственная лампа.|B1
a piece of|штука, единица, кусок|Позволяет считать отдельные единицы неисчисляемого.|Can I give you a piece of advice?|Можно дать тебе один совет?|A2
few|мало, немногие|С исчисляемыми. Часто меньше, чем хотелось бы.|Few people signed up.|Записалось мало людей.|B1
very few|очень мало|Усиливает нехватку отдельных предметов.|Very few tickets remain.|Осталось очень мало билетов.|B1
little|мало|С неисчисляемыми. Подчёркивает нехватку.|We have little hope.|У нас мало надежды.|B1
a little|немного|С неисчисляемыми. Какое-то количество всё же есть.|We have a little time left.|У нас осталось немного времени.|A2
a bit of|чуть-чуть|Разговорно о небольшом объёме.|Add a bit of milk.|Добавь чуть-чуть молока.|A2
a pinch of|щепотка|Столько, сколько можно взять кончиками пальцев.|Add a pinch of salt.|Добавь щепотку соли.|B1
a drop of|капля|О малом количестве жидкости.|I need a drop of oil.|Мне нужна капля масла.|A2
a fraction of|малая доля|В сравнении с исходным количеством или ценой.|It costs a fraction of the original price.|Это стоит лишь малую часть первоначальной цены.|B2
hardly any|почти нет|Оба типа существительных. Дополнительное отрицание не требуется.|There’s hardly any coffee left.|Кофе почти не осталось.|B1
almost none|почти ничего, почти никто|Количество близко к нулю, но может быть ненулевым.|Almost none of the seeds grew.|Почти ни одно семя не проросло.|B1`);
  add('zero',`
zero|ноль|Точный числовой результат.|We scored zero points.|Мы набрали ноль очков.|A1
no|ни одного, никакого|Ставится прямо перед существительным.|There’s no milk left.|Молока совсем не осталось.|A1
none|нисколько, ни одного|Самостоятельно заменяет существительное или используется с of.|None of the keys fit.|Ни один ключ не подходит.|A2
not any|нисколько, ни одного|Any употребляют после отрицания при глаголе.|We don’t have any cash.|У нас совсем нет наличных.|A1
nothing|ничего|Самостоятельное отрицательное местоимение для вещей.|Nothing was missing.|Ничего не пропало.|A1
nobody|никто|Об отсутствии людей. Сказуемое в единственном числе.|Nobody answered.|Никто не ответил.|A1
neither|ни один из двух|Отрицает оба варианта пары.|Neither option works.|Ни один из двух вариантов не подходит.|B1
not a single|ни единого|Усиленное отрицание перед исчисляемым в единственном числе.|Not a single seat was free.|Не было ни одного свободного места.|B1
not a drop|ни капли|Полное отсутствие жидкости.|There’s not a drop left.|Не осталось ни капли.|B1
empty|пустой|О предмете, внутри которого ничего нет.|The box is empty.|Коробка пуста.|A1
zilch|ноль, ничегошеньки|Разговорное американское слово для нулевого результата.|We got zilch.|Мы ничегошеньки не получили.|C1`);
  const comparisons={
    near:[
      [['a lot of','lots of','tons of','loads of'],'Все обозначают обилие. A lot of нейтральнее в разговоре, tons of и loads of звучат более эмоционально.'],
      [['countless','innumerable'],'Оба передают неисчислимость. Innumerable звучит более книжно.'],
      [['a little','a bit of'],'Перед milk подходят оба варианта. A bit of звучит разговорнее.'],
      [['a few','several','a handful of'],'Все подходят для небольшой группы. A handful of подчёркивает малочисленность, several обычно подразумевает больше двух.'],
      [['plenty of','more than enough'],'Оба выражения означают достаток с запасом. Перед существительным после plenty нужно of.']
    ],
    contrast:[
      [['many','much','a lot of'],'Many tickets можно пересчитать, much time измеряют. A lot of подходит к обоим существительным.'],
      [['few','a few','little','a little'],'Few и little подчёркивают нехватку. Артикль a акцентирует то, что осталось. Few относится к предметам, little к объёму.'],
      [['all','every','each'],'All seats требует множественного числа. Every seat охватывает все места, each seat выделяет каждое по отдельности.'],
      [['no','none','not any'],'No ставят перед существительным. None заменяет его. С any отрицание ставят при глаголе.'],
      [['a pair of','a couple of'],'A pair of socks образуют комплект. A couple of socks могут быть разными.'],
      [['too many','too much'],'Too many cars обозначает избыток машин. Too much traffic описывает интенсивность движения.'],
      [['hardly any','almost none','zero'],'Первые два выражения допускают малый остаток. Zero обозначает точный ноль.']
    ]
  };
  window.QuantityStudy={groups,entries,comparisons};
})();

// Reuse the source examples and comparisons. A schedule or a unit of measure
// does not imply a fixed intensity, so keep those in a separate band.
(() => {
  const sources=[
    ['Степень',window.DegreeStudy,{}],
    ['Вероятность',window.CertaintyStudy,{sure:'max',likely:'high',possible:'mid',unlikely:'low',no:'zero'}],
    ['Частота',window.FrequencyStudy,{always:'max',usual:'high',often:'high',sometimes:'mid',rare:'low',never:'zero',schedule:'context'}],
    ['Сходство',window.SimilarityStudy,{same:'max',similar:'high',partial:'mid',equivalent:'context',different:'low',opposite:'zero'}],
    ['Количество',window.QuantityStudy,{}]
  ];
  const groups=[
    ['max','Абсолютная степень','#8359bd'],['high','Высокая степень','#357dc1'],
    ['mid','Средняя степень','#138972'],['low','Низкая степень','#bf7437'],
    ['zero','Ноль и противоположность','#bd4c70'],['context','Зависит от контекста','#687784']
  ];
  const overrides={
    high:['almost identical','nearly the same','almost always','countless','innumerable','continually','pretty','quite','rather'],
    mid:['somewhat','comparable'],
    low:['a bit like','a handful of'],
    context:['a heaping spoonful of','a pool of','a portion of','a dozen','enough','a piece of','a pair of','a single','one','once a week','relatively','share','differ','vary','different from','distinct','a number of','some']
  };
  const bands=new Map(Object.entries(overrides).flatMap(([key,words])=>words.map(word=>[word,key])));
  const entries=[],comparisons={near:[],contrast:[]};
  for(const [name,source,map] of sources){
    const rename=word=>source===window.QuantityStudy&&word==='a little'?'a little time':word;
    for(const [group,word,ru,note,...rest] of source.entries){
      if(source===window.DegreeStudy&&['never','not once'].includes(word))continue;
      entries.push([bands.get(word)||map[group]||group,rename(word),rename(word)===word?ru:'немного времени',name+' · '+note,...rest]);
    }
    for(const kind of Object.keys(comparisons)){
      for(const [words,note] of source.comparisons[kind]){
        comparisons[kind].push([words.map(rename),note]);
      }
    }
  }
  // Put the first examples from all five topics next to each other in each band.
  const positions=new Map();
  const ordered=entries.map(row=>{
    const key=row[0]+'|'+row[3].split(' · ')[0];
    const position=positions.get(key)||0;
    positions.set(key,position+1);
    return {row,position};
  }).sort((a,b)=>a.position-b.position);
  window.ScaleStudy={groups,entries:ordered.map(item=>item.row),comparisons};
})();
