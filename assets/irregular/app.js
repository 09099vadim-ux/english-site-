(() => {
  const irregular = window.IrregularVerbs;
  const verbs = window.VerbFormsCatalog;
  const patterns = ['V1 = V2 = V3', 'V2 = V3', 'V1 = V3', 'Три разные формы', 'Правильные глаголы'];
  const levels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  const labels = ['1. V1 = V2 = V3', '2. V2 = V3', '3 и 4. Остальные формы', 'Индивидуальные карточки', 'Общий список'];
  const escape = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[char]));
  const options = (values, placeholder) => '<option value="">'+placeholder+'</option>'+values.map(value => '<option>'+value+'</option>').join('');
  function formCell(verb, i) {
    return `<span class="irr-form" lang="en">${escape(verb.forms[i])}</span><span class="irr-gloss" lang="ru">${escape(verb.glosses[i])}</span>`;
  }
  const card = verb => `<article class="irr-card" data-irr-id="${escape(verb.word)}" data-irr-group="${verb.group}">
    <header><strong lang="en">${escape(verb.word)}</strong><span lang="ru">${escape(verb.meaning)}</span></header>
    <div class="irr-badges"><span data-pattern="${verb.group}">${patterns[verb.group-1]}</span>${verb.level?`<span data-level="${verb.level}">${verb.level}</span>`:''}</div>
    <div class="irr-forms" aria-label="Формы и переводы">${verb.forms.map((_,i)=>`<div class="irr-form-column">${formCell(verb,i)}</div>`).join('')}</div>
    <div class="irr-examples">${verb.examples.map((example,i)=>`<div class="irr-example">
      <b class="irr-form-label">V${i+1}</b><div><p lang="en">${escape(example.en)}</p><p lang="ru">${escape(example.ru)}</p></div>
    </div>`).join('')}</div></article>`;
  function table(group, entries, hideTitle=false) {
    const title = group ? `Группа ${group} · ${patterns[group-1]}` : 'Общий список форм';
    return `<section class="irr-table-section" data-irr-group="${group||0}">${hideTitle?'':`<h4>${title}</h4>`}
      <div class="irr-table-wrap"><table aria-label="${title}"><thead><tr>
      <th scope="col">V1</th><th scope="col">V2</th><th scope="col">V3</th>${group?'':'<th scope="col">Тип</th>'}
      </tr></thead><tbody>${(entries || irregular.filter(v => v.group === group)).map(v => `<tr>${v.forms.map((_,i)=>`<td>${formCell(v,i)}</td>`).join('')}${group?'':`<td lang="ru">${v.group===5?'Правильный':'Неправильный'}</td>`}</tr>`).join('')}</tbody></table></div></section>`;
  }
  function chart() {
    const counts=patterns.slice(0,4).map((_,i)=>irregular.filter(verb=>verb.group===i+1).length);
    const max=Math.max(...counts);
    return `<figure class="irr-chart"><figcaption>Глаголы по группам</figcaption><ul>${patterns.slice(0,4).map((pattern,i)=>
      `<li data-irr-group="${i+1}"><span>${pattern}</span><div class="irr-track" aria-hidden="true"><div style="width:${counts[i]/max*100}%"></div></div><b>${counts[i]}</b></li>`).join('')}</ul></figure>`;
  }
  window.renderIrregularBookmark = word => {
    const verb = verbs.find(entry=>entry.word===word);
    return verb ? card(verb) : '';
  };
  window.mountIrregularVerbs = host => {
    const recentLink = location.hash === '#verbs/irregular/new';
    let tab = recentLink ? 3 : 4;
    const groupViews=new Map();
    host.innerHTML = `<div class="irr-app"><h4>Неправильные глаголы и общий список форм</h4><p>Общий список и карточки включают все ${verbs.length} глаголов. Группы 1–4 показывают ${irregular.length} неправильных глаголов.</p><nav aria-label="Группы неправильных глаголов">${labels.map((label,i)=>`<button type="button" data-irr-tab="${i}">${label}</button>`).join('')}</nav><div class="irr-content"></div></div>`;
    const content = host.querySelector('.irr-content');
    function render() {
      host.querySelectorAll('[data-irr-tab]').forEach((button,i)=>button.setAttribute('aria-pressed',String(i===tab)));
      if (tab<3) {
        const selected=tab===2?[3,4]:[tab+1];
        content.innerHTML=selected.map(group=>{
          const cards=groupViews.get(group)==='cards';
          const rows=irregular.filter(verb=>verb.group===group);
          return `<section class="irr-group-view" data-irr-group="${group}">
            <h4>Группа ${group} · ${patterns[group-1]}</h4>
            <div class="irr-group-actions" role="group" aria-label="Вид группы ${group}">
              <button type="button" data-irr-view="table" aria-pressed="${!cards}">Таблица</button>
              <button type="button" data-irr-view="cards" aria-pressed="${cards}">Индивидуальные карточки</button>
            </div>${cards?`<div class="irr-grid">${rows.map(card).join('')}</div>`:table(group,rows,true)}</section>`;
        }).join('');
        return;
      }
      content.innerHTML = `${chart()}<div class="irr-filters"><input type="search" aria-label="Поиск по формам и переводам" placeholder="Поиск по формам и переводам"><select aria-label="Группа форм">${options(patterns,'Все группы')}</select><select aria-label="Уровень">${options(levels,'Все уровни')}</select><select aria-label="Порядок карточек"><option>По алфавиту</option><option>По группам</option></select><label class="irr-recent"><input type="checkbox" data-irr-recent> Новые глаголы</label></div><p>Уровни ориентировочные. Для V3 показан распространённый перевод в Perfect. В пассиве перевод может меняться.</p><p class="irr-count" aria-live="polite"></p><div class="irr-results"></div>`;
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
        content.querySelector('.irr-results').innerHTML = tab===4 ? table(null,matches) : `<div class="irr-grid">${matches.map(card).join('')}</div>`;
      }
      filters.addEventListener('input', filter);
      filter();
    }
    content.addEventListener('click',event=>{
      const control=event.target.closest('[data-irr-view]');
      if(!control)return;
      const group=Number(control.closest('.irr-group-view').dataset.irrGroup);
      const view=control.dataset.irrView;
      groupViews.set(group,view);
      render();
      content.querySelector('.irr-group-view[data-irr-group="'+group+'"] [data-irr-view="'+view+'"]').focus({preventScroll:true});
    });
    host.querySelector('.irr-app nav').addEventListener('click', event => {
      const button = event.target.closest('[data-irr-tab]');
      if (!button) return;
      tab = Number(button.dataset.irrTab);
      render();
    });
    render();
  };
})();
