// 只用图录里的正面渲染图。切换视野时复用同一张 JPG。
(()=>{
 'use strict';
 const {D,esc,preview,topicURL,publicURL,copy}=Atlas;
 const samples=D.items.filter(t=>t.node==='model-8'&&t.portrait);
 if(!samples.length)return;
 const ids=new Map(samples.map(t=>[t.id,t]));
 const params=new URLSearchParams(location.search);
 const modes={pair:'全貌',face:'面部',body:'全身'};
 let view=Object.hasOwn(modes,params.get('view'))?params.get('view'):'pair';
 let side='B',right=ids.get(params.get('compare')),fixed=!!right;
 const original=AtlasDemos.model;
 document.addEventListener('DOMContentLoaded',()=>{
  const button=document.createElement('a');
  button.href=topicURL('model',{section:'model-8'});
  button.className='at-btn at-dark';
  button.textContent='角色图鉴 · '+samples.length;
  document.querySelector('#intro .at-line')?.prepend(button);
 },{once:true});

 function panel(t,key){
  const p=t.portrait;
  return `<section class="pc-panel" data-panel="${key}" aria-label="${key} · ${esc(p.label)}">
    <div class="pc-title"><b>${key}</b><h3>${esc(p.label)}</h3><span>${esc(p.brand)} · ${esc(p.format)}</span></div>
    <div class="pc-frame"><div class="pc-window"><img src="${esc(preview(t))}" width="600" height="400" alt="${esc(p.original)} 全身与面部渲染图"></div></div>
    <div class="pc-info">
     <div class="pc-meta"><strong>${esc(p.original)}</strong><span>${esc(p.rig)} · ${p.triangles.toLocaleString('en-US')} 个三角面</span></div>
     <p>${esc(t.summary)}</p>
     <div class="pc-links"><a href="${esc(t.link)}" target="_blank" rel="noopener noreferrer">${esc(t.platform)} 模型页 ↗</a>
     <a href="${esc(t.alternate)}" target="_blank" rel="noopener noreferrer">${esc(t.alternateLabel)} ↗</a></div>
    </div>
   </section>`;
 }
 AtlasDemos.model=ctx=>{
  const {root,item,select}=ctx;
  if(!item.portrait)return original(ctx);
  if(!fixed||!right||right.id===item.id)right=ids.get(item.related?.[0])||samples.find(t=>t.id!==item.id);
  if(!right){root.innerHTML=panel(item,'A');return}
  root.innerHTML=`<div class="pc" data-view="${view}">
   <div class="pc-top">
    <div class="pc-legend"><strong>角色图鉴</strong><span>静态图对照</span></div>
    <div class="pc-tools">
     <div class="pc-segment" role="group" aria-label="画面范围">${Object.entries(modes).map(([k,v])=>`<button data-view-mode="${k}" aria-pressed="${k===view}">${v}</button>`).join('')}</div>
     <button class="pc-swap" title="将 B 设为主参考" data-swap>⇄ 互换</button>
     <button data-pair-link>复制对照链接</button>
    </div>
   </div>
   <div class="pc-views">${panel(item,'A')}${panel(right,'B')}</div>
   <div class="pc-picker">
    <div class="pc-segment" role="group" aria-label="选择替换哪一侧">
     <button data-side="A">替换 A</button><button data-side="B">替换 B</button>
    </div>
    <span>点选下方角色。A 用于选集和风格参考，互换后可选用 B。</span>
   </div>
   <div class="pc-strip">${samples.map(t=>`<button data-role-id="${t.id}" title="${esc(t.portrait.original)}"><img width="90" height="64" src="${esc(preview(t))}" alt=""><span>${esc(t.portrait.label)}</span></button>`).join('')}</div>
  </div>`;
  const el=root.querySelector('.pc');
  function pairURL(base){
   const url=new URL(base);
   url.searchParams.set('id',item.id);
   url.searchParams.set('compare',right.id);
   url.searchParams.set('view',view);
   return url;
  }
  function state(){
   // 专题页在切换主参考时也会更新当前地址，等它完成后再保留对照设置。
   queueMicrotask(()=>{
    if(!el.isConnected||(!fixed&&view==='pair'))return;
    history.replaceState(null,'',pairURL(location.href));
   });
   el.dataset.view=view;
   for(const b of el.querySelectorAll('[data-view-mode]'))b.setAttribute('aria-pressed',String(b.dataset.viewMode===view));
   for(const b of el.querySelectorAll('[data-side]'))b.setAttribute('aria-pressed',String(b.dataset.side===side));
   for(const b of el.querySelectorAll('[data-role-id]')){
    const key=b.dataset.roleId;
    b.dataset.pos=key===item.id?'A':key===right.id?'B':'';
    b.setAttribute('aria-pressed',String(b.dataset.pos===side));
    b.setAttribute('aria-label',b.textContent.trim()+(b.dataset.pos?' · 当前 '+b.dataset.pos:''));
   }
  }
  function changeA(next,other){
   right=other;fixed=true;
   select(next.id);
   document.querySelector('.pc [data-role-id="'+next.id+'"]')?.focus({preventScroll:true});
  }
  el.onclick=e=>{
   const button=e.target.closest('button');
   if(!button)return;
   const d=button.dataset;
   if(d.viewMode){view=d.viewMode;fixed=true}
   if(d.side)side=d.side;
   if('swap'in d){changeA(right,item);return}
   if('pairLink'in d){
    copy(pairURL(publicURL(item)).href);return;
   }
   if(d.roleId){
    const next=ids.get(d.roleId);
    if((side==='A'?item:right)===next)return;
    if(side==='A'){changeA(next,next===right?item:right);return}
    if(next===item){changeA(right,item);return}
    right=next;fixed=true;
    el.querySelector('[data-panel=B]').outerHTML=panel(right,'B');
   }
   state();
  };
  state();
 };
})();
