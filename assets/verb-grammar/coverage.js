(() => {
  const data = window.VerbGrammarData;
  const catalog = new Map([...window.IrregularVerbs, ...data.gerundinf].map(entry => [entry.word, entry]));
  const additions = {
    action: {
      movement: 'burst leave shine shoot ride arise swell sink shrink',
      making: 'shut hit shed fight catch withstand withhold do forsake undergo bear wear bite ring begin cease',
      daily: 'bet quit hurt upset get meet win lose become bother',
      learning: 'mistake dream prove strive',
    },
    stative: {
      feelings: 'enjoy mind hope regret',
      properties: 'dwell stink tend',
    },
  };
  const notes = {
    action: 'В этом значении глагол описывает действие, событие или изменение. Форма Continuous зависит от того, можно ли представить это действие как процесс.',
    stative: 'В этом значении глагол описывает состояние или свойство. Для устойчивого значения обычно подходит Simple.',
  };
  const samples = {
    dwell:['обитать, жить','These birds dwell in coastal forests.','Эти птицы обитают в прибрежных лесах.'],
    stink:['вонять','The drain stinks.','Из слива дурно пахнет.'],
    tend:['иметь склонность','Small shops tend to close early here.','Маленькие магазины здесь обычно закрываются рано.'],
    strive:['стремиться, прилагать усилия','The team strives to keep prices low.','Команда старается удерживать низкие цены.'],
  };
  for (const [type, groups] of Object.entries(additions)) {
    const known = new Set(data[type].map(entry => entry.word));
    for (const [category, words] of Object.entries(groups)) {
      for (const word of words.split(' ')) {
        const entry = catalog.get(word);
        if (!entry || known.has(word)) continue;
        const [meaning, en, ru] = samples[word] || [];
        data[type].push({...entry, category, meaning:meaning || entry.meaning,
          example:en ? {en,ru} : entry.example || entry.examples[0], logic:notes[type]});
        known.add(word);
      }
    }
  }
})();
