/* Original, self-contained HTML specimens. All visual units are relative to the specimen. */
(() => {
  "use strict";
  const collection = [];
  const sans = "Arial,'Microsoft YaHei',sans-serif";
  const serif = "Georgia,'Songti SC',SimSun,serif";
  const mono = "Consolas,'Courier New',monospace";
  const refs = {
    bauhaus: ["Letterform Archive · Bauhaus Typography at 100", "https://exhibitions.letterformarchive.org/bauhaus/exhibit/introduction", "从馆藏书刊的几何字形与非对称印刷构成提取形式。"],
    stijl: ["MoMA · de Stijl", "https://www.moma.org/collection/terms/de-stijl", "从直角、原色和不对称均衡转译出界面分区。"],
    swiss: ["MoMA · Müller-Brockmann 音乐会海报", "https://www.moma.org/collection/works/6257", "参考音乐会信息与抽象图形共用同一版心的组织方式。"],
    typography: ["MoMA · Rediscovering The New Typography", "https://www.moma.org/explore/inside_out/2010/02/12/rediscovering-the-new-typography/", "参考新字体排印中非对称、斜向关系和层级。"],
    deco: ["V&A · An introduction to Art Deco", "https://www.vam.ac.uk/articles/an-introduction-to-art-deco/", "参考轮廓清晰的几何图案、对称造型与奢华物料。"],
    nouveau: ["V&A · Art Nouveau", "https://www.vam.ac.uk/articles/art-nouveau-an-international-style", "参考源自植物的有机曲线和装饰边框。"],
    illumination: ["The Met · The Art of the Book in the Middle Ages", "https://www.metmuseum.org/essays/the-art-of-the-book-in-the-middle-ages", "转译手抄书的装饰首字母、边饰与图文关系。"],
    geometry: ["The Met · Geometric Patterns in Islamic Art", "https://www.metmuseum.org/essays/geometric-patterns-in-islamic-art", "以重复多边形、交叠和连续铺陈推导几何纹样。"],
    memphis: ["Design Museum · Ettore Sottsass", "https://designmuseum.org/designers/ettore-sottsass", "从孟菲斯设计中的彩色层板、非传统组合转译图形语言。"],
    op: ["MoMA · The Responsive Eye", "https://www.moma.org/calendar/exhibitions/2914", "参考展览中通过几何重复形成知觉变化的方向。"],
    pop: ["MoMA · Ben-Day dots", "https://www.moma.org/collection/terms/ben-day-dots", "将印刷网点提炼成局部可辨的漫画背景。"],
    riso: ["RISOTTO Studio · Advanced Risograph Print Setup", "https://risottostudio.com/pages/advanced-print-setup", "参考不同色版、叠印和套准对印刷图像的影响。"],
    punk: ["Letterform Archive · SPK Zine", "https://oa.letterformarchive.org/item?workID=lfa_punkflyers_0100", "从朋克自制印刷物出发，转译剪贴、复印和独立发行的质感。"],
    press: ["Cooper Hewitt · For the Love of Letterpress", "https://www.cooperhewitt.org/2015/05/10/hendricus-theodorus-wijdeveld-letterpress-printing/", "以活字拼排、印刷装饰线和成块文字为形式线索。"],
    woodblock: ["The Met · Woodblock Prints in the Ukiyo-e Style", "https://www.metmuseum.org/essays/woodblock-prints-in-the-ukiyo-e-style", "借鉴木版套色的色面关系和线版轮廓。"],
    scroll: ["The Met · Storytelling in Chinese Painting", "https://www.metmuseum.org/perspectives/show-and-tell-storytelling-in-chinese-painting", "借鉴手卷逐段展开、景物沿水平方向组织的叙事方式。"],
    cyan: ["The Met · Anna Atkins 蓝晒藻类图册", "https://www.metmuseum.org/art/collection/search/286656", "把蓝晒接触印相的深蓝底、浅色植物轮廓转为标本索引。"],
    wpa: ["Library of Congress · WPA Posters", "https://www.loc.gov/free-to-use/wpa-posters/", "从公共文化及旅行海报提取远近分层、大字和有限套色。"],
    quilt: ["The Met · Lucy T. Pettway 拼布藏品", "https://www.metmuseum.org/art/collection/search/654096", "观察条带围合、方向变化以及相邻布块的尺度关系，重绘原创拼块。"],
    iso: ["Cooper Hewitt · A Reminder about Isotype", "https://www.cooperhewitt.org/2024/01/12/a-reminder-about-isotype/", "沿用等大图符重复计数的表达原则。"],
    nasa: ["NASA · Graphics Standards Manual", "https://www.nasa.gov/image-article/nasa-graphics-standards-manual/", "参考技术出版物的编号、成组信息和图示层级，图徽与任务均为原创。"],
    osc: ["Science Museum Group · Cathode Ray Oscillograph", "https://collection.sciencemuseumgroup.org.uk/objects/co48367/cathode-ray-oscillograph", "以阴极射线仪器的显示屏、测量分区和旋钮为设计起点。"],
    tube: ["London Transport Museum · Beck’s diagrammatic Tube map", "https://library.ltmuseum.co.uk/portal/Default/en-GB/RecordView/Index/106", "从示意线路、站点与换乘关系转译出任务导航。"],
    mac: ["Computer History Museum · Hello. The Apple Mac @ 40", "https://computerhistory.org/exhibits/hello-the-mac-at-40/", "提炼早期图形桌面的单色图标、菜单条和窗口感。"],
    fluent: ["Microsoft · Fluent 2 Material", "https://fluent2.microsoft.design/material", "区分衬底与暂态浮层，用透色、光和边界表达材料。"],
    material: ["Google · Material Web Theming", "https://material-web.dev/theming/material-theming/", "参考颜色、形状和排版令牌共同组织组件的方法。"],
    gov: ["GOV.UK Design System · Type scale", "https://design-system.service.gov.uk/styles/type-scale/", "用明确的字号台阶、正文先后和留白引导任务。"],
    carbon: ["IBM · Carbon Color", "https://carbondesignsystem.com/guidelines/color/overview/", "参考交互强调色、分层中性色与可复用颜色角色。"],
    stitch: ["Google Stitch · Prompt Guide", "https://discuss.ai.google.dev/t/stitch-prompt-guide/83844", "提示词写法参考其从页面目标到视觉主题与组件细节的组织方式，示例文案为原创。"],
    firebase: ["Google Firebase Studio · Effective prompting", "https://firebase.google.com/docs/studio/prompting", "参考用具体上下文、设计目标和组件描述编写提示词的方法。"]
  };
  function box(x, y, w, h, css = "", inner = "") {
    return '<div style="position:absolute;box-sizing:border-box;left:' + x + '%;top:' + y + '%;width:' + w + '%;height:' + h + '%;' + css + '">' + inner + '</div>';
  }
  function label(x, y, w, size, value, css = "") {
    return '<div style="position:absolute;box-sizing:border-box;left:' + x + '%;top:' + y + '%;width:' + w + '%;font-size:' + size + 'cqw;line-height:1.04;white-space:nowrap;' + css + '">' + value + '</div>';
  }
  const fill = (x,y,w,h,color,style="") => box(x,y,w,h,"background:"+color+";"+style);
  const repeat = (n, fn) => Array.from({length:n},(_,i)=>fn(i)).join("");
  const ring = (x,y,w,h,ink,width=.45,extra="") => box(x,y,w,h,"border:"+width+"cqw solid "+ink+";border-radius:50%;"+extra);
  const circle = (x,y,diameter,ink,extra="") => fill(x,y,diameter,diameter*1.7,ink,"border-radius:50%;"+extra);
  const ink = c => "color:"+c+";";
  const face = f => "font-family:"+f+";";
  const strong = "font-weight:900;letter-spacing:-.065em;";
  const small = "font-weight:700;letter-spacing:.13em;";
  const center = "text-align:center;";
  function specimen(colors, scene) {
    return '<div style="display:block;position:relative;isolation:isolate;overflow:hidden;width:100%;height:100%;aspect-ratio:1.7;container-type:inline-size;box-sizing:border-box;text-align:left;font:normal 400 16px/1 '+sans+';color:'+colors[2]+';background:'+colors[0]+';">'+scene+'</div>';
  }
  function add(id,name,en,group,tags,description,use,prompt,sourceKeys,hex,motif,radius,line,shadow,draw) {
    const colors=hex.split(" ").map(s=>"#"+s);
    collection.push({id:"s-"+id,name,en,group,tags:tags.split(" "),description,use,prompt,
      sources:sourceKeys.split(" ").map(key=>({name:refs[key][0],url:refs[key][1],note:refs[key][2]})),
      colors,motif,radius,line,shadow,preview:specimen(colors,draw(...colors))});
  }
  const modern="现代主义", craft="装饰与工艺", print="印刷与亚文化", picture="图像叙事", info="信息与仪器", ui="数字产品";
  add("bauhaus","包豪斯构成","Bauhaus Workshop",modern,"几何 原色 非对称 展览","用圆、三角和矩形建立重心，主标题和工作坊日程共用一条基线。","设计展、工坊招募、创作课程",
    "为设计工坊制作包豪斯风格活动首页。米纸底上用朱红圆、黑色长方形与钴蓝三角搭出不对称的主视觉，左下排粗体无衬线标题，右下沿版心对齐日期与地点。报名链接采用实色方块，窄屏时保留一个主图形。","bauhaus stitch","F1E8D4 FCF6E8 1D2021 D8412A 214B90","orbit","0px","2px","none",
    (bg,p,t,a,b)=>[fill(5,8,2,48,t),label(10,9,48,2.4,"FORM WORKSHOP",small),circle(51,2,38,a),fill(24,25,33,44,b,"clip-path:polygon(50% 0,100% 100%,0 100%);"),fill(54,52,41,13,t),label(5,69,69,12.1,"werkform",strong),label(73,76,24,2.4,"STUDIO 07<br>OPEN DAY",face(mono)+"line-height:1.35;")].join(""));
  add("stijl","风格派分区","De Stijl Blocks",modern,"原色 正交 模块 画册","粗黑结构线承担分区功能，每一块原色只强调一个区域。","展品目录、作品导航、课程分类",
    "将作品目录分成大小悬殊的直角区域，用深色实线兼作分隔与导航轴。大块留白放作品名，红块承载当前分类，黄块和蓝块各指向一个次级栏目。文字沿色块边缘对齐，移动端按主作品、分类、翻页的顺序纵向排列。","stijl","F4F0E5 FFFFF3 181817 CE332C 2357A4","grid","0px","3px","none",
    (bg,p,t,a,b)=>[fill(0,0,35,58,a),fill(0,60,35,40,b),fill(74,0,26,27,"#F1BC21"),fill(35,0,1.5,100,t),fill(72.5,0,1.5,100,t),fill(0,58,100,2.5,t),fill(74,27,26,2.5,t),label(39,13,31,9.6,"vlak",strong),label(39,35,32,2.4,"vorm &amp; ruimte",small),label(39,74,30,5.1,"Editie 04",strong),label(78,73,20,5.7,"→",strong)].join(""));
  add("swiss","瑞士音乐会网格","Swiss Concert Grid",modern,"国际主义 网格 信息层级 音乐会","将弧线节奏、节目名称和演出信息锁在同一组隐形轴线上。","艺术节排期、学术会议、建筑作品集",
    "为室内乐季设计一张可响应的节目表。正文和场次时间共用三列隐形网格，页首用偏紧的无衬线大字。画面右侧放数条裁切的同心弧，暗红仅用于本期曲目。将日期对齐至同一基线，手机上令时间与曲目成对换行。","swiss","EFECE2 F8F6EF 191C1B B93F36 A5A39A","grid","0px","1px","none",
    (bg,p,t,a)=>[repeat(8,i=>ring(44-i*3.8,-37-i*6.46,50+i*7.6,85+i*12.92,i===3?a:t,1.35)),fill(0,53,100,47,bg),label(4,54,94,10.8,"ton / raum",strong),fill(5,77,90,.7,t),label(5,81,23,2.7,"18. Oktober",small),label(35,81,53,2.8,"Kammermusik<br>Saal 2, 19.30",face(sans)+"line-height:1.35;")].join(""));
  add("diagonal","斜轴新排印","Diagonal New Typography",modern,"斜轴 摄影展 方向性 大字","一条斜轴建立运动方向，靠平直的小字区兜住复杂构图。","实验音乐、独立电影、体育专题",
    "制作实验影展首屏。选用米灰、炭黑和橙红，用贯穿画布的斜带引导视线，系列名沿斜轴排列，日程与观看入口放进安静的水平页脚。保留大面积空白，使海报名只有一个阅读起点；窄屏缩短斜带并保留完整片名。","typography","F1E5CE F8F0E2 262523 DC4A2D 999087","steps","0px","2px","none",
    (bg,p,t,a)=>[circle(60,-10,48,t),fill(-13,40,112,27,a,"transform:rotate(-18deg);"),label(4,26,83,9.5,"kinetika",strong+"transform:rotate(-18deg);"),label(6,12,58,2.6,"CINÉMA · BEWEGUNG",small),fill(5,81,89,1,t),label(5,86,45,3.0,"PROGRAMM  12–16",face(mono)),label(72,85,24,4.0,"↗",strong)].join(""));
  add("deco","装饰艺术剧院","Art Deco Theatre",craft,"对称 金属感 舞台 几何","层层台阶、扇形放射线和暗底金色边框围成戏院门楣。","演出预约、古典唱片、庆典邀请",
    "把剧院订票首页设计成装饰艺术时期的门楣。午夜蓝铺底，哑金细线组成三重阶梯边框和扇形放射装饰，中央用拉开字距的衬线体显示剧名。场次在中轴两侧成对排列，主要操作置于中轴底部，保留清晰留白。","deco","16202B 253847 F9ECD0 D8AE62 6B8790","arch","2px","1px","none",
    (bg,p,t,a)=>[repeat(3,i=>box(5+i*3,8+i*4,90-i*6,84-i*8,"border:.32cqw solid "+a+";")),repeat(11,i=>fill(49.8,0,.39,45,a,"transform-origin:50% 100%;transform:rotate("+((i-5)*10)+"deg);")),fill(20,42,60,25,bg),label(10,45,80,7.4,"A U R O R A",face(serif)+center+ink(t)),label(10,69,80,2.7,"T H É Â T R E   D E   N U I T",center+ink(a)),label(10,81,80,1.85,"SAISON D’HIVER",center+small+ink(t))].join(""));
  add("nouveau","新艺术花房","Art Nouveau Conservatory",craft,"植物 曲线 边框 衬线","成对藤蔓环绕主标题，以柔和杏色和葡萄紫拉开图文层次。","香氛目录、园艺展、花店预约",
    "为温室花卉展制作入口页，用杏奶色纸底和深李紫文字。让两侧的细藤沿长椭圆舒展，花瓣和叶片从外向内围住标题。展名用斜体衬线字，日期居中置于下方。手机端裁去两边枝叶，保留标题、日期与预约入口。","nouveau","F5DFC2 F9E9D4 503C42 A65261 58674E","arch","24px","1px","none",
    (bg,p,t,a,b)=>[ring(11,7,78,85,b,.46),ring(14,9,72,80,a,.26),[0,1].map(side=>repeat(7,i=>{const x=side?81+Math.sin(i*.8)*7:11-Math.sin(i*.8)*7,y=15+i*9;return fill(x,y,8,5,i%3?b:a,"border-radius:0 85% 0 85%;transform:rotate("+(side?-34:34)+"deg);")})).join(""),label(17,25,66,3.1,"J A R D I N  D U  S O I R",center+ink(b)),label(12,39,76,9.0,"Floraison",face(serif)+center+"font-style:italic;"),label(18,66,64,2.6,"EXPOSITION BOTANIQUE",center+small)].join(""));
  add("illumination","彩饰手抄本","Illuminated Folio",craft,"泥金 字母饰画 书页 纹饰","深靛蓝首字母框、朱红眉题与金色边饰区分章节、文题和正文。","人文专题、神话设定集、古籍导览",
    "将故事阅读器做成彩饰手抄本书页。羊皮纸色底上用靛青框和哑金枝叶包围首字母，节标题用朱红色，正文采用高可读性的深褐色衬线体。页边保留窄栏做章节索引，装饰只出现于开章，续页延续同一版心。","illumination","F0DEAC F9EFD2 392E27 953D36 2F4A65","paper","1px","2px","none",
    (bg,p,t,a,b)=>[box(6,9,88,82,"border:.35cqw double #9D782E;outline:.25cqw solid #9D782E;outline-offset:.8cqw;"),fill(10,21,28,50,b,"border:.8cqw double #D9B350;"),label(10,23,28,17,"L",face(serif)+center+ink("#E4BE60")),label(43,21,42,3.3,"Liber primus",face(serif)+ink(a)+"font-style:italic;"),label(43,33,48,6.8,"Folia",face(serif)),repeat(5,i=>fill(43,54+i*5,i===4?28:43,.65,t)),label(10,77,78,2.25,"✧     H O R A E   N O C T U R N A E     ✧",center+ink(a))].join(""));
  add("tessellation","八角星镶嵌","Eightfold Tessellation",craft,"连续纹样 几何 镶嵌 砖纹","将重复星形与中央留白并置，在几何纹样中嵌入清晰书签。","工艺展、材料样本库、手工课程",
    "为陶砖工艺展设计目录封面。用深群青、浅青灰和赭金重复铺出八角星与交错菱形，纹样的单位尺寸保持一致。中央断开纹样，嵌入奶白色展签和黑色衬线标题；分类页沿用一条窄纹饰边，避免纹样压住文字。","geometry","1B344A ECE2C9 1D3043 B28B46 679496","weave","0px","2px","none",
    (bg,p,t,a,b)=>[repeat(28,i=>{const x=(i%7)*16-6,y=Math.floor(i/7)*28-10;return fill(x,y,12,20.4,b,"transform:rotate(45deg);border:.45cqw solid "+a+";")+box(x,y,12,20.4,"border:.55cqw solid "+p+";");}),fill(19,33,62,35,p,"border:.6cqw double "+a+";"),label(20,38,60,7.2,"Star &amp; Clay",center+face(serif)),label(22,56,56,2,"T I L E   S T U D I E S",center+small)].join(""));
  add("memphis","孟菲斯积木","Memphis Playground",print,"后现代 撞色 叠层 游乐","碎石纹、弧形与斜条纹像彩色层板相互碰撞，保留一处干净标题区。","儿童工作坊、文创商店、派对邀请",
    "为创意市集做孟菲斯风格入口页。用蜜桃粉作底，叠放青蓝条纹圆、紫色阶梯和柠黄三角，几何物件只带短硬投影。摊位名称置于有边线的素色面板，活动时间用一条直排信息栏呈现，按钮有清楚的按压状态。","memphis","FFC6B5 FFE79A 252035 5D53A2 59AFBB","steps","2px","2px","3px 3px 0 currentColor",
    (bg,p,t,a,b)=>[fill(-3,47,44,58,p,"clip-path:polygon(49% 0,100% 100%,0 100%);"),circle(60,-20,52,"repeating-linear-gradient(-45deg,"+b+" 0 1.1cqw,"+t+" 1.1cqw 1.55cqw)"),fill(70,57,25,35,a,"clip-path:polygon(0 66%,34% 66%,34% 33%,67% 33%,67% 0,100% 0,100% 100%,0 100%);"),repeat(8,i=>fill(3+(i%4)*10,6+Math.floor(i/4)*13,4.8,2.8,t,"transform:rotate("+(i%2?25:-27)+"deg);")),fill(15,36,62,32,p,"transform:rotate(-4deg);border:.6cqw solid "+t+";box-shadow:1.6cqw 1.6cqw 0 "+t+";"),label(18,40,59,9.8,"PLAY SET",strong+"transform:rotate(-4deg);"),label(30,81,43,2.7,"WEEKEND MARKET",small)].join(""));
  add("optical","欧普波纹","Optical Interference",print,"欧普 错视 条纹 黑白","两个方向相反的偏心线场在界面交界处产生错视与空间感。","声艺展、装帧实验、电子乐封面",
    "为声音艺术节制作欧普封面。黑白偏心环纹切成两块，在中线处切换曲率，保持整个图案静止。底部预留纯白信息带，用两行短字放名称、日期和场地。按钮与正文都放在纯色区域；小屏减少环纹密度。","op","F2F0E8 FFFFF9 191919 583CBC ACA9A3","orbit","0px","1px","none",
    (bg,p,t,a)=>[fill(0,0,54,76,"repeating-radial-gradient(ellipse at 3% 92%,"+t+" 0 1.15cqw,"+p+" 1.25cqw 2.35cqw)"),fill(54,0,46,76,"repeating-radial-gradient(ellipse at 96% -14%,"+p+" 0 1.15cqw,"+t+" 1.25cqw 2.35cqw)"),label(4,80,73,7.4,"AFTER / IMAGE",strong),label(82,83,15,2.55,"SOUND<br>LAB 04",face(mono)+ink(a))].join(""));
  add("comic","波普漫画分镜","Pop Comic Panels",print,"网点 气泡 分镜 流行文化","手写感的语气词和可见网点共同营造印刷漫画的瞬间感。","漫画节、动画活动、新品预告",
    "把新品揭晓页面画成波普漫画分镜。使用黄底黑网点、桃红对话框和蓝色切角边栏，黑色粗描边保持统一。用一个爆炸形图框放短标题，再以白底字幕格承载时间与入口。窄屏按分镜顺序堆叠，细小正文放在无网点区域。","pop","F6C632 FFF7DC 231D29 E65675 457AB5","signal","4px","3px","3px 3px 0 currentColor",
    (bg,p,t,a,b)=>[fill(0,0,100,100,"radial-gradient("+t+" 16%,transparent 18%)","background-size:2.55cqw 2.55cqw;"),fill(72,0,30,100,b,"transform:skew(-11deg);border-left:1.1cqw solid "+t+";"),fill(9,10,67,62,t,"clip-path:polygon(0 32%,16% 29%,12% 5%,32% 16%,44% 0,51% 15%,74% 0,70% 22%,98% 14%,85% 39%,100% 54%,82% 60%,93% 86%,71% 77%,64% 100%,48% 82%,29% 97%,26% 78%,1% 88%,12% 60%);"),fill(13,15,59,52,a,"clip-path:polygon(0 32%,16% 29%,12% 5%,32% 16%,44% 0,51% 15%,74% 0,70% 22%,98% 14%,85% 39%,100% 54%,82% 60%,93% 86%,71% 77%,64% 100%,48% 82%,29% 97%,26% 78%,1% 88%,12% 60%);"),label(19,27,54,10.8,"POW!",strong+"font-style:italic;transform:rotate(-8deg);"),fill(6,73,81,18,p,"border:.7cqw solid "+t+";"),label(9,78,78,3.4,"NEXT ISSUE: SOUND IN COLOUR",small)].join(""));
  add("riso","双色孔版叠印","Two-Ink Risograph",print,"孔版 套印 颗粒 双专色","两种专色在交叠处生成第三种视觉色，微小偏移留下套版边缘。","独立刊物、印刷工作坊、艺术家小书",
    "为独立印刷展设计双色孔版封面。以暖白粗纸托住荧光桃和群青两层不透明色版，交叠处形成深紫，标题只偏移一条细边。用可见粗网点填充一处插图，展览详情采用稳定的单色小字。保留纸边和简洁的印厂落款。","riso","F4E9CF F9F2DD 31305C ED5875 3B55AC","paper","1px","1px","none",
    (bg,p,t,a,b)=>[label(5,7,90,2.85,"DUPLICATOR CLUB    /    ISSUE 06",small),circle(43,16,37,a),circle(60,29,32,b,"mix-blend-mode:multiply;"),fill(0,25,100,52,"radial-gradient("+bg+" 15%,transparent 19%)","background-size:1.08cqw 1.08cqw;opacity:.57;"),label(4.8,36,66,16.5,"over",strong+ink(a)),label(4,37,66,16.5,"over",strong+ink(b)+"mix-blend-mode:multiply;"),label(4,63,76,13.9,"print.",strong+ink(t)),label(73,87,24,2.7,"2 INKS",face(mono))].join(""));
  add("punk","复印朋克小志","Xerox Punk Zine",print,"撕纸 复印 拼贴 手作","倾斜纸片、锯齿撕口和复印噪点把活动名单拼成独立刊物封面。","地下演出、校园小志、快闪活动",
    "将演出海报拼成复印朋克小志。黑白纸片用不规则剪口和倾斜贴纸叠出主标题，酸黄胶带只标记演出日期。排期使用打字机风格单列清单，留出手写批注空间。操作按钮位于整齐实底上，确保场地与时间一眼可读。","punk","222224 F1EDE2 EFEADF EED945 969493","paper","0px","2px","3px 3px 0 #222224",
    (bg,p,t,a,b)=>[fill(54,-4,37,104,"repeating-linear-gradient(73deg,"+b+" 0 .24cqw,"+bg+" .24cqw .9cqw)","transform:rotate(10deg);"),fill(7,12,65,25,p,"transform:rotate(-5deg);clip-path:polygon(0 4%,95% 0,100% 86%,1% 100%,2% 67%);"),label(9,12,59,10.8,"STATIC",strong+ink(bg)+"transform:rotate(-5deg);"),fill(20,39,62,24,p,"transform:rotate(4deg);"),label(22,39,62,10.6,"NOISE",strong+ink(bg)+"transform:rotate(4deg);"),fill(7,68,56,15,a,"transform:rotate(-4deg);"),label(10,71,64,3.6,"FRI. 13 / 20:00",face(mono)+ink(bg)+"transform:rotate(-4deg);"),label(8,87,85,2.4,"BASEMENT SHOW    •    ALL AGES",face(mono))].join(""));
  add("letterpress","活字招贴","Letterpress Broadside",print,"活字 粗衬线 异字号 单色","极端字号差和印刷花线组成高密度但可循序阅读的招贴。","书店活动、剧团巡演、手工印坊",
    "为旧书市集排一张活字招贴。奶油色纸上以黑褐色印字，高低宽窄不同的粗衬线标题逐层放大，用双线花饰划开场地、品类和日期。每行自成一块，副标题保留呼吸间距，只在展期上使用砖红色第二版。","press","EAD8AE F8EAC7 392C22 9C4430 A68A61","type","0px","2px","none",
    (bg,p,t,a)=>[box(4,7,92,85,"border:.55cqw double "+t+";"),label(8,12,84,3,"★     THE  SATURDAY     ★",center+small+face(serif)),label(7,19,86,13.3,"BOOK FAIR",center+face(serif)+strong+"transform:scaleX(.94);"),fill(9,47,82,1,t),label(10,51,80,6.7,"PRINTS &amp; EPHEMERA",center+face(serif)+"font-weight:900;letter-spacing:-.065em;"),fill(9,68,82,.7,t),label(10,74,80,4.4,"12 OCT  •  MARKET HALL",center+face(serif)+ink(a)+"font-weight:bold;")].join(""));
  add("woodblock","木版套色游记","Woodblock Travel Print",picture,"浮世绘 平涂 版画 游记","远山平面剪影和弧形水纹平行套色，纵向题签压住大片天空。","城市游记、季节专题、旅行手册",
    "为滨海游记做木版套色风格封面。杏黄天空、靛蓝水面和纸白浪线控制在少数色版内，远山以硬边轮廓层层交叠。页角设窄长题签与朱色小印，游记章节从画面下缘进入。留出安静天空承载题名，正文页只沿用细水纹。","woodblock","F0D49B F9ECCA 263F50 B94A37 3E7587","weave","0px","1px","none",
    (bg,p,t,a,b)=>[circle(65,12,13,a),fill(0,24,100,54,b,"clip-path:polygon(0 80%,15% 58%,28% 75%,52% 15%,63% 49%,76% 31%,100% 72%,100% 100%,0 100%);"),fill(0,53,100,48,t),repeat(11,i=>ring(-14+(i%6)*22,59+Math.floor(i/6)*19,29,55,p,.45)),fill(8,6,12,59,p,"border:.42cqw solid "+t+";"),label(10,9,8,5.3,"潮<br>見<br>帖",center+face(serif)+"line-height:1.12;"),fill(21,48,4,9,a),label(65,84,34,2.25,"COASTAL  DIARY",ink(p)+small)].join(""));
  add("landscape","水墨山水长卷","Ink Landscape Scroll",picture,"水墨 留白 手卷 国风","浅远山与浓墨近岸分开距离，印章和竖排题签留在画幅空处。","山水旅行、非遗专题、诗文阅读",
    "将山水专题做成逐段展开的手卷。宣纸色底保留宽阔水面，远山以淡墨层描，近岸叠一层浓墨，标题竖排并配一方朱印。用景物的前后关系分章节，进入文章后转成横排阅读；手机纵向滑动时仍按原有游览顺序呈现。","scroll","ECE8DD F8F5E9 393F3B A44239 A5ADA3","paper","1px","1px","none",
    (bg,p,t,a,b)=>[fill(0,29,100,45,"linear-gradient(180deg,#A3AEA5,#D5D6C9)","clip-path:polygon(0 60%,12% 46%,23% 63%,38% 11%,47% 50%,54% 33%,65% 64%,74% 40%,88% 63%,100% 47%,100% 100%,0 100%);"),fill(0,46,100,35,"linear-gradient(180deg,#73847D,#BFCCC2)","clip-path:polygon(0 61%,10% 54%,22% 72%,34% 40%,41% 64%,50% 26%,67% 70%,78% 48%,94% 66%,100% 51%,100% 100%,0 100%);"),fill(0,71,89,26,t,"clip-path:polygon(0 8%,9% 17%,15% 39%,25% 46%,35% 68%,49% 65%,63% 82%,84% 84%,96% 91%,65% 100%,0 100%);"),label(74,9,12,5.5,"山<br>行<br>記",center+face(serif)+"line-height:1.04;"),label(88,10,6,1.8,"卷<br>之<br>二",center+face(serif)+"line-height:1.3;"),fill(86,28,4.5,8,a),repeat(3,i=>fill(51+i*6,84+i*2.5,6,.4,b))].join(""));
  add("cyanotype","蓝晒标本","Cyanotype Herbarium",picture,"蓝晒 标本 胶片 植物学","单色底上靠浅色剪影辨识标本，细小目录号给图像一个阅读尺度。","标本数据库、博物课、自然观察日志",
    "为藻类标本图册设计蓝晒索引页。深普鲁士蓝底上生成一株浅色接触印相轮廓，让分枝与叶片的细节成为视觉中心。左侧用小号记录采集编号与地点，底部以衬线斜体写学名，照片边缘保留细纸白框，目录页延续编号。","cyan","163D71 204E81 F1ECDC 92BACA 7092A7","paper","0px","1px","none",
    (bg,p,t,a,b)=>[box(4,6,92,87,"border:.35cqw solid "+a+";"),fill(70,9,.7,67,t,"transform:rotate(12deg);"),repeat(15,i=>{const y=13+i*3.75,x=73-i*.49;return fill(x-(i%2?9:0),y,10,4.6,i%3?t:a,"border-radius:100% 0 100% 8%;transform:rotate("+(i%2?30:-52)+"deg);");}),label(9,13,40,2.45,"HERBARIUM<br>PLATE  XIV",face(mono)+"line-height:1.4;"),label(8,56,53,5.5,"Algae",face(serif)+"font-style:italic;"),label(9,73,77,2.45,"INTERTIDAL COLLECTION",small+ink(a))].join(""));
  add("parks","公共旅行海报","Park Service Broadside",picture,"WPA 户外 平面风景 旅行","大色面叠出峡谷的纵深，醒目的地名与沿底排列的说明形成海报尺度。","公园导览、徒步路线、目的地专题",
    "为峡谷步道设计公共旅行海报式的导览首页。限定砂黄、铁锈橙、砖红和深紫四档色面，用平顶岩壁和近景剪影呈现距离。地名用宽大的醒目字放在天空，开放时间与步道入口沿画面下缘并排，手机端折成两行。","wpa","E8C581 F4DBA8 382E3F A94C38 C77C4A","steps","0px","1px","none",
    (bg,p,t,a,b)=>[circle(74,11,12,p),label(5,8,90,8.5,"CANYON",strong+"letter-spacing:.025em;"),fill(0,30,100,63,b,"clip-path:polygon(0 13%,17% 13%,21% 35%,35% 35%,39% 61%,51% 59%,57% 29%,77% 29%,82% 8%,100% 8%,100% 100%,0 100%);"),fill(0,45,100,53,a,"clip-path:polygon(0 0,17% 3%,20% 29%,37% 30%,45% 67%,57% 64%,64% 29%,82% 31%,86% 7%,100% 4%,100% 100%,0 100%);"),fill(0,61,100,42,t,"clip-path:polygon(0 0,13% 0,19% 41%,34% 42%,45% 68%,62% 66%,70% 44%,86% 41%,92% 4%,100% 5%,100% 100%,0 100%);"),label(6,88,86,2.9,"SOUTH RIDGE    /    WALKING TRAIL",small+ink(p))].join(""));
  add("quilt","条带拼布","Strip-Pieced Quilt",craft,"拼布 纺织 条带 不规则","用变宽的直条围住偏心色芯，接缝成为纹理，也区分相邻模块。","纺织目录、社区故事、手工课程",
    "为织物工作室制作拼布馆藏封面，用胭脂红、姜黄、牛仔蓝与米白窄条围绕几个偏心方块。每块布纹方向略有不同，接缝处保留细线；用一片较大的素布承载标题和档案号，详情页让纹样缩成边饰，便于阅读工艺信息。","quilt","DDC69E F1E0BD 2B3446 A84B4D E6AE4E","weave","0px","1px","none",
    (bg,p,t,a,b)=>[repeat(6,i=>{const x=(i%3)*33.4,y=Math.floor(i/3)*50,cols=[t,a,b,p];return repeat(5,k=>fill(x+k*2.7,y+k*3.6,33.6-k*4.6,50-k*7.3,cols[(k+i)%4],"border:.17cqw dashed rgba(40,27,39,.42);"));}),fill(10,36,80,29,p,"border:.55cqw dashed "+a+";transform:rotate(-2deg);"),label(11,41,78,7.2,"PIECE WORK",center+strong+"transform:rotate(-2deg);")].join(""));
  add("isotype","等量图符统计","Isotype Pictograms",info,"统计 图符 重复 比较","用固定单位重复同一个小图符，行长和数量共同表达差异。","科普图解、公共报告、教育工具",
    "为城市出行报告绘制等量图符信息页。一个圆轮自行车符号代表十次出行，每行以同样大小的符号从左向右累加。日期贴齐左边，精确数字贴齐右边，图例写出单位。仅给选中行换色，换到手机时仍保留图例和数值。","iso","F0E6D2 F8EFDD 262C34 B74733 4F7184","grid","0px","1px","none",
    (bg,p,t,a,b)=>{const bike=(x,y,c)=>ring(x,y+5,2.7,4.59,c,.35)+ring(x+3.6,y+5,2.7,4.59,c,.35)+fill(x+1.2,y+2.3,3.6,4.8,c,"clip-path:polygon(0 100%,35% 0,80% 0,100% 100%,65% 100%,62% 37%,45% 37%,25% 100%);")+fill(x+4.1,y+1.6,1.2,5.7,c,"transform:rotate(-20deg);");return [label(6,9,88,7.3,"CITY IN MOTION",strong),label(6,26,90,2.3,"BICYCLE TRIPS  /  WEEKLY COUNT",small),repeat(3,i=>{const n=[5,7,4][i],y=37+i*15;return label(6,y+2,15,3.1,["MON","WED","FRI"][i],face(mono))+repeat(n,j=>bike(23+j*8,y,i===1?a:b))+label(84,y+2,12,3.5,String(n*10),strong);}),fill(6,84,87,.6,t),label(6,89,88,2.4,"EACH BICYCLE = 10 TRIPS",small)].join("");});
  add("mission","航天任务手册","Orbital Mission Manual",info,"航天 手册 轨道 技术出版","把轨道示意、任务编号与飞行阶段排成航天出版物的封面。","天文课程、项目发布、探索型产品",
    "为天文课程设计任务手册式首页。用暖白面、朱橙色任务号和深蓝轨道线设计一枚原创任务图示。项目名与发射窗口分级排列，时间和阶段以等宽数字书写。图形不抢操作入口，详细说明沿着底部信息带进入。","nasa","EFEADF F8F5ED 192739 DE592F 53718B","orbit","0px","1px","none",
    (bg,p,t,a,b)=>[fill(5,7,90,1,t),label(5,13,89,2.7,"ORBITAL RESEARCH DIVISION",small),ring(58,22,33,54,t,.5,"transform:rotate(-26deg);"),ring(51,32,45,30,b,.52,"transform:rotate(-31deg);"),circle(72,42,8,a),circle(87,24,2,t),label(4,31,47,15.3,"O/7",strong+ink(a)),label(6,66,48,4.4,"LUNAR TRANSIT",strong),fill(5,82,90,.65,t),label(5,87,89,2.25,"FLIGHT NOTES       /       MISSION SERIES 07",face(mono))].join(""));
  add("scope","示波器面板","Oscilloscope Panel",info,"仪器 暗色 波形 旋钮","内凹屏幕、标尺和旋钮将读数与控制集中在一张仪器面板上。","音频工具、传感器监测、交互教学",
    "为声波实验器设计实体仪器面板。炭灰外壳嵌一块深褐测量屏，琥珀色曲线按刻度通过网格，右侧只保留增益与时基两枚旋钮。数值与单位成对显示，重点读数提高亮度。仪器纹理局限在外壳，波形图配可读的文字值。","osc","292C32 15191A F1E7CA E8AA52 9AA7A5","signal","8px","2px","inset 0 1px 3px #0005",
    (bg,p,t,a,b)=>[label(5,7,85,3.0,"FIELD OSCILLOSCOPE",small),fill(5,20,68,64,p,"border:.8cqw solid #555B5D;border-radius:2.3cqw;"),fill(7,22,64,59,"linear-gradient(90deg,#36413E .19cqw,transparent .2cqw),linear-gradient(#36413E .19cqw,transparent .2cqw)","background-size:6.4cqw 6.4cqw;"),repeat(48,i=>{const cy=50+13*Math.sin(i*.28),next=50+13*Math.sin((i+1)*.28);const dx=1.28,dy=(next-cy)/1.7;return fill(8+i*dx,cy,Math.sqrt(dx*dx+dy*dy)+.16,.75,a,"transform-origin:left center;transform:rotate("+Math.atan2(dy,dx)*180/Math.PI+"deg);");}),repeat(2,i=>circle(80,24+i*30,10,"radial-gradient(circle at 37% 32%,#828988,#414747 57%,#191D20 60%)","border:.4cqw solid "+b+";")+fill(84.9,26+i*30,.53,5.5,t,"transform:rotate(16deg);")+label(75,43+i*30,21,2.03,i?"TIME / DIV":"GAIN",center+face(mono))),label(7,88,86,2.45,"CH 1     440 Hz       2.0 V / DIV",face(mono)+ink(a))].join(""));
  add("transit","线路图导览","Transit Diagram",info,"地铁 路线 节点 换乘","用折线、圆站点和换乘环描绘路径，把真实距离让位给关系。","博物馆导览、课程路径、流程说明",
    "把展馆导览画成交通线路示意图。使用水平线和四十五度折线，以两种色相区分主题线路。普通节点用小圆点，交叉处放双环并写出换乘名称。各站保持足够标注间距；手机端补充按线路排列的站名，便于直接选择。","tube","F2EDE1 FBF8F1 25293A BB3C4B 3678A2","signal","99px","2px","none",
    (bg,p,t,a,b)=>{const seg=(x,y,dx,dy,c)=>fill(x,y,Math.hypot(dx,dy/1.7),2.25,c,"transform-origin:left center;transform:rotate("+Math.atan2(dy/1.7,dx)*180/Math.PI+"deg);");const station=(x,y)=>circle(x-1.4,y-1.1,2.8,p,"border:.5cqw solid "+t+";");return [label(5,7,90,4.8,"MUSEUM LINE",strong),seg(7,60,26,0,a),seg(33,60,12,-20.4,a),seg(45,39.6,43,0,a),seg(16,28,12,20.4,b),seg(28,48.4,10,0,b),seg(38,48.4,16,27.2,b),seg(54,75.6,37,0,b),[[12,60],[23,60],[33,60],[48,39.6],[67,39.6],[85,39.6],[19,33.1],[54,75.6],[71,75.6],[88,75.6]].map(p=>station(...p)).join(""),circle(38.1,47,4.3,p,"border:.65cqw double "+t+";"),label(10,67,25,2.25,"Entrance",face(mono)),label(61,29,31,2.25,"Print Room",face(mono)),label(62,82,33,2.25,"Sculpture Hall",face(mono))].join("");});
  add("desktop","单色像素桌面","Monochrome Desktop",ui,"复古计算机 位图 窗口 文件夹","棋盘桌面、单色图标和条纹标题栏模拟低分辨率图形界面。","数字档案、个人作品集、游戏菜单",
    "将个人作品集做成早期单色图形桌面。背景用细小棋盘网，作品以阶梯轮廓的文件图标表示，打开后在黑边白底窗口呈现。窗口标题栏采用水平细纹，正文保持现代字号。提供可见文件名与返回入口，手机端以单一窗口为主。","mac","E3E1D3 F7F5E9 242723 535951 B3B6A9","grid","1px","2px","3px 3px 0 #242723",
    (bg,p,t,a,b)=>[fill(0,0,100,100,"repeating-conic-gradient("+b+" 0 25%,"+bg+" 0 50%)","background-size:1cqw 1cqw;"),fill(0,0,100,11,p,"border-bottom:.45cqw solid "+t+";"),label(4,2,91,3.0,"File    Edit    View    Special",face(mono)),fill(10,20,77,63,p,"border:.65cqw solid "+t+";box-shadow:1.3cqw 1.3cqw 0 "+t+";"),fill(11,22,75,11,"repeating-linear-gradient(0deg,"+p+" 0 .5cqw,"+t+" .5cqw .77cqw)","border-bottom:.35cqw solid "+t+";"),fill(29,22,40,10,p),label(29,23,40,2.9,"Archive",face(mono)+center+"font-weight:bold;"),repeat(3,i=>fill(17+i*22,44,10,17,t,"clip-path:polygon(0 0,72% 0,100% 28%,100% 100%,0 100%);")+fill(17.7+i*22,45.2,8.6,14.7,p,"clip-path:polygon(0 0,69% 0,100% 30%,100% 100%,0 100%);")+label(12+i*22,66,20,2.5,["Field","Notes","Index"][i],face(mono)+center))].join(""));
  add("glass","磨砂玻璃浮层","Frosted Glass Panel",ui,"半透明 模糊 分层 渐变","半透明面板横跨饱和色团，以边缘光和玻璃内侧的柔化体现前后层次。","音乐播放器、创作工具、媒体控制区",
    "为音乐播放界面做一层磨砂玻璃控制面。背景由蓝紫与珊瑚色光团交叠，浮层使用中等透明度、细亮边和柔和阴影。曲名保持实色高对比，给进度条和播放按钮稳定的底面；当背景模糊不可用时，用半透明深色底承接文字。","fluent stitch","24243C 423F5F F9F1FF CB99EF F2A393","orbit","22px","1px","0 8px 24px #21193538",
    (bg,p,t,a,b)=>[fill(0,0,100,100,"radial-gradient(ellipse at 76% 11%,#F5B59D 0%,transparent 49%),radial-gradient(ellipse at 32% 90%,#9876D2 0%,transparent 61%),linear-gradient(120deg,#34446D,#A36C8C)"),circle(16,4,37,"linear-gradient(135deg,#BEB8F9,#525FA1)"),circle(70,47,38,"linear-gradient(145deg,#F3AE9B,#845D8A)"),fill(12,17,75,68,"rgba(36,30,67,.49)","border:.35cqw solid rgba(255,255,255,.64);border-radius:4.5cqw;backdrop-filter:blur(2cqw);box-shadow:0 2cqw 4cqw #34254455;"),label(18,28,60,2.5,"NOW PLAYING",small),label(18,40,67,7.1,"Afterglow",strong),fill(18,67,48,1.15,"#E8DCF088","border-radius:4cqw;"),fill(18,67,31,1.15,t,"border-radius:4cqw;"),circle(72,53,9,t),fill(75.5,57.5,3.1,5.5,p,"clip-path:polygon(0 0,100% 50%,0 100%);")].join(""));
  add("tonal","调性柔形界面","Tonal Material",ui,"Material 同色阶 圆角 容器","通过背景、表面和强调色角色组织控件，尺寸差让主操作更突出。","习惯打卡、学习应用、日程管理",
    "为每日练习应用设计调性柔和的 Material 风格面板。用浅薰衣草色作背景，同色系深浅容器区分练习内容和附注。一个宽圆角按钮承接主操作，进度只强调已完成部分。为按下、选中和失焦状态指定独立角色，并在按钮旁保留可读标签。","material firebase","EFEBF7 DED7EC 272436 654A87 A88FC2","arch","24px","1px","none",
    (bg,p,t,a,b)=>[label(6,8,86,2.45,"MONDAY PRACTICE",small),label(6,18,88,7.8,"Daily studio",strong),fill(5,40,54,48,p,"border-radius:4cqw;"),label(9,47,48,2.65,"FOCUS SESSION",small),label(9,57,47,6.1,"12 min",strong),fill(63,40,31,48,"#D8C6EC","border-radius:5cqw 1cqw 5cqw 1cqw;"),circle(69,46,17,"conic-gradient("+a+" 0 68%,"+bg+" 68% 100%)"),circle(71.2,49.8,12.6,"#D8C6EC"),fill(9,74,30,9,a,"border-radius:8cqw;"),label(9,75.4,30,2.75,"Start  →",center+ink("#FFFFFF"))].join(""));
  add("civic","公共服务表单","Public Service Form",ui,"公共服务 可读性 表单 流程","页首公共服务栏、直白问题与单一操作组成安静的任务页。","办事流程、预约申请、信息登记",
    "为社区预约制作公共服务表单。以白底、深色正文和明确的标题字号建立层级，首屏只提出当前问题。选项使用可辨的单选轮廓与文字标签，解释紧跟问题，主按钮写出下一步动作。为焦点、已选和错误状态同时提供形状或文案线索。","gov firebase","FAF9F3 FFFFFF 242525 245283 EFC550","grid","2px","2px","none",
    (bg,p,t,a,b)=>[fill(0,0,100,15,t),label(6,4,85,3.1,"CIVIC SERVICES",small+ink(p)),fill(0,15,100,1.5,a),label(7,23,85,2.4,"Step 2 of 4",ink("#53575A")),label(7,32,89,6.7,"Choose a time",strong),repeat(2,i=>ring(8,51+i*13,4,6.8,t,.43)+label(15,51.6+i*13,65,3.15,["Morning, 09–12","Afternoon, 13–16"][i])),circle(9,52.7,2,t),fill(7,80,36,13,a),label(10,83,33,2.9,"Continue  →",ink(p)+"font-weight:bold;")].join(""));
  add("carbon","企业数据控制台","Productive Data Console",ui,"仪表盘 数据表 企业 密度","中性层级、小面积高饱和操作色和紧凑数表围绕同一工作任务。","企业后台、库存监控、数据运维",
    "为作业监控台制作克制的企业数据界面。用深灰侧栏、白色工作区和浅灰交替表行划分层级，钴蓝标识主操作与选中项。数字和时间用对齐的等宽字，状态由符号和文本共同表示。窄屏保留任务名与状态，其余字段折入详情。","carbon stitch","F3F3F3 FFFFFF 202125 1859C9 69717A","grid","0px","1px","none",
    (bg,p,t,a,b)=>[fill(0,0,14,100,t),repeat(4,i=>fill(4,16+i*16,6,1.2,i===0?"#82B2FF":"#C1C5CA")),label(19,9,68,6.3,"Job monitor",strong),fill(19,26,71,1,"#B8BCC2"),fill(19,33,72,12,"#D8DADD"),label(22,37,38,2.35,"TASK",small),label(65,37,21,2.35,"STATE",small),repeat(3,i=>fill(19,45+i*12,72,12,i%2?bg:p)+label(22,48+i*12,40,2.65,["Render 01","Index 04","Batch 12"][i],face(mono))+label(65,48+i*12,24,2.45,["●  Active","✓  Done","◷  Queue"][i],ink(i===0?a:t))),fill(19,85,26,9,a),label(21,87,25,2.2,"View jobs  →",ink(p))].join(""));
  const treatments = {
    bauhaus:"用无纹理的圆、三角和矩形构成图形词汇，让元素间的切碰关系产生张力。",
    stijl:"让直角面由连续实线围合，边界兼作分隔与识别标志。",
    swiss:"以裁切的几何弧线和精确线宽表现节奏，保持图形边缘清晰。",
    diagonal:"让实心斜带与圆面相切，方向性来自切角与斜向动势。",
    deco:"用阶梯、扇贝状放射纹和成组细线描出门楣般的装饰轮廓。",
    nouveau:"用细长藤蔓、弧叶和鞭线状笔触形成连贯的植物边饰。",
    illumination:"以描边花叶、纹章式框饰和少量箔面质感刻画章节标识。",
    tessellation:"以方形与旋转方形交错生成八角星，让重复纹样可无缝延伸。",
    memphis:"将斜条纹、圆片与阶梯块像层板一样拼搭，局部使用短硬投影。",
    optical:"以等宽静态条纹和偏心圆弧产生错视，减小边部纹样密度。",
    comic:"在局部使用可见印刷网点、厚描边、爆炸形和字幕格。",
    riso:"模拟独立色版的微量套印偏差、半色调网点和局部叠印。",
    punk:"用参差剪口、复印颗粒、胶带痕和手撕纸片营造自制刊物质感。",
    letterpress:"让细花线、双线边框与轻微纸纹保留活字印刷物的压印感。",
    woodblock:"让线版轮廓与平涂色面呼应，加入分层山形和连续弧形水纹。",
    landscape:"用虚实相间的山形、湿笔边缘、印章和疏朗水面表现笔墨质地。",
    cyanotype:"将浅色标本轮廓处理成接触印相，保留分枝细节和纸边曝光痕。",
    parks:"以少数硬边剪影分隔不同景深，轮廓概括到仍可远距离辨识。",
    quilt:"把宽窄相间的布条围绕偏心色芯拼接，用细缝线提示织物方向。",
    isotype:"让同一图符以恒定大小重复计数，并以文字标明每个图符的单位。",
    mission:"用轨道弧、定位点、细刻度和任务编号呈现技术出版物的图解质感。",
    scope:"绘制内凹屏框、刻度线、旋钮和一条连续信号轨迹，保留测量单位。",
    transit:"以折线、实心站点和双环换乘标记压缩真实距离，突出路径连接。",
    desktop:"以像素阶梯边、棋盘纹、水平标题纹和硬边窗口表达早期图形桌面的材质。",
    glass:"在透色表面加入背景模糊、单层边缘高光和柔和阴影，文字保持实体质感。",
    tonal:"用连续圆角、同族曲线与形状变化表明控件之间的亲缘和状态。",
    civic:"用清晰的选项轮廓、可辨焦点框和文字状态标记增强操作辨识度。",
    carbon:"通过细分隔线、克制的表面差异与状态图符支持密集信息扫描。"
  };
  collection.forEach(item => { item.treatment=treatments[item.id.slice(2)]; });
  window.ATLAS_STYLES=collection;
})();
