(() => {
  const F=window.CardFrequency;
  const layouts = {
    'pron-card':'.pron-wordline strong',
    'pe-card':'h4','om-card':'h4','mt-card':'.mt-card-title','tn-card':'summary,h4','art1-info-card':'h5',
    'pw-card':'.pw-word','tv-card':'.tv-card-top h4','vf-card':'.vf-card-title',
    'vhub-card':'.vhub-face h5','vvoice-card':'h5','irr-card':'header strong','val-card':'h5',
    'study-card':'h5','adc-card':'header h4','afx-card':'h5','clc-preview':'h5','clc-item':'[lang=en]',
    'im-card':'header h4','qn-card':'header h4','qa-fcard':'.qa-form','prep-card':'.prep-word',
    'prn-indef-card':'header h5','pr2-relative-card':'header h5','ix-short':'h4',
    'ev-preview':'header h5','lw-card':'.lw-card-heading h5','modal-card':'.mc-form',
    'md1-tile':'strong','oo-card':'.oo-form','lx-study-card':'h6','nx-word-entry':'.lv-word'
  };
  const selector = Object.keys(layouts).map(c=>'.'+c).join(',');
  const managed = new WeakMap();
  const synth = window.speechSynthesis;
  synth?.getVoices();
  function say(word,button) {
    if(!synth){button.title='Браузер не поддерживает озвучку';return;}
    const voices=synth.getVoices().filter(v=>/^en[-_]US/i.test(v.lang));
    const female=voices.filter(v=>/female|aria|jenny|samantha|zira|ava\b|michelle|allison|susan|joanna|salli|emma|natasha|serena/i.test(v.name));
    const utterance=new SpeechSynthesisUtterance(word);
    utterance.lang='en-US';
    const voice=female.find(v=>/natural|premium|neural|enhanced/i.test(v.name))||female[0]||voices.find(v=>/Google US English/.test(v.name))||voices[0];
    if(voice)utterance.voice=voice;
    utterance.rate=.92;
    synth.cancel();
    synth.speak(utterance);
  }
  function audio(card,head){
    if(!head||head.querySelector('.ct-play'))return;
    const old=card.querySelector('.mc-audio,.lw-speak,.tv-pronounce,.im-speak,.qa-speak,.pwr-audio,.study-speak');
    const copy=head.cloneNode(true);
    copy.querySelectorAll('.qa-speak,.im-speak,.speak-btn,small,[aria-hidden=true]').forEach(n=>n.remove());
    const word=(old?.dataset.pwSay||old?.dataset.tvPronounce||copy.textContent).trim();
    if(!/[a-z]/i.test(word)||/[а-яё]/i.test(word))return;
    // A flexible spacer mirrors the speaker until the label needs that space.
    const label=document.createElement('span');
    label.className='ct-label';
    label.append(...head.childNodes);
    head.classList.add('ct-heading');
    head.append(label);
    const link=head.closest('button,a');
    const play=document.createElement(link?'span':'button');
    if(link){play.tabIndex=0;play.setAttribute('role','button');}
    else play.type='button';
    play.className='ct-play';
    play.title='Озвучить '+word;
    play.setAttribute('aria-label',play.title);
    play.innerHTML='<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path fill="currentColor" d="M3 9h4l6-5v16l-6-5H3z"/><path stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" d="M16 8q4 4 0 8M19 5q7 7 0 14"/></svg>';
    if(old?.matches('.study-speak') && (old.hasAttribute('data-recorded')||window.SemanticAudio?.[word])){
      head.append(old);
      old.classList.add('ct-play');
      return;
    }
    if(old)old.remove();
    head.append(play);
    play.onclick=e=>{e.preventDefault();e.stopPropagation();say(word,play);};
    play.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();e.stopPropagation();play.click();}};
  }
  function controls(grid,kind){
    const key='cards-v1-'+kind;
    let cols=1, preferred=0, rows=0, page=0;
    try{[preferred,rows]=JSON.parse(localStorage.getItem(key))||[0,0];}catch{}
    const bar=document.createElement('div');
    bar.className='ct-tools';
    bar.innerHTML='<label>В ряд <select aria-label="Карточек в ряд"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></label><label>Рядов на странице <select aria-label="Рядов на странице"><option value="0">Все</option><option>1</option><option>2</option><option>3</option><option>5</option></select></label><button type="button" aria-label="Предыдущая страница">‹</button><span aria-live="polite"></span><button type="button" aria-label="Следующая страница">›</button>';
    const [width,height]=bar.querySelectorAll('select'),[prev,next]=bar.querySelectorAll('button'),counter=bar.querySelector('span');
    width.value=cols;height.value=rows;
    grid.before(bar);
    bar.dataset.kind=kind;
    const frequencyKey='frequency-v1-'+kind+'-'+(grid.closest('[data-study-catalog]')?.dataset.studyCatalog||'');
    const originalOrder=new WeakMap();
    const frequencyEnabled=kind!=='tv-card'&&!grid.closest('[data-section="english-words"]');
    const state=frequencyEnabled?F.read(frequencyKey):{enabled:false};
    const controls=document.createElement('div');
    const tally=document.createElement('output');
    tally.className='cf-total';
    if(frequencyEnabled)bar.append(controls,tally);
    if(frequencyEnabled)F.controls(controls,state,()=>{
      try{localStorage.setItem(frequencyKey,JSON.stringify(state));}catch{}
      page=0;draw();
    });
    function groupOf(card){
      const data=card.dataset;
      if(data.evGroup)return data.evGroup;
      if(data.prnBase)return data.prnBase;
      if(data.qnId)return window.QuantifierCards?.find(c=>c.id===data.qnId)?.group||'';
      if(data.irrGroup)return grid.closest('.irr-app')?.querySelector('.irr-filters select:last-of-type')?.selectedIndex?data.irrGroup:data.irrId[0];
      if(data.vvoiceWord)return data.vvoiceWord.split('/')[0];
      if(kind==='study-card'&&grid.closest('[data-study-catalog]')?.querySelector('[data-study-order]')?.value==='alpha')return card.querySelector('h5')?.textContent.trim().toLowerCase()[0]||'';
      return data.group||data.category||data.tnColor||['--im-hue','--study-group-accent','--clc-hue','--adc-hue','--vhub-accent','--pw-group-fg','--ev-hue','--val-accent','--ix-accent','--lw-accent'].map(k=>card.style.getPropertyValue(k)).find(Boolean)||'';
    }
    function prepare(card){
      const label=card.querySelector('.ct-label')||card.querySelector(layouts[kind]);
      const text=(kind==='pron-card'?card.getAttribute('aria-label'):label?.textContent)||'';
      const level=card.querySelector('.study-level,[data-level],.adc-level')?.textContent.trim();
      const usage=card.querySelector('.ix-muted')?.textContent;
      let band=F.band(text);
      if(usage)band=/^(Очень часто|Часто)/i.test(usage)?0:/^(Редко|Реже)/.test(usage)?2:1;
      else if(!/[a-z]/i.test(text))band=level?.startsWith('A')?0:level?.startsWith('C')?2:1;
      if(card.dataset.frequency!==String(band))card.dataset.frequency=band;
      let dot=card.querySelector(':scope > .cf-dot');
      if(!dot){dot=document.createElement('span');dot.className='cf-dot';card.append(dot)}
      dot.title='Ориентировочная частота · '+F.labels[band];
      dot.setAttribute('aria-label',dot.title);
      return band;
    }
    // Read the original responsive tracks with our overrides disabled.
    function measure(){
      if(!grid.isConnected||!grid.clientWidth)return;
      grid.classList.remove('ct-custom');
      const style=getComputedStyle(grid);
      const tracks=style.gridTemplateColumns.match(/[\d.]+px/g)?.map(parseFloat).filter(Boolean);
      if(!tracks?.length)return;
      const count=tracks.length, gap=parseFloat(style.columnGap)||0;
      const normal=(tracks.reduce((a,b)=>a+b,0))/count;
      cols=preferred||Math.min(count,5);
      width.value=cols;
      const box=grid.getBoundingClientRect();
      const inset=box.width-grid.clientWidth+parseFloat(style.paddingLeft)+parseFloat(style.paddingRight);
      if(normal>0){
        const track=normal*1.05*(cols<count?1.06:1);
        const extra=Math.max(0,cols*track+(cols-1)*gap+inset-box.width);
        let room=Math.min(box.left,document.documentElement.clientWidth-box.right)-8;
        for(let el=grid.parentElement;el&&el!==document.body;el=el.parentElement){
          if(getComputedStyle(el).overflowX==='visible')continue;
          const clip=el.getBoundingClientRect();
          room=Math.min(room,box.left-clip.left,clip.right-box.right);
        }
        const grow=Math.max(0,Math.min(extra/2,room));
        const shift=style.transform==="none"?grow:0;
        const available=box.width+2*grow-inset;
        // Scale the card, its typography and the gaps together when space runs out.
        const scale=cols<=count?1:Math.min(1,available/(cols*track+(cols-1)*gap));
        grid.style.setProperty('--ct-scale',scale);
        grid.style.setProperty('--ct-gap',gap*scale+'px');
        grid.style.setProperty('--ct-tracks','repeat('+cols+', minmax(0,'+Math.min(track*scale,(available-(cols-1)*gap*scale)/cols)+'px))');
        grid.style.setProperty('--ct-size',box.width+2*grow+'px');
        grid.style.setProperty('--ct-shift',parseFloat(style.marginLeft)-shift+'px');
        grid.style.setProperty('--ct-right',parseFloat(style.marginRight)-shift+'px');
        grid.classList.add('ct-custom');
      }
      draw();
    }
    function draw(){
      if(!grid.isConnected){bar.remove();return;}
      const cards=Array.from(grid.children).filter(el=>el.classList.contains(kind)&&!el.hidden&&el.style.display!=='none');
      const groups=new Map(),items=[];
      for(const card of cards){
        const band=frequencyEnabled?prepare(card):0;
        const key=state.enabled&&state.sync?groupOf(card):'';
        if(!groups.has(key))groups.set(key,groups.size);
        if(!originalOrder.has(card))originalOrder.set(card,card.style.order);
        const order=state.enabled?groups.get(key)*4+F.rank(state,band)+1:originalOrder.get(card);
        if(card.style.order!==String(order))card.style.order=order;
        if((!frequencyEnabled||F.visible(state,band))&&!card.classList.contains('personal-filtered'))items.push(card);
        else card.setAttribute('data-ct-off','');
      }
      items.sort((a,b)=>a.style.order-b.style.order);
      tally.hidden=items.length===cards.length;
      const count='По частоте — '+items.length+' из '+cards.length;
      if(tally.textContent!==count)tally.textContent=count;
      const markers=grid.closest('.im-app');
      if(markers&&kind==='im-card'){
        const status=markers.querySelector('.im-status');
        if(status)status.textContent='Найдено — '+items.length+' из '+window.IntroductoryData.cards.length;
      }
      bar.dataset.empty=String(cards.length>0&&!items.length);
      bar.hidden=!cards.length||grid.hidden||grid.style.display==='none';
      const size=cols*rows||items.length||1, pages=Math.ceil(items.length/size);
      page=Math.max(0,Math.min(page,pages-1));
      grid.classList.add('ct-grid');

      items.forEach((card,i)=>card.toggleAttribute('data-ct-off',Math.floor(i/size)!==page));
      prev.disabled=!page;next.disabled=page+1>=pages;
      prev.hidden=next.hidden=counter.hidden=pages<=1;
      counter.textContent=(page+1)+' / '+pages;
    }
    prev.onclick=()=>{page--;draw();};
    next.onclick=()=>{page++;draw();};
    bar.onchange=()=>{
      if(+width.value!==cols)preferred=+width.value;
      rows=+height.value;page=0;
      try{localStorage.setItem(key,JSON.stringify([preferred,rows]));}catch{}
      measure();
    };
    const observer=new MutationObserver(records=>{
      if(records.some(r=>(r.target===grid && r.attributeName!=='style') || (r.type==='attributes' && r.target.parentElement===grid))){
        page=0;
        draw();
      }
    });
    observer.observe(grid,{childList:true,attributes:true,subtree:true,attributeFilter:['hidden','style']});
    const sizing=new ResizeObserver(() => {
      if(!grid.isConnected){sizing.disconnect();return;}
      measure();
    });
    sizing.observe(bar);
    // The toolbar follows the available width without observing the resized grid.
    grid.classList.add('ct-grid');
    bar.addEventListener('personal-refresh',()=>{page=0;draw()});
    managed.set(grid,bar);
    draw();
  }
  function scan(root){
    const grids=new Map();
    const personal=window.PersonalCards;
    if(personal){
      const pv='.pv-deck > article';
      const items=[...root.querySelectorAll(pv)];
      if(root.matches(pv))items.push(root);
      for(const card of items)personal.attach(card,card.querySelector('.pv-term,[lang=en],h4,strong'),'pv');
      const host=root.closest('.bookmark-tools,.study-toolbar,#pv-tabs,.ct-tools');
      personal.filters(host||root);
    }
    const list=Array.from(root.querySelectorAll(selector));
    if(root.matches(selector))list.unshift(root);
    for(const card of list){
      const kind=Array.from(card.classList).find(k=>Object.hasOwn(layouts,k));
      if(card.matches('.px-guide-result'))continue;
      if(!['pron-card','pe-card','om-card','mt-card','tn-card','art1-info-card'].includes(kind))audio(card,card.querySelector(layouts[kind]));
      window.PersonalCards?.attach(card,card.querySelector(layouts[kind]),kind);
      const grid=card.parentElement;
      if(!grid||managed.has(grid)||card.closest('.study-compare-grid,.study-primary,.study-usage-grid,.val-compare,.lx-comparison'))continue;
      if(kind==='study-card'&&!grid.matches('.study-grid'))continue;
      if(grid.children.length>1||grid.matches('[class*="grid"],.pw-group-cards,.clc-cards'))grids.set(grid,kind);
    }
    grids.forEach((kind,grid)=>controls(grid,kind));
    const titles='#lv-word-title,.uk-face-title h4,.lv-phrase-variant b[lang=en],#ev-dialog-title,#clc-dialog-title,#md1-dialog-title,#adc-dialog-title,.vf-entry strong[lang=en]';
    if(root.matches(titles))audio(root,root);
    for(const head of root.querySelectorAll(titles))audio(head,head);
  }
  scan(document.body);
  new MutationObserver(records=>{
    const changed=new Set();
    for(const record of records){
      for(const node of record.removedNodes)managed.get(node)?.remove();
      for(const node of record.addedNodes){
        if(node.nodeType!==1||node.matches('.ct-play,.cf-dot,.personal-filter,.personal-edit,.personal-icon,.personal-switch,.personal-example,option'))continue;
        changed.add(node.closest(selector)||node);
      }
    }
    for(const node of changed)if(node.isConnected)scan(node);
  }).observe(document.body,{childList:true,subtree:true});
})();
