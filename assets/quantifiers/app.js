(()=>{'use strict';function init(){const section=document.querySelector('[data-section="quantifiers"]'),D=window.QuantifierCards;if(!section||!D||section.querySelector('.qn-modern'))return;const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const labels={group:{big:'Много',small:'Мало',other:'Иное'},count:{c:'Исчисляемые',u:'Неисчисляемые',b:'Оба типа'},number:{p:'Множественное',s:'Не множественное',a:'Любое число'}};let tab='all',query='',count='',number='',group='';const byId=new Map(D.map(c=>[c.id,c]));
const help={c:{title:'Исчисляемые существительные',text:'Отдельные предметы, людей или события можно считать: one book — two books, one idea — three ideas, one person — two people. В единственном числе обычно нужен определитель: a book, this idea. Во множественном числе подходят many, (a) few, several.',en:'We have a few chairs, but not much furniture.',ru:'У нас есть несколько стульев, но немного мебели.'},u:{title:'Неисчисляемые существительные',text:'В данном значении вещество, деятельность или понятие представлено без подсчёта отдельных единиц: water, money, advice, information, furniture, equipment, news. Обычно нет a/an и обычного множественного числа. Считать можно порции: two glasses of water, three pieces of advice. Важна английская модель, а не русский перевод.',en:'I need some advice and two pieces of information.',ru:'Мне нужен совет и два отдельных сведения.'},b:{title:'Оба типа существительных',text:'Форма подходит и к исчисляемым, и к неисчисляемым: a lot of books / a lot of water. Это не значит, что допустимо любое число: a lot of book неверно. Исчисляемость зависит от значения: coffee — напиток, two coffees — две порции кофе.',en:'We have a lot of books and a lot of information.',ru:'У нас много книг и много информации.'}};
const root=document.createElement('div');root.className='qn-modern';root.id='quantifier-cards';const legacy=section.querySelector('[data-qa-root="qn"]');if(legacy){const details=document.createElement('details');details.className='qn-legacy';details.innerHTML='<summary>Дополнительные материалы, таблицы и упражнения</summary>';legacy.before(root,details);details.append(legacy);}else section.append(root);
root.innerHTML='<nav class="qn-tabs" role="tablist" aria-label="Группы квантификаторов">'+[['all','Общий список'],['big','Много'],['small','Мало'],['other','Иное']].map(([id,title])=>'<button type="button" role="tab" id="qn-tab-'+id+'" aria-controls="qn-results" data-qn-tab="'+id+'" aria-selected="'+(id===tab)+'">'+title+'</button>').join('')+'</nav><div class="qn-toolbar"><label class="qn-search">Поиск<input type="search" data-qn-search placeholder="Форма, значение или пример"></label><label>Исчисляемость<select data-qn-filter="count"><option value="">Все</option><option value="c">С исчисляемыми</option><option value="u">С неисчисляемыми</option><option value="b">С обоими типами</option></select></label><label>Число существительного<select data-qn-filter="number"><option value="">Все</option><option value="p">Множественное</option><option value="s">Не множественное</option><option value="a">Любое число</option></select></label><label data-qn-category>Значение<select data-qn-filter="group"><option value="">Все</option><option value="big">Много</option><option value="small">Мало</option><option value="other">Иное</option></select></label><button type="button" data-qn-help="c">Что такое исчисляемые?</button><button type="button" data-qn-help="u">Что такое неисчисляемые?</button></div><p class="qn-note">Маркеры описывают существительное в основной конструкции, а не число глагола. «Не множественное» — единственное число или неисчисляемое употребление. После of возможна другая модель; она поясняется в сравнении. «Любое число» означает несколько допустимых моделей, а не любую форму: a lot of books / water, но не a lot of book. «Много / Мало» — смысл формы без отрицания; вопросы и отрицания могут менять смысл всей фразы.</p><div class="qn-global-help" hidden></div><p class="qn-status" role="status" aria-live="polite"></p><div id="qn-results" class="qn-grid" role="tabpanel" aria-labelledby="qn-tab-all"></div>';
const grid=root.querySelector('.qn-grid');
function markers(c,full=true){return '<div class="qn-markers">'+(full?'<span class="qn-marker qn-g-'+c.group+'">'+labels.group[c.group]+'</span>':'')+'<button type="button" class="qn-marker qn-c-'+c.count+'" data-qn-help="'+c.count+'" aria-label="Справка: '+labels.count[c.count]+'">'+labels.count[c.count]+' ⓘ</button><span class="qn-marker qn-n-'+c.number+'">'+labels.number[c.number]+'</span></div>';}
function example(c){return '<div class="qn-example"><p lang="en">'+esc(c.example.en)+'</p><p lang="ru">'+esc(c.example.ru)+'</p></div>';}
function nuance(card) {
  if (card.id === 'enough') return 'Показывает, что количества хватает для цели. Подходит к исчисляемым во множественном числе и к неисчисляемым.';
  if (card.id === 'plenty') return 'Показывает, что чего-то хватает с запасом. Подходит к исчисляемым во множественном числе и к неисчисляемым.';
  if (card.id === 'any') return 'В вопросах и отрицаниях указывает на любое количество. В утверждениях может обозначать свободный выбор.';
  return card.m.split(/(?<=[.!?])\s+(?=[А-ЯЁ«])/u).slice(0, 2).join(' ');
}
function render(){const q=query.toLowerCase().replace(/ё/g,'е').trim();const items=D.filter(c=>(tab==='all'||c.group===tab)&&(!group||tab!=='all'||c.group===group)&&(!count||c.count===count||(count!=='b'&&c.count==='b'))&&(!number||c.number===number||(number!=='a'&&c.number==='a'))&&!(count==='u'&&number==='p')&&!(count==='c'&&number==='s'&&c.count==='b'&&!['all','allof','any','anyof','no','some','someof','none','noneof','more'].includes(c.id))&&[c.form,c.meaning,c.feature,c.example.en,c.example.ru].join(' ').toLowerCase().replace(/ё/g,'е').includes(q));root.querySelector('[data-qn-category]').hidden=tab!=='all';root.querySelectorAll('[data-qn-tab]').forEach(b=>{const on=b.dataset.qnTab===tab;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;});grid.setAttribute('aria-labelledby','qn-tab-'+tab);root.querySelector('.qn-status').textContent='Показано '+items.length+' из '+D.filter(c=>tab==='all'||c.group===tab).length;grid.innerHTML=items.map(c=>'<article class="qn-card" data-qn-id="'+c.id+'"><div class="qn-face"><header><h4 lang="en">'+esc(c.form)+'</h4><p>'+esc(c.meaning)+'</p></header>'+markers(c,tab==='all')+example(c)+'<p class="qn-nuance">'+esc(nuance(c))+'</p><button type="button" class="qn-compare" data-qn-open aria-expanded="false">⇄ Сравнение</button></div><div class="qn-overlay" hidden></div></article>').join('')||'<p class="qn-empty">Нет совпадений. Измените поиск или фильтры.</p>';}
function helpBody(key){const h=help[key];return '<h5>'+h.title+'</h5><p>'+esc(h.text)+'</p><p lang="en">'+esc(h.en)+'</p><p lang="ru">'+esc(h.ru)+'</p>';}
function close(card){card.querySelector('.qn-overlay').hidden=true;card.querySelector('.qn-face').hidden=false;card.querySelector('[data-qn-open]').setAttribute('aria-expanded','false');card.querySelector('[data-qn-open]').focus({preventScroll:true});delete card.dataset.qnPane;}
const comparison = document.createElement('dialog');
comparison.className = 'qn-dialog';
comparison.setAttribute('aria-labelledby', 'qn-comparison-title');
root.append(comparison);
let comparisonCard;
let comparisonMode;

function open(card, mode) {
  comparisonCard = card;
  const c = byId.get(card.dataset.qnId);
  comparisonMode = mode || (c.visual.length ? 'visual' : 'semantic');
  const ids = c[comparisonMode];
  const notes = c.comparisonNotes.filter(n => n.ids.length >= 2 && n.ids.every(id => ids.includes(id)));
  const tabs = [['visual', 'Похожие по форме'], ['semantic', 'Близкие по смыслу']];
  comparison.innerHTML = `
    <header class="qn-overlay-head">
      <h4 id="qn-comparison-title">Сравнение · ${esc(c.form)}</h4>
      <button type="button" data-qn-dialog-close aria-label="Закрыть сравнение" autofocus>×</button>
    </header>
    <div class="qn-inner-tabs" role="group" aria-label="Вид сравнения">
      ${tabs.filter(([key]) => c[key].length).map(([key, title]) =>
        `<button type="button" data-qn-dialog-mode="${key}" aria-pressed="${key === comparisonMode}">${title}</button>`).join('')}
    </div>
    <div class="qn-dialog-body">
      <div class="qn-comparison qn-comparison-${ids.length}">
        ${ids.map(id => {
          const word = byId.get(id);
          return `<section><h5 lang="en">${esc(word.form)}</h5>
            <p class="qn-reading">${esc(word.meaning)}</p>
            ${example(word)}<p class="qn-detail-text">${esc(nuance(word))}</p></section>`;
        }).join('')}
      </div>
      ${notes.length ? `<div class="qn-conclusion"><h5>В чём разница</h5><p>${esc(notes[0].text)}</p></div>` : ''}
      ${ids.includes('alot') || ids.includes('lots') ? '<p class="qn-usage-tip">Правильные формы — a lot of и lots of.</p>' : ''}
    </div>`;
  if (!comparison.open) {
    comparison.showModal();
    card.querySelector('[data-qn-open]').setAttribute('aria-expanded', 'true');
  } else {
    comparison.querySelector('[aria-pressed="true"]').focus();
  }
}

comparison.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (button?.hasAttribute('data-qn-dialog-close')) comparison.close();
  if (button?.dataset.qnDialogMode) open(comparisonCard, button.dataset.qnDialogMode);
});
comparison.addEventListener('pointerdown', event => {
  comparison.dataset.onBackdrop = String(event.target === comparison);
});
comparison.addEventListener('click', event => {
  if (event.target === comparison && comparison.dataset.onBackdrop === 'true') comparison.close();
});
comparison.addEventListener('close', () => {
  const trigger = comparisonCard?.querySelector('[data-qn-open]');
  trigger?.setAttribute('aria-expanded', 'false');
  trigger?.focus({preventScroll: true});
});
root.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const card=b.closest('.qn-card');if(b.dataset.qnTab){tab=b.dataset.qnTab;render();}else if(b.hasAttribute('data-qn-open'))open(card);else if(b.dataset.qnHelp){const key=b.dataset.qnHelp;if(card){const overlay=card.querySelector('.qn-overlay');overlay.innerHTML='<header class="qn-overlay-head"><h4>Справка</h4><button type="button" data-qn-help-close aria-label="Закрыть справку">×</button></header><div class="qn-overlay-body">'+helpBody(key)+'</div>';card.querySelector('.qn-face').hidden=true;overlay.hidden=false;overlay.querySelector('button').focus({preventScroll:true});}else{const h=root.querySelector('.qn-global-help');h.hidden=false;h.innerHTML='<button type="button" data-qn-global-close aria-label="Закрыть справку">×</button>'+helpBody(key);h.querySelector('button').focus({preventScroll:true});}}else if(b.hasAttribute('data-qn-help-close')){close(card);}else if(b.hasAttribute('data-qn-global-close')){root.querySelector('.qn-global-help').hidden=true;root.querySelector('[data-qn-help="c"]').focus({preventScroll:true});}});
root.addEventListener('input',e=>{if(e.target.matches('[data-qn-search]')){query=e.target.value;render();}});root.addEventListener('change',e=>{const f=e.target.dataset.qnFilter;if(!f)return;if(f==='count')count=e.target.value;if(f==='number')number=e.target.value;if(f==='group')group=e.target.value;render();});root.addEventListener('keydown',e=>{if(e.key==='Escape'){const card=e.target.closest('.qn-card');if(card&&!card.querySelector('.qn-overlay').hidden){e.preventDefault();const helpClose=card.querySelector('[data-qn-help-close]');if(helpClose)helpClose.click();else close(card);}else if(!root.querySelector('.qn-global-help').hidden)root.querySelector('[data-qn-global-close]').click();}if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)&&e.target.getAttribute('role')==='tab'){e.preventDefault();const bs=[...e.target.parentElement.querySelectorAll('[role="tab"]')],i=bs.indexOf(e.target),next=e.key==='Home'?0:e.key==='End'?bs.length-1:(i+(e.key==='ArrowRight'?1:-1)+bs.length)%bs.length;bs[next].click();bs[next].focus({preventScroll:true});}});
function deep(){if(!location.hash.startsWith('#quantifiers'))return;document.querySelector('[data-tab="quantifiers"]')?.click();const id=location.hash.split('/')[1];if(['all','big','small','other'].includes(id)){tab=id;render();}root.scrollIntoView({block:'start'});}render();deep();window.addEventListener('hashchange',deep);
}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();})();
