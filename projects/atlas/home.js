(() => {
 const {D,root,base,qs,esc,nodes,items,groups,topics,categories,parent,topic,entries,preview,cover,topicURL,itemURL,examples,example,link,matches,icon}=Atlas;
 const count=n=>entries(n.id).length;
 const related=n=>D.tasks.filter(t=>t.topics.includes(n.id));
 const network=qs('#network');
 const graph=window.createAtlasGraph();
 let active=nodes.get('art')||topics[0],task=null,mode='all',area='';
 qs('#census').textContent='ATLAS   /   '+groups.length+' 个领域   ·   '+topics.length+' 个专题   ·   '+D.items.length+' 份参考';
 qs('#searchicon').innerHTML=icon('search',19);
 const head=n=>n.headline||n.title;
 const picture=n=>cover(n)?`<img loading="lazy" src="${esc(cover(n))}" alt="">`:`<span class="at-type">${esc(n.title.slice(0,2))}</span>`;
 const detail=n=>{
  active=n;
  const g=parent(n),highlight=new Set(task?task.topics:related(n).flatMap(r=>r.topics));
  network.querySelectorAll('[data-node]').forEach(el=>{
   el.classList.toggle('chosen',el.dataset.node===n.id);el.classList.toggle('neighbor',highlight.has(el.dataset.node));
  });
  network.querySelectorAll('.at-branch').forEach(el=>el.classList.toggle('here',el.dataset.branch===g.id));
  const sub=categories(n.id).filter(s=>D.items.some(t=>t.node===s.id));
  qs('#spot').style.setProperty('--ink2',g.color);
  qs('#spot').innerHTML=`<div class="at-label">${icon(g.id)} ${esc(g.title)}<small>${count(n)} 份</small></div>
    <a class="at-art x-${n.id}" href="${topicURL(n.id)}" aria-label="浏览${esc(n.title)}">${picture(n)}</a>
    <div class="at-info"><h2>${esc(head(n))}</h2><p>${esc(n.desc)}</p>
    <div class="at-small">${sub.slice(0,3).map(s=>`<a href="${topicURL(n.id,{section:s.id})}">${esc(s.title)}</a>`).join('')}</div>
    <a class="at-action" href="${topicURL(n.id)}">进入${esc(n.title)}专题 ${icon('arrow')}</a></div>`;
  qs('#keys').innerHTML=task?`<strong>${esc(task.title)}</strong> ${esc(task.desc)}`:`<span class="key-dot"></span> 关联任务　${related(n).map(t=>`<button data-route="${t.id}">${esc(t.title)}</button>`).join('')||'自由组合'}`;
 };
 function node(n,i){
  return `<a class="at-leaf" href="${topicURL(n.id)}" data-node="${n.id}" style="--ink2:${parent(n).color}"><i>${i!=null?i+1:''}</i><b>${esc(n.title)}</b><small>${count(n)}</small></a>`;
 }
 function draw(){
  qs('#mission').hidden=mode!=='task';qs('#mapTip').hidden=mode==='task';
  document.querySelectorAll('#modes button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)));
  qs('.at-atlas').classList.toggle('graph-mode',mode==='all');
  if(mode==='task'&&task){
   graph.hide();
   qs('#mission').value=task.id;
   network.innerHTML=`<div class="at-route">${task.topics.map((id,i)=>{const n=nodes.get(id);return `<article style="--ink2:${parent(n).color}"><a class="at-art x-${n.id}" data-node="${id}" href="${topicURL(id)}">${picture(n)}</a>${node(n,i)}<p>${esc(n.desc)}</p></article>`}).join('')}</div>`;
   detail(nodes.get(task.topics[0]));return;
  }
  graph.show();
 }
 function focusNode(e){if(mode!=='task')return;const a=e.target.closest('[data-node]');if(a&&a.dataset.node!==active.id){detail(nodes.get(a.dataset.node))}}
 network.addEventListener('pointerover',e=>{if(e.pointerType!=='touch')focusNode(e)});
 network.addEventListener('focusin',focusNode);
 function renderCards(){
  qs('#area').innerHTML=[{id:'',title:'全部'},...groups].map(g=>`<button aria-pressed="${area===g.id}" data-group="${g.id}">${esc(g.title)}</button>`).join('');
  qs('#gallery').innerHTML=topics.filter(n=>!area||n.parent===area).map(n=>{
   const g=parent(n);
   return `<article style="--ink2:${g.color}"><a href="${topicURL(n.id)}"><div class="at-art x-${n.id}">${picture(n)}</div><div class="at-info"><div class="at-label">${esc(n.title)} <small>${count(n)} 份</small></div><h3>${esc(head(n))}${icon('next')}</h3><p>${esc(n.desc)}</p></div></a></article>`;
  }).join('')||'<p>这个领域还没有专题。</p>';
 }
 qs('#mission').innerHTML=D.tasks.map(t=>`<option value="${t.id}">${esc(t.title)}</option>`).join('');
 qs('#mission').onchange=e=>{task=D.tasks.find(x=>x.id===e.target.value);draw()};
 qs('#modes [data-mode=task]').disabled=!D.tasks.length;
 document.addEventListener('click',e=>{
  const btn=e.target.closest('button');if(!btn)return;
  const d=btn.dataset;
  if(d.mode||d.route){
   if(d.mode===mode&&!d.route)return;
   mode=d.mode||'task';task=mode==='all'?null:D.tasks.find(r=>r.id===d.route)||D.tasks[0];draw();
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
  found.innerHTML=ns.slice(0,6).map(n=>line(n.id,n.title,n.type==='topic'?'专题':parent(n).title,n.type==='topic'?topicURL(n.id):topicURL(n.parent,{section:n.id}))).join('')+result.map(t=>line(t.id,t.name,topic(t).title,itemURL(t))).join('')||'没有匹配的分类或资料';
 }
 found.onclick=e=>{
  const b=e.target.closest('[data-find]');if(!b)return;
  found.hidden=true;field.blur();
  if(mode!=='all'){mode='all';task=null;draw()}
  graph.reveal(b.dataset.find);
  qs('.at-atlas').scrollIntoView({block:'nearest'});
 };
 field.oninput=field.onfocus=search;field.onkeydown=e=>{if(e.key==='Escape')found.hidden=true;if(e.key==='Enter')found.querySelector('a')?.click()};
 document.addEventListener('click',e=>{if(!e.target.closest('.at-search'))found.hidden=true});
 document.addEventListener('keydown',e=>{if(e.key==='/'&&!document.querySelector('dialog[open]')&&e.target!==field){e.preventDefault();field.focus()}});
 const route=new URLSearchParams(location.search).get('route');
 if(route)task=D.tasks.find(t=>t.id===route);if(task)mode='task';
 draw();renderCards();
})();
