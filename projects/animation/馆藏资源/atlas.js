(() => {
  "use strict";
  const catalog = {
    style: {label:"视觉风格",folder:"风格",abbr:"风格",tint:"#b5452a",items:window.ATLAS_STYLES},
    palette: {label:"配色方案",folder:"配色",abbr:"配色",tint:"#885773",items:window.ATLAS_PALETTES},
    layout: {label:"页面结构",folder:"页面结构",abbr:"结构",tint:"#466479",items:window.ATLAS_LAYOUTS},
    type: {label:"文字排版",folder:"文字排版",abbr:"排版",tint:"#66634b",items:window.ATLAS_TYPES},
    recipe: {label:"组合方案",folder:"组合方案",abbr:"组合",tint:"#956125",items:[]}
  };
  const dims = ["style","palette","layout","type"];
  const lookup = new Map();
  function register(kind,items) {
    items.forEach(item => {
      if(lookup.has(item.id)) throw new Error("重复编号 " + item.id);
      item.kind=kind;
      lookup.set(item.id,item);
    });
  }
  dims.forEach(key=>register(key,catalog[key].items));
  const get = id => lookup.get(id);
  function searchText(item) {
    return [item.name,item.en,item.group,catalog[item.kind].label,item.description,item.use,item.prompt,item.treatment,item.tags.join(" "),...(item.colors||[])].filter(Boolean).join(" ").toLocaleLowerCase();
  }
  const escape = input => String(input ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const roles=["背景","表面","正文","强调","辅助"];
  function luminance(hex) {
    const channels=hex.slice(1).match(/../g).map(pair=>parseInt(pair,16)/255).map(value=>value<=0.04045?value/12.92:Math.pow((value+0.055)/1.055,2.4));
    return channels[0]*0.2126+channels[1]*0.7152+channels[2]*0.0722;
  }
  function contrast(a,b) {
    const x=luminance(a),y=luminance(b);
    return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05);
  }
  function foreground(color) {return contrast(color,"#000000")>=contrast(color,"#FFFFFF")?"#000000":"#FFFFFF"}
  const paletteVars = colors => ["--bg","--surface","--ink","--accent","--aux"].map((key,index)=>key+":"+colors[index]).join(";");
  function palettePlate(item) {
    return '<div class="palette-study" style="'+paletteVars(item.colors)+'"><div class="palette-bars">'+item.colors.map((c,i)=>'<span style="background:'+c+';color:'+foreground(c)+'">'+roles[i]+'</span>').join("")+'</div><div class="palette-caption"><strong>'+escape(item.en)+'</strong><small>5 COLORS</small></div></div>';
  }
  const patterns={
    grid:"repeating-linear-gradient(0deg,transparent 0 2.7cqw,var(--ink) 2.7cqw 3cqw),repeating-linear-gradient(90deg,var(--accent) 0 2.7cqw,var(--ink) 2.7cqw 3cqw)",
    arch:"repeating-radial-gradient(ellipse at 0 100%,var(--accent) 0 1.3cqw,var(--surface) 1.3cqw 2.3cqw,var(--ink) 2.3cqw 2.7cqw)",
    orbit:"repeating-radial-gradient(circle at 50% 45%,var(--accent) 0 1.2cqw,var(--ink) 1.2cqw 2cqw,var(--aux) 2cqw 2.7cqw)",
    paper:"repeating-linear-gradient(155deg,var(--aux) 0 1.6cqw,var(--surface) 1.6cqw 3cqw,var(--accent) 3cqw 3.4cqw)",
    type:"repeating-linear-gradient(90deg,var(--ink) 0 1cqw,var(--surface) 1cqw 1.3cqw,var(--accent) 1.3cqw 1.8cqw,var(--surface) 1.8cqw 2.2cqw)",
    steps:"repeating-conic-gradient(from 45deg,var(--ink) 0 25%,var(--aux) 0 50%,var(--surface) 0 75%,var(--accent) 0) 0 0 / 5cqw 5cqw",
    signal:"repeating-linear-gradient(0deg,var(--ink) 0 1.2cqw,var(--accent) 1.2cqw 1.5cqw,var(--aux) 1.5cqw 1.7cqw)",
    weave:"repeating-conic-gradient(var(--ink) 0 25%,var(--aux) 0 50%) 0 0 / 3cqw 3cqw"
  };
  const signature={
    "s-bauhaus":"radial-gradient(circle at 35% 18%,var(--accent) 0 23%,transparent 24%),conic-gradient(from 45deg at 54% 62%,transparent 0 25%,var(--aux) 0 50%,transparent 0),linear-gradient(90deg,var(--surface) 62%,var(--ink) 62% 75%,var(--surface) 75%)",
    "s-stijl":"linear-gradient(90deg,transparent 63%,var(--ink) 63% 70%,transparent 70%),linear-gradient(var(--accent) 0 35%,var(--ink) 35% 39%,var(--surface) 39% 70%,var(--ink) 70% 74%,var(--aux) 74%)",
    "s-swiss":"repeating-linear-gradient(0deg,var(--surface) 0 4cqw,var(--ink) 4cqw 4.3cqw),var(--bg)",
    "s-diagonal":"repeating-linear-gradient(149deg,var(--accent) 0 3.7cqw,var(--ink) 3.7cqw 5cqw,var(--surface) 5cqw 7cqw)",
    "s-deco":"repeating-conic-gradient(from -55deg at 50% 100%,var(--ink) 0deg 8deg,var(--aux) 8deg 10deg,var(--accent) 10deg 18deg)",
    "s-nouveau":"repeating-radial-gradient(ellipse at -13% 100%,var(--surface) 0 1cqw,var(--aux) 1cqw 1.4cqw,var(--ink) 1.4cqw 1.55cqw,var(--surface) 1.55cqw 2.5cqw)",
    "s-illumination":"radial-gradient(ellipse at 45% 50%,var(--aux) 0 13%,transparent 14%) 0 0 / 3cqw 4cqw,repeating-linear-gradient(45deg,var(--ink) 0 1.2cqw,var(--accent) 1.2cqw 1.45cqw,var(--ink) 1.45cqw 3cqw)",
    "s-tessellation":"repeating-conic-gradient(from 30deg,var(--ink) 0 60deg,var(--aux) 60deg 120deg,var(--accent) 120deg 180deg) 0 0 / 4cqw 6.9cqw",
    "s-memphis":"radial-gradient(circle,var(--ink) 0 17%,transparent 20%) 0 0 / 2.8cqw 2.8cqw,repeating-linear-gradient(35deg,var(--aux) 0 4cqw,var(--accent) 4cqw 6.5cqw,var(--surface) 6.5cqw 9cqw)",
    "s-optical":patterns.orbit,
    "s-comic":"radial-gradient(ellipse,var(--ink) 28%,transparent 30%) 0 0 / 1.5cqw 1.5cqw,var(--accent)",
    "s-riso":"radial-gradient(circle,var(--aux) 0 20%,transparent 24%) .45cqw .55cqw / 2cqw 2cqw,radial-gradient(circle,var(--accent) 0 28%,transparent 33%) 0 0 / 2cqw 2cqw,var(--bg)",
    "s-punk":"repeating-conic-gradient(from 4deg at 75% 19%,var(--ink) 0deg 8deg,var(--surface) 8deg 14deg,var(--accent) 14deg 22deg,var(--ink) 22deg 35deg)",
    "s-letterpress":"repeating-linear-gradient(0deg,var(--surface) 0 .7cqw,var(--ink) .7cqw .82cqw,var(--surface) .82cqw 1cqw,var(--ink) 1cqw 1.35cqw,var(--surface) 1.35cqw 3.1cqw)",
    "s-woodblock":"repeating-radial-gradient(ellipse at -18% 110%,var(--surface) 0 .6cqw,var(--ink) .6cqw .9cqw,var(--aux) .9cqw 2.3cqw)",
    "s-landscape":"radial-gradient(ellipse at 0 75%,var(--aux) 0 24%,transparent 25%),radial-gradient(ellipse at 100% 120%,var(--ink) 0 50%,transparent 51%),linear-gradient(var(--bg),var(--surface))",
    "s-cyanotype":"repeating-linear-gradient(38deg,transparent 0 1.1cqw,var(--surface) 1.1cqw 1.3cqw,transparent 1.3cqw 2.6cqw) left / 52% 68% no-repeat,linear-gradient(90deg,var(--aux) 48%,var(--surface) 48% 51%,var(--aux) 51%)",
    "s-parks":"conic-gradient(from 139deg at 50% 26%,var(--aux) 0deg 77deg,transparent 78deg),conic-gradient(from 133deg at 25% 59%,var(--accent) 0deg 90deg,transparent 91deg),var(--surface)",
    "s-quilt":"repeating-conic-gradient(from 45deg,var(--ink) 0 25%,var(--aux) 0 50%,var(--surface) 0 75%,var(--accent) 0) 0 0 / 5cqw 5cqw",
    "s-isotype":"radial-gradient(circle at 50% 28%,var(--accent) 0 13%,transparent 15%) 0 0 / 2.6cqw 3.2cqw,linear-gradient(var(--ink),var(--ink)) center / 17% 100% no-repeat,var(--surface)",
    "s-mission":"repeating-radial-gradient(ellipse at 110% 0%,var(--ink) 0 2.5cqw,var(--aux) 2.5cqw 2.7cqw,var(--ink) 2.7cqw 4cqw)",
    "s-scope":"repeating-linear-gradient(0deg,transparent 0 2cqw,var(--aux) 2cqw 2.1cqw),repeating-linear-gradient(90deg,var(--ink) 0 2cqw,var(--aux) 2cqw 2.1cqw)",
    "s-transit":"radial-gradient(circle,var(--surface) 0 15%,var(--ink) 17% 25%,transparent 27%) center / 4cqw 4cqw repeat-y,linear-gradient(90deg,var(--bg) 42%,var(--accent) 42% 57%,var(--bg) 57%)",
    "s-desktop":patterns.weave,
    "s-glass":"linear-gradient(140deg,transparent 29%,color-mix(in srgb,var(--surface) 60%,transparent) 30% 52%,transparent 53%),radial-gradient(at 0 100%,var(--accent),var(--aux))",
    "s-tonal":"radial-gradient(ellipse at 50% 0,var(--aux) 0 48%,transparent 49%) 0 0 / 100% 8cqw,linear-gradient(var(--surface),var(--accent))",
    "s-civic":"linear-gradient(90deg,var(--accent) 0 15%,transparent 15%),repeating-linear-gradient(0deg,var(--surface) 0 3.5cqw,var(--ink) 3.5cqw 4cqw)",
    "s-carbon":"repeating-linear-gradient(0deg,transparent 0 1.8cqw,var(--ink) 1.8cqw 1.95cqw),linear-gradient(90deg,var(--aux) 0 24%,var(--surface) 24% 84%,var(--accent) 84%)",
    "s-hifi":"repeating-radial-gradient(circle at 50% 50%,var(--ink) 0 .5cqw,var(--aux) .5cqw .7cqw,var(--surface) .7cqw .85cqw) center / 6.5cqw 6.5cqw, var(--surface)",
    "s-softrelief":"radial-gradient(ellipse at 36% 28%,var(--surface) 0 18%,var(--bg) 38%,var(--aux) 58%,var(--bg) 71%) center / 8cqw 8cqw",
    "s-brutal":"linear-gradient(165deg,transparent 0 39%,var(--ink) 39% 46%,var(--accent) 46% 72%,var(--ink) 72% 80%,transparent 80%),var(--aux)",
    "s-chrome":"linear-gradient(168deg,var(--ink),var(--surface) 23%,var(--aux) 35%,var(--ink) 47%,var(--surface) 51%,var(--accent) 68%,var(--surface) 86%,var(--ink))",
    "s-glitch":"repeating-linear-gradient(0deg,var(--ink) 0 .48cqw,var(--aux) .48cqw .57cqw,var(--ink) .57cqw 1cqw,var(--accent) 1cqw 1.15cqw)",
    "s-spatial":"linear-gradient(145deg,transparent 0 31%,var(--surface) 32% 34%,transparent 35% 48%,var(--surface) 49% 51%,transparent 52%),radial-gradient(ellipse at 27% 85%,var(--aux),var(--ink))",
    "s-mesh":"radial-gradient(ellipse at 7% 83%,var(--accent),transparent 57%),radial-gradient(ellipse at 100% 13%,var(--aux),transparent 63%),var(--surface)",
    "s-clay":"radial-gradient(circle at 34% 27%,var(--surface),var(--aux) 29%,var(--accent) 46%,transparent 49%) 0 0 / 8cqw 9cqw,var(--bg)"
  };
  function unpack(parts) {return Object.fromEntries(dims.map(k=>[k,get(parts[k])]))}
  function combinedPrompt(parts,brief) {
    const {style,palette,layout,type}=unpack(parts);
    return [
      (brief||"").trim()||"请为我的项目设计界面。请保留现有内容、任务流程和必要操作。",
      "视觉造型 · "+style.name+"。"+style.treatment,
      "界面配色 · "+palette.name+"。"+palette.colors.map((c,i)=>roles[i]+" "+c).join("，")+"。"+palette.treatment,
      "页面结构 · "+layout.name+"。"+layout.treatment,
      "文字排版 · "+type.name+"。"+type.treatment,
      "实现时以以上五种颜色分配界面角色。窄屏优先保留主要内容、阅读顺序和操作入口。"
    ].join("\n\n");
  }
  const typeMarks={vertical:"纵书",punct:"「。」",bilingual:"字 Aa",reading:"书页",dropcap:"A",sidenotes:"¹边注",ruby:"zì 字",pullquote:"“引”",numeric:"09.8",scale:"Aa",columns:"双栏",axis:"AB",concrete:"形",specimen:"Ag",caption:"字幕",labels:"题签",hanging:"〔一〕",parallel:"译 / 文"};
  function combinedPlate(parts) {
    const {style,palette,layout,type}=unpack(parts);
    const tokens=paletteVars(palette.colors)+";--display:"+type.display+";--body:"+type.body+";--display-weight:"+type.weight+";--tracking:"+type.tracking+";--line:"+style.line+";--radius:"+style.radius+";--shadow:"+style.shadow+";--pattern:"+(signature[style.id]||patterns[style.motif]||patterns.grid);
    return '<div class="mixed" style="'+escape(tokens)+'"><div class="mix-spine"><b>'+escape(typeMarks[type.id.slice(2)]||"Aa")+'</b></div><div class="mix-surface"><div class="frame">'+layout.preview+'</div></div></div>';
  }
  function uniqueSources(records) {
    return Array.from(new Map(records.map(s=>[s.url,s])).values());
  }
  window.ATLAS_RECIPES.forEach(recipe=>{
    const parts=unpack(recipe.parts);
    dims.forEach(k=>{if(!parts[k]||parts[k].kind!==k) throw new Error("无效组合 "+recipe.id+" / "+k)});
    recipe.sources=uniqueSources(dims.flatMap(k=>parts[k].sources));
    recipe.prompt=combinedPrompt(recipe.parts,recipe.brief);
  });
  catalog.recipe.items=window.ATLAS_RECIPES;
  register("recipe",catalog.recipe.items);
  const all=[...lookup.values()];
  const guides=[
    {name:"Vercel · How to prompt v0",url:"https://vercel.com/blog/how-to-prompt-v0",note:"提示词按产品内容、使用情境和可执行的视觉约束来组织。"},
    {name:"W3C WAI · Contrast (Minimum)",url:"https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html",note:"配色详情给出正文对背景、表面的相对亮度对比值，普通文本的 AA 门槛为 4.5∶1。"}
  ];
  const sources=uniqueSources([...guides,...all.filter(i=>i.kind!=="recipe").flatMap(i=>i.sources)]);
  function plate(item) {
    const inside=item.kind==="palette"?palettePlate(item):item.kind==="recipe"?combinedPlate(item.parts):item.preview;
    return '<div class="frame" aria-hidden="true" inert>'+inside+'</div>';
  }
  function offlineFile(item) {
    return catalog[item.kind].folder+"/"+item.name.replace(/[<>:"/\\|?*]/g,"·")+".html";
  }
  const icons={
    bookmark:'<path d="M6 3.5h12v17l-6-4-6 4z"/>',
    search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
    copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V4H4v13h4"/>',
    mix:'<path d="M3 7h5m5 0h8M3 17h10m5 0h3"/><circle cx="10.5" cy="7" r="2.5"/><circle cx="15.5" cy="17" r="2.5"/>'
  };
  const icon=name=>'<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[name]+'</svg>';
  function swatches(colors) {
    return '<div class="role-grid">'+colors.map((c,i)=>'<button class="role-chip" type="button" data-hex="'+c+'" title="复制 '+c+'"><i style="background:'+c+'"></i><b>'+roles[i]+'</b><code>'+c+'</code></button>').join("")+'</div>';
  }
  function refList(sources) {
    return '<ul class="ref-list">'+sources.map(s=>'<li>'+escape(s.note)+' <a href="'+escape(s.url)+'" target="_blank" rel="noopener noreferrer">'+escape(s.name)+'</a></li>').join("")+'</ul>';
  }
  function contrastNote(colors) {return '正文对背景 '+contrast(colors[2],colors[0]).toFixed(2)+'∶1　·　正文对表面 '+contrast(colors[2],colors[1]).toFixed(2)+'∶1'}
  function paletteExample(colors) {
    return '<div style="'+paletteVars(colors)+';background:var(--bg);color:var(--ink);padding:18px;border:1px solid #8886"><div style="background:var(--surface);color:var(--ink);padding:15px;border-inline-start:8px solid var(--aux)"><strong>本周放映</strong><p style="font-size:14px;margin:6px 0 12px">周五 19:30　小剧场</p><span style="font-size:14px;font-weight:650;display:inline-block;background:var(--accent);color:'+foreground(colors[3])+';padding:6px 14px">查看场次</span></div></div>';
  }
  function recoloredPlate(item,colors) {
    const mapping=new Map(item.colors.map((c,i)=>[c.toLowerCase(),colors[i]]));
    const preview=item.preview.replace(/#[\da-f]{6}(?:[\da-f]{2})?\b/gi,token=>{
      const replacement=mapping.get(token.slice(0,7).toLowerCase());
      return replacement?replacement+token.slice(7):token;
    });
    return '<div class="frame" aria-hidden="true" inert>'+preview+'</div>';
  }
  window.Atlas={catalog,all,get,dims,escape,roles,swatches,plate,refList,offlineFile,searchText,combinedPrompt,combinedPlate,recoloredPlate,contrastNote,paletteExample,sources,guides,icon};
})();
