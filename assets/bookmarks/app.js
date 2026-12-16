(() => {
  const catalogs = [
    ['#vhub-section', '.vhub-card,.irr-card'],
    ['.qn-modern', '.qn-card'],
    ['.im-app', '.im-card'],
    ['#adverb-catalog', '.adc-card'],
    ['#clc-root', '.clc-preview'],
    ['#pwRoot', '.pw-card'],
    ['#vf-root', '.vf-card'],
    ['#tv-dictionary', '.tv-card'],
    ['#afx-root', '.afx-card'],
    ['#pe-root', '.pe-card:not(.px-guide-result)'],
    ['#lw-root', '.lw-card'],
    ['#om-root', '.om-card'],
    ['[data-section="pronouns"]', '.prn-indef-card,.pr2-relative-card'],
    ['#modalCardsGrid', '.modal-card'],
    ['#mt-guide', '.mt-card'],
    ['#tn-root', '.tn-card'],
    ['#art1-root', '.art1-info-card'],
  ];
  const mounted = new WeakMap();
  const keyFor = index => storage + location.pathname + ':' + index;
  const storage = 'english-site:bookmarks:';
  function mount(root, selector, index) {
    const key = keyFor(index);
    let saved = new Map();
    try { saved = new Map(JSON.parse(localStorage.getItem(key) || '[]')); } catch {}
    const moved = new Map();
    const tools = document.createElement('div');
    tools.className = 'bookmark-tools';
    tools.innerHTML = '<button type="button" class="bookmark-toggle" aria-pressed="false">Закладки</button>';
    const toggle = tools.firstElementChild;
    const panel = document.createElement('div');
    panel.className = 'bookmark-panel';
    panel.hidden = true;
    panel.innerHTML = '<p class="bookmark-empty">Здесь появятся карточки, которые вы сохраните.</p><div class="bookmark-grid"></div>';
    const grid = panel.lastElementChild;
    let viewing = false;
    function id(card) {
      const button = card.querySelector('[data-clc-open],[data-vf-open],[data-adv-open]');
      const title = card.querySelector('h3,h4,h5,h6,.vf-card-title,.mc-form,.mt-card-title,[lang=en]')?.textContent.trim();
      const identifier = card.id || card.dataset.irrId || card.dataset.omCard || card.dataset.qnId || card.dataset.imId ||
        button?.dataset.clcOpen || button?.dataset.vfOpen || button?.dataset.advOpen || card.dataset.id || title;
      return identifier ? card.classList[0] + ':' + identifier : '';
    }
    function decorate(card, record) {
      if (!record) return;
      let button = card.querySelector(':scope > .bookmark-pin');
      if (!button) {
        button = document.createElement('button');
        button.type = 'button';
        button.className = 'bookmark-pin';
        button.innerHTML = '<svg width="16" height="19" viewBox="0 0 16 19" aria-hidden="true"><path d="M3 2h10v15l-5-3-5 3z"/></svg>';
        card.classList.add('bookmark-card');
        card.append(button);
      }
      button.dataset.bookmarkPin = record;
      const active = saved.has(record);
      button.setAttribute('aria-pressed', String(active));
      button.setAttribute('aria-label', active ? 'Убрать из закладок' : 'Добавить в закладки');
      button.title = button.getAttribute('aria-label');
    }
    function restore(record) {
      const entry = moved.get(record);
      if (!entry) return;
      if (entry.marker.isConnected) entry.marker.replaceWith(entry.card);
      moved.delete(record);
    }
    function update() {
      if (!tools.isConnected) root.prepend(tools);
      if (!panel.isConnected) root.append(panel);
      root.classList.toggle('bookmark-view', viewing);
      panel.hidden = !viewing;
      toggle.setAttribute('aria-pressed', String(viewing));
      const originals = new Map();
      root.querySelectorAll(selector).forEach(card => {
        if (panel.contains(card) || card.closest('dialog') || card.closest('.px-guide-result')) return;
        const record = id(card);
        if (!record) return;
        originals.set(record,card);
        decorate(card, record);
      });
      if (!viewing) return;
      for (const card of [...grid.children]) {
        const record = card.dataset.bookmarkRecord || id(card);
        const entry = moved.get(record);
        if (entry) entry.card = card;
        card.dataset.bookmarkRecord = record;
        decorate(card, record);
        if (!saved.has(record) || originals.has(record)) {
          delete card.dataset.bookmarkRecord;
          restore(record);
          if (grid.contains(card)) card.remove();
        }
      }
      const present = new Set([...grid.children].map(card => card.dataset.bookmarkRecord));
      for (const [record,html] of saved) {
        if (present.has(record)) continue;
        let card = originals.get(record);
        if (card) {
          const marker = document.createComment('bookmark position');
          card.before(marker);
          moved.set(record,{card,marker});
        } else {
          const template = document.createElement('template');
          const kind = 'irr-card:';
          const current = record.startsWith(kind) && window.renderIrregularBookmark?.(record.slice(kind.length));
          template.innerHTML = current || html;
          card = template.content.firstElementChild;
          if (!card || !card.matches(selector)) continue;
        }
        card.dataset.bookmarkRecord = record;
        decorate(card, record);
        grid.append(card);
      }
      panel.firstElementChild.hidden = grid.childElementCount > 0;
    }
    root.addEventListener('click', event => {
      const button = event.target.closest('button');
      if (button === toggle) {
        viewing = !viewing;
        if (!viewing) {
          for (const card of [...grid.children]) delete card.dataset.bookmarkRecord;
          for (const record of moved.keys()) restore(record);
          grid.replaceChildren();
        }
        update();
        return;
      }
      const record = button?.dataset.bookmarkPin;
      if (!record || button.closest('.bookmark-card')?.closest(catalogs[index][0]) !== root) return;
      const card = button.closest('.bookmark-card');
      if (saved.has(record)) saved.delete(record);
      else {
        const copy = card.cloneNode(true);
        copy.querySelector('.bookmark-pin')?.remove();
        saved.set(record,copy.outerHTML);
      }
      try { localStorage.setItem(key,JSON.stringify([...saved])); } catch {}
      decorate(card,record);
      update();
      if (!card.isConnected || (viewing && !panel.contains(card))) toggle.focus();
    });
    mounted.set(root,update);
    update();
  }
  let pending = false;
  function refresh() {
    pending = false;
    catalogs.forEach(([scope,selector],index) => {
      document.querySelectorAll(scope).forEach(root => {
        const update = mounted.get(root);
        if (update) update();
        else {
          let hasSaved = false;
          try { hasSaved = JSON.parse(localStorage.getItem(keyFor(index)) || '[]').length > 0; } catch {}
          if (root.querySelector(selector) || hasSaved) mount(root,selector,index);
        }
      });
    });
  }
  new MutationObserver(records => {
    if (pending || !records.some(record => [...record.addedNodes,...record.removedNodes].some(node => node.nodeType === 1))) return;
    pending = true;
    requestAnimationFrame(refresh);
  }).observe(document.body,{subtree:true,childList:true});
  refresh();
})();
