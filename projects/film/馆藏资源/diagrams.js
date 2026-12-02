"use strict";
(() => {
  // All sketch coordinates are in a 320 × 92 logical frame.
  const P = {bg:"#192625", dark:"#112121", field:"#263a38", grid:"#455b55", muted:"#a9bab1", ink:"#f2edda", teal:"#91cbb7", gold:"#edbe77", rose:"#db927b"};
  const {bg,dark,field,grid,muted,ink,teal,gold,rose} = P;
  function pens(g) {
    function path(points, color=ink, width=1.5, dash=[]) {
      g.save();g.setLineDash(dash);g.lineWidth=width;g.strokeStyle=color;g.beginPath();
      points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke();g.restore();
    }
    const line=(x1,y1,x2,y2,c,w,d)=>path([[x1,y1],[x2,y2]],c,w,d);
    function poly(points,c) {
      g.fillStyle=c;g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill();
    }
    function rect(x,y,w,h,c=field,edge=null) {
      if(c){g.fillStyle=c;g.fillRect(x,y,w,h);}
      if(edge){g.strokeStyle=edge;g.lineWidth=1;g.strokeRect(x+.5,y+.5,w-1,h-1);}
    }
    function oval(x,y,rx,ry,c=ink,edge=null,width=1.5) {
      g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);
      if(c){g.fillStyle=c;g.fill();}if(edge){g.strokeStyle=edge;g.lineWidth=width;g.stroke();}
    }
    function arc(x,y,r,a,b,c=ink,w=1.5) {g.beginPath();g.arc(x,y,r,a,b);g.lineWidth=w;g.strokeStyle=c;g.stroke();}
    function text(s,x,y,c=ink,size=11,align="center") {
      g.font="500 "+size+"px 'Microsoft YaHei','PingFang SC','Noto Sans CJK SC',sans-serif";
      g.textAlign=align;g.textBaseline="middle";g.fillStyle=c;g.fillText(s,x,y);
    }
    function arrow(x,y,X,Y,c=gold,w=1.5) {
      line(x,y,X,Y,c,w);const a=Math.atan2(Y-y,X-x),b=.55,l=6;
      poly([[X,Y],[X-l*Math.cos(a-b),Y-l*Math.sin(a-b)],[X-l*Math.cos(a+b),Y-l*Math.sin(a+b)]],c);
    }
    function person(x,y,s=1,c=ink,pose="rest") {
      oval(x,y-17*s,3.8*s,3.8*s,c);line(x,y-12*s,x,y-1*s,c,2.7*s);
      const legs=pose==="walk"?[[-6,8],[6,5]]:[[-4,8],[4,8]];
      for(const [dx,dy] of legs)line(x,y-1*s,x+dx*s,y+dy*s,c,2*s);
      path([[x-6*s,y-3*s],[x,y-10*s],[x+6*s,y+(pose==="wave"?-18:-4)*s]],c,1.9*s);
    }
    function camera(x,y,ang=0,c=teal) {
      g.save();g.translate(x,y);g.rotate(ang);rect(-6,-4,10,8,c);poly([[4,-2],[9,-5],[9,5],[4,2]],c);g.restore();
    }
    function eye(x,y,s=1,c=teal) {
      g.save();g.translate(x,y);g.scale(s,s);g.beginPath();g.moveTo(-12,0);g.quadraticCurveTo(0,-12,12,0);g.quadraticCurveTo(0,12,-12,0);g.strokeStyle=c;g.lineWidth=1.7;g.stroke();oval(0,0,2.8,2.8,c);g.restore();
    }
    function labelPair(left,right){text(left,83,78,muted);text(right,236,78,muted);}
    function frame(x,y,w,h){rect(x,y,w,h,field,grid);}
    function node(s,x,y,w=47,c=teal) {
      rect(x-w/2,y-10,w,20,dark,c);text(s,x,y+.5,c,10);
    }
    function marker(x,y,c=gold) {poly([[x,y-5],[x+5,y],[x,y+5],[x-5,y]],c);}
    function bars(x,y,widths,colors=[teal,gold],h=14) {
      let xx=x; widths.forEach((w,i)=>{rect(xx,y,w-2,h,colors[i%colors.length]);xx+=w;});
    }
    function wave(x,y,w,amp,c=teal,pattern=0) {
      const points=[];for(let n=0;n<=w;n+=2){const t=n/w;const env=Math.sin(t*Math.PI)**.65;const p=Math.sin(n*(.74+pattern*.08))*.65+Math.sin(n*.28+pattern)*.3;points.push([x+n,y-amp*p*env]);}path(points,c,1.4);
    }
    function note(x,y,c=gold){oval(x,y,3.5,2.4,c);line(x+3,y,x+3,y-12,c,1.6);line(x+3,y-12,x+8,y-10,c,1.6);}
    function chair(x,y,c=ink){path([[x-5,y-9],[x-5,y],[x+6,y]],c,1.7);line(x-4,y,x-5,y+8,c,1.4);line(x+5,y,x+6,y+8,c,1.4);}
    return {g,path,line,poly,rect,oval,arc,text,arrow,person,camera,eye,labelPair,frame,node,marker,bars,wave,note,chair};
  }
  function lens(p,id) {
    const {g,path,line,poly,rect,oval,arc,text,arrow,person,camera,eye,frame,node,marker,labelPair}=p;
    switch(id) {
      case "cam-shoulder":
        frame(58,9,204,51);oval(87,26,14,14,dark);poly([[59,59],[59,43],[78,34],[91,38],[112,44],[130,59]],dark);
        path([[79,37],[92,39],[112,44],[129,58]],teal,1.8);person(201,42,1.35,gold);line(130,43,183,31,grid,1,[2,2]);
        text("近侧肩背留在画边，远处是被看的人",161,78,muted);break;
      case "cam-scale":
        [30,121,212].forEach(x=>frame(x,13,78,45));person(68,43,.8,teal);rect(43,30,8,19,null,grid);
        oval(160,29,5.5,5.5,teal);path([[145,52],[147,41],[158,36],[166,36],[173,42],[175,52]],teal,2.3);
        oval(250,36,12,12,null,gold,2.3);[[-3,-3],[3,-3],[-3,3],[3,3]].forEach(([x,y])=>oval(250+x,36+y,1.5,1.5,gold));
        text("全景找人",69,77,muted);text("中景看动作",160,77,muted);text("特写见细节",251,77,muted);break;
      case "cam-follow":
        path([[43,56],[114,56],[162,30],[254,30]],grid,2.2);camera(107,53,-.31,teal);person(150,41,.74,gold,"walk");arrow(168,29,202,29,gold);
        rect(182,43,26,13,null,grid);rect(216,43,22,13,null,grid);text("主体领路，机位随行，经过地标",160,78,muted);break;
      case "cam-handheld":
        text("人物",36,25,muted);text("机位",36,48,muted);
        path([[64,28],[122,28],[147,16],[174,17],[185,21],[266,21]],gold,1.8);
        path([[64,51],[85,50],[106,52],[128,51],[145,51],[162,40],[173,37],[185,43],[195,40],[210,42],[232,41],[266,41]],teal,1.6);
        line(127,32,127,58,grid,1,[2,2]);line(150,32,150,58,grid,1,[2,2]);text("人物先转身，镜头稍迟才跟上",160,78,muted);break;
      case "cam-low":
        line(54,58,265,58,grid);camera(84,52,-.46,teal);line(94,47,184,19,gold,1.4,[3,3]);line(94,47,184,42,grid,1);
        person(193,44,1.54,ink);path([[229,56],[229,12],[249,12],[249,56]],teal,1.5);text("机位在低处，镜头朝上取景",160,78,muted);break;
      case "cam-push":
        frame(26,12,110,51);frame(182,12,110,51);person(80,45,1,ink);person(237,54,1.75,ink);
        line(37,60,65,37,grid);line(126,60,95,37,grid);line(185,62,213,38,grid);line(288,62,262,38,grid);
        arrow(146,38,172,38);labelPair("环境还在","机位靠近");break;
      case "cam-parallax":
        [[21,43,"远山"],[41,96,"屋顶"],[61,179,"栏杆"]].forEach(([y,w,s],i)=>{text(s,31,y,muted);line(60,y,292,y,grid,1);arrow(70,y,70+w,y,[teal,ink,gold][i],2.4);});
        text("同一时长内的位移",157,80,muted);break;
      case "cam-rack":
        [29,183].forEach((x,i)=>{frame(x,11,108,49);rect(x+13,27,26,25,null,i?grid:gold);person(x+80,43,.9,i?gold:grid);const t=i?x+80:x+26;line(t-13,18,t-6,18,gold);line(t+7,18,t+14,18,gold);});
        arrow(144,34,174,34);labelPair("焦在前景","焦到后景");break;
      case "cam-establish":
        rect(55,11,210,53,field,grid);line(127,11,127,36,muted);line(181,42,181,63,muted);rect(206,23,39,13,null,teal);
        line(55,55,104,55,gold,2);arrow(98,52,155,34,gold);text("入口",80,34);text("工作台",224,45);text("先把地标放在同一镜内",160,79,muted);break;
      case "cam-deep":
        frame(48,10,224,53);rect(177,15,56,35,null,teal);person(203,39,.68,teal,"wave");person(96,45,1.5,gold);line(71,54,141,54,ink);
        line(145,47,170,31,muted,1,[2,3]);text("前后两层同时清楚",161,77,muted);break;
      case "cam-insert":
        frame(27,11,104,51);oval(78,36,18,18,null,ink);line(78,36,87,27,gold,2);rect(81,38,14,10,null,gold);
        arrow(141,36,174,36);frame(186,11,104,51);text("1958",238,35,gold,22);labelPair("道具属于这场戏","关键细节占满画面");break;
      case "cam-pov":
        eye(57,33,1.45,gold);arrow(80,33,111,33);frame(122,12,93,44);line(124,36,212,36,ink,2);rect(163,23,15,13,teal);
        arrow(225,33,249,33);person(268,42,.95,ink,"wave");text("谁在看",57,76,muted);text("他所见",168,76,muted);text("反应",268,76,muted);break;
      case "cam-axis":
        line(45,31,276,31,gold,1.4,[4,3]);oval(81,31,7,7,ink);oval(238,31,7,7,ink);text("甲",82,13,muted);text("乙",238,13,muted);
        camera(94,57,-.46);camera(222,57,-2.65);arrow(102,53,139,42,teal);arrow(215,52,180,41,teal);text("两台摄影机都在轴线下方",159,79,muted);break;
      case "cam-overhead":
        for(let i=0;i<10;i++){const a=i*Math.PI/5;oval(156+Math.cos(a)*44,36+Math.sin(a)*20,5,5,i<6?gold:teal);}
        line(85,36,105,36,grid);line(209,36,229,36,grid);text("俯视才能读出整圈队形",160,78,muted);break;
      case "cam-dolly-zoom":
        [24,177].forEach((x,i)=>{frame(x,12,119,48);const w=i?18:42;rect(x+59-w/2,19,w,31,null,teal);line(x,13,x+59-w/2,19,grid);line(x+118,13,x+59+w/2,19,grid);line(x,58,x+59-w/2,50,grid);line(x+118,58,x+59+w/2,50,grid);person(x+58,44,.99,gold);});
        labelPair("同样大的主体","背景透视改变");break;
      case "cam-long-take":
        camera(24,46,0,gold);path([[40,47],[82,47],[108,23],[172,23],[202,46],[273,46]],teal,2.2);
        [[82,47],[146,23],[232,46]].forEach(([x,y])=>oval(x,y,4,4,gold));text("柜台",83,68,muted);text("厨房",146,50,muted);text("餐桌",233,68,muted);arrow(274,46,296,46,teal);break;
      case "cam-anamorph":
        camera(28,42);path([[45,41],[212,16]],grid,1,[3,3]);path([[45,43],[212,63]],grid,1,[3,3]);
        [[97,31],[142,42],[193,50]].forEach(([x,y],i)=>{rect(x,y,8,13,[teal,ink,gold][i]);});arrow(215,40,242,40);
        poly([[252,44],[261,31],[275,40],[286,31],[281,49],[261,50]],gold);text("分散的物件只在一个视点对齐",161,77,muted);break;
      case "cam-pan":
        camera(155,60,-1.5);path([[151,52],[83,22]],teal);path([[162,52],[234,22]],gold);
        arc(156,63,45,-2.68,-.51,grid);arrow(158,18,181,22,gold);rect(60,19,20,9,null,teal);person(246,30,.72,gold);
        text("机位固定，横向转动",159,79,muted);break;
      case "cam-operator-side":
        frame(86,10,148,41);oval(126,28,7,7,teal);marker(196,28,gold);path([[186,55],[181,43],[194,32]],ink,2);
        camera(211,59,-2.02,teal);oval(157,58,5,5,ink);text("同侧观察，左右方向一致",160,79,muted);break;
      case "cam-rim":
        frame(55,10,212,51);poly([[78,22],[156,31],[154,52]],"#526c5a");oval(78,22,4,4,gold);
        oval(160,27,7,7,dark);arc(160,27,7,-2.8,-.7,gold,2);path([[146,55],[148,42],[156,35],[165,36],[176,22]],gold,2);
        text("侧后光沿肩和手臂留下亮边",160,78,muted);break;
      default:return false;
    }return true;
  }
  function animation(p,id) {
    const {path,line,poly,rect,oval,arc,text,arrow,person,camera,eye,frame,marker,chair}=p;
    switch(id) {
      case "ani-anticipate":
        line(32,58,284,58,grid);oval(69,46,12,12,teal);oval(151,51,17,7,gold);oval(241,24,10,14,ink);
        path([[171,47],[183,32],[199,22],[218,19]],muted,1.3,[2,3]);text("站稳",68,78,muted);text("压低",151,78,muted);text("跃起",241,78,muted);break;
      case "ani-squash":
        line(29,59,287,59,muted);oval(71,28,8,17,teal);oval(158,53,24,6,gold);oval(247,30,11,11,teal);
        arrow(90,31,127,49,grid);arrow(185,47,220,33,grid);text("下落拉长",70,77,muted);text("接触摊开",158,77,muted);text("恢复形状",247,77,muted);break;
      case "ani-overlap":
        [79,157,235].forEach((x,i)=>{rect(x-8,16,16,9,teal);const a=[[-13,48],[-28,44],[10,51]][i];path([[x,25],[x+a[0]*.28,39],[x+a[0],a[1]]],gold,2);oval(x+a[0],a[1],4,4,gold);});
        arrow(62,12,91,12,muted);line(157,9,157,13,ink,2);text("主体运动",77,75,muted);text("主体停下",157,75,muted);text("末端仍摆",237,75,muted);break;
      case "ani-hold":
        person(89,47,1.55,teal);rect(132,16,131,42,null,grid);
        path([[137,39],[152,39],[161,38],[171,35],[182,34],[193,36],[206,39],[219,39],[230,37],[240,36],[250,37],[258,38]],gold,1.8);
        text("姿态保持",88,78,muted);text("呼吸的细微起伏",199,78,muted);break;
      case "ani-canon":
        [0,1,2].forEach((n)=>{text(["甲","乙","丙"][n],34,21+n*17,muted);line(50,21+n*17,289,21+n*17,grid);
          const x=63+n*42;["开","转","合"].forEach((t,i)=>{rect(x+i*38,14+n*17,32,14,[teal,gold,rose][i]);text(t,x+i*38+16,21+n*17,dark,9);});});
        text("相同的动作，逐拍进入",159,79,muted);break;
      case "ani-secondary":
        person(112,47,1.7,ink);arc(119,41,14,-1.1,1.1,teal,1.4);line(131,36,178,21,grid);line(131,47,178,56,grid);
        frame(179,15,56,46);rect(193,27,22,19,null,teal);poly([[206,27],[215,27],[215,36]],gold);text("交谈中，手指卷起贴纸",162,79,muted);break;
      case "ani-arc":{
        const points=[[57,55],[80,36],[108,24],[139,19],[169,20],[201,28],[231,43],[254,57]];
        path(points,teal,2);points.forEach(([x,y],i)=>oval(x,y,i===0||i===7?4:2.5,i===0||i===7?4:2.5,i===0||i===7?gold:ink));
        line(57,57,254,57,grid,1,[3,3]);text("跟踪手腕经过的位置",158,78,muted);break;}
      case "ani-spacing":
        [[26,[59,91,123,155,187,219,251]], [52,[59,66,80,103,143,191,251]]].forEach(([y,xs],j)=>{text(j?"渐快":"等速",30,y,muted);line(57,y,254,y,grid);xs.forEach((x,i)=>oval(x,y,2.8,2.8,i===xs.length-1?gold:teal));});
        text("每个点相隔一帧，两排时长相同",162,78,muted);break;
      case "ani-key-poses":
        [68,159,250].forEach((x,i)=>{person(x,44,1.22,ink,i===1?"wave":"rest");rect(x+[-13,-4,7][i],33,9,8,gold);});
        line(33,59,285,59,grid);text("捧住",68,78,muted);text("认出",159,78,muted);text("藏好",250,78,muted);break;
      case "ani-walk":
        [75,157,239].forEach((x,i)=>{const y=[37,41,34][i];oval(x,y-15,4,4,ink);line(x,y-10,x,y+1,ink,3);const a=[[-14,58,13,58],[-6,58,10,52],[-8,51,4,58]][i];
          path([[x,y],[x+a[0]/2,y+9],[x+a[0],a[1]]],teal,2.2);path([[x,y],[x+a[2],y+7],[x+a[2],a[3]]],gold,2.2);});line(45,59,269,59,grid);
        text("接触",75,79,muted);text("下沉承重",157,79,muted);text("跨过支撑脚",240,79,muted);break;
      case "ani-eyes":
        [75,158,240].forEach((x,i)=>{arc(x,35,17,0,Math.PI*2,grid);oval(x+(i?5:0),34,6.7,4.4,null,ink);oval(x+(i?8:0),34,2,2,gold);if(i===2)path([[x+13,33],[x+21,38],[x+14,40]],teal);});
        text("听见",75,77,muted);text("眼先转",158,77,muted);text("头跟上",240,77,muted);break;
      case "ani-object":
        [[69,0],[153,-9],[238,-25]].forEach(([x,h])=>{line(x-24,54,x+19,54,teal,3);line(x-24,51,x+19,51+h,gold,3);});
        text("书合着",68,77,muted);text("轻轻一抬",153,77,muted);text("主动掀开",238,77,muted);break;
      case "ani-pixilation":
        [57,103,167,249].forEach((x,i)=>{person(x,44,1.16,[grid,muted,teal,gold][i]);line(x-9,59,x+9,59,grid);});
        text("真人维持同姿，每张照片换位置",160,79,muted);break;
      default:return false;
    }return true;
  }
  function editing(p,id) {
    const {path,line,poly,rect,oval,arc,text,arrow,person,eye,frame,node,marker,bars,labelPair}=p;
    switch(id) {
      case "cut-reverse":
        frame(32,12,101,48);frame(187,12,101,48);
        person(73,44,1.16,teal);person(247,44,1.16,gold);
        arrow(80,24,107,24,teal);arrow(240,24,213,24,gold);
        arrow(141,32,178,32,muted);arrow(178,41,141,41,muted);
        labelPair("甲望向画右","乙望向画左");break;
      case "cut-match":
        frame(42,10,88,50);frame(185,10,88,50);oval(85,35,16,16,null,gold,2);arc(101,35,6,-1.4,1.4,gold,2);
        [16,12,8].forEach(r=>oval(229,35,r,r,null,teal));arrow(143,34,171,34);labelPair("杯口的圆","跑道的圆");break;
      case "cut-action":
        rect(36,54,100,4,teal);rect(185,54,100,4,teal);rect(78,17,23,10,gold);line(89,27,89,38,gold,2);arrow(110,18,110,42);
        rect(222,37,34,14,gold);line(239,51,239,55,gold,3);line(159,12,159,61,rose,1.5,[3,3]);text("切在同一个下压动作中",161,78,muted);break;
      case "cut-eyeline":
        eye(75,46,1.3);arrow(93,40,137,20,gold);line(157,10,157,58,grid,1,[3,3]);path([[185,25],[205,16],[224,26],[239,16],[231,33],[206,36],[185,25]],ink);
        text("角色向右上望",83,77,muted);text("目标在对应高度",227,77,muted);break;
      case "cut-jump":
        [65,157,248].forEach((x,i)=>{frame(x-36,12,72,46);line(x-26,44,x+25,44,muted,1.7);if(i<2){person(x+(i?5:-6),36,.68,i?teal:ink,i?"walk":"rest");}else{line(x-16,39,x+17,38,gold,3);oval(x-19,38,3.4,3.4,gold);}});
        text("同一构图里，人的姿态突然跨了一段",160,78,muted);break;
      case "cut-ellipse":
        node("湿杯",59,35,45);node("干杯",260,35,45,gold);line(84,35,111,35,muted);line(209,35,235,35,muted);
        for(let i=0;i<4;i++)line(124+i*16,42,132+i*16,27,grid,2);text("省去干燥的时间",159,76,muted);break;
      case "cut-parallel":
        text("台前",35,25,muted);text("后台",35,49,muted);line(58,25,282,25,grid);line(58,49,282,49,grid);
        [[60,25,teal],[112,49,gold],[164,25,teal],[216,49,gold]].forEach(([x,y,c])=>rect(x,y-5,46,10,c));text("地点交替，行动同时推进",161,78,muted);break;
      case "cut-pace":
        bars(31,26,[92,66,44,28,20,14],[teal,ink,gold],22);
        arrow(32,57,289,57,muted,1);text("镜头越来越短",163,78,muted);break;
      case "cut-split":
        frame(50,11,219,51);line(160,11,160,62,gold,1.5);path([[83,47],[125,26],[159,38]],teal,3);path([[161,38],[190,25],[234,46]],ink,3);
        marker(160,38,gold);text("两侧手肘在中线对齐",159,79,muted);break;
      case "cut-freeze":
        [58,113,169,195,221,249].forEach((x,i)=>{const y=[47,36,22,22,22,22][i];oval(x,y,4,4,i>1?gold:teal);line(x,y+6,x,y+14,i>1?gold:teal,2);});
        line(160,50,257,50,gold,1.4);line(160,45,160,52,gold);line(257,45,257,52,gold);text("同一关键帧延长显示",161,78,muted);break;
      case "cut-reaction":
        person(79,46,1.4,teal);path([[92,24],[104,22],[109,25]],teal);arrow(118,33,181,33,gold);person(218,47,1.4,ink);
        text("发言者",79,77,muted);text("剪到听者的反应",222,77,muted);break;
      case "cut-insert":
        [64,160,255].forEach((x,i)=>{frame(x-36,14,72,44);if(i===1){rect(x-20,23,40,24,null,gold);rect(x-13,30,24,9,ink);}else{rect(x-18,27,36,18,teal);oval(x+7,36,6,6,field);}});
        text("全貌",64,77,muted);text("卡槽细节",160,77,muted);text("回到全貌",255,77,muted);break;
      case "cut-montage":
        [62,158,254].forEach((x,i)=>{rect(x-22,14,3,45,muted);[36,28,20].slice(0,i+1).forEach(y=>line(x-22,y,x-13,y,gold));person(x+6,49-i*3,.72+i*.23,teal);});
        text("多年变化，用三次量身高压缩",160,78,muted);break;
      case "cut-replay":
        line(36,48,280,48,grid);arrow(39,48,144,48,teal,2);arrow(169,48,274,48,gold,2);marker(114,48,ink);marker(242,48,ink);
        path([[242,34],[242,18],[115,18],[115,30]],muted,1,[3,3]);text("全程",88,78,muted);text("同一触点换角度重看",223,78,muted);break;
      case "cut-dissolve":
        line(39,56,280,56,grid);path([[44,19],[101,19],[209,52],[271,52]],teal,2.5);path([[44,52],[101,52],[209,19],[271,19]],gold,2.5);
        text("旧画面",80,72,teal);text("重叠区",157,72,muted);text("新画面",236,72,gold);break;
      case "cut-association":
        person(62,43,1.25,ink);path([[80,36],[112,36],[134,23],[167,23]],grid);path([[112,36],[134,51],[167,51]],grid);
        node("空鸟笼",213,23,64,teal);node("飞远的鸟",213,51,64,gold);text("相同表情，后接画面改变含义",160,79,muted);break;
      default:return false;
    }return true;
  }
  function story(p,id) {
    const {line,path,rect,oval,text,arrow,person,eye,node,marker,arc,poly,note,chair}=p;
    switch(id) {
      case "story-goal":
        node("纸船",50,35,43);arrow(76,35,112,35,teal);rect(122,16,5,39,gold);rect(135,16,5,39,gold);line(120,30,142,30,gold,2);
        path([[143,39],[160,51],[182,39]],ink);arrow(188,35,221,35,teal);node("池塘",256,35,48);
        text("一道栅栏让抵达变得困难",161,78,muted);break;
      case "story-quest":
        [[70,27,"滴答"],[70,53,"回声"],[169,38,"楼梯"],[258,38,"钟"]].forEach(([x,y,t],i)=>node(t,x,y,39,i===3?gold:teal));
        path([[92,27],[120,27],[143,38]],grid);path([[92,53],[120,53],[143,38]],grid);arrow(194,38,232,38);text("每个发现给下一步一个方向",162,79,muted);break;
      case "story-payoff":
        line(41,43,279,43,grid);marker(67,43,gold);marker(251,43,gold);path([[67,33],[67,20],[251,20],[251,33]],teal,1.3,[3,3]);
        text("票角露出",67,66);text("停电",160,66,muted);text("循白角归家",251,66);break;
      case "story-suspense":
        text("观众",38,22,muted);text("角色",38,49,muted);line(66,22,286,22,grid);line(66,49,286,49,grid);marker(93,22,gold);marker(230,49,gold);
        rect(94,30,136,8,field,teal);text("观众先看见，角色尚未察觉",163,77,muted);break;
      case "story-deadline":
        [49,107,165,224,280].forEach((x,i)=>{line(x,24,x,43,i===4?rose:grid);if(i<4)line(x,34,x+58,34,i>1?gold:teal,2);});
        marker(221,34,gold);text("人到岸",217,55,ink);text("开船",280,55,rose);text("能行动的时间正在耗尽",158,79,muted);break;
      case "story-variants":
        node("黄灯",62,36,46,gold);path([[85,36],[126,36],[157,19],[194,19]],teal,1.5);path([[126,36],[157,53],[194,53]],rose,1.5);node("通过",234,19,59,teal);node("停下",234,53,59,rose);text("同一起点分出两个结果",161,78,muted);break;
      case "story-reverse":
        [63,160,256].forEach((x,i)=>{oval(x,33,12,12,null,[gold,ink,teal][i]);text(["果","因","初"][i],x,33,[gold,ink,teal][i]);});
        arrow(83,33,135,33,grid);arrow(180,33,232,33,grid);text("叙述从结果向更早的原因回溯",160,78,muted);break;
      case "story-witnesses":
        node("灯熄灭",157,36,55,gold);[[55,16],[55,53],[266,36]].forEach(([x,y])=>{eye(x,y,.72,teal);line(x<157?x+12:x-12,y,x<157?126:188,36,grid);});
        text("三个观察位置，三个版本",160,79,muted);break;
      case "story-frame":
        rect(34,12,251,48,null,teal);rect(91,20,140,31,field,gold);text("回忆中的球赛",161,36,gold);text("父女拆开收音机的当下",161,77,muted);break;
      case "story-loop":
        oval(158,36,69,21,null,grid,2);marker(90,36,gold);arrow(132,17,151,15,teal);arrow(184,55,162,57,teal);text("同一只手",159,36,ink);text("走过一圈，告别有了新含义",160,79,muted);break;
      case "story-contrast":
        line(159,13,159,61,grid);[[78,33],[90,33],[103,33]].forEach(([x,y])=>note(x,y,gold));note(117,33,gold);
        [198,221,244].forEach((x,i)=>chair(x,40,i===2?teal:grid));text("排练又开始",87,76,muted);text("空礼堂只剩一把椅子",235,76,muted);break;
      case "story-escalate":
        [2,4,7].forEach((n,i)=>{const cx=68+i*91;for(let j=0;j<n;j++){const r=Math.floor(j/4),col=j%4;person(cx+(col-Math.min(n-1,3)/2)*11,32+r*17,.57,i===2?gold:teal);}});
        text("重复进入画面，每次都更拥挤",161,79,muted);break;
      case "story-chain":
        line(38,49,76,24,gold,3);arrow(91,38,121,38,grid);path([[132,52],[153,19],[158,23],[138,55]],teal,2);arrow(172,38,202,38,grid);
        [215,225,235,245,255].forEach((x,i)=>rect(x,34,9,19,i===2?gold:ink));text("铅笔带倒卡片，卡片触发琴键",161,79,muted);break;
      case "story-metaphor":
        oval(73,43,15,8,null,teal);oval(76,42,10,5,null,teal);path([[88,40],[136,49],[189,41],[234,21]],ink,1.2);
        poly([[230,17],[244,12],[253,23],[240,37]],gold);path([[240,37],[245,44],[240,48]],gold);text("线的收放，映照关系的松紧",162,79,muted);break;
      default:return false;
    }return true;
  }
  function light(p,id) {
    const {g,line,path,poly,rect,oval,text,arrow,person,frame,marker,arc,labelPair}=p;
    switch(id) {
      case "light-silhouette":
        frame(57,9,207,52);rect(132,12,57,46,gold);person(160,45,1.55,dark);text("明亮门框托出暗色人物",160,78,muted);break;
      case "light-practical":
        frame(50,10,220,51);poly([[102,31],[114,21],[121,30],[151,56],[91,56]],"#58604a");poly([[95,32],[102,20],[114,20],[120,32]],gold);line(107,32,107,55,muted);
        rect(129,43,41,11,ink);line(138,48,160,48,rose);text("画面里的桌灯给细节提供光线",161,78,muted);break;
      case "light-warm-cool":
        rect(48,12,112,47,"#36535d");rect(160,12,112,47,"#76583b");rect(151,12,9,47,dark);person(140,45,1.05,ink);
        arrow(169,40,213,40,gold);labelPair("冷色街面","暖色门内");break;
      case "light-accent":
        for(let i=0;i<9;i++){let x=42+i*27;rect(x,16,23,38,field,muted);line(x+5,27,x+18,27,grid);}
        oval(184,35,4,4,null,gold,2);line(184,39,184,47,gold,2);line(184,45,190,45,gold,2);text("一排灰柜中，仅钥匙使用强调色",158,78,muted);break;
      case "light-reflection":
        frame(61,12,195,47);line(171,13,144,58,teal,2);person(116,43,1,ink);person(209,41,.75,teal);path([[176,40],[179,34],[175,37]],muted,1);
        text("前景与玻璃倒影共用一幅画面",161,78,muted);break;
      case "light-moving-light":
        frame(53,11,211,48);for(let i=0;i<14;i++){const x=59+14*i;rect(x,18+(i%3)*2,10,34-(i%3)*2,i>4&&i<8?"#b7915d":"#374b43");}
        poly([[132,13],[156,13],[135,55],[111,55]],"rgba(247,213,151,.35)");arrow(167,31,215,31,gold);text("亮纹移动，书脊保持不动",160,78,muted);break;
      case "light-shadow":{
        rect(43,14,101,44,"#b8b294");rect(179,14,101,44,"#b8b294");poly([[72,16],[124,56],[146,56],[93,16]],"#405146");
        const grad=g.createLinearGradient(199,48,247,20);grad.addColorStop(0,"rgba(46,61,52,0)");grad.addColorStop(.45,"rgba(46,61,52,.9)");grad.addColorStop(1,"rgba(46,61,52,0)");rect(179,14,101,44,grad);
        labelPair("清晰硬边","渐变软边");break;}
      case "light-ratio":
        frame(32,17,101,37);rect(186,11,92,49,field,grid);rect(206,12,51,47,null,gold);line(206,12,206,58,gold,2);line(256,12,256,58,gold,2);
        arrow(146,35,173,35,muted);labelPair("当下的宽画幅","回忆的窄画幅");break;
      default:return false;
    }return true;
  }
  function sound(p,id) {
    const {line,path,rect,oval,text,arrow,person,eye,frame,node,marker,wave,note,bars}=p;
    function track(y,label){text(label,31,y,muted);line(54,y,286,y,grid,1);}
    switch(id) {
      case "snd-jcut":
      case "snd-lcut":{
        const before=id==="snd-jcut",cut=170,shift=before?123:220;
        track(24,"画");track(48,"声");rect(54,17,cut-54,14,teal);rect(cut,17,286-cut,14,gold);
        rect(54,43,shift-54,10,teal);rect(shift,43,286-shift,10,gold);line(cut,11,cut,60,ink,1,[2,2]);line(shift,36,shift,61,ink,1);
        text(before?"新场景的声音先于画面进入":"上一镜的声音延续到新画面",161,78,muted);break;}
      case "snd-foley":
        track(25,"画");track(48,"声");marker(179,25,gold);line(179,14,179,61,muted,1,[2,3]);
        path([[62,48],[171,48],[175,44],[179,30],[182,56],[186,43],[190,52],[197,47],[207,48],[282,48]],teal,1.7);
        text("木盒的短响与落座点重合",160,79,muted);break;
      case "snd-room":
        track(25,"对白");track(52,"底声");wave(59,25,69,12);wave(184,25,90,12);wave(57,52,226,3.6,gold);
        line(135,16,178,16,grid,1.1);line(134,13,134,20,grid);line(179,13,179,20,grid);text("剪口下方持续着同一房间的声底",161,79,muted);break;
      case "snd-perspective":
        [[75,12],[158,7],[243,3]].forEach(([x,a],i)=>{wave(x-24,34,48,a,[gold,teal,muted][i]);line(x-26,53,x+26,53,grid);});
        text("近处清晰",74,77,muted);text("拐过楼梯",158,77,muted);text("远处声弱",244,77,muted);break;
      case "snd-subjective":
        wave(35,34,75,17,gold);rect(114,12,89,44,"#304b4c");path([[120,34],[131,37],[142,30],[154,27],[169,35],[180,40],[193,35]],teal,2.4);wave(207,34,75,17,gold);
        text("岸上",73,78,muted);text("水下听感",158,78,muted);text("浮出",247,78,muted);break;
      case "snd-offscreen":
        frame(63,12,148,47);person(122,44,1.14,teal);wave(232,34,57,13,gold);arrow(224,35,169,35,gold);
        text("画框外的轮声传入，人物随声抬头",161,79,muted);break;
      case "snd-beat":
        track(25,"拍");track(51,"动");[75,117,159,201,243].forEach(x=>line(x,19,x,30,teal,2));
        [117,201].forEach(x=>{marker(x,51,gold);line(x,31,x,45,muted,1,[2,2]);});text("动作的落点扣住节拍",160,79,muted);break;
      case "snd-duck":
        track(22,"话");wave(124,22,73,10,teal);track(50,"乐");
        path([[58,36],[100,36],[117,54],[204,54],[222,36],[281,36]],gold,2);text("说话时配乐下降，句末回升",160,78,muted);break;
      case "snd-motif":
        [61,153,245].forEach((x,i)=>{[0,1,2].forEach(j=>note(x+j*9,43-[0,9,5][j],[teal,gold,ink][i]));});
        text("角色出场",69,76,muted);text("改变音色",163,76,muted);text("人走曲留",251,76,muted);break;
      case "snd-layer":
        [[21,"齿轮",60,87,teal],[40,"纸翼",115,97,gold],[59,"风声",166,108,muted]].forEach(([y,s,x,w,c],i)=>{track(y,s);wave(x,y,w,7,c,i);});
        text("接触、展开、滑翔各有一层",164,79,muted);break;
      case "snd-rest":
        [0,1,2].forEach((n)=>{line(42,18+15*n,280,18+15*n,grid);wave(44,18+15*n,67,5.6,teal,n);if(n===1)wave(118,33,87,4.4,gold);wave(215,18+15*n,62,5.6,teal,n);});
        text("欢呼",78,76,muted);text("只留鞋声",161,76,gold);text("声层返回",248,76,muted);break;
      case "snd-pattern":
        [0,1,2].forEach((n)=>{const y=18+n*16;text(["底鼓","和弦","车铃"][n],36,y,muted);for(let j=0;j<8;j++){const x=72+j*27;const active=n===0?j%2===0:n===1?j%4===1:j===7;
          if(active){if(n===0)oval(x,y,4,4,teal);else if(n===1)rect(x-4,y-4,8,8,gold);else marker(x,y,rose);}else line(x-2,y,x+2,y,grid);}});
        text("相同音色反复触发相同画面",161,78,muted);break;
      case "snd-counterpoint":
        track(25,"声");track(51,"画");node("满载而归的祝词",162,25,118,gold);node("只剩一把雨伞的柜子",162,51,142,teal);
        text("两个同时出现的信息指向相反情绪",162,79,muted);break;
      default:return false;
    }return true;
  }
  function documentary(p,id) {
    const {line,path,poly,rect,oval,text,arrow,person,camera,eye,frame,node,marker,wave,note,bars,labelPair}=p;
    switch(id) {
      case "doc-orient":
        frame(34,13,105,46);marker(50,24,teal);rect(83,27,20,14,null,gold);arrow(147,37,176,37);
        frame(185,13,105,46);marker(201,24,teal);rect(215,26,45,21,null,gold);labelPair("全貌定位", "局部仍有方向标");break;
      case "doc-freeze":
        frame(69,11,182,49);rect(92,32,52,13,teal);path([[162,25],[219,25],[219,48],[162,48],[162,41],[178,41],[178,34],[162,34],[162,25]],gold,1.8);
        arrow(197,14,180,32,ink);text("停在接触前，只标出槽口",159,78,muted);break;
      case "doc-chapters":
        [[36,75,"核对"],[113,95,"摆放"],[210,73,"复核"]].forEach(([x,w,s],i)=>{rect(x,23,w,21,[teal,gold,rose][i]);text(s,x+w/2,34,dark);});
        [36,113,210].forEach(x=>line(x,47,x,56,muted));text("每个起点对应一个可检索的任务",161,78,muted);break;
      case "doc-diagram":
        frame(32,12,107,48);rect(57,29,56,22,null,teal);oval(87,36,21,9,muted);arrow(147,36,174,36);
        frame(184,12,107,48);rect(208,25,60,25,null,teal);path([[216,38],[222,31],[228,44],[234,31],[240,44],[246,31],[253,38]],gold,1.6);
        labelPair("手掌遮住盒内","剖面显示弹簧");break;
      case "doc-real-time":
        line(37,33,282,33,teal,2.7);[50,158,268].forEach(x=>oval(x,33,4,4,gold));
        text("接触",51,55,ink);text("经过",159,55,ink);text("完成",267,55,ink);text("同镜保留完整动作与真实耗时",160,79,muted);break;
      case "doc-compare":
        [42,182].forEach((x,i)=>{frame(x,11,98,48);line(x+16,53,x+80,53,grid);path([[x+30,23],[x+33,47],[x+59,47],[x+62,23],[x+30,23]],teal,2);arcHandle(x+62,33);if(i)path([[x+45,24],[x+42,31],[x+48,35]],rose,1.6);});
        labelPair("前次记录","同机位复拍");break;
      case "doc-test":
        node("先预测",65,34,59,gold);arrow(102,34,150,34,grid);line(162,14,162,55,muted,1,[3,3]);
        rect(199,30,22,3,teal);oval(249,36,5,5,ink);arrow(209,38,209,51,teal);arrow(249,43,249,53,teal);text("留出猜测时间，再同镜揭晓",160,78,muted);break;
      case "doc-intervals":
        [62,131,200,269].forEach((x,i)=>{const r=14-i*3;oval(x,43,10+i*3,3,"#44716c");rect(x-r/2,42-r,r,r,teal);text(i*5+" 分",x,58,muted,10);});
        text("等间隔取样，保留经过的时间",160,79,muted);break;
      case "doc-oral":
        trackRow("画",23);rect(63,16,78,14,teal);rect(143,16,135,14,gold);text("踏板",102,23,dark,10);text("旧照片",209,23,dark,10);
        trackRow("声",47);wave(64,47,209,12,ink);text("照片更换时，受访者的声音仍连贯",160,79,muted);break;
      case "doc-archive":
        [[65,"档案照","摄于何时"],[160,"口述","谁的记忆"],[255,"重现","制作说明"]].forEach(([x,s,d],i)=>{node(s,x,28,65,[teal,gold,rose][i]);text(d,x,52,muted,10);});text("每种材料保留自己的出处",160,79,muted);break;
      case "doc-scale":
        [[75,34,38,"厘米"],[234,34,76,"毫米"]].forEach(([x,y,w,s])=>{line(x-w/2,y,x+w/2,y,teal,2);for(let j=0;j<=6;j++){const xx=x-w/2+w*j/6;line(xx,y-5-(j%3===0?4:0),xx,y+2,teal,1);}text(s,x,55,muted,10);});
        arrow(126,32,174,32);text("进入局部时更新比例尺",160,79,muted);break;
      case "doc-sonify":
        path([[35,49],[58,50],[78,32],[103,38],[126,20],[147,31]],teal,2);marker(126,20,gold);arrow(155,35,182,35,gold);
        [0,1,2,3,4].forEach((j)=>note(197+j*17,47-[0,4,14,10,23][j],j===4?gold:teal));text("数值越高，对应音高越高",160,78,muted);break;
      case "doc-work":
        [0,1,2].forEach(j=>line(43,24+j*5,111,24+j*5,teal));marker(78,29,gold);arrow(120,33,143,33,grid);wave(148,32,54,13,gold);arrow(211,33,232,33,grid);oval(253,33,10,10,null,teal);line(253,33,259,28,teal,2);
        text("按弦",76,75,muted);text("听一次",175,75,muted);text("再调",253,75,muted);break;
      case "doc-control":
        [[24,237,teal],[48,183,gold]].forEach(([y,end,c])=>{line(62,y,280,y,grid);rect(64,y-4,end-64,8,c);marker(end,y,ink);});line(64,13,64,60,muted,1,[2,3]);
        text("起点与标尺相同，比较不同表面的停点",160,78,muted);break;
      case "doc-privacy":
        frame(45,11,228,50);rect(58,20,38,32,null,muted);[27,33,39,45].forEach(y=>line(63,y,87,y,grid));rect(107,17,153,38,null,gold);oval(183,36,11,11,null,teal);
        text("把模型留在画框，名单排除在外",160,79,muted);break;
      default:return false;
    }return true;
    function arcHandle(x,y){p.arc(x,y,7,-Math.PI/2,Math.PI/2,teal,2);}
    function trackRow(s,y){text(s,37,y,muted);line(57,y,283,y,grid);}
  }
  const sections={cam:lens,ani:animation,cut:editing,story,light,snd:sound,doc:documentary};
  window.drawTechnique = function drawTechnique(canvas,card) {
    if(!canvas||!card) return false;
    const ctx=canvas.getContext("2d");if(!ctx) return false;
    ctx.save();
    try {
      ctx.setTransform(canvas.width/320,0,0,canvas.height/92,0,0);
      ctx.fillStyle=bg;ctx.fillRect(0,0,320,92);
      ctx.lineJoin="round";ctx.lineCap="round";
      const p=pens(ctx), section=sections[card.id.split("-")[0]];
      if(section && section(p,card.id)) return true;
      p.text(card.name||"技巧示意",160,45,ink,14);
      return false;
    } finally {ctx.restore();}
  };
})();
