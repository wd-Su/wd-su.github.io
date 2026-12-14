(() => {
 const {D,root,base,studio,qs,esc,nodes,items,groups,topics,categories,parent,topic,entries,src,asset,preview,cover,topicURL,itemURL,examples,example,link,tags,matches,icon,admin,flash,copy,download,sync,ref}=Atlas;
 const page=document.body.dataset.mode,params=new URLSearchParams(location.search);
 const id=page==='library'?params.get('topic'):page;
 const n=topics.find(x=>x.id===id);
 if(!n){qs('main').innerHTML=`<h2>未找到这个专题</h2><a href="${root}index.html">回到创作图谱</a>`;return;}
 const g=parent(n),all=entries(id),sections=categories(id);
 let section=sections.find(x=>x.id===params.get('section'))?.id||'',amount=12,cleanup,shown,activeFile;
 let first=all.find(x=>x.id===params.get('id'))||all.find(t=>t.node===section)||all.find(x=>x.id===n.cover)||all[0];
 if(section&&first?.node!==section)first=null;
 const label=s=>nodes.get(s)?.title||'其他';
 const exampleLink=examples[id]?`<a class="at-btn at-dark" href="${example(id)}">${id==='music'?'声景选集 · 对画试听':'打开'+examples[id][0]+'全屏版'} ${icon('next',15)}</a>`:'';
 document.title=(n.headline||n.title)+' · 创作资产库';
 document.documentElement.style.setProperty('--ink2',g.color);
 qs('#pathbar').innerHTML=`<a href="${root}index.html">图谱</a>／<a href="${root}index.html#topics">${esc(g.title)}</a>／<select aria-label="切换专题" id="at-switch">${groups.map(group=>`<optgroup label="${esc(group.title)}">${categories(group.id).map(t=>`<option ${t.id===id?'selected':''} value="${t.id}">${esc(t.title)}</option>`).join('')}</optgroup>`).join('')}</select>`;
 qs('#at-switch').onchange=e=>location.href=topicURL(e.target.value);
 const add=()=>D.local?`<a class="at-btn at-dark" id="at-add" href="${admin('?new='+(section||id))}">${icon('plus')}添加资料</a>`:'';
 qs('#intro').innerHTML=`<div><h1>${esc(n.headline||n.title)}</h1><p>${esc(n.desc)}</p></div><div class="at-line">${exampleLink}<a class="at-btn" href="#shelf">馆内资料　${all.length} ↓</a>${add()}</div>`;
 function open(slug,options={}){
  if(shown&&cleanup)try{cleanup()}catch{}
  cleanup=undefined;
  const t=items.get(slug);
  if(!t){qs('#featured').hidden=true;shown=null;return}
  if(topic(t).id!==n.id){location.href=itemURL(t);return}
  shown=t;activeFile=null;
  qs('#featured').hidden=false;
  const sibling=all.filter(r=>!section||r.node===section);
  const which=sibling.findIndex(x=>x.id===t.id);
  const current=qs('#selector');
  current.innerHTML=`<div class="at-line"><span class="at-eyemark">${t.scope==='sample'?'互动演示':t.scope==='archive'?'互动案例':t.scope==='link'?'曲源':'参考资料'}</span><h2>${esc(t.name)}</h2></div><div class="at-line"><select aria-label="选择演示或参考资料" id="choose">${sibling.map(k=>`<option value="${k.id}" ${t.id===k.id?'selected':''}>${esc(k.name)}</option>`).join('')}</select>
   ${sibling.length>1?'<button class="at-btn" id="step">下一份 →</button>':''}
   ${Atlas.referenceButton(t.id)}<button class="at-btn" data-keep="${t.id}"></button>${D.local?`<a href="/manage/?edit=${t.id}" class="at-btn">编辑</a>`:''}</div>`;
  qs('#choose').onchange=e=>open(e.target.value);
  if(qs('#step'))qs('#step').onclick=()=>open(sibling[(which+1)%sibling.length].id);
  const desk=qs('#bench');
  desk.innerHTML=`<div class="at-attachments at-line"></div><div id="demo"></div>`;
  const links=(t.assets||[]).map(f=>`<a href="${asset(f)}" download="${esc(f.name)}">${esc(f.name)} ↓</a>`).join('');
  const kit=t.kit?`<a href="${src(t.kit)}" download>整套 ZIP ↓</a>`:'';
  const files=(t.files||[]).map(f=>`<a href="${src(f)}" download="${esc(f.endsWith('.mp3')?t.id+'.mp3':f.split('/').pop())}">${f.endsWith('.md')?'样板说明':esc(f.split('.').pop().toUpperCase())} ↓</a>`).join('');
  qs('#caption').innerHTML=`<div class="at-row"><div class="at-tags">${tags(t)}</div><div class="at-line">
  ${t.link?`<a href="${esc(link(t))}" target="_blank" rel="noopener noreferrer">${t.scope==='archive'?'完整示例':'原始链接'} ↗</a>`:''}${kit}${files}${links}</div></div>
  ${(t.assets?.length||t.scope==='custom')?`<p class="at-copytext">${esc(t.summary)}</p>`:''}
  ${t.source||t.rights?`<p class="at-note">${esc(t.source)}　${esc(t.rights)}</p>`:''}
  <div class="at-row at-take"><details><summary>查看参考说明与提示词</summary><p class="at-copytext">${esc(t.prompt||t.summary)}</p></details>
  <div class="at-line">${Atlas.referenceButton(t.id,'参考这份作品')}<button id="take" class="at-btn">复制参考说明</button><button id="note" class="at-btn">导出说明</button><button id="share" class="at-btn">复制链接</button></div></div>`;
  function mount(i=-1){
   if(cleanup)try{cleanup()}catch{}cleanup=undefined;
   const has=t.assets?.length,attached=has&&i>=0;
   const rail=qs('.at-attachments');
   rail.hidden=!has;
   if(has)rail.innerHTML=(t.scope!=='custom'?' <button data-attachment="-1" class="at-btn" aria-pressed="'+(!attached)+'">原始演示</button>':'')+t.assets.map((f,k)=>`<button class="at-btn" data-attachment="${k}" aria-pressed="${i===k}">${esc(f.name)}</button>`).join('');
   rail.onclick=e=>{const el=e.target.closest('[data-attachment]');if(el)mount(Number(el.dataset.attachment))};
   const el=document.createElement('div');el.id='demo';qs('#demo').replaceWith(el);
   if(attached){
    const f=t.assets[i];activeFile=f;
    if(window.previewAsset)cleanup=window.previewAsset({root:el,file:f,url:asset(f)});
    else el.innerHTML=`<div class="at-text"><a href="${asset(f)}" download="${esc(f.name)}">下载 ${esc(f.name)}</a></div>`;
   }else if(t.scope==='sample'&&window.AtlasDemos?.[id]&&t.origin===id){
    const native=D.items.filter(a=>a.scope==='sample'&&a.origin===id);
    cleanup=window.AtlasDemos[id]({root:el,item:t,items:native,select:open,url:src});
   }else if(t.scope==='archive'){
    const path=t.origin==='ui'?'animation':'film',hash=t.origin==='ui'?'item':'card';
    el.innerHTML=`<iframe class="at-exhibit" src="${root}projects/${path}/index.html#${hash}/${t.id}" title="${esc(t.name)}互动演示"></iframe>`;
   }else{
    const art=preview(t)||(t.scope==='link'?'':cover(n));
    el.innerHTML=`<div class="at-text ${art?'with-art':''}">${art?`<img src="${esc(art)}" alt="">`:''}<div><div class="at-kicker">${esc(label(t.node))}</div><h2>${esc(t.name)}</h2><p>${esc(t.summary)}</p><p>${esc(t.prompt)}</p>${t.link?`<a class="at-btn at-dark" href="${esc(link(t))}" target="_blank" rel="noreferrer">${esc(t.platform||'访问来源')} ↗</a>${t.alternate?` <a class="at-btn" href="${esc(t.alternate)}" target="_blank" rel="noreferrer">${esc(t.alternateLabel)} ↗</a>`:''}`:''}${t.credit?`<details><summary>${t.platform?'查看来源':'查看署名'}</summary><p>${esc(t.credit)}</p></details>`:''}</div></div>`;
   }
  }
  mount(t.scope==='custom'&&t.assets?.length?0:-1);
  if(!options.initial||params.has('id'))history.replaceState(null,'',itemURL(t));
  qs('#take').onclick=()=>copy(ref(t));qs('#note').onclick=()=>download(t.name+'.md',ref(t));
  qs('#share').onclick=()=>copy(new URL(itemURL(t),location.href).href);
  render();relations(t);
  if(options.top)qs('#featured').scrollIntoView({block:'start'});
 }
 function relations(t){
   const rel=(t?.related||[]).map(k=>items.get(k)).filter(Boolean);
   const routes=Atlas.routesFor?.(t||n)||D.tasks.filter(r=>r.topics.includes(id));
   const other=[...new Set(routes.flatMap(r=>Atlas.routeTopics?.(r)||r.topics).filter(x=>x!==id))];
   if(!other.length)other.push(...categories(g.id).map(u=>u.id).filter(x=>x!==id));
   qs('#neighbors').innerHTML=`<h2>沿图谱继续</h2><div class="at-line">${rel.map(r=>`<a href="${itemURL(r)}">${esc(r.name)} ↗</a>`).join('')}${routes.map(r=>`<a class="at-btn" href="${root}index.html?route=${r.id}&amp;focus=${encodeURIComponent(t?.id||id)}#map">${esc(r.title)}路线 →</a>`).join('')}${other.map(k=>`<a href="${topicURL(k)}">${esc(nodes.get(k).title)} ↗</a>`).join('')}</div>`;
 }
 function card(t){
  const img=preview(t);
  const glyph=t.assets?.[0]?.key.split('.').pop()?.toUpperCase()||(t.scope==='link'?t.name:'摘录');
  return `<article class="at-card ${shown?.id===t.id?'is-active':''}"><a class="at-full" href="${itemURL(t)}" data-select="${t.id}">
    <div class="at-art" data-origin="${t.origin||''}">${img?`<img src="${esc(img)}" alt="" loading="lazy">`:`<span class="at-glyph">${esc(glyph.slice(0,20))}</span>`}</div>
    <div class="at-miniinfo"><small>${esc(label(t.node))}</small><h3>${esc(t.name)}</h3><p>${esc(t.summary||t.prompt)}</p></div></a>
    <div class="at-row at-controls"><button data-keep="${t.id}"></button><button data-select="${t.id}">打开 ↗</button>${Atlas.referenceButton(t.id,'参考','ref-card')}</div></article>`;
 }
 function render(){
  const search=qs('#filter').value;
  const filtered=all.filter(r=>(!section||section===r.node)&&matches(r,search));
  qs('#number').textContent=filtered.length+' / '+all.length;
  const addlink=qs('#at-add');if(addlink)addlink.href=admin('?new='+(section||id));
  qs('#sections').innerHTML=[{id:'',title:'全部'},...sections].map(s=>{
   const length=s.id?all.filter(x=>x.node===s.id).length:all.length;
   if(!D.local&&!length)return '';
   return `<button data-section="${s.id}" aria-pressed="${section===s.id}">${esc(s.title)} <small>${length}</small></button>`;
  }).join('');
  qs('#cards').innerHTML=filtered.length?filtered.slice(0,amount).map(card).join(''):`<div class="at-missing">${search?'没有匹配的资料，请减少关键词。':'此分类尚未收录资料。'} ${D.local?`<a href="/manage/?new=${section||id}">添加第一份 ↗</a>`:''}</div>`;
  qs('#load').innerHTML=filtered.length>amount?`<button class="at-btn" id="more">继续浏览 · 还有 ${filtered.length-amount} 份</button>`:'';
  sync();
 }
 qs('#shelf').addEventListener('click',e=>{
   const btn=e.target.closest('button,a');if(!btn)return;
   if(btn.id==='more'){amount+=16;render()}
   if('section'in btn.dataset){
    section=btn.dataset.section;amount=12;qs('#filter').value='';render();
    if(!shown||section&&section!==shown.node||!section){
     const t=all.find(x=>x.node===section)||(!section&&shown)||(!section&&all[0]);
     open(t?.id);
    }
    history.replaceState(null,'',topicURL(id,section?{section}:{}));
   }
   if(btn.dataset.select&&!e.ctrlKey&&!e.metaKey){e.preventDefault();open(btn.dataset.select,{top:true})}
 });
 qs('#filter').oninput=()=>{amount=12;render()};
 if(first)open(first.id,{initial:true});else{qs('#featured').hidden=true;render();relations()}
 if(['ui','film'].includes(id)||all.some(t=>t.scope==='archive')){
   const thumbs=document.createElement('script');thumbs.onload=render;thumbs.src=src('thumbs.js');document.head.append(thumbs)
 }
})();
