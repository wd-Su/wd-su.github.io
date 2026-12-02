/* Offline specimens. The render helpers generate plain HTML once, when this file loads. */
(() => {
  'use strict';

  const refs = {
    cover: ['Every Layout · The Cover', 'https://every-layout.dev/layouts/cover/'],
    switcher: ['Every Layout · The Switcher', 'https://every-layout.dev/layouts/switcher/'],
    reel: ['Every Layout · The Reel', 'https://every-layout.dev/layouts/reel/'],
    card: ['USWDS · Card', 'https://designsystem.digital.gov/components/card/'],
    split: ['Apple HIG · Split views', 'https://developer.apple.com/design/human-interface-guidelines/split-views'],
    docs: ['USWDS · Documentation page', 'https://designsystem.digital.gov/templates/documentation-page/'],
    outline: ['USWDS · In-page navigation', 'https://designsystem.digital.gov/components/in-page-navigation/'],
    collect: ['USWDS · Collection', 'https://designsystem.digital.gov/components/collection/'],
    kanban: ['Atlassian · Kanban boards', 'https://www.atlassian.com/agile/kanban/boards/'],
    table: ['Carbon · Data table', 'https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines'],
    grid: ['IBM Carbon · 2x Grid', 'https://www.carbondesignsystem.com/building-blocks/foundations/2x-grid/overview'],
    multi: ['W3C · Multi-column layout', 'https://www.w3.org/Style/CSS/multi-column.html'],
    question: ['GOV.UK · Question pages', 'https://design-system.service.gov.uk/patterns/question-pages/'],
    month: ['FullCalendar · Month View', 'https://fullcalendar.io/docs/month-view'],
    map: ['USGS · topoView 帮助', 'https://ngmdb.usgs.gov/topoview/help/'],
    sticky: ['The Pudding · Sticky scrollytelling', 'https://pudding.cool/process/scrollytelling-sticky/'],
    process: ['USWDS · Process list', 'https://designsystem.digital.gov/components/process-list/'],
    masonry: ['Masonry · Cascading grid layout', 'https://masonry.desandro.com/index.html'],
    filter: ['英国司法部 · Filter', 'https://design-patterns.service.justice.gov.uk/components/filter/'],
    editor: ['Blender Manual · Workspaces', 'https://docs.blender.org/manual/en/latest/interface/window_system/workspaces.html'],
    roadmap: ['GitHub Docs · About Projects', 'https://docs.github.com/en/issues/planning-and-tracking-with-projects/learning-about-projects/about-projects'],
    chinese: ['W3C · 中文排版需求', 'https://www.w3.org/TR/clreq/'],
    measure: ['USWDS · Measure', 'https://designsystem.digital.gov/design-tokens/typesetting/measure/'],
    inline: ['W3C · CSS Inline Layout', 'https://www.w3.org/TR/css-inline-3/'],
    ruby: ['W3C · CSS Ruby Annotation', 'https://www.w3.org/TR/css-ruby-1/'],
    tufte: ['Tufte CSS · Sidenotes', 'https://edwardtufte.github.io/tufte-css/'],
    quote: ['Matthew Butterick · Block quotations', 'https://practicaltypography.com/block-quotations.html'],
    num: ['MDN · font-variant-numeric', 'https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-variant-numeric'],
    scale: ['IBM Design Language · Type scale', 'https://www.ibm.com/design/language/typography/type-scale/'],
    roles: ['Material Web · Typography', 'https://material-web.dev/theming/typography/'],
    formal: ['Letterform Archive · Toward a New Typography', 'https://exhibitions.letterformarchive.org/bauhaus/exhibit/toward-a-new-typography'],
    concrete: ['MoMA · Dieter Roth: The Concrete', 'https://www.moma.org/interactives/exhibitions/2013/dieter_roth/category_works/concrete/'],
    fonts: ['W3C · CSS Fonts', 'https://www.w3.org/TR/css-fonts-4/']
  };

  const source = (key, note) => ({ name: refs[key][0], url: refs[key][1], note });
  const bg = 'var(--bg, #f5efe5)', surface = 'var(--surface, #fffaf1)', ink = 'var(--ink, #252330)';
  const accent = 'var(--accent, #b54c38)', aux = 'var(--aux, #aab8cf)';
  const rim = 'var(--line, 1px) solid color-mix(in srgb,' + ink + ' 27%,transparent)';
  const display = 'font-family:var(--display,Georgia,serif);font-weight:var(--display-weight,700);letter-spacing:var(--tracking,0em);';
  const body = 'font-family:var(--body,system-ui,sans-serif);';
  const box = (css, html = '') => '<div style="box-sizing:border-box;min-width:0;' + css + '">' + html + '</div>';
  const word = (css, html) => '<span style="box-sizing:border-box;' + css + '">' + html + '</span>';
  const small = (s, css = '') => box(body + 'font-size:2.2cqw;line-height:1.36;' + css, s);
  const label = (s, css = '') => box(body + 'font-size:1.85cqw;font-weight:650;line-height:1.25;letter-spacing:.08em;' + css, s);
  const title = (s, n = 6, css = '') => box(display + 'font-size:' + n + 'cqw;line-height:1.12;' + css, s);
  const tile = (css, html) => box('background:' + surface + ';border:' + rim + ';border-radius:var(--radius,0px);box-shadow:var(--shadow,none);padding:2.4cqw;' + css, html);
  const grid = (cols, gap, html, css = '') => box('display:grid;grid-template-columns:' + cols + ';gap:' + gap + 'cqw;' + css, html);
  const hrow = (left, right, css = '') => box('display:flex;justify-content:space-between;align-items:center;gap:1.7cqw;' + css, left + right);
  const kicker = (left, right) => hrow(label(left), label(right), 'padding-bottom:1.8cqw;border-bottom:' + rim + ';margin-bottom:3cqw;');
  const frame = (css, html, theme = '') => box('container-type:inline-size;width:100%;height:100%;position:relative;overflow:hidden;' + theme,
    box('width:100%;height:100%;position:relative;overflow:hidden;padding:4cqw;background:' + bg + ';color:' + ink + ';' + body +
      'font-size:2.4cqw;font-weight:400;letter-spacing:normal;line-height:1.38;text-align:left;text-transform:none;' + css, html));
  const rule = (size = 100, color = ink, h = .23) => box('height:' + h + 'cqw;width:' + size + '%;background:' + color + ';opacity:.75;');
  const chip = s => word('display:inline-block;background:' + surface + ';color:' + ink + ';border:' + rim + ';border-radius:var(--radius,0px);padding:.55cqw 1.3cqw;font-size:1.8cqw;line-height:1.3;', s);
  const captions = (a, b) => hrow(label(a), label(b), 'margin-top:1.2cqw;');
  const bar = (w, y = 1) => box('width:' + w + '%;height:' + y + 'cqw;background:' + accent + ';border-radius:var(--radius,0px);');
  const list = arr => arr.map((x, i) => small(x, 'border-top:' + rim + ';padding:1.1cqw 0;' + (i === 0 ? 'font-weight:700;' : ''))).join('');
  const blob = (css) => box('position:absolute;' + css);
  // Small original prints used as the visual content in the wireframes.
  function print(kind, height, css = '') {
    const fields = [
      [aux, blob('left:12%;bottom:0;width:32%;height:78%;border-radius:100cqw 100cqw 0 0;background:' + ink + ';') +
        blob('width:37%;height:46%;right:8%;top:8%;background:' + surface + ';border-radius:50%;') + blob('width:48%;height:18%;right:0;bottom:12%;background:' + accent + ';')],
      [surface, blob('inset:0;background:repeating-linear-gradient(125deg,transparent 0 1.7cqw,' + ink + ' 1.8cqw 2.1cqw);') +
        blob('width:42%;height:90%;bottom:-20%;left:29%;background:' + accent + ';border-radius:50%;transform:rotate(25deg);')],
      [accent, blob('width:70%;height:120%;left:-15%;top:24%;border-radius:50%;background:' + ink + ';') +
        blob('width:58%;height:80%;right:-4%;top:-19%;border-radius:50%;background:' + aux + ';') + blob('inset:59% 9% 12% 44%;background:' + surface + ';transform:rotate(-18deg);')],
      [ink, blob('left:10%;bottom:12%;width:81%;height:65%;background:repeating-linear-gradient(90deg,' + aux + ' 0 .8cqw, transparent .8cqw 2.3cqw);transform:skewY(-13deg);') +
        blob('top:10%;left:13%;width:25%;aspect-ratio:1;background:' + accent + ';border-radius:100%;')],
      [surface, blob('width:72%;height:86%;right:5%;bottom:0;border-radius:100cqw 100cqw 0 0;background:repeating-radial-gradient(ellipse at 50% 100%,' + aux + ' 0 2cqw,' + ink + ' 2.1cqw 2.6cqw);') +
        blob('width:18%;height:72%;left:9%;top:0;background:' + accent + ';')]
    ];
    const [paint, shapes] = fields[kind % fields.length];
    return box('position:relative;overflow:hidden;height:' + height + ';background:' + paint + ';border-radius:var(--radius,0px);' + css, shapes);
  }

  const layouts = [];
  function layout(id, name, en, group, tags, description, use, prompt, key, note, preview) {
    layouts.push({ id:'l-' + id, name, en, group, tags:tags.split(' '), description, use, prompt, sources:[source(key,note)], preview });
  }

  layout('split-hero','左右对开首屏','Split hero','叙事与展示','双栏 首屏 品牌 响应式','文案与主视觉各占一侧，两个内容块在同一基线上起步。','作品首发、品牌项目、课程介绍','将首屏分成约四成五宽的文字区与五成五宽的作品区。文字从刊名、两行标题到一个主行动纵向展开。让图像边缘与标题区域对齐。窄屏先读标题与行动，再看完整主图。','switcher','参考双栏在可用空间不足时自动叠放的模式，调整成作品首发页。',
    frame('display:grid;grid-template-columns:45% 55%;padding:0;',
      box('padding:4.5cqw 2.5cqw 4.5cqw 4.5cqw;display:flex;flex-direction:column;justify-content:space-between;',label('空间研究所 / FORMA') + title('有形<br>之物',10.8) + small('陶、纸与光的交界。') + label('查看展览　↗'))+
      box('padding:2cqw 2cqw 2cqw 0;', print(0,'100%'))));

  layout('cover','全幅封面','Full-bleed cover','叙事与展示','封面 沉浸 作品集 首屏','主视觉充满视窗，标题与上下两条信息带在其上定位。','电影发布、专辑封面、展览入口','让首屏的作品占满可视区域。把片名置于视觉空白处，上缘只留发行方，下缘只留日期和入口。文字背后保留稳定底色或遮罩，缩到手机时把主体与片名一道移入安全区域。','cover','参考以中央主体和上下内容锚点构成纵向封面的布局。',
    frame('padding:0;',print(3,'100%')+
      box('position:absolute;inset:0;padding:4.5cqw;display:flex;flex-direction:column;justify-content:space-between;color:'+surface+';',label('映像社　/　SCREENINGS') +
      box('align-self:flex-end;background:'+ink+';padding:1.8cqw 2.8cqw;',title('夜航日志',8.5)) +
      hrow(label('冬季放映　12.21'),label('进入影厅　↗')))));

  layout('gallery','等宽作品网格','Gallery grid','集合与检索','卡片 作品集 网格 扫读','每件作品获得相同画幅与题签位置，便于平行浏览。','摄影集、设计作品库、素材目录','把同级作品放进三列等宽网格。所有缩略图保持相同画幅，图下第一行写名称，第二行写媒介。统一沟槽和图注基线，按容器宽度减为两列或一列。','card','参考同级内容卡片的结构，采用统一图幅与对齐的题签。',
    frame('',kicker('小型印刷收藏','PRINTS / 03') + title('纸上构成',5.8,'margin-bottom:3cqw;') +
      grid('repeat(3,minmax(0,1fr))',2,[0,1,3].map((n,i)=>print(n,'23cqw')+small(['正午的门','斜切面','回声线路'][i],'font-weight:700;margin-top:1cqw;')+label(['丝印','孔版','木刻'][i])).map(h=>box('',h)).join(''))));

  layout('reel','横向胶片带','Horizontal reel','集合与检索','横向 画廊 顺序 分镜','画面沿单一横轴排列，露出下一张局部以指示阅读方向。','分镜稿、展览长卷、影片定帧','用一条横向轨道串起连续画面，每帧保留固定宽高比，题签跟随对应画面。初始画面露出下一帧的边缘。提供前后按钮、键盘和触控滚动，重要信息放在当前帧范围内。','reel','参考横向可滚动的连续项目带，改作分镜图册。',
    frame('padding:4cqw 0 4cqw 4cqw;',hrow(title('海边三帧',6.4),label('STORYBOARD　→'),'padding-right:4cqw;margin-bottom:3.5cqw;') +
      box('display:flex;gap:1.8cqw;width:max-content;', [4,0,2].map((n,i)=>box('width:39cqw;',print(n,'29cqw')+captions(['岸边','潮线','落日'][i],['00:04','00:11','00:18'][i]))).join('')) +
      box('margin-top:2cqw;width:90%;height:.6cqw;background:'+aux+';',bar(37,.6))));

  layout('detail','主列表与详情','List–detail','应用与工作台','分栏 导航 主从 邮箱','左栏保留对象列表与选择，右栏展开当前对象的完整信息。','收件箱、档案管理、联系人','左栏列出可选择对象，用清晰的选中样式锁定当前项。右栏显示该项标题、元数据和完整内容。切换对象时保留左栏滚动位置。窄屏切到详情时提供返回列表的入口。','split','依据 Apple 分栏视图中列表与所选内容的空间关系。',
    frame('padding:0;display:grid;grid-template-columns:34% 66%;',
      box('padding:4cqw 2.5cqw;background:'+surface+';border-right:'+rim+';',title('档案夹',4.8)+box('margin-top:3cqw;', ['A 棚 / 自然光','B 棚 / 材料室','C 棚 / 楼梯间','D 棚 / 天台'].map((s,i)=>small(s,'padding:1.8cqw 1cqw;border-bottom:'+rim+';'+(i===1?'border-left:.8cqw solid '+accent+';font-weight:700;':' '))).join(''))) +
      box('padding:4cqw;',label('馆藏笔记 / B 棚')+title('材料室',6.5,'margin:1.4cqw 0 2cqw;')+print(1,'25cqw')+captions('胶合板及纹样','12 件'))));

  layout('docs','三栏文档导航','Documentation shell','应用与工作台','目录 锚点 文档 阅读','全站章节、当前正文、页内锚点分置三栏，标出所处层级。','开发手册、课程讲义、产品指南','桌面左侧放章节树，中间限制正文行长，右侧只放本页二三级标题。当前章节与当前锚点各自标明。窄屏将两份目录折成两个有清楚名称的入口，先保留正文的阅读宽度。','docs','以文档模板中的导航与正文关系为底，再加入页内锚点。',
    frame('',kicker('手册 / HANDBOOK','版本 2.1')+
      grid('20fr 51fr 22fr',2.8,
        box('padding-right:1.2cqw;border-right:'+rim+';',label('全部章节')+list(['入门','材料与工具','印刷流程','附录']))+
        box('',label('02 / 材料与工具')+title('纸的纹理',5.4,'margin:2cqw 0;')+small('同一叠纸，顺纹与逆纹会呈现不同的折痕。')+box('margin:2cqw 0;',print(1,'12cqw'))+label('辨别方向'))+
        box('border-left:'+rim+';padding-left:2cqw;',label('本页目录')+list(['辨别方向','折叠测试','保存样本'])))));

  layout('chronology','年代记索引','Chronological index','集合与检索','编年 日期 分组 档案','大年份标记分组，事件占据其右侧，读者沿时间向下扫读。','品牌沿革、影展回顾、地方志','按年分组，用较大的年份固定在左列，右列按日期放事件标题和短注。多条事件共享年份标签，事件间用细分隔线划开。在手机上把年份抬到组首，日期和标题保持紧邻。','collect','借鉴集合组件将日期与项目元信息配对的做法，按年份二次分组。',
    frame('',kicker('城市印刷档案','沿革 / ARCHIVE')+
      [['1998','第一间工作室','五月，旧仓库改建。'],['2006','街头印刷计划','九月，招募首批驻留作者。'],['2024','开放档案上线','一月，首批海报可供查阅。']].map(row=>grid('30% 1fr',2,
        title(row[0],6.4)+box('',title(row[1],3.6)+small(row[2])),'padding:1.6cqw 0;border-bottom:'+rim+';')).join('')));

  layout('kanban','状态看板','Kanban board','应用与工作台','任务 状态 生产 协作','列表示工作状态，卡片保留任务的身份、负责人和优先信息。','动画制作跟踪、编辑排期、团队任务','由实际流程定义三至五个状态列，每列显示状态名和数量。卡片用动宾短句命名，附负责人和期限。提供和拖动等价的移列操作，手机端允许按状态直接切换。','kanban','采用看板按工作阶段分列、用卡片追踪工项的原则。',
    frame('',kicker('制作台 / PRODUCTION','周计划') +
      grid('repeat(3,minmax(0,1fr))',1.8,[['待拆解','人物转面','场景气氛'],['制作中','镜头十七','配乐粗剪'],['已交付','片头字卡']].map((col,i)=>box('background:color-mix(in srgb,'+aux+' 30%,'+bg+');padding:1.7cqw;min-height:35cqw;border-top:1.1cqw solid '+[aux,accent,ink][i]+';',
        hrow(title(col[0],3.6),label('0'+(col.length-1))) +col.slice(1).map((s,k)=>tile('margin-top:1.4cqw;',small(s,'font-weight:700;')+label(['林 / 周三','何 / 周五'][k],'margin-top:1cqw;'))).join(''))).join(''))));

  layout('matrix','横向对照矩阵','Comparison matrix','数据与规划','表格 对比 选择 规格','每列是一个候选方案，每行只比较一个属性。','工具选型、套餐说明、镜头参数','以第一列固定比较维度，后面各列放候选方案。把差异最大的三项提前，单位写在行标题。相同数据按同一边对齐。小屏保留属性名，让方案列可以横向滑动。','table','参考数据表表头与单元格的对应关系，应用到并排规格比较。',
    frame('',kicker('器材室 / RENTALS','COMPARE') + title('选择灯组',5.2,'margin-bottom:2cqw;')+
      box('display:grid;grid-template-columns:1.4fr repeat(3,1fr);border-top:'+rim+';border-left:'+rim+';',[
        '规格','轻行','常规','片场','色温','5600 K','可调','可调','功率','60 W','150 W','300 W','重量','0.8 kg','1.9 kg','3.4 kg'
      ].map((s,i)=>small(s,'padding:1.5cqw 1cqw;border-right:'+rim+';border-bottom:'+rim+';font-variant-numeric:tabular-nums;'+(i<4?'font-weight:750;background:'+surface+';':'')+(i%4===0?'text-align:left;':'text-align:center;'))).join(''))));

  layout('bento','跨格指标仪表板','Modular dashboard','数据与规划','仪表盘 跨格 指标 数据','关键指标跨越多个网格单元，次要数字以紧凑模块成组呈现。','运营总览、制作进度、设备监控','用统一网格组织总览，将主趋势放在双宽模块，两个独立指标竖排在旁。每块先给数字与单位，再给时间范围。窄屏按任务优先级重排，主趋势必须先于次要卡片。','grid','参考 IBM 用列与统一单位建立模块关系的网格方法。',
    frame('',kicker('镜头生产 / 近七日','周报') + grid('1.65fr 1fr',2,
      tile('height:38cqw;',label('交付镜头')+title('48',9)+small('本周累计')+
        box('height:11cqw;display:flex;align-items:end;gap:1cqw;margin-top:1.2cqw;', [4,6,3,9,6,8,11].map(n=>box('flex:1;height:'+n+'cqw;background:'+accent+';')).join('')))+
      box('display:grid;gap:2cqw;',tile('',label('已审')+title('36 条',5.8))+tile('',label('待审')+title('12 条',5.8))))));

  layout('spread','杂志跨页','Editorial spread','叙事与展示','跨栏 双页 图文 专题','一侧设置视觉锚点，另侧展开标题、导语与正文，模拟翻开杂志。','人物访谈、展览特辑、手工艺专题','在宽屏将图文做成一组对页，左页放一张占满版心的图并标图号。右页由栏目名、标题、导语与分栏正文组成。手机沿文章语序展开，图注紧跟图像。','multi','借鉴连续文字在多栏之间流动的机制，明确标题和插图的层级。',
    frame('display:grid;grid-template-columns:1fr 1fr;gap:3cqw;',box('',print(4,'43cqw')+captions('图一　窑口','12'))+
      box('padding-left:2cqw;border-left:'+rim+';',label('地方手艺 / FEATURE')+title('一把泥的<br>十二种光',6.2,'margin:2cqw 0;')+
        small('我们在工作台边坐了一天，记录光如何绕过陶罐。')+
        box('column-count:2;column-gap:1.6cqw;border-top:'+rim+';padding-top:1.6cqw;margin-top:2cqw;font-size:1.9cqw;line-height:1.5;','清晨的泥还带着水汽。午后，窗框把影子推向墙面。匠人收起工具，留下最后一道指痕。'))));

  layout('wizard','单题分步表单','One-question flow','应用与工作台','表单 向导 任务 聚焦','每一步只处理一个决定，进度、返回和继续的位置保持稳定。','预约、任务创建、分支式问卷','将长表单拆成一页一个清楚的问题，标题直接写问题本身。在同一窄栏给出选项、上一题和主按钮，进入下一页前保存答案。只在步骤总数可靠时显示确切进度。','question','参考 GOV.UK 单题页把注意力集中在当前问题上的结构。',
    frame('padding:4cqw 12cqw;',hrow(label('←　返回'),label('预约　2 / 4'))+box('margin:2cqw 0;width:100%;background:'+aux+';',bar(50,.5))+
      title('你希望何时到访？',5.5,'margin:3cqw 0 2cqw;')+
      ['周六　10:00','周六　14:00','周日　10:00'].map((s,i)=>small((i===1?'◉':'○')+'　'+s,'background:'+surface+';border:'+rim+';padding:1cqw 2cqw;margin:.8cqw 0;')).join('')+
      small('继续　→','display:inline-block;background:'+ink+';color:'+bg+';padding:.8cqw 2.4cqw;margin-top:1.6cqw;')));

  layout('calendar','月历网格','Month grid','数据与规划','日期 月历 排期 节奏','以星期为列、周为行，事件附着在具体日期的格子里。','场地排班、节目录制、展览排期','在七列周历上呈现整月。日期放在格角，事件保留短标题并用点或条标记。为拥挤日期提供展开入口。小屏保留月份定位，允许切换为按天排序的列表。','month','借鉴月视图按周对齐、每天对应一个网格位置的组织方式。',
    frame('',hrow(title('四月排期',5.2),label('2026 / APRIL'),'margin-bottom:1.5cqw;')+
      grid('repeat(7,1fr)',0,['一','二','三','四','五','六','日'].map(s=>label(s,'text-align:center;padding:1cqw;')).join(''))+
      grid('repeat(7,1fr)',0,Array.from({length:35},(_,i)=>{const d=i-1;const ev={4:'布景',9:'试拍',18:'放映',26:'交片'}[d];return small(d>0&&d<31?d+(ev?word('display:block;background:'+ink+';color:'+bg+';font-size:1.45cqw;padding:0 .5cqw;',ev):''):'','height:7cqw;padding:.4cqw .8cqw;border-top:'+rim+';border-right:'+rim+';background:'+(ev?surface:bg)+';');}).join(''))));

  layout('map','地图与点位卡','Map and locator','集合与检索','地图 空间 地点 查找','空间位置构成主视图，选中点位后用邻近的信息卡给出详情。','城市漫游、取景地目录、场馆分布','让地图占据主要区域，地点标签与定位点保持邻近，选中后在边缘展开地址和简短说明。给地点提供同步列表。小屏将详情移到地图下方，保留缩放和返回全部点位的空间。','map','参考 USGS topoView 从地图区域查找资料并查看所选项目的方式。',
    frame('padding:0;background-color:'+surface+';background-image:repeating-linear-gradient(34deg,transparent 0 6.5cqw,color-mix(in srgb,'+aux+' 70%,'+bg+') 6.5cqw 7.3cqw),repeating-linear-gradient(101deg,transparent 0 10cqw,'+aux+' 10cqw 10.7cqw);',
      blob('width:150%;height:6cqw;transform:rotate(-24deg);top:35%;left:-25%;background:'+aux+';')+
      [[24,26,'A'],[57,19,'B'],[70,54,'C']].map(([x,y,s])=>box('position:absolute;left:'+x+'%;top:'+y+'%;width:5.5cqw;height:5.5cqw;border-radius:50%;background:'+ink+';color:'+bg+';display:grid;place-items:center;font-size:2.5cqw;',s)).join('')+
      box('position:absolute;left:4cqw;bottom:3cqw;width:48%;background:'+bg+';padding:2.6cqw;border:'+rim+';box-shadow:var(--shadow,none);',label('取景点 / B')+title('旧港升降桥',4.2)+small('步行入口 · 西岸路'))));

  layout('scrolly','定屏图解叙事','Sticky scrollytelling','叙事与展示','滚动 叙事 图解 分段','让图形在一个视窗内驻留，叙事段落依次解释其不同状态。','科普图解、路线变化、过程可视化','图解在宽屏左侧驻留，右侧每段解释一个变化，并同步突出图中对应位置。所有段落保持自然滚动顺序。减少动态效果的环境中改用连续静帧，每帧配同一段说明。','sticky','参考 The Pudding 用驻留图形和滚动段落讲故事的方法。',
    frame('display:grid;grid-template-columns:58% 1fr;gap:3cqw;',
      box('',label('潮线观测 / FIG. 02')+box('height:38cqw;position:relative;overflow:hidden;background:'+surface+';margin-top:2cqw;',
        [0,1,2,3,4].map(n=>blob('width:130%;height:110%;left:-10%;top:'+(20+n*10)+'%;border-radius:50%;border-top:.8cqw solid '+(n===2?accent:aux)+';transform:rotate(-16deg);')).join(''))+captions('岸线变化','06:00—10:00'))+
      box('border-left:'+rim+';padding-left:2.3cqw;',label('01　低潮时')+box('margin:5cqw 0;padding:2.8cqw 1.4cqw;border-left:.8cqw solid '+accent+';background:'+surface+';',label('02　涨潮')+title('水位越过<br>礁石。',4.4,'margin:1cqw 0;')+small('石面上的凹槽先被填满。'))+label('03　高水位'))));

  layout('process','纵向步骤轴','Process spine','数据与规划','流程 顺序 教学 交付','序号和连线位于同一轴，读者沿线找到每一步的目标与产物。','工艺教学、交付流程、办事说明','用一条纵轴连接有先后依赖的步骤。每步用动词作标题，再给一句产出或检查条件。让序号与标题对齐，仅在仍有下一步时延伸连线。窄屏保留同一阅读方向。','process','参考流程列表中的顺序标记和步骤标题，呈现工艺先后。',
    frame('',kicker('显影室 / DARKROOM','三道工序')+[['01','曝光','将相纸贴紧底片，按试条记录确定时间。'],['02','显影','轻轻晃动药盘，观察暗部逐渐出现。'],['03','定影','按工艺要求定影、水洗，再悬挂晾干。']].map(([i,n,d],k)=>grid('6.5cqw 1fr',2.8,
      box('position:relative;',box('display:grid;place-items:center;width:6.5cqw;height:6.5cqw;border-radius:50%;background:'+ink+';color:'+bg+';font-size:2.2cqw;',i)+(k<2?blob('left:3.15cqw;top:6.5cqw;width:.3cqw;height:6cqw;background:'+accent+';'):''))+
      box('', title(n,3.8)+small(d)),'min-height:12.1cqw;')).join('')));

  layout('masonry','错落图墙','Masonry wall','集合与检索','瀑布流 画幅 素材 图墙','列宽统一，图的高度随画幅变化，能同时容纳横幅和竖幅作品。','灵感板、材质样本、摄影选片','固定列宽和沟槽，保留每张图的原始画幅，让后续项目填入较短的列。详情保留标题和作者。对有明确顺序的内容提供线性阅读方式，窄屏减少列数。','masonry','参考 Masonry 按可用垂直空间摆放不同高度项目的算法外观。',
    frame('',kicker('印刷碎片 / CONTACT SHEET','五幅小稿')+grid('repeat(3,minmax(0,1fr))',1.5,
      [[0,22,2,12],[1,35],[3,13,4,21]].map(arr=>box('',arr.map((val,i)=>i%2===0?print(val,arr[i+1]+'cqw','margin-bottom:1.2cqw;'):'').join(''))).join(''))));

  layout('facets','多面筛选目录','Faceted catalog','集合与检索','过滤 目录 搜索 元数据','条件栏显示筛选维度，结果区同时显示已选条件、数量与匹配项。','商品目录、素材管理、资料检索','把媒介、年代和许可等独立条件按组列出。结果区顶部放可移除的已选条件和匹配数量。手机将条件区收进抽屉，应用后返回结果并保留筛选摘要。','filter','参考英国司法部的筛选组件，将所选条件和可筛维度分别表示。',
    frame('',kicker('素材检索','资料室')+grid('26fr 66fr',3,
      box('background:'+surface+';border:'+rim+';padding:2cqw;',title('筛选',3.8)+list(['媒介','☑　丝印','□　木刻','年代','☑　当代']))+
      box('',hrow(title('研究图样',4.8),label('3 件'))+box('margin:1.1cqw 0;',chip('丝印 ×')+' '+chip('当代 ×'))+
        ['半圆构成','光的横断面','边界练习'].map((n,i)=>grid('14cqw 1fr',1.7, print(i,'7.2cqw')+box('',small(n,'font-weight:700;')+label('版画 / 第 '+(i+1)+' 辑')),'align-items:center;border-top:'+rim+';padding:.8cqw 0;')).join('')))));

  layout('workspace','画布与检查器','Canvas workspace','应用与工作台','创作 工具栏 属性 时间线','中央留给作品，工具靠左，属性靠右，随时间变化的信息放在底边。','图形编辑器、动画工具、音视频创作','给编辑对象留出最大的连续画布。左边只放常用工具，右边显示所选对象的属性，底边集中时间线。面板支持折叠。窄屏优先画布和当前工具，把属性放进可唤出的面板。','editor','借鉴 Blender 工作区由多个编辑区域组成的方式，将画布、属性和时间线明确分区。',
    frame('padding:2cqw;',kicker('镜头编辑器','镜头 08')+grid('6fr 57fr 24fr',1.5,
      box('background:'+surface+';text-align:center;padding:1cqw;font-size:3.5cqw;', '↖<br>□<br>◯<br>＋')+
      box('background:'+aux+';padding:2cqw 4cqw;',print(2,'24cqw'))+
      box('border-left:'+rim+';padding-left:1.8cqw;',title('图层属性',3)+list(['位置　36.0','旋转　12°','缩放　100%'])))+
      box('margin-top:1.4cqw;border-top:'+rim+';padding:1cqw;',hrow(label('时间线'),label('00:00:12'))+
        box('position:relative;height:5cqw;background:repeating-linear-gradient(90deg,transparent 0 4cqw,'+aux+' 4.1cqw 4.3cqw);margin-top:.6cqw;',blob('left:32%;top:0;bottom:0;width:.6cqw;background:'+accent+';')+bar(67,1.7)))));

  layout('gantt','时间跨度路线图','Roadmap timeline','数据与规划','甘特图 排期 任务 依赖','行按项目排布，横向时间带用位置和长度编码起止与持续时间。','动画制作计划、跨团队排期、展览筹备','左侧固定项目名，右侧按连续周刻度画出起止条。重叠任务分别占行，标明关键交接点，条的长短对应实际时长。小屏允许横向移动时间轴，另提供带起止日期的清单。','roadmap','参考 GitHub Projects 路线图以时间轴表达计划的视图。',
    frame('',kicker('拍摄计划 / ROADMAP','七月')+grid('23fr 67fr',2,
      box('padding-top:6.4cqw;', ['场景勘察','灯光测试','正片拍摄','后期调色'].map(s=>small(s,'height:7.3cqw;')).join(''))+
      box('',hrow(label('第 1 周'),label('第 4 周'),'padding:1cqw 0 2cqw;')+
        box('background:repeating-linear-gradient(90deg,'+aux+' 0 .2cqw,transparent .2cqw 25%);',[ [0,31],[20,23],[40,39],[73,23] ].map(([start,len],i)=>box('height:7.3cqw;padding-top:1.1cqw;border-top:'+rim+';',box('margin-left:'+start+'%;width:'+len+'%;height:2.9cqw;border-radius:var(--radius,0px);background:'+(i===2?accent:ink)+';'))).join(''))))));

  const layoutTreatments = {
    'split-hero':'首屏用近半宽的两栏分别承载主要信息和主视觉，两栏共用纵向对齐线，窄屏按阅读顺序叠放。',
    cover:'以大面积视觉覆盖首屏，在中央或留白处建立单一焦点，上下两端各保留一组辅助信息。',
    gallery:'同级项目使用等宽网格、统一缩略画幅和题签基线，随可用宽度递减列数。',
    reel:'把有顺序的项目放进单条横向轨道，露出下一项边缘，并保留清楚的前后导航。',
    detail:'一侧保留可选对象列表，另一侧展示当前对象，窄屏切换视图并保存列表位置。',
    docs:'根据宽度安排全局目录、限宽正文和页内锚点，窄屏优先给正文留宽。',
    chronology:'以时间作为一级分组，年份和组内事件分别占列，手机将年份提升为组标题。',
    kanban:'按状态分列，同一对象在各列使用一致的任务卡片，列标题同时给出数量。',
    matrix:'在同一行比较同一属性，首列保留属性名，其余列按候选对象排列并统一数值对齐方式。',
    bento:'在同一网格中为主趋势分配跨格空间，次要指标成组排列，缩窄后按任务优先级堆叠。',
    spread:'把大图与标题、导语、正文组织成成对版面，窄屏回到自然的图文阅读顺序。',
    wizard:'把任务拆成一屏一个决定，返回、问题、答案和继续操作在各屏占据稳定位置。',
    calendar:'以七列周历组织每日信息，标明日期和事件关系，并给密集日期提供可展开的列表。',
    map:'让空间视图成为主画面，选中点位后就近显示信息卡，并提供可独立阅读的位置目录。',
    scrolly:'让图形驻留在视窗一侧，另一侧的连续段落逐步解释其状态，并提供线性静态阅读顺序。',
    process:'沿一条纵轴顺列有依赖的步骤，每步由动词标题和明确产物组成，末项结束连线。',
    masonry:'维持固定列宽和沟槽，让独立作品按自身画幅占据不同高度，并按屏宽调整列数。',
    facets:'将筛选维度分组，把已选条件和匹配数量放在结果上方，窄屏把筛选区收进抽屉。',
    workspace:'将连续工作画布置中，常用工具、所选对象属性与时间信息分布于三个边缘区域。',
    gantt:'固定任务标签，以统一横向时间刻度和起止条呈现各项工作持续时间及重叠关系。'
  };
  for (const item of layouts) item.treatment = layoutTreatments[item.id.slice(2)];
  window.ATLAS_LAYOUTS = layouts;

  const serif = "Georgia,'STSong','SimSun','Songti SC',serif";
  const book = "'STSong','SimSun','Songti SC','Noto Serif CJK SC',serif";
  const sans = "Inter,'Segoe UI','Microsoft YaHei','PingFang SC',sans-serif";
  const mono = "'IBM Plex Mono',Consolas,'Courier New','Microsoft YaHei',monospace";
  const narrow = "'Barlow Condensed','Arial Narrow','Arial','Microsoft YaHei',sans-serif";
  const themes = {
    letter:['#f6f0e4','#fffbf1','#2c2524','#963e3c','#cabba5'],
    ink:['#eeeae4','#f9f7ef','#302a37','#ad412e','#b1adbf'],
    blue:['#e9eff2','#f8faf5','#17293c','#264f97','#a1b4c7'],
    dark:['#171b23','#272e38','#fff1dc','#ff9f67','#667991'],
    lilac:['#ede6ef','#faf4fa','#36243d','#7c3e6b','#beacc8'],
    citron:['#f5edd0','#fff6dc','#2c2b20','#87522e','#c3a656']
  };
  refs.caption = ['DCMP · Captioning Key: Text','https://dcmp.org/learn/597-captioning-key---text'];
  refs.text = ['W3C · CSS Text','https://www.w3.org/TR/css-text-3/'];
  const types = [];
  function type(id, name, en, group, tags, description, use, prompt, treatment, key, note, typestyle, theme, css, content) {
    const [heading, copy, weight, tracking] = typestyle;
    const colors = themes[theme];
    const vars = ['bg','surface','ink','accent','aux'].map((k,i)=>'--'+k+':'+colors[i]+';').join('')+
      '--display:'+heading+';--body:'+copy+';--display-weight:'+weight+';--tracking:'+tracking+';';
    types.push({id:'t-'+id, name, en, group, tags:tags.split(' '), description, use, prompt, treatment, sources:[source(key,note)],
      display:heading, body:copy, weight:String(weight), tracking, colors, preview:frame(css,content,vars)});
  }

  type('vertical','中文竖排','Vertical Chinese','中文与多语','竖排 书卷 宋体 中文','字从上向下、列从右向左，数字和短西文可在竖排中另行处理。','诗集、文化展览、篇章扉页',
    '以从右至左的竖列排中文标题与短文，字号从题名、正文到落款逐级收小。两位数用直排内横排，长西文单词按书写方向处理。用适合当地读者的标点字形，窄屏提供足够列高。','中文短题采用从右至左的竖列，以列间留白区分题名和正文，数字与标点顺应本地书写习惯。','chinese','参考中文排版需求中的直排、标点和直排内横排规则。',[book,book,600,'.09em'],'letter','padding:4.5cqw;',
    box('height:100%;display:flex;flex-direction:row-reverse;gap:4cqw;border-right:.45cqw solid '+ink+';padding-right:3cqw;',
      title('雨后山房',7.4,'writing-mode:vertical-rl;letter-spacing:.14em;')+
      small('晨起推窗，山色如洗。','writing-mode:vertical-rl;font-size:3.65cqw;letter-spacing:.08em;')+
      small('雨声入纸，远树含烟。','writing-mode:vertical-rl;font-size:3.65cqw;letter-spacing:.08em;')+
      box('writing-mode:vertical-rl;margin-right:auto;font-size:2.4cqw;letter-spacing:.14em;','山房札记　'+word('text-combine-upright:all;','12')+' 月'))+
      blob('left:5cqw;bottom:4cqw;width:5.8cqw;height:5.8cqw;border:.65cqw double '+accent+';'));

  type('punct','中文标点与行首禁则','Chinese punctuation','中文与多语','标点 禁则 断行 中文','让逗句跟随其前文字、前引号跟随后文，窄行仍能读出准确停顿。','窄栏新闻、中文文章、移动端引语',
    '正文使用与语言地区匹配的全角中文标点，让自然换行遵从行首行尾禁则。省略号与成对破折号作为整体。放入引号、书名号和斜数字串测试窄栏，并让浏览器保留词组内必要的连贯性。','正文启用中文断行规则，用全角标点维持语气与停顿，检查引号、句末点号和整组省略号在窄栏中的位置。','chinese','参考中文行首、行尾禁则与符号分离禁则。',[book,book,650,'.02em'],'ink','padding:4.4cqw;',
    kicker('字的边界 / 断行样本','简体中文')+
    box('display:grid;grid-template-columns:1.4fr 1fr;gap:3cqw;',box('padding:1.8cqw 2cqw;background:'+surface+';border-left:.6cqw solid '+accent+';',
      box('font-size:4cqw;line-height:1.62;line-break:strict;word-break:normal;','他说：“请听，<br>雨停了。”屋檐<br>还滴着水……'))+
      box('align-self:end;',title('“　”',7.5,'color:'+accent+';')+small('前引号留给后文，<br>句号跟随上一字。')+rule(70,aux,1))));

  type('bilingual','中西文基线配对','Bilingual lockup','中文与多语','混排 双语 基线 字面','中文标题与拉丁副题共用边线，按视觉字面校正字号与基线。','国际活动、出版封面、双语导览',
    '为同一标题建立中西文配对。中文占第一层，英文按实际字面缩小，与中文字左缘对齐。正文里的外文词组保持单词完整，专名维持原本大小写，中文句读使用全角标点。','中西文成对排在共同边线上，按实际字面校正字号与基线，防止拉丁词组在字母间断开。','chinese','参考中文与西文混排的字号、词组及行内空隙处理。',[serif,sans,600,'-.01em'],'lilac','padding:5cqw;',
    kicker('展览名称 / BILINGUAL TITLES','秋季')+title('微光之间',8.9,'margin:3.8cqw 0 .5cqw;')+
    title('Between Lights',6.5,'font-family:Georgia,serif;font-style:italic;font-weight:400;')+
    box('margin-top:3cqw;',rule(100,ink,.35))+small('在 Atelier No. 6，我们记录日光的移动。','margin-top:2cqw;'));

  type('reading','窄栏长文','Single-column reading','正文与出版','阅读 行长 正文 宋体','版心限定文字行长，正文用稳定行距和清楚的段落边界形成连续阅读。','长文、人物报道、课程正文',
    '将正文置于单一偏窄的阅读栏，先用每行约 28 至 36 个汉字试排，再按字体与设备调整。行高从 1.7 起试，标题与第一段紧邻。手机减小左右外边距，并保留舒适的段间距。','限制正文行长，用适中的行距和明确的段间距维持长文阅读，在小屏优先让给正文可用宽度。','measure','借鉴通过限制行长改善阅读的原则，中文起始字数为样张的设计选择。',[serif,book,550,'.01em'],'letter','padding:4cqw 15cqw;',
    label('散文 / ESSAY')+title('风从纸页经过',6.6,'margin:1.8cqw 0 2.2cqw;')+
    box('font-size:2.66cqw;line-height:1.65;','午后的工作室只有一扇窗开着。细风卷起桌边的纸，纸的背面露出昨天留下的铅笔印。')+
    box('font-size:2.66cqw;line-height:1.65;margin-top:1.6cqw;','等影子越过书脊，我们才发现，这一页已经读了很久。'));

  type('dropcap','首字下沉','Drop initial','正文与出版','首字 章节 导语 首段','段首第一个字放大，占据两至三行字高，从段落内部建立入口。','章节起首、特刊序言、文学阅读',
    '仅将章节第一段的首字放大到约三行高，让后续文字沿首字右缘绕排并在其下方恢复整行。调整首字上端与第一行齐平，保留微小字间空隙，后续段落回到常规正文尺寸。','只在章节首段使用约两至三行高的下沉首字，让周围正文绕排并在下方回到整行宽度。','inline','参考 CSS 行内排版草案中 initial letters 跨越若干行的模型。',[serif,book,650,'.01em'],'letter','padding:4cqw 9cqw;',
    kicker('旅行笔记','第七章')+title('清晨的渡口',5.4,'margin-bottom:2.2cqw;')+
    box('font-size:3.05cqw;line-height:1.68;',word('float:left;font-family:'+book+';font-size:13cqw;line-height:1;padding:0 1.4cqw 0 0;color:'+accent+';','河')+
      '岸还在薄雾里。摆渡的人把缆绳盘好，向对岸缓缓摇桨。桥洞下的水声很轻，在清晨安静的空气中，却听得格外清楚。'));

  type('sidenotes','页边旁注','Marginal notes','正文与出版','旁注 研究 引用 学术','引文标号与同高度的边注相互定位，读者可在正文与注释之间短距离往返。','论文解读、校勘、博物馆文稿',
    '正文保留较宽主栏，用上标编号标示需要解释的词语。旁注紧靠正文并与引出处大致齐平，字号小一档，行距保持开放。窄屏把旁注移到相关段落下方，并保留编号映射。','用上标和同号边注匹配引出处，旁注靠近对应段且字号小一档，窄屏转到相关段落下方。','tufte','借鉴 Tufte CSS 中 sidenotes 与正文紧邻的阅读结构。',[serif,book,600,'.01em'],'blue','padding:4.2cqw;',
    kicker('手工纸研究','札记 / 05')+grid('1.75fr 1fr',3,box('',title('纸纤维的方向',5.3,'margin:1cqw 0 2cqw;')+
      box('font-size:3.15cqw;line-height:1.62;','迎着光观察，纸页中有细密的帘纹'+word('font-size:1.9cqw;vertical-align:super;color:'+accent+';','1')+'。转动纸面，纹理的明暗随角度变化。'))+
      box('border-left:'+rim+';padding-left:2cqw;align-self:end;',label('1 / 释义','color:'+accent+';')+small('帘纹是造纸时由帘面留下的平行痕迹。'))));

  type('ruby','拼音行间注','Ruby annotations','中文与多语','注音 教育 汉字 拼音','读音贴在指定汉字上方，正文仍沿自身的字号与字距行进。','语文教学、生僻地名、文化导览',
    '对确有阅读门槛的字词加入拼音行间注，使用 ruby 让读音与对应字一起换行。拼音小于正文字号，带准确声调，并为注音行预留额外行距。在整段正文中控制注音密度。','使用原生行间注关联读音与汉字，为注音预留行距并控制密度，使基底文字仍可连续阅读。','ruby','参考 W3C 对 ruby 基底文字与行间注配对的定义。',[book,sans,550,'.04em'],'citron','padding:4.5cqw;',
    kicker('地名读本 / 发音','江南篇')+
    box('font-family:'+book+';font-size:10cqw;line-height:1.7;margin:3cqw 0 1cqw;','<ruby>浒<rt style="font:2.7cqw '+sans+';color:'+accent+';">xǔ</rt></ruby><ruby>墅<rt style="font:2.7cqw '+sans+';color:'+accent+';">shù</rt></ruby><ruby>关<rt style="font:2.7cqw '+sans+';color:'+accent+';">guān</rt></ruby>')+
    box('width:76%;border-top:'+rim+';padding-top:2cqw;',small('苏州古镇名。此处“浒”读 xǔ。')));

  type('pullquote','跨栏摘引','Pull quotation','正文与出版','引语 引文 访谈 声音','把一段有独立意义的话从正文抽出，放大并署名，构成阅读停顿。','访谈专题、人物记录、策展人手记',
    '选一句能独立理解的原话作为摘引，让其跨度和字号明显大于正文。两到三行内完成断句，将署名固定在引文附近，正文保持完整语序。使用引号或缩进标识引述。','用大字号和独立间距安排一段可独立理解的引语，按词义断行，署名紧随引文。','quote','参考块引文通过独立间隔和缩进与正文区分的原则，样张再提高字号。',[serif,sans,550,'-.015em'],'lilac','padding:4cqw 6cqw;',
    label('访谈 / IN CONVERSATION')+box('display:flex;align-items:start;margin:3cqw 0;gap:2cqw;',title('“',14,'color:'+accent+';line-height:.95;')+
      box('',title('光是我工作室里<br>最守时的伙伴。',6.6,'line-height:1.35;')+small('—— 本期受访者，陶艺师林夏','margin-top:2cqw;')))+rule(100,aux,.5)+small('每天的第一件事，是看窗沿上的影子走到了哪里。','margin-top:2cqw;'));

  type('numeric','等宽数字对齐','Tabular figures','数据与标识','数据 数字 账目 等宽','同位数字稳定占宽，统一小数精度后可沿小数点纵向比较。','账目、监测记录、比分、运营数据',
    '给数值列启用 tabular-nums，选用支持等宽数字的字体或等宽回退字体。相同精度的数据统一小数位并右对齐，单位写在列头。标签沿左边线排列，让快速比较集中在数值上。','数字列采用等宽数字和一致的小数位，右对齐数值，把单位移到列头。','num','参考 font-variant-numeric 中等宽数字的 OpenType 特性。',[mono,mono,650,'0em'],'dark','padding:4.5cqw;',
    kicker('监测记录 / FIELD LOG','小样 A')+hrow(title('吸水率',5.4),label('单位 / %'),'margin:1cqw 0 1.8cqw;')+
    [['01　未经上胶','23.08'],['02　单次上胶','9.11'],['03　双次上胶','3.76']].map(([s,n])=>hrow(small(s),title(n,4.6,'font-variant-numeric:tabular-nums;text-align:right;'),'border-bottom:'+rim+';padding:1cqw 0;')).join(''));

  type('scale','展示字阶','Expressive type scale','标题与层级','层级 大标题 比例 视觉重心','让刊名、标题、导语和元数据在预设字阶上协作，以字号建立信息顺序。','发布会页面、策划专题、展览目录',
    '建立四档字号，元数据、正文、次标题、展示标题各占一档。让最大标题占据可用宽度，同时保留足够行高。相邻层级至少在字号或字重上有明确差异，按断点压缩最大字号。','用四档清楚可分的字阶组织元数据、正文、次标题与展示标题，优先压缩窄屏上的最大字号。','scale','借鉴 IBM 以系统字阶划分信息优先性的方式，具体尺寸为原创。',[narrow,sans,800,'-.05em'],'ink','padding:4.2cqw;',
    label('放映计划 / 冬季选片')+title('FOCUS',13.2,'margin-top:2.8cqw;line-height:.95;')+title('焦点计划',5.9,'margin:1.2cqw 0;letter-spacing:0;')+
    small('以六部短片重新观看一条街。','font-size:2.9cqw;')+box('margin-top:2.4cqw;',rule(48,accent,.8))+label('策划 / 昼间电影小组','margin-top:1.4cqw;'));

  type('columns','报刊分栏','Newspaper columns','正文与出版','多栏 报刊 版心 密度','相同正文跨多个窄栏连续流动，通栏标题把下方文字组织为一篇。','期刊摘要、专题报导、大屏阅读',
    '大屏将同一篇正文排成两到三栏，各栏共用行距与基线，先读完一栏再进入下一栏。标题横跨全部栏，栏间留足沟槽，适量使用细栏线。窄屏恢复单栏的自然文字顺序。','正文使用等宽多栏、统一行距和通栏标题，窄屏合回单栏并保持原有阅读顺序。','multi','参考 W3C 多栏模型中连续文字由一栏流至下一栏的机制。',[book,book,700,'.02em'],'letter','padding:4cqw;',
    kicker('海岸日报','地方 / 特辑')+title('旧码头的新钟声',6.1,'margin:1.4cqw 0 2.1cqw;border-bottom:.55cqw double '+ink+';padding-bottom:1cqw;')+
    box('column-count:3;column-gap:2.8cqw;column-rule:'+rim+';font-size:2.15cqw;line-height:1.52;text-align:justify;','周六清早，修复后的铜钟重新敲响。钟声沿石板街向东传去，路旁的铺子陆续打开门。负责修钟的师傅说，他更愿意保留金属表面的旧痕，因为那些细小划痕记录了这座码头的年月。傍晚，旅人循着回声走向渡口。'));

  type('axis','斜轴海报字','Diagonal display axis','标题与层级','海报 斜向 动势 实验','短标题沿单一斜轴跨越画面，其他信息维持易读的水平基准。','音乐活动、运动赛事、剧场海报',
    '用单一倾角组织短标题和一条辅助线，把标题块旋转约十至十五度，给四边留安全余量。时间、地点、报名信息保持水平。标题选用厚实字形，缩屏时减小倾角并检验首尾字。','让短标题沿单一斜轴形成动势，时间与说明保持水平，标题四边预留旋转后的安全距离。','formal','从 Letterform Archive 的新排版史料提取非对称字图组织方法，倾角和文案为原创。',[narrow,sans,850,'-.035em'],'citron','padding:4.5cqw;',
    kicker('声音剧场','LIVE SET')+box('transform:rotate(-11deg);transform-origin:50% 50%;margin:6cqw 2cqw 5cqw;border-top:1.1cqw solid '+accent+';border-bottom:1.1cqw solid '+accent+';padding:.6cqw 0;',title('OFFSET',10.7,'line-height:.93;')+title('偏移现场',4.3,'letter-spacing:.06em;'))+hrow(label('晚间演出'),label('19:30　东厅'),'position:absolute;left:4.5cqw;right:4.5cqw;bottom:3cqw;'));

  type('concrete','文字图形诗','Concrete typography','标题与层级','图形诗 空间 序列 实验','同一个词组的位移与重复参与表达，文字形状与语义相互呼应。','诗歌网页、音乐封套、实验海报',
    '选一个与主题相关的短词，让其按有规律的缩进、重复或间距形成可读形状。保留纯文本题名和自然阅读顺序。正文与导航使用稳定排版，将实验限定在展示区域。','只在展示区域用有规律的字距、重复和位移把关键词排成图形，同时保留普通文字的可读题名。','concrete','借鉴 MoMA 所载具体诗作品中文字结构参与造形的做法，样张词序为原创。',[serif,book,600,'.025em'],'blue','padding:4.5cqw;',
    kicker('空间诗 / 呼吸','BREATH')+box('border-left:.45cqw solid '+accent+';padding-left:2cqw;',
    [['潮',0],['潮　来',6],['潮　　来　　潮',15],['潮　去',8],['潮',1]].map(([s,n],i)=>title(s,4.4,'margin-left:'+n+'cqw;line-height:1.31;color:'+(i===2?accent:ink)+';')).join('')));

  type('specimen','字重阶梯样张','Weight specimen','标题与层级','字重 样本 无衬线 对照','同一名称用相同字号展示不同字重，层级变化来自笔画浓淡。','品牌规范、字体展示、轻量产品标题',
    '选有多个真实字重的同一家族，将同一字串在相同字号和行距下依次展示。正文选常规，标记选中等，标题选粗体。离线缺少中间字重时让浏览器回退到最近字重，必要时用字号补足层次。','用同一家族的真实字重区分层级，正文常规、标签中等、标题较粗，检查本机回退的实际差异。','fonts','参考 CSS Fonts 的字重选择与缺失字重匹配机制。',[sans,sans,750,'-.025em'],'lilac','padding:4cqw 6cqw;',
    kicker('字重实验 / WEIGHT','同字号')+[ [300,'Light'],[500,'Medium'],[800,'Heavy'] ].map(([w,s])=>hrow(title('Format 字形',6.65,'font-weight:'+w+';'),label(w+' / '+s),'border-bottom:'+rim+';padding:.9cqw 0;')).join(''));

  type('caption','影像字幕条','Caption setting','数据与标识','字幕 影像 断句 可读性','字幕按语义短句换行，在复杂画面上仍有独立稳定的阅读底色。','动画对白、访谈短片、展览视频',
    '为字幕选清晰的中等字重，按词组和语气断行，通常在两行内完成。用深色衬底维持对比，给画面边缘留安全距离，并按主体位置移动字幕，避免遮住口形或画面内关键文字。','字幕使用清晰中等字重，按语义断行、保留安全边距并增设稳定衬底，位置避开关键信息。','caption','参考 DCMP 字幕对文本分行、呈现和可读性的说明。',[sans,sans,650,'0em'],'dark','padding:0;',
    print(0,'100%')+box('position:absolute;left:4cqw;top:3cqw;background:'+bg+';color:'+ink+';padding:.8cqw 1.3cqw;',label('现场录音 / 00:13'))+
    box('position:absolute;bottom:4cqw;left:5cqw;right:5cqw;text-align:center;line-height:1.55;',word('display:inline-block;background:#101318;color:#fff;padding:.75cqw 2cqw;font-size:3.2cqw;font-weight:600;','关上最后一盏灯，<br>我们才能看清窗外的天色。')));

  type('labels','图版题签','Plate and caption','数据与标识','图录 图注 元数据 索引','以字号、字距和位置区别图号、名称、尺寸与媒介，方便翻阅索引。','博物馆展签、产品图录、材料样册',
    '把每张图的说明组织成稳定题签。图号使用短小等宽字，作品名称略大，材料、尺寸与年代按统一顺序接在下一行。题签与对应图贴近，独立项目之间留更大的段距。','将图号、名称、材料与规格做成固定顺序的题签，图号等宽、名称突出，整块贴近所属图像。','roles','借鉴 Material 对标签、正文与标题分设文字角色的做法，改成图录题签。',[serif,mono,600,'.015em'],'ink','padding:4.5cqw;',
    grid('1.1fr 1fr',4,print(4,'42cqw')+box('display:flex;flex-direction:column;justify-content:end;',
      label('PLATE  /  07','color:'+accent+';font-family:'+mono+';')+title('双拱',7,'margin:1.5cqw 0;')+rule(100,ink,.35)+small('铅笔、棉纸<br>210 × 297 mm<br>2026','line-height:1.8;margin-top:1.4cqw;'))));

  type('hanging','悬挂缩进目录','Hanging-indent list','数据与标识','目录 书目 索引 缩进','让编号或术语突出在左侧，续行归到题名起点，使多行条目仍整齐。','参考书目、索引、曲目单、说明条目',
    '把条目标记悬挂在文本起点外侧，续行始终与第一行正文左缘对齐。编号留出能容纳最大位数的空间。每项内部用同一行距，条目间距稍大，以便从长名称中识别下一个项目。','为编号或术语留出悬挂缩进，所有续行回到正文起点，条目之间的距离略大于行距。','text','参考 CSS Text 的 text-indent、悬挂缩进和行内排版模型。',[book,sans,600,'.02em'],'blue','padding:4cqw 7cqw;',
    kicker('文献架 / BIBLIOGRAPHY','卷二')+title('工作室读本',5.8,'margin:1.4cqw 0;')+
    [['01','纸的实验——材料、表面与装订的田野笔记'],['02','街头的印刷物：一份关于城市字体与标牌的观察记录'],['03','编排与阅读的尺度']].map(([n,s])=>grid('5cqw 1fr',1.5,label(n,'font-family:'+mono+';color:'+accent+';padding-top:.5cqw;')+small(s,'font-size:2.7cqw;line-height:1.45;'),'max-width:66cqw;margin:1.2cqw 0;')).join(''));

  type('parallel','双语逐段对照','Parallel texts','中文与多语','翻译 对照 双语 文稿','两种语言按意义段配对，每一组重新对齐起点，适应译文长短差异。','双语剧本、展览手册、对照译文',
    '把原文与译文按完整意义段成组，宽屏以双栏呈现，每组共用起始基线。两栏各用合适字体及行距，允许末行自然错落。手机按原文、译文的顺序逐组叠放，并保留语言标签。','以意义段为单位对齐双语内容，每组从共同基线开始，可用宽度不足时按原文、译文逐组叠放。','chinese','参考中西混排中对不同文字字面与行内间距的处理，逐段配对为本库设计。',[serif,sans,550,'0em'],'letter','padding:4.5cqw;',
    kicker('译稿 / PARALLEL TEXT','试读')+grid('1fr 1fr',3,label('中文')+label('ENGLISH'),'margin:2cqw 0;')+
    [['水面安静下来，远处的灯慢慢亮起。','The water settles. In the distance, the lights come on.'],['我们把船系在桥边，沿小路走回家。','We tie the boat beside the bridge and take the narrow way home.']].map(([a,b])=>grid('1fr 1fr',3,small(a,'font-family:'+book+';font-size:2.9cqw;line-height:1.5;')+small(b,'font-family:Georgia,serif;font-size:2.7cqw;line-height:1.25;'),'border-top:'+rim+';padding:2cqw 0;')).join(''));

  window.ATLAS_TYPES = types;
})();
