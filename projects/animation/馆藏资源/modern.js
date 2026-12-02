/* Eight original contemporary product-interface studies. Load after styles.js. */
(() => {
  "use strict";
  const sans="Arial,'Microsoft YaHei',sans-serif";
  const mono="Consolas,'Courier New',monospace";
  const f=(x,y,w,h,css,child="")=>'<div style="position:absolute;box-sizing:border-box;left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%;'+css+'">'+child+'</div>';
  const block=(x,y,w,h,color,props="")=>f(x,y,w,h,"background:"+color+";"+props);
  const txt=(x,y,w,sz,inner,props="")=>'<div style="position:absolute;left:'+x+'%;top:'+y+'%;width:'+w+'%;font-size:'+sz+'cqw;line-height:1;white-space:nowrap;'+props+'">'+inner+'</div>';
  const disk=(x,y,w,bg,props="")=>block(x,y,w,w*1.7,bg,"border-radius:50%;"+props);
  const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join("");
  const heavy="font-weight:850;letter-spacing:-.05em;";
  const center="text-align:center;";
  const spaced="font-weight:700;letter-spacing:.14em;";
  const fixed="font-family:"+mono+";";
  const source=(name,url,note)=>({name,url,note});
  function study(id,name,en,tags,description,use,prompt,treatment,refs,hex,motif,radius,line,shadow,paint) {
    const colors=hex.split(" ").map(c=>"#"+c);
    const [bg,,ink]=colors;
    const preview='<div style="position:relative;isolation:isolate;box-sizing:border-box;overflow:hidden;width:100%;height:100%;aspect-ratio:1.7;container-type:inline-size;text-align:left;background:'+bg+';color:'+ink+';font:normal 400 16px/1 '+sans+';">'+paint(...colors)+'</div>';
    window.ATLAS_STYLES.push({id:"s-"+id,name,en,group:"当代产品美术",tags:tags.split(" "),description,use,prompt,treatment,sources:refs,colors,motif,radius,line,shadow,preview});
  }
  study("hifi","高保真音响面板","Hi-Fi Instrument Panel","拟物 音频 拉丝金属 VU表",
    "数字混音器保留音响面板的拉丝纹、左右声道指针、电源灯与凹槽旋钮。","音频插件、声音实验、播客混音工具",
    "为双声道混音器制作高保真器材面板。用横向拉丝铝、深色衬框和琥珀背光表盘模拟实体前级。左右声道各有一支指针，表盘下方给出峰值数字，右侧音量旋钮保留方向刻线。静音和旁路用文字标识，窄屏时先显示读数和增益。","用轻微拉丝、嵌入式仪表、切削旋钮和面板刻度塑造真实的机械触感。",
    [source("LUXMAN · L-505Z 综合功放","https://luxman.com/product/detail.php?id=49","观察厂家说明中的双指针表头与数字音量显示。这里原创绘制虚构音频插件，并将显示区改为暖色背光。")],
    "D7D5CB E7E2D1 292927 B56841 8E918B","signal","5px","2px","inset 0 1px 4px #0004",
    (bg,p,t,a,b)=>[block(0,0,100,100,"repeating-linear-gradient(0deg,#D4D4CC 0 .22cqw,#DCDDD6 .26cqw .52cqw)"),txt(5,9,59,3.4,"AXIS  /  Stereo Preamp",heavy),txt(74,10,22,2.35,"MODEL  06",fixed),block(5,23,69,39,t,"border-radius:1.5cqw;box-shadow:0 .4cqw 0 #FFF;"),seq(2,i=>{const x=8+i*33;return block(x,27,30,30,"linear-gradient(#BDA276,#F6D9AA 48%,#C7AE80)","border-radius:.5cqw;")+f(x+2,32,26,29,"border-top:.48cqw solid #55462E;border-radius:50%;")+seq(9,j=>block(x+2.5+j*3,34-Math.sin(j/8*Math.PI)*4,.3,3.1,"#675334","transform:rotate("+((j-4)*5)+"deg);"))+block(x+14,33,.6,21,"#963E28","transform-origin:50% 100%;transform:rotate("+(i?30:-22)+"deg);")+txt(x+2,48,26,2.3,i?"R   VU":"L   VU",center+fixed);}),disk(78,29,16,"conic-gradient(from 41deg,#F2F0E3,#93968D,#ECECE5,#8F918A,#F2F0E3)","border:.48cqw solid #979991;box-shadow:.5cqw .7cqw 1cqw #73736C;"),block(85.7,30,.7,6,t,"transform-origin:bottom;transform:rotate(26deg);"),txt(76,60,21,2.1,"VOLUME",center+spaced),block(5,71,90,.55,"#98998E"),seq(3,i=>disk(8+i*11,77,4.3,"linear-gradient(#EFEFE9,#A7A9A1)","border:.32cqw solid #8D8E85;")),txt(46,79,49,2.7,"INPUT 02     −12 dB",fixed)].join(""));
  study("softrelief","同材软浮雕","Soft Relief Controls","软拟态 同色阴影 旋钮 极简",
    "背景和控件共用同一材质，左上的高光与右下的阴影让圆盘凸起，刻度环向内陷。","专注计时、智能家居、无密集表格的控制页",
    "为专注计时器设计同材软浮雕控制页。让底板、旋钮和操作键使用同一层雾蓝灰，光源固定在左上，凸面用成对明暗投影，凹槽用内阴影。时间读数以深墨色显示，启动键有明确标签，暂停状态同时改变图标和文字。","以方向一致的成对高光与投影塑造凸面，内阴影刻出凹槽，保持表面材质连续。",
    [source("Oleksandr Plyuto · Skeuomorph Mobile Banking","https://dribbble.com/shots/7994421-Skeuomorph-Mobile-Banking","观察设计师本人发布的同色浮雕界面。此处将柔和凹凸造型改用于原创计时器。")],
    "DCE2EB E4EAF0 35445A 506B8F A1AEC0","orbit","30px","1px","4px 5px 10px #55678044, -3px -3px 8px #fff9",
    (bg,p,t,a,b)=>{const raised="box-shadow:1.6cqw 1.6cqw 2.8cqw #acb7c8,-1.5cqw -1.5cqw 2.8cqw #f6f8fa;";return [txt(7,9,74,3.2,"Focus timer",heavy),disk(9,24,36,bg,raised),disk(12,29,30,bg,"box-shadow:inset .7cqw .7cqw 1.5cqw #bbc6d4,inset -.7cqw -.7cqw 1.5cqw #F5F7FC;"),disk(15,34,24,bg),txt(14,47,26,5,"25:00",center+fixed),txt(52,29,41,2.5,"SESSION  03",spaced),txt(52,38,46,6.1,"Deep work",heavy),block(52,62,35,16,bg,"border-radius:8cqw;"+raised),txt(53,67,33,3.45,"▶  Start",center+"font-weight:650;")].join("");});
  study("brutal","硬边粗描界面","Neobrutalist Controls","新野兽派 硬阴影 粗黑边 贴纸",
    "粗描边和固定方向的硬投影把报名按钮、余票和费用做成像可按下的实体标签。","售票工具、课程选购、限时活动",
    "为社区演出售票工具设计硬边粗描界面。奶油底上以纯黑粗线分区，将桃红票面和明黄购买按钮向右下投出等距硬影。一个大数字写票价，日期与场地像贴纸一样嵌入票面。按钮按下时沿投影方向位移，缩小后维持票价和行动入口的顺序。","使用同宽粗描边、短而清晰的平移硬影与压下时的位移反馈。",
    [source("Neobrutalism Components · Styling","https://v3.neobrutalism.dev/docs/styling","取作者组件中固定偏移、零模糊投影的处理。票面、价格区和排期信息均为本库原创练习。")],
    "F7EFDC FDD041 211E24 F08CB1 67A3D1","steps","3px","3px","4px 4px 0 #211e24",
    (bg,p,t,a,b)=>{const card="border:.7cqw solid "+t+";box-shadow:1.45cqw 1.45cqw 0 "+t+";";return [txt(5,7,90,2.9,"DOORLIST   /   TICKET DESK",spaced),block(5,19,60,60,a,card),block(62,23,31,51,b,card+"transform:rotate(4deg);"),txt(67,31,21,3.3,"ADMIT",center+heavy+"transform:rotate(4deg);"),txt(65,40,27,9.3,"01",center+heavy+"transform:rotate(4deg);"),txt(9,26,52,8.2,"OPEN MIC",heavy),txt(9,46,48,2.6,"THU 09 · 20:00",fixed),txt(8,55,49,8.9,"¥60",heavy),block(43,72,48,17,p,card),txt(44,77,46,3.7,"Get a ticket  ↗",center+heavy)].join("");});
  study("chrome","千禧镀铬复兴","Neo-Y2K Chrome","Y2K 液态金属 镜面 未来感",
    "一圈椭圆金属饰件和一行镜面专辑题名共享反射带，底部曲目栏保持平直。","音乐发行页、合成器音色商店、时装联名",
    "为电子专辑制作千禧镀铬复兴风格的播放页。用墨紫底和冰蓝到银白的窄幅反射带塑造椭圆金属环，专辑名采用带暗部反射的倾斜大字。把曲目和播放状态放在平整的实底信息条中，镜面效果只覆盖封面，歌词区保持清晰。","让连贯的镜面亮带和陡变暗带包裹曲面，辅以流线饰件与小面积闪点。",
    [source("CARI · Neo-Y2K","https://cari.institute/aesthetics/neo-y2k","参考档案研究者对当代 Y2K 复兴和 Metalheart 形式交汇的归类，本库重绘虚构专辑。"),source("Adobe Photoshop · Filter effects reference","https://helpx.adobe.com/photoshop/desktop/effects-filters/blur-sharpen-filters/filter-effects-reference.html","以 Chrome 滤镜的镜面反射感作为材质参照，小样用 HTML 渐变重新塑造金属高光。")],
    "241C3E 3C345E EFEFFF B2CFED E28AC7","orbit","16px","2px","0 2px 7px #160c4380",
    (bg,p,t,a,b)=>{const metal="linear-gradient(165deg,#FFFFFE 2%,#8C9DBB 19%,#EDF9FF 31%,#F9FAFF 40%,#566078 43%,#24253B 51%,#A5BDDF 58%,#F8F8FF 75%,#8489AA 95%)";return [block(0,0,100,100,"radial-gradient(ellipse at 61% 55%,#6D578A,transparent 60%),linear-gradient(135deg,#17152A,#51426A)"),f(15,9,70,64,"background:"+metal+";border-radius:50%;transform:rotate(-13deg);mask:radial-gradient(ellipse at center,transparent 55%,#000 56%);"),txt(5,9,82,2.6,"DIGITAL PRESSING     /     EP 02",fixed),txt(8,38,87,14,"FLUX",center+heavy+"font-style:italic;letter-spacing:-.08em;background:"+metal+";background-clip:text;color:transparent;-webkit-text-stroke:.15cqw #D3DFEC;filter:drop-shadow(.6cqw 1cqw .45cqw #281D42);"),txt(72,20,12,6.4,"✦","color:#FFFFFF;"),block(5,82,90,.5,"#C9B8D8"),txt(6,86,89,2.7,"01  /  GLOSS SIGNAL                     03:14",fixed)].join("");});
  study("glitch","故障扫描界面","Signal Glitch Monitor","色通道 错位 扫描线 视频",
    "把离散错位与分色集中在监看窗口；时间码、源名称和状态仍保持干净。","剪辑监看、实验影像、电子现场",
    "为视频采集软件设计故障扫描监看页。仅在画面窗口叠加稀疏扫描线、两处水平方向的错位切片和青品红色通道偏移。时间码、音轨名和录制状态放在独立深色信息条，所有字保持对齐。预览默认静止，切换源时保留相同控制位置。","在媒体图形中使用离散的水平位移、扫描线和通道错边，文字控件保持稳定。",
    [source("Three.js · GlitchPass","https://threejs.org/docs/pages/GlitchPass.html","借鉴官方故障后处理示例中位移纹理造成的方块错位，另行设计静态监看页面与扫描线。")],
    "151622 202232 E5EFF0 78E0DE DD6DA0","signal","0px","1px","2px 0 0 #d25e9a",
    (bg,p,t,a,b)=>[txt(5,7,61,2.65,"INPUT MONITOR",spaced),txt(67,8,28,2.6,"00:27:14:06",fixed),block(5,21,90,54,"linear-gradient(140deg,#232841,#3D4672)","border:.35cqw solid #67708B;"),txt(11.7,27,78,15.5,"FRAME",heavy+"color:"+b+";"),txt(9.4,28.6,78,15.5,"FRAME",heavy+"color:"+a+";"),txt(10.8,28,78,15.5,"FRAME",heavy+"color:#E6ECEF;"),block(5,43,53,1.5,b),block(48,52,46,2.5,a),block(5,21,90,54,"repeating-linear-gradient(0deg,transparent 0 .9cqw,#12162877 .95cqw 1.22cqw)"),txt(8,64,65,2.2,"SOURCE  B  /  SIGNAL HOLD",fixed),disk(7,84,2.6,b),txt(12,84,71,3,"Capture 02",heavy),txt(71,84,22,2.45,"24 FPS",fixed)].join(""));
  study("spatial","空间悬浮面板","Spatial Window & Ornament","空间界面 悬浮 景深 视窗",
    "场景保持可见，主窗口悬浮在景深中；一个脱离窗口边缘的工具条承载视角切换。","三维模型浏览、空间相册、沉浸式编辑",
    "为模型审阅工具设计空间悬浮界面。让远景、模型和主窗口分处三个深度层，窗体边缘保持温和透光。将正视、侧视、俯视三个入口放入贴近窗缘的悬浮工具条，按钮保留宽间距，操作状态同时显示在文字标签上。二维设备用叠层缩进表达远近。","将窗体、场景和浮动工具条置于不同深度，以遮挡、柔和边光和接触阴影表现距离。",
    [source("Apple · Design for spatial user interfaces","https://developer.apple.com/videos/play/wwdc2023/10076/","参考 Apple 设计团队介绍的空间窗口、材料与附属工具条。样张为原创二维模型审阅器示意。")],
    "263D49 496578 F2F4F6 B7CFD9 D5AF90","arch","18px","1px","0 10px 22px #132c4757",
    (bg,p,t,a,b)=>[block(0,0,100,100,"linear-gradient(160deg,#5D748A 0%,#90A4A8 42%,#3C5969 67%,#293D46 100%)"),block(0,51,100,49,"#526976","clip-path:polygon(0 38%,23% 3%,42% 42%,64% 12%,100% 55%,100% 100%,0 100%);"),block(11,16,74,60,"linear-gradient(145deg,#375064CF,#496476C2)","border:.32cqw solid #DCEAF1B3;border-radius:3.2cqw;box-shadow:1.8cqw 3cqw 4cqw #1A354E52;"),txt(16,24,41,2.4,"MODEL REVIEW",spaced),txt(16,38,34,5.75,"Prism",heavy),txt(16,55,31,2.4,"Object  04",fixed),block(57,27,17,18,"#E2CEB3","clip-path:polygon(0 48%,48% 0,100% 45%,50% 100%);"),block(57,35,8.5,22,"#B49686","clip-path:polygon(0 0,100% 48%,100% 100%,0 52%);"),block(65.5,35,8.5,22,"#D4AD8D","clip-path:polygon(0 48%,100% 0,100% 52%,0 100%);"),block(27,71,42,16,"#415A6CE6","border:.35cqw solid #C7D7DFB8;border-radius:12cqw;box-shadow:0 1.8cqw 3cqw #1C354855;"),txt(28,75,40,3.5,"◈　 ⤢　 ↻",center+"font-weight:650;")].join(""));
  study("mesh","多点网格渐变","Mesh Gradient Canvas","渐变 色场 色点 创作工具",
    "在不规则位置布置不同颜色的控制点，让一张连续色场成为编辑器的工作对象。","调色工具、音色生成器、创意资产浏览",
    "为色彩实验工具设计网格渐变工作区。把靛蓝、桃红、柑橘和浅黄的控制点放在不等距位置，调整各点影响半径形成非线性色流。点上用细圆环显示可拖动位置，所有标签和保存操作移到实底工具栏。手机上优先保留画布与当前控制点读数。","使多个可调的颜色控制点以不同影响半径衔接，形成连续流动的柔和色场。",
    [source("Adobe Illustrator · Create mesh objects","https://helpx.adobe.com/illustrator/desktop/paint-and-fill/create-and-edit-meshes/create-mesh-objects.html","借鉴 Illustrator 网格点控制色流的工作方式。样张以多层径向渐变近似色场，自行设计控制点。")],
    "201D37 302941 FCF3EC F182A0 F2BB70","weave","8px","1px","0 4px 14px #372a4d2e",
    (bg,p,t,a,b)=>[txt(5,7,77,3.6,"Colour field",heavy),txt(77,8,18,2.55,"EDIT  04",fixed),block(4,20,92,58,"radial-gradient(ellipse at 22% 100%,#5B4D95 1%,transparent 50%),radial-gradient(ellipse at 13% 22%,#FBAD7E 0%,transparent 42%),radial-gradient(ellipse at 56% 75%,#F997A6 0%,transparent 52%),radial-gradient(ellipse at 77% 15%,#FFDB94 1%,transparent 45%),linear-gradient(120deg,#928BD1,#E696C4 48%,#9971B6)","border-radius:1.3cqw;"),[[20,40],[42,62],[62,42],[81,32]].map(([x,y])=>disk(x,y,2.8,"transparent","border:.4cqw solid #FFFFFF;box-shadow:0 0 0 .15cqw #23203980;")).join(""),seq(4,i=>disk(6+i*6.1,85,4,[a,b,"#9888C3","#D985A9"][i])),txt(62,85,35,2.65,"4 CONTROL POINTS",fixed)].join(""));
  study("clay","玩具黏土界面","Clay Toy Interface","黏土 软体 立体 玩具",
    "将花朵勋章塑成圆鼓鼓的玩具，哑光高光、受压边缘与柔软底座构成有触感的奖励物。","儿童学习、任务奖励、互动养成",
    "为学习应用的奖励页设计玩具黏土材质。将完成勋章捏成圆鼓鼓的五瓣小花，左上高光宽而柔，边缘有轻微内阴影，脚下只留贴地投影。使用偏暖的杏粉和蜜黄色，按钮保持可辨轮廓。勋章旁直接写出完成状态，下一项行动使用短标签。","把图标塑成厚实饱满的玩具体块，用宽高光、哑光表皮和柔和接触阴影表现软度。",
    [source("SquarePlanet · Claymorphism in User Interfaces","https://hype4.academy/articles/design/claymorphism-in-user-interfaces","根据作者对充气体积、内阴影和柔和外影的演示，原创绘制任务勋章和低重心底座。")],
    "F5D9CC FAE5C8 4D3A42 D18A56 A67EAA","arch","26px","1px","3px 6px 12px #945e6733",
    (bg,p,t,a,b)=>[txt(6,9,85,2.65,"LITTLE  ACHIEVEMENTS",spaced),block(8,70,39,8,"#BE8C8355","border-radius:50%;filter:blur(1.05cqw);"),block(6,62,43,10,"linear-gradient(#CAB1C7,#A77FA6)","border-radius:50%;box-shadow:0 1.6cqw 0 #AD89AD;"),seq(5,i=>{const theta=(i*72-90)*Math.PI/180;const cx=27+8.9*Math.cos(theta),cy=44+15*Math.sin(theta);return disk(cx-8,cy-13.6,16,"radial-gradient(circle at 35% 25%,#FFF0BC,#F3C574 53%,#D79757 88%)");}),disk(18,29,18,"radial-gradient(circle at 35% 25%,#FBD591,#F4C67B 69%,#ECB775)"),disk(23,42,1.9,t),disk(29.2,42,1.9,t),f(25.4,47.1,3.2,3.3,"border-bottom:.33cqw solid "+t+";border-radius:50%;"),txt(53,29,40,3.0,"LESSON COMPLETE",spaced),txt(52,40,44,7.0,"Nice work!",heavy),block(52,64,33,14,"linear-gradient(#FBEDDC,#EFC9A8)","border-radius:8cqw;box-shadow:.5cqw .8cqw 1cqw #af827e77,inset .45cqw .55cqw 1cqw #fff8;"),txt(52,68,33,3,"Next lesson",center+"font-weight:700;")].join(""));
})();
