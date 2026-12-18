(() => {
  const {middle} = window.VerbVoiceSource;
  const colors = [
    ['#8d4a19','#fff3e7'],['#59449b','#f4f0ff'],['#2d6c6d','#e9f8f7'],['#994857','#fff0f3'],
    ['#285c98','#eef5ff'],['#496b34','#f2f8e9'],['#80543b','#fbf3eb'],['#735391','#f8effc']
  ];
  // Each line pairs the highlighted Russian active rendering with an independently valid passive example.
  const examples = {
    sell:['продаётся','продавать','This model was [sold] online.','Эту модель [продали] через интернет.'],
    rent:['сдаются','сдавать в аренду','The apartments were [rented] to students.','Квартиры [сдали] студентам.'],
    lease:['сдаются','сдавать по договору','The offices were [leased] for three years.','Офисы [сдали] на три года.'],
    resell:['перепродаются','перепродавать','The tickets were [resold] for double the price.','Билеты [перепродали] вдвое дороже.'],
    read:['читается','читать','The novel was [read] aloud in class.','Роман [прочитали] вслух на уроке.'],
    translate:['переводится','переводить','The phrase was [translated] into English.','Фразу [перевели] на английский.'],
    scan:['сканируется','сканировать','The barcode was [scanned] at the checkout.','Штрихкод [отсканировали] на кассе.'],
    print:['печатается','печатать','The file was [printed] in black and white.','Файл [распечатали] в чёрно-белом виде.'],
    copy:['копируется','копировать','The image was [copied] onto a slide.','Изображение [скопировали] на слайд.'],
    wash:['стирается','стирать','The shirt was [washed] by hand.','Рубашку [постирали] вручную.'],
    dry:['сохнет','сушить','The jacket was [dried] in the sun.','Куртку [высушили] на солнце.'],
    iron:['гладится','гладить','The fabric was [ironed] before cutting.','Ткань [прогладили] перед раскроем.'],
    wrinkle:['мнётся','мять','The linen was [wrinkled] during packing.','Лён [помялся] при упаковке.'],
    stretch:['растягивается','растягивать','The waistband was [stretched] to fit.','Пояс [растянули], чтобы он подошёл по размеру.'],
    shrink:['садится','уменьшать','The wool was deliberately [shrunk] before cutting.','Шерсть специально [усадили] перед раскроем.'],
    cook:['готовится','готовить','The beans were [cooked] with garlic.','Фасоль [приготовили] с чесноком.'],
    bake:['пропекается','выпекать','The dough was [baked] in a hot oven.','Тесто [выпекли] в горячей духовке.'],
    cut:['режется','резать','The cheese was [cut] into cubes.','Сыр [нарезали] кубиками.'],
    slice:['нарезается','нарезать ломтиками','The bread was [sliced] before serving.','Хлеб [нарезали] ломтиками перед подачей.'],
    peel:['чистятся','чистить','The oranges were [peeled] before lunch.','Апельсины [почистили] до обеда.'],
    freeze:['переносит заморозку','замораживать','The sauce was [frozen] in small portions.','Соус [заморозили] небольшими порциями.'],
    thaw:['размораживаются','размораживать','The berries were [thawed] in the fridge.','Ягоды [разморозили] в холодильнике.'],
    open:['открывается','открывать','The door was [opened] for the guests.','Дверь [открыли] для гостей.'],
    close:['закрывается','закрывать','The lid was [closed] before shipping.','Крышку [закрыли] перед отправкой.'],
    lock:['запирается','запирать','The door was [locked] at midnight.','Дверь [заперли] в полночь.'],
    unlock:['отпирается','отпирать','The car was [unlocked] from the app.','Машину [отперли] через приложение.'],
    fold:['складывается','складывать','The stroller was [folded] before boarding.','Коляску [сложили] перед посадкой.'],
    rotate:['вращается','поворачивать','The platform was [rotated] by 90 degrees.','Платформу [повернули] на 90 градусов.'],
    slide:['сдвигается','сдвигать','The panel was [slid] to the left.','Панель [сдвинули] влево.'],
    drive:['едет','вести машину','The car was [driven] by an instructor.','Машину [вёл] инструктор.'],
    handle:['управляется','управлять','The truck was [handled] carefully on the ice.','Грузовиком [управляли] осторожно на льду.'],
    steer:['управляется','направлять','The boat was [steered] toward the dock.','Лодку [направили] к причалу.'],
    fly:['летит','пилотировать','The drone was [flown] by a technician.','Дроном [управлял] техник.'],
    ride:['едет','ездить на велосипеде','The bike was [ridden] in the race.','На велосипеде [ехали] во время гонки.'],
    roll:['катится','катить','The cart was [rolled] into the garage.','Тележку [закатили] в гараж.'],
    break:['ломается','ломать','The plastic was [broken] during testing.','Пластик [сломали] во время испытаний.'],
    bend:['гнётся','сгибать','The wire was [bent] with pliers.','Проволоку [согнули] плоскогубцами.'],
    tear:['рвётся','рвать','The paper was [torn] in half.','Бумагу [разорвали] пополам.'],
    scratch:['царапается','царапать','The surface was [scratched] in transit.','Поверхность [поцарапали] при перевозке.'],
    stain:['пачкается','пачкать','The fabric was [stained] by spilled coffee.','Ткань [испачкалась] от пролитого кофе.'],
    crack:['трескается','раскалывать','The clay sample was deliberately [cracked] during the test.','Образец глины специально [раскололи] во время испытания.'],
    photograph:['получается на фото','фотографировать','The room was [photographed] for the listing.','Комнату [сфотографировали] для объявления.'],
    record:['записывается','записывать','Her voice was [recorded] in a studio.','Её голос [записали] в студии.'],
    film:['выглядит на видео','снимать на видео','The location was [filmed] at sunset.','Место [сняли] на видео на закате.'],
    reproduce:['воспроизводятся','воспроизводить','The colors were [reproduced] accurately in print.','Цвета точно [воспроизвели] при печати.'],
    melt:['тает','растапливать','The ice was [melted] with warm water.','Лёд [растопили] тёплой водой.'],
    boil:['кипит','кипятить','The water was [boiled] before use.','Воду [прокипятили] перед использованием.'],
    improve:['улучшается','улучшать','Her health was [improved] by the treatment.','Лечение [улучшило] её здоровье.'],
    increase:['увеличивается','увеличивать','The pressure was [increased] gradually.','Давление постепенно [увеличили].'],
    change:['меняется','менять','The schedule was [changed] at short notice.','Расписание [изменили] в последний момент.'],
    cool:['остывает','охлаждать','The soup was [cooled] before freezing.','Суп [охладили] перед заморозкой.'],
    heal:['заживает','исцелять','The wound was [healed] by a combination of treatments.','Благодаря комплексному лечению рана [зажила].'],
  };
  const spellings = {dries:'dry',copies:'copy',flies:'fly',improving:'improve',increasing:'increase',cooling:'cool',healing:'heal'};
  const properties = middle[6], changes = middle[8];
  const topics = middle.slice(0,8).map((topic,i) => {
    const rows = i === 6 ? [...properties.rows,...changes.rows] : topic.rows;
    const note = i === 6 ? properties.note+' '+changes.note+' У change сравниваются разные объекты: weather changes описывает естественную перемену, the schedule was changed — чьё-то решение.' : topic.note;
    return {
      id:'topic-'+i, title:i===6?'Материалы и изменение состояния':topic.title, colors:colors[i], note,
      entries:rows.map(([word,meaning,en,ru,detail]) => {
        const [target,passive,passiveEn,passiveRu] = examples[word];
        const focused = en.replace(/[a-z]+/gi, token => {
          const base = token.toLowerCase();
          return [word,word+'s',word+'es'].includes(base) || spellings[base]===word ? '['+token+']' : token;
        });
        return {word,group:'topic-'+i,detail,usages:[[meaning,focused,ru.replace(target,'['+target+']')],[passive,passiveEn,passiveRu]]};
      })
    };
  });
  window.VerbVoiceStudy.topics = topics;
})();
