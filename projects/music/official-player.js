// 声景选集、配乐专题共用。仅允许指定单曲的官方播放器，点击后才联系平台。
document.addEventListener('DOMContentLoaded',()=>{
 'use strict';
 const songs={
  'slow-motion':{name:'Slow Motion',url:'https://embed.music.apple.com/us/album/slow-motion-feat-ryan-lewis-single/1775706903?i=1775706905'},
  'time-corridor':{name:'Time Corridor',url:'https://embed.music.apple.com/us/album/time-corridor/1887460540?i=1887460672'}
 };
 const css=document.createElement('style');
 css.textContent=`
 .official-song{display:block;container:preview / inline-size;grid-column:1/-1;min-width:0;padding:16px 18px;background:#f4f7f2;color:#1a352e;border:1px solid #cbdbd1;border-radius:10px;font:14px/1.55 'Segoe UI','Microsoft YaHei',sans-serif}
 .at-text>.official-song{margin-top:16px}
 .official-song .ls-controls{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
 .official-song .ls-controls strong{font-size:15px;margin-right:auto;padding-right:12px;color:#1b493c}
 .official-song .ls-controls button,.official-song .ls-controls label{display:inline-flex;align-items:center;justify-content:center;position:relative;min-height:36px;padding:8px 14px;background:white;border:1px solid #9aac9f;color:#193e34;border-radius:7px;cursor:pointer;line-height:1.4;font-family:inherit;font-size:13px;font-weight:600}
 .official-song .ls-controls .ls-active{background:#174f43;color:white;border-color:#174f43;gap:7px}
 .official-song .ls-active:before{content:'▶';font-size:11px}
 .official-song .ls-active[aria-expanded=true]:before{content:'×';font-size:16px;line-height:1}
 .official-song .ls-controls :is(button,label):is(:hover,:focus-within){outline:2px solid #468c72;outline-offset:2px}
 .official-song .ls-controls [hidden]{display:none}
 .official-song .ls-frame iframe{display:block;border:0;border-radius:10px;width:100%;max-width:660px;height:180px;margin:14px 0 4px}
 .official-song .ls-tip{display:none}
 .official-song .ls-tip b{display:block;margin-bottom:4px;color:#214f43}
 .official-song iframe{background:#f8f8fa}
 .official-song .ls-frame:not(:empty) ~ .ls-tip{display:block}
 .official-song .ls-frame:not(:empty) + .ls-before{display:none}
 @container preview (min-width:810px){
  .ls-info:has(iframe){display:grid;grid-template-columns:minmax(0,660px) minmax(175px,1fr);gap:24px;align-items:center}
  .official-song .ls-info .ls-tip{border-left:1px solid #b8cfc3;padding:4px 12px 4px 23px;font-size:13px;line-height:1.9}
  .official-song .ls-info .ls-tip b{display:block;color:#214f43;font-size:14px;margin-bottom:6px}
 }
 @container preview (min-width:310px) and (max-width:430px){.official-song .ls-frame iframe{max-width:300px;margin-inline:auto}}
 .official-song small{display:block;font-size:12px;color:#486055;line-height:1.65;margin-top:9px;overflow-wrap:anywhere}
 @media(max-width:610px){.official-song{padding:12px}.official-song .ls-controls strong{font-size:14px}.official-song .ls-controls button{padding:7px 10px}}
 `;
 document.head.append(css);
 const mounted=new Map(),shelf=document.querySelector('#rows'),selection=document.querySelector('#selector');
 function stopOthers(except){
  for(const row of mounted.values())if(row!==except)row.stop();
  if(except)document.querySelector('#deck.playing #play')?.click();
 }
 function show(target,id){
  if(mounted.has(target))return;
  const info=songs[id],el=document.createElement('div');
  el.className='official-song';el.dataset.song=id;
  el.innerHTML=`<div class="ls-controls"><strong>Apple Music</strong>
    <button type="button" data-online="url" class="ls-active" aria-expanded="false">官方试听</button></div>
    <div class="ls-info"><div class="ls-frame"></div>
     <small class="ls-before">点击后才会连接 Apple Music。用于视频配乐需另行取得授权。</small>
     <small class="ls-tip"><b>试听与使用范围</b>试听时长因地区和账号而异。若无法播放，可打开上方曲源链接。用于视频配乐需另行取得授权。</small>
    </div>`;
  target.append(el);
  const frame=el.querySelector('.ls-frame');
  const options={url:info.url};
  function close(){
   frame.replaceChildren();
   for(const btn of el.querySelectorAll('[data-online]')){
    btn.textContent=btn.dataset.label;btn.setAttribute('aria-expanded','false');
   }
  }
  function stop(){close();el.dispatchEvent(new Event('preview-stop'))}
  const row={stop,source:id,dispose(){
   stop();el.dispatchEvent(new Event('preview-dispose'));el.remove();
  }};
  mounted.set(target,row);
  document.dispatchEvent(new CustomEvent('preview-setup',{detail:{el,id,options,name:info.name,
   focus(){close();stopOthers(row)}
  }}));
  for(const btn of el.querySelectorAll('[data-online]')){
   btn.dataset.label=btn.textContent;
   btn.onclick=()=>{
    const key=btn.dataset.online,again=frame.firstChild?.dataset.key===key;
    stop();if(again||!Object.hasOwn(options,key))return;
    stopOthers(row);
    const widget=document.createElement('iframe');
    widget.title=info.name+' · '+(key==='url'?'Apple Music':btn.dataset.label);
    widget.dataset.key=key;widget.allow='autoplay; encrypted-media; fullscreen; clipboard-write';
    widget.referrerPolicy='strict-origin-when-cross-origin';
    widget.src=options[key];frame.append(widget);
    btn.textContent='关闭试听';btn.setAttribute('aria-expanded','true');
   };
  }
 }
 function sync(){
  const key=selection?.querySelector('[data-keep]')?.dataset.keep?.replace(/^source-/,'');
  for(const [node,row] of mounted)if(!node.isConnected||node.hidden||(!shelf&&key!==row.source)){
   row.dispose();mounted.delete(node);
  }
  if(shelf){
   for(const id of Object.keys(songs)){
    const card=document.getElementById('detail-'+id);
    const label=card?.closest('.track')?.querySelector('.name small');
    if(label&&!label.hasAttribute('data-preview')){
     label.setAttribute('data-preview','');label.append(' · 官方试听');
    }
    if(card&&!card.hidden)show(card,id);
   }
  }else{
   const target=document.querySelector('#demo .at-text');
   if(target&&Object.hasOwn(songs,key))show(target,key);
  }
 }
 const watch=new MutationObserver(sync);
 if(shelf)watch.observe(shelf,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});
 if(selection)watch.observe(selection,{childList:true});
 const bench=document.querySelector('#bench');
 if(bench)watch.observe(bench,{childList:true,subtree:true});
 document.addEventListener('click',e=>{if(e.target.closest('#play,[data-play],[data-pick],[data-use]'))stopOthers()},true);
 window.addEventListener('hashchange',()=>stopOthers());
 window.addEventListener('pagehide',()=>stopOthers());
 sync();
},{once:true});
