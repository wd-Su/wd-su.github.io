(window.VIDEO_CARDS ||= []).push(...[
  {
    "id": "snd-jcut",
    "category": "声音与音乐",
    "name": "声音先入",
    "alias": "J-cut / audio prelap",
    "genres": [
      "电影",
      "纪录片",
      "MV",
      "舞台"
    ],
    "effects": [
      "连接时空",
      "制造悬念",
      "引导注意"
    ],
    "summary": "下一场的声音先在当前画面响起，观众会带着对声源的猜测进入新空间。",
    "example": "画面还停在闭馆后的展厅，耳边已响起清脆的自行车铃。切到门外，送信人正转入小巷。",
    "steps": [
      "先剪通两个画面，在第二段标记声源首次出现的位置。",
      "让第二段的声音起点提前到画面切点前，保持它与后续可见动作的同步。",
      "先闭眼听是否能辨认声源，再睁眼调两条轨的间隔，给观众留一点猜测时间。"
    ],
    "pitfall": "提前过久容易让人把声音归错场景。让声音从远到近，或在声源即将被误认时切画面。",
    "source": {
      "title": "Adobe｜Cuts in film",
      "url": "https://www.adobe.com/creativecloud/video/post-production/cuts-in-film",
      "watch": "读 J cuts and L cuts 一节的列车汽笛例子。画两条时间线，标出先听到汽笛和随后看到列车的位置。"
    },
    "beats": [
      "展厅里仍空无一人",
      "铃声先穿过墙",
      "画面切到骑车人"
    ],
    "demo": "jcut"
  },
  {
    "id": "snd-lcut",
    "category": "声音与音乐",
    "name": "声音后出",
    "alias": "L-cut / audio overlap",
    "genres": [
      "电影",
      "纪录片",
      "科普",
      "舞台"
    ],
    "effects": [
      "塑造角色",
      "连接时空",
      "交代过程"
    ],
    "summary": "画面先离开说话人，声音继续，观众既能听完一句话，也能看到话落在谁身上。",
    "example": "奶奶说给孙女留着一把椅子。说到“椅子”前画面已到了餐桌，那把空椅子被轻轻拉开。",
    "steps": [
      "在上一段录音中找到真正需要说完的一小段话。",
      "先把画面切到听者、物件或下一地点，只延长原声轨的末端。",
      "听完尾字和自然呼吸，再把听觉重心交给新场景的现场声。"
    ],
    "pitfall": "句子拖得太长，会覆盖新画面的关键信息。让最后一个有意义的词落下，再让新声源接棒。",
    "source": {
      "title": "ACMI｜《The Deal》分离声画剪点练习",
      "url": "https://www.acmi.net.au/education/school-program-and-resources/film-it-editing/",
      "watch": "从 L cuts and J cuts 小节看对话示例。留意在人物 A 说完之前切到 B，观众能捕捉到什么反应。"
    },
    "beats": [
      "奶奶讲起留座",
      "声音继续，切到餐桌",
      "尾字落在空椅上"
    ]
  },
  {
    "id": "snd-foley",
    "category": "声音与音乐",
    "name": "跟着动作现场拟音",
    "alias": "Foley",
    "genres": [
      "电影",
      "动画",
      "广告",
      "舞台"
    ],
    "effects": [
      "塑造角色",
      "引导注意",
      "交代过程"
    ],
    "summary": "同步表演细小的脚步、衣料或触碰声，让看得见的动作获得材质、力度和性格。",
    "example": "纸偶落坐时，先轻揉棉布，再轻敲木盒。布的柔软和椅子的重量就能同时被听见。",
    "steps": [
      "把动作拆成接触前、接触、重量落稳三个阶段，先在无声画面上排练。",
      "用手边不同材料对着画面录两三遍，保留力度略有区别的版本。",
      "以首次接触为同步点，调节远近和响度，让声音的重量符合物体在画面中的大小。"
    ],
    "pitfall": "每个动作都发出同样清脆的重响，会让人只听到道具。减弱次要细节，把最明确的瞬间留给主动作。",
    "source": {
      "title": "央视《中国文艺》｜拟音师钱守一谈声音特质",
      "url": "https://tv.cctv.com/2017/10/28/VIDECt6fMTwI1cvV6Xf8hC3C171028.shtml",
      "watch": "听钱守一讲如何从生活里提取声音特质。回到自己的画面，先说出希望听起来是软、硬、干还是湿，再找替代材料。"
    },
    "beats": [
      "纸偶擦过布垫",
      "木盒轻响对应落座",
      "衣角最后滑下"
    ],
    "demo": "foley"
  },
  {
    "id": "snd-room",
    "category": "声音与音乐",
    "name": "用房间底声补剪口",
    "alias": "Room tone",
    "genres": [
      "纪录片",
      "电影",
      "科普",
      "手术教学"
    ],
    "effects": [
      "连接时空",
      "引导注意"
    ],
    "summary": "把同一空间的底声铺过对白剪口，删掉一句话后，房间听起来仍然连贯。",
    "example": "在修琴室采访中删去一段停顿，空调低鸣仍然连着，观众可以专心听修琴师接下来的话。",
    "steps": [
      "在原位置、原收音设置下，请现场安静片刻，录一段没人说话的空间声。",
      "在采访的空隙或对白接缝下填入同地点片段，短交叉淡化到相邻录音。",
      "戴耳机开关这条轨，检查空调、风扇和远处人声有没有突然跳变。"
    ],
    "pitfall": "循环段若带有可识别的脚步或咳嗽，重复时会露馅。换成更长、更均匀的同场录音。",
    "source": {
      "title": "ACMI｜Sound recording",
      "url": "https://www.acmi.net.au/education/school-program-and-resources/film-it-sound-recording/",
      "watch": "观看 Ambient sound, room tone, and wilds 小节的录音练习，留意空房间也有声音。"
    },
    "beats": [
      "修琴室开始采访",
      "删去停顿，底声接上",
      "下一句仍在同一空间"
    ]
  },
  {
    "id": "snd-perspective",
    "category": "声音与音乐",
    "name": "用远近声交代距离",
    "alias": "Sound perspective",
    "genres": [
      "电影",
      "纪录片",
      "动画",
      "舞台"
    ],
    "effects": [
      "交代空间",
      "引导注意",
      "表达主观"
    ],
    "summary": "同一声源的直达声与环境反射比例发生变化，即使闭眼也能感觉距离改变。",
    "example": "楼梯间里，一个人一边摇钥匙一边走远。近时能数清金属碰撞，转过楼梯后声音与回声混在一起。",
    "steps": [
      "在同一空间分别近录、远录同一声音，保持表演力度相近。",
      "把清楚的近轨配到靠近时，把环境占比更高的远轨配到远离时。",
      "在画面运动中交接两轨，闭眼判断听者的位置是否连贯。"
    ],
    "pitfall": "只拉低音量，容易像旋小了音箱。找真实远距离素材，比较反射声和高频细节再调。",
    "source": {
      "title": "Shure｜Microphone Techniques for Recording",
      "url": "https://www.shure.com/en-US/docs/education/microphone-techniques-for-recording",
      "watch": "找 Direct vs Ambient Sound，比较话筒移动前后直达声与环境声的相对占比。"
    },
    "beats": [
      "钥匙声近而清亮",
      "脚步拐过半层楼",
      "空间回声包住响声"
    ]
  },
  {
    "id": "snd-subjective",
    "category": "声音与音乐",
    "name": "切到角色的主观听觉",
    "alias": "Point of audition",
    "genres": [
      "电影",
      "动画",
      "体育",
      "纪录片"
    ],
    "effects": [
      "表达主观",
      "塑造角色",
      "建立对比"
    ],
    "summary": "在同一个场景里改用某个角色的听觉位置，观众会暂时跟他注意到相同的声音。",
    "example": "游泳赛前，全场的广播、人群和水声齐响。剪到运动员沉入水里，水下的低沉震动包住耳朵。",
    "steps": [
      "先用一小段全场声音建立常态，让观众知道原本有哪些声源。",
      "选角色一个可见的动作当作进入点，用实录或明确设计过的声轨改变声音的清晰度和重点。",
      "用另一个可见动作退出主观段，回到有空间方向的现场声。"
    ],
    "pitfall": "只套整段低通滤镜容易让人以为设备有问题。用角色动作锚定变化，并保留一项始终可辨的声音。",
    "source": {
      "title": "Prime Video｜《金属之声》声音设计特辑",
      "url": "https://www.youtube.com/watch?v=lM_RW7Vx6M0",
      "watch": "戴耳机比较鼓手 Ruben 所处的外部声场和影片为他设计的听觉视角，注意切换时画面给了什么线索。"
    },
    "beats": [
      "看台声填满场馆",
      "头部沉入水下",
      "重新浮出听见广播"
    ]
  },
  {
    "id": "snd-offscreen",
    "category": "声音与音乐",
    "name": "用画外声扩展空间",
    "alias": "Offscreen diegetic sound",
    "genres": [
      "电影",
      "纪录片",
      "动画"
    ],
    "effects": [
      "交代空间",
      "制造悬念",
      "引导注意"
    ],
    "summary": "先不拍声源，观众仍能凭声音判断画框以外发生着什么。",
    "example": "图书馆里始终只拍一个孩子的脸。门外先有轮子碾地的声音，再有书碰在车上的闷响，他抬起头。",
    "steps": [
      "先决定画外的事件以及人物听得见的距离，画出声音进入画框的方向。",
      "给声源选一个可识别的特征，配上能解释墙壁、门或距离的音色。",
      "试做不揭示和稍后揭示声源两个版本，判断观众需要知道到哪一步。"
    ],
    "pitfall": "来源不清的响声可能只像配乐点缀。给它一次连续移动、重复或人物反应，让人能追踪它。",
    "source": {
      "title": "BFI《Sight and Sound》｜《利益区域》配乐访谈",
      "url": "https://www.bfi.org.uk/sight-and-sound/features/mica-levi-zone-interest-score",
      "watch": "读文章开头对墙外环境声的描述。在影片中留意画面停在家庭空间时，哪些声响提示了画外的现实。"
    },
    "beats": [
      "孩子安静看书",
      "门外轮子轧过地面",
      "他循声抬头"
    ]
  },
  {
    "id": "snd-beat",
    "category": "声音与音乐",
    "name": "让动作重音对拍",
    "alias": "Beat synchronization",
    "genres": [
      "MV",
      "广告",
      "电影",
      "动画",
      "体育"
    ],
    "effects": [
      "增强律动",
      "引导注意"
    ],
    "summary": "让动作最有重量的一瞬与音乐重音相合，画面会像在演奏。即使中间不切镜也能成立。",
    "example": "舞者慢慢抬臂，手掌合拢对上小军鼓。镜头不切，转身的落脚再接下一个乐句的重音。",
    "steps": [
      "先听一遍音乐，只标记几个想让人记住的重音或乐句边界。",
      "给每个动作标记真正的触点、落地或停止瞬间，移到相应节拍。",
      "取消几个次要对拍点再回放，保留能支撑舞句重心的那几个。"
    ],
    "pitfall": "动作的起点对拍，但力度落在拍后，看起来会拖拍。优先把落脚、拍手或收势这样的可见重音对齐。",
    "source": {
      "title": "Televisual｜《极盗车神》剪辑师 Paul Machliss 访谈",
      "url": "https://www.televisual.com/news/slave-to-the-rhythm-how-baby-driver-was-edited_bid-985/",
      "watch": "读剪辑师怎样在拍摄前整理音乐，再把动作落到具体鼓点或乐器乐句。对比动作触点与画面切点。"
    },
    "beats": [
      "手臂在拍前抬起",
      "合掌落在军鼓上",
      "转身等下句落脚"
    ],
    "demo": "beat"
  },
  {
    "id": "snd-duck",
    "category": "声音与音乐",
    "name": "对白出现时压低配乐",
    "alias": "Ducking",
    "genres": [
      "纪录片",
      "科普",
      "手术教学",
      "广告"
    ],
    "effects": [
      "引导注意",
      "交代过程"
    ],
    "summary": "人声出现时音乐自然退后，关键词变清楚；人物停下来，音乐再托起情绪。",
    "example": "展厅短片中，讲解员念出作品名时让弦乐缓缓退下。名字说完，弦乐才在换展柜的空档回升。",
    "steps": [
      "先单听对白，标出必须听懂的句子与较长空隙。",
      "用音量关键帧或自动闪避压低音乐，将下降放在首字前，回升安排在句尾之后。",
      "用手机扬声器试听，调整淡入淡出斜率，避免每个换气都触发回升。"
    ],
    "pitfall": "背景音乐随每个字来回起伏，像人在拧音量。把短停顿视为同一句，拉长恢复时间并手修关键帧。",
    "source": {
      "title": "Adobe Premiere｜Automatically duck audio",
      "url": "https://helpx.adobe.com/premiere/desktop/add-audio-effects/adjust-volume-and-levels/automatically-duck-audio.html",
      "watch": "看淡变时长和音量下降量分别控制什么，再比较快速说话和舒缓旁白需要什么恢复速度。"
    },
    "beats": [
      "弦乐引出展柜",
      "说出作品名时乐声退",
      "句末音乐回到前方"
    ]
  },
  {
    "id": "snd-motif",
    "category": "声音与音乐",
    "name": "让短乐句代表角色",
    "alias": "Leitmotif",
    "genres": [
      "电影",
      "动画",
      "舞台",
      "MV"
    ],
    "effects": [
      "塑造角色",
      "制造悬念",
      "连接时空"
    ],
    "summary": "先让一段短乐句与人物或观念建立联系，以后只响起这段音乐，观众就会想到它。",
    "example": "每次修钟人出现都伴随同样三音。最后只拍到空桌，远处响起放慢的三音，观众会想到他。",
    "steps": [
      "给对象写一个能哼出来的短句，第一次出现时与清楚的角色动作相配。",
      "第二次保留音程轮廓或节奏，只替换速度、配器或力度中的一项。",
      "等观众建立联系，再试一次声先于人或者只闻乐句不见其人。"
    ],
    "pitfall": "给每个小道具都配主题，听者记不住关联。先围绕一个角色反复建立，变奏时保留最醒目的特征。",
    "source": {
      "title": "John Williams 访谈与配乐资料｜《大白鲨》",
      "url": "https://thelegacyofjohnwilliams.com/works/films/jaws/",
      "watch": "听页面收录的作曲家访谈或演奏，辨认两音动机，再听速度和力度变了以后还能否认出它。"
    },
    "beats": [
      "修钟人伴着三音进屋",
      "三音改由木琴奏出",
      "空桌旁又响起三音"
    ]
  },
  {
    "id": "snd-layer",
    "category": "声音与音乐",
    "name": "分层构造一个声音",
    "alias": "Sound layering",
    "genres": [
      "电影",
      "动画",
      "广告",
      "科普"
    ],
    "effects": [
      "塑造角色",
      "引导注意",
      "建立对比"
    ],
    "summary": "把起音、持续运转和停止的余响分开塑造，就能给虚构物件建立可辨认的材质。",
    "example": "做一只发条鸟：发条拧紧是齿轮声，翅膀展开是纸张弹响，滑翔时只留一线风声。",
    "steps": [
      "先找能定义身份的一种主声音，确定它出现在动作哪个阶段。",
      "给开头或尾部各加一层互补质感，把多余频段和时长让给主声音。",
      "依次静音各层，如果去掉某一层听感没有变化，就删掉它。"
    ],
    "pitfall": "多层都在同一时刻响得同样大，轮廓会糊。分开起音时刻，给最能表现动作重量的那层留位置。",
    "source": {
      "title": "Disney｜《机器人总动员》的声音制作",
      "url": "https://news.disney.com/fun-facts-wall-e-sound",
      "watch": "读第 5 条，区分瓦力低速、快速使用的不同机械声源，留意启动之后还有声音逐渐加入。"
    },
    "beats": [
      "齿轮先咬合",
      "纸翼啪地展开",
      "滑翔只余风声"
    ]
  },
  {
    "id": "snd-rest",
    "category": "声音与音乐",
    "name": "关键瞬间抽去声层",
    "alias": "Sound dropout",
    "genres": [
      "电影",
      "动画",
      "体育",
      "MV"
    ],
    "effects": [
      "制造悬念",
      "放慢感受",
      "表达主观"
    ],
    "summary": "声音密度骤降会让一个瞬间变长，也给接下来的第一个声音腾出注意力。",
    "example": "接力队等着成绩，上一镜全是欢呼。成绩牌亮起前撤去大半人群声，只留鞋底挪动，直到队员看到名次。",
    "steps": [
      "先让观众熟悉完整声场，挑一个有画面动作支撑的抽离点。",
      "分别试听只留一层细声和全部撤掉两种版本。",
      "选定最先回来的声音，跟在角色或画面变化之后，再逐步放回其余声层。"
    ],
    "pitfall": "缺少清楚的进入和退出线索，静音会像播放故障。保留微弱底声，或让声音在准确的画面事件上恢复。",
    "source": {
      "title": "StarWars.com｜《最后的绝地武士》声音幕后",
      "url": "https://www.starwars.com/news/5-things-we-learned-from-the-force-of-sound",
      "watch": "找 Holdo maneuver 相关段落，了解制作团队为什么让响声在动作高潮消失，而不是继续叠加。"
    },
    "beats": [
      "欢呼充满场地",
      "成绩亮起前只余鞋声",
      "队员笑声先回来"
    ]
  },
  {
    "id": "snd-pattern",
    "category": "声音与音乐",
    "name": "把乐器变成反复出现的画面",
    "alias": "Visual music / audiovisual mapping",
    "genres": [
      "MV",
      "动画",
      "广告"
    ],
    "effects": [
      "增强律动",
      "建立对比",
      "引导注意"
    ],
    "summary": "每种声音对应一个反复出现的形状或物体，观众能从画面里认出音乐加了哪一层。",
    "example": "街景 MV 里路灯对应底鼓，广告牌对应和弦。副歌多出铃声时，路口才第一次出现黄色车铃。",
    "steps": [
      "先听出两到三条可分别辨认的声部，只选最清楚的部分。",
      "给每条声部指定一种不会混淆的视觉事件，让第一次出现足够清楚。",
      "保持对应关系一段，再安排一个乐器休止或进入，看观众能否预期下一幅变化。"
    ],
    "pitfall": "只给每一拍闪同一种图形，会丢掉声部层次。把路线、位置或材质交给不同声部，减少无意义闪烁。",
    "source": {
      "title": "The Chemical Brothers｜《Star Guitar》官方 MV",
      "url": "https://www.thechemicalbrothers.com/music-videos/star-guitar-video",
      "watch": "先跟着一类重复的车窗景物看一遍，再专听随它反复出现的声音。换另一类景物复听，观察两组模式何时重合。"
    },
    "beats": [
      "路灯打出底鼓",
      "广告牌跟进和弦",
      "黄色车铃加入副歌"
    ]
  },
  {
    "id": "snd-counterpoint",
    "category": "声音与音乐",
    "name": "用声画反差制造反讽",
    "alias": "Audiovisual counterpoint",
    "genres": [
      "电影",
      "动画",
      "MV",
      "广告"
    ],
    "effects": [
      "建立对比",
      "表达主观"
    ],
    "summary": "声音维持一种情绪，画面给出相反信息，观众能同时读到表象和潜台词。",
    "example": "失物招领处要闭馆，画面里只剩一把无人领取的雨伞，广播还在热情祝大家满载而归。",
    "steps": [
      "先写出画面传达的事实，再写一句与它形成张力的声音立场。",
      "给反差找到情境理由，例如场内例行广播或特意沿用的旧歌曲。",
      "先静音、再闭眼、最后声画合看，检查第三遍有没有多出一个可说清的意思。"
    ],
    "pitfall": "仅靠随机反差，常会变成廉价笑点。让歌词、用词或音色针对画面里一个确实存在的矛盾。",
    "source": {
      "title": "美国国会图书馆｜《奇爱博士》馆藏文章",
      "url": "https://www.loc.gov/static/programs/national-film-preservation-board/documents/dr_strangelove.pdf#page=2",
      "watch": "读结尾段落，比较歌曲 We’ll Meet Again 的团聚意味与结尾影像。两者合在一起如何改变对这首歌的理解？"
    },
    "beats": [
      "广播祝满载而归",
      "失物柜只剩旧雨伞",
      "祝词落在关灯瞬间"
    ]
  }
]);
