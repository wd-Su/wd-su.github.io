// Audio, subtitle and motion tools. All user edits stay in the open page.
(() => {
  'use strict';
  const demos = window.AtlasDemos = window.AtlasDemos || {};
  const info = id => window.AtlasMediaData[id];
  const el = (node, selector) => node.querySelector(selector);
  const els = (node, selector) => [...node.querySelectorAll(selector)];
  const safe = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const cap = (n, low, high) => Math.max(low, Math.min(n, high));
  const seq = n => Array.from({length:n},(_,i)=>i);
  const pad = n => String(n).padStart(2,'0');
  const num = n => Number(n.toFixed(3));
  const clock = s => `${pad(Math.floor(s/60))}:${pad(Math.floor(s)%60)}.${pad(Math.floor(s*100+1e-5)%100)}`;
  const button = (action, title, primary=false) => `<button type="button" class="am-btn${primary?' am-primary':''}" data-am="${action}">${title}</button>`;
  const label = (title,note='') => `<div class="am-label"><strong>${title}</strong><span>${note}</span></div>`;
  const range = (action, text, min, max, step, val) => `<input type="range" data-am="${action}" min="${min}" max="${max}" value="${val}" step="${step}" aria-label="${text}">`;
  const panel = (root,type,html) => {
    root.innerHTML=`<div class="am-panel am-${type}">${html}</div>`;
    return name => el(root,`[data-am="${name}"]`);
  };
  function download(name,contents,type='text/plain'){
    const link=document.createElement('a');
    link.download=name;
    link.href=URL.createObjectURL(new Blob([contents],{type:type+';charset=utf-8'}));
    link.click();
    setTimeout(()=>URL.revokeObjectURL(link.href),8000);
  }
  // Evaluate cubic-bezier at elapsed time using its inverse x component.
  function bezier(t,x1,y1,x2,y2){
    const f=(p,a,b)=>3*p*(1-p)**2*a+3*p*p*(1-p)*b+p**3;
    let l=0,r=1;
    for(let n=0;n<15;n++){
      const p=(l+r)/2;
      if(f(p,x1,x2)<t)l=p;else r=p;
    }
    return f((l+r)/2,y1,y2);
  }
  const paths={
    'motion-ease':{key:[[0,0],[12,0],[72,520],[100,520]],css:'cubic-bezier(.22,.68,.22,1)',curve:t=>bezier(t,.22,.68,.22,1)},
    'motion-overshoot':{key:[[0,0],[12,0],[60,558],[74,504],[89,520],[100,520]],css:'ease-in-out'},
    'motion-steps':{key:[[0,0],[10,0],[85,520],[100,520]],css:'steps(5,end)',curve:t=>Math.floor((t+1e-8)*5)/5},
    'motion-anticipate':{key:[[0,0],[5,0],[25,-50],[74,520],[100,520]],css:'ease-in-out'}
  };
  function locationAt(path,t){
    const {key,curve}=path;
    if(t<=0)return 0;
    if(t>=1)return 520;
    const i=key.findIndex(k=>k[0]>=t*100);
    const [a,x]=key[i-1],[b,y]=key[i];
    const p=(t*100-a)/(b-a);
    return x+(y-x)*(curve?curve(p):bezier(p,.42,0,.58,1));
  }
  demos.motion=({root,item,items,select})=>{
    const lanes=items.filter(t=>paths[t.id]);
    const path=paths[item.id];
    const xCoord=d=>65+(d/520)*390;
    const yCoord=d=>152-d*.23;
    const chart=seq(301).map(i=>`${i?'L':'M'}${25+i*1.33} ${yCoord(locationAt(path,i/300))}`).join(' ');
    const $=panel(root,'motion',`
      <div class="am-split">
      <section class="am-dark am-race">
        ${label('同程试跑','位移 520 px')}
        ${lanes.map(t=>`<button class="am-lane" type="button" data-pick="${t.id}" aria-pressed="${t.id===item.id}">
          <span>${safe(t.name)}</span>
          <svg viewBox="0 0 520 40" aria-hidden="true"><path d="M65 20H455" stroke="currentColor" stroke-opacity=".52"/>
          ${seq(11).map(i=>`<path d="M${65+i*39} ${i%10===0?'7v26':'17v6'}" stroke="currentColor" stroke-opacity=".65"/>`).join('')}
          ${seq(17).map(i=>`<circle cx="${xCoord(locationAt(paths[t.id],i/16))}" cy="20" r="3" fill="currentColor" opacity=".36"/>`).join('')}
          <circle class="am-tracer" cx="65" cy="20" r="12" fill="currentColor"/><circle class="am-center" cx="65" cy="20" r="3.5" fill="#193b34"/></svg>
          <output>000 px</output></button>`).join('')}
        <div class="am-transport">${button('play','播放',true)}${button('zero','归零')}${range('seek','单程时间进度',0,1000,1,0)}<output data-am="time"></output></div>
      </section>
      <section class="am-controls">
        ${label('位移曲线',path.css)}
        <svg viewBox="0 0 445 187" class="am-graph" role="img" aria-label="位移随时间变化曲线">
          ${seq(6).map(i=>`<path d="M${25+i*79.8} 12V171 M25 ${32.4+i*23.92}H424" stroke="#c9d6c9" stroke-dasharray="3 4"/>`).join('')}
          <path d="M25 152L424 32.4" stroke="#9baca1" stroke-width="1.2" stroke-dasharray="5 5"/>
          <path d="${chart}" stroke="#184d41" stroke-width="3" fill="none"/>
          <line data-am="playhead" x1="25" x2="25" y1="9" y2="170" stroke="#bc472b"/>
          <circle data-am="dot" cx="25" cy="152" r="6" fill="#bc472b"/>
          <text x="20" y="184">0%</text><text x="222" y="184" text-anchor="middle">50%</text><text x="424" y="184" text-anchor="end">100%</text>
        </svg>
        <p class="am-tip">${safe(item.summary)} 切换左侧轨道对比曲线，浅色点表示等时间隔的位置。</p>
        <div class="am-param"><span>单程时长</span>${range('speed','单程时长',.4,4,.1,1.8)}<output data-am="duration">1.8 秒</output></div>
        <div class="am-toolbar">${button('css','导出 CSS')}<label><input type="checkbox" data-am="repeat" checked> 往返播放</label></div>
      </section></div>`);
    const tracks=els(root,'.am-lane').map(btn=>{
      btn.onclick=()=>{if(btn.dataset.pick!==item.id)select(btn.dataset.pick)};
      return {path:paths[btn.dataset.pick],out:el(btn,'output'),dots:els(btn,'.am-tracer,.am-center')};
    });
    let t=.38,dir=1,frame=0,last=0,playing=false;
    function paint(){
      for(const track of tracks){
        const d=locationAt(track.path,t);
        track.dots.forEach(dot=>dot.setAttribute('cx',xCoord(d)));
        track.out.textContent=`${Math.round(d)} px`;
      }
      $('seek').value=t*1000;
      $('time').textContent=`${(t*Number($('speed').value)).toFixed(2)} s`;
      const x=25+t*399;
      for(const a of ['x1','x2'])$('playhead').setAttribute(a,x);
      $('dot').setAttribute('cx',x);$('dot').setAttribute('cy',yCoord(locationAt(path,t)));
    }
    function tick(now){
      if(!playing)return;
      const delta=last?(now-last)/1000:0;
      last=now;
      t+=dir*delta/Number($('speed').value);
      if(t>=1||t<0){
        t=cap(t,0,1);
        if(!$('repeat').checked){pause();paint();return;}
        dir=t===1?-1:1;
      }
      paint(); frame=requestAnimationFrame(tick);
    }
    function pause(){cancelAnimationFrame(frame);playing=false;$('play').textContent='播放';}
    function start(){
      if(t>=1){t=0;dir=1;}
      last=0;playing=true;$('play').textContent='暂停';frame=requestAnimationFrame(tick);
    }
    $('play').onclick=()=>playing?pause():start();
    $('zero').onclick=()=>{pause();dir=1;t=0;paint()};
    $('repeat').onchange=()=>{dir=1};
    $('seek').oninput=()=>{pause();dir=1;t=Number($('seek').value)/1000;paint()};
    $('speed').oninput=()=>{$('duration').textContent=Number($('speed').value).toFixed(1)+' 秒';paint()};
    $('css').onclick=()=>{
      const frames=path.key.map(([t,x])=>`  ${t}% { transform: translateX(${x}px); }`).join('\n');
      download(item.id+'.css',`/* ${item.name} */\n.${item.id} {\n  animation: travel ${$('speed').value}s ${path.css} ${$('repeat').checked?'infinite alternate':'1 forwards'};\n}\n@keyframes travel {\n${frames}\n}\n@media (prefers-reduced-motion: reduce) {\n  .${item.id} { animation: none; transform: translateX(520px); }\n}\n`,'text/css');
    };
    paint();if(!matchMedia('(prefers-reduced-motion: reduce)').matches){t=0;start();}
    return pause;
  };

  // A silent prompter. Keep all timing calculations in whole milliseconds.
  function stamp(ms){
    return `${pad(Math.floor(ms/3600000))}:${pad(Math.floor(ms/60000)%60)}:${pad(Math.floor(ms/1000)%60)},${String(ms%1000).padStart(3,'0')}`;
  }
  function parseSrt(raw){
    const rows=raw.replace(/\r/g,'').trim().split(/\n[ \t]*\n+/);
    if(!raw.trim()||rows.length>500)throw Error('请导入包含 1 到 500 句的 SRT 文件。');
    const time=str=>{
      const parts=str.match(/^(\d{1,3}):([0-5]\d):([0-5]\d)[,.](\d{3})$/);
      if(!parts)throw Error('请使用标准的 SRT 时码。');
      const [h,m,s,ms]=parts.slice(1).map(Number);
      return ((h*60+m)*60+s)*1000+ms;
    };
    let end=0;
    return rows.map((row,i)=>{
      const parts=row.trim().split('\n');
      if(/^\d+$/.test(parts[0]))parts.shift();
      const split=(parts.shift()||'').trim().split(/\s*-->\s*/);
      if(split.length!==2)throw Error(`第 ${i+1} 句缺少起止时间。`);
      const start=time(split[0]),stop=time(split[1]),text=parts.join(' ').trim();
      if(!text||text.length>160||stop<=start||start<end||stop-start>600000)
        throw Error(`第 ${i+1} 句的时码或文字不适用。每句需有 1 至 160 个字符，时长不超过十分钟且相邻句子不能重叠。`);
      const gap=start-end;end=stop;
      return {text,len:stop-start,gap};
    });
  }
  demos.voice=({root,item})=>{
    const original=info(item.id);
    const preset=()=>original.rows.map(([start,end,text],i)=>({text,len:end-start,gap:i?400:0}));
    let lines=preset(),customTiming=false,closed=false;
    const $=panel(root,'voice',`
      <div class="am-split">
        <section class="am-dark am-prompter">
          ${label('无声提词器','跟读练习')}
          <div class="am-voiceview">
            <div data-am="cue"></div>
            <div class="am-speech" data-am="screen"></div>
            <div data-am="next"></div>
          </div>
          <div class="am-track" data-am="track"></div>
          <div class="am-transport">${button('play','试读',true)}${button('zero','归零')}${range('seek','提词进度',0,1,1,0)}<output data-am="time"></output></div>
          <p class="am-tip">${safe(original.tip)}</p>
        </section>
        <section class="am-controls">
          ${label('分句与时长','点击序号定位 · 单位秒')}
          <div class="am-lines" data-am="rows"></div>
          <div class="am-toolbar">${button('add','＋ 加一句')}<output data-am="length"></output></div>
          <div class="am-param"><span>语速倍率</span>${range('rate','语速倍率',.5,2,.05,1)}<output data-am="speed"></output></div>
          <div class="am-param"><span>句间停顿</span>${range('gap','句间停顿毫秒',0,2000,50,400)}<output data-am="rest"></output></div>
          <div class="am-toolbar">${button('save','导出 SRT',true)}${button('load','载入 SRT')}${button('reset','恢复样稿')}<input type="file" data-am="local" accept=".srt,application/x-subrip" hidden></div>
          <span class="am-status" role="status" data-am="message"></span>
        </section>
      </div>`);
    let t=0,frame=0,base=null,total=0,active=-1;
    function paint(){
      const i=Math.max(0,lines.findLastIndex(a=>a.start<=t));
      const cur=lines[i],next=lines[i+1];
      const gap=t<cur.start?cur:(t>=cur.end?next:null);
      $('seek').value=t;
      $('time').textContent=clock(t/1000);
      $('cue').textContent=t>=total?'试读结束':gap?`停顿　${((gap.start-t)/1000).toFixed(1)} 秒`:`第 ${pad(i+1)} 句　/　${pad(lines.length)}`;
      $('next').textContent=next?'下一句　'+next.text:'最后一句';
      const ratio=cap((t-cur.start)/(cur.end-cur.start),0,1);
      const words=Array.from(cur.text);
      const before=words.slice(0,Math.floor(words.length*ratio)).join('');
      $('screen').innerHTML=`<span>${safe(before)}</span>${safe(cur.text.slice(before.length))}`;
      $('screen').classList.toggle('am-gap',!!gap);
      $('screen').classList.toggle('am-long',words.length>20);
      el($('track'),'i').style.left=(t/total*100)+'%';
      if(i!==active){
        active=i;
        els($('rows'),'.am-line').forEach((node,j)=>node.classList.toggle('am-active',j===i));
      }
    }
    function pause(){
      cancelAnimationFrame(frame);base=null;
      $('play').textContent=total>0&&t>=total?'重读':'试读';
    }
    function run(now){
      t=cap(now-base,0,total);
      paint();
      if(t>=total){pause();return;}
      frame=requestAnimationFrame(run);
    }
    function seek(ms){t=cap(ms,0,total);pause();paint()}
    function sync(){
      pause();$('message').textContent='';
      const speed=Number($('rate').value),gap=Number($('gap').value);
      $('speed').textContent=speed.toFixed(2)+'×';$('rest').textContent=customTiming?'原稿':(gap/1000).toFixed(2)+' 秒';
      total=0;
      for(const line of lines){
        line.start=total+(line===lines[0]?line.gap:customTiming?line.gap:gap);
        line.end=line.start+Math.max(1,Math.round(line.len/speed));
        total=line.end;
      }

      $('seek').max=total;t=Math.min(total,t);
      $('length').textContent='总计 '+(total/1000).toFixed(2)+' 秒';
      $('track').innerHTML=lines.map(a=>`<b style="left:${a.start*100/total}%;width:${(a.end-a.start)*100/total}%"></b>`).join('')+'<i></i>';
      pause();paint();
    }
    function render(){
      active=-1;
      $('rows').innerHTML=lines.map(({text,len},i)=>`<div class="am-line">
        <button type="button" data-jump aria-label="跳至第 ${i+1} 句">${pad(i+1)}</button>
        <input type="text" aria-label="第 ${i+1} 句文稿" maxlength="160" value="${safe(text)}">
        <input type="number" aria-label="第 ${i+1} 句原速时长" min=".001" max="600" step=".001" value="${len/1000}">
        <button type="button" data-remove aria-label="移除第 ${i+1} 句" ${lines.length===1?'disabled':''}>×</button>
      </div>`).join('');
      els($('rows'),'.am-line').forEach((node,i)=>{
        const [text,seconds]=els(node,'input');
        text.oninput=()=>{lines[i].text=text.value;sync()};
        seconds.oninput=()=>{lines[i].len=Math.round(cap(Number(seconds.value),.001,600)*1000);sync()};
        seconds.onchange=()=>{seconds.value=lines[i].len/1000;sync()};
        el(node,'[data-jump]').onclick=()=>seek(lines[i].start);
        el(node,'[data-remove]').onclick=()=>{if(lines.length>1){lines.splice(i,1);render()}};
      });
      $('add').disabled=lines.length>=500;
      sync();
    }
    $('add').onclick=()=>{
      lines.push({text:'',len:3000,gap:Number($('gap').value)});render();
      const last=els($('rows'),'input[type=text]').at(-1);
      last.focus();seek(lines.at(-1).start);
    };
    $('play').onclick=()=>{
      if(base!==null){pause();return;}
      if(t>=total)t=0;
      base=performance.now()-t;$('play').textContent='暂停';frame=requestAnimationFrame(run);
    };
    $('zero').onclick=()=>seek(0);
    $('gap').oninput=()=>{customTiming=false;sync()};
    $('rate').oninput=sync;
    $('seek').oninput=()=>seek(Number($('seek').value));
    $('reset').onclick=()=>{
      t=0;$('rate').value=1;$('gap').value=400;
      lines=preset();customTiming=false;render();
    };
    $('load').onclick=()=>$('local').click();
    $('local').onchange=async e=>{
      const file=e.target.files[0];e.target.value='';
      if(!file)return;
      try{
        if(file.size>1024*1024)throw Error('请选择小于 1 MB 的 UTF-8 字幕。');
        const raw=new TextDecoder('utf-8',{fatal:true}).decode(await file.arrayBuffer());
        if(closed)return;
        lines=parseSrt(raw);customTiming=true;t=0;$('rate').value=1;
        render();
        $('message').textContent='仅在本页载入。保留原停顿，多行字幕已合并。调整句间停顿后将统一间隔。';
      }catch(e){if(!closed)$('message').textContent=e instanceof TypeError?'请确认文件使用 UTF-8 编码。':e.message;}
    };
    $('save').onclick=()=>{
      const blank=lines.findIndex(a=>!a.text.trim());
      if(blank>=0){
        $('message').textContent=`请填写或移除第 ${blank+1} 句。`;
        els($('rows'),'input[type=text]')[blank].focus();return;
      }
      const srt=lines.map(({text,start,end},i)=>`${i+1}\r\n${stamp(start)} --> ${stamp(end)}\r\n${text.trim()}\r\n`).join('\r\n');
      download(item.id+'.srt',srt,'application/x-subrip');
      $('message').textContent='已按当前语速和停顿导出。实际录音后请再核对切点。';
    };
    render();return ()=>{closed=true;pause()};
  };

  function waveform(data){
    const max=data.length*3;
    return `<svg viewBox="0 0 ${max} 206" preserveAspectRatio="none" aria-hidden="true"><path stroke="currentColor" stroke-width="2" d="${data.map((v,i)=>`M${i*3+1} ${103-Math.max(v,1)}v${Math.max(v,1)*2}`).join('')}"/></svg>`;
  }
  function release(player){
    player.pause();player.removeAttribute('src');player.load();
  }
  // The five original assets are mono, 16-bit signed little-endian PCM.
  // Preserve the end of the last hit. Limit the entire mix only when the peak would clip.
  async function mixPass(hits,span,gain,sources){
    const sr=48000,total=Math.ceil(Math.max(span,...hits.map(h=>h.end))*sr);
    const mix=new Float32Array(total);
    const buffers=new Map();
    await Promise.all([...new Set(hits.map(h=>h.id))].map(async id=>{
      const r=await fetch(sources.get(id),{mode:'same-origin',redirect:'error'});
      if(!r.ok)throw Error('missing WAV');
      const raw=new DataView(await r.arrayBuffer());
      if(raw.getUint32(0)!==0x52494646 || raw.getUint32(8)!==0x57415645 || raw.getUint32(36)!==0x64617461 ||
         raw.getUint16(20,true)!==1 || raw.getUint16(22,true)!==1 || raw.getUint32(24,true)!==sr ||
         raw.getUint16(34,true)!==16 || raw.getUint32(40,true)!==raw.byteLength-44)throw Error('unexpected WAV layout');
      buffers.set(id,raw);
    }));
    for(const h of hits){
      const raw=buffers.get(h.id);
      const offset=Math.round(h.start*sr);
      for(let p=44,i=offset;p<raw.byteLength&&i<total;p+=2,i++)mix[i]+=raw.getInt16(p,true)*gain;
    }
    const view=new DataView(new ArrayBuffer(44+total*2));
    view.setUint32(0,0x52494646);view.setUint32(4,36+total*2,true);view.setUint32(8,0x57415645);
    view.setUint32(12,0x666d7420);view.setUint32(16,16,true);view.setUint16(20,1,true);
    view.setUint16(22,1,true);view.setUint32(24,sr,true);view.setUint32(28,sr*2,true);
    view.setUint16(32,2,true);view.setUint16(34,16,true);view.setUint32(36,0x64617461);view.setUint32(40,total*2,true);
    let peak=0;
    for(const x of mix)peak=Math.max(peak,Math.abs(x));
    const scale=peak>32767?32767/peak:1;
    for(let i=0;i<total;i++)view.setInt16(44+2*i,Math.round(mix[i]*scale),true);
    return view.buffer;
  }
  demos.sfx=({root,item,items,url})=>{
    const tracks=items.filter(t=>info(t.id)?.wave);
    let focused=tracks.findIndex(t=>t.id===item.id);
    const steps=8;
    const pattern=tracks.map((_,i)=>seq(steps).map(step=>i===focused&&step===0));
    const $=panel(root,'sfx',`
      <div class="am-mixer">
        <div class="am-dark am-console">
          ${label('八步音序器','每步一拍 · 48 kHz')}
          <div class="am-strip am-ruler"><span>点波形试听</span>${seq(steps).map(i=>`<b>${pad(i+1)}</b>`).join('')}</div>
          ${tracks.map((t,i)=>`<div class="am-strip">
            <button type="button" class="am-pad" aria-label="试听${safe(t.name)}"><span>${safe(t.name)}</span>${waveform(info(t.id).wave)}</button>
            ${seq(steps).map(j=>`<button type="button" class="am-cell" aria-label="${safe(t.name)} 第 ${j+1} 拍" aria-pressed="${pattern[i][j]}"></button>`).join('')}
          </div>`).join('')}
          <div class="am-toolbar">
            ${button('play','播放节奏',true)}${button('fill','示范节奏')}${button('clear','清空')}
            <label><input type="checkbox" data-am="repeat" checked> 循环</label>
          </div>
        </div>
        <section class="am-controls">
          ${label('试听通道','单声道 WAV')}
          <div class="am-focus" data-am="detail"></div>
          <div class="am-param"><span>速度</span>${range('tempo','每分钟拍数',60,180,1,100)}<output data-am="bpm">100 BPM</output></div>
          <div class="am-param"><span>音量</span>${range('volume','音效音量',0,100,1,55)}<output data-am="gain">55%</output></div>
          <div class="am-toolbar">${button('wav','导出 WAV',true)}${button('save','导出落点表')}<output data-am="length"></output></div>
          <p data-am="message" class="am-status" role="status">点方格放置声音。再次点击移除。</p>
        </section>
      </div>`);
    const rows=els(root,'.am-strip:not(.am-ruler)'),heads=els(root,'.am-ruler b');
    const playing=new Set();
    const bank=tracks.map(t=>new Audio(url(t.files.find(f=>f.endsWith('.wav')))));
    function trigger(i){
      const src=bank[i].cloneNode();
      playing.add(src);
      src.volume=Number($('volume').value)/100;
      src.onended=()=>playing.delete(src);
      src.play().catch(e=>{
        playing.delete(src);
        if(e.name!=='AbortError')$('message').textContent='声音未能播放，请检查音频文件或浏览器的音频权限。';
      });
    }
    function focus(i){
      focused=i;
      const track=tracks[i],data=info(track.id);
      $('detail').innerHTML=`<strong>${safe(track.name)}</strong><span>${data.duration.toFixed(2)} s</span>${waveform(data.wave)}<p class="am-tip">${safe(data.tip)}</p>`;
      rows.forEach((r,j)=>el(r,'.am-pad').setAttribute('aria-pressed',i===j));
    }
    const beat=()=>60/Number($('tempo').value);
    const events=()=>seq(steps).flatMap(s=>tracks.map((track,i)=>pattern[i][s]?{step:s+1,name:track.name,id:track.id,start:num(s*beat()),end:num(s*beat()+info(track.id).duration)}:null).filter(Boolean));
    let running=false,timer=0,step=0,target=0,rendering=false,closed=false;
    const waveButton=$('wav');
    waveButton.hidden=location.protocol==='file:';
    if(waveButton.hidden)$('message').textContent='点方格放置声音。在线版和本机服务还可导出 WAV。';
    waveButton.onclick=async()=>{
      if(rendering)return;
      const message=$('message');
      rendering=true;waveButton.disabled=true;message.textContent='正在合成一轮音效…';
      const sources=new Map(tracks.map((t,i)=>[t.id,bank[i].src]));
      try{
        const file=await mixPass(events(),steps*beat(),Number($('volume').value)/100,sources);
        if(!closed){
          download('节奏编排.wav',file,'audio/wav');
          message.textContent='已导出一轮音效，保留尾音。';
        }
      }catch{message.textContent='无法读取全部音效，请重试或导出落点表。'}
      finally{rendering=false;waveButton.disabled=!events().length;}
    };
    function mark(s){
      heads.forEach((head,i)=>head.classList.toggle('am-now',s===i));
      rows.forEach(row=>els(row,'.am-cell').forEach((cell,i)=>cell.classList.toggle('am-now',s===i)));
    }
    function halt(leaveTail=false){
      clearTimeout(timer);running=false;step=0;mark(-1);$('play').textContent='播放节奏';
      if(!leaveTail){for(const src of playing)release(src);playing.clear();}
    }
    function tick(){
      if(step===steps){
        if(!$('repeat').checked){halt(true);return;}
        step=0;
      }
      mark(step);
      pattern.forEach((row,i)=>{if(row[step])trigger(i)});
      step++;
      target=Math.max(performance.now()-40,target)+beat()*1000;
      timer=setTimeout(tick,Math.max(0,target-performance.now()));
    }
    function refresh(){
      rows.forEach((row,i)=>els(row,'.am-cell').forEach((cell,j)=>cell.setAttribute('aria-pressed',pattern[i][j])));
      const count=events().length;
      $('length').textContent=`${count} 处 · ${(steps*beat()).toFixed(2)} 秒/轮`;
      $('bpm').textContent=$('tempo').value+' BPM';
      waveButton.disabled=rendering||!count;
      $('save').disabled=!count;$('play').disabled=!count;
      if(!count&&running)halt();
    }
    rows.forEach((row,i)=>{
      el(row,'.am-pad').onclick=()=>{focus(i);trigger(i)};
      els(row,'.am-cell').forEach((cell,j)=>cell.onclick=()=>{
        pattern[i][j]=!pattern[i][j];
        focus(i);
        if(pattern[i][j]&&!running)trigger(i);
        refresh();
      });
    });
    $('play').onclick=()=>{
      if(running){halt();return;}
      halt();running=true;target=performance.now();$('play').textContent='停止';tick();
    };
    $('tempo').oninput=refresh;
    $('volume').oninput=()=>{
      $('gain').textContent=$('volume').value+'%';
      for(const src of playing)src.volume=Number($('volume').value)/100;
    };
    $('clear').onclick=()=>{halt();pattern.forEach(r=>r.fill(false));refresh()};
    $('fill').onclick=()=>{
      halt();
      const sample={'fx-bell':[2,7],'fx-drop':[1,3,4],'fx-page':[5],'fx-rise':[0],'fx-mark':[2,6]};
      tracks.forEach((track,i)=>pattern[i]=seq(steps).map(s=>sample[track.id]?.includes(s)||false));
      refresh();
    };
    $('save').onclick=()=>{
      const data=events().map(cue=>[cue.step,cue.start,cue.end,cue.id+'.wav',cue.name,$('volume').value,$('tempo').value].join(','));
      download('音效落点.csv','\ufeff步,起音秒,尾音秒,源文件,音效,音量百分比,BPM\r\n'+data.join('\r\n')+'\r\n','text/csv');
    };
    const background=()=>{if(document.hidden)halt()};
    document.addEventListener('visibilitychange',background);
    focus(focused);refresh();
    return ()=>{closed=true;document.removeEventListener('visibilitychange',background);halt();bank.forEach(release)};
  };

  demos.music=({root,item,items,url,select})=>{
    let data=info(item.id),localURL=null,reading=0;
    let bar=data.meter*60/data.bpm,count=Math.ceil(data.duration/bar-1e-6);
    const audio=new Audio();
    const tracks=items.filter(t=>info(t.id)?.bpm);
    const $=panel(root,'music',`
      <div class="am-deck">
        <section class="am-dark am-record">
          <img src="${safe(url(item.preview))}" alt="${safe(item.name)}封面">
          <div><strong>${safe(item.name)}</strong>
          <p>${safe(item.summary)}</p>
          <div class="am-beats" aria-hidden="true">${seq(data.meter).map(()=>'<i></i>').join('')}</div></div>
        </section>
        <section class="am-controls">
          <div data-am="heading">${label('小节与剪点',`${count} 小节 · ${data.duration} 秒`)}</div>
          <div class="am-wave">
            ${waveform(data.wave)}<div class="am-traversed" data-am="traversed">${waveform(data.wave)}</div>
            <div class="am-marks" data-am="marks"></div>
            <div class="am-needle" data-am="needle"></div>
            ${range('seek','试听进度',0,data.duration,.001,0)}
          </div>
          <div class="am-bars" data-am="bars" style="--am-bars:${count}">
            ${seq(count).map(i=>`<button type="button" aria-label="第 ${i+1} 小节，${num(i*bar)} 秒">${i+1}</button>`).join('')}
          </div>
          <div class="am-transport">${button('play','播放',true)}${button('zero','归零')}<output data-am="time"></output><label><input type="checkbox" data-am="loop"> 单节循环</label></div>
          <div class="am-toolbar">
            ${button('cut','标记剪点')}${button('export','导出剪点表')}
            <label><input type="checkbox" data-am="snap" checked> 吸附到拍</label>
          </div>
          <div data-am="list" class="am-cuts"></div>
          <p data-am="tip" class="am-tip">${safe(data.tip)}</p>
          <div class="am-toolbar am-import">${button('load','试听本机音频')}<input type="file" data-am="local" accept="audio/*" hidden>
            <span class="am-local" data-am="custom" hidden><label>BPM <input data-am="bpm" type="number" value="100" min="30" max="240" step="1"></label>
            <select data-am="meter" aria-label="拍号"><option value="4">4/4 拍</option><option value="3">3/4 拍</option><option value="2">2/4 拍</option></select></span>
          </div>
          <span class="am-status" role="status" data-am="message"></span>
        </section>
      </div>
      <div class="am-records">${tracks.map((t,i)=>`<button type="button" data-track="${i}" aria-pressed="${item.id===t.id}"><img src="${safe(url(t.preview))}" alt=""><span>${safe(t.name)}<small>${info(t.id).bpm} BPM</small></span></button>`).join('')}</div>`);
    let bars=els(root,'.am-bars button'),beats=els(root,'.am-beats i'),lastBar=-1;
    const cuts=new Set();
    let frame=0,loopBar=0,closed=false,pending=0;
    const pos=()=>cap(audio.readyState?audio.currentTime:pending,0,data.duration);
    const barAt=t=>cap(Math.floor((t+.0001)/bar),0,count-1);
    const signal=t=>{
      $('time').textContent=clock(t)+' / '+clock(data.duration);
      $('seek').value=t;
      const pct=100*t/data.duration;
      $('traversed').style.clipPath=`inset(0 ${100-pct}% 0 0)`;
      $('needle').style.left=pct+'%';
      const active=barAt(t);
      if(active!==lastBar){
        bars[lastBar]?.setAttribute('aria-pressed',false);
        bars[active]?.setAttribute('aria-pressed',true);
        if(bars[active]&&count>16)$('bars').scrollLeft=bars[active].offsetLeft-$('bars').clientWidth/2;
        lastBar=active;
      }
      const beat=Math.floor((t+.0001)*data.bpm/60)%data.meter;
      beats.forEach((b,i)=>b.classList.toggle('am-on',i===beat&&t<data.duration));
    };
    function jump(t){
      pending=cap(t,0,data.duration);loopBar=barAt(pending);
      if(audio.readyState)audio.currentTime=pending;
      signal(pending);
    }
    function tick(){
      if(closed||audio.paused)return;
      const t=pos();
      if($('loop').checked&&t>=(loopBar+1)*bar)jump(loopBar*bar);
      else signal(t);
      frame=requestAnimationFrame(tick);
    }
    function play(){
      $('message').textContent='';
      audio.play().catch(e=>{
        if(!closed&&e.name!=='AbortError')$('message').textContent='未能开始试听。请确认音频已加载或重试。';
      });
    }
    audio.onloadedmetadata=()=>{if(!closed)jump(pending)};
    audio.onplay=()=>{
      if(closed)return;
      $('play').textContent='暂停';cancelAnimationFrame(frame);frame=requestAnimationFrame(tick);
    };
    audio.onpause=()=>{if(!closed){$('play').textContent='播放';cancelAnimationFrame(frame);signal(pos())}};
    audio.onended=()=>{
      if(closed)return;
      if($('loop').checked){jump(loopBar*bar);play();}else signal(data.duration);
    };
    audio.onerror=()=>{if(!closed)$('message').textContent='曲目加载失败，请检查音频文件。'};
    audio.preload='metadata';audio.volume=.72;
    audio.src=url(item.files.find(f=>f.endsWith('.mp3')));
    $('play').onclick=()=>{
      if(!audio.paused){audio.pause();return;}
      if(pos()>=data.duration)jump($('loop').checked?loopBar*bar:0);
      play();
    };
    $('seek').oninput=()=>jump(Number($('seek').value));
    $('loop').onchange=()=>{loopBar=barAt(pos())};
    $('zero').onclick=()=>{audio.pause();jump(0)};
    bars.forEach((btn,i)=>btn.onclick=()=>jump(i*bar));
    els(root,'[data-track]').forEach((btn,i)=>btn.onclick=()=>{if(tracks[i].id!==item.id)select(tracks[i].id);else if(localURL)resetTrack()});
    const sorted=()=>[...cuts].sort((a,b)=>a-b);
    function mark(){
      $('export').disabled=!cuts.size;
      $('marks').innerHTML=sorted().map(t=>`<i style="left:${100*t/data.duration}%"></i>`).join('');
      $('list').innerHTML=cuts.size?sorted().map(t=>`<span><button type="button" data-go="${t}" aria-label="跳到 ${t} 秒">${t.toFixed(3)} s</button><button type="button" data-x="${t}" aria-label="移除 ${t} 秒剪点">×</button></span>`).join(''):'<small>拖动波形定位，也可点小节编号跳转。</small>';
      els($('list'),'[data-go]').forEach(b=>b.onclick=()=>jump(Number(b.dataset.go)));
      els($('list'),'[data-x]').forEach(b=>b.onclick=()=>{cuts.delete(Number(b.dataset.x));mark();$('message').textContent=''});
    }
    $('cut').onclick=()=>{
      const raw=pos();
      const t=num(Math.min(data.duration,$('snap').checked?Math.round(raw*data.bpm/60)*60/data.bpm:raw));
      $('message').textContent=cuts.has(t)?'这个位置已有剪点。':'';
      cuts.add(t);mark();
    };
    $('export').onclick=()=>{
      const rows=sorted().map(t=>[localURL?'本机试听':item.name,t,data.bpm,t>=data.duration?'结束':barAt(t)+1].join(','));
      download((localURL?'本机试听':item.id)+'-剪点.csv','\ufeff曲目,剪点秒,BPM,小节\r\n'+rows.join('\r\n')+'\r\n','text/csv');
    };
    function setGrid(){
      bar=data.meter*60/data.bpm;
      count=Math.max(1,Math.ceil(data.duration/bar-1e-6));lastBar=-1;
      $('bars').style.setProperty('--am-bars',count);
      $('bars').classList.toggle('am-many',count>16);
      $('bars').innerHTML=seq(count).map(i=>`<button type="button" aria-label="第 ${i+1} 小节，${num(i*bar)} 秒">${i+1}</button>`).join('');
      bars=els(root,'.am-bars button');
      bars.forEach((btn,i)=>btn.onclick=()=>jump(i*bar));
      el(root,'.am-beats').innerHTML=seq(data.meter).map(()=>'<i></i>').join('');
      beats=els(root,'.am-beats i');
      $('heading').innerHTML=label('小节与剪点',`${count} 小节 · ${clock(data.duration)}`);
      const t=pos();loopBar=barAt(t);signal(t);
    }
    function replaceTrack(record,newURL){
      audio.pause();pending=0;
      if(localURL)URL.revokeObjectURL(localURL);
      localURL=newURL;data=record;
      $('custom').hidden=!localURL;
      $('loop').checked=false;
      $('seek').max=data.duration;
      $('tip').textContent=data.tip;
      els(root,'.am-wave svg').forEach(node=>node.outerHTML=waveform(data.wave));
      cuts.clear();mark();$('message').textContent='';
      audio.src=localURL||url(item.files.find(f=>f.endsWith('.mp3')));
      setGrid();signal(0);
      els(root,'[data-track]').forEach((btn,i)=>btn.setAttribute('aria-pressed',!localURL&&tracks[i].id===item.id));
      el(root,'.am-record img').hidden=!!localURL;
      el(root,'.am-record p').textContent=localURL?'仅本次试听 · 不上传':item.summary;
    }
    function resetTrack(){
      reading++;
      replaceTrack(info(item.id),null);
      el(root,'.am-record strong').textContent=item.name;
    }
    $('load').onclick=()=>$('local').click();
    $('local').onchange=async e=>{
      const file=e.target.files[0];e.target.value='';
      if(!file)return;
      const turn=++reading;
      if(file.size>24*1024*1024){$('message').textContent='请选择 24 MB 以内的音频。';return;}
      $('message').textContent='正在本机读取波形…';
      try{
        const context=new OfflineAudioContext(1,1,8000);
        const clip=await context.decodeAudioData(await file.arrayBuffer());
        if(closed||turn!==reading)return;
        if(clip.duration>600||clip.duration<.2){$('message').textContent='请选择 0.2 秒至 10 分钟的音频。';return;}
        const wave=seq(256).map(()=>0);
        let peak=.00001;
        for(let ch=0;ch<clip.numberOfChannels;ch++){
          const samples=clip.getChannelData(ch);
          for(let j=0;j<samples.length;j++){
            const v=Math.abs(samples[j]),bin=Math.floor(j*wave.length/samples.length);
            if(v>wave[bin])wave[bin]=v;
            if(v>peak)peak=v;
          }
        }
        const record={duration:clip.duration,bpm:Number($('bpm').value),meter:Number($('meter').value),
          wave:wave.map(v=>v*100/peak),tip:'手动输入曲速和拍号。网格从零秒起算，有前奏留白时可取消吸附。切换曲目前先导出剪点。'};
        replaceTrack(record,URL.createObjectURL(file));
        el(root,'.am-record strong').textContent=file.name;
      }catch{if(!closed&&turn===reading)$('message').textContent='当前浏览器无法解码这段音频，请换用 MP3 或 WAV。';}
    };
    $('bpm').onchange=$('meter').onchange=()=>{
      if(!localURL)return;
      $('bpm').value=cap(Math.round(Number($('bpm').value)),30,240);
      data.bpm=Number($('bpm').value);data.meter=Number($('meter').value);setGrid();
    };
    signal(0);mark();
    return ()=>{closed=true;cancelAnimationFrame(frame);release(audio);if(localURL)URL.revokeObjectURL(localURL)};
  };
})();
