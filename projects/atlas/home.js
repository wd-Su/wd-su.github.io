(() => {
 const {D,root,base,qs,esc,nodes,items,groups,topics,categories,parent,topic,entries,preview,cover,topicURL,itemURL,examples,example,link,matches,icon}=Atlas;
 const count=n=>entries(n.id).length;
 const related=n=>D.tasks.filter(t=>t.topics.includes(n.id));
 const network=qs('#network');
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
  if(mode==='task'&&task){
   qs('#mission').value=task.id;
   network.innerHTML=`<div class="at-route">${task.topics.map((id,i)=>{const n=nodes.get(id);return `<article style="--ink2:${parent(n).color}"><a class="at-art x-${n.id}" data-node="${id}" href="${topicURL(id)}">${picture(n)}</a>${node(n,i)}<p>${esc(n.desc)}</p></article>`}).join('')}</div>`;
   detail(nodes.get(task.topics[0]));return;
  }
  const branches=(list,side)=>`<div class="at-side ${side}">${list.map(g=>`<div data-branch="${g.id}" class="at-branch" style="--ink2:${g.color};flex-grow:${Math.max(1,categories(g.id).length)}"><button class="at-fork" data-group="${g.id}">${icon(g.id,22)}<strong>${esc(g.title)}</strong></button><div class="at-leaves">${categories(g.id).map(n=>node(n)).join('')}</div></div>`).join('')}</div>`;
  const a=[],b=[];
  for(const [i,g] of groups.entries())(i%2===0?a:b).push(g);
  network.innerHTML=`<div class="at-net"><svg id="wires" aria-hidden="true"></svg>${branches(a,'west')}<div class="at-hub"><b>创作</b><small>${D.items.length} 份</small></div>${branches(b,'east')}</div>`;
  detail(active);wire();
 }
 function wire(){
  const svg=qs('#wires');if(!svg||!svg.clientWidth)return;
  const area=svg.getBoundingClientRect();
  const center=e=>{const b=e.getBoundingClientRect();return [b.left+b.width/2-area.left,b.top+b.height/2-area.top]};
  const mid=center(qs('.at-hub'));let shapes='';
  const curve=(a,b,stroke,cls)=>{const dx=(b[0]-a[0])*.58;shapes+=`<path fill="none" stroke="${stroke}" class="${cls}" d="M${a[0]} ${a[1]} C${a[0]+dx} ${a[1]},${b[0]-dx} ${b[1]},${b[0]} ${b[1]}"/>`;};
  network.querySelectorAll('.at-branch').forEach(el=>{
   const pos=center(el.querySelector('button')),color=nodes.get(el.dataset.branch).color;
   curve(mid,pos,color,'trunk');
   el.querySelectorAll('.at-leaf').forEach(t=>{const r=t.getBoundingClientRect(),left=el.closest('.west');const dst=[(left?r.right:r.left)-area.left,center(t)[1]];
    curve(pos,dst,color,t.classList.contains('chosen')?'lit':t.classList.contains('neighbor')?'near':'twig')
   });
  });
  svg.innerHTML=shapes;
 }
 new ResizeObserver(wire).observe(network);
 function focusNode(e){const a=e.target.closest('[data-node]');if(a&&a.dataset.node!==active.id){detail(nodes.get(a.dataset.node));wire()}}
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
   mode=d.mode||'task';task=mode==='all'?null:D.tasks.find(r=>r.id===d.route)||D.tasks[0];draw();
  }else if('group' in d){
   area=d.group;renderCards();if(btn.classList.contains('at-fork'))qs('#topics').scrollIntoView({behavior:'smooth'});
  }
 });
 const field=qs('#query'),found=qs('#found');
 function search(){
  const s=field.value.trim().toLowerCase();
  found.hidden=!s;if(!s)return;
  const ns=D.nodes.filter(n=>n.type!=='group'&&(n.title+' '+(n.headline||'')).toLowerCase().includes(s));
  const result=D.items.filter(t=>matches(t,s)).sort((a,b)=>Number(b.name.toLowerCase().includes(s))-Number(a.name.toLowerCase().includes(s)));
  const line=(a,b,href)=>`<a href="${href}"><span>${esc(a)}</span><small>${esc(b)} ↗</small></a>`;
  found.innerHTML=ns.slice(0,6).map(n=>line(n.title,n.type==='topic'?'专题':parent(n).title,n.type==='topic'?topicURL(n.id):topicURL(n.parent,{section:n.id}))).join('')+result.map(t=>line(t.name,topic(t).title,itemURL(t))).join('')||'没有匹配的分类或资料';
 }
 field.oninput=field.onfocus=search;field.onkeydown=e=>{if(e.key==='Escape')found.hidden=true;if(e.key==='Enter')found.querySelector('a')?.click()};
 document.addEventListener('click',e=>{if(!e.target.closest('.at-search'))found.hidden=true});
 document.addEventListener('keydown',e=>{if(e.key==='/'&&!document.querySelector('dialog[open]')&&e.target!==field){e.preventDefault();field.focus()}});
 const route=new URLSearchParams(location.search).get('route');
 if(route)task=D.tasks.find(t=>t.id===route);if(task)mode='task';
 draw();renderCards();document.fonts.ready.then(wire);
})();
