(() => {
  const data = window.VerbGrammarData;
  const state = [
    ['admire','feelings','восхищаться, уважать','I admire her honesty.','Я восхищаюсь её честностью.','B1','Admire здесь обозначает уважение к человеку или качеству.'],
    ['adore','feelings','обожать','They adore their grandchildren.','Они обожают своих внуков.','B2','Здесь adore выражает сильную привязанность.'],
    ['assume','thought','предполагать','I assume the store is closed.','Полагаю, магазин закрыт.','B2','Assume that вводит рабочее предположение, принятое без полной проверки.'],
    ['anticipate','thought','ожидать, предвидеть','We anticipate a higher turnout.','Мы ожидаем, что придёт больше людей.','C1','Anticipate здесь выражает ожидание будущего события.'],
    ['apply','properties','относиться, действовать','The same rule applies to everyone.','Одно и то же правило действует для всех.','B1','Apply to здесь показывает, на кого распространяется правило.'],
    ['amount','properties','составлять, сводиться к','The repairs amount to two hundred dollars.','Ремонт обходится в двести долларов.','B2','Amount to указывает итоговую сумму или смысловой эквивалент.'],
    ['expect','thought','ожидать','I expect a reply by Friday.','Я жду ответа к пятнице.','A2','Expect здесь выражает ожидание, основанное на сроке или обстоятельствах.'],
    ['trust','feelings','доверять','I trust her judgment.','Я доверяю её суждению.','B1','Trust в этом примере выражает уверенность в человеке.'],
    ['owe','possession','быть должным','I owe you twenty dollars.','Я должен тебе двадцать долларов.','B1','Owe описывает долг или обязательство.'],
    ['pertain','thought','относиться, касаться','These rules pertain to visitors.','Эти правила касаются посетителей.','C2','Pertain to употребляется в официальной речи, чтобы обозначить область действия или тему.'],
    ['appreciate','feelings','ценить, быть благодарным','I appreciate your patience.','Я ценю ваше терпение.','B2','Здесь речь об отношении к человеку или поступку.'],
    ['concern','thought','касаться, иметь отношение','This notice concerns all residents.','Это объявление касается всех жильцов.','B2','В этом значении глагол обозначает связь между темами или людьми.'],
    ['imply','thought','подразумевать','His answer implies a refusal.','Его ответ подразумевает отказ.','B2','Здесь глагол передаёт смысл, который следует из сказанного.'],
    ['hold','possession','вмещать','This bottle holds two liters.','В эту бутылку помещается два литра.','B1','Hold обозначает вместимость ёмкости.'],
    ['foresee','thought','предвидеть','I foresee a delay.','Я предвижу задержку.','C1','Foresee здесь выражает прогноз говорящего.'],
    ['lie','properties','находиться','The village lies south of the river.','Деревня находится к югу от реки.','B2','Здесь lie показывает постоянное местоположение.'],
    ['stand','properties','стоять, находиться','A stone tower stands at the entrance.','У входа стоит каменная башня.','B1','Stand описывает положение здания. Для временной позы человека возможен Continuous.'],
    ['sit','properties','располагаться','The hotel sits at the foot of the hill.','Отель находится у подножия холма.','B2','В описании места sit может обозначать расположение здания.'],
    ['read','properties','гласить','The sign reads “Staff Only.”','На табличке написано «Только для сотрудников».','B1','Подлежащее — сама надпись или табличка. Read здесь сообщает её содержание.'],
    ['show','senses','показывать, отображать','The map shows the border.','На карте показана граница.','B1','Show описывает содержание карты. В значении действия, когда кто-то что-то показывает, возможен Continuous.'],
    ['care','feelings','переживать, считать важным','I care about the result.','Мне важен результат.','B1','Care about обычно передаёт отношение или заинтересованность.'],
  ];
  const action = [
    ['accompany','movement','сопровождать','A nurse accompanied him to the exit.','Медсестра проводила его до выхода.','B2'],
    ['complete','making','заканчивать','She is completing the application.','Она заканчивает заполнять заявление.','A2'],
    ['wait','daily','ждать','We are waiting for the bus.','Мы ждём автобус.','A1'],
    ['postpone','making','откладывать','They postponed the meeting.','Они отложили встречу.','B2'],
    ['recommend','communication','рекомендовать','The guide recommended a nearby bakery.','Гид порекомендовал пекарню поблизости.','B1'],
    ['hesitate','communication','медлить','He hesitated before answering.','Он помедлил с ответом.','B2'],
    ['come','movement','приходить, приезжать','The neighbors are coming over tonight.','Соседи придут сегодня вечером.','A1'],
    ['go','movement','идти, ехать','I’m going to the store.','Я иду в магазин.','A1'],
    ['take','movement','брать, забирать','She is taking the boxes upstairs.','Она относит коробки наверх.','A1'],
    ['bring','movement','приносить','I’m bringing a spare charger.','Я несу с собой запасную зарядку.','A1'],
    ['throw','movement','бросать','The children are throwing a ball.','Дети бросают мяч.','A2'],
    ['rise','movement','подниматься','Water is rising near the bridge.','У моста поднимается вода.','B1'],
    ['fall','movement','падать','Snow is falling again.','Снова идёт снег.','A2'],
    ['give','communication','давать','We are giving each visitor a map.','Мы выдаём каждому посетителю карту.','A1'],
    ['tell','communication','рассказывать','She is telling the children a story.','Она рассказывает детям историю.','A1'],
    ['say','communication','говорить','He said hello to everyone.','Он поздоровался со всеми.','A1'],
    ['speak','communication','выступать','Our director is speaking at the conference.','Наш директор выступает на конференции.','A1'],
    ['send','communication','отправлять','They are sending the invitations now.','Они сейчас рассылают приглашения.','A2'],
    ['show','communication','показывать','He is showing visitors around the museum.','Он показывает посетителям музей.','A1'],
    ['ask','communication','спрашивать','She is asking about tomorrow’s schedule.','Она спрашивает о расписании на завтра.','A1'],
    ['buy','daily','покупать','They are buying a used car.','Они покупают подержанную машину.','A1'],
    ['pay','daily','платить','I’m paying by card.','Я плачу картой.','A1'],
    ['feed','daily','кормить','I’m feeding the cat.','Я кормлю кошку.','A2'],
    ['sleep','daily','спать','The baby is sleeping upstairs.','Ребёнок спит наверху.','A1'],
    ['sit','daily','сидеть','He is sitting by the window.','Он сидит у окна.','A1'],
    ['stand','daily','стоять','They are standing outside.','Они стоят на улице.','A1'],
    ['sweep','daily','подметать','I’m sweeping the porch.','Я подметаю крыльцо.','B1'],
    ['dig','making','копать','The crew is digging a trench.','Бригада копает траншею.','B1'],
    ['reset','making','сбрасывать настройки','I’m resetting the router.','Я сбрасываю настройки маршрутизатора.','B2'],
    ['rewrite','making','переписывать','We are rewriting the instructions.','Мы переписываем инструкции.','B2'],
    ['rerun','making','запускать повторно','We are rerunning the test.','Мы повторно запускаем тест.','C1'],
    ['recast','making','перерабатывать, переосмысливать','They are recasting the plan as a small pilot.','Они переделывают план в небольшой пилотный проект.','C2'],
    ['teach','learning','преподавать','She is teaching a class right now.','Она прямо сейчас ведёт занятие.','A1'],
    ['find','learning','находить','We are finding more errors as we go.','По ходу дела мы находим всё больше ошибок.','A1'],
    ['draw','making','рисовать','I’m drawing a map.','Я рисую карту.','A1'],
    ['sew','making','шить','She is sewing a new curtain.','Она шьёт новую штору.','B1'],
    ['bind','making','переплетать','The librarian is binding the old reports.','Библиотекарь переплетает старые отчёты.','C1'],
    ['undertake','making','браться за задачу','The team undertook a full review.','Команда взялась за полную проверку.','C1'],
  ];
  const complements = [
    ['postpone','ing','отложить действие','We postponed signing the contract.','Мы отложили подписание договора.','B2','Postpone + V-ing называет действие, которое переносится.'],
    ['recommend','ing','рекомендовать действие','I recommend booking early.','Я рекомендую бронировать заранее.','B1','После recommend можно поставить герундий или употребить придаточное с that.'],
    ['appreciate','ing','ценить то, что происходит','I appreciate having time to prepare.','Я ценю то, что у меня есть время подготовиться.','B2','Герундий после appreciate называет то, что человек ценит.'],
    ['delay','ing','медлить с действием','They delayed announcing the results.','Они отложили объявление результатов.','B2','Delay + V-ing показывает, какое действие откладывают.'],
    ['discuss','ing','обсуждать возможность','We discussed moving the deadline.','Мы обсудили перенос срока.','B1','После discuss герундий может обозначать предмет обсуждения.'],
    ['recall','ing','помнить о прошлом действии','I recall meeting her in Chicago.','Я помню, как познакомился с ней в Чикаго.','C1','Recall + V-ing обычно отсылает к событию, которое вспоминают.'],
    ['recollect','ing','припоминать','I recollect seeing the file on her desk.','Помнится, я видел файл у неё на столе.','C2','Recollect + V-ing называет действие из воспоминания.'],
    ['hesitate','to','не решаться','Don’t hesitate to ask for help.','Не стесняйтесь обращаться за помощью.','B2','Инфинитив после hesitate говорит о действии, на которое человек не решается.'],
    ['wait','to','ждать, прежде чем действовать','We waited to cross the road.','Мы подождали, прежде чем перейти дорогу.','A1','Wait to do говорит о собственном последующем действии. Wait for someone to do вводит другого исполнителя.'],
    ['ask','to','попросить разрешения или возможности','She asked to speak to the manager.','Она попросила дать ей поговорить с управляющим.','A2','В ask to do просит и выполняет действие один человек. Ask someone to do обращено к другому исполнителю.'],
    ['undertake','to','взяться, обязаться','The contractor undertook to repair the roof.','Подрядчик обязался отремонтировать крышу.','C1','Undertake to do обозначает обязательство выполнить действие.'],
    ['strive','to','стремиться сделать','We strive to reduce waste.','Мы стремимся сократить отходы.','C1','Инфинитив после strive называет цель усилий.'],
    ['seek','to','стараться добиться','The policy seeks to improve access.','Эта мера призвана улучшить доступность.','C1','Seek to do — формальная модель для цели или попытки.'],
    ['cease','both','прекращать','They ceased to respond after the first week.','После первой недели они перестали отвечать.','C1','Cease to do и cease doing обычно близки по смыслу. Cease звучит формальнее, чем stop.'],
    ['bother','both','удосужиться, потрудиться','She didn’t bother calling back.','Она даже не перезвонила.','B2','В отрицании bother doing и bother to do обычно значат «не потрудиться что-то сделать».'],
  ];

  data.formComparisons.cease = {
    word:'cease', title:'cease + V-ing / to + V1',
    left:{label:'Прекратить действие', meaning:'V-ing', en:'The machine ceased working.', ru:'Машина перестала работать.'},
    right:{label:'Перестать что-либо делать', meaning:'to + V1', en:'The machine ceased to work.', ru:'Машина перестала работать.'},
    note:'В этом примере оба варианта передают один смысл. Cease звучит формальнее, чем stop.'
  };
  data.formComparisons.bother = {
    word:'bother', title:'bother + V-ing / to + V1',
    left:{label:'Не потрудиться', meaning:'V-ing', en:'She didn’t bother calling back.', ru:'Она даже не перезвонила.'},
    right:{label:'Не потрудиться', meaning:'to + V1', en:'She didn’t bother to call back.', ru:'Она даже не перезвонила.'},
    note:'В этом отрицательном контексте обе модели естественны и близки по смыслу.'
  };
  const actionNotes = {
    movement:'Глагол описывает перемещение. Continuous может передать движение в процессе.',
    making:'Здесь глагол описывает работу с конкретным результатом. Continuous выделяет процесс, а Simple может показать действие целиком.',
    communication:'Глагол обозначает действие при общении. Simple подходит для отдельной реплики, а Continuous — для текущего общения.',
    daily:'Эта ситуация разворачивается во времени. Simple подходит для распорядка, а Continuous — для конкретного момента.',
    learning:'Глагол описывает учебное действие или поиск. Continuous помогает показать, как этот процесс развивается.'
  };
  for (const [list, rows] of [['stative', state], ['action', action], ['gerundinf', complements]]) {
    const known = new Set(data[list].map(entry=>entry.word));
    for (const [word, category, meaning, en, ru, level, note] of rows) {
      if (known.has(word)) continue;
      data[list].push({
        id: word, word, category, meaning, level, recent:true, example: {en, ru},
        comparison: list==='gerundinf'&&category==='both' ? word : null,
        logic: note || actionNotes[category],
      });
      known.add(word);
    }
  }
})();
