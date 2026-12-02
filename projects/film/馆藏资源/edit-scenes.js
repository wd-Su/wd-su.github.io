"use strict";

(() => {
  const ink = "#203a40",
    teal = "#538f87",
    paper = "#f3dfae",
    amber = "#edb668";
  const red = "#bd6954",
    wood = "#916d55",
    skin = "#e5b28b",
    floor = "#a19373";

  function room(g, k, wall = "#77938b", ground = floor) {
    k.rect(g, 0, 0, 800, 269, wall);
    k.rect(g, 0, 203, 800, 66, ground);
    k.line(
      g,
      [
        [0, 203],
        [800, 203],
      ],
      ink,
      2,
    );
  }
  function shot(g, x, y, zoom, paint) {
    g.save();
    g.translate(400, 132);
    g.scale(zoom, zoom);
    g.translate(-x, -y);
    paint();
    g.restore();
  }
  function caption(g, k, s, x = 400, y = 37) {
    k.label(g, s, x, y, { size: 20, color: paper, align: "center" });
  }
  function windowpane(g, k, x, y, w, h) {
    k.rect(g, x, y, w, h, ink);
    k.rect(g, x + 5, y + 5, w - 10, h - 10, "#c6d7bb");
    k.line(
      g,
      [
        [x + w / 2, y],
        [x + w / 2, y + h],
      ],
      teal,
      4,
    );
  }
  function bench(g, k, x, y, w) {
    k.rect(g, x, y, w, 10, wood);
    k.rect(g, x + 8, y + 10, 7, 35, ink);
    k.rect(g, x + w - 15, y + 10, 7, 35, ink);
  }
  function face(g, k, x, y, s, look, coat = teal, lookUp = 0) {
    g.save();
    g.translate(x, y);
    g.scale(s, s);
    k.poly(
      g,
      [
        [-45, 85],
        [-34, 44],
        [-12, 32],
        [13, 32],
        [35, 47],
        [48, 85],
      ],
      coat,
    );
    k.oval(g, 0, 3, 31, 38, skin);
    k.poly(
      g,
      [
        [-30, 8],
        [-32, -13],
        [-23, -31],
        [-4, -39],
        [19, -31],
        [31, -14],
        [10, -20],
        [-18, -9],
      ],
      ink,
    );
    for (const xx of [-12, 12]) {
      k.oval(g, xx, 2, 6.5, 5, paper);
      k.oval(g, xx + look * 3, 2 - lookUp * 3, 2.8, 3.1, ink);
    }
    k.line(
      g,
      [
        [-6, 21],
        [6, 21],
      ],
      wood,
      2,
    );
    g.restore();
  }
  function track(g, k, t, spans) {
    k.rect(g, 0, 264, 800, 66, ink);
    let from = 0;
    spans.forEach(([to, text], i) => {
      const x = 17 + from * 127,
        w = (to - from) * 127,
        y = 284;
      k.rect(g, x, y, w - 2, 25, i % 2 ? "#4b696a" : "#35565a");
      k.label(g, text, x + w / 2, y + 18, { size: 14, color: paper, align: "center" });
      from = to;
    });
    const x = 17 + Math.min(6, t) * 127;
    k.line(
      g,
      [
        [x, 280],
        [x, 313],
      ],
      amber,
      2,
    );
    k.poly(
      g,
      [
        [x - 4, 277],
        [x + 4, 277],
        [x, 283],
      ],
      amber,
    );
  }
  function edit(labels, a, b, painter) {
    return {
      labels,
      draw(g, t, on, k) {
        g.save();
        g.beginPath();
        g.rect(0, 0, 800, 265);
        g.clip();
        painter(g, t, on, k);
        g.restore();
        track(g, k, t, on ? b : a);
      },
    };
  }

  function action(g, t, on, k) {
    const close = t >= 2.8;
    // In A the incoming close-up replays the top of the downward stroke.
    const clock = close && !on ? t - 1.12 : t;
    const up = k.ease(clock / 1.4),
      down = k.ease((clock - 1.75) / 2.15);
    const y = 164 - 51 * up + 59 * down;
    room(g, k);
    shot(g, close ? 432 : 400, close ? 162 : 133, close ? 2.16 : 1, () => {
      k.person(g, 330, 225, 1.67, "#c5d3b4");
      bench(g, k, 293, 200, 256);
      k.oval(g, 433, 193, 52, 9, "#d19c63");
      if (down > 0.97) k.oval(g, 433, 191, 20, 4, "#9f714d");
      k.rect(g, 413, y, 39, 16, "#58646a");
      k.oval(g, 432, y, 20, 5, paper);
      k.line(
        g,
        [
          [339, 128],
          [369, 148],
          [426, y - 3],
        ],
        skin,
        10,
      );
    });
  }

  function eyeline(g, t, on, k) {
    room(g, k, "#537675");
    if (t < 2 || t >= 4.55) {
      const raise = k.ease(t / 1.3);
      face(g, k, 338, 150, 2.0, raise, teal, raise);
      if (t >= 4.55) bench(g, k, 466, 208, 77);
      return;
    }
    const y = on ? 83 : 200,
      slope = on ? -29 : 27;
    k.poly(
      g,
      [
        [130, y + 21],
        [661, y + slope],
        [666, y + slope + 12],
        [127, y + 35],
      ],
      wood,
    );
    k.line(
      g,
      [
        [173, y + 26],
        [169, 256],
      ],
      ink,
      6,
    );
    const cx = 465,
      cy = y + Math.round(slope * 0.55) - 3;
    k.poly(
      g,
      [
        [cx - 43, cy + 3],
        [cx - 22, cy - 10],
        [cx - 36, cy - 29],
        [cx - 6, cy - 13],
        [cx + 9, cy - 14],
        [cx + 21, cy - 37],
        [cx + 26, cy - 19],
        [cx + 42, cy - 21],
        [cx + 25, cy - 9],
        [cx + 9, cy + 5],
      ],
      paper,
    );
    caption(g, k, on ? "高架上层" : "低架下层", 670, on ? 135 : 245);
  }

  function jump(g, t, on, k) {
    room(g, k, "#7caaa0", "#a9997d");
    bench(g, k, 222, 179, 345);
    k.line(
      g,
      [
        [600, 52],
        [600, 217],
      ],
      ink,
      5,
    );
    k.rect(g, 561, 49, 78, 33, teal);
    caption(g, k, "候车", 600, 72);
    const pose = on ? (t < 1.95 ? 0 : t < 3.9 ? 1 : 2) : 0;
    const x = pose === 2 ? 387 : 340 + pose * 26;
    const angle = pose === 2 ? 1.42 : pose === 1 ? 0.46 : Math.sin(t * 0.8) * 0.055;
    g.save();
    g.translate(x, 180);
    g.rotate(angle);
    k.oval(g, 0, -67, 17, 20, skin);
    k.poly(
      g,
      [
        [-15, -50],
        [14, -50],
        [20, -4],
        [-16, -2],
      ],
      red,
    );
    k.line(
      g,
      [
        [-4, -2],
        [32, 0],
        [38, 35],
      ],
      ink,
      8,
    );
    k.line(
      g,
      [
        [13, -2],
        [45, -8],
        [57, pose === 1 ? -11 : 31],
      ],
      ink,
      8,
    );
    k.line(
      g,
      [
        [0, -39],
        [14, -20],
        [30, -14],
      ],
      skin,
      6,
    );
    g.restore();
  }

  function ellipse(g, t, on, k) {
    const elapsed = on ? (t < 2.75 ? 0 : 1) : k.ease(t / 6);
    room(g, k, "#708982");
    const night = !on && t >= 2 && t < 4;
    k.rect(g, 143, 30, 206, 119, ink);
    k.rect(g, 150, 37, 192, 105, night ? "#43586d" : elapsed > 0.65 ? "#ccd5ac" : "#e7c397");
    const orbX = 174 + elapsed * 126,
      orbY = 111 - 67 * Math.sin(Math.PI * elapsed);
    k.oval(g, orbX, orbY, 12, 12, "#f5da96");
    if (night) k.oval(g, orbX + 5, orbY - 4, 10, 10, "#43586d");
    bench(g, k, 324, 193, 246);
    const cup = elapsed > 0.68 ? "#d2a577" : "#865e4c";
    const reach = on ? 3.6 : 4.25;
    const lift = 27 * (1 - k.ease(t / 0.8)) + 30 * k.ease((t - reach - 0.7) / 0.8);
    g.save();
    g.translate(0, -lift);
    k.poly(
      g,
      [
        [389, 144],
        [454, 144],
        [449, 190],
        [398, 190],
      ],
      cup,
    );
    k.oval(g, 421, 144, 33, 6, cup);
    k.oval(g, 421, 144, 25, 3, wood);
    k.line(
      g,
      [
        [454, 151],
        [467, 153],
        [469, 166],
        [453, 173],
      ],
      cup,
      6,
    );
    g.restore();
    caption(
      g,
      k,
      on
        ? t < 2.75
          ? "放上湿坯 · 傍晚"
          : "次日 · 同一只杯"
        : ["傍晚", "夜间等待", "清晨"][Math.min(2, Math.floor(t / 2))],
      633,
      86,
    );
    if (t < 0.9 || t >= reach)
      k.line(
        g,
        [
          [616, 177],
          [521, 175],
          [455, 162 - lift],
        ],
        skin,
        11,
      );
  }

  function split(g, t, on, k) {
    const swing = (s) => Math.sin(s * Math.PI);
    k.rect(g, 0, 0, 400, 265, "#546f76");
    k.rect(g, 400, 0, 400, 265, "#8fa68b");
    bench(g, k, 24, 200, 175);
    const cycle = t / 1.5;
    function limb(side, phase) {
      const p = swing(phase),
        x = side === -1 ? 320 : 480,
        shoulderY = 170;
      const endY = 118 + 61 * p,
        offset = side === 1 && !on ? 28 : 0;
      k.person(g, x, 263, 1.45, side === -1 ? red : teal);
      k.line(
        g,
        [
          [x, shoulderY],
          [x - side * 41, shoulderY - 4],
          [400, endY + offset],
        ],
        skin,
        12,
      );
      if (side === -1) {
        k.line(
          g,
          [
            [397, endY],
            [345, endY + 21],
          ],
          paper,
          4,
        );
        k.oval(g, 333, 210, 46, 11, amber);
        k.rect(g, 291, 210, 84, 24, red);
      } else {
        k.line(
          g,
          [
            [402, endY + offset],
            [445, endY + offset - 22],
          ],
          wood,
          6,
        );
        k.oval(g, 461, endY + offset - 33, 19, 25, paper);
        k.oval(g, 461, endY + offset - 33, 15, 20, teal);
      }
    }
    limb(-1, cycle);
    limb(1, cycle + (on ? 0 : 0.42));
    k.rect(g, 399, 0, 2, 265, ink);
  }

  function reaction(g, t, on, k) {
    const listener = on && t >= 2.2;
    room(g, k, listener ? "#637e76" : "#755f65");
    if (listener) {
      face(g, k, 426, 132, 1.63, -1);
      const y = 149 + 75 * k.ease((t - 2.65) / 1.9);
      k.line(
        g,
        [
          [464, 219],
          [491, 230],
          [507, y],
        ],
        teal,
        13,
      );
      k.oval(g, 508, y - 3, 9, 14, skin);
    } else {
      face(g, k, 354, 120, 1.47, 1, red);
      k.poly(
        g,
        [
          [369, 165],
          [462, 156],
          [466, 208],
          [374, 215],
        ],
        paper,
      );
      for (let i = 0; i < 3; i++)
        k.line(
          g,
          [
            [384, 173 + i * 9],
            [443, 169 + i * 9],
          ],
          wood,
          2,
        );
      k.line(
        g,
        [
          [279, 229],
          [292, 179],
          [319, 154],
        ],
        ink,
        5,
      );
    }
  }

  function insert(g, t, on, k) {
    const tight = on && t >= 2.05 && t < 4.18;
    room(g, k);
    shot(g, tight ? 445 : 400, tight ? 161 : 133, tight ? 3.55 : 1, () => {
      bench(g, k, 187, 199, 417);
      k.rect(g, 323, 105, 165, 88, ink);
      k.rect(g, 351, 90, 62, 17, ink);
      k.oval(g, 374, 147, 31, 31, "#81a09a");
      k.oval(g, 374, 147, 21, 21, "#38565b");
      k.rect(g, 432, 129, 7, 39, paper);
      k.poly(
        g,
        [
          [445, 146],
          [453, 140],
          [453, 144],
          [462, 144],
          [462, 149],
          [453, 149],
          [453, 153],
        ],
        amber,
      );
      const x = 523 - 82 * k.ease((t - 1.3) / 3.4);
      k.poly(
        g,
        [
          [x, 132],
          [x + 12, 126],
          [x + 35, 126],
          [x + 35, 163],
          [x, 163],
        ],
        "#b76a55",
      );
      for (let i = 0; i < 3; i++) k.rect(g, x + 6 + i * 7, 129, 4, 7, amber);
      k.line(
        g,
        [
          [564, 187],
          [x + 34, 152],
        ],
        skin,
        11,
      );
    });
  }

  function montage(g, t, on, k) {
    const period = on ? (t < 2 ? 0 : t < 4 ? 1 : 2) : 0,
      height = [83, 121, 67][period];
    room(g, k, "#a9b59c");
    k.rect(g, 409, 31, 40, 201, wood);
    for (let i = 0; i < period + 1; i++)
      k.line(
        g,
        [
          [409, 177 - i * 26],
          [429, 177 - i * 26],
        ],
        paper,
        3,
      );
    k.person(g, 372, 222, height / 100, period === 2 ? red : teal);
    k.person(g, 495, 222, period === 2 ? 1.4 : period === 1 ? 1.4 : 1.09, period === 2 ? teal : red);
    const local = on ? t % 2 : t;
    k.line(
      g,
      [
        [482, 151],
        [455, 147],
        [424, 224 - height - 4 * k.ease(local / 0.9)],
      ],
      skin,
      7,
    );
    k.line(
      g,
      [
        [423, 224 - height],
        [414, 219 - height],
      ],
      ink,
      3,
    );
    caption(g, k, ["哥哥量妹妹", "妹妹接过铅笔", "轮到下一代"][period], 627, 85);
  }

  function replay(g, t, on, k) {
    const repeat = t >= 3;
    const race = repeat ? (on ? 1.0 + (t - 3) * 0.45 : t - 3) : t;
    const pass = k.ease((race - 1.3) / 0.6),
      side = repeat && on;
    room(g, k, "#7c9b92", "#b27359");
    for (let lane = -1; lane <= 2; lane++) {
      const ends = side
        ? [
            [0, 220 + lane * 24],
            [800, 220 + lane * 24],
          ]
        : [
            [367 + lane * 28, 106],
            [334 + lane * 159, 269],
          ];
      k.line(g, ends, paper, 2);
    }
    shot(g, side ? 407 : 400, side ? 147 : 131, side ? 2.05 : 1, () => {
      const a = 238 + race * 77,
        b = 370 + race * 43;
      const project = (x) => (side ? x : 370 + (x - 350) * 0.5);
      const base = side ? 213 : 165 + race * 24;
      const lead = side ? 0 : 16,
        grip = a + 48 + (b - 28 - a - 48) * pass;
      k.person(g, project(b), base - lead, 1.1, red);
      k.person(g, project(a), base, 1.08, teal);
      const y = base - 65 - lead * pass;
      k.line(
        g,
        [
          [project(a + 8), base - 70],
          [project(a + 24), base - 57],
          [project(grip - 22 * pass), y],
        ],
        skin,
        7,
      );
      k.line(
        g,
        [
          [project(b - 8), base - lead - 69],
          [project(b - 17), base - lead - 55],
          [project(grip + 34 + 15 * (1 - pass)), y - 4],
        ],
        skin,
        7,
      );
      k.line(
        g,
        [
          [project(grip), y],
          [project(grip + 34), y - 4],
        ],
        amber,
        8,
      );
    });
    if (repeat) caption(g, k, on ? "侧面细节回放 · 慢放" : "全景回放 · 原速", 635, 40);
  }

  function classroom(g, k, newRoom, t) {
    room(g, k, newRoom ? "#8ca298" : "#a2a28b", newRoom ? "#8c8e76" : "#9c846b");
    windowpane(g, k, 117, 37, 171, 99);
    if (newRoom) {
      for (let j = 0; j < 2; j++) {
        k.rect(g, 419, 99 + j * 48, 172, 6, ink);
        for (let i = 0; i < 9; i++)
          k.rect(g, 427 + i * 17, 79 + j * 48 - (i % 3) * 4, 12, 20 + (i % 3) * 4, [teal, red, paper][i % 3]);
      }
      k.person(g, 359 + 7 * k.ease((t - 3) / 2), 216, 0.91, teal);
    } else {
      for (let i = 0; i < 3; i++) bench(g, k, 314 + i * 102, 165, 74);
      k.rect(g, 424, 45, 139, 65, ink);
      k.line(
        g,
        [
          [440, 77],
          [480, 72],
        ],
        paper,
        2,
      );
    }
  }
  let dissolveLayer;
  function dissolve(g, t, on, k) {
    const proportion = on ? k.ease((t - 2.15) / 1.7) : +(t >= 3);
    classroom(g, k, false, t);
    if (proportion <= 0) return;
    if (!dissolveLayer) {
      dissolveLayer = document.createElement("canvas");
      dissolveLayer.width = 800;
      dissolveLayer.height = 265;
    }
    classroom(dissolveLayer.getContext("2d"), k, true, t);
    g.save();
    g.globalAlpha = proportion;
    g.drawImage(dissolveLayer, 0, 0);
    g.restore();
  }

  function association(g, t, on, k) {
    room(g, k, "#668685");
    if (t < 2 || t >= 4.15) {
      face(g, k, 391, 134, 2.34, 0.3);
      return;
    }
    if (!on) {
      k.oval(g, 394, 103, 64, 54, ink);
      k.rect(g, 330, 102, 128, 87, ink);
      k.oval(g, 394, 105, 59, 49, "#a4b39b");
      k.rect(g, 335, 104, 118, 79, "#a4b39b");
      for (let i = 0; i < 7; i++)
        k.line(
          g,
          [
            [341 + i * 18, 91],
            [341 + i * 18, 184],
          ],
          ink,
          3,
        );
      k.line(
        g,
        [
          [346, 145],
          [440, 145],
        ],
        wood,
        4,
      );
    } else {
      windowpane(g, k, 255, 47, 260, 143);
      const x = 327 + (t - 2) * 60,
        y = 128 - (t - 2) * 22,
        s = Math.sin(t * 7) * 8;
      k.line(
        g,
        [
          [x - 14, y + s],
          [x, y + 5],
          [x + 16, y + s - 3],
        ],
        ink,
        4,
      );
    }
  }
  function reverse(g, t, on, k) {
    const answer = t >= 2.2 && t < 4.3;
    room(g, k, "#66857d");
    if (!on) {
      face(g, k, 248, 146, 1.12, 1, red);
      face(g, k, 536, 146, 1.12, -1, teal);
    } else {
      const x = answer ? 467 : 333;
      face(g, k, x, 128, 1.84, answer ? -1 : 1, answer ? teal : red);
      k.oval(g, answer ? 94 : 693, 228, 57, 77, "#3d6160");
    }
    caption(
      g,
      k,
      answer ? "舞者停了一拍，再回答。" : t < 2.2 ? "导演问：想再试哪一段？" : "导演等她说完。",
      400,
      42,
    );
  }
  function freeze(g, t, on, k) {
    const motion = on && t >= 2.55 && t < 4.25 ? 2.55 : on && t >= 4.25 ? t - 1.7 : t;
    room(g, k, "#4b636a", wood);
    const height = 70 * Math.sin(Math.PI * k.ease((motion - 1.45) / 2.2));
    k.person(g, 292 + motion * 18, 220 - height, 1.24, amber);
    k.line(
      g,
      [
        [295 + motion * 18, 145 - height],
        [324 + motion * 18, 109 - height],
      ],
      amber,
      7,
    );
    k.person(g, 605, 224, 0.71, paper);
    k.line(
      g,
      [
        [609, 199],
        [624, 207 - height * 0.14],
        [629, 217 - height * 0.24],
      ],
      paper,
      4,
    );
    if (on && t >= 2.55 && t < 4.25) caption(g, k, "定格", 698, 49);
  }

  Object.assign((window.TechniqueScenes ||= {}), {
    "cut-action": edit(
      [
        "动作接剪",
        "换机位时重复下压",
        "换机位后接着下压",
        "盯住模具到饼面的距离。切进近景之后，模具有没有突然抬回去？",
      ],
      [
        [2.8, "中景"],
        [6, "近景 · 重复"],
      ],
      [
        [2.8, "中景"],
        [6, "近景 · 接续"],
      ],
      action,
    ),
    "cut-eyeline": edit(
      ["视线匹配", "仰头接低架", "仰头接高架", "孩子抬眼后，接哪个高度的架子，你更容易判断纸鹤在哪里？"],
      [
        [2, "看向上方"],
        [4.55, "低架"],
        [6, "孩子"],
      ],
      [
        [2, "看向上方"],
        [4.55, "高架"],
        [6, "孩子"],
      ],
      eyeline,
    ),
    "cut-jump": edit(
      [
        "同机位跳切",
        "一条看完",
        "删去换姿势过程",
        "看站牌和长椅的位置，再看人的姿势。画面里哪些东西告诉你被剪掉的是等待时间？",
      ],
      [[6, "同一段等车"]],
      [
        [1.95, "坐好"],
        [3.9, "换个坐姿"],
        [6, "躺上长椅"],
      ],
      jump,
    ),
    "cut-ellipse": edit(
      [
        "省略中间过程",
        "用天色表现整夜",
        "从傍晚直接到次日",
        "杯子上架与取下之间，两版各用了多少画面？次日字幕和干坯的颜色一起交代了什么？",
      ],
      [
        [2, "傍晚"],
        [4, "等待"],
        [6, "清晨"],
      ],
      [
        [2.75, "放上湿坯"],
        [6, "取下干坯"],
      ],
      ellipse,
    ),
    "cut-split": edit(
      [
        "动作对齐的分屏",
        "高度和时机错开",
        "在中线接成一个动作",
        "只盯中间那条竖缝。左手和右手何时像同一条连续的动作线？",
      ],
      [[6, "左右分别起落"]],
      [[6, "左右同高、同时起落"]],
      split,
    ),
    "cut-reaction": edit(
      [
        "把剪点交给听者",
        "停在念名单的人",
        "切到没有被念到的人",
        "念名字的时间相同。哪一版能看到听者举到一半的手怎样放下？",
      ],
      [[6, "台上念名单"]],
      [
        [2.2, "台上念名单"],
        [6, "台下的反应"],
      ],
      reaction,
    ),
    "cut-insert": edit(
      [
        "插入关键细节",
        "全景完成装卡",
        "插入卡槽方向",
        "要装入存储卡时，看特写中卡槽旁的箭头。回到全景后，那只手的动作是否更清楚？",
      ],
      [[6, "装卡过程"]],
      [
        [2.05, "机身"],
        [4.18, "卡槽标识"],
        [6, "回到机身"],
      ],
      insert,
    ),
    "cut-montage": edit(
      [
        "用蒙太奇压缩一段生活",
        "只看一次量身高",
        "跳过几年再回到门框",
        "门框和铅笔一直在，握铅笔的人却变了。哪次切换让你意识到时间跨过了一代？",
      ],
      [[6, "第一次量身高"]],
      [
        [2, "童年"],
        [4, "长大"],
        [6, "下一代"],
      ],
      montage,
    ),
    "cut-replay": edit(
      [
        "换角度回放关键动作",
        "重复原速全景",
        "慢放交棒局部",
        "第一遍跟完整场动作。第二遍从近侧观察手和接力棒，哪只手先抓住？",
      ],
      [
        [3, "比赛"],
        [6, "原速全景再看"],
      ],
      [
        [3, "比赛"],
        [6, "侧面细节慢放"],
      ],
      replay,
    ),
    "cut-dissolve": edit(
      [
        "叠化过渡",
        "直接切到阅读室",
        "两段画面短暂重叠",
        "盯住窗棂。在旧桌子和新书架同时出现的那一刻，两间屋子有了什么联系？",
      ],
      [
        [3, "旧教室"],
        [6, "新阅读室"],
      ],
      [
        [2.15, "旧教室"],
        [3.85, "重叠"],
        [6, "新阅读室"],
      ],
      dissolve,
    ),
    "cut-association": edit(
      [
        "用相邻画面改变含义",
        "面孔接空笼",
        "同一面孔接飞鸟",
        "首尾是完全相同的表情。只换了中间一个镜头，你会怎样形容她的心情？",
      ],
      [
        [2, "同一张脸"],
        [4.15, "空鸟笼"],
        [6, "同一张脸"],
      ],
      [
        [2, "同一张脸"],
        [4.15, "鸟飞出窗"],
        [6, "同一张脸"],
      ],
      association,
    ),
    "cut-reverse": edit(
      [
        "正反打",
        "双人同框",
        "对向机位轮流看",
        "看导演和舞者在各自的单人镜头中分别朝哪边看。切来切去时，两人还像在相互看着吗？",
      ],
      [[6, "双人镜头"]],
      [
        [2.2, "导演"],
        [4.3, "舞者"],
        [6, "导演"],
      ],
      reverse,
    ),
    "cut-freeze": edit(
      [
        "定格留看",
        "连续运动",
        "跳到最高点时停住",
        "舞者腾空时，留意台边小观众也抬起了一只脚。哪一版给你更多时间看到它？",
      ],
      [[6, "动作连续"]],
      [
        [2.55, "起跳"],
        [4.25, "定格"],
        [6, "落地"],
      ],
      freeze,
    ),
  });
})();
