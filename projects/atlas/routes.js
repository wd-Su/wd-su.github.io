/* 按任务浏览。路线保留专题顺序，步骤里的候选资料由实际关联决定。 */
window.createTaskExplorer=actions=>{
 'use strict';
 const {changeRoute,locate}=actions;
 const {qs,esc,nodes,items,parent,topic,preview,cover,topicURL,itemURL,icon,routeTopics,routeEntries,referenceButton,sync}=Atlas;
 const network=qs('#network'),spot=qs('#spot'),keys=qs('#keys');
 const perPage=6;
 let task,steps,step,all,current,page,term,loadingThumbs=false;
 const art=(n,t)=>{
  const url=(t&&preview(t))||cover(n);
  return url?`<img src="${esc(url)}" alt="">`:`<span class="at-type">${esc(n.title.slice(0,2))}</span>`;
 };
 const pad=n=>String(n).padStart(2,'0');
 const link=(n,t)=>t?itemURL(t):topicURL(n.id);
 function showDetail(n,t){
  const group=parent(n),section=t&&nodes.get(t.node);
  const title=t?t.name:n.headline||n.title;
  const text=t?t.summary||t.prompt||'':n.desc;
  const trail=section?.type==='section'?n.title+' / '+section.title:group.title+' / '+n.title;
  spot.style.setProperty('--ink2',group.color);
  spot.innerHTML=`<div class="at-label">${icon(group.id)}<span>${esc(trail)}</span></div>
   <a class="at-art x-${n.id}" href="${link(n,t)}" aria-label="打开${esc(title)}">${art(n,t)}</a>
   <div class="at-info"><h2>${esc(title)}</h2><p>${esc(text)}</p>
    ${t?`<div class="at-line task-save">${referenceButton(t.id)}<button class="at-btn" data-keep="${t.id}"></button></div>`:''}
    <div class="task-foot"><button data-locate="${t?.id||n.id}">图中定位</button>
    <a class="at-action" href="${link(n,t)}">${t?'打开资料':'进入专题'} ${icon('arrow')}</a></div></div>`;
  if(t)sync();
  if(t?.scope==='archive'&&!window.PLATES&&!loadingThumbs){
   loadingThumbs=true;
   const script=document.createElement('script');
   script.src=Atlas.src('thumbs.js');
   script.onload=()=>{
    const picture=qs('.task-mode #spot .at-art');
    if(picture&&current?.scope==='archive')picture.innerHTML=art(steps[step],current);
   };
   script.onerror=()=>{loadingThumbs=false};
   document.head.append(script);
  }
 }
 function mark(a){
  current=a;
  for(const b of network.querySelectorAll('[data-asset]'))b.setAttribute('aria-pressed',String(b.dataset.asset===a?.id));
  showDetail(steps[step],a);
  changeRoute(task.id,a?.id||steps[step].id);
 }
 function list(focus){
  const q=term.trim().toLowerCase().split(/\s+/);
  const result=term.trim()?all.filter(a=>{
   const text=[a.name,nodes.get(a.node).title,...a.tags,a.summary].join(' ').toLowerCase();
   return q.every(k=>text.includes(k));
  }):all;
  const end=Math.max(0,Math.ceil(result.length/perPage)-1);
  page=Math.max(0,Math.min(page,end));
  const slice=result.slice(page*perPage,(page+1)*perPage);
  qs('#taskCount').textContent=term.trim()?result.length+' / '+all.length+' 份':all.length+' 份';
  qs('#taskResults').innerHTML=slice.map(a=>`<div class="task-result"><button data-asset="${a.id}" title="${esc(a.name)}"><b>${esc(a.name)}</b></button>
   <a href="${itemURL(a)}" aria-label="打开${esc(a.name)}" title="直接打开这份资料">${icon('next',14)}</a></div>`).join('')||
   `<span class="task-empty">${all.length?'没有匹配的资料，试试更短的关键词。':'此步骤暂时没有关联资料。'}</span>`;
  const pager=qs('#taskPager');
  pager.hidden=!end;
  qs('span',pager).textContent=page+1+' / '+(end+1);
  qs('[data-turn="-1"]',pager).disabled=page===0;
  qs('[data-turn="1"]',pager).disabled=page===end;
  mark(slice.find(a=>a.id===focus)||slice[0]);
 }
 function ensureVisible(){
  const track=qs('.at-route'),card=track?.querySelector('[aria-pressed=true]')?.parentElement;
  if(!card||track.scrollWidth<=track.clientWidth)return;
  if(card.offsetLeft<track.scrollLeft||card.offsetLeft+card.offsetWidth>track.scrollLeft+track.clientWidth)
   track.scrollLeft=card.offsetLeft-(track.clientWidth-card.offsetWidth)/2;
 }
 new ResizeObserver(ensureVisible).observe(network);
 function activate(index,focus){
  step=index;
  const n=steps[index];
  all=routeEntries(task,n.id);term='';qs('#taskQuery').value='';
  page=Math.floor(Math.max(0,all.findIndex(t=>t.id===focus))/perPage);
  const buttons=network.querySelectorAll('[data-step]');
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===step)));
  ensureVisible();
  const g=parent(n);
  qs('.task-collection').style.setProperty('--ink2',g.color);
  qs('#taskTopic').textContent=n.title;
  keys.innerHTML=`<span class="key-dot"></span><strong>步骤 ${step+1} / ${steps.length}</strong>
   <a id="routeSubject" data-topic="${n.id}" href="${topicURL(n.id)}">${esc(n.title)}专题 ↗</a>
   <div class="route-step-nav"><button data-shift-step="-1" ${step?'':'disabled'}>← 上一步</button><button data-shift-step="1" ${step+1<steps.length?'':'disabled'}>下一步 →</button></div>`;
  list(focus);
 }
 function show(route,focus){
  task=route;
  steps=routeTopics(route).map(id=>nodes.get(id)).filter(Boolean);
  const item=items.get(focus),node=nodes.get(focus);
  const owner=item?topic(item).id:node?.type==='section'?node.parent:focus;
  const start=steps.findIndex(t=>t.id===owner);
  const target=node?.type==='section'?routeEntries(task,owner).find(a=>a.node===focus)?.id:focus;
  const total=steps.reduce((v,n)=>v+routeEntries(task,n.id).length,0);
  network.innerHTML=`<div class="task-title"><div><h2>${esc(task.title)}</h2><p>${esc(task.desc)}</p></div>
   <span>${steps.length} 个步骤 · ${total} 份参考</span></div>
   <div class="at-route" aria-label="选择任务步骤" style="--steps:${Math.min(5,steps.length)}">
    ${steps.map((n,i)=>{
     const rows=routeEntries(task,n.id);
     return `<article style="--ink2:${parent(n).color};--order:${Math.min(5,i)}">
      <button data-node="${n.id}" data-step="${i}" aria-pressed="false">
       <span class="step-n">${pad(i+1)}</span>
       <span class="step-cover at-art x-${n.id}">${art(n,rows[0])}</span>
       <span class="step-name"><b>${esc(n.title)}</b><small>${rows.length} 份</small></span>
      </button></article>`;
    }).join('')}
   </div>
   <div class="task-collection"><div class="task-head">
    <b id="taskTopic"></b><span id="taskCount"></span>
    <label>${icon('search',15)}<input type="search" placeholder="筛选这一步的资料" id="taskQuery" aria-label="筛选这一步的资料"></label>
   </div>
   <div id="taskResults"></div>
   <div id="taskPager" hidden><button data-turn="-1" aria-label="上一页">←</button><span></span><button data-turn="1" aria-label="下一页">→</button></div>
   </div>`;
  qs('#taskQuery').oninput=e=>{term=e.target.value;page=0;list(current?.id)};
  activate(start>=0?start:0,target);
 }
 network.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  const d=b.dataset;
  if(d.step!==undefined)activate(Number(d.step));
  if(d.turn){page+=Number(d.turn);list()}
  if(d.asset)mark(items.get(d.asset));
 });
 keys.addEventListener('click',e=>{
  const b=e.target.closest('[data-shift-step]');
  if(!b)return;
  activate(step+Number(b.dataset.shiftStep));
  qs('[data-step="'+step+'"]',network)?.focus({preventScroll:true});
 });
 spot.addEventListener('click',e=>{
  const b=e.target.closest('[data-locate]');
  if(b)locate(b.dataset.locate);
 });
 return {show};
};
