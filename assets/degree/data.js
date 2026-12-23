(() => {
  const groups = [
    ['max','Максимальная степень','#9c486b'],
    ['high','Высокая степень','#a35529'],
    ['mid','Средняя степень','#39768d'],
    ['low','Низкая степень','#4c7b5b'],
    ['zero','Нулевая степень · полное отрицание','#7654a0'],
  ];
  const entries = [
    ['max','absolutely','абсолютно, совершенно','Усиливает предельную оценку или выражает категорическую уверенность.','You’re absolutely right.','Ты абсолютно прав.'],
    ['max','completely','полностью, целиком','Подчёркивает полноту изменения, состояния или результата.','The road was completely blocked.','Дорога была полностью перекрыта.'],
    ['max','totally','полностью, совершенно','Часто усиливает согласие, отрицание или оценку в разговоре.','I totally agree with you.','Я с тобой полностью согласен.'],
    ['max','entirely','целиком, полностью','Подчёркивает весь объём или отсутствие исключений.','The decision is entirely yours.','Решение целиком за тобой.'],
    ['max','utterly','совершенно, абсолютно','Выразительный усилитель, особенно естественный с резкими и часто отрицательными оценками.','The excuse was utterly ridiculous.','Оправдание было совершенно нелепым.'],
    ['max','dead','совершенно, абсолютно','Разговорный усилитель в устойчивых сочетаниях вроде dead certain и dead serious.','I’m dead serious.','Я совершенно серьёзно.'],
    ['max','fully','полностью, в полной мере','Подчёркивает полноту понимания, готовности или выполнения требования.','We’re fully prepared for the inspection.','Мы полностью готовы к проверке.'],
    ['max','wholly','целиком, совершенно','Более формальное слово для полного охвата или категорической оценки.','That assumption is wholly incorrect.','Это предположение совершенно неверно.'],
    ['max','altogether','совсем, полностью','Выражает полную степень, особенно в отрицании not altogether. В других контекстах может значить «в целом» или «всего».','The two results are not altogether different.','Эти два результата не так уж сильно различаются.'],
    ['max','100 percent','на сто процентов','Разговорный способ подчеркнуть полное согласие, ответственность или уверенность.','I’m 100 percent sure I locked the door.','Я на сто процентов уверен, что запер дверь.'],
    ['high','very','очень','Нейтрально усиливает прилагательные и наречия с изменяемой степенью.','The room was very quiet.','В комнате было очень тихо.'],
    ['high','highly','весьма, высоко','Часто используется в оценке вероятности, качества, квалификации или репутации.','The new treatment is highly effective.','Новое лечение весьма эффективно.'],
    ['high','deeply','глубоко, очень сильно','Усиливает чувства, переживания и серьёзную обеспокоенность.','She was deeply moved by the letter.','Письмо её глубоко тронуло.'],
    ['high','really','действительно, очень','В разговоре усиливает оценку или глагол. В другом контексте подтверждает, что событие действительно произошло.','I really enjoyed the concert.','Мне очень понравился концерт.'],
    ['high','real','реально, очень','Разговорный американский усилитель перед прилагательным. В нейтральном письме безопаснее really или very.','It got real cold overnight.','За ночь стало очень холодно.'],
    ['high','awfully','ужасно, очень','Разговорный усилитель, в том числе в вежливой формуле awfully sorry.','I’m awfully sorry about the mix-up.','Мне ужасно жаль, что вышла путаница.'],
    ['high','terribly','ужасно, очень','Передаёт сильное чувство или оценку, часто в эмоциональной речи.','She was terribly upset.','Она была ужасно расстроена.'],
    ['high','extremely','крайне, чрезвычайно','Доводит оценку почти до предела шкалы. Само слово не обозначает завершённость действия.','The instructions were extremely helpful.','Инструкции оказались чрезвычайно полезными.'],
    ['high','incredibly','невероятно, чрезвычайно','Выразительно подчёркивает необычно высокую степень. Часто передаёт удивление.','The ride was incredibly smooth.','Поездка была невероятно плавной.'],
    ['high','thoroughly','основательно, полностью','Показывает тщательность действия, а в сочетаниях вроде thoroughly enjoyed — сильную положительную оценку.','I thoroughly enjoyed the performance.','Выступление доставило мне огромное удовольствие.'],
    ['high','exceptionally','исключительно, необычайно','Характеризует качество или степень, которая заметно выше обычного уровня.','She is exceptionally patient.','Она исключительно терпелива.'],
    ['high','remarkably','поразительно, удивительно','Высокая степень привлекает внимание или превосходит ожидания.','The house was remarkably quiet.','В доме было удивительно тихо.'],
    ['high','intensely','очень сильно, интенсивно','Характерно для сильного чувства, сосредоточенности или напряжённого интереса.','He was intensely curious about the result.','Ему было чрезвычайно интересно узнать результат.'],
    ['high','so','так, настолько','Эмоционально усиливает признак. В сочетании so … that за степенью может следовать результат.','I was so tired that I fell asleep on the couch.','Я так устал, что уснул на диване.'],
    ['mid','fairly','довольно, достаточно','Умеренная положительная оценка, часто сдержанная.','The directions were fairly clear.','Указания были довольно понятными.'],
    ['mid','moderately','умеренно, в средней степени','Нейтральная оценка средней интенсивности, особенно в отчётах или рекомендациях.','The hike is moderately difficult.','Маршрут умеренно сложный.'],
    ['mid','partially','частично','Показывает неполный охват или результат. Часто встречается в техническом и официальном описании.','The basement was partially flooded.','Подвал был частично затоплен.'],
    ['mid','partly','частично, отчасти','Показывает часть результата или одну из нескольких причин.','The delay was partly my fault.','Задержка произошла отчасти по моей вине.'],
    ['mid','to some extent','до некоторой степени','Ограничивает силу утверждения или согласия.','To some extent, both sides are right.','До некоторой степени обе стороны правы.'],
    ['mid','to a certain degree','до определённой степени','Ограничивает утверждение некоторой мерой. Часто звучит чуть формальнее, чем to some extent.','The new policy helped to a certain degree.','Новая политика помогла до определённой степени.'],
    ['mid','rather','довольно, несколько','Может передавать умеренную степень с оттенком неожиданности или неодобрения.','The ending was rather abrupt.','Концовка была довольно резкой.'],
    ['mid','pretty','довольно, весьма','Разговорная оценка. Может быть ощутимо сильнее, чем fairly, в зависимости от интонации.','The café was pretty busy at noon.','В полдень в кафе было довольно людно.'],
    ['mid','quite','довольно, весьма','С обычным прилагательным сила часто зависит от ударения и диалекта. С предельным словом, например quite impossible, может передавать полную степень.','The instructions were quite clear.','Указания были довольно понятными.'],
    ['mid','reasonably','достаточно, вполне','Оценка относительно разумной нормы или ожидаемого уровня.','The room was reasonably clean.','В комнате было вполне чисто.'],
    ['mid','relatively','сравнительно, относительно','Оценка по сравнению с другими случаями или некоторой нормой.','The trail is relatively easy for beginners.','Маршрут сравнительно лёгкий для новичков.'],
    ['mid','half','наполовину, вполсилы','Может означать буквальную половину или неполную степень состояния.','I was still half asleep.','Я всё ещё был полусонным.'],
    ['low','slightly','слегка, немного','Небольшое изменение, отклонение или различие. Часто употребляется со сравнительной степенью.','The second box is slightly heavier.','Вторая коробка немного тяжелее.'],
    ['low','a bit','немного, чуть-чуть','Разговорное обозначение небольшой степени. Часто смягчает замечание.','The soup is a bit salty.','Суп немного пересолен.'],
    ['low','a little','немного, чуть-чуть','Нейтральное смягчение или небольшой объём. С прилагательным показывает невысокую степень.','I’m a little nervous about the interview.','Я немного волнуюсь перед собеседованием.'],
    ['low','barely','едва, еле','Указывает, что действие или состояние с трудом достигает нижней границы.','I could barely hear her.','Я едва её слышал.'],
    ['low','hardly','почти не, едва','Почти отрицает возможность или степень. Hardly ever означает «почти никогда».','I could hardly hear the speaker.','Я почти не слышал выступающего.'],
    ['low','scarcely','едва, почти не','Книжный вариант для почти отсутствующей степени или возможности.','She could scarcely believe her luck.','Она едва могла поверить в свою удачу.'],
    ['low','somewhat','несколько, в некоторой степени','Осторожная оценка небольшой или умеренной силы. Часто встречается в письменной речи.','Her reaction was somewhat surprising.','Её реакция была несколько неожиданной.'],
    ['low','marginally','незначительно, чуть-чуть','Очень небольшая разница, особенно между показателями или вариантами.','The newer model is marginally faster.','Новая модель чуть быстрее.'],
    ['low','faintly','слабо, едва заметно','О слабом звуке, запахе, свете, признаке или воспоминании.','The room smelled faintly of smoke.','В комнате слегка пахло дымом.'],
    ['low','almost not at all','почти совсем не','Подчёркивает, что действие или явление практически отсутствует.','She barely slept that night—almost not at all.','В ту ночь она почти совсем не спала.'],
    ['low','not very','не очень','Смягчённая отрицательная оценка степени.','The directions weren’t very clear.','Указания были не очень понятными.'],
  ];
  const comparisons = {
    near:[
      [['absolutely','totally','completely','entirely'],'Сравните оценку или полноту в сочетаниях вроде absolutely/completely wrong. Totally разговорнее, а entirely лучше подчёркивает охват целиком.'],
      [['completely','fully','entirely','wholly'],'При значении «полностью» область замены шире с prepared, understood или different. Fully часто описывает готовность или выполнение, wholly звучит формальнее.'],
      [['absolutely','utterly','wholly'],'Все усиливают категорическую оценку. Utterly обычно выразительнее, wholly чаще встречается в формальном тексте.'],
      [['dead','100 percent','absolutely'],'Все могут усиливать sure. Dead ограничено устойчивыми разговорными сочетаниями.'],
      [['altogether','entirely','completely'],'В not altogether / entirely / completely different варианты передают неполное различие. У altogether есть также значения «в целом» и «всего».'],
      [['very','really','real','so'],'С обычным прилагательным вроде cold все могут усиливать оценку. Real разговорное в AmE, а so легче связывает степень с последствием.'],
      [['highly','very','extremely'],'С effective все показывают высокую степень. Highly характерно для оценок качества, вероятности или квалификации.'],
      [['deeply','intensely','really'],'Со словами вроде concerned или interested все могут усилить чувство. Deeply подчёркивает глубину реакции, intensely — силу или напряжённость.'],
      [['awfully','terribly','really'],'В формулах вроде sorry эти усилители близки, но awfully и terribly звучат эмоциональнее.'],
      [['incredibly','extremely','exceptionally','remarkably'],'С quiet, helpful или patient все могут выражать высокую степень. Remarkably подчёркивает заметность, exceptionally — выход за обычную норму.'],
      [['thoroughly','really','totally'],'В thoroughly/really enjoyed близка общая положительная оценка. Только thoroughly обычно подчёркивает тщательность в thoroughly checked.'],
      [['fairly','reasonably','pretty','quite'],'С clear все могут передавать умеренную оценку. Pretty разговорное, reasonably отсылает к приемлемой норме, сила quite зависит от контекста.'],
      [['fairly','moderately','rather','relatively'],'С difficult все могут описывать степень сложности. Relatively предполагает точку сравнения, rather может передавать неожиданность.'],
      [['partially','partly','half'],'Все указывают на неполноту. Half подходит, когда речь действительно о половине или об идиоматическом состоянии вроде half asleep.'],
      [['to some extent','to a certain degree','partly'],'При частичном согласии первые два выражения часто заменяют друг друга. Partly обычно стоит ближе к тому, что ограничивает.'],
      [['slightly','a bit','a little','marginally'],'В сочетании с heavier все передают небольшое различие. Marginally особенно уместно при сравнении измерений.'],
      [['somewhat','slightly','a little'],'Все смягчают оценку, но somewhat может обозначать более заметную степень и обычно звучит формальнее.'],
      [['faintly','slightly','a little'],'Со слабым запахом или светом возможны близкие варианты. Faintly подчёркивает, что ощущение едва различимо.'],
      [['barely','hardly','scarcely','almost not at all'],'Все подходят для почти отсутствующей возможности, например едва слышимого звука. Scarcely книжнее, almost not at all удобнее в конце фразы.'],
      [['not very','somewhat'],'Могут привести к похожей сдержанной оценке. При замене требуется переформулировка: not very clear → somewhat unclear.'],
    ],
    contrast:[
      [['completely','partly','slightly'],'Completely означает полноту, partly — часть результата, slightly — небольшую степень или изменение.'],
      [['entirely','partially','half'],'Entirely исключает неполноту. Partially оставляет долю открытой, а half может прямо указывать на половину.'],
      [['fully','barely','moderately'],'Fully prepared — полная готовность, barely prepared — готовности почти нет, moderately выражает среднюю степень.'],
      [['utterly','quite','fairly'],'Utterly подходит для резкой оценки. Fairly обычно сдержанно. Quite меняет силу в зависимости от прилагательного.'],
      [['absolutely','very','a little'],'В absolutely certain выражена полная уверенность. Very обозначает высокую степень, a little — небольшую.'],
      [['totally','reasonably','not very'],'Totally подчёркивает полноту. Reasonably — степень относительно нормы. Not very даёт мягкую отрицательную оценку.'],
      [['dead','highly','somewhat'],'Dead good нестандартно для нейтрального AmE. Highly естественно с effective или likely, somewhat осторожно ослабляет оценку.'],
      [['100 percent','to some extent','to a certain degree'],'100 percent подчёркивает полную степень. To some extent и to a certain degree ограничивают утверждение.'],
      [['altogether','rather','pretty'],'Altogether в not altogether выражает неполноту. Rather и pretty обычно оценивают степень признака.'],
      [['wholly','relatively','marginally'],'Wholly обозначает полный охват. Relatively требует сравнения, marginally говорит о небольшой разнице.'],
      [['deeply','faintly','a bit'],'Deeply подчёркивает глубокую эмоциональную реакцию. Faintly говорит о слабом ощущении, a bit — о небольшой степени вообще.'],
      [['really','hardly','scarcely'],'Really усиливает или подтверждает. Hardly и scarcely почти сводят возможность или степень к нулю.'],
      [['so','almost not at all','extremely'],'So может вводить результат через that. Extremely не вводит его само по себе, almost not at all описывает почти полное отсутствие.'],
      [['incredibly','exceptionally','remarkably','slightly'],'Первые три выделяют заметную степень или отклонение от нормы. Slightly говорит о небольшом изменении.'],
      [['awfully','terribly','intensely','somewhat'],'Первые слова усиливают оценку или чувство. Somewhat позволяет выразить его сдержанно.'],
      [['real','thoroughly','a little'],'Real усиливает прилагательное в разговоре. Thoroughly описывает тщательность или полноту действия. A little показывает малую степень.'],
    ],
  };
  const levels = {
    absolutely:'B1',completely:'A2',totally:'B1',entirely:'B2',utterly:'C1',dead:'B2',fully:'B1',wholly:'C1',altogether:'B2',
    '100 percent':'A2',very:'A1',highly:'B2',deeply:'B2',really:'A1',real:'A2',awfully:'B2',terribly:'B1',extremely:'B1',
    incredibly:'B1',thoroughly:'B2',exceptionally:'C1',remarkably:'C1',intensely:'C1',so:'A1',fairly:'B1',moderately:'B2',
    partially:'B2',partly:'B1','to some extent':'B2','to a certain degree':'C1',rather:'B1',pretty:'A2',quite:'A2',
    reasonably:'B2',relatively:'B2',half:'A2',slightly:'B1','a bit':'A2','a little':'A1',barely:'B2',hardly:'B1',
    scarcely:'C1',somewhat:'B2',marginally:'C1',faintly:'C1','almost not at all':'B2','not very':'A1'
  };
  entries.push(['low','imperceptibly','незаметно, почти неощутимо','Указывает на настолько малую степень изменения, что её трудно заметить.','The room grew imperceptibly warmer.','В комнате стало почти незаметно теплее.']);
  levels.imperceptibly='C2';
  comparisons.near.push([['imperceptibly','faintly','slightly'],'Слова описывают малую степень. Imperceptibly подчёркивает, что изменение почти не воспринимается.']);
  comparisons.contrast.push([['imperceptibly','remarkably'],'Imperceptibly говорит о почти незаметном изменении, remarkably — о заметном, привлекающем внимание.']);
  entries.push(
    ['zero','not at all','совсем не','Отрицает признак целиком. В ответе на благодарность у выражения есть отдельное значение «не за что».','The water isn’t cold at all.','Вода совсем не холодная.'],
    ['zero','not one bit','ни капельки','Разговорное усиление отрицания, часто о чувствах и реакции.','I’m not one bit nervous.','Я ни капельки не нервничаю.'],
    ['zero','not in the least','ничуть не','Спокойно и категорично отрицает даже малую степень признака.','I’m not in the least surprised.','Я ничуть не удивлён.'],
    ['zero','not in the slightest','ни в малейшей степени','Подчёркивает, что нет даже слабого проявления признака.','The job was not in the slightest bit boring.','Работа ничуть не была скучной.'],
    ['zero','absolutely no','совершенно никакого','Перед существительным подчёркивает полное отсутствие чего-либо.','There was absolutely no wind.','Ветра совершенно не было.'],
    ['zero','no … whatsoever','никакого вообще','Whatsoever после существительного усиливает отрицание и исключает любые исключения.','We had no trouble whatsoever.','У нас не возникло вообще никаких трудностей.'],
    ['zero','never','никогда','Нулевая частота события за весь рассматриваемый период.','I’ve never missed a game.','Я никогда не пропускал игры.'],
    ['zero','not once','ни разу','Подчёркивает, что за конкретное время не было даже одного случая.','He didn’t call once all winter.','За всю зиму он ни разу не позвонил.']
  );
  Object.assign(levels,{'not at all':'A2','not one bit':'B2','not in the least':'B2','not in the slightest':'C1','absolutely no':'B1','no … whatsoever':'C1',never:'A1','not once':'B1'});
  comparisons.near.push(
    [['not at all','not one bit','not in the least','not in the slightest'],'Not at all нейтрально, not one bit разговорно. Последние две формы подчёркивают отсутствие даже слабого проявления.'],
    [['absolutely no','no … whatsoever'],'Усиление ставят перед no или после всей именной группы.'],
    [['never','not once'],'Never охватывает весь период. Not once подчёркивает отсутствие даже одного случая.']
  );
  comparisons.contrast.push(
    [['not at all','not one bit','almost not at all'],'Almost оставляет возможность слабого проявления.'],
    [['not in the least','not in the slightest','slightly'],'Slightly указывает на небольшую, но заметную степень.'],
    [['absolutely no','no … whatsoever','barely'],'Barely может означать, что чего-то всё же чуть-чуть есть.'],
    [['never','not once','hardly'],'Hardly означает «едва». Для очень редких событий употребляют hardly ever.']
  );
  for (const entry of entries) entry.push(levels[entry[1]]);
  window.DegreeStudy = {groups,entries,comparisons};
})();
