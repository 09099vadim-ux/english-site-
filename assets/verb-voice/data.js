(() => {
  const source = window.VerbVoiceSource;
  const catalog = new Map(window.VerbFormsCatalog.map(entry => [entry.word, entry]));
  const study = window.VerbGrammarData;
  const translations = new Map([...study.action, ...study.stative, ...study.gerundinf].map(entry => [entry.word, entry.meaning]));
  const transitive = new Map(source.transitive.map(([word,en,ru]) => [word, [translations.get(word),en,ru]]));
  const intransitive = new Map(source.intransitive.map(([word,en,ru]) => [word, [translations.get(word),en,ru]]));
  const locale = new Intl.Collator('en');
  const alternate = {
    open:['открывать','открываться'],close:['закрывать','закрываться'],
    break:['ломать','ломаться'],melt:['растапливать','таять'],boil:['кипятить','кипеть'],
    change:['менять','меняться'],start:['начинать','начинаться'],stop:['останавливать','останавливаться'],
    increase:['увеличивать','увеличиваться'],improve:['улучшать','улучшаться'],burn:['сжигать','гореть'],
    freeze:['замораживать','замерзать'],dry:['сушить','высыхать'],grow:['выращивать','расти'],
    move:['двигать','двигаться'],turn:['поворачивать что-либо','поворачивать, разворачиваться'],
    roll:['катить','катиться'],bend:['сгибать','сгибаться'],stretch:['растягивать','растягиваться'],
    shake:['трясти','дрожать'],cook:['готовить','готовиться']
  };
  const both = new Map(source.both.map(([word,en,ru,en2,ru2]) =>
    [word, [[alternate[word][0],en,ru],[alternate[word][1],en2,ru2]]]));
  const morePairs = [
    ['begin','начинать','She began the meeting on time.','Она начала собрание вовремя.','начинаться','The meeting began on time.','Собрание началось вовремя.'],
    ['sink','топить','The storm sank the boat.','Шторм потопил лодку.','тонуть','The boat sank in rough water.','Лодка затонула в бурной воде.'],
    ['shrink','уменьшать','The company shrank its product line.','Компания сократила ассортимент.','садиться (об одежде)','The sweater shrank in the dryer.','Свитер сел в сушилке.'],
    ['ring','звонить в колокольчик','He rang the bell twice.','Он дважды позвонил в колокольчик.','звонить (о телефоне)','The phone rang twice.','Телефон зазвонил дважды.'],
    ['drive','водить машину','Nina drives a small truck.','Нина водит небольшой грузовик.','ехать за рулём','Nina drove to work.','Нина поехала на работу за рулём.'],
    ['run','управлять','She runs a bakery.','Она управляет пекарней.','бежать','She runs before breakfast.','Она бегает перед завтраком.'],
    ['read','читать что-либо','Ava reads the news every morning.','Ава читает новости каждое утро.','читать, заниматься чтением','Ava reads before bed.','Ава читает перед сном.'],
    ['write','писать что-либо','Sam wrote a letter.','Сэм написал письмо.','писать, заниматься письмом','Sam writes every morning.','Сэм пишет по утрам.'],
    ['eat','есть что-либо','He ate an apple.','Он съел яблоко.','есть, принимать пищу','We ate at seven.','Мы поели в семь.'],
    ['drink','пить что-либо','She drank a glass of water.','Она выпила стакан воды.','пить алкоголь','He no longer drinks.','Он больше не пьёт.'],
    ['play','играть во что-либо','They play tennis on Saturdays.','Они играют в теннис по субботам.','играть, развлекаться','The children played outside.','Дети играли на улице.'],
    ['sing','петь что-либо','They sang a folk song.','Они спели народную песню.','петь','The birds sang at dawn.','На рассвете птицы запели.'],
    ['fly','пилотировать','She flew a small plane.','Она пилотировала небольшой самолёт.','лететь','The geese flew south.','Гуси полетели на юг.'],
    ['walk','выгуливать','She walks the dog after dinner.','Она выгуливает собаку после ужина.','идти пешком','We walked to the station.','Мы пошли на вокзал пешком.'],
    ['return','возвращать','I returned the keys.','Я вернул ключи.','возвращаться','I returned home before dark.','Я вернулся домой до темноты.'],
    ['enter','входить куда-либо','They entered the room.','Они вошли в комнату.','входить','Please enter through the side door.','Пожалуйста, войдите через боковую дверь.'],
    ['pass','миновать','We passed the old station.','Мы миновали старую станцию.','проходить (о времени)','Two weeks passed.','Прошло две недели.'],
    ['wash','мыть, стирать','She washed the shirt by hand.','Она постирала рубашку вручную.','стираться','This shirt washes well.','Эта рубашка хорошо стирается.'],
    ['sell','продавать что-либо','They sell used bikes.','Они продают подержанные велосипеды.','продаваться','This model sells well.','Эта модель хорошо продаётся.'],
    ['cut','резать что-либо','He cut the rope.','Он перерезал верёвку.','резаться','This material cuts cleanly.','Этот материал режется ровно.'],
    ['weigh','взвешивать','She weighed the parcel.','Она взвесила посылку.','весить','The parcel weighs two pounds.','Посылка весит два фунта.'],
    ['measure','измерять','We measured the doorway.','Мы измерили дверной проём.','иметь размер','The rug measures six feet across.','Ширина ковра — шесть футов.'],
    ['hang','вешать','I hung the coat by the door.','Я повесил пальто у двери.','висеть','The coat hung by the door.','Пальто висело у двери.'],
    ['hurt','причинять боль','The fall hurt my wrist.','При падении я повредил запястье.','болеть','My wrist hurts.','У меня болит запястье.'],
    ['swell','вызывать отёк','The reaction swelled his lips.','Из-за реакции у него распухли губы.','опухать','His ankle swelled overnight.','За ночь его лодыжка опухла.'],
    ['help','помогать кому-либо','She helped her brother.','Она помогла брату.','помогать, быть полезным','Every little bit helps.','Любая мелочь помогает.'],
    ['finish','заканчивать что-либо','We finished the report.','Мы закончили отчёт.','заканчиваться','The movie finished at nine.','Фильм закончился в девять.'],
    ['continue','продолжать что-либо','She continued her story.','Она продолжила свой рассказ.','продолжаться','The rain continued all day.','Дождь продолжался весь день.'],
    ['speak','говорить на языке','She speaks Spanish.','Она говорит по-испански.','выступать, говорить','She spoke at the meeting.','Она выступила на собрании.'],
    ['smell','чувствовать запах','I smelled smoke.','Я почувствовал запах дыма.','пахнуть','The room smells of paint.','В комнате пахнет краской.'],
    ['taste','пробовать на вкус','He tasted the soup.','Он попробовал суп.','иметь вкус','The soup tastes salty.','Суп солёный на вкус.'],
    ['call','позвонить кому-либо','She called her sister.','Она позвонила сестре.','позвонить','She called in the morning.','Она позвонила утром.'],
    ['answer','ответить на что-либо','She answered the question.','Она ответила на вопрос.','ответить, отозваться','Nobody answered.','Никто не ответил.'],
    ['fight','бороться с чем-либо','The crew fought the fire.','Бригада боролась с огнём.','драться','The two boys fought at school.','Два мальчика подрались в школе.'],
    ['meet','встречать кого-либо','I met Ana at the airport.','Я встретил Ану в аэропорту.','встречаться','We met at noon.','Мы встретились в полдень.'],
    ['win','выигрывать что-либо','She won the race.','Она выиграла забег.','побеждать','Our team won.','Наша команда победила.'],
    ['lose','терять что-либо','I lost my keys.','Я потерял ключи.','проигрывать','Our team lost.','Наша команда проиграла.'],
    ['swim','проплывать дистанцию','She swam a mile.','Она проплыла милю.','плавать','She swims every morning.','Она плавает каждое утро.'],
    ['ride','ездить на чём-либо','He rides a bike to work.','Он ездит на работу на велосипеде.','ехать верхом или на велосипеде','They rode along the river.','Они ехали вдоль реки.'],
    ['blow','сдувать','The wind blew the leaves off the roof.','Ветер сдул листья с крыши.','дуть','The wind blew all night.','Ветер дул всю ночь.'],
  ];
  for (const [word,m,en,ru,m2,en2,ru2] of morePairs) both.set(word,[[m,en,ru],[m2,en2,ru2]]);

  const bare = new Set(('amount apply be bother burst creep fail jump lean look pretend speed spring stride swear cling kneel leap dwell become rise stink lie strive wait arrive dance listen live rain shop smile laugh confess escape insist succeed opt refrain purport hesitate appear agree talk argue work belong seem depend matter exist consist pertain rely aspire subsist tend suffice care go come sit stand sleep arise fall dream').split(' '));
  const objectExamples = {
    afford:['позволить себе','We can’t afford a new car.','Мы не можем позволить себе новую машину.'],
    arrange:['организовывать','She arranged a meeting with the team.','Она организовала встречу с командой.'],
    ask:['задавать','She asked a question about the schedule.','Она задала вопрос о расписании.'],
    bet:['ставить на кон','He bet twenty dollars on the home team.','Он поставил двадцать долларов на хозяев поля.'],
    bite:['кусать','The dog bit my finger.','Собака укусила меня за палец.'],
    cease:['прекращать','The company ceased operations in May.','Компания прекратила работу в мае.'],
    deal:['раздавать','The dealer dealt the cards.','Дилер раздал карты.'],
    decide:['решать','The jury decided the case.','Присяжные решили дело.'],
    hope:['надеяться','I hope that she’ll come.','Я надеюсь, что она придёт.'],
    like:['нравиться','I like this plan.','Мне нравится этот план.'],
    love:['любить','She loves this album.','Она любит этот альбом.'],
    manage:['руководить','He manages a small hotel.','Он управляет небольшой гостиницей.'],
    mean:['означать','A red light means a stop.','Красный сигнал означает остановку.'],
    offer:['предлагать','She offered me a ride.','Она предложила меня подвезти.'],
    pay:['оплачивать','We paid the bill by card.','Мы оплатили счёт картой.'],
    plan:['планировать','We planned the trip together.','Мы вместе спланировали поездку.'],
    promise:['обещать','He promised us a reply.','Он обещал нам ответ.'],
    refuse:['отказываться от чего-либо','She refused the offer.','Она отклонила предложение.'],
    think:['думать, считать','I think that the price is fair.','Я считаю, что цена справедлива.'],
  };
  intransitive.set('look',['выглядеть','You look tired.','Ты выглядишь уставшим.']);
  const groups = [
    ['transitive','Переходные','#275c9c','#edf5ff'],
    ['intransitive','Непереходные','#167153','#eaf9f2'],
    ['both','Оба употребления','#784da0','#f6efff']
  ];
  for (const word of ['crawl','sail','stay','apologize','conform','contribute']) {
    const {meaning,example} = catalog.get(word);
    intransitive.set(word,[meaning,example.en,example.ru]);
  }
  both.set('travel', [['проезжать','We traveled the entire route.','Мы проехали весь маршрут.'],['путешествовать','We traveled by train.','Мы путешествовали поездом.']]);
  both.set('approach', [['приближаться к','We approached the gate.','Мы подошли к воротам.'],['приближаться','Winter approached.','Приближалась зима.']]);
  both.set('marry', [['жениться на','He married Ann.','Он женился на Энн.'],['пожениться','They married in June.','Они поженились в июне.']]);
  const lemmata = new Set([...catalog.keys(), ...transitive.keys(), ...intransitive.keys(), ...both.keys()]);
  const entries = [...lemmata].sort(locale.compare).map(word => {
    const record = catalog.get(word);
    const sample = record?.examples?.[0] || record?.example;
    const fallback = [record?.meaning || translations.get(word),sample?.en,sample?.ru];
    let group = 'transitive';
    let usages;
    if (both.has(word)) {
      group = 'both';
      usages = both.get(word);
    } else if (intransitive.has(word) || bare.has(word)) {
      group = 'intransitive';
      usages = [intransitive.get(word) || fallback];
    } else {
      usages = [transitive.get(word) || objectExamples[word] || fallback];
    }
    return {word,group,usages,level:record?.level};
  });
  const selected = new Map(entries.map(entry => [entry.word,entry]));
  for (const [word,meaning] of Object.entries({
    discover:'обнаруживать',approve:'одобрять',damage:'повреждать',publish:'публиковать',receive:'получать',
    describe:'описывать',organize:'организовывать',happen:'случаться',occur:'происходить',die:'умирать',
    disappear:'исчезать',sneeze:'чихать',emerge:'появляться',remain:'оставаться',vanish:'исчезать',
    collapse:'обрушиваться',depart:'отправляться',cry:'плакать',yawn:'зевать',thrive:'процветать'
  })) {
    const usage = selected.get(word)?.usages[0];
    if (usage && !usage[0]) usage[0] = meaning;
  }

  window.VerbVoiceStudy = {groups,entries,catalog};
})();
