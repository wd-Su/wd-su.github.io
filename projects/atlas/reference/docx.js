// Read a small, bounded subset of DOCX in memory. No network, document text or user strings in the result.
(() => {
  'use strict';
  const MB=1024*1024;
  const namespaces=['http://schemas.openxmlformats.org/wordprocessingml/2006/main','http://purl.oclc.org/ooxml/wordprocessingml/main'];
  function check(ok){if(!ok)throw new Error('Unreadable DOCX')}
  const crcTable=Uint32Array.from({length:256},(_,i)=>{
    for(let j=0;j<8;j++)i=(i>>>1)^((i&1)?0xedb88320:0);
    return i;
  });
  function crc32(bytes){
    let crc=-1;
    for(const b of bytes)crc=crcTable[(crc^b)&255]^(crc>>>8);
    return ~crc>>>0;
  }

  async function parts(file){
    check(file.size>=22&&file.size<=64*MB);
    const buf=await file.arrayBuffer(),v=new DataView(buf);
    const u16=i=>v.getUint16(i,true),u32=i=>v.getUint32(i,true);
    const utf8=new TextDecoder('utf-8',{fatal:true});
    const nameAt=(offset,size)=>utf8.decode(new Uint8Array(buf,offset,size));
    let end=buf.byteLength-22;
    const min=Math.max(0,end-65535);
    while(end>=min&&(u32(end)!==0x06054b50||end+22+u16(end+20)!==buf.byteLength))end--;
    check(end>=min&&u32(end+4)===0);
    const count=u16(end+10),start=u32(end+16);
    check(count<=4096&&count===u16(end+8)&&start+u32(end+12)===end);
    let p=start,budget=7*MB;
    const entries=new Map();
    for(let i=0;i<count;i++){
      check(p+46<=end&&u32(p)===0x02014b50);
      const len=u16(p+28),next=p+46+len+u16(p+30)+u16(p+32);
      check(next<=end&&len<=1024);
      const name=nameAt(p+46,len);
      const target=/^word\/(document|styles|(?:header|footer)\d+)\.xml$/.exec(name);
      if(target){
        const pos=u32(p+42),flags=u16(p+8),method=u16(p+10);
        const size=u32(p+24),packed=u32(p+20);
        check(!entries.has(target[1])&&entries.size<32&&pos+30<=start&&u32(pos)===0x04034b50);
        check(!(flags&0x41)&&flags===u16(pos+6)&&(method===0||method===8)&&method===u16(pos+8));
        check(size<=4*MB&&(budget-=size)>=0&&size<=Math.max(65536,packed*250));
        const offset=pos+30+u16(pos+26)+u16(pos+28);
        check(offset+packed<=start&&u16(pos+26)===len&&name===nameAt(pos+30,len));
        entries.set(target[1],{offset,size,packed,method,crc:u32(p+16)});
      }
      p=next;
    }
    check(p===end&&entries.has('document'));
    const out=new Map();
    for(const [key,entry] of entries){
      const {offset,size,packed,method}=entry;
      let bytes;
      if(!method){
        check(size===packed);
        bytes=new Uint8Array(buf,offset,size);
      }else{
        const stream=file.slice(offset,offset+packed).stream().pipeThrough(new DecompressionStream('deflate-raw'));
        const reader=stream.getReader();
        bytes=new Uint8Array(size);
        let n=0;
        for(;;){
          const {value,done}=await reader.read();
          if(done)break;
          if(n+value.length>size){await reader.cancel();check(false)}
          bytes.set(value,n);n+=value.length;
        }
        check(n===size);
      }
      check(crc32(bytes)===entry.crc);
      const bom=bytes[0]*256+bytes[1];
      const decoder=(bom===0xfffe||bom===0xfeff)?new TextDecoder(bom===0xfffe?'utf-16le':'utf-16be',{fatal:true}):utf8;
      const xml=decoder.decode(bytes);
      check(!/<!\s*(?:DOCTYPE|ENTITY)|<\?xml-stylesheet|\0/i.test(xml));
      let nodes=0;
      for(let i=0;i<xml.length;i++)if(xml[i]==='<')check(++nodes<=160000);
      const doc=new DOMParser().parseFromString(xml,'application/xml'),root=doc.documentElement;
      const expected=key.startsWith('header')?'hdr':key.startsWith('footer')?'ftr':key;
      check(root.localName===expected&&namespaces.includes(root.namespaceURI)&&!doc.getElementsByTagName('parsererror').length);
      out.set(key,root);
    }
    return out;
  }
  const children=(el,name)=>el?Array.from(el.children).filter(e=>e.namespaceURI===el.namespaceURI&&e.localName===name):[];
  const all=(el,name)=>Array.from(el.getElementsByTagNameNS(el.namespaceURI,name));
  function child(el,name){
    if(el)for(let c=el.firstElementChild;c;c=c.nextElementSibling)
      if(c.localName===name&&c.namespaceURI===el.namespaceURI)return c;
  }
  const attr=(el,name='val')=>el?.getAttributeNS(el.namespaceURI,name)||'';
  const val=(el,name)=>attr(child(el,name));
  const join=a=>a.filter(Boolean).join('，');

  function paragraphs(parts,body){
    const styles=new Map(children(parts.get('styles'),'style').map(s=>[attr(s,'styleId'),s]));
    let title='',numbered=false,captions=false,indents=0,lists=0,chinese=0;
    const levels=new Set(),alignments=[];
    for(const p of children(body,'p')){
      const text=all(p,'t').map(t=>t.textContent).join('').trim();
      if(!text)continue;
      const pr=child(p,'pPr'),sid=val(pr,'pStyle')||'Normal',style=styles.get(sid);
      const label=val(style,'name')||sid,chain=[pr];
      for(let s=style;s&&chain.length<12;s=styles.get(val(s,'basedOn')))chain.push(child(s,'pPr'));
      const prop=name=>{
        for(const props of chain){const el=child(props,name);if(el)return el}
      };
      const align=attr(prop('jc')),num=val(prop('numPr'),'numId');
      if(/^(title|标题|主标题)$/i.test(label)){
        title=new Map([['center','主标题居中'],['left','主标题左对齐'],['start','主标题靠行首']]).get(align)||'';
        continue;
      }
      const level=attr(prop('outlineLvl')),heading=/^(?:heading|标题)\s*([1-9])$/i.exec(label);
      if(/^[0-8]$/.test(level)||(!level&&heading)){
        levels.add(level?Number(level)+1:Number(heading[1]));
        if((num&&num!=='0')||/^(第[一二三四五六七八九十百\d]+[章节目]|[一二三四五六七八九十]+、|\d+(?:\.\d+)*[、.．\s])/.test(text))numbered=true;
        continue;
      }
      if(/题注|caption/i.test(label)||/^[图表]\s*\d+/.test(text))captions=true;
      if(/题注|caption|副题|subtitle|摘要|引句|说明/i.test(label))continue;
      if(num&&num!=='0')lists++;
      if(/^[一二三四五六七八九十]+、/.test(text))chinese++;
      alignments.push(align);
      const ind=prop('ind');
      if(['firstLine','firstLineChars'].some(k=>/^0*[1-9]\d*$/.test(attr(ind,k))))indents++;
    }
    const heading=join([title,levels.size>1?'正文按多级标题分节':levels.size?'正文按同级标题分节':'',numbered&&'标题带编号']);
    const flow=join([
      indents>=2&&indents*2>alignments.length&&'正文多用首行缩进',
      alignments.length>=3&&alignments.slice(-2).every(a=>a==='right')&&'末尾两段右对齐',
      lists>=2?'有编号或项目列表':chinese>=2?'段落用中文序号分项':''
    ]);
    const figures=all(body,'drawing').length||all(body,'pict').length;
    return [heading,flow,join([figures&&'正文含插图或图形',captions&&'有图表题注'])];
  }

  function table(body){
    const tables=children(body,'tbl');
    if(!tables.length)return '';
    const first=tables[0],rows=children(first,'tr').map(r=>children(r,'tc').map(c=>child(c,'tcPr')));
    const borders=child(child(first,'tblPr'),'tblBorders');
    const off=v=>v==='none'||v==='nil';
    const line=v=>v&&!off(v);
    const edge=(c,side)=>line(val(child(c,'tcBorders'),side));
    const details=[];
    if(rows.length>=2&&rows.every(row=>row.length>=2)){
      const vertical=['left','right','insideV','start','end'];
      const noV=['left','right','insideV'].every(k=>off(val(borders,k)))&&
        !vertical.some(k=>line(val(borders,k)))&&
        !rows.some(r=>r.some(c=>vertical.some(k=>edge(c,k))));
      const separator=rows[0].every(c=>edge(c,'bottom'))||rows[1].every(c=>edge(c,'top'));
      const extra=rows.slice(1,-1).some(r=>r.some(c=>edge(c,'bottom')))||rows.slice(2).some(r=>r.some(c=>edge(c,'top')));
      const ends=line(val(borders,'top'))&&line(val(borders,'bottom'));
      if(noV&&ends&&separator&&!extra&&off(val(borders,'insideH')))details.push('采用三线表');
      else if(ends&&['insideH','insideV','left','right'].every(k=>line(val(borders,k))))details.push('表格有完整网格线');
      else if(noV&&line(val(borders,'insideH')))details.push('表格用横线分行，未设竖线');
    }
    if(rows[0]?.length>1){
      const fills=rows[0].map(c=>val(c,'shd')==='nil'?'':attr(child(c,'shd'),'fill').toUpperCase());
      const color=fills[0];
      if(color!=='FFFFFF'&&/^[0-9A-F]{6}$/.test(color)&&fills.every(v=>v===color)){
        const [r,g,b]=color.match(/../g).map(v=>parseInt(v,16));
        const tone=Math.max(r,g,b)<100?'深色':r===g&&g===b?'灰色':b>Math.max(r,g)+25?'蓝色':'彩色';
        details.push('首行用'+tone+'底纹');
      }
    }
    const summary=join(details);
    return !summary?'文中穿插表格':tables.length>1?'第一张表'+summary.replace(/^表格/,''):summary;
  }

  function margins(parts){
    const notes=[];
    for(const [prefix,label] of [['header','页眉'],['footer','页脚']]){
      const roots=[...parts].filter(([k])=>k.startsWith(prefix)).map(([,v])=>v);
      const page=roots.some(r=>/\bPAGE\b/i.test(all(r,'instrText').map(t=>t.textContent).join(''))||
        all(r,'fldSimple').some(t=>/\bPAGE\b/i.test(attr(t,'instr'))));
      if(page)notes.push(label+'带页码');
      else if(roots.some(r=>all(r,'t').some(t=>t.textContent.trim())))notes.push(label+'有文字');
    }
    return join(notes);
  }

  window.readWordStyle=async function(file){
    try{
      const doc=await parts(file),body=child(doc.get('document'),'body');
      check(body);
      const [head,flow,media]=paragraphs(doc,body);
      return [head,flow,table(body),media,margins(doc)].filter(Boolean);
    }catch{return []}
  };
})();