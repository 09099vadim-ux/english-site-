(() => {
  const verbs = window.IrregularVerbs;
  const patterns = ['V1 = V2 = V3', 'V2 = V3', 'V1 = V3', 'Три разные формы'];
  const levels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  const labels = ['1. V1 = V2 = V3', '2. V2 = V3', '3 и 4. Остальные формы', 'Индивидуальные карточки'];
  const escape = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[char]));
  const options = (values, placeholder) => '<option value="">'+placeholder+'</option>'+values.map(value => '<option>'+value+'</option>').join('');
  const card = verb => `<article class="irr-card" data-irr-id="${escape(verb.word)}"><header><strong lang="en">${escape(verb.word)}</strong><span>${escape(verb.meaning)}</span></header>
    <div class="irr-badges"><span data-pattern="${verb.group}">${patterns[verb.group-1]}</span><span data-level="${verb.level}">${verb.level}</span></div>
    <dl>${verb.forms.map((form, i) => `<div><dt lang="en">V${i+1} · ${escape(form)}</dt><dd>${escape(verb.glosses[i])}</dd></div>`).join('')}</dl>
    <ol>${verb.examples.map(example => `<li><div lang="en">${escape(example.en)}</div><div lang="ru">${escape(example.ru)}</div></li>`).join('')}</ol></article>`;
  function table(group) {
    return `<h4>${patterns[group-1]}</h4><div class="irr-table-wrap"><table><thead><tr><th>V1</th><th>V2</th><th>V3</th><th>Перевод</th></tr></thead><tbody>${verbs.filter(v => v.group === group).map(v => '<tr>'+[...v.forms,v.meaning].map((s,i)=>`<td lang="${i===3?'ru':'en'}">${escape(s)}</td>`).join('')+'</tr>').join('')}</tbody></table></div>`;
  }
  window.mountIrregularVerbs = host => {
    let tab = 0;
    host.innerHTML = `<div class="irr-app"><h4>Неправильные глаголы</h4><nav aria-label="Группы неправильных глаголов">${labels.map((label,i)=>`<button type="button" data-irr-tab="${i}">${label}</button>`).join('')}</nav><div class="irr-content"></div></div>`;
    const content = host.querySelector('.irr-content');
    function render() {
      host.querySelectorAll('[data-irr-tab]').forEach((button,i)=>button.setAttribute('aria-pressed',String(i===tab)));
      if (tab!==3) {
        content.innerHTML = tab===2 ? table(3)+table(4) : table(tab+1);
        return;
      }
      content.innerHTML = `<div class="irr-filters"><input type="search" aria-label="Поиск по формам и переводам" placeholder="Поиск по формам и переводам"><select aria-label="Группа форм">${options(patterns,'Все группы')}</select><select aria-label="Уровень">${options(levels,'Все уровни')}</select><select aria-label="Порядок карточек"><option>По алфавиту</option><option>По группам</option></select></div><p>Уровни ориентировочные. Формы в примерах идут в порядке V1, V2, V3.</p><p class="irr-count" aria-live="polite"></p><div class="irr-grid"></div>`;
      const filters = content.querySelector('.irr-filters');
      function filter() {
        const [search, pattern, level, order] = filters.children;
        const query = search.value.toLowerCase().trim();
        const matches = verbs.filter(verb => (!query || [...verb.forms,verb.meaning].some(value=>value.toLowerCase().includes(query))) &&
          (!pattern.value || patterns[verb.group-1]===pattern.value) && (!level.value || verb.level===level.value));
        matches.sort((a,b)=>(order.selectedIndex ? a.group-b.group : 0)||a.word.localeCompare(b.word));
        content.querySelector('.irr-count').textContent = `Найдено ${matches.length} из ${verbs.length}`;
        content.querySelector('.irr-grid').innerHTML = matches.map(card).join('');
      }
      filters.addEventListener('input', filter);
      filter();
    }
    host.querySelector('.irr-app nav').addEventListener('click', event => {
      const button = event.target.closest('[data-irr-tab]');
      if (!button) return;
      tab = Number(button.dataset.irrTab);
      render();
    });
    render();
  };
})();
