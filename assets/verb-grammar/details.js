(()=>{
  'use strict';
  const D=VerbGrammarData, V=VerbVoiceStudy;
  const html=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const catalog=new Map(VerbFormsCatalog.map(v=>[v.word,v]));
  const middle=V.topics.flatMap(t=>t.entries);
  const patterns=['V1 = V2 = V3','V2 = V3','V1 = V3','Три разные формы','Правильный'];
  const models={ing:'V-ing',to:'to + V1',both:'V-ing / to + V1',other:'Другие модели'};
  const roles={both:'Переходный и непереходный',transitive:'Переходный',intransitive:'Непереходный'};
  const tabs=['Stative / Action','Gerund / Infinitive','Неправильные глаголы и формы','Переходность и предлоги','Переходные и непереходные глаголы','Активная форма с пассивным смыслом','Синонимы'];
  const usage=([meaning,en,ru])=>({meaning,en,ru});
  const pair=({en,ru})=>`<div class="vd-pair"><div lang="en">${html(en).replace(/[\[\]]/g,'')}</div><div lang="ru">${html(ru).replace(/[\[\]]/g,'')}</div></div>`;
  const link=window.verbLink=w=>`<button type="button" class="verb-link" data-vdetail="${html(w)}" lang="en" aria-haspopup="dialog">${html(w)}</button>`;
  const records=new Map();
  for(const [w,v] of catalog){
    const state=D.stative.find(x=>x.word===w),action=D.action.find(x=>x.word===w);
    const g=D.gerundinf.find(x=>x.word===w),prep=ValencyStudy.entries.filter(x=>x[1]===w);
    const voice=V.entries.find(x=>x.word===w),mid=middle.find(x=>x.word===w);
    const badges=[state&&'Stative · '+D.stateCategories.find(c=>c.id===state.category).title,
      action&&'Action · '+D.actionCategories.find(c=>c.id===action.category).title,models[g.category],patterns[v.group-1],
      ...prep.map(x=>ValencyStudy.groups.find(a=>a[0]===x[0])[1]),roles[voice.group],mid&&'Активная форма с пассивным смыслом',v.level];
    const senses=[{meaning:v.meaning,...v.example},...[state,action,g].filter(Boolean).map(x=>({meaning:x.meaning,...x.example})),
      ...voice.usages.map(usage),...prep.map(x=>({meaning:x[2],en:x[5],ru:x[6]})),...(mid?[usage(mid.usages[0])]:[])];
    records.set(w,{v,state,action,g,prep,voice,mid,badges,senses:[...new Map(senses.reverse().map(x=>[x.meaning,x])).values()].reverse(),related:[]});
  }
  for(const g of D.gerundinf.filter(x=>!catalog.has(x.word)))records.set(g.word,{g,badges:[models[g.category]],senses:[{meaning:g.meaning,...g.example}],related:[]});
  for(const x of middle.filter(x=>!catalog.has(x.word)))records.set(x.word,{mid:x,badges:['Активная форма с пассивным смыслом'],senses:x.usages.map(usage),related:[]});

  function connect(w,other,note,example,reverse){
    const record=records.get(w);
    if(!record||w===other||record.related.some(x=>x.word===other)||record.related.length>=8)return;
    record.related.push({word:other,note,example,reverse});
  }
  for(const [a,b,note,meaning,en,ru] of window.VerbSynonyms.pairs){
    if(!records.has(b))records.set(b,{badges:['Близкое значение'],senses:[{meaning,en,ru}],related:[]});
    const context=window.VerbSynonyms.contexts.find(([words])=>words.includes(a)&&words.includes(b));
    function inContext(word){
      if(!context)return;
      const [,meaning,en,ru]=context;
      return {meaning,en:en.replace('*',word),ru};
    }
    connect(a,b,note,inContext(b),inContext(a));
    connect(b,a,note,inContext(a),inContext(b));
  }
  const modes={i:'Непереходный',t:'Трёхчастный',s:'Разделяемый',n:'Неразделяемый'};
  for(const [w,options] of Object.entries(window.VerbSynonyms.phrases)){
    for(const [other,meaning,en,ru,pattern,keys,logic,m,e,r] of options){
      const phrase={meaning,en,ru,pattern,logic},simple={meaning:m,en:e,ru:r};
      if(!records.has(other))records.set(other,{badges:[],senses:[],related:[]});
      const rec=records.get(other);
      rec.badges=['Фразовый глагол',...keys.map(k=>modes[k])];
      if(!rec.senses.some(s=>s.meaning===meaning))rec.senses.push(phrase);
      if(!records.get(w).senses.some(s=>s.meaning===m))records.get(w).senses.push(simple);
      const note=`Для «${m}» подходит ${w}. У ${other} здесь значение «${meaning}». При замене учитывайте конструкцию ${pattern}. ${logic}`;
      connect(w,other,note,phrase,simple);
      connect(other,w,note,simple,phrase);
    }
  }
  const badges=r=>`<div class="vd-tags">${[...new Set(r.badges.filter(Boolean))].map(x=>`<span>${html(x)}</span>`).join('')}</div>`;
  window.mountVerbCatalog=host=>{
    const words=[...catalog.keys()].sort();
    host.innerHTML='<div class="vd-search"><input type="search" aria-label="Поиск глагола" placeholder="Глагол или перевод"><output></output></div><div class="vd-list"></div>';
    const input=host.querySelector('input');
    function update(){
      const q=input.value.trim().toLowerCase();
      const matches=words.filter(w=>w.includes(q)||records.get(w).senses.some(x=>x.meaning.toLowerCase().includes(q)));
      host.querySelector('output').textContent=matches.length+' из '+words.length;
      host.querySelector('.vd-list').innerHTML=matches.map(w=>`<div>${link(w)}<div>${html(catalog.get(w).meaning)}</div></div>`).join('');
    }
    input.oninput=update;
    update();
  };
  function lessons(record){
    const {state,action,g,prep,voice,mid,v}=record;
    const items=t=>({label:t.meaning,...t.example,note:t.logic});
    const result=[];
    result[0]=[state,action].filter(Boolean).map(x=>({...items(x),label:(x===state?'Stative':'Action')+' · '+x.meaning}));
    if(g){
      const c=D.formComparisons[g.comparison];
      result[1]=c?[c.left,c.right].map(x=>({...x,label:x.meaning+' · '+x.label,note:c.note})):[{...items(g),label:g.pattern||models[g.category]}];
    }
    if(v){
      const notes=['Начальная форма. После модального глагола используйте её без to.','Past Simple описывает завершённое событие в прошлом.','Причастие прошедшего времени. В Perfect оно стоит после have, has или had.'];
      result[2]=v.forms.map((f,i)=>({label:`V${i+1} · ${f} — ${v.glosses[i]}`,...v.examples[i],note:patterns[v.group-1]+'. '+notes[i]}));
      result[3]=prep.flatMap(x=>(x[8]?.length?x[8]:[[x[4],x[5],x[6]]]).map(([label,en,ru])=>({label,en,ru,note:x[3]+'. '+x[7]})));
      result[4]=voice.usages.map((u,i)=>{
        const direct=voice.group==='transitive'||(voice.group==='both'&&!i);
        return {...usage(u),label:(direct?'Переходный':'Непереходный')+' · '+u[0],note:direct?'Действие направлено на объект. Он следует за глаголом без предлога.':'Здесь нет прямого дополнения. Подлежащее само действует или меняет состояние.'};
      });
    }
    if(mid)result[5]=mid.usages.map((u,i)=>({...usage(u),label:i?'Passive':'Активная форма',note:i?'Be + V3 показывает, что действие совершили над предметом.':mid.detail}));
    else if(v)result[5]=[{label:'Обычное употребление',...v.example,note:'Для этого глагола в подборке нет примера активной формы с пассивным смыслом. В таком обороте подлежащее обозначает предмет, а глагол описывает его свойство.'}];
    return result;
  }

  function show(w){
    const rec=records.get(w);
    if(!rec)return;
    const dialog=document.createElement('dialog');
    dialog.className='vd';
    dialog.setAttribute('aria-label','Глагол '+w);
    const data=lessons(rec),selected=[];
    let tab=rec.v?0:data.findIndex(x=>x?.length);
    if(tab<0)tab=6;
    dialog.innerHTML=`<article><button type="button" class="vd-close" aria-label="Закрыть">×</button><h2 lang="en">${html(w)}</h2>
      <div class="vd-top"></div>${badges(rec)}<div class="vd-tabs"></div><section></section></article>`;
    const panel=dialog.querySelector('section');
    function choices(container,list,render){
      container.innerHTML='<div class="vd-buttons"></div><div aria-live="polite"></div>';
      const bar=container.firstElementChild;
      function choose(i){
        [...bar.children].forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
        container.lastElementChild.innerHTML=render(list[i]);
      }
      list.forEach((x,i)=>{
        const b=document.createElement('button');
        b.textContent=x.label||x.meaning;
        b.onclick=()=>choose(i);
        bar.append(b);
      });
      choose(0);
    }
    choices(dialog.querySelector('.vd-top'),rec.senses,x=>pair(x)+(x.logic?'<p>'+html(x.logic)+'</p>':''));
    function compare(){
      const row=panel.querySelector('.vd-options');
      [...row.children].forEach((b,i)=>{
        const on=selected.includes(rec.related[i]);
        b.disabled=!on&&selected.length===3;
        b.setAttribute('aria-pressed',on);
      });
      const columns=[{word:w,example:selected[0]?.reverse},...selected];
      const summary=selected.map(x=>{
        const extra=x.reverse&&selected.length>1&&x.reverse.en!==columns[0].example?.en;
        return `<div class="vd-note"><p>${link(w)} / ${link(x.word)} — ${html(x.note)}</p>${extra?pair(x.reverse):''}</div>`;
      }).join('');
      panel.querySelector('.vd-result').innerHTML=`<div class="vd-columns" style="--count:${columns.length}">`+columns.map(({word,example})=>{
        const item=records.get(word),sense=example||item.senses[0];
        return `<div>${word===w?'<strong lang="en">'+html(word)+'</strong>':link(word)}<div>${html(sense.meaning)}</div>${badges(item)}${pair(sense)}</div>`;
      }).join('')+'</div>'+(selected.length?'<h3>Когда возможна замена</h3>'+summary:'');
    }
    function display(i){
      tab=i;
      dialog.querySelectorAll('.vd-tabs button').forEach(b=>b.setAttribute('aria-pressed',+b.value===tab));
      if(tab!==6){
        choices(panel,data[tab],x=>pair(x)+'<p>'+html(x.note)+'</p>');
        return;
      }
      panel.innerHTML='<p>'+(rec.related.length?'Выберите до трёх слов для сравнения.':'В подборке нет близкой замены для этого значения.')+'</p><div class="vd-options"></div><div class="vd-result" aria-live="polite"></div>';
      for(const x of rec.related){
        const b=document.createElement('button');
        b.textContent=x.word;
        b.lang='en';
        b.onclick=()=>{
          if(selected.includes(x))selected.splice(selected.indexOf(x),1);
          else if(selected.length<3)selected.push(x);
          compare();
        };
        panel.querySelector('.vd-options').append(b);
      }
      compare();
    }
    tabs.forEach((name,i)=>{
      if(!data[i]?.length&&i!==6)return;
      const b=document.createElement('button');
      b.textContent=name;
      b.value=i;
      b.onclick=()=>display(i);
      dialog.querySelector('.vd-tabs').append(b);
    });
    display(tab);
    dialog.querySelector('.vd-close').onclick=()=>dialog.close();
    dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
    dialog.onclose=()=>dialog.remove();
    document.body.append(dialog);
    dialog.showModal();
  }
  document.addEventListener('click',e=>{
    const b=e.target.closest('[data-vdetail]');
    if(b)show(b.dataset.vdetail);
  });
})();
