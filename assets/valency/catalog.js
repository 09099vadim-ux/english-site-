(() => {
  const {entries,groups,comparisons} = window.ValencyStudy;
  const {entries:voice,groups:types} = window.VerbVoiceStudy;
  const typeNames = new Map(types.map(([id,label])=>[id,label]));
  const indexed = new Map(entries.map(row=>[row[1],row]));
  groups[2][1]='Без обязательного предлога';
  const fixed = [
    ['look','for','I looked for my keys.','Я искал ключи.'],
    ['confess','to','He confessed to taking the keys.','Он признался, что взял ключи.'],
    ['deal','with','She deals with customer complaints.','Она разбирается с жалобами клиентов.'],
    ['succeed','in','They succeeded in finding a buyer.','Им удалось найти покупателя.'],
    ['refrain','from','Please refrain from smoking near the entrance.','Пожалуйста, воздержитесь от курения у входа.'],
    ['consist','of','The kit consists of five pieces.','Набор состоит из пяти деталей.'],
    ['amount','to','The fees amount to fifty dollars.','Сборы составляют пятьдесят долларов.'],
    ['pertain','to','The new rules pertain to rentals.','Новые правила касаются аренды.'],
    ['aspire','to','She aspires to a career in medicine.','Она стремится построить карьеру в медицине.'],
    ['opt','for','We opted for the earlier train.','Мы выбрали более ранний поезд.'],
    ['hesitate','over','He hesitated over the decision.','Он колебался с решением.'],
    ['laugh','at','They laughed at the joke.','Они рассмеялись над шуткой.'],
    ['smile','at','She smiled at her neighbor.','Она улыбнулась соседу.'],
    ['cling','to','The child clung to the railing.','Ребёнок крепко держался за перила.'],
    ['dwell','on','She didn’t dwell on the mistake.','Она не стала зацикливаться на ошибке.'],
    ['care','about','I care about the result.','Мне небезразличен результат.','for','She cares for her father.','Она ухаживает за отцом.'],
    ['argue','with','He argued with his brother.','Он спорил с братом.','about','They argued about the schedule.','Они спорили о расписании.'],
    ['adapt','to','We adapted to the new schedule.','Мы приспособились к новому расписанию.','for','They adapted the story for younger readers.','Они адаптировали рассказ для младших читателей.'],
    ['compare','with','Compare the receipt with the invoice.','Сравни чек со счётом.','to','She compared the city to a maze.','Она сравнила город с лабиринтом.'],
    ['prevent','from','The fence prevents deer from entering.','Забор не даёт оленям зайти.'],
    ['remind','of','The song reminds me of home.','Песня напоминает мне о доме.','about','Please remind me about the meeting.','Пожалуйста, напомни мне о встрече.'],
    ['protect','from','The cover protects the wood from rain.','Чехол защищает дерево от дождя.','against','This layer protects against corrosion.','Этот слой защищает от коррозии.'],
    ['accuse','of','They accused him of cheating.','Они обвинили его в обмане.'],
    ['contribute','to','The grant contributed to the repairs.','Грант помог оплатить ремонт.'],
    ['substitute','for','You can substitute yogurt for cream.','Вместо сливок можно использовать йогурт.'],
    ['conform','to','The report conforms to the guidelines.','Отчёт соответствует рекомендациям.'],
    ['lean','against','He leaned against the wall.','Он прислонился к стене.','on','She leaned on her friend for support.','За поддержкой она обратилась к подруге.'],
    ['strive','for','The team strives for accuracy.','Команда стремится к точности.'],
    ['subsist','on','The family subsists on a small pension.','Семья живёт на небольшую пенсию.'],
    ['dream','about','I dreamed about the old house.','Мне приснился старый дом.','of','She dreams of opening a bakery.','Она мечтает открыть пекарню.'],
    ['swear','by','My grandfather swears by this remedy.','Мой дед уверен, что это средство действует.','at','He swore at the driver.','Он обругал водителя.'],
    ['mistake','for','I mistook her for a colleague.','Я принял её за коллегу.'],
    ['construe','as','They construed the remark as a warning.','Они истолковали замечание как предупреждение.'],
    ['share','with','She shared the photos with her classmates.','Она поделилась фотографиями с одноклассниками.'],
    ['fill','with','She filled the bottle with water.','Она наполнила бутылку водой.'],
    ['think','about','We thought about the offer.','Мы обдумали предложение.','of','I can’t think of her name.','Никак не могу вспомнить её имя.'],
    ['follow','from','The conclusion follows from the evidence.','Вывод следует из имеющихся данных.'],
    ['borrow','from','I borrowed a pen from Mia.','Я одолжил ручку у Мии.'],
    ['bet','on','They bet on the home team.','Они поставили на хозяев поля.'],
    ['defer','to','I defer to your judgment on this.','В этом я полагаюсь на твоё суждение.'],
    ['withdraw','from','She withdrew from the race.','Она снялась с забега.'],
    ['negotiate','with','We negotiated with the supplier.','Мы вели переговоры с поставщиком.'],
    ['associate','with','I associate that sound with summer.','Этот звук у меня ассоциируется с летом.'],
  ];
  const listedFixed = new Map(fixed.map(([word,...parts])=>[word,parts.reduce((all,value,i)=>
    i%3===0?[...all,parts.slice(i,i+3)]:all,[])]));
  for (const [word,prep,en,ru] of [
    ['look','into','We looked into the complaint.','Мы разобрались с жалобой.'],
    ['look','like','It looks like rain.','Похоже, будет дождь.'],
    ['listen','for','Listen for the doorbell.','Прислушайся, не звонят ли в дверь.'],
    ['wait','until','Wait until noon.','Подожди до полудня.'],
    ['wait','on','She waited on six tables at once.','Она обслуживала шесть столиков одновременно.'],
    ['insist','upon','They insisted upon an apology.','Они настояли на извинениях.'],
    ['ask','after','He asked after your mother.','Он поинтересовался, как поживает твоя мама.'],
  ]) {
    const row=indexed.get(word);
    if(!row[8].some(variant=>variant[0]===prep))row[8].push([prep,en,ru]);
  }
  const free = new Map([
    ['jump',[['over','The dog jumped over the fence.','Собака перепрыгнула через забор.'],['into','We jumped into the pool.','Мы прыгнули в бассейн.']]],
    ['swim',[['across','She swam across the lake.','Она переплыла озеро.'],['under','The fish swam under the boat.','Рыба проплыла под лодкой.']]],
    ['fly',[['over','The plane flew over the city.','Самолёт пролетел над городом.'],['from','They flew from Dallas.','Они прилетели из Далласа.']]],
    ['ride',[['along','They rode along the river.','Они ехали вдоль реки.'],['through','We rode through the forest.','Мы проехали через лес.']]],
    ['sail',[['across','We sailed across the bay.','Мы переплыли залив под парусом.'],['along','They sailed along the coast.','Они плыли вдоль берега.']]],
    ['crawl',[['under','The child crawled under the table.','Ребёнок прополз под столом.'],['toward','The baby crawled toward the door.','Малыш пополз к двери.']]],
    ['move',[['toward','He moved toward the window.','Он двинулся к окну.'],['through','We moved through the crowd.','Мы прошли сквозь толпу.']]],
    ['fall',[['from','A branch fell from the tree.','С дерева упала ветка.'],['onto','The book fell onto the floor.','Книга упала на пол.']]],
  ]);
  const extraMeanings={associate:'связывать, ассоциировать',accuse:'обвинять',contribute:'способствовать, вносить вклад',substitute:'заменять',conform:'соответствовать',sail:'плыть под парусом',crawl:'ползти'};
  const known = new Map(voice.map(entry=>[entry.word,entry]));
  for (const word of Object.keys(extraMeanings)) {
    if (!known.has(word)) known.set(word,{word,group:['accuse','substitute','associate'].includes(word)?'transitive':'intransitive',usages:[[extraMeanings[word]]]});
  }
  for (const {word,group,usages} of known.values()) {
    if (indexed.has(word)) continue;
    const variants=listedFixed.get(word)||free.get(word);
    const kind=listedFixed.has(word)?'fixed':free.has(word)?'free':'direct';
    const [meaning,originalEn,originalRu]=usages[0];
    const en=variants?.[0][1] || originalEn;
    const ru=variants?.[0][2] || originalRu;
    const pattern=variants?word+' · '+variants.map(([prep])=>prep).join(' / '):'Схема показана на примере';
    const detail=kind==='fixed'?'Предлог входит в показанную модель. Сравните, какую роль он задаёт в примере.':
      kind==='free'?'Предлог передаёт направление, маршрут или место. Выбор зависит от ситуации.':
      'Показано одно употребление. В других значениях у глагола могут быть иные дополнения, в том числе с предлогами.';
    const row=[kind,word,meaning,typeNames.get(group),pattern,en,ru,detail,variants];
    entries.push(row);
    indexed.set(word,row);
  }
  const peers = [
    ['fly','swim','ride','move'],
    ['jump','crawl','fall','move'],
    ['sail','ride','swim'],
    ['belong','consist','pertain','conform'],
    ['adapt','contribute','compare'],
    ['confess','accuse','admit'],
    ['refrain','prevent','protect'],
    ['argue','insist','agree'],
    ['laugh','smile'],
    ['care','rely','depend'],
  ];
  for (const words of peers) comparisons.push([words,'Сравните, как каждый глагол присоединяет участника, тему или обстоятельство в приведённых примерах.']);
  const compared = new Set(comparisons.flatMap(([words])=>words));
  for (const row of entries) {
    if (compared.has(row[1])) continue;
    const same = entries.find(candidate=>candidate!==row&&candidate[0]===row[0]&&candidate[3]===row[3]);
    const reference = same || indexed.get(row[0]==='fixed'?'listen':row[0]==='free'?'walk':'answer');
    comparisons.push([[row[1],reference[1]],'Сопоставление по грамматической модели. Примеры показывают, как устроено дополнение в каждом случае.']);
  }
  const labelOrder=groups.map(([id])=>id);
  entries.sort((a,b)=>labelOrder.indexOf(a[0])-labelOrder.indexOf(b[0])||a[1].localeCompare(b[1],'en'));
})();
