(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const safe = text => String(text??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const attr = s => safe(s);
  const paths = {mark:'M6 3h12v18l-6-4-6 4z',arrow:'M4 12h16m-7-7 7 7-7 7',search:'M20 20l-5-5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0',shuffle:'M3 6h3c6 0 6 12 12 12h3m-4-4 4 4-4 4M3 18h3q3 0 5-4m2-5q2-3 5-3h3m-4-4 4 4-4 4',close:'M5 5l14 14m0-14L5 19',folder:'M2 6h8l2 3h10v11H2zM2 6V3h7l3 3h8v3',add:'M5 12h14M12 5v14',ok:'M4 12l5 5L20 6',copy:'M9 8h11v13H9zM5 16H3V3h11v2'};
  const icon = id=>`<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[id]}"/></svg>`;
  document.querySelectorAll('[data-icon]').forEach(b=>b.innerHTML=icon(b.dataset.icon));
  const local=window.SHELF.local;
  if(local){$("home").href="../github-home/index.html";$("localNote").hidden=false;}
  const db = new Map(window.SHELF.items.map(t=>[t.id,t]));
  const list = ()=>[...db.values()];
  const published=list().filter(t=>t.scope!=='private');
  const samples=published.filter(t=>t.scope==='sample');
  let saved=new Set(), picks=[], uses=new Map(), page='', group='', tag='', limit=12, recent="", busy=false;
  const isPersonal=t=>t.scope==='private';
  const image=t=>t.preview||window.PLATES?.[t.id]||'';
  // 缩略图较大，先展示样板、搜索框和导入工具。加载结束后只补上缺图的卡片。
  const platesReady=new Promise(resolve=>{
    if(window.PLATES)return resolve(true);
    const script=document.createElement('script');
    script.src='thumbs.js';script.fetchPriority='low';
    script.onload=()=>{
      for(const el of document.querySelectorAll('[data-plate]')){
        const src=window.PLATES?.[el.dataset.plate];
        if(!src)continue;
        const img=new Image();img.alt='';img.src=src;el.replaceWith(img);
      }
      resolve(!!window.PLATES);
    };
    script.onerror=()=>{
      for(const el of document.querySelectorAll('[data-plate]'))el.textContent='预览暂缺，点开查看说明';
      resolve(false);
    };
    document.head.append(script);
  });
  const placeholder=t=>t.scope==='archive'?'<span data-plate="'+t.id+'">预览加载中…</span>':'<span class="wordmark">W</span>';
  const txt=s=>s.toLowerCase().replace(/\s+/g,'');
  const url=f=>f.split('/').map(encodeURIComponent).join('/');
  const key="aiworkshop.favorites.1";
  try {saved=new Set(JSON.parse(localStorage.getItem(key)||'[]').filter(id=>db.has(id)&&!isPersonal(db.get(id))));} catch {}
  let timer;
  function toast(msg){
    clearTimeout(timer);
    const el=$("toast");
    ($("detail").open?$("detail"):document.body).append(el);
    el.textContent=msg;el.hidden=false;timer=setTimeout(()=>el.hidden=true,2400);
  }
  function download(str,name){
    const a=document.createElement('a');
    a.href=URL.createObjectURL(str instanceof Blob?str:new Blob([str],{type:'text/markdown;charset=utf-8'}));
    a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);
  }
  async function copy(text){
    try{await navigator.clipboard.writeText(text);}
    catch{
      const node=document.createElement('textarea');node.value=text;
      ($("detail").open?$("detail"):document.body).append(node);
      node.select();let ok=false;try{ok=document.execCommand('copy');}catch{} node.remove();
      if(!ok){window.prompt('请复制下面的文字',text);return;}
    }
    toast('已复制到剪贴板');
  }
  const top=['word-threeline','art-screenprint','model-headland','slides-lighthouse','sheet-production','chart-bars','brand-tea','photo-soft','write-field','motion-overshoot','voice-tour','bgm-window-seat','fx-bell','word-notice','art-inkwash'];
  const order=new Map(top.map((v,i)=>[v,i]));
  published.sort((a,b)=>(order.get(a.id)??100)-(order.get(b.id)??100));
  const categories=['Word','Excel','PPT','写作','图表','绘画','建模','品牌','摄影','动效','配音','配乐','音效','界面','镜头'];
  const chip=(label,k,n)=>`<button data-cat="${k}" aria-pressed="${group===k}">${label}<small>${n}</small></button>`;
  function switchCategory(k){
    group=k;tag='';$("keyword").value='';limit=12;render();
  }
  function expandTag(t){
    return t.tags.map(x=>`<span>${safe(x)}</span>`).join('');
  }
  function render(){
    const base=page==="saved"?published.filter(t=>saved.has(t.id)):published;
    const filtered=base.filter(t=>!group||t.category===group);
    const terms=$("keyword").value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const found=filtered.filter(t=>{
      if(tag&&!t.tags.includes(tag))return false;
      const words=txt([t.id,t.name,t.summary,t.category,...t.tags,t.prompt].join(' '));
      return terms.every(w=>words.includes(w));
    });
    const pool=new Map();
    filtered.forEach(t=>t.tags.forEach(k=>pool.set(k,(pool.get(k)||0)+1)));
    const common=group?[...pool.keys()].sort((a,b)=>pool.get(b)-pool.get(a)).slice(0,10)
      :['三线表','黑白打印','低多边形','暖色','俏皮','分镜','口播','极简','演示'].filter(k=>pool.has(k));
    $("tags").innerHTML=common.map(x=>`<button class="tag" data-tag="${attr(x)}" aria-pressed="${x===tag}">${safe(x)}</button>`).join("");
    $("findTitle").textContent=page==='saved'?'收藏夹':'样板索引';
    $("cats").innerHTML=chip("全部","",base.length)+categories.map(k=>{const n=base.filter(t=>t.category===k).length;return n?chip(k,k,n):"";}).join("");
    $("count").textContent=found.length+' 份';
    $("cards").innerHTML=found.length?found.slice(0,limit).map(card).join(""):`<p class="empty">${page==='saved'&&!saved.size?'点击样板右上角的书签，收藏喜欢的风格。':'没有匹配的样板，请减少关键词或重置筛选。'}</p>`;
    $("pager").innerHTML=found.length>limit?`<button class="btn outline" id="more">再看 ${Math.min(found.length-limit,12)} 份</button>`:"";
    syncButtons();
  }
  function saveButton(t){
    return isPersonal(t)?'':`<button class="bookmark" data-save="${t.id}" aria-label="收藏${attr(t.name)}">${icon("mark")}</button>`;
  }
  function card(t){
    return `<article class="card">
      <button class="visual" data-open="${t.id}" data-kind="${t.category}" aria-label="查看${attr(t.name)}">
        ${image(t)?`<img src="${attr(image(t))}" loading="lazy" alt="">`:placeholder(t)}
      </button>${saveButton(t)}
      <div class="body">
       <div class="meta"><span>${safe(t.category)}</span><small>${isPersonal(t)?'仅限本地':t.scope==='archive'?'互动示例':t.files.map(f=>f.split('.').pop().toUpperCase()).filter(k=>k!=='MD').slice(0,2).join(' + ')}</small></div>
       <h3><button data-open="${t.id}">${safe(t.name)}</button></h3>
       <p>${safe(t.summary)}</p>
       <div class="footrow"><button class="flat" data-copy="${t.id}">${icon('copy')}复制提示词</button><button class="plus" data-add="${t.id}"></button></div>
      </div>
     </article>`;
  }
  function syncButtons(){
    $("saveCount").textContent=saved.size;
    $("basketCount").textContent=picks.length;
    document.querySelectorAll("[data-save]").forEach(b=>b.setAttribute("aria-pressed",String(saved.has(b.dataset.save))));
    document.querySelectorAll("[data-add]").forEach(b=>{
      const on=picks.includes(b.dataset.add);
      b.setAttribute("aria-pressed",String(on));
      b.innerHTML=icon(on?"ok":"add")+(on?"已加入":"加入组合");
    });
  }
  function move(id){
    if(picks.includes(id)){picks=picks.filter(p=>p!==id);uses.delete(id);}
    else{
      if(picks.length===6){toast("组合最多容纳六份，请先移除一份");return;}
      picks.push(id);
    }
    syncButtons();
    if(page==="mix")makeMix();
  }
  const baseUrl='https://wd-su.github.io/projects/studio/';
  const address=t=>baseUrl+'#sample/'+t.id;
  const filename=(t,f)=>t.category==='配乐'&&f.endsWith('.mp3')?t.id+'.mp3':f.split('/').pop();
  const publicExample=t=>t.link?.replace('../ai设计/index.html','https://wd-su.github.io/projects/film/').replace('../ai动画/index.html','https://wd-su.github.io/projects/animation/');
  const single=t=>t.prompt+'\n\n将示例主体、数据和文字替换为本次任务的实际内容。先列出拟保留的风格特征，完成后核对。'+(isPersonal(t)?'':'\n\n'+(t.link?'互动示例　'+publicExample(t):'样板说明　'+baseUrl+'samples/'+t.id+'.md'));
  function files(t){
    const original=t.files.map(f=>{
      const ext=f.split('.').pop().toLowerCase();
      const title=ext==='md'?(isPersonal(t)?f.split('/').pop():'样板说明 MD'):ext==='html'?'打开动态样板':ext.toUpperCase()+(ext==='obj'||ext==='mtl'?' 模型':' 文件');
      return `<a href="${attr(url(f))}" ${ext==='html'?'target="_blank" rel="noopener"':'download="'+attr(filename(t,f))+'"'}>${safe(title)} ${ext==='html'?'↗':'↓'}</a>`;
    }).join('');
    const origin=t.link?`<a href="${attr(t.link)}" target="_blank" rel="noopener">打开互动示例 ↗</a>`:'';
    const kit=t.kit?`<a href="${attr(url(t.kit))}" download>下载整套 ZIP ↓</a>`:"";
    return kit+origin+original+(isPersonal(t)?'':`<button data-share="${t.id}">复制样板链接</button>`)+(!original?`<button data-note="${t.id}">下载说明 MD ↓</button>`:"");
  }
  function detail(id){
    const t=db.get(id);if(!t)return;
    recent=id;
    const sound=t.files.find(f=>/\.(wav|mp3)$/i.test(f));
    const fig=image(t)?`<img src="${attr(image(t))}" alt="${attr(t.name)}预览">`:placeholder(t);
    $("inside").innerHTML=`<div class="preview">${fig}${sound?`<audio preload="metadata" controls src="${attr(url(sound))}"></audio>`:""}</div>
     <div class="details"><div class="meta">${safe(t.category)}　/　${isPersonal(t)?"本机参考":safe(id)}</div>
     <h2 id="detailTitle">${safe(t.name)}</h2><p>${safe(t.summary)}</p><div class="tokens">${expandTag(t)}</div>
     <h3>给 AI 的提示词</h3><p class="prompt">${safe(t.prompt)}</p>
     <div class="row"><button class="btn" data-copy="${t.id}">复制提示词</button><button class="plus" data-add="${t.id}"></button><a href="#mix" data-goto>查看组合 →</a></div>
     <div class="links">${files(t)}</div>
     <p class="sub">${isPersonal(t)?'此参考仅在本地可见。分享前请检查说明，原件需自行选择。':t.scope==='archive'?'打开互动示例查看更多细节，复制提示词后替换为你的项目内容。':'整套包含源文件、说明和预览。请先解压，再把所需文件与任务说明一并发给 AI。'}</p></div>`;
    syncButtons();$("detail").showModal();$("detail").scrollTop=0;
  }
  function close(){if($("detail").open)$("detail").close();}
  $("detail").onclose=()=>{
    if($("detail").open)return;
    $("inside").innerHTML="";$("toast").hidden=true;
    if(location.hash==='#sample/'+recent)history.replaceState(null,'','#browse');
  };
  $("detail").onclick=e=>{if(e.target===$("detail"))close();};
  $("close").onclick=close;
  function makeMix(){
    $("chosen").innerHTML=picks.length?picks.map((id,i)=>{
      const t=db.get(id);
      return `<article class="pick">
       ${image(t)?`<img src="${attr(image(t))}" alt="">`:t.scope==='archive'?placeholder(t):''}
       <div><strong>${i===0?'主样板':'参考 '+(i+1)}　${safe(t.name)}</strong>
       <div class="row"><button data-open="${id}">查看</button>${i?`<button data-first="${id}">设为主样板</button>`:''}
       <button data-remove="${id}">移除</button></div></div>
       <input data-fit="${id}" aria-label="借用${attr(t.name)}的哪些部分" placeholder="只借用什么？例如表格线型、标题层级、配色" value="${attr(uses.get(id)||'')}"></article>`;
    }).join(''):`<p class="empty">先去索引点「加入组合」，或从以下搭配开始。</p>`;
    if(!picks.length){
      $("chosen").innerHTML+=`<div class="presets"><button data-preset="word-threeline,word-manual">研究简报 + 分级标题</button>
      <button data-preset="art-screenprint,brand-quay,bgm-tidal-glass">海岸插画 + 品牌 + 配乐</button>
      <button data-preset="r-storyboard,snd-jcut,voice-tour">分镜 + 声音先入 + 配音</button></div>`;
    }
    compose();
  }
  function compose(){
    const privateMix=picks.some(id=>isPersonal(db.get(id)));
    $("privateWarning").hidden=!privateMix;
    $("package").hidden=$("zipNote").hidden=privateMix||!picks.length||(!local&&location.protocol==='file:');
    $("saveMix").disabled=$("copyMix").disabled=!picks.length;
    if(!picks.length){$("result").value='';return;}
    const lines=['# 创作任务','',$("brief").value.trim()||'〔请填写主题、受众、素材和交付格式〕',
      '','按下面指定的部分借用风格。当前任务的事实和要求优先。有冲突时以主样板为准，辅助样板只影响指定部分。样本文字、人物、品牌和示例数据都需要替换。'];
    picks.forEach((id,i)=>{
      const t=db.get(id);
      lines.push('',`## ${i?'辅助参考 '+(i+1):'主样板'}　${t.name}（${t.category}）`,'',
        '借用范围　'+(uses.get(id)?.trim()||(i?'提取与主样板兼容的特征，先说明采用哪些。':'以此为主体结构和视觉基准。')),t.prompt);
      if(t.scope==='sample'){
        lines.push('配套文件　'+t.files.map(f=>filename(t,f)).join('、'));
        lines.push('样板说明　'+baseUrl+'samples/'+t.id+'.md');
      }
      if(t.link)lines.push('参考示例　'+publicExample(t));
    });
    lines.push('','请先提炼要保留的具体参数，再制作成品。缺失的资料标为待补，不虚构来源。完成后按参考逐项检查。');
    $("result").value=lines.join('\n');
  }
  $("brief").oninput=compose;
  $("chosen").oninput=e=>{const id=e.target.dataset.fit;if(id){uses.set(id,e.target.value);compose();}};
  $("saveMix").onclick=()=>download($("result").value,'创作参考.md');
  $("copyMix").onclick=()=>copy($("result").value);
  // 组合包不向服务器发送任务说明，也不打包私人原件。
  const unbase64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
  window.WORKSHOP_FILES=Object.create(null);
  async function collectKit(t){
    if(isPersonal(t))throw Error();
    const file=(name,data)=>({name:t.id+'/'+name,data});
    if(t.scope==='archive'){
      if(!await platesReady||!image(t))throw Error();
      const bytes=unbase64(image(t).split(',')[1]);
      return [file(t.id+'.webp',bytes),file(t.id+'.md','# '+t.name+'\n\n'+t.summary+'\n\n'+single(t)+'\n')];
    }
    const all=[...new Set([...t.files,t.preview])];
    if(local){
      const script=document.createElement('script');
      script.src='工具/离线附件/'+t.id+'.js';
      try{
        await new Promise((resolve,reject)=>{
          script.onload=resolve;script.onerror=reject;document.head.append(script);
        });
        const data=window.WORKSHOP_FILES[t.id];
        return all.map(f=>file(filename(t,f),unbase64(data[filename(t,f)])));
      }finally{delete window.WORKSHOP_FILES[t.id];script.remove();}
    }
    return Promise.all(all.map(async f=>{
      const response=await fetch(url(f),{mode:'same-origin',credentials:'omit',redirect:'error'});
      if(!response.ok)throw Error();
      return file(filename(t,f),new Uint8Array(await response.arrayBuffer()));
    }));
  }
  $("package").onclick=async()=>{
    const button=$("package"), items=picks.map(id=>db.get(id));
    if(!items.length||button.disabled||items.some(isPersonal))return;
    button.disabled=true;button.textContent='正在整理…';
    const files=[{name:'创作参考.md',data:$("result").value}];
    try{
      for(const t of items)files.push(...await collectKit(t));
      download(window.packWorkshop(files),'创作参考.zip');
      toast('已整理 '+items.length+' 份公开样板和说明');
    }catch{toast('附件未能全部读取，请刷新后重试或单独下载');}
    finally{button.disabled=false;button.textContent='下载组合包 ZIP';}
  };
  function personal(){
    const mine=list().filter(isPersonal);
    $("personalSearch").hidden=!mine.length;
    const terms=$("myQuery").value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const matches=mine.filter(t=>terms.every(k=>txt([t.name,...t.tags,t.prompt].join(' ')).includes(k)));
    $("myCards").innerHTML=matches.length?matches.map(card).join(''):mine.length?'<p class="empty">没有匹配的私人参考，试试其他关键词。</p>':'<p class="empty">还没有私人参考。请选一份 .docx 和对应的 .md。</p>';
    $("forget").hidden=!mine.some(t=>t.id.startsWith('session-'));
    syncButtons();
  }
  $("myQuery").oninput=personal;
  async function collect(files){
    if(busy||!files.length)return;
    busy=true;$("report").textContent='正在本机读取…';
    try {
      const data=await window.readReferencePairs(Array.from(files));
      data.items.forEach(t=>{if(/^session-[a-z0-9-]+$/i.test(t.id))db.set(t.id,t);});
      $("report").textContent=['本次读入 '+data.items.length+' 份。',...data.errors].join('\n');
      $("myQuery").value="";personal();
    } catch(e){$("report").textContent="本次读取失败。请检查文件格式，或改用本机收录工具。";}
    finally{busy=false;}
  }
  for(const id of ["pairFiles","pairDir"])$(id).onchange=async e=>{await collect(e.target.files);e.target.value='';};
  $("drop").ondragover=e=>{e.preventDefault();$("drop").classList.add("drag");};
  $("drop").ondragleave=()=>$("drop").classList.remove("drag");
  $("drop").ondrop=e=>{e.preventDefault();$("drop").classList.remove("drag");collect(e.dataTransfer.files);};
  $("forget").onclick=()=>{
    for(const [id] of db)if(id.startsWith('session-')){db.delete(id);uses.delete(id);}
    picks=picks.filter(id=>db.has(id));$("report").textContent='已清空本次导入。';personal();makeMix();
  };
  document.addEventListener("click",e=>{
    const el=e.target.closest('button,a');if(!el)return;
    const d=el.dataset;
    if(el.getAttribute('href')==='#category/Word'&&location.hash==='#category/Word'){switchCategory('Word');$('finder').scrollIntoView();}
    if(d.open)detail(d.open);
    if(d.add)move(d.add);
    if(d.copy)copy(single(db.get(d.copy)));
    if(d.share)copy(address(db.get(d.share)));
    if(d.note){const t=db.get(d.note);download('# '+t.name+'\n\n'+t.summary+'\n\n'+single(t),t.name+'.md');}
    if(d.save){
      if(saved.has(d.save))saved.delete(d.save);else saved.add(d.save);
      try{localStorage.setItem(key,JSON.stringify([...saved]));}catch{toast('本次收藏只在该页面有效');}
      if(page==='saved')render();else syncButtons();
    }
    if('cat'in d){switchCategory(d.cat);if(page==='browse')history.replaceState(null,'',d.cat?'#category/'+d.cat:'#browse');}
    if('tag'in d){tag=tag===d.tag?'':d.tag;limit=12;render();}
    if('random'in d){const arr=samples.filter(t=>t.id!==recent);detail(arr[Math.floor(Math.random()*arr.length)].id);}
    if('goto'in d){close();if(page==='mix')makeMix();}
    if(d.first){picks=[d.first,...picks.filter(id=>id!==d.first)];makeMix();}
    if(d.remove)move(d.remove);
    if(d.preset){picks=d.preset.split(',').filter(id=>db.has(id));uses.clear();if(picks[1]==='word-manual')uses.set(picks[1],'仅使用 1 / 1.1 的章节编号，保持主样板黑白配色。');makeMix();syncButtons();}
    if(el.id==='more'){limit+=12;render();}
  });
  $("keyword").oninput=()=>{limit=12;render();};
  $("clear").onclick=()=>{switchCategory("");if(page==="browse")history.replaceState(null,"","#browse");};
  $("spread").innerHTML=['art-cyanotype','word-threeline','art-screenprint'].map((id,i)=>db.has(id)?`<button class="leaf l${i}" data-open="${id}" aria-label="${db.get(id).name}"><img alt="" src="${image(db.get(id))}"></button>`:'').join('');
  function route(){
    close();
    const [state,part]=location.hash.slice(1).split('/'); let category; try{category=decodeURIComponent(part||'');}catch{category='';}
    page=['mix','personal','saved'].includes(state)?state:'browse';
    $("hero").hidden=page!=='browse';
    for(const n of ['browse','mix','personal'])$(n).hidden=page!==n&&!(n==='browse'&&page==='saved');
    document.querySelectorAll('header a').forEach(a=>{if(a.hash==='#'+page)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
    if(page==='mix')makeMix();else if(page==='personal')personal();else switchCategory(state==='category'&&categories.includes(category)?category:"");
    syncButtons();
    if(state==='category')$("finder").scrollIntoView();else window.scrollTo(0,0);
    if(state==='sample'&&db.has(part)&&!isPersonal(db.get(part))){
      detail(part);
    }
  }
  window.addEventListener('hashchange',route);
  window.addEventListener('DOMContentLoaded',route);
})();