(() => {
 const {D,root,base,qs,esc,nodes,items,groups,topics,categories,parent,topic,entries,preview,cover,topicURL,itemURL,examples,example,link,matches,icon}=Atlas;
 const count=n=>entries(n.id).length;
 const graph=window.createAtlasGraph();
 let task=null,mode='all',area='',lastRoute='',lastFocus='';
 qs('#census').textContent='ATLAS   /   '+groups.length+' 个领域   ·   '+topics.length+' 个专题   ·   '+D.tasks.length+' 条路线   ·   '+D.items.length+' 份参考';
 qs('#searchicon').innerHTML=icon('search',19);
 const head=n=>n.headline||n.title;
 const picture=n=>cover(n)?`<img loading="lazy" src="${esc(cover(n))}" alt="">`:`<span class="at-type">${esc(n.title.slice(0,2))}</span>`;
 const picker=qs('#mission'),board=qs('.at-atlas');
 function changeRoute(id,focus){
  if(id){lastRoute=id;lastFocus=focus}
  const url=new URL(location.href);
  if(id){url.searchParams.set('route',id);url.searchParams.set('focus',focus)}
  else{url.searchParams.delete('route');url.searchParams.delete('focus')}
  if(location.protocol!=='file:'&&location.href!==url.href)history.replaceState(null,'',url);
 }
 function locate(id){
  if(mode!=='all'){mode='all';draw()}
  graph.reveal(id);
  board.scrollIntoView({block:'nearest'});
 }
 const explorer=window.createTaskExplorer({changeRoute,locate});
 function draw(focus){
  const route=mode==='task'&&task;
  picker.hidden=!route;qs('#mapTip').hidden=!!route;
  document.querySelectorAll('#modes button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)));
  board.classList.toggle('graph-mode',!route);
  board.classList.toggle('task-mode',!!route);
  if(route){
   graph.hide();picker.value=task.id;
   explorer.show(task,focus);return;
  }
  if(lastRoute)changeRoute(null);
  graph.show();
 }
 function chooseRoute(id,focus){
  task=D.tasks.find(t=>t.id===id)||D.tasks[0];
  if(!task)return;
  mode='task';draw(focus);
 }
 function renderCards(){
  qs('#area').innerHTML=[{id:'',title:'全部'},...groups].map(g=>`<button aria-pressed="${area===g.id}" data-group="${g.id}">${esc(g.title)}</button>`).join('');
  qs('#gallery').innerHTML=topics.filter(n=>!area||n.parent===area).map(n=>{
   const g=parent(n);
   return `<article style="--ink2:${g.color}"><a href="${topicURL(n.id)}"><div class="at-art x-${n.id}">${picture(n)}</div><div class="at-info"><div class="at-label">${esc(n.title)} <small>${count(n)} 份</small></div><h3>${esc(head(n))}${icon('next')}</h3><p>${esc(n.desc)}</p></div></a></article>`;
  }).join('')||'<p>这个领域还没有专题。</p>';
 }
 qs('#mission').innerHTML=D.tasks.map(t=>`<option value="${t.id}">${esc(t.title)}</option>`).join('');
 picker.onchange=e=>chooseRoute(e.target.value);
 qs('#modes [data-mode=task]').disabled=!D.tasks.length;
 document.addEventListener('click',e=>{
  const btn=e.target.closest('button');if(!btn)return;
  const d=btn.dataset;
  if(d.mode||d.route){
   if(d.mode===mode&&!d.route)return;
   if(d.mode==='all'){mode='all';draw()}
   else chooseRoute(d.route||lastRoute,d.route?d.focus:lastFocus);
  }else if('group' in d){
   area=d.group;renderCards();if(btn.closest('#spot'))qs('#topics').scrollIntoView({behavior:'smooth'});
  }
 });
 const field=qs('#query'),found=qs('#found');
 function search(){
  const s=field.value.trim().toLowerCase();
  found.hidden=!s;if(!s)return;
  const ns=D.nodes.filter(n=>n.type!=='group'&&(n.title+' '+(n.headline||'')).toLowerCase().includes(s));
  const result=D.items.filter(t=>matches(t,s)).sort((a,b)=>Number(b.name.toLowerCase().includes(s))-Number(a.name.toLowerCase().includes(s)));
  const line=(id,a,b,href)=>`<div class="g-result"><a href="${href}"><span>${esc(a)}</span><small>${esc(b)} ↗</small></a><button data-find="${id}" aria-label="图中定位${esc(a)}">定位</button></div>`;
  const routes=D.tasks.filter(t=>(t.title+' '+t.desc).toLowerCase().includes(s));
  found.innerHTML=routes.map(t=>`<div class="g-result"><a href="?route=${encodeURIComponent(t.id)}#map"><span>${esc(t.title)}</span><small>任务路线 ↗</small></a><button data-route="${t.id}">查看</button></div>`).join('')+ns.slice(0,6).map(n=>line(n.id,n.title,n.type==='topic'?'专题':parent(n).title,n.type==='topic'?topicURL(n.id):topicURL(n.parent,{section:n.id}))).join('')+result.map(t=>line(t.id,t.name,topic(t).title,itemURL(t))).join('')||'没有匹配的分类或资料';
 }
 found.onclick=e=>{
  if(e.target.closest('[data-route]')){found.hidden=true;field.blur();return}
  const b=e.target.closest('[data-find]');if(!b)return;
  found.hidden=true;field.blur();
  locate(b.dataset.find);
 };
 field.oninput=field.onfocus=search;field.onkeydown=e=>{if(e.key==='Escape')found.hidden=true;if(e.key==='Enter')found.querySelector('a')?.click()};
 document.addEventListener('click',e=>{if(!e.target.closest('.at-search'))found.hidden=true});
 document.addEventListener('keydown',e=>{if(e.key==='/'&&!document.querySelector('dialog[open]')&&!e.target.closest('input,textarea,select,[contenteditable]')){e.preventDefault();field.focus()}});
 const route=new URLSearchParams(location.search).get('route');
 if(route)task=D.tasks.find(t=>t.id===route);if(task)mode='task';
 draw(new URLSearchParams(location.search).get('focus'));renderCards();
})();
