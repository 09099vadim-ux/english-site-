(() => {
  const {entries,comparisons} = window.MeansStudy;
  const additions = [
    ['public','by subway','на метро','В американском английском subway — городское метро. On the subway описывает пребывание в поезде метро.','We got downtown by subway.','Мы добрались до центра на метро.','by train'],
    ['public','by tram','на трамвае','By tram называет транспорт. В некоторых городах США трамвай также называют streetcar.','We got to the museum by tram.','Мы доехали до музея на трамвае.','by bus'],
    ['private','by motorcycle','на мотоцикле','By motorcycle указывает транспорт. On a motorcycle описывает положение человека во время поездки.','They crossed the desert by motorcycle.','Они пересекли пустыню на мотоциклах.','by bike'],
    ['private','by rental car','на арендованной машине','By rental car отвечает на вопрос о способе поездки. In a rental car описывает, в какой машине находился человек.','We toured the island by rental car.','Мы объехали остров на арендованной машине.','by car'],
    ['route','by courier','курьером','By courier называют службу или способ доставки. Hand it to the courier означает передать посылку самому курьеру.','The keys arrived by courier before noon.','Ключи доставили курьером до полудня.','by mail'],
    ['route','via a video call','по видеосвязи','Via называет канал связи. During a video call отвечает на вопрос о времени события.','We reviewed the drawings via a video call.','Мы обсудили чертежи по видеосвязи.','over the phone'],
    ['tools','with a wrench','гаечным ключом','With вводит конкретный инструмент. A нужен, если конкретный ключ ещё не известен собеседнику.','She loosened the bolt with a wrench.','Она ослабила болт гаечным ключом.','with'],
    ['tools','by machine','машинным способом','By machine описывает способ обработки. With a machine называет применённый инструмент.','The fabric was cut by machine.','Ткань раскроили машинным способом.','by hand'],
    ['process','by trial and error','методом проб и ошибок','Выражение подходит, когда решение находят серией попыток, меняя подход после неудач.','We found the right settings by trial and error.','Мы подобрали настройки методом проб и ошибок.','in this / that way'],
    ['process','by checking','путём проверки, проверив','После by форма V-ing показывает действие, которое привело к результату.','We found the leak by checking each pipe.','Мы нашли утечку, проверив каждую трубу.','using / by using'],
    ['help','with guidance from','под руководством, с советами от','Так подчёркивают советы и сопровождение, даже если исполнитель работает самостоятельно.','She wrote the proposal with guidance from her adviser.','Она написала заявку под руководством наставника.','with the help of'],
    ['help','on my own','самостоятельно, без помощи','On my own говорит об отсутствии помощи. Personally подчёркивает, кто именно выполнил действие.','I assembled the bookshelf on my own.','Я самостоятельно собрал книжную полку.','personally'],
    ['way','approach','подход','Approach описывает общий принцип решения. Частая модель — an approach to + существительное или V-ing.','We need a different approach to training new staff.','Нам нужен другой подход к обучению новых сотрудников.','the way'],
    ['method','technique','приём, техника','Technique называет конкретный практический приём внутри метода.','This technique keeps the paper from tearing.','Этот приём помогает избежать разрывов бумаги.','method'],
    ['means','medium','канал, средство передачи','Medium обозначает среду или канал передачи информации, например печать, видео или звук.','Radio was the main medium for local news.','Радио было главным каналом местных новостей.','means'],
    ['tool','instrument','инструмент, прибор','Instrument часто обозначает измерительный, научный или музыкальный инструмент. Tool имеет более широкое значение.','The instrument measures air pressure.','Этот прибор измеряет атмосферное давление.','tool'],
  ];
  for (const [group,word,meaning,note,en,ru,peer] of additions) {
    entries.push([group,word,meaning,note,en,ru,null,[[word,meaning,en,ru]]]);
    const reference=entries.find(row=>row[1]===peer);
    if(reference) comparisons.contrast.push([[word,peer],note+' '+reference[3]]);
  }
  const position=new Map(window.MeansStudy.groups.map(([id],i)=>[id,i]));
  entries.sort((a,b)=>position.get(a[0])-position.get(b[0]));
})();
