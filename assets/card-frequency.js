window.CardFrequency=(()=>{
 const labels=['Самые частые','Распространённые','Редкие'];
 const [often,common]=CardBands.map(row=>new Set(row.split(' ')));
 const normalize=text=>text.toLowerCase().replaceAll('’',"'").match(/[a-z]+(?:'[a-z]+)?/g)||[];
 function band(text){
  const words=normalize(text);
  if(!words.length)return 1;
  return Math.max(...words.map(w=>often.has(w)?0:common.has(w)?1:2));
 }
 function read(key){
  let saved;
  try{saved=JSON.parse(localStorage.getItem(key))}catch{}
  return {enabled:saved?.enabled!==false,sync:saved?.sync!==false,only:saved?.only===true,band:['0','1','2'].includes(saved?.band)?saved.band:'all'};
 }
 function visible(s,i){return !s.enabled||!s.only||s.band==='all'||+s.band===i}
 function rank(s,i){return !s.enabled?0:+s.band===i?-1:i}
 function controls(node,s,update){
  node.classList.add('cf-controls');
  node.innerHTML='<b>Частота</b><select aria-label="Режим частоты" data-cf="enabled"><option value="1">Синхронизировать</option><option value="0">Выключить</option></select>'+
   ['Все',...labels].map((label,i)=>'<button type="button" data-cf-band="'+(i?i-1:'all')+'">'+label+'</button>').join('')+
   '<select aria-label="Применение частоты" data-cf="only"><option value="0">Порядок</option><option value="1">Исключительно</option></select>'+
   '<label><input type="checkbox" data-cf="solo"> Без основной сортировки</label>';
  function refresh(){
   for(const el of node.querySelectorAll('[data-cf]')){
    const name=el.dataset.cf;
    if(name==='solo')el.checked=!s.sync;else el.value=Number(s[name]);
    el.disabled=!s.enabled&&name!=='enabled';
   }
   for(const b of node.querySelectorAll('[data-cf-band]')){
    b.disabled=!s.enabled;b.setAttribute('aria-pressed',b.dataset.cfBand===s.band);
   }
  }
  node.addEventListener('change',e=>{
   const name=e.target.dataset.cf;if(!name)return;
   e.stopPropagation();
   if(name==='solo')s.sync=!e.target.checked;else s[name]=e.target.value==='1';
   refresh();update();
  });
  node.addEventListener('click',e=>{
   const b=e.target.closest('[data-cf-band]');if(!b)return;
   e.stopPropagation();s.band=b.dataset.cfBand;refresh();update();
  });
  refresh();
 }
 return {labels,band,rank,visible,controls,read};
})();
