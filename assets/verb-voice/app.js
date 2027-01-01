(() => {
  const {groups,entries,catalog,topics} = window.VerbVoiceStudy;
  const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const highlight = text => escape(text).replace(/\[([^\]]+)\]/g,'<mark>$1</mark>');
  const topicGroups = topics.map(({id,title,colors})=>[id,title,...colors]);
  const voices = [['transitivity','Переходные и непереходные глаголы'],['middle','Активная форма с пассивным смыслом']];
  const uses = {
    transitive:'Употребление с прямым дополнением.',
    intransitive:'Употребление без прямого дополнения. Предлог может вводить обстоятельство или отдельное дополнение.',
    both:'Сравните, как меняется значение или структура глагола с прямым дополнением и без него.',
  };
  const button = (key,id,label,selected) => '<button type="button" data-vvoice-'+key+'="'+id+'" aria-pressed="'+selected+'">'+escape(label)+'</button>';
  const colors = ([,,ink,tint]) => '--vv-ink:'+ink+';--vv-tint:'+tint;
  const irregular = {be:'am are is was were been being',have:'has had having',do:'does did done doing',say:'says said',go:'goes went gone going',lie:'lies lying lay lain'};
  function emphasizeEnglish(text,word) {
    if (!text || text.includes('[')) return text;
    const spellings=new Set([word,word+'s',word+'es',word+'ing',word+'ed',
      word+'d',word.slice(0,-1)+'ing',...(catalog.get(word)?.forms||[]).flatMap(form=>form.split(/\s*\/\s*/)),
      ...(irregular[word]||'').split(' ')]);
    if (/[^aeiou]y$/.test(word)) spellings.add(word.slice(0,-1)+'ies');
    if (/[^aeiou][aeiou][^aeiouwxy]$/.test(word)) {
      spellings.add(word+word.at(-1)+'ing');
      spellings.add(word+word.at(-1)+'ed');
    }
    const match=[...text.matchAll(/\b[a-z]+\b/gi)].find(item=>spellings.has(item[0].toLowerCase()));
    return match ? text.slice(0,match.index)+'['+match[0]+']'+text.slice(match.index+match[0].length) : text;
  }
  function example(usage,word) {
    const [,en,ru]=usage;
    const translated=ru?.includes('[') ? ru : (window.VerbVoiceRussian?.[word]?.[ru] || ru);
    return '<div class="vvoice-example"><p lang="en">'+highlight(emphasizeEnglish(en,word))+
      '</p><p lang="ru">'+highlight(translated)+'</p></div>';
  }

  window.mountVerbVoice = host => {
    let section='transitivity', group='all', view='table';
    const chosen=new Map();
    host.innerHTML='<section class="vvoice"><header class="vhub-intro"><h4>Глаголы и залог</h4></header>'+
      '<div class="vvoice-nav" role="group" aria-label="Глаголы и залог"></div>'+
      '<div class="vvoice-nav vvoice-topics" role="group" aria-label="Тематические группы"></div>'+
      '<div class="vvoice-tools"><div class="vvoice-nav" role="group" aria-label="Вид списка">'+
      button('view','table','Таблица',true)+button('view','cards','Индивидуальные карточки',false)+
      '</div><label>Поиск <input type="search" placeholder="Глагол или перевод"></label></div>'+
      '<p class="vvoice-count" role="status"></p><div class="vvoice-results"></div></section>';
    const root=host.querySelector('.vvoice'), [modes,subgroups,views]=root.querySelectorAll('.vvoice-nav');
    const search=root.querySelector('input'), results=root.querySelector('.vvoice-results'), count=root.querySelector('.vvoice-count');
    const choices=()=>section==='middle'?topicGroups:groups;
    const labelsFor=entry=>section==='middle'?['Активный залог','Пассивный залог']:
      entry.group==='both'?['Переходный','Непереходный']:[groups.find(([id])=>id===entry.group)[1]];
    function cardContent(entry,index) {
      const current=entry.usages[index];
      const [,name]=choices().find(([id])=>id===entry.group);
      const labels=labelsFor(entry);
      return '<h5 lang="en">'+window.verbLink(entry.word)+'</h5><p class="vvoice-meaning" lang="ru">'+escape(current[0])+'</p>'+
        '<span class="vvoice-badge">'+escape(name)+'</span>'+
        (labels.length===2?'<div class="vvoice-switch" role="group" aria-label="Употребление '+escape(entry.word)+'">'+
          labels.map((label,i)=>button('example',String(i),label,i===index)).join('')+'</div>':'')+
        '<div aria-live="polite">'+example(current,entry.word)+'</div>'+
        (entry.detail&&index===0?'<p class="vvoice-detail">'+escape(entry.detail)+'</p>':'');
    }
    function table(rows) {
      const headings=['Глагол','Значение и группа','Примеры с переводом'];
      return '<div class="vvoice-scroll" role="region" aria-label="Таблица глаголов" tabindex="0"><table><thead><tr>'+
        headings.map(label=>'<th scope="col">'+label+'</th>').join('')+'</tr></thead><tbody>'+
        rows.map(entry=> {
          const labels=labelsFor(entry), info=choices().find(([id])=>id===entry.group);
          return '<tr style="'+colors(info)+'"><th scope="row" lang="en">'+window.verbLink(entry.word)+'</th>'+
            '<td><span class="vvoice-badge">'+escape(info[1])+'</span>'+entry.usages.map((usage,i)=>
            '<p><small>'+escape(labels[i])+'</small> '+escape(usage[0])+'</p>').join('')+'</td><td>'+
            entry.usages.map((usage,i)=>'<div class="vvoice-table-example"><small>'+escape(labels[i])+'</small>'+example(usage,entry.word)+'</div>').join('')+
            '</td></tr>';
        }).join('')+'</tbody></table></div>';
    }
    function render() {
      const data=section==='middle'?topics.flatMap(topic=>topic.entries):entries;
      const query=search.value.toLocaleLowerCase().trim();
      const rows=data.filter(entry=>(group==='all'||group===entry.group)&&(!query||
        [entry.word,...entry.usages.map(usage=>usage[0])].some(text=>text?.toLocaleLowerCase().includes(query))));
      count.textContent='Показано '+rows.length+' из '+data.length;
      const topic=topics.find(item=>item.id===group);
      const note=section==='middle'?topic?.note || 'Активная форма может описывать свойство или процесс. Пассивная конструкция с be и V3 описывает действие над предметом. Не у всех активных примеров возможен пассив с тем же подлежащим и тем же смыслом.':
        uses[group] || '';
      results.innerHTML=(rows.length ? view==='table'?table(rows):'<div class="vvoice-grid">'+rows.map(entry=>
        '<article class="vvoice-card" data-vvoice-word="'+escape(entry.group+'/'+entry.word)+'" style="'+colors(choices().find(([id])=>id===entry.group))+'">'+
        cardContent(entry,chosen.get(entry.group+'/'+entry.word)||0)+'</article>').join('')+'</div>' :
        '<p>Совпадений нет.</p>')+(note?'<p class="vvoice-note">'+escape(note)+'</p>':'');
    }
    function update() {
      modes.innerHTML=voices.map(([id,label])=>button('section',id,label,id===section)).join('');
      subgroups.innerHTML=button('group','all','Общий список',group==='all')+choices().map(info=>
        button('group',info[0],info[1],info[0]===group).replace('<button','<button style="'+colors(info)+'"')).join('');
      views.querySelectorAll('button').forEach(item=>item.setAttribute('aria-pressed',String(item.dataset.vvoiceView===view)));
      render();
    }
    root.addEventListener('click',event=>{
      const control=event.target.closest('button');
      if(!control)return;
      const sectionId=control.dataset.vvoiceSection, groupId=control.dataset.vvoiceGroup, viewId=control.dataset.vvoiceView;
      const index=control.dataset.vvoiceExample;
      if(index!==undefined) {
        const card=control.closest('[data-vvoice-word]');
        const key=card.dataset.vvoiceWord;
        const entry=(section==='middle'?topics.flatMap(topic=>topic.entries):entries).find(item=>item.group+'/'+item.word===key);
        chosen.set(key,Number(index));
        card.innerHTML=cardContent(entry,Number(index));
        card.querySelector('[data-vvoice-example="'+index+'"]').focus({preventScroll:true});
        return;
      }
      if(sectionId && section!==sectionId) { section=sectionId;group='all';search.value=''; }
      if(groupId)group=groupId;
      if(viewId)view=viewId;
      if(sectionId||groupId||viewId) {
        update();
        const key=sectionId?'section':groupId?'group':'view';
        root.querySelector('[data-vvoice-'+key+'="'+(sectionId||groupId||viewId)+'"]').focus({preventScroll:true});
      }
    });
    search.addEventListener('input',render);
    update();
  };
})();
