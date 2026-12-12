// Read-only attachment previews. Never mount markup supplied by a file.
(() => {
  "use strict";
  const MiB = 1024 * 1024;
  const decoder = new TextDecoder("utf-8", { fatal: true });
  class PreviewError extends Error {}
  const reject = message => { throw new PreviewError(message); };
  const normalize = name => name.normalize("NFC").toLowerCase();

  function directory(buffer) {
    const view = new DataView(buffer);
    const end = buffer.byteLength;
    const u16 = i => view.getUint16(i, true);
    const u32 = i => view.getUint32(i, true);
    const nameAt = (i, n) => decoder.decode(new Uint8Array(buffer, i, n));
    let pos = end - 22;
    while (pos >= Math.max(0, end - 65557) &&
        (u32(pos) !== 0x06054b50 || pos + 22 + u16(pos + 20) !== end)) pos--;
    if (pos < Math.max(0, end - 65557)) reject("找不到有效的 Office 文件目录");
    const count = u16(pos + 10), start = u32(pos + 16);
    if (u32(pos + 4) || count !== u16(pos + 8) || count > 3000 || start + u32(pos + 12) !== pos)
      reject("压缩包分卷、条目过多或目录越界");
    let p = start, total = 0;
    const found = new Map(), seen = new Set();
    for (let i = 0; i < count; i++) {
      if (p + 46 > pos || u32(p) !== 0x02014b50) reject("压缩包目录损坏");
      const flags = u16(p + 8), method = u16(p + 10), size = u32(p + 24);
      const packed = u32(p + 20), local = u32(p + 42), len = u16(p + 28);
      const next = p + 46 + len + u16(p + 30) + u16(p + 32);
      if (next > pos || len > 1024 || local + 30 > start || u32(local) !== 0x04034b50)
        reject("压缩包文件头越界");
      const name = nameAt(p + 46, len);
      if (seen.has(normalize(name)) || /(^|\/)\.\.(\/|$)|[\\\0]|^\//.test(name))
        reject("成员名称重复或路径异常");
      if (/vba(project|data)|(^|\/)macros?(\/|$)|\.docm$/i.test(name)) reject("不接收含宏的文档");
      seen.add(normalize(name));
      const data = local + 30 + u16(local + 26) + u16(local + 28);
      if (data + packed > start || u16(local + 26) !== len || nameAt(local + 30, len) !== name ||
          flags !== u16(local + 6) || method !== u16(local + 8) || (flags & 0x41))
        reject("文件已加密或成员信息不一致");
      total += size;
      if (total > 384 * MiB) reject("文档展开体积过大");
      if (/^(?:word\/document|ppt\/(?:slides\/slide\d{1,5}|presentation)|xl\/(?:workbook|sharedStrings|worksheets\/sheet\d{1,5}))\.xml$/.test(name) ||
          /^(?:ppt\/_rels\/presentation|xl\/_rels\/workbook)\.xml\.rels$/.test(name)) {
        if (![0, 8].includes(method) || size > 6 * MiB || size > Math.max(65536, packed * 250))
          reject("XML 压缩格式、体积或压缩比超限");
        found.set(name, { data, method, packed, size });
      }
      p = next;
    }
    if (p !== pos || !found.size) reject("未找到可读的文档内容");
    return found;
  }

  class NoInflater extends Error {}
  async function xmlPart(file, entry) {
    if (!entry) return null;
    const { data, method, packed, size } = entry;
    const blob = file.slice(data, data + packed);
    let bytes;
    if (method === 0) {
      if (packed !== size) reject("XML 文件大小异常");
      bytes = new Uint8Array(await blob.arrayBuffer());
    } else {
      let decoderStream;
      if (!blob.stream || typeof DOMParser === "undefined") throw new NoInflater();
      try { decoderStream = new DecompressionStream("deflate-raw"); }
      catch { throw new NoInflater(); }
      const reader = blob.stream().pipeThrough(decoderStream).getReader();
      bytes = new Uint8Array(size);
      let n = 0;
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        if (n + value.length > size) {
          await reader.cancel();
          reject("实际解压量超过声明上限");
        }
        bytes.set(value, n);
        n += value.length;
      }
      if (n !== size) reject("XML 文件不完整");
    }
    const text = decoder.decode(bytes);
    if (/<!\s*(?:DOCTYPE|ENTITY)|<\?xml-stylesheet|\0/i.test(text)) reject("不接收 DTD、外部样式或无法安全识别的 XML");
    let count = 0;
    for (const c of text) if (c === "<" && ++count > 160000) reject("文档 XML 节点过多");
    const doc = new DOMParser().parseFromString(text,"application/xml");
    if (doc.getElementsByTagName("parsererror").length) reject("文档 XML 解析失败");
    return doc;
  }

  const make=(tag,cls,value)=>{
    const el=document.createElement(tag);
    if(cls)el.className='aview-'+cls;
    if(value!=null)el.textContent=String(value);
    return el;
  };
  const button=(label,fn)=>{const b=make('button','button',label);b.type='button';b.onclick=fn;return b;};
  const all=(doc,tag)=>doc?Array.from(doc.getElementsByTagNameNS('*',tag)):[];
  const val=(el,name)=>Array.from(el?.attributes||[]).find(a=>a.localName===name)?.value;
  const reading=(node,limit=2600)=>all(node,'t').map(t=>t.textContent).join('').slice(0,limit);
  const size=n=>!n?'':n>=MiB?(n/MiB).toFixed(1)+' MB':Math.ceil(n/1024)+' KB';
  const recent=new WeakMap();
  // Only process a bounded response, even if its catalogue size is stale.
  async function read(src,limit,signal){
    const res=await fetch(src,{signal,mode:'same-origin',credentials:'omit',redirect:'error'});
    if(!res.ok||!res.body)reject('未能读取附件。请检查文件是否仍在资料库。');
    const reader=res.body.getReader(),chunks=[];
    let n=0;
    for(;;){
      const {value,done}=await reader.read();
      if(done)break;
      if((n+=value.byteLength)>limit){await reader.cancel();reject('文件超出预览上限 '+size(limit)+'，请下载原件。');}
      chunks.push(value);
    }
    return new Blob(chunks);
  }
  async function outline(blob,ext,signal){
    const entries=directory(await blob.arrayBuffer());
    let budget=14*MiB;
    async function part(path){
      if(signal.aborted)throw new DOMException('Stopped','AbortError');
      const info=entries.get(path);
      if(!info)return null;
      if((budget-=info.size)<0)reject('文档结构过大，请下载原件查看。');
      return xmlPart(blob,info);
    }
    const panel=make('div','paper');
    let note='';
    if(ext==='docx'){
      const d=await part('word/document.xml');
      const ps=all(d,'p');
      let n=0,sum=0;
      for(const p of ps.slice(0,1200)){
        const line=reading(p);
        if(!line.trim())continue;
        const style=val(all(p,'pStyle')[0],'val')||'';
        const heading=/^(title|heading|标题)/i.test(style)||all(p,'outlineLvl').length;
        panel.append(make(heading?'h4':'p',heading?'heading':'para',line));
        sum+=line.length;
        if(++n>=140||sum>=64000)break;
      }
      if(!n)reject('文档没有可预览的正文段落，请下载原件查看。');
      note='正文摘录 · '+n+' 段。按文档顺序读取文字，表格内容以段落显示。';
    }else{
      const slides=ext==='pptx',prefix=slides?'ppt/':'xl/',index=slides?'presentation':'workbook';
      const [list,rels]=await Promise.all([part(prefix+index+'.xml'),part(prefix+'_rels/'+index+'.xml.rels')]);
      const allowed=slides?/^ppt\/slides\/slide\d{1,5}\.xml$/:/^xl\/worksheets\/sheet\d{1,5}\.xml$/;
      const map=new Map();
      for(const r of all(rels,'Relationship')){
        if(r.getAttribute('TargetMode')==='External')continue;
        const t=r.getAttribute('Target')||'',path=t.startsWith('/')?t.slice(1):prefix+t;
        if(allowed.test(path)&&entries.has(path))map.set(r.getAttribute('Id'),path);
      }
      let files=[];
      for(const el of all(list,slides?'sldId':'sheet')){
        if(['hidden','veryHidden'].includes(el.getAttribute('state')))continue;
        const ref=Array.from(el.attributes).find(a=>a.localName==='id'&&a.prefix);
        const path=map.get(ref?.value);
        if(path)files.push({path,title:el.getAttribute('name')});
      }
      if(!files.length&&!list)files=Array.from(entries.keys()).filter(p=>allowed.test(p)).sort((a,b)=>a.localeCompare(b,'en',{numeric:true})).map(path=>({path}));
      if(!files.length)reject('未找到可预览的页面。请下载原件查看。');
      const max=slides?24:6;
      const shared=slides?[]:all(await part('xl/sharedStrings.xml'),'si');
      let n=0,chars=0;
      for(const partInfo of files.slice(0,max)){
        if(chars>80000||entries.get(partInfo.path).size>budget)break;
        const d=await part(partInfo.path);
        if(slides&&d.documentElement.getAttribute('show')==='0')continue;
        n++;
        const card=make('section',slides?'slide':'sheet');
        const title=slides?'第 '+n+' 页':partInfo.title||'工作表 '+n;
        card.append(make('strong','pageno',title));
        if(slides){
          let count=0;
          for(const p of all(d,'p').slice(0,60)){
            const txt=reading(p,420).trim();
            if(txt){
              chars+=txt.length;card.append(make('p',count?'para':'heading',txt));
              if(++count>=16)break;
            }
          }
          if(!count)card.append(make('p','para','本页没有可读取的文字。'));
        }else{
          const wrap=make('div','scroll'),table=make('table','cells');
          const cells=[];
          let cols=0;
          for(const row of all(d,'row').slice(0,35)){
            const values=[];
            for(const cell of Array.from(row.children).filter(e=>e.localName==='c').slice(0,16)){
              const col=/^([A-P])\d+$/.exec(cell.getAttribute('r')||'');
              if(!col)continue;
              const j=col[1].charCodeAt(0)-65;
              const type=cell.getAttribute('t');
              let value=all(cell,'v')[0]?.textContent??'';
              if(type==='s')value=reading(shared[+value],300);
              else if(type==='inlineStr')value=reading(cell,300);
              else if(type==='b')value=value==='1'?'是':'否';
              else if(!value&&all(cell,'f').length)value='〔公式〕';
              values[j]=value.slice(0,300);cols=Math.max(cols,j+1);chars+=values[j].length;
            }
            cells.push([row.getAttribute('r'),values]);
            if(chars>80000)break;
          }
          const header=make('tr');header.append(make('th',null,''));
          for(let j=0;j<cols;j++)header.append(make('th',null,String.fromCharCode(j+65)));
          table.append(header);
          for(const [idx,values] of cells){
            const tr=make('tr');tr.append(make('th',null,idx));
            for(let j=0;j<cols;j++)tr.append(make('td',null,values[j]||''));
            table.append(tr);
          }
          wrap.append(table);card.append(wrap);
        }
        panel.append(card);
      }
      if(!n)reject('没有可显示的工作表或幻灯片。');
      note=slides?`幻灯片大纲 · 显示 ${n} 页。每页摘取前 16 段文字。`:`工作簿摘录 · 显示 ${n} 张表，最多 35 行、16 列。只读原值或公式缓存，日期可能显示为数字。`;
    }
    return {panel,note};
  }
  window.previewAsset=({root,file,url})=>{
    recent.get(root)?.();
    const box=make('div','root'),bar=make('div','bar'),area=make('div','area'),message=make('p','message','正在读取附件…');
    const name=file.name||file.key,ext=String(file.key||name).split('.').pop().toLowerCase();
    const ctrl=new AbortController(),signal=ctrl.signal,resources=[];
    const clean=()=>{
      ctrl.abort();
      for(const el of box.querySelectorAll('audio,video')){el.pause();el.removeAttribute('src');el.load();}
      box.remove();
      resources.forEach(src=>URL.revokeObjectURL(src));
      recent.delete(root);
    };
    recent.set(root,clean);
    bar.append(make('strong','format',ext.toUpperCase()),make('span','title',name),make('small','size',size(file.size)));
    area.append(message);box.append(bar,area);root.replaceChildren(box);
    function fallback(msg){
      if(signal.aborted)return;
      message.textContent=msg;area.replaceChildren(message);
    }
    const blobUrl=blob=>{const src=URL.createObjectURL(blob);resources.push(src);return src;};
    async function render(){
      const src=new URL(url,document.baseURI);
      const offline=location.protocol==='file:';
      if((offline?src.protocol!=='file:':location.origin!==src.origin||!/^https?:$/.test(src.protocol))||src.username||src.password)reject('只预览当前站点的附件。');
      const image=/^(png|jpe?g|gif|webp|avif|bmp)$/.test(ext);
      const audio=/^(wav|mp3|m4a|ogg|flac|aac)$/.test(ext),video=/^(mov|mp4|webm|m4v)$/.test(ext);
      const office=/^(docx|pptx|xlsx)$/.test(ext),pdf=ext==='pdf';
      const plain=/^(md|markdown|txt|csv|tsv|json|srt|vtt|yaml|yml|svg|xml|html|css|js|py|sql|ts|tsx|jsx|vue|mtl|obj)$/.test(ext);
      const max=audio||video?512:image?32:pdf?36:office?24:1;
      if(!(image||audio||video||office||pdf||plain))reject('该格式请使用原软件查看。可为资料补充一张预览图，方便日后识别。');
      if(file.size>max*MiB)reject('文件超过 '+max+' MB 的预览上限，请下载原件查看。');
      if(image){
        const img=make('img','image'),frame=make('div','frame'),actions=make('div','actions');
        img.alt=name;img.decoding='async';img.draggable=false;
        let zoom=1;
        const val=make('output','level','100%');
        const minus=button('缩小',()=>adjust(zoom-.25)),plus=button('放大',()=>adjust(zoom+.25));
        const reset=button('适应窗口',()=>adjust(1));
        function adjust(factor){
          const last=zoom,rx=(frame.scrollLeft+frame.clientWidth/2)/last,ry=(frame.scrollTop+frame.clientHeight/2)/last;
          zoom=Math.max(1,Math.min(factor,5));
          img.style.width=img.style.height=100*zoom+'%';
          frame.scrollLeft=rx*zoom-frame.clientWidth/2;frame.scrollTop=ry*zoom-frame.clientHeight/2;
          val.textContent=Math.round(zoom*100)+'%';minus.disabled=zoom===1;plus.disabled=zoom===5;
        }
        img.onload=()=>{
          if(signal.aborted)return;
          if(img.naturalWidth*img.naturalHeight>60000000){img.removeAttribute('src');fallback('图像像素过多，请下载后查看。');return;}
          actions.append(make('small','dimensions',img.naturalWidth+' × '+img.naturalHeight),minus,val,plus,reset);
          frame.append(img);area.replaceChildren(frame,actions);adjust(1);
        };
        img.onerror=()=>fallback('图片无法解码。请下载原件，或添加浏览器可读的 PNG、JPEG 版本。');
        img.src=src.href;
        return;
      }
      if(audio||video){
        const el=make(audio?'audio':'video',audio?'audio':'video');
        el.controls=true;el.preload='metadata';el.playsInline=true;
        el.onerror=()=>fallback('浏览器无法播放这个文件或编码。请下载原件用本机播放器打开。');
        area.replaceChildren(el);el.src=src.href;return;
      }
      if(offline)reject('直接打开本机网页时无法读取此附件的内容。请启动本机管理台，或下载原件查看。');
      const blob=await read(src.href,max*MiB,signal);
      if(signal.aborted)return;
      if(pdf){
        const head=await blob.slice(0,5).text();
        if(signal.aborted)return;
        if(head!=='%PDF-')reject('未识别为 PDF，请检查原件。');
        if(navigator.pdfViewerEnabled===false)reject('浏览器未启用 PDF 预览，请下载后查看。');
        const obj=make('object','pdf');
        obj.type='application/pdf';obj.setAttribute('aria-label',name);
        obj.append(make('p','message','浏览器没有加载 PDF。请下载后查看。'));
        obj.data=blobUrl(blob.slice(0,blob.size,'application/pdf'));
        area.replaceChildren(obj,make('p','note','若设备未显示 PDF，请下载后用阅读器打开。'));return;
      }
      if(office){
        const {panel,note}=await outline(blob,ext,signal);
        if(!signal.aborted)area.replaceChildren(make('p','note',note),panel);
        return;
      }
      const bytes=new Uint8Array(await blob.arrayBuffer());
      if(signal.aborted)return;
      let txt;
      if(bytes[0]===255&&bytes[1]===254)txt=new TextDecoder('utf-16le').decode(bytes);
      else if(bytes[0]===254&&bytes[1]===255)txt=new TextDecoder('utf-16be').decode(bytes);
      else try{txt=decoder.decode(bytes);}catch{txt=new TextDecoder('gb18030',{fatal:true}).decode(bytes);}
      if(txt.includes('\0'))reject('文件包含二进制内容，请使用原软件查看。');
      const label=txt.length>100000?'只显示前 100,000 个字符。':'纯文本预览，保留原有换行。';
      area.replaceChildren(make('p','note',label),make('pre','plain',txt.slice(0,100000)));
    }
    render().catch(e=>{
      fallback(e instanceof PreviewError?e.message:e instanceof NoInflater?'当前浏览器不支持读取压缩文稿，请下载后查看。':'暂时无法读取此附件。请检查格式和文件完整性，或下载后用原软件打开。');
    });
    return clean;
  };
})();
