(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const all = window.TRACKS;
  const demos = all.filter(t => t.art);
  const tracks = new Map(all.map(t => [t.id, t]));
  const icons = {
    left: 'M15 6l-6 6 6 6', right:'M9 6l6 6-6 6',
    play: 'M7 4l13 8-13 8z', pause:'M6 5h4v14H6zM14 5h4v14h-4z',
    bookmark:'M6 3h12v18l-6-4-6 4z', search:'M20 20l-5-5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0',
    video:'M3 5h12v14H3zM15 10l6-4v12l-6-4', loop:'M17 2l4 4-4 4M21 6H7a4 4 0 0 0-4 4v2m4 10l-4-4 4-4M3 18h14a4 4 0 0 0 4-4v-2',
    volume:'M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8M19 5q7 7 0 14',
    download:'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4', reset:'M4 4v6h6M4 10a8 8 0 1 1 1 7',
    arrow:'M6 18 18 6M6 6h12v12', down:'M5 9l7 7 7-7', copy:'M9 8h11v13H9zM5 16H3V3h11v2'
  };
  const icon = name => `<svg class="ico" viewBox="0 0 24 24" stroke="currentColor" fill="${['play','pause'].includes(name)?'currentColor':'none'}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[name]}"/></svg>`;
  document.querySelectorAll("[data-icon]").forEach(el => el.innerHTML=icon(el.dataset.icon));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const time = s => s == null ? "—" : Math.floor(s/60)+":"+String(Math.floor(s%60)).padStart(2,"0");
  const num = n => String(n).padStart(2,"0");
  const safeLink = (url, text, cls="") => `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${text}${icon("arrow")}</a>`;
  let timer;
  window.toast = msg => {
    clearTimeout(timer);
    $("toast").textContent=msg;
    $("toast").hidden=false;
    timer=setTimeout(()=> $("toast").hidden=true,3100);
  };
  window.copyText = async text => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const temp = document.createElement("textarea");
      temp.value=text;
      document.body.append(temp);
      temp.select();
      const ok=document.execCommand("copy");
      temp.remove();
      if (!ok) { window.prompt("请复制下方文字",text); return; }
    }
    toast("已复制");
  };

  const key = "sound-atlas:saved:v1";
  let saved = new Set();
  try {saved = new Set(JSON.parse(localStorage.getItem(key) || "[]").filter(id=>tracks.has(id)));} catch {}
  function showSaved() {
    $("savedCount").textContent=saved.size;
    document.querySelectorAll("[data-save]").forEach(b=>{
      const on=saved.has(b.dataset.save);
      b.setAttribute("aria-pressed",String(on));
      b.setAttribute("aria-label",(on?"取消收藏":"收藏")+tracks.get(b.dataset.save).title);
    });
  }
  function toggleSave(id) {
    if (saved.has(id)) saved.delete(id); else saved.add(id);
    try {localStorage.setItem(key,JSON.stringify([...saved]));}
    catch { toast("浏览器禁止存储，本次收藏仅在页面打开时有效"); }
    if (location.hash==="#saved") render(); else showSaved();
  }
  // Playback is shared by the cover, the index and the compact controls.
  const audio = new Audio();
  audio.preload="metadata";
  audio.volume=.7;
  let current, playerVisible=true, page="browse", requested;
  if (demos[0].wav) {
    $("home").href="../../../github-home/index.html";
  }
  function drawProgress(){
    $("pos").textContent=time(audio.currentTime);
    $("seek").value=audio.currentTime;
    $("wave").style.setProperty("--pos", 100*audio.currentTime/current.seconds+"%");
  }
  function playback(){
    const on=!audio.paused;
    $("play").innerHTML=icon(on?"pause":"play");
    $("play").setAttribute("aria-label",on?"暂停":"播放");
    $("deck").classList.toggle("playing",on);
    $("mini").hidden=!on || (page==="browse" && playerVisible);
    $("mini").querySelector("a").textContent=current.title;
    document.querySelectorAll("[data-play]").forEach(b=>{
      const active=on && b.dataset.play===current.id;
      b.innerHTML=icon(active?"pause":"play");
      b.setAttribute("aria-label",(active?"暂停":"播放")+tracks.get(b.dataset.play).title);
      b.closest("article").classList.toggle("active",active);
    });
  }
  function play(){
    audio.play().catch(e=>{if(e.name!=="AbortError")toast("无法播放，请检查音频文件或浏览器格式支持");});
  }
  function select(t, start=false){
    audio.pause();
    current=t;
    audio.src=t.url;
    audio.currentTime=0;
    $("cover").src=t.art;
    $("title").textContent=t.title;
    $("sequence").textContent=num(demos.indexOf(t)+1)+" / "+num(demos.length);
    $("meta").textContent=[t.style,...t.moods,t.bpm+" BPM",t.key,t.meter+" 拍"].join("  ·  ");
    $("advice").textContent=t.tip;
    $("duration").textContent=time(t.seconds);
    $("seek").max=t.seconds;
    $("download").href=t.url;
    $("download").download=t.title+".mp3";
    $("heart").dataset.save=t.id;
    $("wave").innerHTML=t.wave.map(v=>`<i style="height:${v}%"></i>`).join("");
    document.querySelectorAll("[data-pick]").forEach(b=> b.setAttribute("aria-pressed",String(t.id===b.dataset.pick)));
    $("deck").dataset.track=t.id;
    showSaved();
    drawProgress();
    playback();
    if(start) play();
  }
  function toggle(id){
    if(current.id!==id) select(tracks.get(id),true);
    else if(audio.paused) play();
    else audio.pause();
  }
  $("picks").innerHTML=demos.map((t,i)=>`<button data-pick="${t.id}"><img alt="" src="${t.art}"><span>${esc(t.title)}<small>${esc(t.type)} · ${time(t.seconds)}</small></span></button>`).join("");
  $("prev").onclick=()=>select(demos[(demos.indexOf(current)+demos.length-1)%demos.length],!audio.paused);
  $("next").onclick=()=>select(demos[(demos.indexOf(current)+1)%demos.length],!audio.paused);
  $("play").onclick=()=>toggle(current.id);
  $("seek").oninput=()=>{audio.currentTime=+$("seek").value;drawProgress();};
  $("volume").oninput=()=>audio.volume=+$("volume").value/100;
  $("repeat").onclick=()=>{
    audio.loop=!audio.loop;
    $("repeat").setAttribute("aria-pressed",String(audio.loop));
  };
  $("mini").querySelector("button").onclick=()=>audio.pause();
  $("use").onclick=()=>{requested=current.id;};
  audio.ontimeupdate=drawProgress;
  audio.onplay=audio.onpause=audio.onended=playback;
  select(demos[0]);
  new IntersectionObserver(([entry])=>{playerVisible=entry.isIntersecting;playback();}).observe($("play"));

  // Tags remain independent, so a game loop can also match a fast travel cut.
  const types=["纯音乐","歌曲","游戏 BGM","氛围音乐","影视配乐","片头转场"];
  const filters=["mood","scene","origin","pace"];
  let kind="", results=[];
  for (const name of ["mood","scene"]) {
    const tags = all.flatMap(t=>t[name+"s"]);
    const count = s=>tags.filter(v=>v===s).length;
    [...new Set(tags)].sort((a,b)=>count(b)-count(a)).forEach(s=>$(name).add(new Option(s,s)));
  }
  function matches(t) {
    const mood=$("mood").value, scene=$("scene").value, origin=$("origin").value, pace=$("pace").value;
    if (mood && !t.moods.includes(mood) || scene && !t.scenes.includes(scene)) return false;
    if (origin && origin!==(t.art?"local":"external") && origin!==t.license) return false;
    if (pace && (!t.bpm || pace!==(t.bpm<90?"slow":t.bpm<120?"mid":"fast"))) return false;
    const text=[t.id,t.title,t.artist,t.type,t.style,...t.moods,...t.scenes,...t.instruments,...(t.keywords||[]),t.tip,t.license,t.bpm||"",t.key||"",t.loop?"可循环":"",t.art?"站内试听":"外部原曲"].join(" ").toLowerCase();
    return $("q").value.trim().toLowerCase().split(/\s+/).every(word=>text.includes(word));
  }
  function credits(t){
    return t.credit+(t.license==="CC BY 4.0"?"\n改动：与画面同步。":"");
  }
  function details(t) {
    const restricted=t.license==="另需授权";
    const info=restricted
      ? `<p>${safeLink(t.url,esc(t.platform))}　${safeLink(t.alternate,esc(t.alternateLabel))}</p>`
      : t.art
      ? `<p>${esc(t.key)} · ${esc(t.meter)} 拍 · ${t.loop?"可整段循环":"留尾音收束"}　建议剪辑点 ${t.cuts.join(" / ")} 秒</p>`
      : `<p>${safeLink(t.url,"打开原页")}　${safeLink(t.licenseUrl,esc(t.license))}</p>`;
    const actions=t.art
      ? `<a href="${esc(t.url)}" download="${esc(t.title)}.mp3">${icon("download")} MP3</a>
          ${t.wav?`<a href="${esc(t.wav)}" download>${icon("download")} WAV</a>`:""}
          <a href="#studio" data-use="${t.id}">${icon("video")} 对画试听</a>`
      : `<button data-copy="${t.id}">${icon("copy")}${restricted?"复制来源":"复制署名"}</button>`;
    return `<div class="detail" id="detail-${t.id}" hidden>
      <div><strong>${esc([t.style,t.instruments.join(" / ")].filter(Boolean).join(" · "))}</strong>
      <p>${esc(t.tip)}</p>${info}</div>
      <div><p class="credit">${esc(credits(t))}</p>
      <small>${restricted?"仅供选曲参考。试听、收藏或署名不授予视频配乐使用权。":t.artist==="Scott Buckley"?"YouTube 请在视频简介中署名，并注明实际改动。":t.art?"供试听与试剪，详见曲源与授权。":t.license==="CC BY 4.0"?"发布时请补充实际剪辑改动，按原页要求署名。":"建议保留作品原页与下载日期。"}</small>
      <div class="actions">${actions}</div></div></div>`;
  }
  function row(t) {
    const entry=t.art
      ? `<button class="thumb" style="background-image:url('${t.art}')" data-play="${t.id}"></button>`
      : safeLink(t.url,"","out");
    return `<article class="track">
      <div class="line">
        ${entry}
        <button class="name" data-open="${t.id}" aria-expanded="false" aria-controls="detail-${t.id}">
          <strong>${esc(t.title)}</strong><small>${esc(t.artist)} · ${esc(t.type)}</small>
        </button>
        <div class="tags">${esc(t.moods.join(" / "))}<small>${esc(t.scenes.join(" · "))}</small></div>
        <div class="metric">${time(t.seconds)}<small>${t.bpm?t.bpm+" BPM":"—"}</small></div>
        <span class="license ${t.art?"original":""}">${t.art?"站内试听":esc(t.license)}</span>
        <button class="save" data-save="${t.id}">${icon("bookmark")}</button>
        <button class="expand" data-open="${t.id}" aria-expanded="false" aria-label="展开或收起${esc(t.title)}详情" aria-controls="detail-${t.id}">${icon("down")}</button>
      </div>${details(t)}</article>`;
  }
  function render(){
    const shelf=page==="saved";
    const base=all.filter(t=>!shelf||saved.has(t.id));
    results=base.filter(t=>(!kind||t.type===kind)&&matches(t));
    $("result").textContent=results.length+" / "+base.length+" 首";
    $("listName").textContent=shelf?"收藏夹":"配乐索引";
    $("types").innerHTML=["",...types].map(type=>`<button data-kind="${type}" aria-pressed="${kind===type}">${type||"全部"} <small>${base.filter(t=>!type||t.type===type).length}</small></button>`).join("");
    $("export").hidden=$("saveNote").hidden=!shelf;
    $("export").disabled=!results.length;
    $("rows").innerHTML=results.length?results.map(row).join(""):`<div class="empty">${shelf&&!base.length?'还没有收藏。<a href="#browse">去配乐索引挑选</a>':'没有匹配的曲目。<button data-clear>清空筛选</button>'}</div>`;
    $("rows").querySelectorAll("a.out").forEach(a=>{
      const t=tracks.get(a.nextElementSibling.dataset.open);
      a.title="打开原曲 · "+t.title;
      a.setAttribute("aria-label",a.title);
    });
    playback();
    showSaved();
  }
  function reset(){
    kind=""; $("q").value="";
    filters.forEach(id=>$(id).value="");
    render();
  }
  document.addEventListener("click", e=>{
    const b=e.target.closest("button,a");
    if (!b) return;
    const d=b.dataset;
    if ("save" in d) toggleSave(d.save);
    if ("play" in d) toggle(d.play);
    if ("pick" in d) toggle(d.pick);
    if ("kind" in d) {kind=d.kind;render();}
    if ("clear" in d) reset();
    if ("copy" in d) copyText(credits(tracks.get(d.copy)));
    if ("use" in d) requested=d.use;
    if ("scene" in d) {requested={scene:d.scene};location.hash="browse";}
    if ("open" in d){
      const el=$("detail-"+d.open);
      el.hidden=!el.hidden;
      b.closest(".line").querySelectorAll("[data-open]").forEach(btn=>btn.setAttribute("aria-expanded",String(!el.hidden)));
    }
  });
  $("q").oninput=render;
  filters.forEach(id=>$(id).onchange=render);
  $("reset").onclick=reset;
  $("export").onclick=()=>{
    const text=results.map(t=>[t.title+" / "+t.artist,t.type+" · "+t.moods.join(" / ")+" · "+t.scenes.join(" / "),t.tip,t.art?new URL(t.url,location.href).href:"",credits(t)].filter(Boolean).join("\n")).join("\n\n");
    const a=document.createElement("a");
    a.href=URL.createObjectURL(new Blob(["\uFEFF"+text+"\n\nCC BY 曲目请补充截取、循环等实际改动。"],{type:"text/plain;charset=utf-8"}));
    a.download="声景选集-选曲单.txt";
    a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),1500);
  };
  function navigate(){
    const hash=location.hash.slice(1);
    if(hash==="main" && current && $("rows").childElementCount) return;
    const prev=page;
    page=["saved","guide","studio"].includes(hash)?hash:"browse";
    if(!["browse","saved"].includes(page)) audio.pause();
    if(page!=="studio") window.studio.leave();
    $("browse").hidden=!["browse","saved"].includes(page);
    $("deck").hidden=page==="saved";
    $("guide").hidden=page!=="guide";
    $("studio").hidden=page!=="studio";
    document.querySelectorAll("header a[href]").forEach(a=>{
      if(a.hash==="#"+page)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");
    });
    if(page==="studio") window.studio.enter(typeof requested==="string"?requested:undefined);
    if(prev!==page) reset(); else render();
    const focus=hash.startsWith("track/")&&tracks.get(hash.slice(6));
    if(hash==="film"||focus){
      kind=focus?focus.type:"影视配乐";
      $("q").value="";filters.forEach(id=>$(id).value="");render();
      if(focus){
        const btn=document.querySelector('[data-open="'+focus.id+'"]');
        btn.click();btn.closest("article").scrollIntoView({block:"center"});
      }else $("catalog").scrollIntoView({block:"start"});
    }
    else if(requested?.scene){$("scene").value=requested.scene;render();$("catalog").scrollIntoView();}
    else if(hash!=="deck") window.scrollTo(0,0);
    requested=undefined;
    playback();
  }
  window.addEventListener("hashchange",navigate);
  window.addEventListener("DOMContentLoaded",navigate);
})();
