window.VIDEO_RECIPES = [
  {
    "id": "rehearsal-suspense",
    "name": "排练室 A｜她还没看见",
    "genre": "电影",
    "intent": "让观众提前发现散页要掉，在众人开唱前替歌手捏一把汗。",
    "premise": "同一批排练室素材：歌手架谱、风扇转动、谱页卷起、鞋跟跺地、手接住滑落的谱页、全员开唱。留一条房间底声及各动作原声。",
    "swap": "把风扇和卷页移到歌手低头之后，观众会和她同时发现问题，持续的担心会变成短促的惊讶。",
    "segments": [
      {
        "title": "先让观众发现风",
        "seconds": 6,
        "ids": [
          "cam-insert",
          "story-suspense"
        ],
        "note": "挑歌手架谱的全景，切风扇和卷起的页角；歌手的视线始终留在同伴身上。"
      },
      {
        "title": "回到毫不知情的人",
        "seconds": 7,
        "ids": [
          "cut-parallel",
          "snd-room"
        ],
        "note": "全景里的鞋跟开始数拍，每一次回到谱架，纸页都更靠近边缘。用同一条室内底声连起两个位置。"
      },
      {
        "title": "等最后一拍",
        "seconds": 5,
        "ids": [
          "snd-rest",
          "cut-insert"
        ],
        "note": "鞋跟再落一次，抽掉风扇的低鸣，只留纸刮过谱架的声音；在纸离开架子的瞬间切手。"
      },
      {
        "title": "手接住，歌才进来",
        "seconds": 6,
        "ids": [
          "cut-action",
          "snd-lcut"
        ],
        "note": "从全景下落的谱页接到那只手，让纸响越过剪点；回全景，全员顺利唱出第一个音。"
      }
    ]
  },
  {
    "id": "rehearsal-groove",
    "name": "排练室 B｜把失误踩成拍子",
    "genre": "MV",
    "intent": "让同一次掉谱变成乐队的起拍信号，观众想跟着脚尖数拍。",
    "premise": "同一批排练室素材：歌手架谱、风扇转动、谱页卷起、鞋跟跺地、手接住滑落的谱页、全员开唱。留一条房间底声及各动作原声。",
    "swap": "把落纸的重音错开半拍并保留空拍，节奏会从齐整变得俏皮，也会让人多等一瞬。",
    "segments": [
      {
        "title": "从鞋跟取拍",
        "seconds": 4,
        "ids": [
          "snd-beat",
          "cut-insert"
        ],
        "note": "用鞋跟的原声定四拍，把架谱与脚跟交替剪在拍头。先让观众听懂重复的规律。"
      },
      {
        "title": "把物件分配给声部",
        "seconds": 8,
        "ids": [
          "snd-pattern",
          "cut-match"
        ],
        "note": "让风扇对应持续音、鞋跟对应低鼓、翻页对应短促高音。拍鞋跟时让圆形后跟对上扇罩的圆心，用形状相似的两帧交接。"
      },
      {
        "title": "给掉页一记休止",
        "seconds": 4,
        "ids": [
          "snd-rest",
          "snd-beat"
        ],
        "note": "卷页连续两次出现在弱拍；下一轮在相同位置短暂抽掉节拍，手接住滑页的声音填上这格。"
      },
      {
        "title": "副歌落在全景",
        "seconds": 8,
        "ids": [
          "cut-action",
          "snd-layer"
        ],
        "note": "由手接纸直接接到同一动作的全景，恢复鞋跟和风扇声部，全员开唱后让一个完整乐句走完。"
      }
    ]
  },
  {
    "id": "button-crossing",
    "name": "回形针桥上的纽扣",
    "genre": "动画",
    "intent": "让一颗纽扣从畏缩到下决心，观众能从它的重心看出性格。",
    "premise": "用两本书隔出一条缝，以回形针铺成桥。纽扣要从旧衬衣走到新衬衣，逐格拍下整个小冒险。",
    "swap": "将过桥前的长停顿换成紧接的二次预备，纽扣会从犹豫谨慎变得跃跃欲试。",
    "segments": [
      {
        "title": "一眼看清目的地",
        "seconds": 5,
        "ids": [
          "cam-overhead",
          "story-goal"
        ],
        "note": "固定顶拍，使旧衣、缝隙与新衣同时入画。纽扣滚到书边，先停在桥头。"
      },
      {
        "title": "把犹豫放进重心",
        "seconds": 6,
        "ids": [
          "ani-object",
          "ani-hold"
        ],
        "note": "让纽扣微微立起又落回，只活动朝向桥面的边缘；桥身保持静止，给观众时间察觉迟疑。"
      },
      {
        "title": "决定和起跳",
        "seconds": 5,
        "ids": [
          "ani-anticipate",
          "ani-spacing"
        ],
        "note": "逐格把纽扣向后滚两格，再让向前位移逐渐加大；腾空时让四个孔的转向延续。"
      },
      {
        "title": "让余劲收完",
        "seconds": 5,
        "ids": [
          "ani-overlap",
          "snd-foley"
        ],
        "note": "纽扣先停在新衣上，桥端晚两拍才弹回。给触地和桥的余振各配一个轻响。"
      }
    ]
  },
  {
    "id": "model-orientation",
    "name": "模型里，卡扣去了哪里",
    "genre": "手术教学",
    "intent": "练习看教学影像：观众能辨认局部属于哪一侧，并区分连续实拍和解释性示意。",
    "premise": "用带三角地标的纸板模型拍一段术野教学影像练习。对象是两个卡扣的空间关系，拍摄范围全程只含模型。",
    "swap": "把剖面示意放到实拍之前更适合初次认识形状；放到实拍之后则适合观众先自行辨认。",
    "segments": [
      {
        "title": "建立方位",
        "seconds": 7,
        "ids": [
          "doc-orient",
          "cam-operator-side"
        ],
        "note": "从示范者同侧拍模型全貌，镜内标明正面朝向和三角地标，再框出右侧卡扣。"
      },
      {
        "title": "保留完整动作",
        "seconds": 9,
        "ids": [
          "doc-real-time",
          "cam-insert"
        ],
        "note": "保持地标方向，从一片靠近另一片拍到咬合结束，留住动作首尾与原速。"
      },
      {
        "title": "拆解难见之处",
        "seconds": 7,
        "ids": [
          "doc-freeze",
          "doc-diagram"
        ],
        "note": "明确标为回放；定格指认槽口，以同向侧剖图补充被手遮住的关系，标上「结构示意」。"
      },
      {
        "title": "退回全貌复核",
        "seconds": 6,
        "ids": [
          "doc-compare",
          "doc-orient"
        ],
        "note": "回同一全景，交替展示接合前后两帧。让观众从三角地标出发，自己找出变化的位置。"
      }
    ]
  },
  {
    "id": "letterpress-portrait",
    "name": "排字师为什么又拿起那一格",
    "genre": "纪录片",
    "intent": "透过一次真实的自我检查，认识手艺人判断准确与否的标准。",
    "premise": "跟拍排字师排一行字、试印并检查结果，另录他解释自己平时怎样发现错字的一段原声。",
    "swap": "把解释提前放在试印之前，观众会先学会辨认；放在纸张揭开之后，观众会先经历发现。",
    "segments": [
      {
        "title": "让人看懂这张桌",
        "seconds": 6,
        "ids": [
          "cam-establish",
          "doc-work"
        ],
        "note": "全景保留字架、工作台和试印位置，让排字师入画并从几个字格中作选择。"
      },
      {
        "title": "跟着手工作",
        "seconds": 9,
        "ids": [
          "doc-real-time",
          "snd-perspective"
        ],
        "note": "跟拍一次真实的取字、排放与试印，靠近时保留字粒落下的清脆声，避免跨次拼出某个错误。"
      },
      {
        "title": "等纸揭开",
        "seconds": 7,
        "ids": [
          "cut-reaction",
          "cut-insert"
        ],
        "note": "先见排字师读第一张印样的反应，再给出他注视处的细节。若当天没有错字，就拍他如何确认。"
      },
      {
        "title": "让本人讲判断",
        "seconds": 10,
        "ids": [
          "doc-oral",
          "snd-lcut"
        ],
        "note": "将受访者对具体字形的解释接到相应印样上，结尾让那句话延续到他把字粒归位。"
      }
    ]
  },
  {
    "id": "wheel-test",
    "name": "同一辆车会在哪里停",
    "genre": "科普",
    "intent": "先做预测，再从尺子和两个终点读出实验结果。",
    "premise": "同一辆玩具车、同一斜坡和释放标线，分别驶向光滑纸面与毛毡。另放一把与车道平行的尺。",
    "swap": "撤去同步分屏、依次展示两次原速过程，会更容易看清每次试跑，代价是观众需要记住第一次的停点。",
    "segments": [
      {
        "title": "把问题摆到桌上",
        "seconds": 6,
        "ids": [
          "doc-test",
          "cam-overhead"
        ],
        "note": "俯拍两种路面和起点，指出唯一准备更换的条件；问哪一种停得更近，停一拍再给答案。"
      },
      {
        "title": "两次同起点",
        "seconds": 10,
        "ids": [
          "doc-control",
          "cut-split"
        ],
        "note": "用同一固定机位拍两次，把松手的第一帧对齐做分屏。保留尺子、路面名称与各自的真实终点。"
      },
      {
        "title": "读出差异",
        "seconds": 7,
        "ids": [
          "doc-freeze",
          "doc-compare"
        ],
        "note": "定格两次的最后位置，在两边同一把尺的读数上各加一个标点。"
      },
      {
        "title": "交代重复结果",
        "seconds": 6,
        "ids": [
          "doc-control"
        ],
        "note": "把实际完成的各次试跑结果并列。只做过一轮就写「本次测得」，让镜头停到观众读完数字。"
      }
    ]
  },
  {
    "id": "reading-light",
    "name": "合住的房间，只亮一页",
    "genre": "广告",
    "intent": "用光照落在哪里来解释夹灯的用途，让功能由一个可见动作成立。",
    "premise": "夜读者与熟睡的室友同住，拍书页、夹灯、床边环境。调光前后的证据镜头使用相同机位、曝光和白平衡。",
    "swap": "将结尾的前后对照换成室友睡着的反应，影片会更侧重生活气氛，观众判断照明范围的依据也会减少。",
    "segments": [
      {
        "title": "提出具体难处",
        "seconds": 5,
        "ids": [
          "cam-deep",
          "light-practical"
        ],
        "note": "同框前景的书与后景床铺。读者想开顶灯，看到室友已睡后停手。"
      },
      {
        "title": "一个动作说明产品",
        "seconds": 6,
        "ids": [
          "cut-action",
          "cam-insert"
        ],
        "note": "从手伸向桌面接到夹灯固定在书沿的细节，再给开关与书页同时入画的一镜。"
      },
      {
        "title": "让功能可比较",
        "seconds": 7,
        "ids": [
          "doc-compare",
          "light-practical"
        ],
        "note": "锁住镜头，交替呈现夹灯开与关两种状态。保留书页和后景床铺，方便观察实际光照范围。"
      },
      {
        "title": "落到使用者",
        "seconds": 5,
        "ids": [
          "snd-rest",
          "cut-reaction"
        ],
        "note": "减掉音乐，让翻页声留下；回中景，读者的肩膀放松，产品仍在其实际使用位置。"
      }
    ]
  },
  {
    "id": "relay-review",
    "name": "接力交接，交棒发生在哪一步",
    "genre": "体育",
    "intent": "先感受运动的连续性，再看懂真正发生交接的那一步。",
    "premise": "从跑道同一侧拍一次训练交接，另置同步近机位拍双手；事前以拍掌画面和声音同步两机。",
    "swap": "把近景回放改成左右同步分屏，观众可以同时看跑步步幅与手部位置，但要让两格都足够大。",
    "segments": [
      {
        "title": "交代两人和方向",
        "seconds": 5,
        "ids": [
          "cam-axis",
          "cam-establish"
        ],
        "note": "广角给出两人的位置和跑动方向。近机位也留在同一边，将两边的拍掌对齐。"
      },
      {
        "title": "先看完整一遍",
        "seconds": 7,
        "ids": [
          "doc-real-time",
          "snd-perspective"
        ],
        "note": "保持广角原速，从两人接近拍到分开，留住脚步与呼吸。"
      },
      {
        "title": "换角度回看",
        "seconds": 7,
        "ids": [
          "cut-replay",
          "doc-freeze"
        ],
        "note": "明确标为同一次动作的回放，从近机位重看；仅在双手共同触棒的位置定格并标一下。"
      },
      {
        "title": "回到原速",
        "seconds": 5,
        "ids": [
          "cut-action",
          "doc-orient"
        ],
        "note": "撤去标记，从同步位置接回广角，完整看到交接后的跑进方向。"
      }
    ]
  },
  {
    "id": "fan-canon",
    "name": "一把扇子的动作传过舞台",
    "genre": "舞台",
    "intent": "观众能在完整队形里看见同一动作依次发生，最后听见三人重新合拍。",
    "premise": "三位舞者并排，各持纸扇。编排开扇、转身、合扇三个动作，拍下固定全景及一次同步细节。",
    "swap": "把第二人的动作延迟由一拍改成两拍，接力会拉开，动作间的等待也会变得更明显。",
    "segments": [
      {
        "title": "教会观众动作",
        "seconds": 6,
        "ids": [
          "cam-establish",
          "ani-key-poses"
        ],
        "note": "固定全景，只让中间舞者做一遍开扇、转身、合扇，保留完整手臂和脚。"
      },
      {
        "title": "依次传下去",
        "seconds": 10,
        "ids": [
          "ani-canon",
          "cam-long-take"
        ],
        "note": "左、中、右分别错开一拍做同一动作。全景不切，让人自己比较三个动作处在不同阶段的形状。"
      },
      {
        "title": "给耳朵一个回声",
        "seconds": 5,
        "ids": [
          "snd-pattern",
          "snd-foley"
        ],
        "note": "用折扇合拢的短响作为每个动作结束的信号；若补录拟音，按三人的收扇位置逐次对齐。"
      },
      {
        "title": "三人一起合扇",
        "seconds": 5,
        "ids": [
          "snd-beat",
          "cam-rim"
        ],
        "note": "下一轮取消错拍，使三把扇在强拍一同合拢。保留侧后光勾出的扇骨轮廓，再留一拍静止。"
      }
    ]
  },
  {
    "id": "ticket-reverse",
    "name": "那张作废的车票",
    "genre": "电影",
    "intent": "先把退票看作放弃，再用更早发生的一件事改变这个判断。",
    "premise": "拍三个完整时段：姐姐看到弟弟独自在站厅等人、她把自己的车票递到窗口申请退票、两个人一起走回雨里。用红伞贯穿三段。",
    "swap": "按正序剪会变成温和的陪伴故事；把原因留到最后，观众会先追问她为何退票。",
    "segments": [
      {
        "title": "从两个人的背影起",
        "seconds": 5,
        "ids": [
          "story-reverse",
          "light-accent"
        ],
        "note": "先拍最终结果：红伞下有两个人离开车站，潜在的出发目的暂时留白。"
      },
      {
        "title": "回到窗口",
        "seconds": 7,
        "ids": [
          "story-reverse",
          "cut-insert"
        ],
        "note": "切到更早的退票窗口，红伞仍是合上的，交代作废的车票和姐姐付出的代价。"
      },
      {
        "title": "再回到等候区",
        "seconds": 8,
        "ids": [
          "cam-pov",
          "cut-eyeline"
        ],
        "note": "让观众顺着姐姐的视线看到独自等候的弟弟以及他攥着的伞柄，留足她改变主意的反应。"
      },
      {
        "title": "重返开场",
        "seconds": 4,
        "ids": [
          "story-loop"
        ],
        "note": "再给一次最初的背影，这次让弟弟把伞向姐姐挪一点，对应先前的选择。"
      }
    ]
  },
  {
    "id": "bus-stop-voices",
    "name": "两个人记得的同一个站牌",
    "genre": "纪录片",
    "intent": "听见同一个街角在不同人心里留下什么，也看清哪些细节有影像可查。",
    "premise": "请两名熟悉同一旧站点的人分别讲述一次等车。用已获准使用的旧照片、可核对日期的站点资料，以及今天同位置的街景。",
    "swap": "把两段口述整段依次播放，会得到两幅独立的人物小像；交错回答同一问题，更容易听出记忆差异。",
    "segments": [
      {
        "title": "今天站在哪里",
        "seconds": 6,
        "ids": [
          "cam-establish",
          "doc-orient"
        ],
        "note": "从如今的街角起，找到照片中还存在的建筑边线。标上当前拍摄日期。"
      },
      {
        "title": "同一个问题，两种记忆",
        "seconds": 12,
        "ids": [
          "story-witnesses",
          "doc-oral"
        ],
        "note": "给两人同一个具体问题，如当年排队从哪里开始。保留说话者姓名或经同意使用的称呼，交替两条完整回答。"
      },
      {
        "title": "让资料自己说话",
        "seconds": 9,
        "ids": [
          "doc-archive",
          "doc-compare"
        ],
        "note": "显示旧照的日期与出处，和今日画面对齐建筑边线。看不出排队方向时就让这一点保持未定。"
      },
      {
        "title": "回到此刻",
        "seconds": 5,
        "ids": [
          "snd-jcut",
          "snd-room"
        ],
        "note": "先让今天进站的环境声进入旧照，再切回现场全景；在车停稳后结束。"
      }
    ]
  },
  {
    "id": "kitchen-percussion",
    "name": "厨房里的四件打击乐",
    "genre": "MV",
    "intent": "把做早餐的动作听成四种乐器，副歌时即使闭眼也能分辨每个声部。",
    "premise": "录杯底轻放、纸袋揉皱、勺碰碗沿、吐司机弹起四种声音；各拍触点近景及一镜厨房全貌。",
    "swap": "把所有画面剪在强拍换成「动作先在弱拍启动，触点再进强拍」，身体感会更流动。",
    "segments": [
      {
        "title": "四件东西先报名字",
        "seconds": 8,
        "ids": [
          "snd-pattern",
          "cam-insert"
        ],
        "note": "每两秒安排一个物件与一次独奏，镜头留到接触点和余音结束，建立物件与声音的一一对应。"
      },
      {
        "title": "给重复加一层",
        "seconds": 8,
        "ids": [
          "snd-layer",
          "snd-beat"
        ],
        "note": "先铺固定的杯底拍，再依次叠入纸袋与勺声。每个新声部第一次出现都切回对应的手。"
      },
      {
        "title": "动作接力到静音",
        "seconds": 4,
        "ids": [
          "story-chain",
          "snd-rest"
        ],
        "note": "让勺子轻碰纸袋，纸袋滑到杯旁，由手接住杯子。在预期下一个重音的位置空一拍。"
      },
      {
        "title": "用吐司机收尾",
        "seconds": 6,
        "ids": [
          "snd-beat",
          "cam-establish"
        ],
        "note": "吐司机的弹起声独占下一拍，再到全景把四声部合奏一遍。音乐尾音结束后留一声真实杯响。"
      }
    ]
  }
];
