// Browser-only experiments for the document shelves. No source file is edited.
(() => {
  "use strict";
  const demos=window.AtlasDemos=window.AtlasDemos||{};
  const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;", '"':"&quot;","'":"&#39;"}[c]));
  const pad=v=>String(v).padStart(2,'0');
  const options=(pairs,current)=>pairs.map(([key,label])=>`<option value="${esc(key)}" ${key===current?'selected':''}>${esc(label)}</option>`).join('');
  const buttons=(action,labels,active=0)=>`<div class="ad-tabs">${labels.map((label,i)=>`<button type="button" data-${action}="${i}" aria-pressed="${i===active}">${label}</button>`).join('')}</div>`;
  const press=(root,k,v)=>root.querySelectorAll('[data-'+k+']').forEach(b=>b.setAttribute('aria-pressed',b.dataset[k]===String(v)));
  function mount(root,topic,html){
    const box=document.createElement('div');
    box.className='ad-tool ad-'+topic;
    box.innerHTML=html;
    root.replaceChildren(box);
    const find=sel=>box.querySelector(sel);
    const act=(type,listener)=>box.addEventListener(type,ev=>listener(ev.target.closest('button')||ev.target,ev));
    return {box,find,act};
  }
  function save(name,text,type='text/markdown'){
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([text],{type:type+';charset=utf-8'}));
    a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2400);
  }
  async function copy(btn,text){
    try{
      await navigator.clipboard.writeText(text);
    }catch{
      const n=document.createElement('textarea');
      n.value=text;n.style.cssText='position:fixed;left:-10000px';
      document.body.append(n);n.select();
      let ok=false;try{ok=document.execCommand('copy')}catch{}n.remove();
      if(!ok){window.prompt('请手动复制',text);return}
      btn.focus({preventScroll:true});
    }
    const label=btn.dataset.label||btn.textContent;btn.dataset.label=label;
    btn.textContent='已复制';setTimeout(()=>btn.textContent=label,1500);
  }

  // Document layouts use one common excerpt, next to the original page exported from Word.
  const formats={
    'word-threeline':[25,24,21,14,12,12,21,'宋体','黑体',0,0,0,1],
    'word-notice':[26,25,21,15,14,14,25,'仿宋','黑体',1,3,0,1],
    'word-grid':[20,21,23,15,12,11.5,20,'微软雅黑','黑体',2,1,0,1],
    'word-blue':[22,22,24,15,12.5,12,21,'微软雅黑','微软雅黑',2,2,1,0],
    'word-manual':[23,20,23,16,12.5,11.5,20,'微软雅黑','微软雅黑',0,3,2,0],
    'word-interview':[26,22,25,15,12,12,21,'宋体','微软雅黑',2,3,3,0]
  };
  demos.word=({root,item,url})=>{
    const [hm,vm,title,h1,h2,body,line,font,head,number,border,ink,center]=formats[item.id]||formats['word-threeline'];
    const colors=[['墨黑','#000000'],['石蓝','#194D88'],['松绿','#08786B'],['陶红','#A44026']];
    const fonts=['宋体','仿宋','微软雅黑','楷体'];
    const nums=[['1　','1.1　','2　'],['一、','（一）','二、'],['','','']];
    const numLabels=['数字分级','中文分级','无编号'];
    const rules=['三线表','灰格表','隔行底纹','纯文字'];
    const descriptions=['顶线和底线各 1.5 磅，表头下线 0.75 磅，不使用竖线或底纹','内外框线均为 0.5 磅，表头灰底，首列浅灰','深色表头搭配白字，浅色隔行填充，不加竖线','将表格内容改写为文字，不绘制表格'];
    const original=url(item.preview);
    const {box,find,act}=mount(root,'word',`
      <div class="ad-bar">${buttons('view',['同题试排','查看原稿'])}<span class="ad-legend">A4　210 × 297 mm</span></div>
      <div class="ad-columns">
        <div class="ad-drawing">
          <div class="ad-paper" data-paper>
            <div class="ad-doc-title">档案数字化试点简报</div>
            <div class="ad-doc-heading"><span></span>本期进度</div>
            <p>本期合计整理资料 240 份，已完成 204 份。优先复核照片日期，再处理缺页和字迹模糊的记录。</p>
            <div class="ad-doc-sub"><span></span>分类统计</div>
            <table class="ad-stats"><thead><tr><th>资料</th><th>计划</th><th>完成</th><th>完成率</th></tr></thead><tbody>
              <tr><td>照片</td><td>120</td><td>108</td><td>90%</td></tr>
              <tr><td>书信</td><td>80</td><td>64</td><td>80%</td></tr>
              <tr><td>地图</td><td>40</td><td>32</td><td>80%</td></tr>
            </tbody></table>
            <p data-prose>照片完成 108 份，进度为 90%。书信完成 64 份，地图完成 32 份，均达到各自计划的 80%。</p>
            <div class="ad-doc-heading"><span></span>下一步安排</div>
            <p>周五前核对剩余 36 份材料的编号和入库记录。</p>
          </div>
          <div data-orig hidden><a target="_blank" rel="noopener" href="${esc(original)}"><img src="${esc(original)}" alt="${esc(item.name)}原稿，点开查看大图"></a></div>
        </div>
        <div class="ad-panel">
          <div class="ad-row"><b>调排版</b><button type="button" class="ad-link" data-reset>恢复预设</button></div>
          <form class="ad-form">
            <div><strong>表格处理</strong>${buttons('rule',rules,border)}</div>
            <div><strong>章节层级</strong>${buttons('number',numLabels,number)}</div>
            <div class="ad-row"><strong>强调色</strong><div class="ad-colors">${colors.map(([name,color],i)=>`<button type="button" data-ink="${i}" title="${name}" aria-label="${name}" aria-pressed="${ink===i}" style="--ad-swatch:${color}"></button>`).join('')}</div></div>
            <div class="ad-pair">
              <label>正文<select name="font">${options(fonts.map(f=>[f,f]),font)}</select></label>
              <label>字号<select name="size">${options([10.5,11,11.5,12,13,14,15].map(v=>[v,v+' 磅']),body)}</select></label>
            </div>
            <label>固定行距 <output></output><input type="range" name="line" min="16" max="32" value="${line}"></label>
          </form>
          <div class="ad-actions"><button class="ad-main" data-copy type="button">复制排版要求</button><button type="button" data-save>导出说明</button></div>
          <button type="button" class="ad-pan" data-compare>回看试排 ↑</button><div class="ad-note" data-tip>用同一段示例文字比较版式。这里只生成排版说明，保留原件。</div>
        </div>
      </div>`);
    const form=find('form'),paper=find('[data-paper]');
    let rule=border,level=number,color=ink;
    form.addEventListener('submit',e=>e.preventDefault());
    const mode=n=>{
      press(box,'view',n);paper.hidden=!!n;find('[data-orig]').hidden=!n;
      find('[data-tip]').textContent=n?'原稿由 Word 导出，点图可放大。调整参数会切回试排。':'同一段示例文字便于比较版式。只生成排版说明，保留原件。';
    };
    function update(){
      const {size,font,line}=form.elements;
      mode(0);
      press(box,'rule',rule);press(box,'number',level);press(box,'ink',color);
      paper.dataset.format=rule;
      find('output').textContent=line.value+' 磅';
      const css=paper.style;
      for(const [k,v] of Object.entries({color:colors[color][1],title:title/12+'em',h1:h1/12+'em',h2:h2/12+'em',body:Number(size.value)/12+'em',line:line.value/size.value,align:center?'center':'left',font:`"${font.value}","SimSun",serif`,head:`"${head}",sans-serif`})){
        css.setProperty('--ad-'+k,v);
      }
      paper.querySelectorAll('span').forEach((s,i)=>s.textContent=nums[level][i]);
      find('table').hidden=rule===3;find('[data-prose]').hidden=rule!==3;
    }
    const brief=()=>`参照「${item.name}」制作可编辑的 Word 文档，按下列设置调整版式。\n\nA4 纵向，左右边距 ${hm} 毫米、上下 ${vm} 毫米。题名 ${title} 磅${center?'居中':'左对齐'}，强调色 ${colors[color].join(' ')}。\n\n标题 1 用${head} ${h1} 磅，标题 2 用${head} ${h2} 磅。${level===2?'不加章节编号。':'将标题样式绑定原生多级列表，编号示意为 '+nums[level].map(s=>s.trim()).join(' / ')+'。'}\n\n正文${form.elements.font.value} ${form.elements.size.value} 磅，固定行距 ${form.elements.line.value} 磅。${descriptions[rule]}。${rule===3?'':'所有数据表保持可编辑，数值右对齐。'}\n\n仅用本次提供的资料，缺少的数据标为待补。交付前核对导航层级和打印分页。`;
    act('input',update);
    act('click',b=>{
      const d=b.dataset;
      if('view' in d)return mode(+d.view);
      if('compare'in d){mode(0);paper.scrollIntoView({block:'center'});return;}
      if('copy'in d)return copy(b,brief());
      if('save'in d)return save('排版要求.md','# 排版要求\n\n'+brief());
      if('reset'in d){form.reset();rule=border;level=number;color=ink;}
      else if('rule'in d)rule=+d.rule;
      else if('number'in d)level=+d.number;
      else if('ink'in d)color=+d.ink;
      else return;
      update();
    });
    update();
  };

  // Selected cells from 潮汐来信. Monetary calculations use fen.
  demos.sheet=({root})=>{
    const tabs=['拍摄排期','镜头素材','项目费用'];
    const headers=[['环节','地点','开始','用时 / 分','结束','排期占比'],['镜号','画面','景别','时长 / 秒','剪辑选择','备份状态'],['项目','数量','单价 / 元','预算 / 元','已付 / 元','余额 / 元']];
    const choices=['入选','备选','补拍'];
    const initial=[
      [['集合清点','民宿前厅',25],['开场空镜','栈桥南端',35],['人物出场','轮渡候船厅',50],['动作特写','窗口长桌',35],['采访同期声','老邮局',45],['午间转场','滨海车站',50],['结尾远景','防波堤',60],['补录声音','栈桥南端',25],['素材交接','民宿前厅',35]],
      [['01A','潮水拍上石阶','远景',12,0,1],['01B','灯塔后的白帆','远景',10,1,1],['02A','人物走向检票口','全景',15,0,1],['02B','候船时回头','近景',8,0,1],['03A','信封露出一角','特写',6,0,1],['03B','手指展开信纸','特写',10,2,0],['04A','窗边讲述往事','中景',38,0,1],['04B','桌上旧邮戳','特写',5,1,0],['05A','栈桥上的背影','全景',16,0,0],['05B','海面倒影','远景',12,2,0]],
      [['器材车',1,420,400],['轮渡票',8,15,120],['录音设备',1,210,210],['灯具',2,65,130],['邮局借景',1,300,150],['信纸和信封',3,12,36],['午餐',8,35,0],['饮用水',2,28,56],['备份硬盘',1,380,395],['字幕校对',1,180,0]]
    ];
    const data=initial.map(rows=>rows.map(row=>[...row]));
    const {box,act,find}=mount(root,'sheet',`
      <div class="ad-bar">${buttons('table',tabs)}<div class="ad-actions"><button data-reset type="button" class="ad-link">重置此表</button><button data-csv type="button" class="ad-main">导出当前 CSV</button></div></div>
      <div class="ad-kpis">
        <label data-call>集合时间<input type="time" step="60" value="06:30"></label>
        <div data-summary aria-live="polite"></div>
      </div>
      <div class="ad-pan">左右滑动查看整张表　↔</div>
      <div class="ad-scroll" tabindex="0" role="region" aria-label="可横向滚动的试算工作表"><table></table></div>
      <div class="ad-footer"><span class="ad-legend"><i></i>浅黄格可编辑，切表保留改动</span><span data-help></span></div>`);
    const clock=find('[type=time]');
    let tab=0,csv=[];
    const money=num=>(num/100).toLocaleString('zh-CN',{minimumFractionDigits:2,maximumFractionDigits:2,useGrouping:false});
    const fmt=t=>(t>=1440?'第'+(Math.floor(t/1440)+1)+' 天 ':'')+pad(Math.floor(t/60)%24)+':'+pad(t%60);
    const total=ns=>ns.reduce((a,b)=>a+b,0);
    const metric=(title,count,unit='')=>`<div><small>${title}</small><b>${count}</b><span>${unit}</span></div>`;
    function draw(){
      press(box,'table',tab);
      find('[data-call]').hidden=tab!==0;
      const field=(i,j,headline,max,step=1)=>`<input type="number" min="0" required step="${step}" max="${max}" data-r="${i}" data-c="${j}" aria-label="${data[tab][i][0]} ${headers[tab][headline]}" value="${data[tab][i][j]??''}">`;
      find('table').innerHTML=`<thead><tr>${headers[tab].map((h,i)=>`<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>`+data[tab].map(([name,a,b,c,d,e],i)=>{
        const cells=tab===0?[name,a,'',field(i,2,3,1440),'','']:tab===1?[name,a,b,field(i,3,3,86400),`<select aria-label="${name} 剪辑选择" data-r="${i}" data-c="4">${options(choices.map((v,index)=>[index,v]),d)}</select>`,`<label><input type="checkbox" aria-label="${name} 已核对" data-r="${i}" data-c="5" ${e?'checked':''}> <span></span></label>`]:[name,field(i,1,1,9999),field(i,2,2,999999,.01),'',field(i,3,4,9999999,.01),''];
        return '<tr>'+cells.map(cell=>`<td>${cell}</td>`).join('')+'</tr>';
      }).join('')+'</tbody>';
      find('[data-help]').textContent=['将首行改成 35 分钟，看看收工时间。跨日请在原表分日排期。','改变 01A 的选择，核对入选总时长。点击备份状态可切换。','预算 = 数量 × 单价。余额 = 预算 − 已付。红色负值提示超支。'][tab];
      update();
    }
    function update(){
      const rows=data[tab],trs=find('tbody').rows;
      let info='',complete=rows.every(row=>!row.includes(null));
      csv=[];
      if(tab===0){
        const sum=total(rows.map(r=>r[2]));
        let start=clock.valueAsNumber/60000;
        complete=complete&&Number.isFinite(start);
        rows.forEach(([name,loc,dur],i)=>{
          const cells=trs[i].cells;
          const begin=Number.isFinite(start)?fmt(start):'—';
          start=dur===null?NaN:start+dur;
          const end=Number.isFinite(start)?fmt(start):'—';
          cells[2].textContent=begin;cells[4].textContent=end;
          const share=complete&&sum?(dur/sum*100).toFixed(1):0;
          cells[5].innerHTML=`<div class="ad-share"><i style="width:${share}%"></i></div>${share}%`;
          csv.push([name,loc,begin,dur,end,share+'%']);
        });
        info=metric('已排时长',complete?sum:'待补录',' 分')+metric('预计收工',complete?fmt(start):'待补录')+metric('工作环节',rows.length,' 项');
      }else if(tab===1){
        const count=rows.filter(r=>r[4]===0);
        rows.forEach(([name,what,size,dur,state,backup],i)=>{
          const cells=trs[i].cells;
          cells[4].dataset.retake=state===2;
          const label=backup?'已核对':'待核对';
          cells[5].querySelector('span').textContent=label;
          csv.push([name,what,size,dur,choices[state],label]);
        });
        info=metric('入选 / 全部',count.length+' / '+rows.length)+metric('入选时长',complete?total(count.map(r=>r[3])):'待补录',' 秒')+metric('需补拍',rows.filter(r=>r[4]===2).length,' 条')+metric('待核对',rows.filter(r=>!r[5]).length,' 条');
      }else{
        let budget=0,paid=0,n=0;
        rows.forEach(([name,x,y,z],i)=>{
          const cells=trs[i].cells;
          const est=x===null||y===null?null:x*Math.round(y*100);
          const sent=z===null?null:Math.round(z*100);
          const balance=est===null||sent===null?null:est-sent;
          cells[3].textContent=est===null?'待补录':money(est);
          cells[5].textContent=balance===null?'待补录':money(balance);
          cells[5].dataset.debt=balance<0;
          if(balance<0)n++;
          budget+=est||0;paid+=sent||0;
          csv.push([name,x,y,cells[3].textContent,z,cells[5].textContent]);
        });
        const amount=n=>complete?'¥'+money(n):'待补录';
        info=metric('预算',amount(budget))+metric('已付',amount(paid))+metric('余额',amount(budget-paid))+metric('超支项',complete?n:'—');
      }
      find('[data-csv]').disabled=!complete;
      find('[data-summary]').innerHTML=info;
    }
    act('input',field=>{
      const {r,c}=field.dataset;
      if(r!=null)data[tab][r][c]=field.type==='checkbox'?Number(field.checked):field.value===''||!field.validity.valid?null:Number(field.value);
      update();
    });
    act('click',b=>{
      const d=b.dataset;
      if('table'in d){tab=+d.table;draw()}
      if('reset'in d){data[tab]=initial[tab].map(r=>[...r]);if(tab===0)clock.value='06:30';draw();}
      if('csv'in d){
        const quote=v=>'"'+String(v).replaceAll('"','""')+'"';
        save(tabs[tab]+'.csv','\uFEFF'+[headers[tab],...csv].map(r=>r.map(quote).join(',')).join('\r\n'),'text/csv');
      }
    });
    draw();
  };

  // Live reconstruction of the proposal using its four original illustrations.
  demos.slides=({root,item,url})=>{
    const shots=[['inkwash','黄昏','孩子站在松树下，向海面张望。','远处只有鸟叫和浪声。'],['pixel','夜里','塔灯一长一短，闪了两次。','孩子等了许久，没听见船笛。'],['papercut','清晨','天亮时，船笛也一长一短。','孩子循声跑向画面外的码头。']];
    const illustration=key=>esc(url('samples/art-'+key+'.svg'));
    const labels=['海报封面','三幕分镜','制作排期'];
    const {box,find,act}=mount(root,'slides',`
      <div class="ad-bar">${buttons('page',labels)}<div class="ad-actions"><span class="ad-legend">16∶9　/　3 页</span><button class="ad-main" data-full type="button">放大演示 ↗</button></div></div>
      <div class="ad-columns">
        <div class="ad-projector" tabindex="0" aria-label="幻灯片预演，左右箭头翻页">
          <div class="ad-frame"><div data-screen></div></div>
          <div class="ad-play"><button type="button" data-dir="-1" aria-label="上一页">←</button><span aria-live="polite" data-pos></span><button type="button" data-dir="1" aria-label="下一页">→</button><button data-play type="button">自动翻页</button><button data-exit type="button" hidden>退出放映</button></div>
          <details class="ad-transcript"><summary>展开大字版内容</summary><div data-reader></div></details>
        </div>
        <div class="ad-panel">
          <div class="ad-row"><b>镜头时间轴</b><button type="button" class="ad-link" data-reset>还原 60 秒</button></div>
          <div class="ad-strip"></div>
          <div class="ad-durations">${shots.map((s,i)=>`<label>${s[1]} <output></output><input type="range" min="3" max="60" value="${i===1?30:15}" data-shot="${i}"></label>`).join('')}</div>
          <div class="ad-note">拖动时长，封面、分镜和排期同步更新。</div>
          <div class="ad-coach"><b>讲解提示</b><p data-coach></p></div>
          <div class="ad-actions"><button class="ad-main" type="button" data-save>导出讲稿</button><a class="ad-link" href="${esc(url(item.preview))}" target="_blank" rel="noopener">看原稿封面 ↗</a></div>
        </div>
      </div>`);
    let page=0,interval=null,seconds=[15,30,15];
    const projector=find('.ad-projector');
    const stop=()=>{clearInterval(interval);interval=null;find('[data-play]').textContent='自动翻页'};
    const total=()=>seconds.reduce((a,b)=>a+b,0);
    const notes=()=>['站在岸边等船的人最想听见什么声音？先让观众猜一猜。',`中段用 ${seconds[1]} 秒表现等待。清晨先传来笛声，再让孩子起跑，船仍留在画外。`,'先请观众复述最后一个动作。若没人听出呼应，先调整静默长度，再考虑补一帧船影。'];
    const times=i=>[0,seconds[0],seconds[0]+seconds[1],total()][i];
    const span=i=>times(i)+' 至 '+times(i+1)+' 秒';
    const rows=()=>[['工作日','主责','制作内容','当天交付'],['第 1 天','导演','确定海岸机位和孩子的视线方向','三段分镜草图'],['第 2 天','美术','统一塔身比例，绘制三种光线下的海岸','分层场景原稿'],['第 3 天','动画','完成两次闪光和孩子跑出画面的动作',total()+' 秒无声样片'],['第 4 天','声音','将塔灯和汽笛调成相同的长短节奏','带声音的试映版'],['第 5 天','剪辑','记录观众反馈，调整船笛和起跑的间隔','首版成片与修改清单']];
    function render(){
      press(box,'page',page);
      find('[data-pos]').textContent=pad(page+1)+' / 03';
      find('[data-coach]').textContent=notes()[page];
      find('.ad-strip').innerHTML=seconds.map(s=>`<i style="flex:${s}"></i>`).join('')+`<b>${total()} 秒</b>`;
      box.querySelectorAll('.ad-durations output').forEach((o,i)=>{o.textContent=seconds[i]+' 秒'});
      const stage=find('[data-screen]');
      const transcript=['灯塔守望\n'+total()+' 秒无对白动画短片提案',shots.map((s,i)=>span(i)+'　'+s[1]+'\n'+s[2]+s[3]).join('\n\n'),rows().slice(1).map(r=>r.join('　')).join('\n\n')];
      find('[data-reader]').textContent=transcript[page];
      if(page===0)stage.innerHTML=`<div class="ad-cover"><div><strong>灯塔守望</strong>${total()} 秒无对白动画短片提案</div><img alt="夕阳下的灯塔" src="${illustration('screenprint')}"></div>`;
      if(page===1)stage.innerHTML=`<div class="ad-slide"><strong>孩子在灯塔下等父亲的船</strong><p>灯闪两次，船笛也响两声。画风随天色变化，海浪声贯穿全片</p><div class="ad-shots">${shots.map(([im,when,p1,p2],i)=>`<div><img src="${illustration(im)}" alt="${when}的灯塔"><b>${span(i)}　${when}</b>${p1}<br>${p2}</div>`).join('')}</div></div>`;
      if(page===2)stage.innerHTML=`<div class="ad-slide"><strong>五天制作首版，试映时检验结尾</strong><p>请试映观众说说孩子为什么跑向码头，听听他们是否把船笛和塔灯联系起来</p><table>${rows().map(r=>'<tr>'+r.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')}</table></div>`;
    }
    const step=n=>{page=(page+n+3)%3;render()};
    const full=()=>document.fullscreenElement===projector;
    const syncFull=()=>{find('[data-exit]').hidden=!full();if(!full())stop()};
    document.addEventListener('fullscreenchange',syncFull);
    find('.ad-transcript').addEventListener('toggle',e=>{if(e.target.open)stop()});
    if(!projector.requestFullscreen||!document.fullscreenEnabled)find('[data-full]').hidden=true;
    act('input',b=>{seconds[+b.dataset.shot]=+b.value;stop();page=1;render()});
    projector.addEventListener('keydown',e=>{
      if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();e.stopPropagation();stop();step(e.key==='ArrowLeft'?-1:1)}
    });
    act('click',async b=>{
      const d=b.dataset;
      if('dir'in d){stop();step(+d.dir)}
      if('page'in d){stop();page=+d.page;render()}
      if('play'in d){
        if(interval!==null)stop();
        else{b.textContent='暂停翻页';interval=setInterval(()=>step(1),6000)}
      }
      if('full'in d)try{await projector.requestFullscreen();projector.focus()}catch{b.textContent='浏览器未允许全屏'}
      if('exit'in d&&full())document.exitFullscreen();
      if('reset'in d){stop();seconds=[15,30,15];box.querySelectorAll('[data-shot]').forEach((el,i)=>el.value=seconds[i]);render()}
      if('save'in d){
        const sequence=shots.map((s,i)=>span(i)+'　'+s.slice(1).join(' ')).join('\n\n');
        save('灯塔守望讲稿.md',`# 灯塔守望 · ${total()} 秒短片提案\n\n## 开场\n\n${notes()[0]}\n\n## 分镜\n\n${sequence}\n\n${notes()[1]}\n\n## 试映与制作排期\n\n${notes()[2]}\n\n${rows().map(r=>r.join('　')).join('\n\n')}`);
      }
    });
    render();
    return ()=>{stop();document.removeEventListener('fullscreenchange',syncFull);if(full())document.exitFullscreen()};
  };

  // One fictional event, told in five voices. Keep source notes in memory only.
  const stories={
    'write-field':['船还没来，手已经举起',[
      ['动作','六点零三分，阿澄把手从口袋里抽出来，举过头顶。'],
      ['近景','录音机的红灯亮着，一颗水珠沿着话筒线往下滑。'],
      ['原话','“听，第二声要来了。”'],
      ['环境','雾里传来一长一短两声船笛，栈桥那头还是白的。'],
      ['回环','直到船头挤出雾，阿澄才放下手。']
    ],'先写手，再写船。用一个动作量出等待的长度。'],
    'write-brief':['保留三秒画外船笛',[
      ['待决','片头两版需要在今晚锁定一版。'],
      ['建议','建议用甲版，在渡轮入画前三秒先听见船笛。'],
      ['依据','六名试看片者中，四人在船出现前认出了渡轮。样本很小，只供本轮剪辑参考。'],
      ['备选','若片头要再短两秒，可用声画同时进入的乙版。'],
      ['期限','请导演在今晚八点前确认片头长度。']
    ],'把决定和截止时间写明，看片反馈只支撑这一次选择。'],
    'write-explain':['眼前都是雾，怎么知道船来了？',[
      ['实验','闭上眼睛，听一长一短两声笛响。你先想到了什么？'],
      ['观察','再睁眼。画面上只有一只举起的手，三秒后才看得见船。'],
      ['原理','下一镜的声音先走进当前画面，这种剪法叫声音先入。'],
      ['边界','若前一镜刚好有一列火车，笛声就可能被听成火车鸣笛。'],
      ['自测','把笛声推迟三秒。雾里的那段等待还在吗？']
    ],'把术语留到第三句，让读者先体验，再给现象命名。'],
    'write-dialogue':['还不放下吗',[
      ['场景','【清晨，雾里的栈桥】阿澄的手举得笔直。'],
      ['动作','小满把录音机放到她脚边，顺着她的手看过去。'],
      ['对白','小满　看见船了？\n阿澄　没。\n小满　那你跟谁招手？'],
      ['停顿','雾里响起两声船笛。三秒后，船头露了出来。'],
      ['转折','阿澄　跟你。让你开始录。']
    ],'动作从头到尾没变，最后一句改变它的含义。'],
    'write-review':['船笛提前三秒，会改变观众的判断吗？',[
      ['问题','对同一个雾中渡轮镜头，提前播放船笛，能否让人更早认出声源？'],
      ['方法','六名观众先看声画同步版，再看笛声提前三秒的版本。每次看完复述第一反应。'],
      ['观察','第二轮有四人说，船没出现就认出了渡轮。'],
      ['限制','观看顺序固定，第一轮可能已让观众记住画面。'],
      ['复试','下轮只改观看顺序。随机分成两组，每组先看不同版本。']
    ],'让读者知道观察和结论之间还隔着哪个变量。']
  };
  demos.writing=({root,item,items})=>{
    const id=Object.prototype.hasOwnProperty.call(stories,item.id)?item.id:'write-field';
    const names=Object.fromEntries(items.map(t=>[t.id,t.name]));
    const others=Object.keys(stories).filter(k=>k!==id);
    const compare=id==='write-dialogue'?'write-brief':'write-dialogue';
    const parts=stories[id][1];
    const {box,find,act}=mount(root,'writing',`
      <div class="ad-bar">${buttons('view',['同题对读','写我的提纲'])}<button type="button" class="ad-link" data-mark aria-pressed="true">隐藏结构标记</button></div>
      <div class="ad-spread">
        <div class="ad-leaf" data-left></div>
        <div class="ad-leaf ad-right" data-right>
          <div class="ad-row"><span class="ad-legend">对照文体</span><select aria-label="选择对照文体">${options(others.map(k=>[k,names[k]||stories[k][0]]),compare)}</select></div>
          <div data-comp></div>
        </div>
        <div class="ad-leaf ad-right ad-compose" hidden>
          <div class="ad-row"><b>套用段落结构</b><small data-count></small></div>
          <label>选题<input type="text" maxlength="140" placeholder="填写自己的标题" data-title></label>
          ${parts.map(([part],i)=>`<label>${part}<textarea rows="1" maxlength="2500" data-part="${i}" placeholder="${['用一句话起笔','补充这段的材料','放入关键细节','补上条件或变化','留下最后一句'][i]}"></textarea></label>`).join('')}
          <div class="ad-actions"><button type="button" class="ad-main" data-export>导出提纲</button><button type="button" data-copy>复制给 AI</button></div>
          <div class="ad-note">仅保留在本页。换样板或刷新前请导出。</div>
        </div>
      </div>
      <div class="ad-footer"><span>同一场景 · 雾中渡轮</span><span>人物与试映数据均为虚构的写作示例。</span></div>`);
    const sample=k=>{
      const [t,p,guide]=stories[k];
      return `<div class="ad-headline">${t}</div>${p.map(([part,content])=>`<p><i>${part}</i>${content}</p>`).join('')}<div class="ad-digest">${guide}</div>`;
    };
    find('[data-left]').innerHTML=`<div class="ad-row"><span class="ad-legend">当前文体</span><b>${esc(item.name)}</b></div>`+sample(id);
    const fields=[...box.querySelectorAll('[data-part]')];
    function draw(){
      find('[data-comp]').innerHTML=sample(find('select').value);
      const count=fields.map(el=>el.value).join('').replace(/\s/g,'');
      find('[data-count]').textContent=Array.from(count).length+' 字';
    }
    const instructions=()=>`# ${find('[data-title]').value.trim()||'待定选题'}\n\n请按「${item.name}」写作。参考以下段落次序，只使用这次提供的事实。缺失材料标为待补，不编造人物原话、数据或来源。\n\n${parts.map(([part],i)=>'## '+part+'\n\n'+(fields[i].value.trim()||'〔待补〕')).join('\n\n')}\n\n## 风格提示\n\n${item.prompt}`;
    act('input',draw);
    act('click',b=>{
      const d=b.dataset;
      if('view'in d){press(box,'view',d.view);find('[data-right]').hidden=!!+d.view;find('.ad-compose').hidden=!+d.view}
      if('mark'in d){
        const hide=box.classList.toggle('ad-hide');
        b.textContent=hide?'显示结构标记':'隐藏结构标记';b.setAttribute('aria-pressed',String(!hide));
      }
      if('export'in d)save(item.name+'提纲.md',instructions());
      if('copy'in d)copy(b,instructions());
    });
    draw();
  };
})();
