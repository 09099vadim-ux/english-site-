(() => {
  'use strict';
  const root = document.getElementById('pwRoot');
  const catalog = window.SimilarCatalog;
  if (!root || !catalog) return;
  const {words, escape:esc, example, brief, style, heading, meaningTabs} = catalog;
  function comparePane(group,pane) {
    const list=words.filter(word=>word.series===group);
    const chosen=new Set();
    pane.innerHTML='<div class="pwr-choices" role="group" aria-label="Слова для сравнения">'+list.map(word=>
      '<button style="'+style(word.id)+'" type="button" class="pw-btn" data-pwr-choice="'+esc(word.id)+'" aria-pressed="false">'+esc(word.word)+'</button>').join('')+
      '</div><p role="status">Выберите от двух до четырёх слов.</p><div class="pwr-results"></div>';
    pane.addEventListener('click',event=>{
      const b=event.target.closest('[data-pwr-choice]');
      if(!b)return;
      const id=b.dataset.pwrChoice,status=pane.querySelector('[role=status]');
      if(chosen.size===4&&!chosen.has(id)){status.textContent='Можно выбрать максимум четыре слова.';return;}
      if(chosen.has(id))chosen.delete(id);else chosen.add(id);
      b.setAttribute('aria-pressed',String(chosen.has(id)));
      status.textContent=chosen.size<2?'Выберите от двух до четырёх слов.':'Выбрано '+chosen.size+' из 4';
      const entries=list.filter(word=>chosen.has(word.id));
      pane.querySelector('.pwr-results').innerHTML=entries.length<2?'':'<div class="pwr-result-grid" style="--pwr-cols:'+entries.length+'">'+entries.map(word=>
        '<article style="'+style(word.id)+'"><header class="pwr-word-head">'+heading(word,true)+'</header>'+meaningTabs(word,'comparison')+
        (word.nuances?.[0]?.text?'<p>'+esc(brief(word.nuances[0].text,1))+'</p>':'')+'</article>').join('')+
        '</div><p class="pwr-orient"><strong>Краткий ориентир.</strong> '+entries.map(word=>esc(word.word)+' — '+esc(word.shortMeaning)).join(' · ')+'</p>';
    });
  }
  for(const host of root.querySelectorAll('[data-pw-group]')){
    const group=host.dataset.pwGroup;
    const representative=words.find(word=>word.series===group);
    if(representative){
      const tint=style(representative.id);
      host.style.cssText+=';'+tint;
      const chip=root.querySelector('[data-filter=series][data-value="'+CSS.escape(group)+'"]');
      if(chip)chip.style.cssText+=';'+tint;
    }
    const table=document.getElementById(group==='ough'?'pwTableBlockough':'pwQFSummaryBlock'+group);
    const cards=document.getElementById('pwGroupCardsBlock'+group);
    if(!table||!cards)continue;
    const nav=document.createElement('nav');
    nav.className='pwr-views';
    nav.setAttribute('role','tablist');
    nav.setAttribute('aria-label','Вид группы '+group);
    const panes=new Map();
    for(const [id,title,heading] of [['table','Общая таблица',table],['cards','Индивидуальные карточки',cards],['compare','Сравнение',null]]){
      const pane=document.createElement('div');
      pane.id='pwr-'+group+'-'+id;
      pane.dataset.pwrPane=id;
      pane.setAttribute('role','tabpanel');
      pane.setAttribute('aria-labelledby',pane.id+'-tab');
      if(heading){
        const body=heading.nextElementSibling;
        heading.before(pane);
        pane.append(heading,body);
      }else{
        (panes.get('cards')).after(pane);
        comparePane(group,pane);
      }
      pane.hidden=id!=='table';
      panes.set(id,pane);
      const button=document.createElement('button');
      button.type='button';
      button.id=pane.id+'-tab';
      button.dataset.pwrView=id;
      button.textContent=title;
      button.setAttribute('role','tab');
      button.setAttribute('aria-controls',pane.id);
      button.setAttribute('aria-selected',String(id==='table'));
      button.tabIndex=id==='table'?0:-1;
      nav.append(button);
    }
    host.querySelector('h3').after(nav);
    for(const old of host.querySelectorAll('[id^="pwGroupComparisonsBlock"],.pw-group-comparisons,[id^="pwQFNuanceBlock"],.pw-nuance-table-wrap'))old.hidden=true;
    nav.addEventListener('click',event=>{
      const b=event.target.closest('[data-pwr-view]');
      if(!b)return;
      for(const [id,pane] of panes)pane.hidden=id!==b.dataset.pwrView;
      for(const tab of nav.children){
        const on=tab===b;
        tab.setAttribute('aria-selected',String(on));
        tab.tabIndex=on?0:-1;
      }
      const toggle=panes.get(b.dataset.pwrView).querySelector('[data-blk-toggle]');
      if(toggle?.getAttribute('aria-expanded')==='false')toggle.click();
    });
    nav.addEventListener('keydown',event=>{
      const keys=['ArrowLeft','ArrowRight','Home','End'];
      if(!keys.includes(event.key))return;
      event.preventDefault();
      const buttons=[...nav.children],i=buttons.indexOf(event.target);
      const next=event.key==='Home'?0:event.key==='End'?buttons.length-1:
        (i+(event.key==='ArrowRight'?1:-1)+buttons.length)%buttons.length;
      buttons[next].click();
      buttons[next].focus();
    });
  }
  root.addEventListener('click',event=>{
    const sense = event.target.closest('[data-pwr-sense]');
    if (sense) {
      const current=sense.closest('.pwr-senses');
      for(const tab of current.querySelectorAll('[data-pwr-sense]')){
        tab.setAttribute('aria-selected',String(tab===sense));
        tab.tabIndex=tab===sense?0:-1;
        current.querySelector('#'+CSS.escape(tab.getAttribute('aria-controls'))).hidden=tab!==sense;
      }
      const title=current.closest('article').querySelector('.pwr-meaning');
      if(title){
        const meaning=sense.getAttribute('aria-label');
        title.textContent=title.hasAttribute('data-pwr-parenthetical')?'('+meaning+')':meaning;
      }
      return;
    }
    const pair = event.target.closest('[data-pwr-pair]');
    if (pair) {
      const row = pair.closest('.pwr-relation-body');
      for (const button of row.querySelectorAll('[data-pwr-pair]')) button.setAttribute('aria-pressed',String(button===pair));
      for (const panel of row.querySelectorAll('[data-pwr-pair-panel]')) panel.hidden=panel.dataset.pwrPairPanel!==pair.dataset.pwrPair;
      return;
    }
    const button=event.target.closest('[data-pwr-relation]');
    if(!button)return;
    for(const tab of button.closest('.pwr-inner').querySelectorAll('[data-pwr-relation]')){
      tab.setAttribute('aria-expanded',String(tab===button));
      tab.nextElementSibling.hidden=tab!==button;
    }
  });
  root.addEventListener('keydown',event=>{
    if(!event.target.matches('[data-pwr-sense]')||!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
    const tabs=[...event.target.parentElement.children], index=tabs.indexOf(event.target);
    const next=event.key==='Home'?0:event.key==='End'?tabs.length-1:
      (index+(event.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;
    event.preventDefault();
    tabs[next].click();
    tabs[next].focus();
  });
  function openQuireLink() {
    const match=/^#similar-words-(quire|sense|cept)$/.exec(location.hash);
    if(!match)return;
    document.querySelector('nav.tabs [data-tab="similar"]')?.click();
    root.querySelector('[data-filter=series][data-value='+match[1]+']')?.click();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',openQuireLink);
  else openQuireLink();
  window.addEventListener('hashchange',openQuireLink);
})();
