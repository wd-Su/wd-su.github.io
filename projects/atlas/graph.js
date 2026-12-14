/* 同一棵分类树同时驱动公开浏览、本机草稿和发布预览。 */
window.createAtlasGraph=()=>{
 'use strict';
 const {D,qs,esc,groups,nodes,topic,items,entries,topicURL,itemURL,icon,preview,cover,src,sync}=Atlas;
 const net=qs('#network'),spot=qs('#spot'),bar=qs('#keys'),board=qs('.at-atlas');
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 const set=(el,values)=>{for(const key in values)el.setAttribute(key,values[key])};
 set(svg,{role:'group','aria-label':'可拖动的创作图谱，按 Tab 选节点，回车展开，方向键移动'});
 svg.innerHTML='<g class="camera"><g class="connections"></g><g class="retiring" aria-hidden="true"></g><g class="points"></g></g>';
 const camera=qs('.camera',svg),lines=qs('.connections',svg),points=qs('.points',svg),retiring=qs('.retiring',svg);
 const tree=new Map(),root='atlas-root',cap=10;
 const add=(id,title,type,parent,data)=>tree.set(id,{id,title,type,parent,data,children:[],count:type==='item'?1:0});
 add(root,'创作','root','');
 for(const n of D.nodes)add(n.id,n.title,n.type,n.parent||root,n);
 for(const a of D.items)add(a.id,a.name,'item',a.node,a);
 for(const n of tree.values())if(n.parent)tree.get(n.parent).children.push(n.id);
 function compute(n,group){
  n.color=n.data?.color||group||'#1b433b';
  for(const k of n.children)n.count+=compute(tree.get(k),n.color);
  return n.count;
 }
 compute(tree.get(root));
 // 为新增的小领域保留中轴上的空位，优先让专题较多的领域占据四角。
 const compact=groups.length<=6;
 const corners=groups.length>4&&compact?[...groups].sort((a,b)=>tree.get(b.id).children.length-tree.get(a.id).children.length).slice(0,4):groups;
 const slots=[...groups.filter(n=>corners.includes(n)),...groups.filter(n=>!corners.includes(n))].map(n=>n.id);
 const path=n=>{const out=[];while(n){out.unshift(n);n=tree.get(n.parent)}return out};
 const groupOf=n=>path(n).find(q=>q.type==='group');
 const topicOf=n=>path(n).find(q=>q.type==='topic');
 const leaves=n=>n.type==='item'?[n]:n.children.flatMap(k=>leaves(tree.get(k)));
 const face=n=>n.type==='topic'?cover(n.data):n.type==='item'?preview(n.data):'';
 const more=matchMedia('(prefers-reduced-motion: reduce)');
 let connections=false,shown=false,view={x:0,y:0,z:1},W=1,H=1,portrait=false,selected=tree.get('art')||tree.get(root);
 const expanded=new Set(),pins=new Map(),pages=new Map(),layout=new Map();
 const rad={root:37,group:37,topic:27,section:34,item:33};
 const gap=14,maxDistance=2*Math.max(...Object.values(rad))+gap;
 const levels={root:'全部',group:'领域',topic:'专题',section:'细类',item:'资料'};
 let links=[],moving=0,gesture=null,pinch=null,hoverId='',hasThumbs=false,departures=[];
 const clamp=(v,lo,hi)=>Math.max(lo,Math.min(v,hi)),deg=Math.PI/180;
 function shownChildren(n){
  if(!expanded.has(n.id))return [];
  if(n.type==='root'||n.type==='group')return n.children;
  const start=(pages.get(n.id)||0)*cap;
  return n.children.slice(start,start+cap);
 }
 function defaults(){
  expanded.clear();expanded.add(root);
  for(const n of groups)expanded.add(n.id);
  pins.clear();pages.clear();
 }
 defaults();
 function measure(){
  W=Math.max(1,svg.clientWidth);H=Math.max(1,svg.clientHeight);portrait=W/H<1.03;
 }
 function basePosition(n,index,total){
  if(n.type==='root')return [0,0];
  const ancestor=layout.get(n.parent);
  if(n.type==='group'){
   if(compact){
    const slot=slots.indexOf(n.id);
    if(slot<4)return [(slot%2?1:-1)*(portrait?86:185),(slot<2?-1:1)*(portrait?151:94)];
    const sign=slot===4?-1:1;
    return portrait?[sign*96,0]:[0,sign*98];
   }
   const a=(index/total)*Math.PI*2-Math.PI*.75,r=Math.max(280,total*68);
   return [Math.cos(a)*r*(portrait?.76:1.25),Math.sin(a)*r*(portrait?1.2:.8)];
  }
  const k=total===1?.5:index/(total-1),x=ancestor.x,y=ancestor.y;
  if(n.type==='topic'&&compact&&total<=6){
   if(slots.indexOf(n.parent)>=4){
    const sign=slots.indexOf(n.parent)===4?-1:1;
    const offset=(index-(total-1)/2)*74;
    return portrait?[x+sign*100,y+offset]:[x+offset,y+sign*100];
   }
   const a=(-22+156*k)*deg,dirX=Math.sign(x)||1,dirY=Math.sign(y)||1;
   const long=portrait?119:162,short=portrait?94:106;
   return [x+dirX*(portrait?short*Math.sin(a):long*Math.cos(a)),y+dirY*(portrait?long*Math.cos(a):short*Math.sin(a))];
  }
  const prev=layout.get(ancestor.n.parent);
  const angle=Math.atan2(y-(prev?.y||0),x-(prev?.x||0));
  const spread=Math.min(265,Math.max(100,(total-1)*39))*deg;
  const step=spread/Math.max(1,total-1);
  const r=Math.max(126,42/Math.sin(step/2));
  const a=angle+spread*(k-.5);
  return [x+Math.cos(a)*r,y+Math.sin(a)*r];
 }
 // 只固定指针或方向键正在移动的节点。之前拖过的位置是布局偏好，仍要参与碰撞。
 function separate(list,hold,preferPins=false,yieldNew=false){
  let overlap=0;
  // 节点多时按横坐标筛掉远处的节点，下一轮再按推开后的位置排序。
  const sweep=list.length>64;
  if(sweep)list.sort((a,b)=>a.x-b.x);
  for(let i=0;i<list.length;i++)for(let j=i-1;j>=0;j--){
   const p=list[i],q=list[j],x=p.x-q.x;
   if(sweep&&x>=maxDistance)break;
   const d=p.r+q.r+gap,y=p.y-q.y;
   if(Math.abs(x)>=d||Math.abs(y)>=d)continue;
   const len=Math.hypot(x,y),depth=d-len;
   if(depth<=0)continue;
   overlap=Math.max(overlap,depth);
   const dx=len?x/len*depth:depth,dy=len?y/len*depth:0;
   let a=p===hold?0:q===hold?1:.5;
   if(yieldNew&&p.entering!==q.entering&&a===.5)a=p.entering?1:0;
   if(preferPins&&pins.has(p.id)!==pins.has(q.id))a=pins.has(p.id)?0:1;
   p.x+=dx*a;p.y+=dy*a;q.x-=dx*(1-a);q.y-=dy*(1-a);
  }
  return overlap;
 }
 function settle(list,hold,remember=true){
  // 连锁碰撞时把位移逐个传下去，空旷时一次检查即可退出。
  for(let i=0;i<96;i++){
   // 新分支先自己让位，避免刚出现的第一帧把原有节点挤开。
   const depth=separate(list,hold,false,!remember&&i<22);
   if(depth<.01||i>=47&&depth<.5)break;
  }
  if(remember)for(const p of list)if(pins.has(p.id))pins.set(p.id,[p.x,p.y]);
 }
 function moveNode(p,x,y){
  const list=[...layout.values()],dx=x-p.x,dy=y-p.y;
  const children=list.filter(child=>child.n.parent===p.id&&!pins.has(child.id));
  // 快速划过时按短步推进，避免两次指针事件之间直接穿过邻居。
  const steps=clamp(Math.ceil(Math.hypot(dx,dy)/24),1,32);
  for(let i=1;i<=steps;i++){
   for(const child of children){
    child.x+=dx/steps*.32;child.y+=dy/steps*.32;
   }
   p.x+=dx/steps;p.y+=dy/steps;
   if(i<steps)separate(list,p);
  }
  settle(list,p);pins.set(p.id,[p.x,p.y]);paint();
 }
 function arrange(animate){
  const last=new Map(layout);layout.clear();
  function visit(k,i,count){
   const n=tree.get(k),[x,y]=pins.get(k)||basePosition(n,i,count);
   let px=x,py=y;
   // 展开的分支向外让出空间，拖动过的节点使用用户确定的锚点。
   if(!pins.has(k)&&expanded.has(k)&&n.children.length&&(n.type==='topic'||n.type==='section')){
    const base=n.type==='section'?layout.get(n.parent):{x:0,y:0};
    const d=Math.hypot(x-base.x,y-base.y)||1;
    const reach=n.type==='topic'?200:Math.min(180,76+14*n.children.length);
    px+=reach*(x-base.x)/d;py+=reach*(y-base.y)/d;
   }
   const p={n,id:k,x:px,y:py,r:rad[n.type],ax:px,ay:py};
   layout.set(k,p);
   const kids=shownChildren(n);
   kids.forEach((v,j)=>visit(v,j,kids.length));
  }
  visit(root,0,1);
  const list=[...layout.values()];
  // 重建布局时先尽量保留手动位置，再消除剩余碰撞。
  for(let iter=0;iter<31;iter++){
   for(const p of list)if(!pins.has(p.id)){
    p.x+=(p.ax-p.x)*.11;p.y+=(p.ay-p.y)*.11;
   }
   if(!separate(list,null,true))break;
  }
  settle(list);
  // 密集总览避免每帧重排几百个圆，仅做镜头移动和透明度过渡。
  const glide=animate&&list.length<=120;
  for(const p of list){
   const old=last.get(p.id),parent=layout.get(p.n.parent);
   p.entering=animate&&!old;
   p.ox=glide&&old?old.x:p.x;p.oy=glide&&old?old.y:p.y;
   if(glide&&!old&&parent){
    const dx=p.x-parent.x,dy=p.y-parent.y;
    const span=Math.max(.56,(p.r+parent.r+gap)/(Math.hypot(dx,dy)||1));
    p.ox=parent.x+span*dx;p.oy=parent.y+span*dy;
   }
   p.delay=p.entering&&parent ? .27+Math.min(7,parent.n.children.indexOf(p.id)%cap)*.018 : 0;
  }
  // 旧节点只做退场，立即移出键盘、指针命中和碰撞集合。
  if(animate&&last.size<=120)for(const [id,old] of last){
   if(layout.has(id))continue;
   let ancestor=tree.get(old.n.parent);
   while(ancestor&&!layout.has(ancestor.id))ancestor=tree.get(ancestor.parent);
   if(!ancestor)continue;
   const el=old.el,edge=document.createElementNS(svg.namespaceURI,'path');
   el.removeAttribute('data-node');el.removeAttribute('tabindex');
   el.classList.replace('g-node','g-ghost');
   set(edge,{stroke:old.n.color,'stroke-width':1.4});
   retiring.prepend(edge);retiring.append(el);
   departures.push({el,edge,old,to:layout.get(ancestor.id)});
  }
 }
 function fit(list,limit=1.18){
  if(!list.length)list=[...layout.values()];
  const left=Math.min(...list.map(p=>p.x-p.r)),top=Math.min(...list.map(p=>p.y-p.r));
  const width=Math.max(...list.map(p=>p.x+p.r))-left,height=Math.max(...list.map(p=>p.y+p.r))-top;
  const z=clamp(Math.min((W-32)/Math.max(1,width),(H-(portrait||list.length<17?94:46))/Math.max(1,height)),.12,limit);
  return {x:W/2-(left+width/2)*z,y:H/2-(top+height/2)*z,z};
 }
 function applyView(v){
  view=v;camera.setAttribute('transform',`translate(${v.x} ${v.y}) scale(${v.z})`);
  qs('#scale').textContent=Math.round(v.z*100)+'%';
 }
 function focus(n){
  const branch=[layout.get(n.id),...shownChildren(n).map(k=>layout.get(k))].filter(Boolean);
  if(n.type==='root'||!branch.length)return fit([...layout.values()]);
  const parent=layout.get(n.parent);
  if(parent&&n.type!=='group'&&fit([...branch,parent],1.25).z>=.76)branch.push(parent);
  return fit(branch,portrait?1.04:1.36);
 }
 function label(n){
  let s=Array.from(n.title),parts=[],size=n.type==='root'?18:n.type==='group'?14:13;
  const limit=n.type==='topic'?3:4;
  if(s.length<=limit||(/^[\x20-\x7e]+$/.test(n.title)&&s.length<=6))parts=[n.title];
  else if(s.length===5&&n.title.charAt(2)==='与')parts=[n.title.slice(0,2),n.title.slice(2)];
  else{
   if(s.length>limit*2)s=[...s.slice(0,limit*2-1),'…'];
   const half=Math.ceil(s.length/2);parts=[s.slice(0,half).join(''),s.slice(half).join('')];
  }
  if(parts.some(t=>t.length>=4))size=12;
  if(n.type==='root')return `<text y="-3" font-size="18">创作</text><text class="g-count" y="14">${n.count} 份</text>`;
  return parts.map((s,i)=>`<text font-size="${size}" y="${(i-(parts.length-1)/2)*(size+2)+1}">${esc(s)}</text>`).join('');
 }
 const name=n=>n.title+'，'+levels[n.type]+(n.children.length?'，'+n.children.length+' 个下级，'+(expanded.has(n.id)?'点击收起':'点击展开'):n.type==='item'?'，查看详情':'，暂未收录');
 function buildPoint(p){
  const {n,r,id}=p,kids=n.children.length,open=expanded.has(id);
  const point=document.createElementNS(svg.namespaceURI,'g');
  set(point,{'data-node':id,'class':'g-node g-'+n.type,tabindex:'0',role:'button','aria-label':name(n),style:'--g:'+n.color});
  if(kids)set(point,{'aria-expanded':String(open)});
  if(p.entering)point.classList.add('g-arriving');
  point.innerHTML=`<title>${esc(name(n))}</title><circle class="g-target" r="${r+5}"/><circle class="g-aura" r="${r+5}"/><circle class="g-body" r="${r}"/>${label(n)}
   ${kids?`<g class="g-badge" transform="translate(${r*.74} ${r*.68})"><circle r="8.8"/><path d="M-3.8 0H3.8${open?'':'M0 -3.8V3.8'}"/></g>`:''}`;
  p.el=point;points.append(point);
 }
 function buildEdge(a,b,extra=false){
  const el=document.createElementNS(svg.namespaceURI,'g');
  el.classList.add(extra?'g-extra':'g-edge');
  const relation=extra==='task'?'任务':extra?'关联':b.n.type==='item'?'收录':'包含';
  el.innerHTML=`<path/><path class="g-tip"/><text>${relation}</text>`;
  el.style.setProperty('--g',b.n.color);
  if(extra==='task'){el.classList.add('g-flow');lines.prepend(el)}else lines.append(el);
  links.push({a,b,extra,el,path:el.children[0],tip:el.children[1],text:el.children[2]});
 }
 function clearDepartures(){
  retiring.replaceChildren();departures=[];
 }
 function paint(t=1,phase=1){
  // 过渡帧也解算碰撞。只更新显示坐标，不改最终布局和用户锚点。
  if(phase<1&&layout.size<=120){
   const frame=[];
   for(const p of layout.values())frame.push({p,entering:p.entering,r:p.r,x:p.ox+(p.x-p.ox)*t,y:p.oy+(p.y-p.oy)*t});
   settle(frame,frame.find(q=>q.p.id===selected.id),false);
   for(const {p,x,y} of frame){p.cx=x;p.cy=y}
  }else for(const p of layout.values()){p.cx=p.x;p.cy=p.y}
  for(const p of layout.values()){
   let scale='';
   if(p.entering){
    const u=clamp((phase-p.delay)/(1-p.delay),0,1);
    const appear=1-(1-u)**3;
    p.el.style.opacity=phase===1?'':String(appear);
    p.el.style.pointerEvents=u?'':'none';
    if(phase===1)p.el.classList.remove('g-arriving');
    if(phase<1)scale=` scale(${.38+.62*appear})`;
   }
   p.el.setAttribute('transform',`translate(${p.cx} ${p.cy})${scale}`);
  }
  if(departures.length){
   const u=clamp(phase/.7,0,1);
   if(u===1)clearDepartures();
   else for(const {el,edge,old,to} of departures){
    const x=old.x+(to.cx-old.x)*u*u,y=old.y+(to.cy-old.y)*u*u;
    set(el,{transform:`translate(${x} ${y}) scale(${1-u*.75})`,opacity:1-u});
    set(edge,{d:`M${to.cx} ${to.cy}L${x} ${y}`,opacity:(1-u)*.4});
   }
  }
  for(const e of links){
   const {a,b}=e,dx=b.cx-a.cx,dy=b.cy-a.cy,len=Math.hypot(dx,dy)||1;
   if(a.entering||b.entering)e.el.style.opacity=phase===1?'':String(clamp((phase-b.delay)*1.5,0,.58));
   let ux=dx/len,uy=dy/len;
   const flow=e.extra==='task',bend=flow?Math.min(94,len*.28):0;
   const mx=(a.cx+b.cx)/2-uy*bend,my=(a.cy+b.cy)/2+ux*bend;
   const x=a.cx+ux*(a.r+2),y=a.cy+uy*(a.r+2);
   const x2=b.cx-ux*(b.r+2),y2=b.cy-uy*(b.r+2);
   const d=len-a.r-b.r;
   if(flow){
    // 曲线在圆周外结束，箭头沿切线，反向任务自动走另一侧。
    const h=Math.hypot(mx-a.cx,my-a.cy)||1,tx=(b.cx-mx)/h,ty=(b.cy-my)/h;
    const sx=a.cx+(mx-a.cx)/h*(a.r+3),sy=a.cy+(my-a.cy)/h*(a.r+3);
    const ex=b.cx-tx*(b.r+5),ey=b.cy-ty*(b.r+5);
    e.path.setAttribute('d',`M${sx} ${sy}Q${mx} ${my} ${ex} ${ey}`);
    e.tip.setAttribute('d',`M${ex} ${ey}l${-tx*8+ty*3.6} ${-ty*8-tx*3.6}l${-ty*7.2} ${tx*7.2}Z`);
    continue;
   }
   e.path.setAttribute('d','M'+x+' '+y+'L'+x2+' '+y2);
   e.tip.setAttribute('d',d>13?`M${x2} ${y2}l${-ux*7+uy*3.1} ${-uy*7-ux*3.1}l${-uy*6.2} ${ux*6.2}Z`:'');
   set(e.text,{x:(x+x2)/2,y:(y+y2)/2,visibility:d>65?'visible':'hidden'});
  }
  if(phase===1)for(const p of layout.values())p.entering=false;
 }
 function emphasize(id){
  const n=tree.get(id)||selected;
  const trail=new Set(path(n).map(x=>x.id));
  const neighbors=new Set();
  svg.classList.toggle('g-hovering',Boolean(hoverId));
  for(const e of links){
   const along=trail.has(e.b.id)&&trail.has(e.a.id);
   const close=e.a.id===id||e.b.id===id;
   e.el.classList.toggle('marked',along||close);
   e.el.classList.toggle('direct',e.b.id===id||(e.extra&&close));
   if(close){neighbors.add(e.a.id);neighbors.add(e.b.id)}
  }
  for(const p of layout.values()){
   p.el.classList.toggle('picked',p.id===selected.id);
   p.el.classList.toggle('g-lit',trail.has(p.id)||neighbors.has(p.id));
   p.el.classList.toggle('g-mute',Boolean(hoverId)&&!trail.has(p.id)&&!neighbors.has(p.id));
  }
 }
 function stop(hold){
  const interrupted=Boolean(moving);
  cancelAnimationFrame(moving);moving=0;
  for(const p of layout.values())if(p.cx!==undefined){p.x=p.cx;p.y=p.cy}
  // 子节点从父节点处展开。缩放或按下鼠标中断动画时，不能停在重合的中间帧。
  if(interrupted){settle([...layout.values()],hold);paint()}
  for(const p of layout.values()){p.ox=p.x;p.oy=p.y}
 }
 function travel(dest,now=false,layoutChange=false){
  const start=performance.now(),from=view,anchor=layoutChange&&layout.get(selected.id);
  const duration=layoutChange?345:215;
  const frame=time=>{
   const f=now||more.matches?1:clamp((time-start)/duration,0,1),t=1-(1-f)**3*(1+f);
   if(layoutChange)paint(t,f);
   // 以选中节点为视觉锚点，消除移动和缩放叠加造成的弧形漂移。
   const z=from.z*(dest.z/from.z)**t;
   const mix=(key,origin,rendered)=>{
    if(!anchor)return from[key]+(dest[key]-from[key])*t;
    const a=from[key]+from.z*anchor[origin],b=dest[key]+dest.z*anchor[key];
    return a+(b-a)*t-z*anchor[rendered];
   };
   applyView(f===1?dest:{x:mix('x','ox','cx'),y:mix('y','oy','cy'),z});
   if(f<1)moving=requestAnimationFrame(frame);else moving=0;
  };
  cancelAnimationFrame(moving);frame(start);
 }
 function redraw(target='fit',immediate=false){
  if(moving)stop();
  measure();hoverId='';arrange(!immediate&&!more.matches);
  lines.replaceChildren();points.replaceChildren();links=[];
  for(const p of layout.values()){
   buildPoint(p);
   if(p.n.parent)buildEdge(layout.get(p.n.parent),p);
  }
  const seen=new Set();
  if(connections){
   for(const task of D.tasks){
    const route=Atlas.routeTopics?.(task)||task.topics;
    for(let i=1;i<route.length;i++){
     const a=route[i-1],b=route[i],key=a+'>'+b;
     if(layout.has(a)&&layout.has(b)&&!seen.has(key)){
      seen.add(key);buildEdge(layout.get(a),layout.get(b),'task');
     }
    }
   }
  }
  for(const p of layout.values())for(const k of p.n.data?.related||[]){
   const key=[p.id,k].sort().join('+');
   if(layout.has(k)&&!seen.has(key)){buildEdge(p,layout.get(k),true);seen.add(key)}
  }
  if(!layout.has(selected.id))selected=tree.get(root);
  emphasize(selected.id);details(selected);
  // 窄屏下切换到有分页的细类会改变底栏高度。先取最终画布尺寸，
  // 避免 ResizeObserver 在动画首帧将视角直接重置到终点。
  measure();
  const dest=target==='fit'?fit([...layout.values()]):target==='stay'?view:focus(target);
  travel(dest,immediate,true);
 }
 function choose(n,fromPanel=false){
  if(!n)return;
  stop();
  if(fromPanel){
   const route=path(n);
   for(let i=0;i<route.length-1;i++){
    const parent=route[i];expanded.add(parent.id);
    pages.set(parent.id,Math.floor(parent.children.indexOf(route[i+1].id)/cap));
   }
  }
  selected=n;
  if(!n.children.length){
   if(fromPanel||!layout.has(n.id)){redraw(tree.get(n.parent));return}
   emphasize(n.id);details(n);return;
  }
  const opened=expanded.has(n.id);
  if(opened&&!fromPanel){
   expanded.delete(n.id);
   const parent=tree.get(n.parent);
   redraw(n.type==='topic'||n.type==='section'?parent:'fit');
  }else{
   expanded.add(n.id);redraw(n.type==='root'||n.type==='group'&&!fromPanel?'fit':n);
  }
 }
 function details(n){
  const g=groupOf(n),t=topicOf(n),section=n.type==='section',asset=n.type==='item',data=n.data;
  const first=n.type==='root'?tree.get('art')||tree.get(groups[0]?.id):n.type==='group'?tree.get(n.children[0]):n;
  const example=first?.type==='section'?leaves(n)[0]||t:first;
  const picture=example?face(example)||face(t||example):'';
  const pick=n.type==='topic'?n:t;
  const href=asset?itemURL(data):pick?topicURL(pick.id,section&&n.count?{section:n.id}:{}):'#topics';
  let text=asset?data.summary||data.prompt:(data?.desc||'');
  if(section&&!text)text=n.count?'点击资料节点查看内容和来源。':'还没有资料，可在本机管理台添加。';
  if(n.type==='group'&&!text)text='选择一个专题查看细类。';
  if(n.type==='root')text='从领域到具体资料，点击图上节点逐层展开。';
  const title=n.type==='topic'?data.headline||n.title:n.type==='root'?'创作资产库':n.title;
  const key=pick?.id||example?.id||'';
  const jump=n.type==='root'?'查看专题馆':n.type==='group'?'浏览本领域':asset?'打开这份资料':section&&n.count?'浏览此细类':'进入'+t.title+'专题';
  const nav=path(n).slice(2,-1).map(x=>`<button data-go="${x.id}">${esc(x.title)}</button>`).join(' / ');
  const list=asset?(data.related||[]).filter(k=>tree.has(k)):n.children;
  const shortcuts=list.map(k=>{const a=tree.get(k);return `<button data-go="${k}" title="${esc(a.title)}">${esc(a.title)}${a.type==='item'?'':`<small> ${a.count}</small>`}</button>`}).join('');
  spot.style.setProperty('--ink2',g?.color||'#1b433b');
  const action=n.type==='group'?`<button class="at-action" data-group="${n.id}">${esc(jump)} ${icon('arrow')}</button>`:`<a class="at-action" href="${href}">${esc(jump)} ${icon('arrow')}</a>`;
  spot.innerHTML=`<div class="at-label">${icon(g?.id)}<span>${esc(g?.title||'创作图谱')} · ${levels[n.type]}</span><small>${asset?'详情':n.count+' 份'}</small></div>
   <div class="at-art x-${key}">${picture?`<img alt="" src="${esc(picture)}">`:`<span class="at-type">${esc(n.title.slice(0,2))}</span>`}</div>
   <div class="at-info">${nav?`<div class="g-breadcrumbs">${nav}</div>`:''}<h2 title="${esc(title)}">${esc(title)}</h2>
   <p>${esc(text)}</p>${shortcuts?`<div class="g-shortcuts">${shortcuts}</div>`:''}
   ${asset?`${Atlas.referenceButton(n.id)}<button class="at-btn" data-keep="${n.id}"></button>`:''}${action}</div>`;
  if(asset)sync();
  if(asset&&data.scope==='archive'&&!window.PLATES&&!hasThumbs){
   hasThumbs=true;const s=document.createElement('script');s.src=src('thumbs.js');s.onload=()=>{if(shown)details(selected)};document.head.append(s)
  }
  const owner=asset?tree.get(n.parent):n;
  const count=owner.children.length,page=pages.get(owner.id)||0;
  const pager=count>cap&&expanded.has(owner.id)&&!['root','group'].includes(owner.type);
  const routes=t?(Atlas.routesFor?.(data)||D.tasks.filter(r=>r.topics.includes(t.id))):[];
  const routeButtons=routes.map(r=>`<button data-route="${esc(r.id)}" data-focus="${esc(n.id)}" title="${esc(r.title)}">${esc(r.title)} ↗</button>`).join('');
  const inPanel=pager||routes.length>3||matchMedia('(max-width:920px)').matches;
  if(routes.length&&inPanel){
   const strip=document.createElement('div');
   strip.className='g-related-tasks';
   strip.innerHTML='<span>相关任务</span>'+routeButtons;
   qs('.at-action',spot).before(strip);
  }
  bar.innerHTML=`<span class="key-dot"></span><button data-reset>全图</button>${path(n).slice(1).map(a=>`<span>›</span><button data-go="${a.id}">${esc(a.title)}</button>`).join('')}
   ${pager?`<div class="g-pager"><button data-shift="-1" ${page===0?'disabled':''}>上一组</button><span>${page+1}/${Math.ceil(count/cap)}</span><button data-shift="1" ${(page+1)*cap>=count?'disabled':''}>下一组</button></div>`:
    routes.length&&!inPanel?`<span class="g-routes">${routeButtons}</span>`:''}`;
 }
 function reset(){
  stop();defaults();connections=false;qs('#graphHint').textContent='点击展开 · 再点收起';qs('#relations').setAttribute('aria-pressed','false');selected=tree.get('art')||tree.get(root);redraw('fit');
 }
 function panelClick(e){
  if(!shown)return;
  const btn=e.target.closest('button');if(!btn)return;
  const d=btn.dataset;
  if(d.go)choose(tree.get(d.go),true);
  if('reset' in d)reset();
  if(d.shift){
   const owner=selected.type==='item'?tree.get(selected.parent):selected;
   pages.set(owner.id,(pages.get(owner.id)||0)+Number(d.shift));selected=owner;redraw(owner);
  }
 }
 spot.addEventListener('click',panelClick);bar.addEventListener('click',panelClick);
 function zoom(k,x=W/2,y=H/2,smooth=false){
  stop();const z=clamp(view.z*k,.12,3.5),a=z/view.z;
  const dest={x:x+(view.x-x)*a,y:y+(view.y-y)*a,z};
  if(smooth)travel(dest);else applyView(dest);
 }
 function screen(e){const rect=svg.getBoundingClientRect();return {x:e.clientX-rect.left,y:e.clientY-rect.top}}
 const down=new Map();
 function pinchData(){
  const [a,b]=down.values();
  return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))};
 }
 svg.addEventListener('pointerdown',e=>{
  if(e.button!==0)return;
  const p=layout.get(e.target.closest('[data-node]')?.dataset.node);
  stop(p);const start=screen(e);down.set(e.pointerId,start);
  svg.setPointerCapture(e.pointerId);
  if(down.size>1){pinch=pinchData();gesture=null;return}
  gesture={start,p,px:p?.x||0,py:p?.y||0,view,drag:false};
 });
 svg.addEventListener('pointermove',e=>{
  if(!down.has(e.pointerId))return;
  const pt=screen(e);down.set(e.pointerId,pt);
  if(pinch&&down.size>1){
   const now=pinchData();zoom(now.d/pinch.d,pinch.x,pinch.y);
   applyView({...view,x:view.x+now.x-pinch.x,y:view.y+now.y-pinch.y});pinch=now;return;
  }
  if(!gesture)return;
  const dx=pt.x-gesture.start.x,dy=pt.y-gesture.start.y;
  if(!gesture.drag&&Math.hypot(dx,dy)<5)return;
  if(!gesture.drag){
   gesture.drag=true;svg.classList.add('g-drag');
   if(gesture.p){hoverId=gesture.p.id;emphasize(hoverId);gesture.p.el.classList.add('g-held')}
  }
  const p=gesture.p;
  if(!p){applyView({...view,x:gesture.view.x+dx,y:gesture.view.y+dy});return}
  moveNode(p,gesture.px+dx/view.z,gesture.py+dy/view.z);
 });
 function finish(e){
  if(!down.has(e.pointerId))return;
  down.delete(e.pointerId);
  const old=gesture;gesture=null;pinch=null;
  if(!down.size){
   svg.classList.remove('g-drag');
   qs('.g-held',svg)?.classList.remove('g-held');
   if(!old||old.drag){hoverId='';emphasize(selected.id)}
  }
  if(e.type==='pointerup'&&old&&!old.drag&&old.p)choose(old.p.n);
 }
 for(const type of ['pointerup','pointercancel','lostpointercapture'])svg.addEventListener(type,finish);
 svg.addEventListener('wheel',e=>{
  e.preventDefault();const p=screen(e);zoom(Math.exp(-clamp(e.deltaY*(e.deltaMode?16:1),-240,240)*.0016),p.x,p.y);
 },{passive:false});
 svg.addEventListener('pointerover',e=>{
  if(gesture||e.pointerType==='touch'||moving)return;
  const key=e.target.closest('[data-node]')?.dataset.node||'';
  if(key!==hoverId){hoverId=key;emphasize(key||selected.id)}
 });
 svg.addEventListener('pointerleave',()=>{hoverId='';emphasize(selected.id)});
 svg.addEventListener('click',e=>{
  if(e.detail===0&&!e.pointerType){const p=layout.get(e.target.closest('[data-node]')?.dataset.node);if(p)choose(p.n)}
 });
 svg.addEventListener('keydown',e=>{
  const p=layout.get(e.target.closest('[data-node]')?.dataset.node);if(!p)return;
  if([' ','Enter'].includes(e.key)){
   e.preventDefault();choose(p.n);layout.get(p.id)?.el.focus({preventScroll:true});
  }else if(e.key.startsWith('Arrow')){
   e.preventDefault();stop(p);const step=(e.shiftKey?28:10)/view.z;
   moveNode(p,p.x+step*((e.key==='ArrowRight')-(e.key==='ArrowLeft')),p.y+step*((e.key==='ArrowDown')-(e.key==='ArrowUp')));
  }
 });
 qs('#relations').onclick=e=>{
  stop();connections=!connections;e.currentTarget.setAttribute('aria-pressed',String(connections));
  qs('#graphHint').textContent=connections?'虚线箭头表示任务顺序':'点击展开 · 再点收起';
  redraw('stay',true);
 };
 qs('#overview').onclick=reset;
 qs('#fit').onclick=()=>{stop();travel(fit([...layout.values()]))};
 qs('#zoomIn').onclick=()=>zoom(1.23,W/2,H/2,true);
 qs('#zoomOut').onclick=()=>zoom(1/1.23,W/2,H/2,true);
 qs('#scale').onclick=()=>zoom(1/view.z,W/2,H/2,true);
 function wide(on){
  board.classList.toggle('g-wide',on);document.body.classList.toggle('g-iswide',on);
  const btn=qs('#widen');btn.title=on?'退出大图':'放大画布';set(btn,{'aria-pressed':String(on),'aria-label':btn.title});
 }
 qs('#widen').onclick=()=>wide(!board.classList.contains('g-wide'));
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&board.classList.contains('g-wide'))wide(false)});
 const watcher=new ResizeObserver(()=>{
  if(!shown||!svg.clientWidth||Math.abs(W-svg.clientWidth)<2&&Math.abs(H-svg.clientHeight)<2)return;
  stop();const old=portrait;measure();if(old!==portrait)pins.clear();
  redraw(selected.type==='section'||selected.type==='topic'&&expanded.has(selected.id)?selected:'fit',true);
 });
 return {
  reveal(id){if(tree.has(id))choose(tree.get(id),true)},
  show(){shown=true;net.replaceChildren(svg);redraw('fit',true);watcher.observe(svg)},
  hide(){shown=false;stop();watcher.disconnect();wide(false);gesture=null;pinch=null;down.clear();svg.classList.remove('g-drag')}
 };
};
