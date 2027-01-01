/* Independent comparison view inside the existing Lexicon section. */
(()=>{'use strict';
const root=document.querySelector('[data-section="lexicon"]'),data=window.LexiconComparisonData;
if(!root||!Array.isArray(data)||!data.length||root.querySelector('#lxViewCompare'))return;
const cards=root.querySelector('#lxCardsView'),training=root.querySelector('#lxTrainView'),nav=root.querySelector('.lx-views');
if(!cards||!training||!nav)return;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s).toLowerCase().replace(/ё/g,'е').trim();
const themes=window.LexiconComparisonThemes||[],sourceGroups=new Map(JSON.parse(document.getElementById('lx-data').textContent).cats.map(c=>[c.n,c]));
const colors=[['#286887','#edf5f8'],['#9b4657','#fbf0f2'],['#377253','#eef6f0'],['#735095','#f5f0fa']];
let selected=data[0].id,query='',layout='all',theme=themes[0].id;
const parts = ['существительное','глагол','прилагательное','наречие'];
const byWord = new Map();
for (const [part, words] of [
  ['существительное','power strength force price cost value job work task taste flavor chance opportunity possibility ability skill talent time moment duration horror thriller crew team staff chaos disorder confusion board trade level floor story ground soil land history tale'],
  ['глагол','await waste start begin commence end finish complete accomplish achieve must should spend bother annoy distract win may might locate place spot'],
  ['прилагательное','high tall fast quick rapid big large huge small little tiny wide broad spacious sad upset depressed happy glad pleased terrifying entire whole full hard solid rigid'],
  ['наречие','maybe perhaps probably']
]) {
  for (const word of words.split(' ')) byWord.set(word,part);
}
function partOf(w) {
  if (['say no','go down on one\'s knees','make money','take for granted','jump to conclusions','put an end to'].includes(norm(w.word))) return 'глагольное выражение';
  const pos = w.pos || w.tags.find(tag=>parts.includes(tag)||tag.includes('глагол'));
  if (pos) return pos;
  if (['have to','used to','be used to','get used to','caused by'].includes(w.word)) return 'глагольная конструкция';
  if (['on time','in time'].includes(w.word)) return 'наречие времени';
  return byWord.get(norm(w.word)) || 'служебное слово или выражение';
}
const alternateContexts = {
  "cost": "перечисляете расходы на покупку",
  "flavor": "добавляете блюду особый вкус",
  "force": "кто-то действует под давлением",
  "issue": "организация официально выпускает документ",
  "might": "осторожно допускаете такую возможность",
  "mistake": "приняли одного человека за другого",
  "mistaken": "человек ошибается в своём суждении",
  "power": "устройство получает энергию от батареи или сети",
  "price": "устанавливаете цену товара",
  "sight": "удалось заметить объект вдали",
  "taste": "описываете, каким блюдо кажется на вкус",
  "upset": "событие нарушило душевное равновесие",
  "value": "дорожите человеком или качеством",
  "work": "говорите о выполнении работы",
  "besides": "добавляете ещё один довод",
  "fast": "подчёркиваете скорость действия",
  "though": "делаете оговорку в конце реплики",
  "wide": "подчёркиваете, насколько широко что-то раскрыто",
  "complete": "описываете полный набор без пропусков",
  "break": "делаете паузу в работе",
  "call-off": "речь об официальной отмене переговоров",
  "chat": "речь о непринуждённой беседе",
  "claim": "пересказываете заявление, требующее проверки",
  "damage": "оцениваете размер ущерба",
  "dropout": "называете человека, бросившего учёбу",
  "end": "указываете конечную точку",
  "fail": "по-разговорному оцениваете провал",
  "figure": "приводите числовой показатель",
  "finish": "описываете покрытие поверхности",
  "fix": "нужно назвать быстрое решение проблемы",
  "freak-out": "называете внезапный приступ паники",
  "glance": "хватило одного короткого взгляда",
  "guess": "ответ основан на догадке",
  "handle": "берётесь за ручку двери или чашки",
  "hope": "сохраняется надежда на успех",
  "hurry": "речь о спешке",
  "look": "речь о взгляде или осмотре",
  "minor": "человек ещё не достиг совершеннолетия",
  "offer": "называете конкретное предложение о работе или помощи",
  "overhaul": "нужен капитальный ремонт",
  "peer": "речь об одном из сверстников",
  "refuse": "официально называете бытовые отходы",
  "rent": "обсуждаете плату за жильё",
  "repair": "говорите о стоимости или результате ремонта",
  "request": "называете конкретную просьбу",
  "scare": "описываете краткий испуг",
  "shock": "новость стала потрясением",
  "start": "указываете момент начала",
  "state": "описываете состояние объекта",
  "stop": "обозначаете остановку на маршруте",
  "surprise": "произошло что-то неожиданное",
  "suspect": "человека подозревают в преступлении",
  "talk": "речь о разговоре или докладе",
  "total": "приводите итоговую сумму",
  "wait": "оцениваете длительность ожидания",
  "walk": "речь о прогулке пешком",
  "waste": "оцениваете расходы как ненужную трату",
  "worth": "оцениваете стоимость имущества",
  "forward": "описываете движение вперёд",
  "backward": "описываете взгляд назад",
  "upward": "показатель растёт",
  "downward": "линия идёт вниз",
  "inward": "движение направлено внутрь",
  "outward": "описываете внешнее проявление",
  "homeward": "речь об обратном пути домой",
  "northward": "описываете движение на север",
  "southward": "речь о миграции на юг",
  "eastward": "маршрут ведёт на восток",
  "westward": "территория расширяется на запад"
};
const usage={
 "figure out": [
  "figure out why",
  "выяснить причину"
 ],
 "run": [
  "run a business",
  "управлять предприятием"
 ],
 "initiate": [
  "initiate talks",
  "начать переговоры"
 ],
 "forward": [
  "move forward",
  "двигаться вперёд"
 ],
 "backward": [
  "a step backward",
  "шаг назад"
 ],
 "toward": [
  "walk toward the station",
  "идти к станции"
 ],
 "upward": [
  "an upward trend",
  "тенденция к росту"
 ],
 "downward": [
  "point downward",
  "показывать вниз"
 ],
 "inward": [
  "open inward",
  "открываться внутрь"
 ],
 "outward": [
  "face outward",
  "быть повёрнутым наружу"
 ],
 "homeward": [
  "head homeward",
  "направляться домой"
 ],
 "northward": [
  "move northward",
  "двигаться на север"
 ],
 "southward": [
  "fly southward",
  "лететь на юг"
 ],
 "eastward": [
  "travel eastward",
  "ехать на восток"
 ],
 "westward": [
  "stretch westward",
  "простираться на запад"
 ],
 "implore": [
  "implore someone to stay",
  "умолять кого-то остаться"
 ],
 "have to": [
  "don’t have to",
  "можно не делать"
 ],
 "must": [
  "must not",
  "запрещено"
 ],
 "may": [
  "may well happen",
  "вполне может произойти"
 ],
 "used to": [
  "used to live here",
  "раньше жить здесь"
 ],
 "get used to": [
  "get used to driving",
  "привыкнуть к вождению"
 ],
 "level": [
  "at street level",
  "на уровне улицы"
 ],
 "story": [
  "a three-story house",
  "трёхэтажный дом"
 ],
 "at": [
  "at the entrance",
  "у входа"
 ],
 "on": [
  "on the wall",
  "на стене"
 ],
 "in": [
  "in the room",
  "в комнате"
 ],
 "onto": [
  "step onto the stage",
  "выйти на сцену"
 ],
 "upon": [
  "upon arrival",
  "по прибытии"
 ],
 "locate": [
  "locate the source",
  "установить местонахождение источника"
 ],
 "place": [
  "place a vase on a shelf",
  "поставить вазу на полку"
 ],
 "spot": [
  "spot an error",
  "заметить ошибку"
 ],
 "ground": [
  "on the ground",
  "на земле"
 ],
 "soil": [
  "fertile soil",
  "плодородная почва"
 ],
 "land": [
  "a plot of land",
  "участок земли"
 ],
 "similar": [
  "similar to mine",
  "похожий на мой"
 ],
 "alike": [
  "look alike",
  "выглядеть похоже"
 ],
 "identical": [
  "identical to the original",
  "в точности как оригинал"
 ],
 "comparable": [
  "comparable in size",
  "сопоставимый по размеру"
 ],
 "equal": [
  "equal in value",
  "равный по стоимости"
 ],
 "probability": [
  "the probability of rain",
  "вероятность дождя"
 ],
 "likelihood": [
  "in all likelihood",
  "по всей вероятности"
 ],
 "type": [
  "a type of engine",
  "тип двигателя"
 ],
 "kind": [
  "a kind of fruit",
  "разновидность фрукта"
 ],
 "pair": [
  "a pair of shoes",
  "пара туфель"
 ],
 "couple": [
  "a couple of days",
  "пара дней"
 ],
 "duo": [
  "a comedy duo",
  "комедийный дуэт"
 ],
 "set off": [
  "set off at dawn",
  "отправиться на рассвете"
 ],
 "head out": [
  "head out for lunch",
  "выйти на обед"
 ],
 "get along with": [
  "get along with coworkers",
  "ладить с коллегами"
 ],
 "hit it off with": [
  "hit it off with a neighbor",
  "сразу найти общий язык с соседом"
 ],
 "befriend": [
  "befriend a newcomer",
  "подружиться с новичком"
 ],
 "be friends with": [
  "be friends with both",
  "дружить с обоими"
 ],
 "team up with": [
  "team up with a colleague",
  "объединить усилия с коллегой"
 ],
 "ally with": [
  "ally with a rival",
  "заключить союз с соперником"
 ],
 "offer": [
  "a job offer",
  "предложение о работе"
 ],
 "following": [
  "the following day",
  "на следующий день"
 ],
 "coming": [
  "this coming Friday",
  "в ближайшую пятницу"
 ],
 "reload": [
  "reload the page",
  "заново загрузить страницу"
 ],
 "reboot": [
  "reboot the server",
  "перезапустить сервер"
 ],
 "restore": [
  "restore a backup",
  "восстановить данные из копии"
 ],
 "touch": [
  "a light touch",
  "лёгкое прикосновение"
 ],
 "contact": [
  "make contact with",
  "связаться с кем-либо"
 ],
 "connect": [
  "connect to Wi-Fi",
  "подключиться к Wi-Fi"
 ],
 "tap": [
  "tap the screen",
  "коснуться экрана"
 ],
 "man": [
  "one man",
  "один мужчина"
 ],
 "men": [
  "two men",
  "двое мужчин"
 ],
 "woman": [
  "a young woman",
  "молодая женщина"
 ],
 "child": [
  "an only child",
  "единственный ребёнок в семье"
 ],
 "children": [
  "young children",
  "маленькие дети"
 ],
 "person": [
  "in person",
  "лично"
 ],
 "human": [
  "a human being",
  "человек"
 ],
 "humans": [
  "humans and animals",
  "люди и животные"
 ],
 "guy": [
  "a friendly guy",
  "приветливый парень"
 ],
 "dude": [
  "hey, dude",
  "привет, приятель"
 ],
 "girl": [
  "a teenage girl",
  "девочка-подросток"
 ],
 "gal": [
  "a local gal",
  "местная девушка"
 ],
 "nice guy": [
  "a really nice guy",
  "очень приятный парень"
 ],
 "resume": [
  "resume work",
  "возобновить работу"
 ],
 "go on": [
  "go on talking",
  "продолжать говорить"
 ],
 "carry on": [
  "carry on with the task",
  "продолжить выполнение задания"
 ],
 "keep going": [
  "keep going despite setbacks",
  "продолжать несмотря на неудачи"
 ],
 "magnificent": [
  "a magnificent building",
  "величественное здание"
 ],
 "amazing": [
  "an amazing discovery",
  "удивительное открытие"
 ],
 "stunning": [
  "a stunning view",
  "потрясающий вид"
 ],
 "incredible": [
  "an incredible story",
  "невероятная история"
 ],
 "striking": [
  "a striking resemblance",
  "поразительное сходство"
 ],
 "fabulous": [
  "a fabulous evening",
  "великолепный вечер"
 ],
 "spectacular": [
  "a spectacular display",
  "зрелищное представление"
 ],
 "arise": [
  "if a problem arises",
  "если возникнет проблема"
 ],
 "occur": [
  "an accident occurred",
  "произошёл несчастный случай"
 ],
 "appear": [
  "appear on screen",
  "появиться на экране"
 ],
 "emerge": [
  "new facts emerged",
  "выяснились новые факты"
 ],
 "originate": [
  "originate in Italy",
  "брать начало в Италии"
 ],
 "origin": [
  "of unknown origin",
  "неизвестного происхождения"
 ],
 "happen": [
  "what happened to him",
  "что с ним случилось"
 ],
 "take place": [
  "take place in June",
  "состояться в июне"
 ],
 "come about": [
  "how did it come about",
  "как это произошло"
 ],
 "unfold": [
  "as events unfold",
  "по мере развития событий"
 ],
 "turn out": [
  "turn out to be true",
  "оказаться правдой"
 ],
 "have": [
  "have a car",
  "иметь машину"
 ],
 "own": [
  "own a house",
  "владеть домом"
 ],
 "possess": [
  "possess rare skills",
  "обладать редкими навыками"
 ],
 "belong to": [
  "belong to a friend",
  "принадлежать другу"
 ],
 "contain": [
  "contain sugar",
  "содержать сахар"
 ],
 "include": [
  "include breakfast",
  "включать завтрак"
 ],
 "past simple": [
  "I called at six",
  "я позвонил в шесть"
 ],
 "past continuous": [
  "I was driving at six",
  "в шесть я был за рулём"
 ],
 "past perfect": [
  "I had left by six",
  "к шести я уже ушёл"
 ],
 "past perfect continuous": [
  "I had been waiting for an hour",
  "к тому моменту я ждал уже час"
 ],
 "would": [
  "we would often walk there",
  "мы часто ходили туда пешком"
 ],
 "look for": [
  "look for a key",
  "искать ключ"
 ],
 "search": [
  "search the room",
  "обыскать комнату"
 ],
 "seek": [
  "seek advice",
  "обратиться за советом"
 ],
 "explore": [
  "explore the options",
  "изучить варианты"
 ],
 "look up": [
  "look up a word",
  "найти слово в словаре"
 ],
 "find": [
  "find the answer",
  "найти ответ"
 ],
 "jump": [
  "jump over a fence",
  "перепрыгнуть через забор"
 ],
 "hop": [
  "hop on one foot",
  "прыгать на одной ноге"
 ],
 "spring": [
  "spring to your feet",
  "вскочить на ноги"
 ],
 "leap": [
  "leap across a gap",
  "перепрыгнуть через расселину"
 ],
 "skip": [
  "skip down the street",
  "идти по улице вприпрыжку"
 ],
 "bounce": [
  "bounce off the wall",
  "отскочить от стены"
 ],
 "gentleman": [
  "the gentleman in blue",
  "господин в синем"
 ],
 "boy": [
  "a school-age boy",
  "мальчик школьного возраста"
 ],
 "lady": [
  "the lady at the desk",
  "женщина за стойкой"
 ],
 "ma’am": [
  "yes, ma’am",
  "да, мэм"
 ],
 "come": [
  "come here",
  "подойти сюда"
 ],
 "get to": [
  "get to work",
  "добраться до работы"
 ],
 "reach": [
  "reach the airport",
  "добраться до аэропорта"
 ],
 "show up": [
  "show up late",
  "явиться с опозданием"
 ],
 "get in": [
  "what time did you get in",
  "во сколько ты приехал"
 ],
 "study": [
  "study medicine",
  "изучать медицину"
 ],
 "learn": [
  "learn to swim",
  "научиться плавать"
 ],
 "memorize": [
  "memorize a poem",
  "выучить стихотворение наизусть"
 ],
 "teach": [
  "teach someone to read",
  "научить кого-то читать"
 ],
 "train": [
  "train for a race",
  "готовиться к забегу"
 ],
 "tutor": [
  "tutor a student in math",
  "заниматься с учеником математикой"
 ],
 "notice": [
  "notice a change",
  "заметить перемену"
 ],
 "detect": [
  "detect a leak",
  "обнаружить утечку"
 ],
 "realize": [
  "realize a mistake",
  "осознать ошибку"
 ],
 "point out": [
  "point out a mistake",
  "указать на ошибку"
 ],
 "remark": [
  "remark on the weather",
  "высказаться о погоде"
 ],
 "thing": [
  "one more thing",
  "ещё одна вещь"
 ],
 "stuff": [
  "all my stuff",
  "все мои вещи"
 ],
 "item": [
  "an item of clothing",
  "предмет одежды"
 ],
 "belongings": [
  "personal belongings",
  "личные вещи"
 ],
 "junk": [
  "a pile of junk",
  "куча хлама"
 ],
 "clutter": [
  "clear the clutter",
  "разобрать завалы"
 ],
 "light": [
  "light a candle",
  "зажечь свечу"
 ],
 "light up": [
  "light up the room",
  "осветить комнату"
 ],
 "illuminate": [
  "illuminate a path",
  "осветить дорожку"
 ],
 "highlight": [
  "highlight a detail",
  "подчеркнуть деталь"
 ],
 "shine": [
  "shine a flashlight",
  "посветить фонариком"
 ],
 "remove": [
  "remove a stain",
  "вывести пятно"
 ],
 "delete": [
  "delete a message",
  "удалить сообщение"
 ],
 "erase": [
  "erase a pencil mark",
  "стереть след карандаша"
 ],
 "clear": [
  "clear the table",
  "убрать со стола"
 ],
 "wipe": [
  "wipe the screen",
  "протереть экран"
 ],
 "predict": [
  "predict the winner",
  "предсказать победителя"
 ],
 "forecast": [
  "forecast sales",
  "прогнозировать продажи"
 ],
 "foresee": [
  "foresee problems",
  "предвидеть трудности"
 ],
 "anticipate": [
  "anticipate a delay",
  "заранее учесть возможную задержку"
 ],
 "expect": [
  "expect a reply",
  "ожидать ответа"
 ],
 "foreshadow": [
  "foreshadow a tragedy",
  "предвещать трагедию"
 ],
 "foretell": [
  "foretell the future",
  "предсказывать будущее"
 ],
 "forebode": [
  "forebode disaster",
  "предвещать беду"
 ],
 "redo": [
  "redo the work",
  "переделать работу"
 ],
 "remake": [
  "remake a film",
  "снять фильм заново"
 ],
 "revise": [
  "revise a draft",
  "внести правки в черновик"
 ],
 "rework": [
  "rework the ending",
  "переработать концовку"
 ],
 "remaster": [
  "remaster a recording",
  "заново обработать запись"
 ],
 "throw": [
  "throw a ball",
  "бросить мяч"
 ],
 "toss": [
  "toss a coin",
  "подбросить монету"
 ],
 "pitch": [
  "pitch a baseball",
  "подать бейсбольный мяч"
 ],
 "hurl": [
  "hurl a rock",
  "с силой швырнуть камень"
 ],
 "catch": [
  "catch a ball",
  "поймать мяч"
 ],
 "clean": [
  "clean hands",
  "чистые руки"
 ],
 "pure": [
  "pure water",
  "вода без примесей"
 ],
 "spotless": [
  "a spotless kitchen",
  "безупречно чистая кухня"
 ],
 "sheer": [
  "sheer luck",
  "чистое везение"
 ],
 "variety": [
  "a variety of options",
  "разнообразие вариантов"
 ],
 "diversity": [
  "cultural diversity",
  "культурное многообразие"
 ],
 "range": [
  "a wide range of prices",
  "широкий диапазон цен"
 ],
 "assortment": [
  "an assortment of chocolates",
  "набор разных шоколадных конфет"
 ],
 "get": [
  "get a ticket",
  "достать билет"
 ],
 "receive": [
  "receive a letter",
  "получить письмо"
 ],
 "obtain": [
  "obtain permission",
  "получить разрешение"
 ],
 "acquire": [
  "acquire experience",
  "приобрести опыт"
 ],
 "gain": [
  "gain confidence",
  "обрести уверенность"
 ],
 "secure": [
  "secure funding",
  "добиться финансирования"
 ],
 "conversation": [
  "have a conversation",
  "поговорить"
 ],
 "discussion": [
  "a discussion about costs",
  "обсуждение затрат"
 ],
 "debate": [
  "a public debate",
  "публичные дебаты"
 ],
 "dispute": [
  "a legal dispute",
  "судебный спор"
 ],
 "controversy": [
  "cause controversy",
  "вызвать полемику"
 ],
 "discourse": [
  "political discourse",
  "политический дискурс"
 ],
 "describe": [
  "describe a person",
  "описать человека"
 ],
 "picture": [
  "picture the scene",
  "представить себе сцену"
 ],
 "depict": [
  "depict a battle",
  "изобразить сражение"
 ],
 "portray": [
  "portray a hero",
  "сыграть героя"
 ],
 "feature": [
  "feature a guest",
  "представить приглашённого участника"
 ],
 "hip": [
  "a hip joint",
  "тазобедренный сустав"
 ],
 "thigh": [
  "a thigh muscle",
  "мышца бедра"
 ],
 "step": [
  "the top step",
  "верхняя ступенька"
 ],
 "stairs": [
  "climb the stairs",
  "подняться по лестнице"
 ],
 "staircase": [
  "a spiral staircase",
  "винтовая лестница"
 ],
 "flight of stairs": [
  "one flight of stairs",
  "один лестничный пролёт"
 ],
 "ladder": [
  "climb a ladder",
  "подняться по приставной лестнице"
 ],
 "stepladder": [
  "a folding stepladder",
  "складная стремянка"
 ],
 "wage": [
  "an hourly wage",
  "почасовая оплата"
 ],
 "salary": [
  "an annual salary",
  "годовой оклад"
 ],
 "income": [
  "household income",
  "доход семьи"
 ],
 "earn": [
  "earn a living",
  "зарабатывать на жизнь"
 ],
 "yield": [
  "bond yield",
  "доходность облигации"
 ],
 "return": [
  "return on investment",
  "отдача от инвестиций"
 ],
 "collect": [
  "collect stamps",
  "коллекционировать марки"
 ],
 "gather": [
  "gather evidence",
  "собирать доказательства"
 ],
 "compile": [
  "compile a list",
  "составить список"
 ],
 "accumulate": [
  "accumulate dust",
  "накапливать пыль"
 ],
 "amass": [
  "amass a fortune",
  "сколотить состояние"
 ],
 "feel": [
  "feel pain",
  "чувствовать боль"
 ],
 "sense": [
  "sense danger",
  "чуять опасность"
 ],
 "perceive": [
  "perceive a difference",
  "уловить различие"
 ],
 "answer": [
  "answer a question",
  "ответить на вопрос"
 ],
 "reply": [
  "reply to an email",
  "ответить на письмо"
 ],
 "respond": [
  "respond to criticism",
  "ответить на критику"
 ],
 "response": [
  "a quick response",
  "быстрый ответ"
 ],
 "retort": [
  "a sharp retort",
  "резкая отповедь"
 ],
 "result": [
  "test results",
  "результаты теста"
 ],
 "outcome": [
  "the outcome of a vote",
  "итог голосования"
 ],
 "effect": [
  "a side effect",
  "побочный эффект"
 ],
 "consequence": [
  "a direct consequence",
  "прямое следствие"
 ],
 "aftermath": [
  "in the aftermath of a storm",
  "после разрушительной бури"
 ],
 "weapon": [
  "a weapon of choice",
  "предпочитаемое оружие"
 ],
 "arms": [
  "lay down arms",
  "сложить оружие"
 ],
 "firearm": [
  "carry a firearm",
  "носить огнестрельное оружие"
 ],
 "arsenal": [
  "an arsenal of weapons",
  "арсенал оружия"
 ],
 "close": [
  "close to home",
  "близко к дому"
 ],
 "near": [
  "near the river",
  "у реки"
 ],
 "nearby": [
  "a nearby café",
  "кафе неподалёку"
 ],
 "next to": [
  "sit next to me",
  "сесть рядом со мной"
 ],
 "beside": [
  "stand beside the door",
  "стоять у самой двери"
 ],
 "recruit": [
  "recruit volunteers",
  "привлечь добровольцев"
 ],
 "hire": [
  "hire a driver",
  "нанять водителя"
 ],
 "employ": [
  "employ fifty people",
  "давать работу пятидесяти людям"
 ],
 "take on": [
  "take on new staff",
  "принять новых сотрудников"
 ],
 "retain": [
  "retain a lawyer",
  "нанять адвоката для представления интересов"
 ],
 "between": [
  "between the two houses",
  "между двумя домами"
 ],
 "among": [
  "among friends",
  "среди друзей"
 ],
 "amid": [
  "amid the chaos",
  "посреди хаоса"
 ],
 "amidst": [
  "amidst loud applause",
  "под громкие аплодисменты"
 ],
 "affect": [
  "affect the outcome",
  "повлиять на результат"
 ],
 "influence": [
  "influence a decision",
  "повлиять на решение"
 ],
 "impact": [
  "an impact on health",
  "влияние на здоровье"
 ],
 "shape": [
  "shape public opinion",
  "формировать общественное мнение"
 ],
 "alter": [
  "alter the plan",
  "изменить план"
 ],
 "sway": [
  "sway voters",
  "склонить избирателей на свою сторону"
 ],
 "drive": [
  "drive growth",
  "стимулировать рост"
 ],
 "convince": [
  "convince someone that it works",
  "убедить кого-то в том, что это работает"
 ],
 "persuade": [
  "persuade someone to try",
  "уговорить кого-то попробовать"
 ],
 "win over": [
  "win over the audience",
  "завоевать расположение публики"
 ],
 "talk into": [
  "talk someone into going",
  "уговорить кого-то поехать"
 ],
 "bring around": [
  "bring someone around to an idea",
  "склонить кого-то к мысли"
 ],
 "assure": [
  "assure someone that it is safe",
  "заверить кого-то в безопасности"
 ],
 "ensure": [
  "ensure safety",
  "обеспечить безопасность"
 ],
 "issue a guarantee": [
  "issue a written guarantee",
  "выдать письменную гарантию"
 ],
 "tired": [
  "tired after work",
  "уставший после работы"
 ],
 "weary": [
  "weary of waiting",
  "утомлённый ожиданием"
 ],
 "worn out": [
  "worn out after a long shift",
  "измотанный после долгой смены"
 ],
 "exhausted": [
  "too exhausted to move",
  "настолько измотанный, что нет сил двигаться"
 ],
 "drained": [
  "emotionally drained",
  "эмоционально опустошённый"
 ],
 "beat": [
  "I’m beat",
  "я выжат как лимон"
 ],
 "smart": [
  "a smart decision",
  "умное решение"
 ],
 "sharp": [
  "a sharp mind",
  "острый ум"
 ],
 "savvy": [
  "tech-savvy",
  "хорошо разбирающийся в технике"
 ],
 "clever": [
  "a clever trick",
  "хитрый приём"
 ],
 "bright": [
  "a bright student",
  "способный ученик"
 ],
 "intelligent": [
  "an intelligent question",
  "умный вопрос"
 ],
 "predator": [
  "an apex predator",
  "высший хищник"
 ],
 "carnivore": [
  "a strict carnivore",
  "строго плотоядное животное"
 ],
 "hunter": [
  "a skilled hunter",
  "умелый охотник"
 ],
 "huntress": [
  "a legendary huntress",
  "легендарная охотница"
 ],
 "vixen": [
  "a red fox vixen",
  "самка рыжей лисицы"
 ],
 "wolf": [
  "a pack of wolves",
  "стая волков"
 ],
 "position": [
  "a seated position",
  "сидячее положение"
 ],
 "pose": [
  "strike a pose",
  "принять позу"
 ],
 "posture": [
  "good posture",
  "правильная осанка"
 ],
 "stance": [
  "a boxing stance",
  "боксёрская стойка"
 ],
 "post": [
  "leave your post",
  "покинуть свой пост"
 ]
};
function explain(w){
  const detail=w.feature.replace('suggest that…','suggest that + придаточное предложение.').split(/(?=(?:Выберите|Выбирайте|Используйте)\s)/u)[0].trim();
  const hint=usage[norm(w.word)];
  const lines=[...new Set(detail.split(/(?<=[.!?])\s+/).filter(Boolean))];
  if(lines.length<2){
    if(hint)lines.push('В сочетании «'+hint[0]+'» это означает «'+hint[1]+'».');
    else lines.push('В примере «'+w.en.replace(/[.?!]$/,'')+'» слово передаёт значение «'+w.meaning+'».');
  }
  w.nuance=lines.slice(0,3).join(' ');
  w.advice=w.context?'Выберите '+w.word+', если '+w.context+'.':'';
  return w;
}
for(const group of data){
  for(const word of [...group.columns,...(group.choices||[])]){
    word.pos=partOf(word);
    explain(word);
  }
}
const chosenParts = new Map();
const partGroups = new Map();
function speechPart(label) {
  return parts.find(name => label.split(';')[0].includes(name));
}
function readings(group) {
  if (partGroups.has(group.id)) return partGroups.get(group.id);
  const words = group.choices || group.columns;
  const source = sourceGroups.get(group.sourceGroup);
  const result = new Map();
  for (const name of parts) {
    const rows = new Map();
    for (const word of words) {
      const key = norm(word.word);
      if (speechPart(word.pos) === name) {
        rows.set(key,word);
        continue;
      }
      const sense = source?.senses.find(s =>
        speechPart(s.pos) === name && norm(sourceUnits[s.u].w) === key);
      if (!sense || rows.has(key)) continue;
      const spelling={'call off':'call-off','drop out':'dropout','freak out':'freak-out'};
      const form=name==='существительное' ? spelling[key]||word.word :
        name==='прилагательное' ? (key==='mistake'?'mistaken':word.word.split(' / ')[0]) : word.word;
      rows.set(key,explain({
        word:form, context:alternateContexts[norm(form)], pos:sense.pos, meaning:sense.ru, en:sense.en, ru:sense.tr,
        feature:sense.note,
        tags:[name,sense.gov], enRanges:[], ruRanges:[]
      }));
    }
    if (rows.size) result.set(name,[...rows.values()]);
  }
  partGroups.set(group.id,result);
  return result;
}
function partButtons(group) {
  const available=readings(group);
  if (available.size<2) return '';
  const current=chosenParts.get(group.id)||'';
  return '<div class="lxc-word-options" role="group" aria-label="Часть речи в этой группе">'+
    [...available.keys(),''].map(name=>'<button type="button" data-lxc-part="'+name+
      '" aria-pressed="'+(current===name)+'">'+(name?name[0].toUpperCase()+name.slice(1):'Все части речи')+'</button>').join('')+'</div>';
}
function filteredGroup(group) {
  if (!group) return null;
  const words=readings(group).get(chosenParts.get(group.id));
  if (!words) return group;
  return {...group, columns:words.slice(0,4), choices:words.length>4?words:null};
}
function selectionKey(group) {
  return group.id+'/'+(chosenParts.get(group.id)||'');
}
const selections=new Map();
function wordKey(w){return w.choiceKey||norm(w.word);}
function selectedComparison(base){
 const keys=selections.get(selectionKey(base));if(!keys)return base;
 const columns=keys.map(k=>base.choices.find(w=>wordKey(w)===k)).filter(Boolean);
 const same=keys.length===base.columns.length&&keys.every(k=>base.columns.some(w=>wordKey(w)===k));
 if(same)return {...base,columns};
 const selectedWords=new Set(columns.map(w=>norm(w.word)));
 const relevant=(base.selectionRules||[]).filter(r=>r.words.every(w=>selectedWords.has(norm(w))));
 const join=kind=>relevant.filter(r=>r.kind===kind).map(r=>r.words.join(' / ')+' — '+r.context+': '+r.text).join(' ');
 if (!base.selectionRules?.length) return {...base,columns,title:columns.map(w=>w.word).join(' / ')};
 const overview=columns.map(w=>w.word+' — '+w.feature.split(/\s+(?=(?:Выберите|Выбирайте|Используйте)(?:\s|$))/u)[0]).join(' ');
 const interchangeable=join('inter') || base.interchangeable;
 const notInterchangeable=join('non') || base.notInterchangeable;
 return {...base,columns,title:columns.map(w=>w.word).join(' / '),overview,interchangeable,notInterchangeable};
}
function selector(base,c){if(!base.choices)return '';const keys=c.columns.map(wordKey);return '<section class="lxc-word-selector" aria-label="Слова исходной группы"><h5>Выберите слова для сравнения</h5><p>От 2 до 4 слов · особенности каждого слова постоянны</p><div class="lxc-word-options">'+base.choices.map(w=>'<button type="button" data-lxc-word="'+esc(wordKey(w))+'" aria-pressed="'+keys.includes(wordKey(w))+'">'+esc(w.word)+(w.choiceKey?' · '+esc(w.pos):'')+'</button>').join('')+'</div><p class="lxc-selection-status" role="status" aria-live="polite">Выбрано: '+keys.length+' из 4</p></section>';}

const button=document.createElement('button');button.type='button';button.id='lxViewCompare';button.className='lx-btn';button.textContent='Сравнение';button.setAttribute('aria-pressed','false');button.setAttribute('aria-controls','lxCompareView');nav.insertBefore(button,root.querySelector('#lxViewTrain'));
const panel=document.createElement('div');panel.id='lxCompareView';panel.hidden=true;panel.innerHTML='<header class="lxc-heading"><h4>Сравнение</h4><p>Выберите слова: сопоставьте смысл, употребление и примеры.</p></header><label class="lxc-search" for="lxc-search">Поиск сравнения<input id="lxc-search" type="search" autocomplete="off" placeholder="Например: work, возможность, on time"></label><nav class="lxc-layout" role="tablist" aria-label="Вид тематических групп"><button type="button" role="tab" id="lxc-layout-all" data-lxc-layout="all" aria-selected="true" aria-controls="lxc-picker">Все пять тем</button><button type="button" role="tab" id="lxc-layout-theme" data-lxc-layout="theme" aria-selected="false" aria-controls="lxc-picker" tabindex="-1">По одной теме</button></nav><div class="lxc-theme-buttons" role="group" aria-label="Тема сравнений" hidden></div><p class="lxc-count" role="status" aria-live="polite"></p><div id="lxc-picker" class="lxc-picker" role="group" aria-label="Выберите сравнение"></div><section id="lxc-detail" class="lxc-detail" aria-labelledby="lxc-title"></section>';
cards.after(panel);
const picker=panel.querySelector('#lxc-picker'),detail=panel.querySelector('#lxc-detail'),count=panel.querySelector('.lxc-count');
const naming=document.createElement('select');
naming.setAttribute('aria-label','Подписи сравнений');
naming.innerHTML='<option value="words">Слова сравнения</option><option value="topics">Названия сравнений</option>';
panel.querySelector('.lxc-search').after(naming);
naming.onchange=()=>renderPicker();
const density=document.createElement('label');
density.className='lxc-density';
density.innerHTML='Кнопок в ряд <select aria-label="Кнопок в ряду темы"><option>2</option><option selected>3</option></select>';
naming.after(density);
const cols=density.querySelector('select');
try{if(localStorage.getItem('lx-width')==='2')cols.value='2'}catch{}
function sizePicker(){
 picker.style.setProperty('--lxc-items',cols.value);
 try{localStorage.setItem('lx-width',cols.value)}catch{}
}
cols.onchange=sizePicker;
sizePicker();
const indexes=new Map(data.map(c=>[c.id,norm([c.title,c.sourceTitle,c.summary,...(c.choices||c.columns).flatMap(w=>[w.word,w.meaning,w.en,w.ru,w.feature,...w.tags])].join(' '))]));
function matching(){const phrase=norm(query),tokens=phrase.split(/\s+/).filter(Boolean);const score=c=>norm(c.title).includes(phrase)?0:c.columns.some(w=>norm(w.meaning).includes(phrase))?1:indexes.get(c.id).includes(phrase)?2:3;return data.filter(c=>tokens.every(t=>indexes.get(c.id).includes(t))).sort((a,b)=>score(a)-score(b));}
function marked(text,ranges){let out='',at=0;for(const [start,end] of [...ranges].sort((a,b)=>a[0]-b[0])){if(start<at||start<0||end>text.length||end<=start)continue;out+=esc(text.slice(at,start))+'<span class="lxc-highlight">'+esc(text.slice(start,end))+'</span>';at=end;}return out+esc(text.slice(at));}
function summary(c,text=c.summary,preferred=-1){const terms=c.columns.map((w,i)=>({text:w.word,color:colors[preferred>=0&&norm(c.columns[preferred].word)===norm(w.word)?preferred:i][0]})).filter((w,i,all)=>all.findIndex(v=>norm(v.text)===norm(w.text))===i).sort((a,b)=>b.text.length-a.text.length);let out='',at=0;const pattern=new RegExp('(?<![A-Za-z])('+terms.map(w=>w.text.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')(?![A-Za-z])','gi');for(const m of text.matchAll(pattern)){const word=terms.find(w=>norm(w.text)===norm(m[0]));out+=esc(text.slice(at,m.index))+'<span class="lxc-summary-word" style="color:'+word.color+'">'+esc(m[0])+'</span>';at=m.index+m[0].length;}return out+esc(text.slice(at));}
const sourceUnits = JSON.parse(document.getElementById('lx-data').textContent).units;
const passageColors = [...colors.map(([ink]) => ink), '#85541c', '#376470', '#804563', '#4b6024', '#69482b'];
const stories=JSON.parse(document.getElementById('lx-stories').textContent);
function passage(base,current) {
  const story=base.standalonePassage ? null : stories[base.sourceGroup];
  const extension=base.extraSource?stories[base.extraSource]:base.extension;
  const keys=new Map();
  const palette=[...passageColors,'#a1361c','#306a98','#684fb6','#ad285a','#595b16','#095c52'];
  const canonical=text=>norm(text).split(' / ')[0];
  const used=new Set();
  const segments=lang=>[...(story?.[lang]||[]),...(extension?.[lang]||[])];
  for(const {u} of segments('en')){
    if(!u||keys.has(u))continue;
    const label=canonical(base.sourceGroup && sourceUnits[u]?.w || u);
    const i=current.columns.findIndex(w=>canonical(w.word)===label);
    if(i>=0&&!used.has(i)){keys.set(u,i);used.add(i);}
  }
  function render({text,u}){
    if(!u)return esc(text.replace(/\s+/gu,' '));
    if(!keys.has(u)){
      const i=palette.findIndex((_,index)=>!used.has(index));
      keys.set(u,i);used.add(i);
    }
    return '<strong data-term="'+esc(u)+'" style="color:'+palette[keys.get(u)]+'">'+esc(text)+'</strong>';
  }
  return '<section class="lxc-passage-panel" hidden aria-label="Общий текст" tabindex="-1"><div class="lxc-passage-grid">'+
    [['en','English'],['ru','Русский перевод']].map(([lang,label])=>
      '<section class="lxc-passage-language" lang="'+lang+'"><h5>'+label+'</h5><p lang="'+lang+'">'+
      [story,extension].filter(Boolean).map(block=>block[lang].map(render).join('')).join(' ')+'</p></section>'
    ).join('')+'</div></section>';
}
function breakdown(c,model){
 return '<h5>Итог сравнения</h5><p>'+summary(c,model.overview)+'</p><p><b>Взаимозаменяемость.</b> '+summary(c,model.interchangeable)+'</p><p><b>Невзаимозаменяемость.</b> '+summary(c,model.notInterchangeable)+'</p>';
}
const sentence=t=>t.trim().replace(/[.?!]+$/,'')+'.';
const pairNotes=[
 ['assume','presume','I assume you know и I presume you know выражают ожидание, что собеседник уже в курсе. Второй вариант звучит формальнее и часто подразумевает основания для вывода.','В задаче Assume x is positive вводит условие. Presume звучало бы так, будто положительное значение уже вероятно по имеющимся данным.'],
 ['expect','count on','I expect her to come и I count on her coming допускают перевод «Я рассчитываю, что она придёт». Во втором случае её приход важен для моих планов.','После expect можно поставить дополнение и инфинитив. После count on в таком примере нужна форма с -ing.'],
 ['guess','suppose','I guess so и I suppose so передают неуверенное согласие. Первый вариант особенно привычен в разговорном американском английском.','В Guess my age нужно угадать число. Suppose my age не подходит для такой просьбы.'],
 ['presume','suspect','I presume he left и I suspect he left передают предположение об уходе. Во втором случае слышится догадка по косвенным признакам.','В юридическом контексте presume innocence означает исходить из невиновности. Suspect не выражает такой принцип.'],
 ['figure out','guess','Оба глагола можно употребить с the answer, если важно лишь получить ответ. Способ поиска при этом меняется.','Guess the answer предлагает угадать ответ, а figure out the answer предполагает, что до него нужно додуматься.'],
 ['figure out','suspect','Оба выражения сочетаются с that и вводят версию событий. Степень уверенности при замене меняется.','I suspect that he lied передаёт подозрение. I figured out that he lied означает, что говорящий уже разобрался в ситуации.'],
 ['think','figure','I think we have time и I figure we have time передают мнение о запасе времени. Второй вариант звучит как разговорная оценка обстоятельств.','В Think about it речь о процессе обдумывания. Figure about it для такой просьбы не подходит.']
];
function localAnalysis(c,base){
 const selected=c.columns,has=word=>selected.some(w=>norm(w.word)===norm(word));
 const omitted=(base.choices||base.columns).filter(w=>!has(w.word));
 const allowed=text=>!omitted.some(w=>new RegExp('(?<![a-z])'+w.word.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![a-z])','i').test(text));
 const rules=(base.selectionRules||[]).filter(rule=>rule.words.every(has)&&allowed(rule.text));
 const useRule=(kind,text)=>{
  const matches=pairNotes.filter(([a,b])=>has(a)&&has(b));
  if(matches.length)return matches.slice(0,2).map(row=>row[kind==='inter'?2:3]).join(' ');
  const choices=rules.filter(r=>r.kind===kind).map(r=>r.words.join(' / ')+' — '+r.text);
  if(choices.length)return choices.slice(0,2).join(' ');
  return (text||'').split(/(?<=[.!?])\s+/).filter(t=>allowed(t)&&selected.some(w=>norm(t).includes(norm(w.word)))).join(' ');
 };
 const examples=selected.map(w=>usage[norm(w.word)]?.[0]||w.en).map(t=>'«'+t.replace(/[.!?]$/,'')+'»');
 const gloss=w=>w.meaning.split(/[;(]/)[0].trim();
 const distinctions=selected.map(w=>sentence(w.word+' — '+(w.context?'когда '+w.context:gloss(w)))).join(' ');
 const samePart=new Set(selected.map(w=>w.pos)).size===1;
 const shared=selected.filter(w=>selected.some(o=>w!==o&&norm(gloss(w))===norm(gloss(o))));
 let inter=useRule('inter',base.interchangeable);
 if(!inter)inter=shared.length?'Общий перевод «'+gloss(shared[0])+'» есть у '+shared.filter(w=>gloss(w)===gloss(shared[0])).map(w=>w.word).join(' и ')+'. Проверьте оттенок в конкретной фразе.':samePart?'Прямая замена в этих примерах не подтверждена. Сопоставьте смысл сочетаний '+examples.join(', ')+'.':'Среди выбранных слов есть разные части речи. Для передачи одной мысли может понадобиться перестроить предложение.';
 const limits=useRule('non',base.notInterchangeable);
 const patterns=selected.map((w,i)=>examples[i]+' — '+(usage[norm(w.word)]?.[1]||w.ru).replace(/[.!?]$/,'')).join('; ');
 return {overview:distinctions,interchangeable:inter,notInterchangeable:(limits?limits+' ':'')+'При замене обратите внимание, что именно названо в каждой фразе. '+patterns+'.'};
}
function conclusion(c){
 const base=data.find(g=>g.id===c.id);
 const full=base.choices||base.columns;
 const allWords=full.map(w=>esc(w.word)+' — '+esc(w.meaning)).join(' · ');
 return '<div class="lxc-selected-result" aria-live="polite">'+breakdown(c,localAnalysis(c,base))+'</div>'+
 '<details class="lxc-whole" '+(!navigator.onLine?'open':'')+'><summary>Справка по всей группе · '+full.length+'</summary><p>'+allWords+'</p>'+breakdown(base,base)+'</details>';
}
let pending;
const reports=new Map();
async function requestAnalysis(c){
 pending?.abort();
 const endpoint=window.LexiconGeneratorConfig?.endpoint;
 if(!endpoint||!navigator.onLine||!panel.isConnected)return;
 const target=detail.querySelector('.lxc-selected-result');
 const words=c.columns.map(({word,meaning,pos,en,ru})=>({word,meaning,pos,en,ru}));
 const body=JSON.stringify({words});
 const controller=pending=new AbortController();
 const timeout=setTimeout(()=>controller.abort(),20000);
 try{
  let report=reports.get(body);
  if(!report){
   const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body,signal:controller.signal});
   if(!response.ok)throw Error('offline');
   report=await response.json();
   if(!['overview','interchangeable','notInterchangeable'].every(k=>typeof report[k]==='string'&&report[k].trim()))throw Error('bad response');
   reports.set(body,report);
  }
  if(target.isConnected&&!controller.signal.aborted)target.innerHTML=breakdown(c,report);
 }catch{if(target.isConnected)target.nextElementSibling.open=true}
 finally{clearTimeout(timeout)}
}
function pronunciation(word){
 return '<button class="lxc-speak" type="button" data-lxc-speak="'+esc(word)+'" aria-label="Озвучить '+esc(word)+', женский голос">🔊</button>';
}
function speak(word){window.EnglishVoice.say(word)}

// The chain always describes the whole group, even when only two columns are selected.
function meaningChain(group, inline=false) {
  const words=group.choices || group.columns;
  const steps=group.stages.map(([label,indices],i)=>{
    const entries=indices.map(index=>{
      const w=words[index];
      const gloss=w.gloss || w.meaning.split(/[;(]/)[0].split(',').slice(0,2).join(',').trim() || w.meaning;
      return '<li><b lang="en">'+esc(w.word)+'</b> ('+esc(gloss)+')</li>';
    });
    return '<li style="--step:'+((group.hue||190)+i*36)+'"><ul>'+entries.join('')+'</ul><span aria-hidden="true">'+(i+1)+'</span><strong>'+esc(label)+'</strong></li>';
  });
  return (inline?'<section class="lx-sequence" hidden>':'<details class="lx-sequence"><summary>Цепочка значений</summary>')+
    '<p>Это иллюстрация для запоминания. Порядок показывает ход событий, степень или различия по смыслу. В английском языке такой порядок не закреплён.</p>'+
    '<div class="lx-track" tabindex="0" role="region" aria-label="Этапы по смыслу"><ol>'+steps.join('')+'</ol></div>'+
    '<p>'+esc(group.overview.split(/(?<=[.!?])\s+/u).slice(0,2).join(' '))+'</p>'+(inline?'</section>':'</details>');
}
function phraseHelp(w){
 const key=norm(w.word);
 const rows=[...(LexiconPhrases[key]||[])];
 const other=usage[key];
 if(other&&!rows.some(([en])=>norm(en)===norm(other[0])))rows.push(other);
 if(rows.length<3&&w.en&&w.ru&&!rows.some(([en])=>norm(en)===norm(w.en)))rows.push([w.en,w.ru]);
 if(!rows.length)return '';
 const phrases=rows.slice(0,10).map(([en,ru])=>'<li><b lang="en">'+esc(en)+'</b><div lang="ru">'+esc(ru)+'</div></li>').join('');
 return '<button type="button" class="lxc-phrase-open" aria-expanded="false" aria-label="Сочетания с '+esc(w.word)+'">Сочетания</button>'+
  '<aside hidden class="lxc-phrases" role="dialog" aria-label="Сочетания с '+esc(w.word)+'"><div><strong lang="en">'+esc(w.word)+'</strong><button type="button" aria-label="Закрыть сочетания">×</button></div><ul tabindex="0">'+phrases+'</ul></aside>';
}
function closePhrases(restore){
 const help=detail.querySelector('.lxc-phrases:not([hidden])');
 if(!help)return;
 help.hidden=true;
 const opener=help.previousElementSibling;
 opener.setAttribute('aria-expanded','false');
 if(restore)opener.focus({preventScroll:true});
}
document.addEventListener('click',e=>{
 if(!e.target.closest('.lxc-phrases,.lxc-phrase-open'))closePhrases(false);
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&detail.querySelector('.lxc-phrases:not([hidden])')){
  e.preventDefault();e.stopPropagation();closePhrases(true);
 }
},true);
detail.addEventListener('click',e=>{
 const opener=e.target.closest('.lxc-phrase-open');
 if(opener){
  const help=opener.nextElementSibling,opening=help.hidden;
  closePhrases(false);
  if(!opening)return;
  help.hidden=false;opener.setAttribute('aria-expanded','true');
  help.querySelector('ul').scrollTop=0;
  help.querySelector('button').focus({preventScroll:true});
  help.scrollIntoView({block:'nearest'});
 }else if(e.target.closest('.lxc-phrases button'))closePhrases(true);
});
function renderDetail(){detail.classList.remove('lxc-reading');const base=filteredGroup(data.find(c=>c.id===selected)),c=base?selectedComparison(base):null;if(!c){detail.innerHTML='<p class="lxc-empty">Совпадений нет. Измените запрос или очистите поиск.</p>';return;}
detail.innerHTML='<button type="button" class="lxc-back" data-lxc-back>↑ К списку сравнений</button><header class="lxc-detail-header">'+sourceLink(c)+'<p class="lxc-source">'+esc(c.sourceTitle)+'</p><h4 id="lxc-title" tabindex="-1">'+esc(chosenParts.get(selected)?base.title:c.title)+'</h4></header>'+
 '<nav class="lxc-modes" aria-label="Вид сравнения">'+['Сравнение','Общий текст','Цепочка значений'].map((label,i)=>
 '<button type="button" class="lx-btn" data-lxc-mode="'+i+'" aria-pressed="'+(i===0)+'">'+label+'</button>').join('')+'</nav>'+
 meaningChain(data.find(group=>group.id===selected),true)+passage(base,c)+
 '<div class="lxc-comparison-body"><p class="lxc-voice-status" role="status"></p>'+partButtons(data.find(group=>group.id===selected))+selector(base,c)+'<div class="lxc-columns" style="--lxc-columns:'+c.columns.length+'">'+c.columns.map((w,i)=>'<article class="lxc-word" style="--lxc-ink:'+colors[i][0]+';--lxc-tint:'+colors[i][1]+'"><header><h5 lang="en">'+'<span class="lxc-headword">'+esc(w.word)+'</span><span class="lxc-pronunciation">'+pronunciation(w.word)+'</span></h5>'+'<small class="lxc-pos"'+(!w.pos?' aria-hidden="true"':'')+'>'+esc(w.pos||'')+'</small>'+'<p class="lxc-meaning">'+esc(w.meaning)+'</p></header>'+phraseHelp(w)+'<div class="lxc-example"><p lang="en">'+marked(w.en,w.enRanges)+'</p><p lang="ru">'+marked(w.ru,w.ruRanges)+'</p></div><section class="lxc-features"><h6>Особенности</h6>'+'<p>'+summary(c,w.nuance,i)+'</p><p>'+summary(c,w.advice,i)+'</p>'+'</section><ul class="lxc-tags" aria-label="Акценты и контекст">'+w.tags.map(t=>'<li>#'+esc(t.replace(/\s+/g,'_'))+'</li>').join('')+'</ul></article>').join('')+'</div><section class="lxc-summary">'+conclusion(c)+'</section></div>';
requestAnalysis(c);

}
function sourceLink(c){const group=sourceGroups.get(c.sourceGroup);if(!group)return '';return '<button type="button" class="lxc-source-link" data-lxc-source="'+group.n+'" style="--lxc-button-hue:'+group.hue+'" aria-label="'+esc('Открыть группу: '+group.title)+'" title="'+esc('Открыть группу: '+group.title)+'"><span aria-hidden="true">'+esc(group.icon||'↗')+'</span></button>';}
function renderPicker(){const matches=matching(),available=themes.filter(t=>matches.some(c=>c.theme===t.id));if(layout==='theme'&&!matches.some(c=>c.theme===theme)&&available.length)theme=available[0].id;const visible=layout==='theme'?matches.filter(c=>c.theme===theme):matches;if(!visible.some(c=>c.id===selected))selected=visible[0]?.id||null;
count.textContent=query?'Найдено: '+matches.length+' из '+data.length+'; показано в этом виде: '+visible.length:data.length+' сравнений · 5 тем · все '+sourceGroups.size+' исходных групп';
const themeButtons=panel.querySelector('.lxc-theme-buttons');themeButtons.hidden=layout!=='theme';themeButtons.innerHTML=themes.map(t=>'<button type="button" data-lxc-theme="'+t.id+'" style="--lxc-button-hue:'+t.hue+'" aria-pressed="'+(theme===t.id)+'"'+(query&&!available.includes(t)?' disabled':'')+'>'+esc(t.title)+(query?' ('+matches.filter(c=>c.theme===t.id).length+')':'')+'</button>').join('');
panel.querySelectorAll('[data-lxc-layout]').forEach(b=>{const on=b.dataset.lxcLayout===layout;b.setAttribute('aria-selected',String(on));b.tabIndex=on?0:-1;});picker.className='lxc-picker '+(layout==='all'?'lxc-all-topics':'lxc-one-topic');
picker.innerHTML=(layout==='all'?themes:themes.filter(t=>t.id===theme)).map(t=>{const list=matches.filter(c=>c.theme===t.id);return '<section class="lxc-topic" style="--lxc-button-hue:'+t.hue+'"><h5>'+esc(t.title)+'</h5><div class="lxc-topic-buttons">'+list.map(c=>'<button type="button" data-lxc-id="'+esc(c.id)+'" aria-pressed="'+(c.id===selected)+'" aria-controls="lxc-detail" style="--lxc-button-hue:'+t.hue+'">'+esc(naming.value==='topics'?c.sourceTitle:(c.choices||c.columns).map(w=>w.word).join(' / '))+'</button>').join('')+(list.length?'':'<p class="lxc-topic-empty">Нет совпадений</p>')+'</div></section>';}).join('');renderDetail();}
function activate(){cards.hidden=true;training.hidden=true;panel.hidden=false;for(const b of nav.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b===button));}
function updateHash(){history.replaceState(null,'','#lexicon-comparison'+(selected?'/'+encodeURIComponent(selected):''));}
nav.addEventListener('click',event=>{const b=event.target.closest('button');if(b===button){activate();updateHash();}else if(b?.id==='lxViewCards'||b?.id==='lxViewTrain'){panel.hidden=true;button.setAttribute('aria-pressed','false');if(location.hash.startsWith('#lexicon-comparison'))history.replaceState(null,'','#lexicon-study');}});
picker.addEventListener('click',event=>{const b=event.target.closest('[data-lxc-id]');if(!b)return;selected=b.dataset.lxcId;for(const item of picker.querySelectorAll('button'))item.setAttribute('aria-pressed',String(item===b));renderDetail();updateHash();const box=detail.getBoundingClientRect();if(box.top>innerHeight-100||box.bottom<0){detail.scrollIntoView({block:'start',behavior:'smooth'});detail.querySelector('#lxc-title').focus({preventScroll:true});}});
picker.addEventListener('keydown',event=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;const buttons=[...picker.querySelectorAll('button')],at=buttons.indexOf(event.target);if(at<0)return;event.preventDefault();const next=event.key==='Home'?0:event.key==='End'?buttons.length-1:(at+(event.key==='ArrowRight'?1:-1)+buttons.length)%buttons.length;buttons[next].focus();buttons[next].click();});
panel.querySelector('#lxc-search').addEventListener('input',event=>{query=event.target.value;selected=null;renderPicker();updateHash();});
detail.addEventListener('click',event=>{
 const partButton=event.target.closest('[data-lxc-part]');
 if (partButton) {
   const value=partButton.dataset.lxcPart;
   chosenParts.set(selected,value);
   renderDetail();
   detail.querySelector('[data-lxc-part="'+value+'"]').focus({preventScroll:true});
   return;
 }
 const mode=event.target.closest('[data-lxc-mode]');
 if(mode){
   const active=Number(mode.dataset.lxcMode);
   detail.querySelectorAll('[data-lxc-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b===mode)));
   ['.lxc-comparison-body','.lxc-passage-panel','.lx-sequence'].forEach((selector,i)=>{
     detail.querySelector(selector).hidden=i!==active;
   });
   return;
 }
const audio=event.target.closest('[data-lxc-speak]');if(audio){speak(audio.dataset.lxcSpeak,audio.dataset.lxcVoice);return;}const choice=event.target.closest('[data-lxc-word]');if(choice){const base=filteredGroup(data.find(c=>c.id===selected)),keys=selectedComparison(base).columns.map(wordKey),key=choice.dataset.lxcWord,at=keys.indexOf(key),status=detail.querySelector('.lxc-selection-status');if(at>=0&&keys.length===2){status.textContent='Оставьте минимум два слова для сравнения.';return;}if(at<0&&keys.length===4){status.textContent='Можно сравнить максимум четыре слова. Сначала уберите одно из выбранных.';return;}if(at>=0)keys.splice(at,1);else keys.push(key);selections.set(selectionKey(base),keys);renderDetail();[...detail.querySelectorAll('[data-lxc-word]')].find(b=>b.dataset.lxcWord===key)?.focus({preventScroll:true});return;}const source=event.target.closest('[data-lxc-source]');if(source){const n=+source.dataset.lxcSource,modern=JSON.parse(document.getElementById('lv-modern-data').textContent),t=modern.themes.find(t=>t.groups.includes(n));root.querySelector('#lxViewCards').click();if(t)root.querySelector('[data-lv-theme="'+t.id+'"]')?.click();root.querySelector('[data-lv-group="'+n+'"]')?.click();const card=root.querySelector('#lx-cat-'+String(n).padStart(2,'0'));card?.scrollIntoView({block:'start',behavior:'smooth'});card?.querySelector('.lx-toggle')?.focus({preventScroll:true});return;}if(!event.target.closest('[data-lxc-back]'))return;picker.scrollIntoView({block:'start',behavior:'smooth'});picker.querySelector('[aria-pressed="true"]')?.focus({preventScroll:true});});
panel.addEventListener('click',event=>{const view=event.target.closest('[data-lxc-layout]'),topic=event.target.closest('[data-lxc-theme]');if(view){layout=view.dataset.lxcLayout;if(layout==='theme'&&selected)theme=data.find(c=>c.id===selected).theme;renderPicker();view.focus({preventScroll:true});}else if(topic){theme=topic.dataset.lxcTheme;selected=null;renderPicker();panel.querySelector('[data-lxc-theme="'+theme+'"]').focus({preventScroll:true});}});
panel.addEventListener('keydown',event=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;const b=event.target.closest('[data-lxc-layout]');if(!b)return;event.preventDefault();const buttons=[...panel.querySelectorAll('[data-lxc-layout]')],at=buttons.indexOf(b),next=event.key==='Home'?0:event.key==='End'?buttons.length-1:(at+(event.key==='ArrowRight'?1:-1)+buttons.length)%buttons.length;buttons[next].click();});
function deepLink(){if(!location.hash.startsWith('#lexicon-comparison'))return;const id=decodeURIComponent(location.hash.split('/')[1]||'');if(data.some(c=>c.id===id)){selected=id;theme=data.find(c=>c.id===id).theme;query='';panel.querySelector('#lxc-search').value='';renderPicker();}document.querySelector('nav.tabs [data-tab="lexicon"]')?.click();activate();requestAnimationFrame(()=>{(id?detail:root).scrollIntoView({block:'start',behavior:'instant'});});}
for (const [id] of sourceGroups) {
  const comparisons = data.filter(comparison => comparison.sourceGroup === id || comparison.linkedSources?.includes(id));
  const groupCard = root.querySelector('#lx-cat-' + String(id).padStart(2,'0'));
  if (!groupCard || !comparisons.length) continue;
  const actions = document.createElement('div');
  actions.className = 'lxc-group-links';
  for (const comparison of comparisons) {
    const link = document.createElement('a');
    link.className = 'lx-btn';
    link.href = '#lexicon-comparison/' + encodeURIComponent(comparison.id);
    link.textContent = comparisons.length === 1 ? '⇄ К сравнению' : '⇄ ' + comparison.title;
    link.addEventListener('click', event => {
      event.preventDefault();
       selected = comparison.id;
      query = '';
      theme = comparison.theme;
      panel.querySelector('#lxc-search').value = '';
      activate();
      renderPicker();
      updateHash();
      detail.scrollIntoView({block:'start'});
      detail.querySelector('#lxc-title').focus({preventScroll:true});
    });
    actions.append(link);
  }
  groupCard.prepend(actions);
  actions.insertAdjacentHTML("afterend",meaningChain(comparisons[0]));
}
renderPicker();deepLink();window.addEventListener('hashchange',deepLink);
})();
