(() => {
  const lessons=window.PronunciationLessons;
  const kh=lessons.consonants.splice(3,1)[0];
  lessons.consonants.splice(4,0,
    ['J','В английских словах J обычно передаёт звонкий /dʒ/. В заимствованиях чтение может отличаться.',[
      ['/dʒ/','Сомкните язык за верхними зубами и отпустите со звонким шипением. Произнесите «дж» слитно.',[
        ['job','работа','dʒɑb','джаб'],['jam','джем','dʒæm','джэм'],['juice','сок','dʒuːs','джуус'],['enjoy','наслаждаться','ɪnˈdʒɔɪ','инджо́й']]],
      ['/h/','В ряде слов из испанского слышен лёгкий выдох. Язык не касается нёба.',[
        ['jalapeño','перец халапеньо','ˌhɑləˈpeɪnjoʊ','халапэ́йньоу'],['José','Хосе','hoʊˈzeɪ','хоузэ́й'],['San Jose','Сан-Хосе','ˌsæn hoʊˈzeɪ','сэн хоузэ́й']]]]],
    ['G','Перед E, I, Y часто слышно /dʒ/, но есть исключения, например get и give.',[
      ['/dʒ/','Произнесите слитное «дж», как в job. В George так звучат обе буквы G.',[
        ['gem','драгоценный камень','dʒɛm','джэм'],['George','Джордж','dʒɔrdʒ','джордж'],['giant','великан','ˈdʒaɪənt','джа́йэнт'],['gym','спортзал','dʒɪm','джим']]],
      ['/ɡ/','Задняя часть языка касается мягкого нёба. Включите голос и разомкните преграду.',[
        ['go','идти','ɡoʊ','гоу'],['game','игра','ɡeɪm','гэйм'],['give','давать','ɡɪv','гив'],['get','получать','ɡɛt','гэт']]],
      ['/ʒ/','В некоторых заимствованиях из французского слышно мягкое «ж» без начального «д».',[
        ['genre','жанр','ˈʒɑnrə','жа́нрэ'],['beige','бежевый','beɪʒ','бэйж'],['rouge','румяна','ruːʒ','рууж']]]]],kh);
  // One list per spelling and reading. Keep rare loanwords and names separate.
  lessons.more={
    CH:['chase гнаться|cheap дешёвый|beach пляж|teacher учитель|kitchen кухня|cherry вишня|lunch обед|match матч|chicken курица',
        'chemist химик|stomach желудок|architect архитектор|chaos хаос|anchor якорь|chord аккорд|mechanic механик|Christmas Рождество|technology технология',
        'champagne шампанское|chute жёлоб|parachute парашют|mustache усы|cache тайник|chauffeur шофёр'],
    SH:['short короткий|shower душ|push толкать|fresh свежий|brush щётка|shelf полка|shell ракушка|shine сиять|shadow тень',
        'misheard неправильно расслышал|mishandle обращаться неумело|mishearing неверное восприятие на слух|disheartened обескураженный|misheard lyrics неверно расслышанный текст песни|mishaps неприятности'],
    ZH:['zhuzh up приукрасить|zhuzhed прихорошил|zhuzhing прихорашивание|Doctor Zhivago «Доктор Живаго»|Zhukovsky Жуковский|Zhdanov Жданов',
        'Zhao Чжао|Zhu Чжу|Zhong Чжун|Zhen Чжэнь|Zhejiang Чжэцзян|Zhou dynasty династия Чжоу'],
    'S · SI':['pleasure удовольствие|treasure сокровище|leisure досуг|division деление|occasion случай|television телевидение|confusion путаница|version версия|visual зрительный'],
    J:['joke шутка|join присоединиться|June июнь|jump прыгать|jacket куртка|judge судья|journey путешествие|jungle джунгли|joy радость',
       'Juan Хуан|Javier Хавьер|Julio Хулио|Jorge Хорхе|jicama хикама|mojito мохито'],
    G:['gentle нежный|magic магия|bridge мост|age возраст|energy энергия|general общий|page страница|engine двигатель|orange апельсин',
       'girl девочка|garden сад|gate ворота|gold золото|glass стакан|green зелёный|gift подарок|guest гость|guide гид',
       'massage массаж|mirage мираж|collage коллаж|prestige престиж|camouflage маскировка|sabotage саботаж'],
    KH:['khaki pants брюки цвета хаки|khaki shirt рубашка цвета хаки|Genghis Khan Чингисхан|Khan Academy Академия Хана|Khmer кхмерский|Khartoum Хартум'],
    CA:['cash наличные|catch ловить|can банка|camp лагерь|candle свеча|castle замок','cage клетка|cape мыс|cane трость|cable кабель|came пришёл|capes мысы','carpet ковёр|cartoon мультфильм|carbon углерод|cargo груз|carve вырезать|carpool совместная поездка'],
    W:['walk гулять|wait ждать|week неделя|word слово|warm тёплый|wood древесина|water вода|winter зима|woman женщина','writer писатель|wreck крушение|wrinkle морщина|wrench гаечный ключ|answer ответ|sword меч'],
    V:['voice голос|very очень|visit навещать|vote голосовать|river река|love любовь|seven семь|drive водить|movie фильм'],
    WH:['wheel колесо|whale кит|while пока|which который|whisper шептать|wheat пшеница','whoever кто бы ни|wholly полностью|wholesale оптовый|wholesome полезный|whomsoever кого бы ни|wholehearted искренний'],
    TH:['thank благодарить|thumb большой палец руки|path тропа|mouth рот|north север|healthy здоровый|Thursday четверг|throw бросать|truth правда','those те|these эти|father отец|brother брат|weather погода|together вместе|then тогда|other другой|smooth гладкий','Thompson Томпсон|Thailand Таиланд|Thai тайский|Esther Эстер|Thomas Edison Томас Эдисон|thyme tea чай с тимьяном'],
    F:['face лицо|family семья|coffee кофе|life жизнь|off выключено|first первый','of course конечно|a cup of tea чашка чая|a lot of time много времени|a piece of cake кусок торта|part of it часть этого|one of us один из нас'],
    PH:['alphabet алфавит|elephant слон|physics физика|pharmacy аптека|trophy трофей|microphone микрофон','Stephen King Стивен Кинг|Stephen Fry Стивен Фрай|Stephen Hawking Стивен Хокинг|Saint Stephen святой Стефан|Stephenson Стивенсон|Stephen Colbert Стивен Кольбер'],
    OO:['room комната|tooth зуб|spoon ложка|roof крыша|cool прохладный|boot ботинок','wood древесина|wool шерсть|stood стоял|hook крючок|brook ручей|shook тряс','bloodstream кровоток|blood pressure давление крови|flooding затопление|floodplain пойма|blood test анализ крови|flooded затопленный'],
    EE:['street улица|tree дерево|need нуждаться|deep глубокий|meet встречать|sweet сладкий','beer пиво|peer ровесник|steer управлять|engineer инженер|volunteer волонтёр|pioneer первопроходец'],
    EA:['leaf лист|read читать|dream мечта|beach пляж|eat есть|teach учить','heavy тяжёлый|weather погода|breakfast завтрак|death смерть|sweater свитер|health здоровье','greatly значительно|greater больший|greatest величайший|breakable хрупкий|steakhouse стейк-хаус|outbreak вспышка'],
    IE:['believe верить|brief краткий|thief вор|relief облегчение|shield щит|yield уступать','die умирать|cried плакал|tried пытался|flies мухи|dried сушёный|replied ответил','friendship дружба|boyfriend парень|girlfriend девушка|unfriendly недружелюбный|befriend подружиться|friendless без друзей'],
    EI:['freight груз|vein вена|weigh взвешивать|reign правление|sleigh сани|beige бежевый','deceive обманывать|perceive воспринимать|conceive задумывать|deceit обман|protein белок|seize хватать','heist ограбление|feisty задиристый|seismic сейсмический|Einstein Эйнштейн|heighten усиливать|Fahrenheit Фаренгейт'],
    II:['water skiing водные лыжи|downhill skiing горные лыжи|cross-country skiing бег на лыжах|skiing lesson урок катания на лыжах|heli-skiing хели-ски|skiing season лыжный сезон','Hawaii Island остров Гавайи|Hawaii County округ Гавайи|Hawaii time гавайское время|Hawaii State Capitol Капитолий Гавайев|University of Hawaii Гавайский университет|Hawaii Volcanoes гавайские вулканы'],
    OU:['sound звук|round круглый|mouth рот|loud громкий|south юг|found нашёл','cousin двоюродный брат|double двойной|trouble проблема|couple пара|rough грубый|enough достаточно','youth молодёжь|through сквозь|wound рана|routine распорядок|coupon купон|souvenir сувенир'],
    UO:['duo partner партнёр по дуэту|musical duo музыкальный дуэт|comedy duo комедийный дуэт|jazz duo джазовый дуэт|dynamic duo яркая пара|piano duo фортепианный дуэт','quotation цитата|quoted процитировал|quoting цитирование|quotient частное|unquote конец цитаты|status quo положение вещей'],
    AI:['paint краска|wait ждать|brain мозг|chain цепь|paid заплатил|main главный','said nothing ничего не сказал|unsaid невысказанный|aforesaid вышеупомянутый|said so так сказал|then again хотя с другой стороны|against the law против закона'],
    IO:['video видео|audio аудио|portfolio портфолио|scenario сценарий|trio трио|ratio отношение','action действие|education образование|information информация|attention внимание|vacation отпуск|solution решение'],
    UE:['clue подсказка|due к сроку|sue подать в суд|flue дымоход|tissue салфетка|blueberry черника','continue продолжать|statue статуя|venue место проведения|barbecue барбекю|avenue проспект|virtue добродетель','tongue язык|plague чума|fatigue усталость|unique уникальный|antique антикварный|technique техника'],
    OA:['soap мыло|float плыть|goat коза|toast тост|load груз|goal цель','oar весло|boar кабан|roaring рычащий|hoard запас|keyboard клавиатура|aboard на борту']
  };
})();
