/* Meaning-based verb readings and complement patterns; examples are bilingual. */
window.VerbGrammarData={
  "stateCategories": [
    {
      "id": "feelings",
      "title": "Чувства и желания",
      "bg": "#F8EEF3",
      "accent": "#92526F"
    },
    {
      "id": "thought",
      "title": "Мысли и знания",
      "bg": "#F1EEFA",
      "accent": "#735C99"
    },
    {
      "id": "possession",
      "title": "Владение и состав",
      "bg": "#EEF7EF",
      "accent": "#4D7B59"
    },
    {
      "id": "senses",
      "title": "Восприятие и ощущения",
      "bg": "#EDF5FC",
      "accent": "#4E759B"
    },
    {
      "id": "properties",
      "title": "Бытие и свойства",
      "bg": "#FCF7EC",
      "accent": "#927448"
    }
  ],
  "actionCategories": [
    {
      "id": "movement",
      "title": "Движение и спорт",
      "bg": "#ECF6F5",
      "accent": "#467E7C"
    },
    {
      "id": "making",
      "title": "Создание и работа",
      "bg": "#FAF0E7",
      "accent": "#9B7050"
    },
    {
      "id": "learning",
      "title": "Учёба и мышление",
      "bg": "#EFF2FA",
      "accent": "#62789D"
    },
    {
      "id": "communication",
      "title": "Общение и поведение",
      "bg": "#F8EEF0",
      "accent": "#9C6472"
    },
    {
      "id": "daily",
      "title": "Быт и изменения",
      "bg": "#F4F5E9",
      "accent": "#7C8250"
    }
  ],
  "formCategories": [
    {
      "id": "ing",
      "title": "Только V-ing",
      "bg": "#EDF6F8",
      "accent": "#4B7C8B"
    },
    {
      "id": "to",
      "title": "Только to + V1",
      "bg": "#FCF6EA",
      "accent": "#93784D"
    },
    {
      "id": "both",
      "title": "Обе формы",
      "bg": "#F4EFFA",
      "accent": "#7B6099"
    }
  ],
  "stative": [
    {
      "id": "like",
      "word": "like",
      "meaning": "нравиться",
      "example": {
        "en": "I like this song.",
        "ru": "Мне нравится эта песня."
      },
      "category": "feelings",
      "logic": "Like описывает предпочтение или положительное отношение. В разговорной речи Continuous иногда показывает развивающееся текущее впечатление; это не общая замена Simple.",
      "comparison": "like"
    },
    {
      "id": "love",
      "word": "love",
      "meaning": "любить",
      "example": {
        "en": "I love coffee.",
        "ru": "Я люблю кофе."
      },
      "category": "feelings",
      "logic": "Love обычно передаёт чувство или сильное предпочтение. Разговорное I’m loving it выделяет удовольствие сейчас и не делает Continuous обязательным для любви вообще.",
      "comparison": "love"
    },
    {
      "id": "hate",
      "word": "hate",
      "meaning": "ненавидеть",
      "example": {
        "en": "I hate waiting.",
        "ru": "Ненавижу ждать."
      },
      "category": "feelings",
      "logic": "Hate обычно обозначает устойчивое отрицательное отношение. Возможные эмоциональные разговорные формы с Continuous не отменяют основной модели Simple.",
      "comparison": null
    },
    {
      "id": "prefer",
      "word": "prefer",
      "meaning": "предпочитать",
      "example": {
        "en": "I prefer tea.",
        "ru": "Я предпочитаю чай."
      },
      "category": "feelings",
      "logic": "Prefer сравнивает предпочтения. Prefer doing и prefer to do часто оба возможны; форма следующего глагола и время prefer — разные вопросы.",
      "comparison": null
    },
    {
      "id": "want",
      "word": "want",
      "meaning": "хотеть",
      "example": {
        "en": "I want a new phone.",
        "ru": "Я хочу новый телефон."
      },
      "category": "feelings",
      "logic": "Want обозначает желание. В обычном желании совершить действие используется want to do; для состояния желания нейтральнее Simple.",
      "comparison": null
    },
    {
      "id": "need",
      "word": "need",
      "meaning": "нуждаться",
      "example": {
        "en": "I need some help.",
        "ru": "Мне нужна помощь."
      },
      "category": "feelings",
      "logic": "Need обозначает необходимость. Need to do и need doing относятся к разным моделям: во второй действие обычно направлено на подлежащее.",
      "comparison": null
    },
    {
      "id": "wish",
      "word": "wish",
      "meaning": "желать",
      "example": {
        "en": "I wish you good luck.",
        "ru": "Желаю удачи."
      },
      "category": "feelings",
      "logic": "Wish выражает желание, сожаление или пожелание. Конструкция после него зависит от смысла: пожелать удачи и вообразить другую ситуацию — разные модели.",
      "comparison": null
    },
    {
      "id": "know",
      "word": "know",
      "meaning": "знать",
      "example": {
        "en": "I know him well.",
        "ru": "Я хорошо его знаю."
      },
      "category": "thought",
      "logic": "Знать — обладать информацией, а не наблюдать выполняемое действие. В этом обычном значении выбирают Simple: know, knew, have known.",
      "comparison": null
    },
    {
      "id": "understand",
      "word": "understand",
      "meaning": "понимать",
      "example": {
        "en": "I understand what you mean.",
        "ru": "Я понимаю, что ты имеешь в виду."
      },
      "category": "thought",
      "logic": "Understand описывает понимание смысла. Для нейтрального сообщения о понимании обычно используют Simple; постепенное понимание часто передают begin to understand или understand better.",
      "comparison": null
    },
    {
      "id": "believe",
      "word": "believe",
      "meaning": "верить",
      "example": {
        "en": "I believe you.",
        "ru": "Я верю тебе."
      },
      "category": "thought",
      "logic": "Believe выражает убеждение или доверие. В обычном утверждении это состояние позиции говорящего, а не процесс, который нужно подчёркивать Continuous.",
      "comparison": null
    },
    {
      "id": "remember",
      "word": "remember",
      "meaning": "помнить",
      "example": {
        "en": "I remember her name.",
        "ru": "Я помню её имя."
      },
      "category": "thought",
      "logic": "Помнить — иметь воспоминание в памяти. В значении вспоминать или чтить память возможен процессуальный контекст: важны ситуация и дополнение.",
      "comparison": "remember"
    },
    {
      "id": "forget",
      "word": "forget",
      "meaning": "забывать",
      "example": {
        "en": "I forget his name sometimes.",
        "ru": "Иногда я забываю его имя."
      },
      "category": "thought",
      "logic": "Забывание может быть событием или процессом, а не только состоянием. Simple описывает обычную особенность памяти, Continuous — постепенное изменение; сравнение показывает эту разницу.",
      "comparison": "forget"
    },
    {
      "id": "mean",
      "word": "mean",
      "meaning": "значить",
      "example": {
        "en": "What does this word mean?",
        "ru": "Что означает это слово?"
      },
      "category": "thought",
      "logic": "Mean в значении «означать» устанавливает смысловую связь. Mean to do выражает намерение, а mean doing — следствие; это отдельные конструкции.",
      "comparison": null
    },
    {
      "id": "realize",
      "word": "realize",
      "meaning": "осознавать",
      "example": {
        "en": "I realize my mistake.",
        "ru": "Я осознаю свою ошибку."
      },
      "category": "thought",
      "logic": "Realize может обозначать осознание факта, в том числе моментальное событие. Поэтому учебный список stative — ориентир по смыслу, а не запрет всех других контекстов.",
      "comparison": null
    },
    {
      "id": "recognize",
      "word": "recognize",
      "meaning": "узнавать",
      "example": {
        "en": "I recognize that man.",
        "ru": "Я узнаю этого мужчину."
      },
      "category": "thought",
      "logic": "В значении «узнавать знакомое» говорится о распознавании. Recognize также означает отмечать заслуги; в таком действии возможен Continuous.",
      "comparison": "recognize"
    },
    {
      "id": "suppose",
      "word": "suppose",
      "meaning": "полагать",
      "example": {
        "en": "I suppose you're right.",
        "ru": "Полагаю, ты прав."
      },
      "category": "thought",
      "logic": "Suppose часто смягчает мнение или предположение. Обычная модель I suppose описывает позицию, а не непрерывное действие.",
      "comparison": null
    },
    {
      "id": "agree",
      "word": "agree",
      "meaning": "соглашаться",
      "example": {
        "en": "I agree with you.",
        "ru": "Я согласен с тобой."
      },
      "category": "thought",
      "logic": "Agree with someone может выражать совпадающее мнение. Agree on details описывает достижение договорённости; при обсуждении возможен процесс.",
      "comparison": "agree"
    },
    {
      "id": "doubt",
      "word": "doubt",
      "meaning": "сомневаться",
      "example": {
        "en": "I doubt that it's true.",
        "ru": "Я сомневаюсь, что это правда."
      },
      "category": "thought",
      "logic": "Doubt выражает недостаток уверенности в утверждении. В нейтральном сообщении о сомнении обычен Simple; экспрессивные временные контексты рассматривают отдельно.",
      "comparison": null
    },
    {
      "id": "think",
      "word": "think",
      "meaning": "считать, полагать",
      "example": {
        "en": "I think you’re right.",
        "ru": "Я думаю, ты прав."
      },
      "category": "thought",
      "logic": "Think может выражать мнение или размышление. Think that в значении мнения обычно Simple; think about в значении работы мысли допускает процесс.",
      "comparison": "think"
    },
    {
      "id": "have",
      "word": "have",
      "meaning": "иметь",
      "example": {
        "en": "I have a car.",
        "ru": "У меня есть машина."
      },
      "category": "possession",
      "logic": "Have в значении владения описывает отношение человека и вещи. В have lunch, have a meeting и подобных сочетаниях речь уже о событии.",
      "comparison": "have"
    },
    {
      "id": "own",
      "word": "own",
      "meaning": "владеть",
      "example": {
        "en": "She owns a house.",
        "ru": "Она владеет домом."
      },
      "category": "possession",
      "logic": "Own называет владение, которое сохраняется во времени. Это не действие получения вещи: для покупки или приобретения выбирают другой глагол.",
      "comparison": null
    },
    {
      "id": "belong",
      "word": "belong",
      "meaning": "принадлежать",
      "example": {
        "en": "This book belongs to me.",
        "ru": "Эта книга принадлежит мне."
      },
      "category": "possession",
      "logic": "Belong to устанавливает принадлежность. To здесь предлог перед владельцем; обычный способ сообщить этот факт — Simple.",
      "comparison": null
    },
    {
      "id": "contain",
      "word": "contain",
      "meaning": "содержать",
      "example": {
        "en": "The box contains books.",
        "ru": "В коробке книги."
      },
      "category": "possession",
      "logic": "Contain описывает состав или содержимое. Упаковка содержит предметы независимо от того, рассматривает ли кто-то её сейчас.",
      "comparison": "contain"
    },
    {
      "id": "include",
      "word": "include",
      "meaning": "включать",
      "example": {
        "en": "The price includes breakfast.",
        "ru": "Цена включает завтрак."
      },
      "category": "possession",
      "logic": "Include указывает, что входит в состав или стоимость. Это значение состава отличается от действий, которые можно описать в других контекстах.",
      "comparison": "include"
    },
    {
      "id": "possess",
      "word": "possess",
      "meaning": "обладать",
      "example": {
        "en": "She possesses the required skills.",
        "ru": "Она обладает необходимыми навыками."
      },
      "category": "possession",
      "logic": "Possess в обычном значении — обладать предметом или качеством. Слово формальнее have; речь идёт об отношении владения, а не о процессе.",
      "comparison": null
    },
    {
      "id": "see",
      "word": "see",
      "meaning": "видеть",
      "example": {
        "en": "I see a man outside.",
        "ru": "Я вижу мужчину на улице."
      },
      "category": "senses",
      "logic": "See при непосредственном зрительном восприятии обычно не требует Continuous. See a doctor может означать встречаться с врачом; это другая ситуация.",
      "comparison": "see"
    },
    {
      "id": "hear",
      "word": "hear",
      "meaning": "слышать",
      "example": {
        "en": "I hear music.",
        "ru": "Я слышу музыку."
      },
      "category": "senses",
      "logic": "Hear обычно описывает получение звукового впечатления, без специального действия слушания. Для намеренного слушания часто нужен listen to.",
      "comparison": "hear"
    },
    {
      "id": "taste",
      "word": "taste",
      "meaning": "иметь вкус",
      "example": {
        "en": "The soup tastes great.",
        "ru": "Суп отличный на вкус."
      },
      "category": "senses",
      "logic": "Taste связывает предмет с его вкусом. Когда человек намеренно пробует еду, taste уже называет действие.",
      "comparison": "taste"
    },
    {
      "id": "smell",
      "word": "smell",
      "meaning": "пахнуть",
      "example": {
        "en": "The flowers smell sweet.",
        "ru": "Цветы пахнут сладковато."
      },
      "category": "senses",
      "logic": "Smell может сообщать о запахе предмета. Когда человек нюхает предмет, появляется отдельное действие восприятия.",
      "comparison": "smell"
    },
    {
      "id": "look",
      "word": "look",
      "meaning": "выглядеть",
      "example": {
        "en": "You look tired.",
        "ru": "Ты выглядишь уставшим."
      },
      "category": "senses",
      "logic": "Look + прилагательное описывает внешний вид. Look at + объект — направить взгляд; это другая модель и другое значение.",
      "comparison": "look"
    },
    {
      "id": "feel",
      "word": "feel",
      "meaning": "чувствовать",
      "example": {
        "en": "I feel happy.",
        "ru": "Я чувствую себя счастливым."
      },
      "category": "senses",
      "logic": "Feel может передавать ощущение или намеренное ощупывание. I feel better и I’m feeling better тоже возможны: Continuous иногда выделяет временность без полной смены значения.",
      "comparison": "feel"
    },
    {
      "id": "seem",
      "word": "seem",
      "meaning": "казаться",
      "example": {
        "en": "He seems tired.",
        "ru": "Он кажется уставшим."
      },
      "category": "properties",
      "logic": "Seem сообщает впечатление о состоянии, часто с прилагательным или to-инфинитивом. Это не действие, которое участник выполняет специально.",
      "comparison": null
    },
    {
      "id": "appear",
      "word": "appear",
      "meaning": "казаться",
      "example": {
        "en": "She appears happy.",
        "ru": "Она кажется счастливой."
      },
      "category": "properties",
      "logic": "Appear может означать «казаться» или «появляться / выступать». Именно значение определяет выбор модели, а не само написание слова.",
      "comparison": "appear"
    },
    {
      "id": "be",
      "word": "be",
      "meaning": "быть",
      "example": {
        "en": "She is kind.",
        "ru": "Она добрая."
      },
      "category": "properties",
      "logic": "Be связывает участника с признаком или состоянием. Being с описанием поведения выделяет, как человек ведёт себя в данный момент.",
      "comparison": "be"
    },
    {
      "id": "cost",
      "word": "cost",
      "meaning": "стоить",
      "example": {
        "en": "It costs $50.",
        "ru": "Это стоит $50."
      },
      "category": "properties",
      "logic": "Cost в обычном значении сообщает цену. Подсчёт затрат — отдельное деловое употребление, поэтому значение цены нельзя автоматически переносить в Continuous.",
      "comparison": "cost"
    },
    {
      "id": "depend",
      "word": "depend",
      "meaning": "зависеть",
      "example": {
        "en": "It depends on you.",
        "ru": "Это зависит от тебя."
      },
      "category": "properties",
      "logic": "Depend on устанавливает зависимость. В контексте временной опоры возможен Continuous, но обычное условие It depends on… оформляется нейтрально в Simple.",
      "comparison": null
    },
    {
      "id": "matter",
      "word": "matter",
      "meaning": "иметь значение",
      "example": {
        "en": "It doesn't matter.",
        "ru": "Это не важно."
      },
      "category": "properties",
      "logic": "Matter означает «иметь значение». Подлежащее важно или неважно для ситуации; это не выполняемое им действие.",
      "comparison": null
    },
    {
      "id": "weigh",
      "word": "weigh",
      "meaning": "весить",
      "example": {
        "en": "The baby weighs 5 kg.",
        "ru": "Малыш весит 5 кг."
      },
      "category": "properties",
      "logic": "Weigh может называть вес предмета или действие взвешивания. У значения «взвешивать» обычно есть деятель и измеряемый объект.",
      "comparison": "weigh"
    },
    {
      "id": "measure",
      "word": "measure",
      "meaning": "иметь размер",
      "example": {
        "en": "The room measures five meters across.",
        "ru": "Ширина комнаты — пять метров."
      },
      "category": "properties",
      "logic": "Measure может сообщать размер или описывать его измерение. Длина комнаты — свойство, а работа человека с меркой — процесс.",
      "comparison": "measure"
    },
    {
      "id": "fit",
      "word": "fit",
      "meaning": "подходить",
      "example": {
        "en": "The dress fits perfectly.",
        "ru": "Платье идеально сидит."
      },
      "category": "properties",
      "logic": "Fit может описывать соответствие размера или действие подгонки. В первом случае вещь подходит, во втором специалист меняет или примеряет её.",
      "comparison": "fit"
    },
    {
      "id": "exist",
      "word": "exist",
      "meaning": "существовать",
      "example": {
        "en": "This species still exists.",
        "ru": "Этот вид всё ещё существует."
      },
      "category": "properties",
      "logic": "Exist утверждает существование. Для обычного факта существования достаточно Simple; длительность сама по себе не требует Continuous.",
      "comparison": null
    },
    {
      "id": "resemble",
      "word": "resemble",
      "meaning": "быть похожим",
      "example": {
        "en": "She resembles her mother.",
        "ru": "Она похожа на свою мать."
      },
      "category": "properties",
      "logic": "Resemble описывает сходство. Это переходный глагол: resemble someone, без обязательного to или with.",
      "comparison": null
    },
    {
      "id": "consist",
      "word": "consist",
      "meaning": "состоять",
      "example": {
        "en": "The team consists of five people.",
        "ru": "Команда состоит из пяти человек."
      },
      "category": "properties",
      "logic": "Consist of называет состав целого. Of — часть модели перед компонентами; consist in имеет другой, более формальный смысл.",
      "comparison": null
    },
    {
      "id": "lack",
      "word": "lack",
      "meaning": "не хватать",
      "example": {
        "en": "The plan lacks detail.",
        "ru": "В плане не хватает подробностей."
      },
      "category": "properties",
      "logic": "Lack обозначает отсутствие нужного ресурса или качества. Как глагол обычно принимает прямое дополнение; a lack of — отдельная именная модель.",
      "comparison": null
    },
    {
      "id": "deserve",
      "word": "deserve",
      "meaning": "заслуживать",
      "example": {
        "en": "You deserve a break.",
        "ru": "Ты заслуживаешь перерыва."
      },
      "category": "properties",
      "logic": "Deserve оценивает, чего человек или предмет достоин. Deserve to do и более книжное deserve doing могут иметь разные роли участников.",
      "comparison": null
    }
  ],
  "action": [
    {
      "id": "run",
      "word": "run",
      "meaning": "бегать",
      "example": {
        "en": "She is running in the park.",
        "ru": "Она бегает в парке."
      },
      "category": "movement",
      "logic": "Run описывает движение, которое можно наблюдать в развитии. Simple подходит для привычки, Continuous — для конкретного процесса.",
      "comparison": null
    },
    {
      "id": "walk",
      "word": "walk",
      "meaning": "гулять, ходить",
      "example": {
        "en": "We are walking to school.",
        "ru": "Мы идём в школу."
      },
      "category": "movement",
      "logic": "Walk называет ходьбу. Сам глагол не требует Continuous: выбор зависит от того, сообщают ли привычку, факт или процесс.",
      "comparison": null
    },
    {
      "id": "jump",
      "word": "jump",
      "meaning": "прыгать",
      "example": {
        "en": "The children are jumping on the bed.",
        "ru": "Дети прыгают на кровати."
      },
      "category": "movement",
      "logic": "Jump обозначает прыжок или повторяющиеся прыжки. Continuous может описывать серию действий, а Simple — факт или привычку.",
      "comparison": null
    },
    {
      "id": "swim",
      "word": "swim",
      "meaning": "плавать",
      "example": {
        "en": "He is swimming in the pool.",
        "ru": "Он плавает в бассейне."
      },
      "category": "movement",
      "logic": "Swim описывает движение в воде. Можно сообщить умение или обычное занятие в Simple и текущий процесс в Continuous.",
      "comparison": null
    },
    {
      "id": "drive",
      "word": "drive",
      "meaning": "вести машину",
      "example": {
        "en": "He is driving to work.",
        "ru": "Он едет на работу."
      },
      "category": "movement",
      "logic": "Drive называет управление транспортом. В Continuous описывается поездка в процессе; Simple часто сообщает привычку или умение.",
      "comparison": null
    },
    {
      "id": "fly",
      "word": "fly",
      "meaning": "летать",
      "example": {
        "en": "The bird is flying over the house.",
        "ru": "Птица летит над домом."
      },
      "category": "movement",
      "logic": "Fly описывает полёт. Динамика здесь возможна и без человеческого исполнителя.",
      "comparison": null
    },
    {
      "id": "move",
      "word": "move",
      "meaning": "двигать, перемещать(ся)",
      "example": {
        "en": "They are moving the sofa.",
        "ru": "Они передвигают диван."
      },
      "category": "movement",
      "logic": "Move описывает перемещение. Слова после него зависят от смысла: move the sofa — передвинуть диван, move to Denver — переехать в Денвер; to перед местом является предлогом. У move нет общего правила «только V-ing».",
      "comparison": null
    },
    {
      "id": "write",
      "word": "write",
      "meaning": "писать",
      "example": {
        "en": "I am writing an email.",
        "ru": "Я пишу письмо."
      },
      "category": "making",
      "logic": "Write называет создание текста. В Continuous внимание направлено на незавершённое действие, а не на готовый результат.",
      "comparison": null
    },
    {
      "id": "build",
      "word": "build",
      "meaning": "строить",
      "example": {
        "en": "They are building a bridge.",
        "ru": "Они строят мост."
      },
      "category": "making",
      "logic": "Build описывает создание объекта по мере работы. Процесс и завершённый результат различают временем и контекстом.",
      "comparison": null
    },
    {
      "id": "break",
      "word": "break",
      "meaning": "ломать",
      "example": {
        "en": "The boy is breaking the toy.",
        "ru": "Мальчик ломает игрушку."
      },
      "category": "making",
      "logic": "Break может быть кратким событием или процессом разрушения. Continuous не означает, что любой перелом обязательно длится долго.",
      "comparison": null
    },
    {
      "id": "cut",
      "word": "cut",
      "meaning": "резать",
      "example": {
        "en": "She is cutting the paper.",
        "ru": "Она режет бумагу."
      },
      "category": "making",
      "logic": "Cut описывает действие резания. Continuous подходит для текущей работы, а Simple — для факта, инструкции или привычки.",
      "comparison": null
    },
    {
      "id": "make",
      "word": "make",
      "meaning": "делать, создавать",
      "example": {
        "en": "She is making a cake.",
        "ru": "Она делает торт."
      },
      "category": "making",
      "logic": "Make имеет много моделей создания и выполнения действия. Make a cake — процесс приготовления, а не состояние готового торта.",
      "comparison": null
    },
    {
      "id": "create",
      "word": "create",
      "meaning": "создавать",
      "example": {
        "en": "He is creating a website.",
        "ru": "Он создаёт веб-сайт."
      },
      "category": "making",
      "logic": "Create описывает создание нового объекта или результата. Continuous выделяет работу над ним.",
      "comparison": null
    },
    {
      "id": "design",
      "word": "design",
      "meaning": "проектировать",
      "example": {
        "en": "They are designing a new app.",
        "ru": "Они проектируют новое приложение."
      },
      "category": "making",
      "logic": "Design — проектировать устройство, продукт или внешний вид. Процесс проектирования не равен уже готовому проекту.",
      "comparison": null
    },
    {
      "id": "work",
      "word": "work",
      "meaning": "работать",
      "example": {
        "en": "I am working from home today.",
        "ru": "Я сегодня работаю из дома."
      },
      "category": "making",
      "logic": "Work описывает работу или функционирование. Continuous может выделять временную ситуацию: работать сегодня из дома.",
      "comparison": null
    },
    {
      "id": "include",
      "word": "include",
      "meaning": "вкладывать, добавлять",
      "example": {
        "en": "We are including a map in every packet.",
        "ru": "Мы вкладываем карту в каждый пакет."
      },
      "category": "making",
      "logic": "Include может описывать уже заданный состав или действие по добавлению предмета. Значение состава само по себе не требует Continuous.",
      "comparison": "include"
    },
    {
      "id": "contain",
      "word": "contain",
      "meaning": "ограничивать распространение",
      "example": {
        "en": "Firefighters are containing the fire.",
        "ru": "Пожарные сдерживают распространение пожара."
      },
      "category": "making",
      "logic": "Вместимость коробки и сдерживание пожара — разные значения contain. Второе описывает целенаправленный процесс, а не состав предмета.",
      "comparison": "contain"
    },
    {
      "id": "cost",
      "word": "cost",
      "meaning": "рассчитывать затраты",
      "example": {
        "en": "They are costing out the project.",
        "ru": "Они рассчитывают затраты на проект."
      },
      "category": "making",
      "logic": "Cost сообщает цену; cost out в деловой речи описывает расчёт затрат. Сравнение включает частицу out: нельзя автоматически считать любую форму costing эквивалентом цены.",
      "comparison": "cost"
    },
    {
      "id": "read",
      "word": "read",
      "meaning": "читать",
      "example": {
        "en": "She is reading a novel.",
        "ru": "Она читает роман."
      },
      "category": "learning",
      "logic": "Read описывает чтение. Время выбирают по ситуации: обычное чтение, процесс сейчас или уже прочитанный текст.",
      "comparison": null
    },
    {
      "id": "study",
      "word": "study",
      "meaning": "учиться, изучать",
      "example": {
        "en": "He is studying Spanish.",
        "ru": "Он изучает испанский."
      },
      "category": "learning",
      "logic": "Study — заниматься предметом или исследовать его. Здесь есть деятельность, поэтому Continuous может выделять текущий этап учёбы.",
      "comparison": null
    },
    {
      "id": "learn",
      "word": "learn",
      "meaning": "учить, узнавать",
      "example": {
        "en": "We are learning to code.",
        "ru": "Мы учимся программировать."
      },
      "category": "learning",
      "logic": "Learn описывает приобретение навыка или знания. Learning to drive — процесс обучения, а не уже имеющееся знание.",
      "comparison": null
    },
    {
      "id": "solve",
      "word": "solve",
      "meaning": "решать",
      "example": {
        "en": "She is solving a puzzle.",
        "ru": "Она решает головоломку."
      },
      "category": "learning",
      "logic": "Solve называет поиск и получение решения. Solving a puzzle может описывать работу, даже если решение ещё не найдено.",
      "comparison": null
    },
    {
      "id": "think",
      "word": "think",
      "meaning": "обдумывать",
      "example": {
        "en": "I’m thinking about the problem.",
        "ru": "Я размышляю над проблемой."
      },
      "category": "learning",
      "logic": "Think that может выражать мнение, а think about — работу мысли. Continuous выделяет обдумывание, а не превращает любое мнение в действие.",
      "comparison": "think"
    },
    {
      "id": "forget",
      "word": "forget",
      "meaning": "забывать всё чаще",
      "example": {
        "en": "I’m forgetting names more often these days.",
        "ru": "В последнее время я всё чаще забываю имена."
      },
      "category": "learning",
      "logic": "Forget может называть событие или процесс, поэтому его нельзя жёстко ограничить stative-категорией. Здесь Simple — обычная особенность, Continuous — наблюдаемое изменение.",
      "comparison": "forget"
    },
    {
      "id": "talk",
      "word": "talk",
      "meaning": "разговаривать",
      "example": {
        "en": "They are talking on the phone.",
        "ru": "Они разговаривают по телефону."
      },
      "category": "communication",
      "logic": "Talk описывает разговор. В Continuous участники общаются в рассматриваемый момент; talk to и talk with зависят от ситуации.",
      "comparison": null
    },
    {
      "id": "discuss",
      "word": "discuss",
      "meaning": "обсуждать",
      "example": {
        "en": "We are discussing the plan.",
        "ru": "Мы обсуждаем план."
      },
      "category": "communication",
      "logic": "Discuss предполагает обсуждение темы. Тема обычно идёт прямо после глагола: discuss the plan, без about.",
      "comparison": null
    },
    {
      "id": "argue",
      "word": "argue",
      "meaning": "спорить",
      "example": {
        "en": "The couple is arguing again.",
        "ru": "Пара снова ссорится."
      },
      "category": "communication",
      "logic": "Argue может описывать спор или изложение доводов. Оба значения связаны с речевой деятельностью; оттенок определяет контекст.",
      "comparison": null
    },
    {
      "id": "explain",
      "word": "explain",
      "meaning": "объяснять",
      "example": {
        "en": "The teacher is explaining the rule.",
        "ru": "Учитель объясняет правило."
      },
      "category": "communication",
      "logic": "Explain — сделать содержание понятным. Участник выполняет речевое действие; адресата при необходимости вводят через to.",
      "comparison": null
    },
    {
      "id": "be",
      "word": "be",
      "meaning": "вести себя грубо",
      "example": {
        "en": "She is being rude.",
        "ru": "Она ведёт себя грубо."
      },
      "category": "communication",
      "logic": "Being + характеристика поведения описывает, как человек себя ведёт. Так нельзя автоматически оформить любое состояние или постоянный признак.",
      "comparison": "be"
    },
    {
      "id": "appear",
      "word": "appear",
      "meaning": "выступать",
      "example": {
        "en": "He is appearing in a new play.",
        "ru": "Он выступает в новой пьесе."
      },
      "category": "communication",
      "logic": "Appear tired передаёт впечатление; appear in a play описывает участие в постановке. Это разные значения слова.",
      "comparison": "appear"
    },
    {
      "id": "remember",
      "word": "remember",
      "meaning": "чтить память",
      "example": {
        "en": "The town is remembering the flood victims today.",
        "ru": "Сегодня город чтит память жертв наводнения."
      },
      "category": "communication",
      "logic": "Помнить имя — иметь информацию в памяти. Чтить память в определённый день — отдельное контекстное действие.",
      "comparison": "remember"
    },
    {
      "id": "recognize",
      "word": "recognize",
      "meaning": "отмечать заслуги",
      "example": {
        "en": "The school is recognizing its volunteers today.",
        "ru": "Сегодня школа отмечает заслуги своих волонтёров."
      },
      "category": "communication",
      "logic": "Recognize может относиться к узнаванию и к признанию заслуг. Во втором случае описывается организованное действие.",
      "comparison": "recognize"
    },
    {
      "id": "agree",
      "word": "agree",
      "meaning": "согласовывать",
      "example": {
        "en": "We are agreeing on more details every day.",
        "ru": "Каждый день мы согласовываем всё больше деталей."
      },
      "category": "communication",
      "logic": "Agree with может обозначать совпадающую позицию, agree on — достижение договорённости. Предлог и контекст помогают различить смыслы.",
      "comparison": "agree"
    },
    {
      "id": "hear",
      "word": "hear",
      "meaning": "рассматривать дело",
      "example": {
        "en": "The court is hearing the case this week.",
        "ru": "На этой неделе суд рассматривает дело."
      },
      "category": "communication",
      "logic": "Hear music описывает звуковое впечатление, hear a case — проведение судебного разбирательства. Во втором значении Continuous оформляет процесс.",
      "comparison": "hear"
    },
    {
      "id": "eat",
      "word": "eat",
      "meaning": "есть, кушать",
      "example": {
        "en": "They are eating dinner.",
        "ru": "Они ужинают."
      },
      "category": "daily",
      "logic": "Eat — действие приёма пищи. Continuous естественен для текущего приёма пищи, но не обязателен для привычек.",
      "comparison": null
    },
    {
      "id": "drink",
      "word": "drink",
      "meaning": "пить",
      "example": {
        "en": "He is drinking coffee.",
        "ru": "Он пьёт кофе."
      },
      "category": "daily",
      "logic": "Drink описывает употребление напитка. Существительное после него называет то, что человек пьёт.",
      "comparison": null
    },
    {
      "id": "cook",
      "word": "cook",
      "meaning": "готовить",
      "example": {
        "en": "Mom is cooking soup.",
        "ru": "Мама готовит суп."
      },
      "category": "daily",
      "logic": "Cook называет приготовление еды. Continuous выделяет процесс; готовое блюдо может описываться другой временной формой.",
      "comparison": null
    },
    {
      "id": "grow",
      "word": "grow",
      "meaning": "расти",
      "example": {
        "en": "The plants are growing fast.",
        "ru": "Растения быстро растут."
      },
      "category": "daily",
      "logic": "Grow может описывать постепенное изменение даже без намерения участника. Динамические глаголы не ограничены сознательными действиями людей.",
      "comparison": null
    },
    {
      "id": "improve",
      "word": "improve",
      "meaning": "улучшать(ся)",
      "example": {
        "en": "His English is improving.",
        "ru": "Его английский улучшается."
      },
      "category": "daily",
      "logic": "Improve — изменение в лучшую сторону. В Continuous виден текущий процесс улучшения; прямое дополнение возможно, если кто-то улучшает объект.",
      "comparison": null
    },
    {
      "id": "change",
      "word": "change",
      "meaning": "менять(ся)",
      "example": {
        "en": "The weather is changing.",
        "ru": "Погода меняется."
      },
      "category": "daily",
      "logic": "Change обозначает изменение состояния или свойств. Процесс может быть как намеренным, так и естественным.",
      "comparison": null
    },
    {
      "id": "open",
      "word": "open",
      "meaning": "открывать",
      "example": {
        "en": "She is opening the door.",
        "ru": "Она открывает дверь."
      },
      "category": "daily",
      "logic": "Open называет переход к открытому состоянию или действие, вызывающее его. The door opens и someone opens the door — разные модели участников.",
      "comparison": null
    },
    {
      "id": "close",
      "word": "close",
      "meaning": "закрывать",
      "example": {
        "en": "He is closing the window.",
        "ru": "Он закрывает окно."
      },
      "category": "daily",
      "logic": "Close обозначает закрытие, а не само состояние «закрытый». У действия может быть исполнитель или подлежащее может закрываться само.",
      "comparison": null
    },
    {
      "id": "play",
      "word": "play",
      "meaning": "играть",
      "example": {
        "en": "The kids are playing soccer.",
        "ru": "Дети играют в футбол."
      },
      "category": "daily",
      "logic": "Play может означать игру, занятие спортом или исполнение музыки. Эти значения описывают деятельность, но используют разные дополнения.",
      "comparison": null
    },
    {
      "id": "have",
      "word": "have",
      "meaning": "обедать",
      "example": {
        "en": "I’m having lunch.",
        "ru": "Я обедаю."
      },
      "category": "daily",
      "logic": "Have a car называет владение, have lunch — событие. Continuous зависит от значения сочетания, а не от самой формы have.",
      "comparison": "have"
    },
    {
      "id": "see",
      "word": "see",
      "meaning": "встречаться с врачом",
      "example": {
        "en": "I’m seeing my doctor this afternoon.",
        "ru": "Сегодня днём я встречаюсь со своим врачом."
      },
      "category": "daily",
      "logic": "See в значении встречи допускает Continuous, в том числе для договорённости о будущем. Для непосредственного зрительного впечатления обычно выбирают Simple.",
      "comparison": "see"
    },
    {
      "id": "taste",
      "word": "taste",
      "meaning": "пробовать на вкус",
      "example": {
        "en": "The chef is tasting the soup.",
        "ru": "Повар пробует суп."
      },
      "category": "daily",
      "logic": "В первом примере суп имеет вкус, во втором повар пробует его. Различаются участники и смысл taste.",
      "comparison": "taste"
    },
    {
      "id": "smell",
      "word": "smell",
      "meaning": "нюхать",
      "example": {
        "en": "She is smelling the flowers.",
        "ru": "Она нюхает цветы."
      },
      "category": "daily",
      "logic": "Запах предмета — свойство, а намеренное нюханье — действие. Continuous не нужен только потому, что запах ощущается сейчас.",
      "comparison": "smell"
    },
    {
      "id": "look",
      "word": "look",
      "meaning": "смотреть",
      "example": {
        "en": "She is looking at the map.",
        "ru": "Она смотрит на карту."
      },
      "category": "daily",
      "logic": "Look + прилагательное описывает внешний вид; look at + объект — действие взгляда. В значении внешнего вида временное you’re looking well тоже возможно.",
      "comparison": "look"
    },
    {
      "id": "feel",
      "word": "feel",
      "meaning": "ощупывать",
      "example": {
        "en": "She is feeling the fabric.",
        "ru": "Она ощупывает ткань."
      },
      "category": "daily",
      "logic": "Здесь сопоставлены ощущение и ощупывание. Отдельно допустимы I feel better и I’m feeling better — «мне лучше»: Continuous может выделять временное ощущение без смены основного значения.",
      "comparison": "feel"
    },
    {
      "id": "weigh",
      "word": "weigh",
      "meaning": "взвешивать",
      "example": {
        "en": "The doctor is weighing the baby.",
        "ru": "Врач взвешивает малыша."
      },
      "category": "daily",
      "logic": "Вес — свойство подлежащего; взвешивание выполняет человек над объектом. Поэтому роли участников и употребление Continuous различаются.",
      "comparison": "weigh"
    },
    {
      "id": "measure",
      "word": "measure",
      "meaning": "измерять",
      "example": {
        "en": "The tailor is measuring the jacket’s length.",
        "ru": "Портной измеряет длину пиджака."
      },
      "category": "daily",
      "logic": "Размер комнаты — свойство, измерение длины — работа человека. В AmE используется написание meters.",
      "comparison": "measure"
    },
    {
      "id": "fit",
      "word": "fit",
      "meaning": "подгонять",
      "example": {
        "en": "The tailor is fitting the jacket.",
        "ru": "Портной подгоняет пиджак."
      },
      "category": "daily",
      "logic": "В первом примере вещь подходит по размеру, во втором специалист работает с ней. Это не автоматическая замена Simple на Continuous с тем же смыслом.",
      "comparison": "fit"
    },
    {
      "id": "love",
      "word": "love",
      "meaning": "очень нравиться сейчас",
      "example": {
        "en": "I’m loving this new album.",
        "ru": "Мне сейчас очень нравится этот новый альбом."
      },
      "category": "daily",
      "logic": "Continuous здесь разговорно выделяет текущее удовольствие. Это оттенок употребления, а не универсальная новая форма любого чувства любви.",
      "comparison": "love"
    },
    {
      "id": "like",
      "word": "like",
      "meaning": "нравиться всё больше",
      "example": {
        "en": "I’m liking this plan more and more.",
        "ru": "Этот план нравится мне всё больше."
      },
      "category": "daily",
      "logic": "Разговорный Continuous может выделять развивающееся впечатление. Нейтральное сообщение о предпочтении обычно остаётся в Simple.",
      "comparison": "like"
    }
  ],
  "gerundinf": [
    {
      "id": "enjoy",
      "word": "enjoy",
      "meaning": "наслаждаться",
      "example": {
        "en": "I enjoy reading books.",
        "ru": "Мне нравится читать книги."
      },
      "category": "ing",
      "logic": "Enjoy непосредственно называет удовольствие от занятия: V-ing представляет занятие как то, что нравится. Enjoy to do не является обычной моделью.",
      "comparison": null
    },
    {
      "id": "finish",
      "word": "finish",
      "meaning": "заканчивать",
      "example": {
        "en": "She finished working at 6.",
        "ru": "Она закончила работать в 6."
      },
      "category": "ing",
      "logic": "Finish называет завершение занятия, поэтому следующий глагол обычно имеет форму V-ing. Это закреплённое управление, а не правило для всех слов со смыслом завершения.",
      "comparison": null
    },
    {
      "id": "mind",
      "word": "mind",
      "meaning": "возражать",
      "example": {
        "en": "Do you mind opening the window?",
        "ru": "Вы не против открыть окно?"
      },
      "category": "ing",
      "logic": "Mind в этой модели означает «возражать против действия». Следующее действие оформляется V-ing; не путайте mind с move.",
      "comparison": null
    },
    {
      "id": "avoid",
      "word": "avoid",
      "meaning": "избегать",
      "example": {
        "en": "He avoids talking about politics.",
        "ru": "Он избегает разговоров о политике."
      },
      "category": "ing",
      "logic": "Avoid направлено на действие или ситуацию, которых стараются не допустить. В модели с глаголом выбирают V-ing; мысль «избежать в будущем» не делает to правильным.",
      "comparison": null
    },
    {
      "id": "suggest",
      "word": "suggest",
      "meaning": "предлагать",
      "example": {
        "en": "I suggest going by train.",
        "ru": "Я предлагаю поехать на поезде."
      },
      "category": "ing",
      "logic": "Suggest выдвигает идею: suggest doing или suggest that… — обычные модели. Suggest someone to do в таком значении не является нейтральной заменой.",
      "comparison": null
    },
    {
      "id": "consider",
      "word": "consider",
      "meaning": "рассматривать",
      "example": {
        "en": "We are considering moving abroad.",
        "ru": "Мы рассматриваем переезд за границу."
      },
      "category": "ing",
      "logic": "Consider рассматривает действие как возможный вариант. После него в этой модели нужен V-ing, хотя само действие может ещё не произойти.",
      "comparison": null
    },
    {
      "id": "practice",
      "word": "practice",
      "meaning": "практиковать",
      "example": {
        "en": "She practices speaking English every day.",
        "ru": "Она практикует разговорный английский каждый день."
      },
      "category": "ing",
      "logic": "Practice означает упражняться в занятии или навыке; следующий глагол оформляется V-ing. В AmE practice — и существительное, и глагол.",
      "comparison": null
    },
    {
      "id": "keep",
      "word": "keep",
      "meaning": "продолжать",
      "example": {
        "en": "Keep trying!",
        "ru": "Продолжай пытаться!"
      },
      "category": "ing",
      "logic": "Keep doing — продолжать действие. Keep to a plan и keep someone waiting — другие конструкции с собственными участниками.",
      "comparison": null
    },
    {
      "id": "miss",
      "word": "miss",
      "meaning": "скучать",
      "example": {
        "en": "I miss living in the countryside.",
        "ru": "Я скучаю по жизни за городом."
      },
      "category": "ing",
      "logic": "Miss doing выражает нехватку знакомого занятия или сожаление об утраченной возможности заниматься им. V-ing называет само занятие.",
      "comparison": null
    },
    {
      "id": "imagine",
      "word": "imagine",
      "meaning": "представлять",
      "example": {
        "en": "Can you imagine living without a phone?",
        "ru": "Можешь представить жизнь без телефона?"
      },
      "category": "ing",
      "logic": "Imagine представляет ситуацию или действие как мысленный объект. Возможное будущее в воображении всё равно не требует imagine to do.",
      "comparison": null
    },
    {
      "id": "deny",
      "word": "deny",
      "meaning": "отрицать",
      "example": {
        "en": "He denied stealing the money.",
        "ru": "Он отрицал кражу денег."
      },
      "category": "ing",
      "logic": "Deny doing — отрицать, что действие совершалось. V-ing называет отрицаемое действие; deny to do не заменяет refuse to do.",
      "comparison": null
    },
    {
      "id": "admit",
      "word": "admit",
      "meaning": "признавать",
      "example": {
        "en": "She admitted cheating on the test.",
        "ru": "Она призналась в обмане на тесте."
      },
      "category": "ing",
      "logic": "Admit doing — признать действие или факт. Admit to doing тоже возможно: to в этой расширенной модели является предлогом.",
      "comparison": null
    },
    {
      "id": "risk",
      "word": "risk",
      "meaning": "рисковать",
      "example": {
        "en": "Don't risk losing your job.",
        "ru": "Не рискуй потерять работу."
      },
      "category": "ing",
      "logic": "Risk doing называет возможное нежелательное последствие. Несмотря на будущую возможность, в этой модели употребляется V-ing.",
      "comparison": null
    },
    {
      "id": "cant-help",
      "word": "can't help",
      "meaning": "не мочь не",
      "example": {
        "en": "I can't help laughing.",
        "ru": "Не могу не смеяться."
      },
      "category": "ing",
      "logic": "Can’t help doing — устойчивое «не мочь удержаться от действия». Это значение отличается от help someone do something — помочь человеку.",
      "comparison": null
    },
    {
      "id": "look-forward-to",
      "word": "look forward to",
      "meaning": "ждать с нетерпением",
      "example": {
        "en": "I look forward to seeing you.",
        "ru": "С нетерпением жду встречи с тобой."
      },
      "category": "ing",
      "logic": "To здесь предлог, как в look forward to the trip. Поэтому действие после него получает форму V-ing, а не начальную форму.",
      "comparison": null
    },
    {
      "id": "feel-like",
      "word": "feel like",
      "meaning": "хотеться",
      "example": {
        "en": "I feel like dancing.",
        "ru": "Мне хочется танцевать."
      },
      "category": "ing",
      "logic": "Like здесь входит в выражение желания занятия. Feel like doing не равно like to do и не переносит на себя его управление.",
      "comparison": null
    },
    {
      "id": "give-up",
      "word": "give up",
      "meaning": "бросать",
      "example": {
        "en": "He gave up smoking.",
        "ru": "Он бросил курить."
      },
      "category": "ing",
      "logic": "Give up doing — прекратить занятие или отказаться от привычки. Частица up входит во фразовый глагол, а действие после него — V-ing.",
      "comparison": null
    },
    {
      "id": "put-off",
      "word": "put off",
      "meaning": "откладывать",
      "example": {
        "en": "Don't put off doing your homework.",
        "ru": "Не откладывай выполнение домашки."
      },
      "category": "ing",
      "logic": "Put off doing — отложить действие. Оно может относиться к будущему, но управление всё равно требует V-ing.",
      "comparison": null
    },
    {
      "id": "want",
      "word": "want",
      "meaning": "хотеть",
      "example": {
        "en": "I want to go home.",
        "ru": "Я хочу пойти домой."
      },
      "category": "to",
      "logic": "В обычном сообщении о желании выполнить действие используют want to do. Другой участник появляется в модели want someone to do; это отдельная структура.",
      "comparison": null
    },
    {
      "id": "decide",
      "word": "decide",
      "meaning": "решать",
      "example": {
        "en": "They decided to stay.",
        "ru": "Они решили остаться."
      },
      "category": "to",
      "logic": "Decide to do сообщает выбранное намерение или решение действовать. Decide on a plan содержит предлог и существительное — это другая модель.",
      "comparison": null
    },
    {
      "id": "hope",
      "word": "hope",
      "meaning": "надеяться",
      "example": {
        "en": "I hope to see you soon.",
        "ru": "Надеюсь скоро тебя увидеть."
      },
      "category": "to",
      "logic": "Hope to do относится к желаемому возможному действию самого участника. Hope that… позволяет отдельно назвать другого исполнителя.",
      "comparison": null
    },
    {
      "id": "plan",
      "word": "plan",
      "meaning": "планировать",
      "example": {
        "en": "We plan to travel next year.",
        "ru": "Мы планируем путешествовать в следующем году."
      },
      "category": "to",
      "logic": "Plan to do описывает намеченное действие. Plan on doing тоже употребляется, особенно в AmE, поэтому слово нельзя считать безусловно принимающим только одну форму.",
      "comparison": null
    },
    {
      "id": "promise",
      "word": "promise",
      "meaning": "обещать",
      "example": {
        "en": "He promised to help me.",
        "ru": "Он обещал помочь мне."
      },
      "category": "to",
      "logic": "Promise to do — обещать выполнить действие. Следующий to-инфинитив сообщает содержание обещания.",
      "comparison": null
    },
    {
      "id": "agree",
      "word": "agree",
      "meaning": "соглашаться",
      "example": {
        "en": "She agreed to come.",
        "ru": "Она согласилась прийти."
      },
      "category": "to",
      "logic": "Agree to do выражает согласие выполнить действие. Agree with a person и agree on a plan описывают другие связи и дополнения.",
      "comparison": null
    },
    {
      "id": "refuse",
      "word": "refuse",
      "meaning": "отказываться",
      "example": {
        "en": "He refused to answer.",
        "ru": "Он отказался отвечать."
      },
      "category": "to",
      "logic": "Refuse to do — отказаться выполнять действие. Эта модель отличается от deny doing, которое отрицает факт действия.",
      "comparison": null
    },
    {
      "id": "offer",
      "word": "offer",
      "meaning": "предлагать",
      "example": {
        "en": "She offered to drive me.",
        "ru": "Она предложила подвезти меня."
      },
      "category": "to",
      "logic": "Offer to do предлагает собственное действие или помощь. Offer something to someone — отдельная модель передачи или предложения предмета.",
      "comparison": null
    },
    {
      "id": "afford",
      "word": "afford",
      "meaning": "позволять себе",
      "example": {
        "en": "I can't afford to buy a car.",
        "ru": "Я не могу позволить себе купить машину."
      },
      "category": "to",
      "logic": "Can afford to do связывает действие с доступными деньгами, временем или ресурсами. Это обычная нейтральная модель после afford.",
      "comparison": null
    },
    {
      "id": "manage",
      "word": "manage",
      "meaning": "умудриться",
      "example": {
        "en": "He managed to finish on time.",
        "ru": "Ему удалось закончить вовремя."
      },
      "category": "to",
      "logic": "Manage to do подчёркивает, что действие удалось выполнить. Manage a team — управление командой, а не эта инфинитивная модель.",
      "comparison": null
    },
    {
      "id": "fail",
      "word": "fail",
      "meaning": "не суметь",
      "example": {
        "en": "She failed to pass the exam.",
        "ru": "Она не сдала экзамен."
      },
      "category": "to",
      "logic": "Fail to do означает, что действие не выполнено или не удалось. Не нужно механически заменять его на fail doing по аналогии с другими глаголами.",
      "comparison": null
    },
    {
      "id": "learn",
      "word": "learn",
      "meaning": "учиться",
      "example": {
        "en": "I'm learning to drive.",
        "ru": "Я учусь водить."
      },
      "category": "to",
      "logic": "Learn to do описывает освоение умения. Learn about something и learn a fact — другие типы дополнений.",
      "comparison": null
    },
    {
      "id": "choose",
      "word": "choose",
      "meaning": "выбирать",
      "example": {
        "en": "They chose to stay silent.",
        "ru": "Они выбрали молчать."
      },
      "category": "to",
      "logic": "Choose to do — выбрать способ поведения или решение действовать. Choose a book — прямое дополнение, без инфинитивной модели.",
      "comparison": null
    },
    {
      "id": "expect",
      "word": "expect",
      "meaning": "ожидать",
      "example": {
        "en": "I expect to arrive at 7.",
        "ru": "Я ожидаю приехать к 7."
      },
      "category": "to",
      "logic": "Expect to do — ожидать собственного действия или результата. Для другого исполнителя возможна модель expect someone to do.",
      "comparison": null
    },
    {
      "id": "seem",
      "word": "seem",
      "meaning": "казаться",
      "example": {
        "en": "He seems to be tired.",
        "ru": "Он кажется уставшим."
      },
      "category": "to",
      "logic": "Seem to do передаёт впечатление о действии или состоянии. To здесь не цель и не намерение: участник может ничего не планировать.",
      "comparison": null
    },
    {
      "id": "appear",
      "word": "appear",
      "meaning": "казаться",
      "example": {
        "en": "She appears to know the truth.",
        "ru": "Она, кажется, знает правду."
      },
      "category": "to",
      "logic": "Appear to do в значении «казаться» похоже на seem to do. Это не то же значение, что appear on stage — выступать на сцене.",
      "comparison": null
    },
    {
      "id": "tend",
      "word": "tend",
      "meaning": "иметь тенденцию",
      "example": {
        "en": "He tends to be late.",
        "ru": "Он имеет тенденцию опаздывать."
      },
      "category": "to",
      "logic": "Tend to do описывает обычную склонность или повторяемую тенденцию. To-инфинитив здесь не обещает единичное будущее действие.",
      "comparison": null
    },
    {
      "id": "pretend",
      "word": "pretend",
      "meaning": "притворяться",
      "example": {
        "en": "He pretended to be asleep.",
        "ru": "Он притворялся спящим."
      },
      "category": "to",
      "logic": "Pretend to do сообщает, какое действие или состояние изображают. Pretend that… — ещё одна возможная модель.",
      "comparison": null
    },
    {
      "id": "would-like",
      "word": "would like",
      "meaning": "хотел бы",
      "example": {
        "en": "I would like to ask a question.",
        "ru": "Я хотел бы задать вопрос."
      },
      "category": "to",
      "logic": "Для обычного вежливого выражения желания выбирают would like to do. Не переносите сюда автоматически обе модели простого like.",
      "comparison": null
    },
    {
      "id": "would-love",
      "word": "would love",
      "meaning": "очень хотел бы",
      "example": {
        "en": "I would love to visit Japan.",
        "ru": "Я бы очень хотел посетить Японию."
      },
      "category": "to",
      "logic": "Для обычного желания или приглашения естественно would love to do. Простое love doing часто описывает удовольствие от занятия вообще.",
      "comparison": null
    },
    {
      "id": "would-prefer",
      "word": "would prefer",
      "meaning": "предпочёл бы",
      "example": {
        "en": "I would prefer to stay at home.",
        "ru": "Я предпочёл бы остаться дома."
      },
      "category": "to",
      "logic": "В обычном выражении предпочтительного действия используется would prefer to do. Для сравнения действий возможны более сложные конструкции, например с rather than.",
      "comparison": null
    },
    {
      "id": "cant-wait",
      "word": "can't wait",
      "meaning": "не могу дождаться",
      "example": {
        "en": "I can't wait to see you.",
        "ru": "Не могу дождаться встречи с тобой."
      },
      "category": "to",
      "logic": "Can’t wait to do — устойчивое выражение нетерпеливого ожидания. Это не буквальная неспособность ждать в любой ситуации.",
      "comparison": null
    },
    {
      "id": "be-ready",
      "word": "be ready",
      "meaning": "быть готовым",
      "example": {
        "en": "I was ready to leave.",
        "ru": "Я был готов уйти."
      },
      "category": "to",
      "logic": "Be ready to do означает готовность выполнить действие. Ready for + существительное или V-ing — другая модель с предлогом.",
      "comparison": null
    },
    {
      "id": "remember",
      "word": "remember",
      "meaning": "помнить; не забыть сделать",
      "example": {
        "en": "I remember locking the door.",
        "ru": "Я помню, как запер дверь."
      },
      "category": "both",
      "logic": "Remember doing — помнить пережитое действие. Remember to do — не забыть выполнить задачу; время и роль действия различаются.",
      "comparison": "remember"
    },
    {
      "id": "forget",
      "word": "forget",
      "meaning": "забывать",
      "example": {
        "en": "I'll never forget meeting her.",
        "ru": "Я никогда не забуду нашу встречу."
      },
      "category": "both",
      "logic": "Forget doing относится к отсутствию воспоминания о пережитом. Forget to do — не выполнить намеренное действие из-за забывчивости.",
      "comparison": "forget"
    },
    {
      "id": "stop",
      "word": "stop",
      "meaning": "прекращать; останавливаться ради",
      "example": {
        "en": "He stopped smoking.",
        "ru": "Он бросил курить."
      },
      "category": "both",
      "logic": "Stop doing прекращает названное занятие. В stop to do инфинитив обычно выражает цель остановки другого действия, а не заменяет герундий без изменения смысла.",
      "comparison": "stop"
    },
    {
      "id": "try",
      "word": "try",
      "meaning": "проверять способ; пытаться",
      "example": {
        "en": "Try restarting the computer.",
        "ru": "Попробуй перезагрузить компьютер."
      },
      "category": "both",
      "logic": "Try doing проверяет способ решения. Try to do описывает попытку добиться результата; успех не гарантирован.",
      "comparison": "try"
    },
    {
      "id": "regret",
      "word": "regret",
      "meaning": "сожалеть",
      "example": {
        "en": "I regret saying that.",
        "ru": "Я сожалею, что сказал это."
      },
      "category": "both",
      "logic": "Regret doing выражает сожаление о действии. Regret to say или inform — формула сообщения неприятной новости, часто в официальном стиле.",
      "comparison": "regret"
    },
    {
      "id": "mean",
      "word": "mean",
      "meaning": "означать; намереваться",
      "example": {
        "en": "This means spending more.",
        "ru": "Это значит — тратить больше."
      },
      "category": "both",
      "logic": "Mean doing — означать или влечь действие как следствие. Mean to do — намереваться; это различие значения, а не только формы.",
      "comparison": "mean"
    },
    {
      "id": "go-on",
      "word": "go on",
      "meaning": "продолжать; переходить к следующему",
      "example": {
        "en": "She went on talking.",
        "ru": "Она продолжила говорить."
      },
      "category": "both",
      "logic": "Go on doing продолжает то же занятие. Go on to do обычно переводит участника к следующему действию или теме.",
      "comparison": "go on"
    },
    {
      "id": "like",
      "word": "like",
      "meaning": "нравиться",
      "example": {
        "en": "I like swimming.",
        "ru": "Мне нравится плавать."
      },
      "category": "both",
      "logic": "Like doing и like to do часто оба естественны, особенно в AmE. Разница между удовольствием, привычкой и выбором зависит от контекста и не является строгим правилом.",
      "comparison": "like"
    },
    {
      "id": "love",
      "word": "love",
      "meaning": "любить",
      "example": {
        "en": "I love dancing.",
        "ru": "Я люблю танцевать."
      },
      "category": "both",
      "logic": "Love doing и love to do часто близки. Нельзя объяснять их только различием «общее / конкретное»: контекст и форма would love тоже важны.",
      "comparison": "love"
    },
    {
      "id": "hate",
      "word": "hate",
      "meaning": "не любить; испытывать неохоту",
      "example": {
        "en": "I hate waiting.",
        "ru": "Ненавижу ждать."
      },
      "category": "both",
      "logic": "Hate doing и hate to do оба возможны. Hate to say или interrupt часто смягчает нежелательное речевое действие.",
      "comparison": "hate"
    },
    {
      "id": "prefer",
      "word": "prefer",
      "meaning": "предпочитать",
      "example": {
        "en": "I prefer walking.",
        "ru": "Я предпочитаю ходить пешком."
      },
      "category": "both",
      "logic": "Prefer doing и prefer to do могут описывать одно предпочтение. Для сопоставления двух занятий модели сравнения требуют отдельного внимания.",
      "comparison": "prefer"
    },
    {
      "id": "start",
      "word": "start",
      "meaning": "начинать",
      "example": {
        "en": "It started raining.",
        "ru": "Начался дождь."
      },
      "category": "both",
      "logic": "Start doing и start to do часто взаимозаменяемы. После уже имеющейся формы starting инфинитив нередко звучит естественнее повторного -ing.",
      "comparison": "start"
    },
    {
      "id": "begin",
      "word": "begin",
      "meaning": "начинать",
      "example": {
        "en": "She began crying.",
        "ru": "Она начала плакать."
      },
      "category": "both",
      "logic": "Begin doing и begin to do часто сохраняют один смысл начала. Со stative-глаголом обычно естественно begin to understand.",
      "comparison": "begin"
    },
    {
      "id": "continue",
      "word": "continue",
      "meaning": "продолжать",
      "example": {
        "en": "They continued working.",
        "ru": "Они продолжили работать."
      },
      "category": "both",
      "logic": "Continue doing и continue to do часто описывают продолжение того же процесса. Тонкие различия контекста не делают одну форму универсально неправильной.",
      "comparison": "continue"
    },
    {
      "id": "need",
      "word": "need",
      "meaning": "нуждаться; требовать действия",
      "example": {
        "en": "I need to wash the car.",
        "ru": "Мне нужно помыть машину."
      },
      "category": "both",
      "logic": "Need to do называет необходимое действие участника. Need doing может означать необходимость действия над подлежащим; в AmE чаще нейтрально need to be done.",
      "comparison": "need"
    },
    {
      "id": "deserve",
      "word": "deserve",
      "meaning": "заслуживать",
      "example": {
        "en": "She deserves to win.",
        "ru": "Она заслуживает победы."
      },
      "category": "both",
      "logic": "Deserve to do оценивает, чего участник достоин. Deserve doing возможно с пассивным смыслом, но в нейтральном AmE часто яснее deserve to be done.",
      "comparison": "deserve"
    }
  ],
  "dualComparisons": {
    "think": {
      "word": "think",
      "title": "мнение / размышлять",
      "left": {
        "label": "Мнение",
        "meaning": "считать, полагать",
        "en": "I think you’re right.",
        "ru": "Я думаю, ты прав."
      },
      "right": {
        "label": "Размышление",
        "meaning": "обдумывать",
        "en": "I’m thinking about the problem.",
        "ru": "Я размышляю над проблемой."
      },
      "note": "Think that может выражать мнение, а think about — работу мысли. Continuous выделяет обдумывание, а не превращает любое мнение в действие."
    },
    "have": {
      "word": "have",
      "title": "владеть / участвовать в событии",
      "left": {
        "label": "Владение",
        "meaning": "иметь",
        "en": "I have a car.",
        "ru": "У меня есть машина."
      },
      "right": {
        "label": "Действие",
        "meaning": "обедать",
        "en": "I’m having lunch.",
        "ru": "Я обедаю."
      },
      "note": "Have a car называет владение, have lunch — событие. Continuous зависит от значения сочетания, а не от самой формы have."
    },
    "see": {
      "word": "see",
      "title": "видеть / встречаться",
      "left": {
        "label": "Восприятие",
        "meaning": "видеть",
        "en": "I see a bird.",
        "ru": "Я вижу птицу."
      },
      "right": {
        "label": "Запланированная встреча",
        "meaning": "встречаться с врачом",
        "en": "I’m seeing my doctor this afternoon.",
        "ru": "Сегодня днём я встречаюсь со своим врачом."
      },
      "note": "See в значении встречи допускает Continuous, в том числе для договорённости о будущем. Для непосредственного зрительного впечатления обычно выбирают Simple."
    },
    "taste": {
      "word": "taste",
      "title": "иметь вкус / пробовать",
      "left": {
        "label": "Свойство еды",
        "meaning": "иметь вкус",
        "en": "The soup tastes good.",
        "ru": "Суп приятный на вкус."
      },
      "right": {
        "label": "Намеренное действие",
        "meaning": "пробовать на вкус",
        "en": "The chef is tasting the soup.",
        "ru": "Повар пробует суп."
      },
      "note": "В первом примере суп имеет вкус, во втором повар пробует его. Различаются участники и смысл taste."
    },
    "smell": {
      "word": "smell",
      "title": "пахнуть / нюхать",
      "left": {
        "label": "Свойство предмета",
        "meaning": "пахнуть",
        "en": "The flowers smell sweet.",
        "ru": "Цветы пахнут сладковато."
      },
      "right": {
        "label": "Намеренное действие",
        "meaning": "нюхать",
        "en": "She is smelling the flowers.",
        "ru": "Она нюхает цветы."
      },
      "note": "Запах предмета — свойство, а намеренное нюханье — действие. Continuous не нужен только потому, что запах ощущается сейчас."
    },
    "look": {
      "word": "look",
      "title": "выглядеть / смотреть",
      "left": {
        "label": "Внешний вид",
        "meaning": "выглядеть",
        "en": "You look tired.",
        "ru": "Ты выглядишь уставшим."
      },
      "right": {
        "label": "Направление взгляда",
        "meaning": "смотреть",
        "en": "She is looking at the map.",
        "ru": "Она смотрит на карту."
      },
      "note": "Look + прилагательное описывает внешний вид; look at + объект — действие взгляда. В значении внешнего вида временное you’re looking well тоже возможно."
    },
    "feel": {
      "word": "feel",
      "title": "ощущать / ощупывать",
      "left": {
        "label": "Ощущение",
        "meaning": "чувствовать",
        "en": "I feel tired.",
        "ru": "Я чувствую усталость."
      },
      "right": {
        "label": "Намеренное действие",
        "meaning": "ощупывать",
        "en": "She is feeling the fabric.",
        "ru": "Она ощупывает ткань."
      },
      "note": "Здесь сопоставлены ощущение и ощупывание. Отдельно допустимы I feel better и I’m feeling better — «мне лучше»: Continuous может выделять временное ощущение без смены основного значения."
    },
    "be": {
      "word": "be",
      "title": "признак / поведение",
      "left": {
        "label": "Характеристика",
        "meaning": "быть добрым",
        "en": "She is kind.",
        "ru": "Она добрая."
      },
      "right": {
        "label": "Поведение сейчас",
        "meaning": "вести себя грубо",
        "en": "She is being rude.",
        "ru": "Она ведёт себя грубо."
      },
      "note": "Being + характеристика поведения описывает, как человек себя ведёт. Так нельзя автоматически оформить любое состояние или постоянный признак."
    },
    "appear": {
      "word": "appear",
      "title": "казаться / выступать",
      "left": {
        "label": "Впечатление",
        "meaning": "казаться",
        "en": "He appears tired.",
        "ru": "Он кажется уставшим."
      },
      "right": {
        "label": "Выступление",
        "meaning": "выступать",
        "en": "He is appearing in a new play.",
        "ru": "Он выступает в новой пьесе."
      },
      "note": "Appear tired передаёт впечатление; appear in a play описывает участие в постановке. Это разные значения слова."
    },
    "weigh": {
      "word": "weigh",
      "title": "весить / взвешивать",
      "left": {
        "label": "Вес",
        "meaning": "весить",
        "en": "The baby weighs five kilograms.",
        "ru": "Малыш весит пять килограммов."
      },
      "right": {
        "label": "Измерение веса",
        "meaning": "взвешивать",
        "en": "The doctor is weighing the baby.",
        "ru": "Врач взвешивает малыша."
      },
      "note": "Вес — свойство подлежащего; взвешивание выполняет человек над объектом. Поэтому роли участников и употребление Continuous различаются."
    },
    "measure": {
      "word": "measure",
      "title": "иметь размер / измерять",
      "left": {
        "label": "Размер",
        "meaning": "иметь ширину",
        "en": "The room measures five meters across.",
        "ru": "Ширина комнаты — пять метров."
      },
      "right": {
        "label": "Измерение",
        "meaning": "измерять",
        "en": "The tailor is measuring the jacket’s length.",
        "ru": "Портной измеряет длину пиджака."
      },
      "note": "Размер комнаты — свойство, измерение длины — работа человека. В AmE используется написание meters."
    },
    "fit": {
      "word": "fit",
      "title": "подходить / подгонять",
      "left": {
        "label": "Соответствие размера",
        "meaning": "подходить",
        "en": "The jacket fits well.",
        "ru": "Пиджак хорошо сидит."
      },
      "right": {
        "label": "Подгонка одежды",
        "meaning": "подгонять",
        "en": "The tailor is fitting the jacket.",
        "ru": "Портной подгоняет пиджак."
      },
      "note": "В первом примере вещь подходит по размеру, во втором специалист работает с ней. Это не автоматическая замена Simple на Continuous с тем же смыслом."
    },
    "love": {
      "word": "love",
      "title": "чувство / удовольствие сейчас",
      "left": {
        "label": "Предпочтение",
        "meaning": "любить",
        "en": "I love this kind of music.",
        "ru": "Я люблю такую музыку."
      },
      "right": {
        "label": "Текущее впечатление",
        "meaning": "очень нравиться сейчас",
        "en": "I’m loving this new album.",
        "ru": "Мне сейчас очень нравится этот новый альбом."
      },
      "note": "Continuous здесь разговорно выделяет текущее удовольствие. Это оттенок употребления, а не универсальная новая форма любого чувства любви."
    },
    "like": {
      "word": "like",
      "title": "предпочтение / меняющееся впечатление",
      "left": {
        "label": "Отношение",
        "meaning": "нравиться",
        "en": "I like this plan.",
        "ru": "Мне нравится этот план."
      },
      "right": {
        "label": "Развивающееся впечатление",
        "meaning": "нравиться всё больше",
        "en": "I’m liking this plan more and more.",
        "ru": "Этот план нравится мне всё больше."
      },
      "note": "Разговорный Continuous может выделять развивающееся впечатление. Нейтральное сообщение о предпочтении обычно остаётся в Simple."
    },
    "remember": {
      "word": "remember",
      "title": "помнить / чтить память",
      "left": {
        "label": "Память",
        "meaning": "помнить",
        "en": "I remember her name.",
        "ru": "Я помню её имя."
      },
      "right": {
        "label": "Поминовение",
        "meaning": "чтить память",
        "en": "The town is remembering the flood victims today.",
        "ru": "Сегодня город чтит память жертв наводнения."
      },
      "note": "Помнить имя — иметь информацию в памяти. Чтить память в определённый день — отдельное контекстное действие."
    },
    "recognize": {
      "word": "recognize",
      "title": "узнавать / отмечать заслуги",
      "left": {
        "label": "Знакомый объект",
        "meaning": "узнавать",
        "en": "I recognize that voice.",
        "ru": "Я узнаю этот голос."
      },
      "right": {
        "label": "Признание заслуг",
        "meaning": "отмечать заслуги",
        "en": "The school is recognizing its volunteers today.",
        "ru": "Сегодня школа отмечает заслуги своих волонтёров."
      },
      "note": "Recognize может относиться к узнаванию и к признанию заслуг. Во втором случае описывается организованное действие."
    },
    "agree": {
      "word": "agree",
      "title": "совпадать во мнении / договариваться",
      "left": {
        "label": "Мнение",
        "meaning": "быть согласным",
        "en": "I agree with you.",
        "ru": "Я согласен с тобой."
      },
      "right": {
        "label": "Процесс договорённости",
        "meaning": "согласовывать",
        "en": "We are agreeing on more details every day.",
        "ru": "Каждый день мы согласовываем всё больше деталей."
      },
      "note": "Agree with может обозначать совпадающую позицию, agree on — достижение договорённости. Предлог и контекст помогают различить смыслы."
    },
    "forget": {
      "word": "forget",
      "title": "особенность памяти / изменение",
      "left": {
        "label": "Обычная особенность",
        "meaning": "легко забывать",
        "en": "I forget names easily.",
        "ru": "Я легко забываю имена."
      },
      "right": {
        "label": "Постепенное изменение",
        "meaning": "забывать всё чаще",
        "en": "I’m forgetting names more often these days.",
        "ru": "В последнее время я всё чаще забываю имена."
      },
      "note": "Forget может называть событие или процесс, поэтому его нельзя жёстко ограничить stative-категорией. Здесь Simple — обычная особенность, Continuous — наблюдаемое изменение."
    },
    "hear": {
      "word": "hear",
      "title": "слышать / рассматривать дело",
      "left": {
        "label": "Восприятие звука",
        "meaning": "слышать",
        "en": "I hear music.",
        "ru": "Я слышу музыку."
      },
      "right": {
        "label": "Судебное разбирательство",
        "meaning": "рассматривать дело",
        "en": "The court is hearing the case this week.",
        "ru": "На этой неделе суд рассматривает дело."
      },
      "note": "Hear music описывает звуковое впечатление, hear a case — проведение судебного разбирательства. Во втором значении Continuous оформляет процесс."
    },
    "include": {
      "word": "include",
      "title": "входить в состав / добавлять",
      "left": {
        "label": "Состав",
        "meaning": "включать",
        "en": "The price includes breakfast.",
        "ru": "В стоимость входит завтрак."
      },
      "right": {
        "label": "Комплектование",
        "meaning": "вкладывать, добавлять",
        "en": "We are including a map in every packet.",
        "ru": "Мы вкладываем карту в каждый пакет."
      },
      "note": "Include может описывать уже заданный состав или действие по добавлению предмета. Значение состава само по себе не требует Continuous."
    },
    "contain": {
      "word": "contain",
      "title": "содержать / сдерживать",
      "left": {
        "label": "Содержимое",
        "meaning": "содержать",
        "en": "The box contains books.",
        "ru": "В коробке находятся книги."
      },
      "right": {
        "label": "Сдерживание",
        "meaning": "ограничивать распространение",
        "en": "Firefighters are containing the fire.",
        "ru": "Пожарные сдерживают распространение пожара."
      },
      "note": "Вместимость коробки и сдерживание пожара — разные значения contain. Второе описывает целенаправленный процесс, а не состав предмета."
    },
    "cost": {
      "word": "cost",
      "title": "стоить / рассчитывать затраты",
      "left": {
        "label": "Цена",
        "meaning": "стоить",
        "en": "The ticket costs fifty dollars.",
        "ru": "Билет стоит пятьдесят долларов."
      },
      "right": {
        "label": "Деловая модель COST OUT",
        "meaning": "рассчитывать затраты",
        "en": "They are costing out the project.",
        "ru": "Они рассчитывают затраты на проект."
      },
      "note": "Cost сообщает цену; cost out в деловой речи описывает расчёт затрат. Сравнение включает частицу out: нельзя автоматически считать любую форму costing эквивалентом цены."
    }
  },
  "formComparisons": {
    "remember": {
      "word": "remember",
      "title": "remember + V-ing / to + V1",
      "left": {
        "label": "Воспоминание",
        "meaning": "V-ing",
        "en": "I remember locking the door.",
        "ru": "Я помню, как запер дверь."
      },
      "right": {
        "label": "Задача на будущее",
        "meaning": "to + V1",
        "en": "Remember to lock the door.",
        "ru": "Не забудь запереть дверь."
      },
      "note": "Remember doing — помнить пережитое действие. Remember to do — не забыть выполнить задачу; время и роль действия различаются."
    },
    "forget": {
      "word": "forget",
      "title": "forget + V-ing / to + V1",
      "left": {
        "label": "Нет воспоминания",
        "meaning": "V-ing",
        "en": "I'll never forget meeting her.",
        "ru": "Я никогда не забуду нашу встречу."
      },
      "right": {
        "label": "Задача не выполнена",
        "meaning": "to + V1",
        "en": "I forgot to call her.",
        "ru": "Я забыл позвонить ей."
      },
      "note": "Forget doing относится к отсутствию воспоминания о пережитом. Forget to do — не выполнить намеренное действие из-за забывчивости."
    },
    "stop": {
      "word": "stop",
      "title": "stop + V-ing / to + V1",
      "left": {
        "label": "Прекратить занятие",
        "meaning": "V-ing",
        "en": "He stopped smoking.",
        "ru": "Он бросил курить."
      },
      "right": {
        "label": "Прерваться с целью",
        "meaning": "to + V1",
        "en": "He stopped to smoke.",
        "ru": "Он остановился, чтобы покурить."
      },
      "note": "Stop doing прекращает названное занятие. В stop to do инфинитив обычно выражает цель остановки другого действия, а не заменяет герундий без изменения смысла."
    },
    "try": {
      "word": "try",
      "title": "try + V-ing / to + V1",
      "left": {
        "label": "Проверить способ",
        "meaning": "V-ing",
        "en": "Try restarting the computer.",
        "ru": "Попробуй перезагрузить компьютер."
      },
      "right": {
        "label": "Попытаться добиться результата",
        "meaning": "to + V1",
        "en": "I tried to restart the computer, but it would not turn on.",
        "ru": "Я попытался перезагрузить компьютер, но он не включался."
      },
      "note": "Try doing проверяет способ решения. Try to do описывает попытку добиться результата; успех не гарантирован."
    },
    "regret": {
      "word": "regret",
      "title": "regret + V-ing / to + V1",
      "left": {
        "label": "Сожаление о действии",
        "meaning": "V-ing",
        "en": "I regret saying that.",
        "ru": "Я сожалею, что сказал это."
      },
      "right": {
        "label": "Формальное сообщение",
        "meaning": "to + V1",
        "en": "I regret to say that we cannot help.",
        "ru": "С сожалением сообщаю, что мы не можем помочь."
      },
      "note": "Regret doing выражает сожаление о действии. Regret to say или inform — формула сообщения неприятной новости, часто в официальном стиле."
    },
    "mean": {
      "word": "mean",
      "title": "mean + V-ing / to + V1",
      "left": {
        "label": "Означать последствие",
        "meaning": "V-ing",
        "en": "This means spending more.",
        "ru": "Это значит — тратить больше."
      },
      "right": {
        "label": "Намереваться",
        "meaning": "to + V1",
        "en": "I meant to help you.",
        "ru": "Я собирался помочь тебе."
      },
      "note": "Mean doing — означать или влечь действие как следствие. Mean to do — намереваться; это различие значения, а не только формы."
    },
    "go on": {
      "word": "go on",
      "title": "go on + V-ing / to + V1",
      "left": {
        "label": "Продолжить то же",
        "meaning": "V-ing",
        "en": "She went on talking.",
        "ru": "Она продолжила говорить."
      },
      "right": {
        "label": "Перейти к новому",
        "meaning": "to + V1",
        "en": "She went on to explain the next step.",
        "ru": "Затем она перешла к объяснению следующего шага."
      },
      "note": "Go on doing продолжает то же занятие. Go on to do обычно переводит участника к следующему действию или теме."
    },
    "like": {
      "word": "like",
      "title": "like + V-ing / to + V1",
      "left": {
        "label": "Занятие, которое нравится",
        "meaning": "V-ing",
        "en": "I like swimming.",
        "ru": "Мне нравится плавать."
      },
      "right": {
        "label": "Занятие или привычный выбор",
        "meaning": "to + V1",
        "en": "I like to swim in the morning.",
        "ru": "Мне нравится плавать по утрам."
      },
      "note": "Like doing и like to do часто оба естественны, особенно в AmE. Разница между удовольствием, привычкой и выбором зависит от контекста и не является строгим правилом."
    },
    "love": {
      "word": "love",
      "title": "love + V-ing / to + V1",
      "left": {
        "label": "Удовольствие от занятия",
        "meaning": "V-ing",
        "en": "I love dancing.",
        "ru": "Я люблю танцевать."
      },
      "right": {
        "label": "Удовольствие или выбор",
        "meaning": "to + V1",
        "en": "I love to dance.",
        "ru": "Я люблю танцевать."
      },
      "note": "Love doing и love to do часто близки. Нельзя объяснять их только различием «общее / конкретное»: контекст и форма would love тоже важны."
    },
    "hate": {
      "word": "hate",
      "title": "hate + V-ing / to + V1",
      "left": {
        "label": "Неприятное занятие",
        "meaning": "V-ing",
        "en": "I hate waiting.",
        "ru": "Ненавижу ждать."
      },
      "right": {
        "label": "Неприятное действие / неохота",
        "meaning": "to + V1",
        "en": "I hate to interrupt, but we need to leave.",
        "ru": "Мне не хочется перебивать, но нам нужно уходить."
      },
      "note": "Hate doing и hate to do оба возможны. Hate to say или interrupt часто смягчает нежелательное речевое действие."
    },
    "prefer": {
      "word": "prefer",
      "title": "prefer + V-ing / to + V1",
      "left": {
        "label": "Предпочтение занятия",
        "meaning": "V-ing",
        "en": "I prefer walking.",
        "ru": "Я предпочитаю ходить пешком."
      },
      "right": {
        "label": "Предпочтение действия",
        "meaning": "to + V1",
        "en": "I prefer to walk.",
        "ru": "Я предпочитаю ходить пешком."
      },
      "note": "Prefer doing и prefer to do могут описывать одно предпочтение. Для сопоставления двух занятий модели сравнения требуют отдельного внимания."
    },
    "start": {
      "word": "start",
      "title": "start + V-ing / to + V1",
      "left": {
        "label": "Начало действия",
        "meaning": "V-ing",
        "en": "It started raining.",
        "ru": "Начался дождь."
      },
      "right": {
        "label": "Начало действия",
        "meaning": "to + V1",
        "en": "It started to rain.",
        "ru": "Начался дождь."
      },
      "note": "Start doing и start to do часто взаимозаменяемы. После уже имеющейся формы starting инфинитив нередко звучит естественнее повторного -ing."
    },
    "begin": {
      "word": "begin",
      "title": "begin + V-ing / to + V1",
      "left": {
        "label": "Начало действия",
        "meaning": "V-ing",
        "en": "She began crying.",
        "ru": "Она начала плакать."
      },
      "right": {
        "label": "Начало действия",
        "meaning": "to + V1",
        "en": "She began to cry.",
        "ru": "Она начала плакать."
      },
      "note": "Begin doing и begin to do часто сохраняют один смысл начала. Со stative-глаголом обычно естественно begin to understand."
    },
    "continue": {
      "word": "continue",
      "title": "continue + V-ing / to + V1",
      "left": {
        "label": "Продолжение процесса",
        "meaning": "V-ing",
        "en": "They continued working.",
        "ru": "Они продолжили работать."
      },
      "right": {
        "label": "Продолжение процесса",
        "meaning": "to + V1",
        "en": "They continued to work.",
        "ru": "Они продолжили работать."
      },
      "note": "Continue doing и continue to do часто описывают продолжение того же процесса. Тонкие различия контекста не делают одну форму универсально неправильной."
    },
    "need": {
      "word": "need",
      "title": "need + V-ing / to + V1",
      "left": {
        "label": "Действие нужно предмету",
        "meaning": "V-ing",
        "en": "The car needs washing.",
        "ru": "Машину нужно помыть."
      },
      "right": {
        "label": "Участнику нужно действовать",
        "meaning": "to + V1",
        "en": "I need to wash the car.",
        "ru": "Мне нужно помыть машину."
      },
      "note": "Need to do называет необходимое действие участника. Need doing может означать необходимость действия над подлежащим; в AmE чаще нейтрально need to be done."
    },
    "deserve": {
      "word": "deserve",
      "title": "deserve + V-ing / to + V1",
      "left": {
        "label": "Действие над предметом",
        "meaning": "V-ing",
        "en": "This book deserves reading.",
        "ru": "Эту книгу стоит прочитать."
      },
      "right": {
        "label": "Заслуженное действие участника",
        "meaning": "to + V1",
        "en": "She deserves to win.",
        "ru": "Она заслуживает победы."
      },
      "note": "Deserve to do оценивает, чего участник достоин. Deserve doing возможно с пассивным смыслом, но в нейтральном AmE часто яснее deserve to be done."
    }
  }
};
