(() => {
  const entries = [
    ['reset','reset','reset','сбрасывать, перенастраивать','сбросил, перенастроил','B2',
      ['You can reset your password online.','Пароль можно сбросить онлайн.'],
      ['I reset the router this morning.','Сегодня утром я перезапустил маршрутизатор.'],
      ['We’ve reset the settings to their defaults.','Мы вернули настройки по умолчанию.']],
    ['input','input / inputted','input / inputted','вводить данные','ввёл данные','C1',
      ['Please input your customer number.','Пожалуйста, введите номер клиента.'],
      ['She input the totals before lunch.','Она ввела итоговые суммы до обеда.'],
      ['We have already input the results.','Мы уже ввели результаты.']],
    ['recast','recast','recast','переосмысливать, перерабатывать','переосмыслил, переработал','C2',
      ['We need to recast the proposal as a pilot project.','Нужно переработать предложение и представить его как пилотный проект.'],
      ['The director recast the role after rehearsals began.','После начала репетиций режиссёр назначил на роль другого актёра.'],
      ['The report has recast the issue as a question of access.','В докладе проблему переосмыслили как вопрос доступности.']],
    ['speed','sped / speeded','sped / speeded','мчаться, ускоряться','помчался, ускорился','B2',
      ['Drivers often speed on this road.','На этой дороге водители часто превышают скорость.'],
      ['The ambulance sped past us.','Мимо нас промчалась скорая.'],
      ['The years have sped by.','Годы пролетели незаметно.']],
    ['sweep','swept','swept','подметать, сметать','подмёл, смёл','B1',
      ['Can you sweep the kitchen?','Можешь подмести на кухне?'],
      ['She swept the porch after breakfast.','После завтрака она подмела крыльцо.'],
      ['The wind has swept the leaves into the street.','Ветер смёл листья на улицу.']],
    ['redo','redid','redone','переделывать','переделал','B2',
      ['We may need to redo the test.','Возможно, нам придётся повторить тест.'],
      ['I redid the calculations yesterday.','Вчера я заново сделал расчёты.'],
      ['They’ve redone the ground floor.','Они переделали первый этаж.']],
    ['rewrite','rewrote','rewritten','переписывать','переписал','B2',
      ['Please rewrite the first paragraph.','Пожалуйста, перепишите первый абзац.'],
      ['She rewrote the ending last night.','Вчера вечером она переписала концовку.'],
      ['The developer has rewritten the search function.','Разработчик переписал функцию поиска.']],
    ['undertake','undertook','undertaken','предпринимать, браться за','предпринял, взялся за','C1',
      ['Few firms can undertake a project of this size.','Немногие фирмы могут взяться за проект такого масштаба.'],
      ['The team undertook a full review.','Команда провела полную проверку.'],
      ['The agency has undertaken several studies.','Агентство провело несколько исследований.']],
    ['bind','bound','bound','связывать, скреплять','связал, скрепил','C1',
      ['These clips bind the pages together.','Эти зажимы скрепляют страницы.'],
      ['She bound the parcel with string.','Она перевязала посылку бечёвкой.'],
      ['The publisher has bound the reports into one volume.','Издатель переплёл отчёты в один том.']],
    ['rerun','reran','rerun','повторно запускать, повторять','повторно запустил, повторил','C1',
      ['Let’s rerun the analysis with the updated figures.','Давайте повторим анализ с обновлёнными данными.'],
      ['We reran the simulation this morning.','Сегодня утром мы повторно запустили симуляцию.'],
      ['They’ve rerun the episode twice.','Они дважды повторили показ серии.']],
    ['foresee','foresaw','foreseen','предвидеть','предвидел','C1',
      ['Can you foresee any difficulties?','Можешь предвидеть какие-нибудь трудности?'],
      ['Nobody foresaw the sudden drop in demand.','Никто не предвидел резкого падения спроса.'],
      ['We could not have foreseen this delay.','Мы не могли предвидеть эту задержку.']],
    ['outgrow','outgrew','outgrown','вырастать из, перерастать','вырос из, перерос','C1',
      ['Children can outgrow these shoes quickly.','Дети могут быстро вырасти из этих ботинок.'],
      ['The team outgrew its original office.','Со временем первый офис стал для команды слишком тесным.'],
      ['She has outgrown her old bike.','Она уже выросла из своего старого велосипеда.']],
  ];

  for (const [word, past, participle, meaning, pastGloss, level, ...samples] of entries) {
    const v2 = past.split(' / ')[0];
    const v3 = participle.split(' / ')[0];
    const group = word === v2 && word === v3 ? 1 : v2 === v3 ? 2 : word === v3 ? 3 : 4;
    window.IrregularVerbs.push({
      word, forms: [word, past, participle], meaning, group, level, recent:true,
      glosses: [meaning, pastGloss, pastGloss],
      examples: samples.map(([en, ru]) => ({en, ru})),
    });
  }
})();
