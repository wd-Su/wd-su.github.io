(() => {
  "use strict";
  const A=window.Atlas;
  const {catalog,all,get,escape:e,icon,dims}=A;
  const main=document.getElementById("main");
  const status=document.getElementById("toast");
  const coverPrompt="Use case: product-mockup. Landscape editorial photograph for the cover of a Chinese digital design specimen archive. Very wide frame about 2:1. A single handsome, ultramarine blue cloth-covered graphic-design specimen book, diagonally angled slightly counterclockwise, cover reads only 'Aa' in enormous cream high contrast serif type. Immediately next to it a smaller vermilion square paper poster with a bold black op-art concentric circle motif, and an ivory broad paper strip carrying six large solid color swatches (saffron, peach, purple, sky blue, navy, terracotta) like printer's ink tests. Broad cream stock underneath unifies the arrangement, on a light warm gray photographer's sweep. Strong graphic composition, real tactile cut paper edges and subtle halftone print texture, crisp directional daylight casting real soft-edged shadows to lower right; graphic design museum catalog art direction. Frame tightly enough to read objects, leave 7 percent breathing room. No other lettering, numbers, pencils, hands, binder clips, packaging labels, decoration or watermarks. The main focus is printed objects. The picture fills a right-hand panel of an editorial page; no web interface in the picture.";
  const storeKey="form-color-atlas.v1";
  const componentKeys=["style","palette","layout","type"];
  const first=catalog.recipe.items[0];
  let library={stars:[],mixes:[]};
  try {
    const old=JSON.parse(localStorage.getItem(storeKey));
    if(old && Array.isArray(old.stars)&&Array.isArray(old.mixes)) library={
      stars:[...new Set(old.stars.filter(id=>get(id)))],
      mixes:old.mixes.filter(m=>m && typeof m.brief==="string" && m.parts && dims.every(k=>get(m.parts[k])?.kind===k))
    };
  } catch {}
  const mix={...first.parts};
  let brief="";
  let lastView="",lastCatalog="all",query="",group="",limit=15,notice;
  const positions=new Map();
  const curatedIds=["s-bauhaus","p-grape-cellar","s-hifi","t-vertical","s-cyanotype","l-workspace","r-storyboard","s-clay","p-lemon-iris","s-punk","t-concrete","l-map","r-observatory","s-mesh","p-arctic"];
  const curated=curatedIds.map(get).filter(Boolean);
  for(let i=0;i<Math.max(...Object.values(catalog).map(c=>c.items.length));i++){
    for(const k of Object.keys(catalog)){const item=catalog[k].items[i];if(item&&!curated.includes(item))curated.push(item)}
  }
  function flash(message) {
    status.textContent=message;status.classList.add("show");clearTimeout(notice);
    notice=setTimeout(()=>status.classList.remove("show"),2100);
  }
  function persist() {
    try{localStorage.setItem(storeKey,JSON.stringify(library));return true}
    catch {flash("此浏览器仅在本次打开期间保留收藏");return false}
  }
  function saveCount(){document.getElementById("save-count").textContent=library.stars.length+library.mixes.length}
  function starButton(item) {
    const on=library.stars.includes(item.id);
    return '<button class="fav" data-star="'+item.id+'" aria-pressed="'+on+'" aria-label="'+(on?"取消收藏":"收藏")+e(item.name)+'" title="'+(on?"取消收藏":"收藏样本")+'">'+icon("bookmark")+'</button>';
  }
  function card(item){
    const cat=catalog[item.kind],href="#item/"+item.id;
    return '<article class="tile" style="--cat:'+cat.tint+'"><a class="plate-link" href="'+href+'" aria-label="查看'+e(item.name)+'">'+A.plate(item)+'</a><div class="tile-meta"><div class="tile-kind">'+cat.abbr+'<span aria-hidden="true">/</span>'+e(item.group)+'</div><div class="tile-row"><a class="tile-title" href="'+href+'">'+e(item.name)+'</a>'+starButton(item)+'</div><p class="tile-en" lang="en">'+e(item.en)+'</p></div></article>';
  }
  const hero=()=>'<section class="hero"><div class="hero-text"><h1>界面风格样本库</h1><div class="hero-en" lang="en">The Interface Atlas</div><p>翻阅视觉风格、配色、结构与文字样张，挑选喜欢的元素，组合成自己的设计提示词。</p><div class="hero-stats"><span><b>'+all.length+'</b>个样本</span><i></i><span><b>'+Object.keys(catalog).length+'</b>个分类</span><i></i><span><b>'+A.sources.length+'</b>个参考来源</span></div></div><div class="hero-img"><img src="馆藏资源/封面.webp" width="1500" height="750" alt="群青色字样书、朱红同心圆印样与六色色条并排铺在纸上"></div></section>';
  function catFromURL(){const k=location.hash.split("/")[1]?.split("?")[0];return catalog[k]?k:"all"}
  function browse() {
    const k=catFromURL();
    if(k!==lastCatalog){group="";limit=15}
    lastCatalog=k;
    const filterCat=(key,label,num)=>'<a class="chip" href="#browse'+(key==="all"?"":"/"+key)+'" '+(k===key?'aria-current="page"':'')+'>'+label+'<small>'+num+'</small></a>';
    main.innerHTML=hero()+'<section aria-label="样本索引" id="catalog"><div class="catalog-head"><div class="catalog-title"><h2>样本索引</h2><span lang="en">Collection</span></div><label class="search-box">'+icon("search")+'<input id="search" type="search" aria-label="搜索样本" placeholder="搜索风格、用途、关键词…" value="'+e(query)+'"></label></div><nav class="filters" aria-label="样本分类">'+filterCat("all","全部",all.length)+Object.entries(catalog).map(([key,c])=>filterCat(key,c.label,c.items.length)).join("")+'</nav><div id="catalog-sub"></div><div id="results"></div></section>';
    if(k!=="all"){
      const groups=[...new Set(catalog[k].items.map(i=>i.group))];
      document.getElementById("catalog-sub").innerHTML='<div class="subfilters"><label for="group">细分类别</label><select id="group"><option value="">全部'+catalog[k].abbr+'</option>'+groups.map(g=>'<option '+(g===group?"selected ":"")+'value="'+e(g)+'">'+e(g)+'</option>').join("")+'</select></div>';
    }
    results();
  }
  function results(){
    const base=lastCatalog==="all"?curated:catalog[lastCatalog].items;
    const words=query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
    const hits=base.filter(i=>{
      const terms=A.searchText(i);
      return (!group||i.group===group)&&words.every(w=>terms.includes(w));
    });
    const seen=Math.min(limit,hits.length);
    document.getElementById("results").innerHTML=(words.length||group?'<p class="result-label" role="status">找到 '+hits.length+' 个样本</p>':'')+(hits.length?'<div class="grid">'+hits.slice(0,limit).map(card).join("")+'</div><div class="more-wrap">'+(seen<hits.length?'<button class="btn" data-action="more">显示更多样本&nbsp; · &nbsp;'+seen+' / '+hits.length+'</button>':'<span class="minor">已显示全部 '+hits.length+' 个样本</span>')+'</div>':'<div class="empty"><p>没有匹配的样本。</p><button class="btn" data-action="reset">清除筛选</button></div>');
  }
  function head(title,en,sub) {
    return '<header class="view-head"><h1>'+e(title)+'</h1><span class="view-en" lang="en">'+e(en)+'</span>'+(sub?'<p>'+e(sub)+'</p>':'')+'</header>';
  }
  function partLinks(parts){
    return '<div class="preset-parts">'+dims.map(k=>'<a href="#item/'+parts[k]+'"><small>'+catalog[k].label+'</small>'+e(get(parts[k]).name)+'</a>').join("")+'</div>';
  }
  function detail(item) {
    if(!item){main.innerHTML=head("未找到这个样本","Missing specimen","此编号可能已更改。")+'<a class="btn" href="#browse">返回样本索引</a>';return}
    const cat=catalog[item.kind],isRecipe=item.kind==="recipe",isPalette=item.kind==="palette";
    main.innerHTML='<nav class="bread"><a href="#browse">样本索引</a><span>/</span><a href="#browse/'+item.kind+'">'+cat.label+'</a><span>/</span><span>'+e(item.group)+'</span></nav><header class="detail-head"><h1>'+e(item.name)+'</h1><span class="view-en" lang="en">'+e(item.en)+'</span></header><div class="detail-grid"><div><div class="detail-plate">'+A.plate(item)+'</div><div class="detail-actions"><button class="btn primary" data-apply="'+item.id+'">'+icon("mix")+(isRecipe?"用这套方案开始":"放入组合工作台")+'</button>'+starButton(item)+'<a class="text-link" href="'+e(A.offlineFile(item))+'">打开独立 HTML</a></div></div><div class="detail-info"><h2>设计特征</h2><p>'+e(item.description)+'</p><h2>适用场景</h2><p>'+e(item.use)+'</p>'+(isRecipe?'<h2>组成样本</h2>'+partLinks(item.parts):'')+'<div class="tags">'+item.tags.map(t=>'<span class="tag">'+e(t)+'</span>').join("")+'</div>'+(isPalette?'<div class="swatch-block"><h2>界面用色</h2>'+A.paletteExample(item.colors)+'</div>':'')+'</div></div>'+
    (item.colors?'<section class="swatch-block"><h2>色彩角色</h2>'+A.swatches(item.colors)+'<p class="minor">'+(isPalette?e(A.contrastNote(item.colors))+'　·　':'')+'点击色值即可复制。</p></section>':'')+
    '<section class="extra-block"><h2>设计提示词</h2><p class="prompt-box" id="item-prompt">'+e(item.prompt)+'</p><button class="btn" data-copy="item-prompt">'+icon("copy")+'复制提示词</button></section><section class="refs"><h2>参考来源</h2>'+A.refList(item.sources)+'</section>';
  }
  function mixHref(parts,context){
    const p=new URLSearchParams({...parts,brief:context||""});
    return "#mix?"+p;
  }
  function formOptions(k) {
    const groups=new Map();
    for(const item of catalog[k].items){if(!groups.has(item.group))groups.set(item.group,[]);groups.get(item.group).push(item)}
    return [...groups].map(([g,items])=>'<optgroup label="'+e(g)+'">'+items.map(i=>'<option value="'+i.id+'" '+(mix[k]===i.id?"selected":"")+'>'+e(i.name)+'</option>').join("")+'</optgroup>').join("");
  }
  function workbench(){
    const args=new URLSearchParams(location.hash.split("?")[1]||"");
    if(dims.some(k=>args.has(k))){
      for(const k of dims){const id=args.get(k);if(get(id)?.kind===k)mix[k]=id}
      if(args.has("brief"))brief=args.get("brief");
    }
    main.innerHTML=head("组合工作台","Mixing Desk","分别选取造型、五色角色、页面结构和文字排版，预览后复制整套提示词。")+
    '<div class="mix-work"><form class="mix-form" onsubmit="return false"><h2>选择样本</h2>'+componentKeys.map(k=>'<label class="field">'+catalog[k].label+'<select aria-label="'+catalog[k].label+'" data-dim="'+k+'">'+formOptions(k)+'</select></label>').join("")+
    '<label class="field wide">项目说明<textarea id="brief" placeholder="例如：给动画导演做一页分镜评审工具，标出景别、时长和修改意见。">'+e(brief)+'</textarea></label><div class="actions wide"><button type="button" class="btn" data-action="save-mix">'+icon("bookmark")+'收藏此组合</button></div></form><section><div class="mix-meta"><h2>组合预览</h2><small>以所选结构的内容为样张</small></div><div id="mix-preview"></div></section></div>'+
    '<section class="extra-block"><h2>组合提示词</h2><p class="prompt-box" id="mix-prompt"></p><button class="btn primary" data-copy="mix-prompt">'+icon("copy")+'复制组合提示词</button></section>';
    refreshMix();
  }
  function refreshMix(){
    const colors=get(mix.palette).colors;
    document.getElementById("mix-preview").innerHTML='<div class="mix-plate"><div class="frame" aria-hidden="true" inert>'+A.combinedPlate(mix)+'</div></div><div class="mix-pair">'+["style","type"].map(k=>'<figure>'+A.recoloredPlate(get(mix[k]),colors)+'<figcaption>'+catalog[k].abbr+'换色 · <a href="#item/'+mix[k]+'">'+e(get(mix[k]).name)+'</a></figcaption></figure>').join("")+'</div>';
    document.getElementById("mix-prompt").textContent=A.combinedPrompt(mix,brief);
  }
  function commitMixURL(){history.replaceState(null,"",mixHref(mix,brief));lastView=location.hash}
  function saved(){
    main.innerHTML=head("收藏夹","Saved Specimens","保存在当前浏览器。可以重新打开样本，也可以继续调整收藏的组合。")+
    (library.stars.length?'<div class="grid">'+library.stars.map(id=>card(get(id))).join("")+'</div>':'')+
    (library.mixes.length?'<section class="saved-mixes"><h2>我的组合</h2>'+library.mixes.map((m,n)=>'<article class="saved-mix"><div><a class="save-mix-link" href="'+e(mixHref(m.parts,m.brief))+'">'+e(get(m.parts.style).name+' × '+get(m.parts.palette).name)+'</a><p>'+e(get(m.parts.layout).name+' · '+get(m.parts.type).name)+'</p>'+(m.brief?'<p>'+e(m.brief)+'</p>':'')+'</div><button class="text-link" data-remove-mix="'+n+'">移出收藏</button></article>').join("")+'</section>':'')+
    (!library.stars.length&&!library.mixes.length?'<div class="empty"><p>收藏喜欢的样本后，它们会出现在这里。</p><a class="btn" href="#browse">浏览样本索引</a></div>':'');
  }
  function sources(){
    main.innerHTML=head("参考来源","Reference Shelf","馆藏条目注明各自借鉴的作品、规范或方法。示例图形、五色角色分配与中文提示词为本库编写。")+
    '<label class="search-box" style="margin-bottom:18px">'+icon("search")+'<input type="search" id="source-search" aria-label="搜索参考来源" placeholder="搜索机构、资料或借鉴方式…"></label><div id="source-results"></div>'+
    '<details class="extra-block"><summary>封面图像与原始提示词</summary><p>使用内置 ImageGen 生成了群青色布面字样书、朱红色印样与色条的静物封面。<a href="馆藏资源/封面.webp">查看封面图片</a></p><p id="cover-prompt" class="prompt-box" lang="en">'+e(coverPrompt)+'</p><button class="btn" data-copy="cover-prompt">'+icon("copy")+'复制图像提示词</button></details>'+
    '<details class="extra-block"><summary>如何扩充本地馆藏</summary><p>在「馆藏资源」中找到同类条目，沿用它的字段，填写唯一编号、名称、预览、提示词和出处。风格见 styles.js 与 modern.js，配色见 palettes.js，结构和排版见 composition.js，组合见 recipes.js。保存后刷新总索引即可看到新样本。</p><p>要同步各分类的独立 HTML，请在「馆藏资源」目录执行 <code>node 生成单页.cjs</code>。日常浏览直接打开首页即可。</p></details>';
    sourceResults("");
  }
  function sourceResults(q){
    const s=A.sources.filter(s=>(s.name+" "+s.note+" "+s.url).toLocaleLowerCase().includes(q.trim().toLocaleLowerCase()));
    document.getElementById("source-results").innerHTML='<p class="result-label">'+s.length+' 个参考页面</p><div class="source-list">'+s.map(s=>'<article class="source-row"><div><a href="'+e(s.url)+'" target="_blank" rel="noopener noreferrer">'+e(s.name)+'</a><small>'+e(new URL(s.url).hostname)+'</small></div><p>'+e(s.note)+'</p></article>').join("")+'</div>';
  }
  function render(){
    const current=location.hash||"#browse";
    if(current==="#main"){main.focus();return}
    if(lastView)positions.set(lastView,window.scrollY);
    const [route,slug]=current.slice(1).split("?")[0].split("/");
    const key=["mix","sources","saved","item"].includes(route)?route:"browse";
    document.querySelectorAll("[data-nav]").forEach(el=>{if(el.dataset.nav===(key==="item"?"browse":key))el.setAttribute("aria-current","page");else el.removeAttribute("aria-current")});
    if(key==="browse")browse();else if(key==="item")detail(get(slug));else if(key==="mix")workbench();else if(key==="saved")saved();else sources();
    document.title=(key==="item"?get(slug)?.name:({browse:"界面风格样本库",mix:"组合工作台",saved:"收藏夹",sources:"参考来源"})[key])+" · 形色档案";
    const categorySwitch=lastView.startsWith("#browse")&&current.startsWith("#browse")&&lastView!==current;
    const target=categorySwitch?Math.max(0,document.getElementById("catalog").getBoundingClientRect().top+window.scrollY-12):positions.get(current)||0;
    lastView=current;
    window.scrollTo(0,target);
  }
  async function copy(value) {
    try{await navigator.clipboard.writeText(value);flash("已复制到剪贴板");return}catch{}
    const field=document.createElement("textarea");field.value=value;field.style.cssText="position:fixed;left:0;top:0;opacity:0";
    document.body.append(field);field.select();let ok=false;
    try{ok=document.execCommand("copy")}catch{}field.remove();
    if(ok){flash("已复制到剪贴板");return}
    window.prompt("请选择并复制以下内容",value);
  }
  main.addEventListener("input",ev=>{
    if(ev.target.id==="search"){query=ev.target.value;limit=15;results()}
    if(ev.target.id==="brief"){brief=ev.target.value;document.getElementById("mix-prompt").textContent=A.combinedPrompt(mix,brief);commitMixURL()}
    if(ev.target.id==="source-search")sourceResults(ev.target.value);
  });
  main.addEventListener("change",ev=>{
    if(ev.target.id==="group"){group=ev.target.value;limit=15;results()}
    if(ev.target.dataset.dim){mix[ev.target.dataset.dim]=ev.target.value;commitMixURL();refreshMix()}
  });
  document.addEventListener("click",ev=>{
    const btn=ev.target.closest("button");
    if(!btn)return;
    const d=btn.dataset;
    if(d.star){
      const on=library.stars.includes(d.star);
      library.stars=on?library.stars.filter(id=>id!==d.star):[...library.stars,d.star];
      const written=persist();saveCount();
      if(location.hash==="#saved")saved();else{btn.setAttribute("aria-pressed",String(!on));btn.setAttribute("aria-label",(on?"收藏":"取消收藏")+get(d.star).name);btn.title=on?"收藏样本":"取消收藏"}
      if(written)flash(on?"已移出收藏夹":"已加入收藏夹");
    }
    if(d.hex)copy(d.hex);
    if(d.copy)copy(document.getElementById(d.copy).textContent);
    if(d.apply){
      const item=get(d.apply);
      if(item.kind==="recipe"){Object.assign(mix,item.parts);brief=item.brief}else mix[item.kind]=item.id;
      location.hash=mixHref(mix,brief);
    }
    if(d.action==="save-mix"){
      if(library.mixes.some(m=>dims.every(k=>m.parts[k]===mix[k])&&m.brief===brief)){flash("这个组合已在收藏夹");return}
      library.mixes.push({parts:{...mix},brief});
      const written=persist();saveCount();if(written)flash("组合已加入收藏夹");
    }
    if(d.removeMix!==undefined){library.mixes.splice(Number(d.removeMix),1);persist();saveCount();saved()}
    if(d.action==="top")window.scrollTo(0,0);
    if(d.action==="more"){const before=limit;limit+=15;results();document.querySelectorAll("#results .plate-link")[before]?.focus({preventScroll:true})}
    if(d.action==="reset"){query="";group="";limit=15;browse();document.getElementById("search").focus()}
  });
  document.querySelectorAll("[data-icon]").forEach(el=>el.innerHTML=icon(el.dataset.icon));
  saveCount();history.scrollRestoration="manual";window.addEventListener("hashchange",render);render();
})();
