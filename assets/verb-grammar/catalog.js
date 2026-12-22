(() => {
  const data = window.VerbGrammarData;
  const additions = [
    ["A1", "answer", "communication", "отвечать", "Please answer the question.", "Пожалуйста, ответь на вопрос."],
    ["A1", "arrive", "movement", "приезжать, прибывать", "They arrive at noon.", "Они приезжают в полдень."],
    ["A1", "call", "communication", "звонить, звать", "I call my parents every Sunday.", "Я звоню родителям каждое воскресенье."],
    ["A1", "clean", "daily", "чистить, убирать", "We clean the kitchen after dinner.", "Мы убираем кухню после ужина."],
    ["A1", "dance", "movement", "танцевать", "They dance together on Fridays.", "Они танцуют вместе по пятницам."],
    ["A1", "help", "daily", "помогать", "I help my brother with his homework.", "Я помогаю брату с домашним заданием."],
    ["A1", "listen", "learning", "слушать", "We listen to music on the bus.", "Мы слушаем музыку в автобусе."],
    ["A1", "live", "daily", "жить", "I’m living with my sister this month.", "В этом месяце я живу у сестры."],
    ["A1", "rain", "daily", "идти (о дожде)", "It often rains here in April.", "В апреле здесь часто идут дожди."],
    ["A1", "shop", "daily", "ходить за покупками", "We shop at the market on Saturdays.", "По субботам мы делаем покупки на рынке."],
    ["A1", "smile", "communication", "улыбаться", "She smiled at her neighbor.", "Она улыбнулась соседу."],
    ["A1", "visit", "movement", "посещать, навещать", "We visit our cousins in August.", "Мы навещаем двоюродных братьев и сестёр в августе."],
    ["A1", "wash", "daily", "мыть", "I wash my hands before lunch.", "Я мою руки перед обедом."],
    ["A1", "watch", "learning", "смотреть, наблюдать", "We watch the birds from the window.", "Мы наблюдаем за птицами из окна."],
    ["A2", "accept", "communication", "принимать, соглашаться", "He accepted the invitation.", "Он принял приглашение."],
    ["A2", "add", "making", "добавлять", "Add a little water to the sauce.", "Добавь в соус немного воды."],
    ["A2", "borrow", "daily", "брать взаймы", "Can I borrow your charger?", "Могу я одолжить твоё зарядное устройство?"],
    ["A2", "carry", "movement", "нести, переносить", "She is carrying a heavy bag.", "Она несёт тяжёлую сумку."],
    ["A2", "check", "learning", "проверять", "Please check the address.", "Пожалуйста, проверь адрес."],
    ["A2", "collect", "making", "собирать", "They collect donations every spring.", "Они собирают пожертвования каждую весну."],
    ["A2", "compare", "learning", "сравнивать", "We compared the two prices.", "Мы сравнили две цены."],
    ["A2", "cross", "movement", "пересекать", "They crossed the street at the lights.", "Они перешли улицу на светофоре."],
    ["A2", "deliver", "movement", "доставлять", "They deliver groceries to our building.", "Они доставляют продукты в наш дом."],
    ["A2", "enter", "movement", "входить", "Please enter through the side door.", "Пожалуйста, войдите через боковую дверь."],
    ["A2", "fill", "making", "наполнять, заполнять", "She filled the bottle with water.", "Она наполнила бутылку водой."],
    ["A2", "follow", "movement", "следовать", "We followed the signs to the exit.", "Мы шли по указателям к выходу."],
    ["A2", "invite", "communication", "приглашать", "I invited Ana to dinner.", "Я пригласил Ану на ужин."],
    ["A2", "join", "daily", "присоединяться", "She joined the school choir.", "Она вступила в школьный хор."],
    ["A2", "laugh", "communication", "смеяться", "They laughed at the joke.", "Они рассмеялись над шуткой."],
    ["A2", "order", "communication", "заказывать", "We ordered lunch at noon.", "Мы заказали обед в полдень."],
    ["A2", "paint", "making", "красить, рисовать", "He is painting the kitchen walls.", "Он красит стены на кухне."],
    ["A2", "pass", "movement", "проходить, проезжать", "We passed the old station.", "Мы проехали мимо старого вокзала."],
    ["A2", "pick", "making", "выбирать, собирать", "They picked strawberries in June.", "Они собирали клубнику в июне."],
    ["A2", "prepare", "making", "готовить", "She prepared a short introduction.", "Она подготовила короткое вступление."],
    ["A2", "repair", "making", "ремонтировать", "He repaired the broken lamp.", "Он починил сломанную лампу."],
    ["A2", "return", "movement", "возвращаться, возвращать", "We returned home before dark.", "Мы вернулись домой до темноты."],
    ["A2", "save", "daily", "экономить, сохранять", "I save a little money each month.", "Я откладываю немного денег каждый месяц."],
    ["A2", "share", "communication", "делиться", "She shared the photos with her classmates.", "Она поделилась фотографиями с одноклассниками."],
    ["A2", "turn", "movement", "поворачивать", "Turn left at the library.", "Поверни налево у библиотеки."],
    ["B1", "allow", "communication", "разрешать", "The school allows students to bring lunch.", "Школа разрешает ученикам приносить обед."],
    ["B1", "arrange", "making", "организовывать, договариваться", "We arranged to meet outside the station.", "Мы договорились встретиться у вокзала."],
    ["B1", "attempt", "making", "пытаться", "She attempted to open the stuck window.", "Она попыталась открыть заевшее окно."],
    ["B1", "cancel", "making", "отменять", "They canceled the afternoon class.", "Они отменили дневное занятие."],
    ["B1", "confess", "communication", "признаваться", "He confessed to taking the keys.", "Он признался, что взял ключи."],
    ["B1", "contact", "communication", "связываться", "Please contact the office before Friday.", "Пожалуйста, свяжитесь с офисом до пятницы."],
    ["B1", "control", "making", "управлять, контролировать", "The technician is controlling the lights from backstage.", "Техник управляет освещением из-за кулис."],
    ["B1", "encourage", "communication", "поощрять, побуждать", "The coach encouraged us to keep practicing.", "Тренер призвал нас продолжать тренировки."],
    ["B1", "escape", "movement", "сбегать, избегать", "The cat escaped through an open window.", "Кошка убежала через открытое окно."],
    ["B1", "handle", "making", "справляться, обращаться с", "She handled the complaint calmly.", "Она спокойно разобралась с жалобой."],
    ["B1", "identify", "learning", "определять, опознавать", "We identified the cause of the noise.", "Мы установили причину шума."],
    ["B1", "mention", "communication", "упоминать", "He mentioned seeing her earlier.", "Он упомянул, что видел её раньше."],
    ["B1", "notice", "learning", "замечать", "I noticed her leaving the room.", "Я заметил, как она вышла из комнаты."],
    ["B1", "protect", "daily", "защищать", "We are protecting the seats from rain with a cover.", "Мы защищаем сиденья от дождя чехлом."],
    ["B1", "reduce", "making", "сокращать, уменьшать", "The new route reduced travel time.", "Новый маршрут сократил время поездки."],
    ["B1", "remind", "communication", "напоминать", "Remind me to lock the door.", "Напомни мне запереть дверь."],
    ["B1", "replace", "making", "заменять", "They replaced the old battery.", "Они заменили старую батарею."],
    ["B1", "respect", "state", "уважать", "I respect their decision.", "Я уважаю их решение."],
    ["B1", "support", "communication", "поддерживать", "Our neighbors supported the project.", "Наши соседи поддержали проект."],
    ["B1", "warn", "communication", "предупреждать", "She warned us not to touch the cable.", "Она предупредила нас, чтобы мы не трогали кабель."],
    ["B2", "acknowledge", "communication", "признавать", "The chair acknowledged making a mistake.", "Председатель признал, что допустил ошибку."],
    ["B2", "adapt", "making", "приспосабливать, адаптироваться", "They adapted the schedule for winter.", "Они изменили расписание на зиму."],
    ["B2", "confirm", "communication", "подтверждать", "The hotel confirmed our reservation.", "Отель подтвердил наше бронирование."],
    ["B2", "convince", "communication", "убеждать", "She convinced him to apply.", "Она убедила его подать заявку."],
    ["B2", "detect", "learning", "обнаруживать", "The sensor detected a leak.", "Датчик обнаружил утечку."],
    ["B2", "enable", "making", "давать возможность", "The update enables users to export their notes.", "Обновление позволяет пользователям экспортировать заметки."],
    ["B2", "estimate", "learning", "оценивать приблизительно", "They estimated the cost of the repairs.", "Они оценили стоимость ремонта."],
    ["B2", "insist", "communication", "настаивать", "She insisted on paying for dinner.", "Она настояла на том, чтобы оплатить ужин."],
    ["B2", "justify", "communication", "обосновывать", "Can you justify spending that much?", "Можешь обосновать такие расходы?"],
    ["B2", "maintain", "making", "поддерживать в исправном состоянии", "The crew maintains the equipment throughout the year.", "Бригада обслуживает оборудование круглый год."],
    ["B2", "negotiate", "communication", "вести переговоры", "They negotiated a new contract.", "Они согласовали новый договор на переговорах."],
    ["B2", "prevent", "daily", "предотвращать, мешать", "Heavy rain prevented us from leaving.", "Сильный дождь помешал нам уехать."],
    ["B2", "rely", "state", "полагаться", "We rely on local volunteers.", "Мы полагаемся на местных волонтёров."],
    ["B2", "retain", "state", "сохранять", "The material retains heat well.", "Материал хорошо удерживает тепло."],
    ["B2", "succeed", "making", "добиваться успеха", "They succeeded in reducing costs.", "Им удалось сократить расходы."],
    ["B2", "value", "state", "ценить", "I value your time.", "Я ценю ваше время."],
    ["C1", "aspire", "state", "стремиться, мечтать", "She aspires to lead her own team.", "Она стремится возглавить собственную команду."],
    ["C1", "defer", "making", "откладывать", "They deferred signing the agreement.", "Они отложили подписание соглашения."],
    ["C1", "envisage", "learning", "представлять, предполагать", "We envisage expanding the service next year.", "Мы предполагаем расширить сервис в следующем году."],
    ["C1", "evade", "movement", "уклоняться, избегать", "He evaded answering the question.", "Он уклонился от ответа на вопрос."],
    ["C1", "opt", "making", "выбирать, решать", "They opted to take the earlier train.", "Они решили поехать более ранним поездом."],
    ["C1", "refrain", "daily", "воздерживаться", "Please refrain from smoking near the entrance.", "Пожалуйста, воздержитесь от курения у входа."],
    ["C1", "signify", "state", "означать", "The red light signifies a stop.", "Красный свет означает остановку."],
    ["C1", "constitute", "state", "составлять, представлять собой", "These payments constitute most of the cost.", "Эти платежи составляют бо́льшую часть расходов."],
    ["C2", "preclude", "communication", "исключать возможность", "The rules preclude using outside material.", "Правила исключают использование сторонних материалов."],
    ["C2", "eschew", "daily", "сознательно избегать", "The writer eschews using technical jargon.", "Автор сознательно избегает технического жаргона."],
    ["C2", "construe", "learning", "истолковывать", "They construed the remark as a warning.", "Они истолковали замечание как предупреждение."],
    ["C2", "purport", "communication", "претендовать, якобы делать", "The report purports to explain the discrepancy.", "Доклад претендует на объяснение расхождения."],
    ["C2", "subsist", "state", "существовать, жить на что-либо", "The family subsists on a small pension.", "Семья живёт на небольшую пенсию."]
  ];
  const stateKinds = {
    respect:'feelings', value:'feelings', rely:'thought', retain:'possession', aspire:'feelings',
    signify:'properties', constitute:'properties', subsist:'properties'
  };
  const actionNotes = {
    movement:'Динамическое употребление. Continuous может показать перемещение в процессе.',
    daily:'Simple подходит для привычек и отдельных событий. Continuous может показать действие в конкретный момент.',
    making:'Simple может представить действие целиком, Continuous — как текущий этап работы.',
    learning:'Глагол обозначает действие при наблюдении, учёбе или анализе.',
    communication:'Динамическое употребление при общении. Выбор Simple или Continuous зависит от контекста.'
  };
  for (const [level,word,category,meaning,en,ru] of additions) {
    const stative = category==='state';
    const target = stative ? data.stative : data.action;
    if(target.some(entry=>entry.word===word))continue;
    target.push({
      id:word,word,meaning,level,recent:true,category:stative?stateKinds[word]:category,example:{en,ru},
      logic:stative?'Здесь глагол описывает отношение, связь или состояние. Для такого значения обычно подходит Simple.':actionNotes[category]
    });
  }

  window.IrregularVerbs.push({
    word:'fit',forms:['fit','fit / fitted','fit / fitted'],meaning:'подходить по размеру, помещаться',
    group:1,level:'A2',recent:true,glosses:['подходить по размеру','подошёл, поместился','подошёл, поместился'],
    examples:[
      {en:'These shoes fit me well.',ru:'Эти туфли мне впору.'},
      {en:'The box fit in the trunk.',ru:'Коробка поместилась в багажнике.'},
      {en:'That jacket has always fit me well.',ru:'Этот пиджак всегда хорошо на мне сидел.'}
    ]
  });

  const documented = [
    ['arrange','to','договариваться сделать','We arranged to meet outside the station.','Мы договорились встретиться у вокзала.'],
    ['attempt','to','попытаться сделать','She attempted to open the stuck window.','Она попыталась открыть заевшее окно.'],
    ['mention','ing','упоминать действие','He mentioned seeing her earlier.','Он упомянул, что видел её раньше.'],
    ['acknowledge','ing','признавать действие','The chair acknowledged making a mistake.','Председатель признал, что допустил ошибку.'],
    ['justify','ing','обосновывать действие','Can you justify spending that much?','Можешь обосновать такие расходы?'],
    ['defer','ing','откладывать действие','They deferred signing the agreement.','Они отложили подписание соглашения.'],
    ['envisage','ing','представлять будущее действие','We envisage expanding the service next year.','Мы предполагаем расширить сервис в следующем году.'],
    ['evade','ing','уклоняться от действия','He evaded answering the question.','Он уклонился от ответа на вопрос.'],
    ['eschew','ing','сознательно избегать действия','The writer eschews using technical jargon.','Автор сознательно избегает технического жаргона.'],
    ['opt','to','выбирать действие','They opted to take the earlier train.','Они решили поехать более ранним поездом.'],
    ['aspire','to','стремиться сделать','She aspires to lead her own team.','Она стремится возглавить собственную команду.'],
    ['purport','to','претендовать на действие','The report purports to explain the discrepancy.','Доклад претендует на объяснение расхождения.'],
    ['preclude','ing','исключать возможность действия','The rules preclude using outside material.','Правила исключают использование сторонних материалов.'],
    ['allow','both','разрешать','The school allows students to bring lunch.','Школа разрешает ученикам приносить обед.'],
  ];
  data.formComparisons.allow = {
    word:'allow',title:'allow + V-ing / allow + someone + to + V1',
    left:{label:'Разрешено действие',meaning:'allow + V-ing',en:'The park allows fishing.',ru:'В парке разрешена рыбалка.'},
    right:{label:'Назван исполнитель',meaning:'allow + someone + to + V1',en:'The park allows visitors to fish.',ru:'Парк разрешает посетителям ловить рыбу.'},
    note:'После allow инфинитив обычно требует названного исполнителя. В пассиве исполнитель становится подлежащим: Visitors are allowed to fish.'
  };
  for (const [word,category,meaning,en,ru] of documented) {
    data.gerundinf.push({
      id:word,word,category,meaning,example:{en,ru},recent:true,
      level:additions.find(entry=>entry[1]===word)?.[0],
      pattern:word==='allow'?'allow + V-ing / allow + someone + to + V1':undefined,
      comparison:word==='allow'?'allow':null,
      logic:word==='allow'?data.formComparisons.allow.note:
        category==='ing'?'Следующее действие в этом примере выражено герундием.':'Следующее действие в этом примере выражено инфинитивом с to.'
    });
  }

  const dynamicGroups = {
    movement:'sit stand come go creep kneel lean leap stride overrun outrun overtake spring swing slide speed rise fall throw fling cling',
    making:'put set spread cast slit thrust split inset forecast slay bring buy deal keep pay send spend lend bend hold dig wring stick strike light lay take shake draw blow choose freeze steal weave tear hide spin beat feed hang burn sew wind withdraw undo reset input recast sweep redo rewrite undertake bind rerun overcome outgrow',
    learning:'find seek learn teach',
    communication:'let broadcast say tell swear sing forgive forbid mislead'
  };
  const existingActions=new Set(data.action.map(entry=>entry.word));
  const irregularSource=new Map(window.IrregularVerbs.map(entry=>[entry.word,entry]));
  for(const [category,list] of Object.entries(dynamicGroups)){
    for(const word of list.split(' ')){
      const entry=irregularSource.get(word);
      if(!entry||existingActions.has(word))continue;
      data.action.push({
        id:word,word,category,meaning:entry.meaning,example:entry.examples[0],level:entry.level,
        recent:entry.recent,logic:actionNotes[category]
      });
      existingActions.add(word);
    }
  }
  const actionComplements = {
    communication:'suggest deny admit discuss promise refuse offer pretend recommend mention confess convince warn encourage acknowledge insist hesitate',
    making:'finish consider risk delay decide plan afford manage fail choose postpone attempt arrange opt defer succeed',
    learning:'practice imagine recall recollect envisage',
    daily:'avoid miss stop try start continue'
  };
  for (const [category,list] of Object.entries(actionComplements)){
    for(const word of list.split(' ')){
      if(existingActions.has(word))continue;
      const entry=data.gerundinf.find(item=>item.word===word);
      if(!entry)continue;
      data.action.push({...entry,category,comparison:null,logic:actionNotes[category]});
      existingActions.add(word);
    }
  }
  const underlie = irregularSource.get('underlie');
  data.stative.push({
    id:'underlie',word:'underlie',category:'properties',meaning:'лежать в основе',level:underlie.level,
    example:{en:'Two assumptions underlie this model.',ru:'В основе этой модели лежат два допущения.'},
    logic:'В этом значении глагол описывает связь между предпосылками и результатом. Обычно используется Simple.'
  });

  const readings = [
    ["crawl","movement","ползти","The child crawled under the table.","Ребёнок прополз под столом."],
    ["sail","movement","плыть под парусом","We sailed across the bay.","Мы переплыли залив под парусом."],
    ["stay","properties","оставаться, останавливаться","We stayed with friends.","Мы остановились у друзей."],
    ["travel","movement","путешествовать, ездить","We traveled by train.","Мы путешествовали на поезде."],
    ["accuse","communication","обвинять","They accused him of cheating.","Они обвинили его в обмане."],
    ["apologize","communication","извиняться","I apologized for the delay.","Я извинился за задержку."],
    ["associate","thought","связывать, ассоциировать","I associate that sound with summer.","Этот звук у меня ассоциируется с летом."],
    ["conform","properties","соответствовать","The report conforms to the guidelines.","Отчёт соответствует рекомендациям."],
    ["contribute","daily","способствовать, вносить вклад","The grant contributed to the repairs.","Грант помог оплатить ремонт."],
    ["substitute","daily","заменять","You can substitute yogurt for cream.","Вместо сливок можно использовать йогурт."],
    ["approach","movement","приближаться к","The train approached the station.","Поезд приблизился к станции."],
    ["approve","communication","одобрять","The manager approved the plan.","Руководитель одобрил план."],
    ["attend","daily","посещать","They attended the meeting.","Они посетили собрание."],
    ["await","daily","ожидать","We await your reply.","Мы ожидаем вашего ответа."],
    ["boil","daily","кипятить","She boiled the water.","Она вскипятила воду."],
    ["collapse","daily","обрушиваться","The old barn collapsed.","Старый сарай обрушился."],
    ["cry","daily","плакать","The child cried.","Ребёнок плакал."],
    ["damage","daily","повреждать","The storm damaged the roof.","Шторм повредил крышу."],
    ["depart","movement","отправляться","The train departed at six.","Поезд отправился в шесть."],
    ["describe","communication","описывать","A witness described the car.","Свидетель описал машину."],
    ["die","daily","умирать","The plant died.","Растение погибло."],
    ["disappear","movement","исчезать","The stain disappeared.","Пятно исчезло."],
    ["discover","daily","обнаруживать","Scientists discovered a new species.","Учёные открыли новый вид."],
    ["dry","daily","сушить","I dried the towels.","Я высушил полотенца."],
    ["emerge","movement","появляться","A problem emerged.","Возникла проблема."],
    ["happen","daily","случаться","An accident happened nearby.","Поблизости произошла авария."],
    ["increase","daily","увеличивать","They increased the price.","Они повысили цену."],
    ["marry","daily","жениться на, выйти замуж за","She married her college friend.","Она вышла замуж за друга по колледжу."],
    ["melt","daily","растапливать","The sun melted the snow.","Солнце растопило снег."],
    ["occur","daily","происходить","The error occurred twice.","Ошибка возникла дважды."],
    ["organize","daily","организовывать","Students organized the event.","Студенты организовали мероприятие."],
    ["publish","communication","публиковать","The journal published her article.","Журнал опубликовал её статью."],
    ["reach","movement","достигать, добираться до","We reached the station at noon.","Мы добрались до вокзала в полдень."],
    ["receive","daily","получать","The office received the application.","Офис получил заявление."],
    ["remain","properties","оставаться","Two questions remain.","Остаются два вопроса."],
    ["roll","movement","катить","He rolled the ball.","Он покатил мяч."],
    ["sell","daily","продавать что-либо","They sell used bikes.","Они продают подержанные велосипеды."],
    ["sneeze","daily","чихать","He sneezed twice.","Он чихнул дважды."],
    ["stretch","daily","растягивать","She stretched the fabric.","Она растянула ткань."],
    ["thrive","daily","процветать","These plants thrive indoors.","Эти растения хорошо растут в помещении."],
    ["vanish","movement","исчезать","The fog vanished.","Туман рассеялся."],
    ["yawn","daily","зевать","We yawned during the meeting.","Мы зевали на совещании."],
  ];
  for (const [word, category, meaning, en, ru] of readings) {
    const state = data.stateCategories.some(item => item.id === category);
    const logic = state
      ? 'В этом значении описано состояние или отношение. Обычно используется Simple.'
      : 'Здесь описано действие или событие. Simple передаёт факт, Continuous выделяет процесс.';
    data[state ? 'stative' : 'action'].push({id:word, word, category, meaning, example:{en,ru}, logic, recent:true});
  }
  window.IrregularVerbs.push({
    word:'sell',group:2,level:'A2',meaning:'продавать',forms:['sell','sold','sold'],glosses:['продавать','продал','проданный'],
    examples:[{en:'We sell books.',ru:'Мы продаём книги.'},{en:'We sold ten copies.',ru:'Мы продали десять экземпляров.'},{en:'All copies have been sold.',ru:'Все экземпляры проданы.'}]
  });
  const irregular = new Map(window.IrregularVerbs.map(verb=>[verb.word,verb]));
  const headwords = new Map([...irregular].map(([word,verb])=>[word,{...verb,example:verb.examples[0]}]));
  for (const entry of [...data.action,...data.stative,...data.gerundinf]) {
    const previous=headwords.get(entry.word);
    if(!previous)headwords.set(entry.word,{...entry});
    else if(entry.recent)previous.recent=true;
  }
  const doubled = new Set('admit occur begin bet control defer dig fit forget get hit let plan prefer put regret reset rip run set shop shut sit slit spin split stop swim upset win'.split(' '));
  function past(word) {
    if(word.endsWith('e'))return word+'d';
    if(/[^aeiou]y$/.test(word))return word.slice(0,-1)+'ied';
    if(doubled.has(word))return word+word.at(-1)+'ed';
    return word+'ed';
  }
  function ing(word) {
    if(word==='be')return 'being';
    if(word.endsWith('ie'))return word.slice(0,-2)+'ying';
    if(word==='dye')return 'dyeing';
    if(/[^eoy]e$/.test(word))return word.slice(0,-1)+'ing';
    if(doubled.has(word))return word+word.at(-1)+'ing';
    return word+'ing';
  }
  window.VerbFormsCatalog = [...headwords.values()].filter(entry=>!entry.word.includes(' ')).map(entry=>{
    if(irregular.has(entry.word))return entry;
    const form=past(entry.word);
    return {...entry,group:5,forms:[entry.word,form,form],
      glosses:[entry.meaning,'Прошедшее время','Причастие прошедшего времени'],
      examples:[entry.example]};
  });
  const specialModels = {
    confess:'confess to + V-ing', encourage:'encourage someone + to + V1',
    enable:'enable someone + to + V1', insist:'insist on + V-ing', prevent:'prevent someone from + V-ing',
    remind:'remind someone + to + V1', refrain:'refrain from + V-ing', succeed:'succeed in + V-ing',
    warn:'warn someone not to + V1', convince:'convince someone + to + V1', invite:'invite someone + to + V1',
    hear:'hear someone + V1 / V-ing', notice:'notice someone + V1 / V-ing', see:'see someone + V1 / V-ing',
    watch:'watch someone + V1 / V-ing', make:'make someone + V1', let:'let someone + V1',
    have:'have someone + V1', help:'help (someone) + (to) V1'
  };
  const modelExamples = {
    hear:['I heard her singing in the kitchen.','Я слышал, как она пела на кухне.'],
    see:['We saw him cross the street.','Мы видели, как он перешёл улицу.'],
    watch:['I watched them building the stage.','Я наблюдал, как они строили сцену.'],
    make:['The joke made us laugh.','Шутка заставила нас рассмеяться.'],
    let:['They let us leave early.','Нам разрешили уйти пораньше.'],
    have:['I had the mechanic check the brakes.','Я попросил механика проверить тормоза.'],
    help:['Could you help me to move this chair?','Не мог бы ты помочь мне передвинуть этот стул?'],
    invite:['She invited me to join the group.','Она пригласила меня присоединиться к группе.']
  };
  data.formCategories.push({id:'other',title:'Другие модели и формы слова',bg:'#edf2f7',accent:'#496382'});
  const already = new Set(data.gerundinf.map(entry=>entry.word));
  for (const [word,record] of headwords) {
    if(already.has(word))continue;
    const model=specialModels[word];
    const revised=modelExamples[word];
    const sample=revised?{en:revised[0],ru:revised[1]}:record.example;
    const base=sample.en.match(/^We can (.+)$/);
    const translated=sample.ru.match(/^Мы можем (.+)$/);
    const directInfinitive=base&&translated&&!model;
    data.gerundinf.push({
      id:record.id||word,word,meaning:record.meaning,level:record.level,category:'other',recent:record.recent,
      pattern:model||'to '+word+' / '+ing(word)+' — формы самого глагола',
      example:directInfinitive?{en:'It’s possible to '+base[1],ru:'Можно '+translated[1]}:sample,
      logic:model?'Это отдельная модель, в которой важны предлог, дополнение или форма без to. Сверяйте её с примером.':
        'Здесь показаны формы самого слова. Выбор формы следующего глагола зависит от предыдущего слова или конструкции.'
    });
  }
})();
