(() => {
  const verbs = window.IrregularVerbs;
  const patterns = ['V1 = V2 = V3', 'V2 = V3', 'V1 = V3', 'Три разные формы'];
  const levels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  const labels = ['1. V1 = V2 = V3', '2. V2 = V3', '3 и 4. Остальные формы', 'Индивидуальные карточки'];
  const escape = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[char]));
  const options = (values, placeholder) => '<option value="">'+placeholder+'</option>'+values.map(value => '<option>'+value+'</option>').join('');
  function formCell(verb, i) {
    return `<span class="irr-form" lang="en">${escape(verb.forms[i])}</span><span class="irr-gloss" lang="ru">${escape(verb.glosses[i])}</span>`;
  }
  const card = verb => `<article class="irr-card" data-irr-id="${escape(verb.word)}" data-irr-group="${verb.group}">
    <header><strong lang="en">${escape(verb.word)}</strong><span lang="ru">${escape(verb.meaning)}</span></header>
    <div class="irr-badges"><span data-pattern="${verb.group}">${patterns[verb.group-1]}</span><span data-level="${verb.level}">${verb.level}</span></div>
    <div class="irr-forms" aria-label="Формы и переводы">${verb.forms.map((_,i)=>`<div class="irr-form-column">${formCell(verb,i)}</div>`).join('')}</div>
    <div class="irr-examples">${verb.examples.map((example,i)=>`<div class="irr-example">
      <b class="irr-form-label">V${i+1}</b><div><p lang="en">${escape(example.en)}</p><p lang="ru">${escape(example.ru)}</p></div>
    </div>`).join('')}</div></article>`;
  function table(group) {
    return `<section class="irr-table-section" data-irr-group="${group}"><h4>Группа ${group} · ${patterns[group-1]}</h4>
      <div class="irr-table-wrap"><table aria-label="Группа ${group}: ${patterns[group-1]}"><thead><tr>
      <th scope="col">V1</th><th scope="col">V2</th><th scope="col">V3</th>
      </tr></thead><tbody>${verbs.filter(v => v.group === group).map(v => `<tr>${v.forms.map((_,i)=>`<td>${formCell(v,i)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></section>`;
  }
  function chart() {
    const counts=patterns.map((_,i)=>verbs.filter(verb=>verb.group===i+1).length);
    const max=Math.max(...counts);
    return `<figure class="irr-chart"><figcaption>Глаголы по группам</figcaption><ul>${patterns.map((pattern,i)=>
      `<li data-irr-group="${i+1}"><span>${pattern}</span><div class="irr-track" aria-hidden="true"><div style="width:${counts[i]/max*100}%"></div></div><b>${counts[i]}</b></li>`).join('')}</ul></figure>`;
  }
  window.renderIrregularBookmark = word => {
    const verb = verbs.find(entry=>entry.word===word);
    return verb ? card(verb) : '';
  };
  window.mountIrregularVerbs = host => {
    const recentLink = location.hash === '#verbs/irregular/new';
    let tab = recentLink ? 3 : 0;
    host.innerHTML = `<div class="irr-app"><h4>Неправильные глаголы</h4><nav aria-label="Группы неправильных глаголов">${labels.map((label,i)=>`<button type="button" data-irr-tab="${i}">${label}</button>`).join('')}</nav><div class="irr-content"></div></div>`;
    const content = host.querySelector('.irr-content');
    function render() {
      host.querySelectorAll('[data-irr-tab]').forEach((button,i)=>button.setAttribute('aria-pressed',String(i===tab)));
      if (tab!==3) {
        content.innerHTML = tab===2 ? table(3)+table(4) : table(tab+1);
        return;
      }
      content.innerHTML = `${chart()}<div class="irr-filters"><input type="search" aria-label="Поиск по формам и переводам" placeholder="Поиск по формам и переводам"><select aria-label="Группа форм">${options(patterns,'Все группы')}</select><select aria-label="Уровень">${options(levels,'Все уровни')}</select><select aria-label="Порядок карточек"><option>По алфавиту</option><option>По группам</option></select><label class="irr-recent"><input type="checkbox" data-irr-recent> Новые глаголы</label></div><p>Уровни ориентировочные. Для V3 показан распространённый перевод в Perfect. В пассиве перевод может меняться.</p><p class="irr-count" aria-live="polite"></p><div class="irr-grid"></div>`;
      const filters = content.querySelector('.irr-filters');
      const recent = filters.querySelector('[data-irr-recent]');
      recent.checked = recentLink;
      function filter() {
        const [search, pattern, level, order] = filters.children;
        const query = search.value.toLowerCase().trim();
        const matches = verbs.filter(verb => (!recent.checked || verb.recent) && (!query || [...verb.forms,...verb.glosses].some(value=>value.toLowerCase().includes(query))) &&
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
