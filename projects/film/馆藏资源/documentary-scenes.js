"use strict";
(() => {
  const ink = "#19383b",
    dark = "#305458",
    teal = "#438a85",
    mint = "#a8c9aa",
    cream = "#f4ecd1";
  const gold = "#ecc06e",
    coral = "#da8262",
    plum = "#8d6883",
    sky = "#89adb8",
    paper = "#d9c6a5";
  const ramp = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a)));
  const lerp = (a, b, p) => a + (b - a) * p;
  function tools(g, k) {
    const box = (x, y, w, h, c) => k.rect(g, x, y, w, h, c);
    const oval = (x, y, rx, ry, c) => k.oval(g, x, y, rx, ry, c);
    const line = (points, c, w = 3) => k.line(g, points, c, w);
    const poly = (points, c) => k.poly(g, points, c);
    const text = (s, x, y, size = 21, c = ink, align = "left") =>
      k.label(g, s, x, y, { size, color: c, align });
    const person = (x, y, s, c) => k.person(g, x, y, s, c);
    function transform(x, y, scale, angle, draw) {
      g.save();
      g.translate(x, y);
      g.scale(scale, scale);
      g.rotate(angle);
      draw();
      g.restore();
    }
    function clip(x, y, w, h, draw) {
      g.save();
      g.beginPath();
      g.rect(x, y, w, h);
      g.clip();
      draw();
      g.restore();
    }
    function background(c = paper) {
      box(0, 0, 800, 330, c);
    }
    function caption(s) {
      box(0, 277, 800, 53, ink);
      box(22, 294, 5, 21, gold);
      text(s, 41, 311, 22, cream);
    }
    function outline(x, y, w, h, c = ink, width = 3) {
      line(
        [
          [x, y],
          [x + w, y],
          [x + w, y + h],
          [x, y + h],
          [x, y],
        ],
        c,
        width,
      );
    }
    function pointer(x, y, targetX, targetY, s) {
      const w = s.length * 19 + 20;
      line(
        [
          [targetX, targetY],
          [x - 13, y + 5],
          [x, y + 5],
        ],
        gold,
        3,
      );
      box(x, y - 15, w, 32, ink);
      text(s, x + 9, y + 8, 18, cream);
    }
    return { box, oval, line, poly, text, person, transform, clip, background, caption, outline, pointer };
  }
  const scene = (title, a, b, watch, draw) => ({
    labels: [title, a, b, watch],
    draw(g, t, on, k) {
      draw(tools(g, k), t, on);
    },
  });
  function board(d, t) {
    d.box(86, 36, 620, 206, teal);
    d.box(97, 48, 597, 182, mint);
    d.poly(
      [
        [122, 70],
        [145, 70],
        [122, 95],
      ],
      coral,
    );
    for (const x of [241, 495]) {
      d.box(x, 109, 78, 48, ink);
      d.box(x + 9, 117, 60, 13, paper);
      const tabY = x === 495 ? 140 - 20 * ramp(t, 2.8, 5.5) : 120;
      d.box(x + 26, tabY, 26, 37, teal);
    }
    d.line(
      [
        [105, 198],
        [173, 198],
      ],
      teal,
      2,
    );
  }
  function desk(d) {
    d.background("#bcc5b2");
    d.box(0, 191, 800, 86, paper);
    d.line(
      [
        [0, 193],
        [800, 193],
      ],
      teal,
      3,
    );
  }
  function cup(d, cracked) {
    d.oval(50, -8, 31, 30, teal);
    d.oval(51, -8, 20, 19, paper);
    d.poly(
      [
        [-52, -48],
        [42, -48],
        [35, 35],
        [-42, 35],
      ],
      teal,
    );
    d.oval(-5, -48, 48, 8, mint);
    d.line(
      [
        [-43, 32],
        [35, 32],
      ],
      ink,
      4,
    );
    if (cracked)
      d.line(
        [
          [-1, -45],
          [-10, -19],
          [4, -12],
          [-6, 12],
        ],
        cream,
        4,
      );
  }
  function paperBall(d, x, y) {
    d.poly(
      [
        [x - 17, y - 5],
        [x - 7, y - 16],
        [x + 8, y - 13],
        [x + 18, y - 1],
        [x + 12, y + 12],
        [x - 8, y + 13],
      ],
      cream,
    );
    d.line(
      [
        [x - 7, y - 12],
        [x, y],
        [x + 10, y - 6],
      ],
      teal,
      2,
    );
  }
  function street(d, x, y, s) {
    d.transform(x, y, s, 0, () => {
      d.box(0, 0, 280, 130, sky);
      d.box(0, 99, 280, 31, teal);
      for (let i = 0; i < 4; i++) {
        const bx = i * 68 + 5;
        d.box(bx, 27 + (i % 2) * 12, 57, 75 - (i % 2) * 12, i % 2 ? paper : cream);
        for (let j = 0; j < 2; j++) d.box(bx + 11 + j * 24, 49, 12, 19, dark);
      }
      d.box(230, 64, 3, 44, ink);
      d.box(216, 58, 31, 14, gold);
    });
  }
  function wheelCar(d, x, y, color) {
    d.box(x - 28, y - 27, 54, 16, color);
    d.poly(
      [
        [x - 14, y - 26],
        [x - 5, y - 39],
        [x + 10, y - 39],
        [x + 17, y - 26],
      ],
      color,
    );
    d.oval(x - 17, y - 8, 8, 8, ink);
    d.oval(x + 16, y - 8, 8, 8, ink);
  }
  function ruler(d, x, y, w, step) {
    d.line(
      [
        [x, y],
        [x + w, y],
      ],
      ink,
      2,
    );
    for (let i = 0; i <= Math.floor(w / step); i++)
      d.line(
        [
          [x + i * step, y],
          [x + i * step, y + (i % 5 === 0 ? 13 : 6)],
        ],
        ink,
        2,
      );
  }
  const lux = [14, 18, 31, 52, 72, 90, 78, 61, 48, 44, 26, 19];
  const toneFor = (v) => 200 + v * 5;
  const sonify = scene(
    "让数据变成能听的变化",
    "只看光照曲线",
    "光越强，音越高",
    "打开声音，听游标扫过峰顶时音高怎样变化。两版用的是同一组示例读数。",
    (d, t, on) => {
      d.background(cream);
      d.line(
        [
          [84, 43],
          [84, 218],
          [641, 218],
        ],
        ink,
        3,
      );
      const xy = (i) => [100 + i * 47, 212 - lux[i] * 1.65];
      d.line(
        lux.map((v, i) => xy(i)),
        teal,
        5,
      );
      const index = Math.min(11, Math.floor(t * 2));
      const [x, y] = xy(index);
      d.line(
        [
          [x, 45],
          [x, 213],
        ],
        coral,
        2,
      );
      d.oval(x, y, 8, 8, coral);
      d.text("光照", 36, 39, 18);
      d.text("采样序号", 548, 250, 18);
      d.text(String(index + 1), x, 238, 16, ink, "center");
      if (on) {
        const f = toneFor(lux[index]);
        d.box(650, 51, 130, 167, ink);
        d.text("音高", 715, 78, 19, cream, "center");
        const yy = 168 - (f - 200) * 0.13;
        d.line(
          [
            [668, yy],
            [755, yy],
          ],
          gold,
          3,
        );
        d.oval(708, yy, 7, 7, coral);
        d.text(f + " Hz", 715, 198, 21, gold, "center");
      }
      d.caption(on ? "每个采样点对应一个音高，纵向色线标出当前读数" : "只保留光照曲线与游标，跟踪亮度的变化");
    },
  );
  sonify.notes = (on) =>
    on
      ? lux.map((v, i) => ({
          at: i * 0.5 + 0.025,
          f: toneFor(v),
          to: toneFor(v),
          len: 0.24,
          wave: "sine",
          amp: 0.063,
        }))
      : [];

  Object.assign((window.TechniqueScenes ||= {}), {
    "doc-orient": scene(
      "先定位，再看局部",
      "直接进入局部",
      "先见全貌，再对准右侧",
      "特写里两个卡扣形状一样。首个全景中的三角地标怎样帮助你判断现在看的是哪一个？",
      (d, t, on) => {
        d.background(paper);
        const z = on ? 1 + 1.15 * ramp(t, 1.8, 3.1) : 2.15;
        const x = lerp(0, 400 - 534 * 2.15, (z - 1) / 1.15),
          y = lerp(0, 140 - 132 * 2.15, (z - 1) / 1.15);
        d.clip(0, 0, 800, 276, () => d.transform(x, y, z, 0, () => board(d, t)));
        if (on && t < 2.8) {
          d.outline(473, 90, 125, 87, gold, 5);
          d.text("右侧", 605, 120, 22);
        }
        if (on && t >= 2.8) {
          d.box(581, 34, 179, 91, ink);
          d.transform(573, 26, 0.25, 0, () => board(d, t));
          d.outline(691, 48, 32, 23, gold, 2);
          d.text("全图定位", 669, 111, 16, cream, "center");
        }
        d.caption(
          on
            ? t < 1.8
              ? "整体 · 左上三角作地标，目标在模型右侧"
              : "局部 · 同一朝向，插图标出取景位置"
            : "局部很清楚，但两个卡扣看起来相同",
        );
      },
    ),
    "doc-chapters": scene(
      "按观众要找的任务分章",
      "按等长时间切段",
      "按任务完成点分章",
      "观察下方章界是否切断摆放动作。想直接复核清单时，你会跳到哪里？",
      (d, t, on) => {
        d.background(paper);
        d.box(88, 49, 362, 151, cream);
        d.outline(88, 49, 362, 151, teal);
        const home = [
            [168, 85],
            [331, 153],
            [224, 117],
          ],
          dest = [
            [170, 112],
            [268, 112],
            [363, 112],
          ];
        for (let i = 0; i < 3; i++) {
          const f = ramp(t, 1.15 + i * 0.75, 1.9 + i * 0.75);
          d.outline(dest[i][0] - 27, 85, 54, 55, mint);
          d.oval(
            lerp(home[i][0], dest[i][0], f),
            lerp(home[i][1], dest[i][1], f),
            17,
            17,
            [coral, teal, gold][i],
          );
        }
        d.box(493, 48, 199, 155, cream);
        d.text("核对表", 520, 81, 22);
        for (let i = 0; i < 3; i++) {
          d.outline(522, 99 + i * 28, 15, 15, ink, 2);
          d.line(
            [
              [555, 107 + i * 28],
              [641, 107 + i * 28],
            ],
            teal,
            2,
          );
          if (t >= 3.6 + i * 0.68)
            d.line(
              [
                [519, 103 + i * 28],
                [527, 112 + i * 28],
                [543, 92 + i * 28],
              ],
              coral,
              3,
            );
        }
        const bounds = on ? [0, 1.15, 3.6, 6] : [0, 2, 4, 6],
          names = on ? ["清点", "摆放", "复核"] : ["第一段", "第二段", "第三段"];
        for (let i = 0; i < 3; i++) {
          const x = 68 + 109 * bounds[i],
            w = 109 * (bounds[i + 1] - bounds[i]);
          const active = t >= bounds[i] && (t < bounds[i + 1] || i === 2);
          d.box(x, 222, w - 3, 32, active ? dark : mint);
          d.text(names[i], x + w / 2, 245, 17, active ? cream : ink, "center");
        }
        d.line(
          [
            [68 + t * 109, 219],
            [68 + t * 109, 259],
          ],
          coral,
          3,
        );
        d.caption(on ? "章界跟着桌面状态改变，每段可以单独找回" : "固定每两秒换章，手头的任务仍可能没有结束");
      },
    ),
    "doc-diagram": scene(
      "用示意图补上遮挡",
      "只拍遮挡着的外壳",
      "同向剖面 → 回实物",
      "剖面中的弹簧方向、盒盖朝向，能否与切回的纸盒对上？",
      (d, t, on) => {
        desk(d);
        const cut = on && t >= 1.6 && t < 4.4;
        const p = ramp(t, 1.2, 4.75),
          top = 105 + 43 * p;
        d.box(281, 163, 239, 72, teal);
        d.box(288, 153, 224, 15, ink);
        if (cut) {
          d.box(300, 151, 199, 72, paper);
          const pts = [[394, top + 8]];
          for (let j = 1; j < 11; j++) pts.push([j % 2 ? 369 : 420, top + 8 + ((209 - top - 8) * j) / 11]);
          pts.push([394, 209]);
          d.line(pts, ink, 4);
          d.pointer(574, 126, 419, 175, "弹簧");
        }
        d.box(267, top, 267, 14, cut ? gold : coral);
        d.poly(
          [
            [283, top + 2],
            [300, top + 2],
            [283, top + 12],
          ],
          ink,
        );
        if (!cut && t < 4.7) {
          d.oval(414, top - 14, 82, 30, gold);
          d.box(454, top - 31, 120, 35, gold);
        }
        if (cut) {
          d.box(64, 43, 144, 40, ink);
          d.text("结构示意", 136, 70, 22, cream, "center");
        }
        d.caption(
          cut
            ? "同方向侧剖图 · 盖子下移时，弹簧受压"
            : t < 4.4
              ? "手掌和盒壁挡住内部关系"
              : "回到实拍位置，盖子已经合拢",
        );
      },
    ),
    "doc-real-time": scene(
      "关键动作保留连续时间",
      "剪掉穿越槽口的中段",
      "原速保留手势首尾",
      "纸卡什么时候穿出右侧？在有跳切的版本里，你能从画面本身判断吗？",
      (d, t, on) => {
        desk(d);
        d.box(281, 173, 186, 22, teal);
        d.box(301, 64, 32, 119, ink);
        d.box(415, 64, 32, 119, ink);
        const p = on ? ramp(t, 0.7, 5.3) : t < 2.6 ? ramp(t, 0.7, 5.3) : 0.8 + 0.2 * ramp(t, 2.6, 5.3);
        const x = lerp(105, 520, p);
        d.box(x, 111, 111, 24, gold);
        d.line(
          [
            [x + 9, 124],
            [x + 41, 124],
          ],
          coral,
          3,
        );
        d.box(301, 113, 32, 17, teal);
        d.box(415, 113, 32, 17, teal);
        d.line(
          [
            [115, 235],
            [661, 235],
          ],
          mint,
          4,
        );
        d.oval(115 + 546 * p, 235, 8, 8, coral);
        if (!on && t >= 2.6) d.text("已省略", 628, 93, 20);
        d.caption(
          on
            ? "一次原速记录，从触到槽口拍到完全穿出"
            : t < 2.6
              ? "起始 · 纸卡开始靠近"
              : "镜头直接跳到穿出之后，跳过了中间的动作",
        );
      },
    ),
    "doc-compare": scene(
      "同一位置做前后对照",
      "换角度、换距离",
      "杯把与垫纸边缘对齐",
      "切换前后图时盯住杯把。哪一版能只比较裂口的变化？",
      (d, t, on) => {
        const after = t >= 3;
        d.background(after && !on ? sky : paper);
        const x = after && !on ? 474 : 384,
          y = after && !on ? 135 : 138,
          s = after && !on ? 1.53 : 1.25,
          a = after && !on ? -0.36 : 0;
        d.transform(x, y, s, a, () => {
          d.box(-123, -72, 247, 143, cream);
          d.line(
            [
              [-105, 52],
              [108, 52],
            ],
            mint,
            2,
          );
          cup(d, !after);
        });
        if (on) {
          d.line(
            [
              [252, 212],
              [278, 212],
              [278, 224],
            ],
            coral,
            2,
          );
          d.line(
            [
              [517, 65],
              [517, 78],
              [539, 78],
            ],
            coral,
            2,
          );
        }
        d.text(after ? "复拍 · 6 月 12 日" : "原照 · 6 月 3 日", 64, 50, 20);
        d.box(128, 241, 542, 4, mint);
        d.oval(128 + 542 * (t / 6), 243, 6, 6, teal);
        d.caption(on ? "杯把位置、画面倍率和垫纸边保持一致" : "复拍改变构图，杯沿会跟着整个画面移动");
      },
    ),
    "doc-test": scene(
      "先让观众预测，再揭晓",
      "开场就放手",
      "先看条件，留一拍作答",
      "在 B 版松手前说出你的预测，再看同一幅画面里的落桌次序。",
      (d, t, on) => {
        desk(d);
        const start = on ? 2.8 : 0.35,
          p = ramp(t, start, start + 2.65),
          q = ramp(t, start, start + 1.18);
        d.line(
          [
            [225, 74],
            [553, 74],
          ],
          mint,
          2,
        );
        d.transform(283 + Math.sin(p * 13) * 18, 79 + p * 102, 1, 0.23 * Math.sin(p * 13), () =>
          d.poly(
            [
              [-42, 1],
              [-17, -7],
              [42, -4],
              [27, 5],
            ],
            cream,
          ),
        );
        paperBall(d, 516, 77 + q * q * 104);
        if (on && t < start) {
          d.outline(213, 45, 352, 54, teal, 2);
          d.text("谁会先落桌？", 400, 245, 23, ink, "center");
        }
        d.caption(
          on && t < start
            ? "你猜平纸先落地、纸团先落地，还是两者同时落地？"
            : p < 1
              ? "两者从同样的高度松开，比较触桌时间"
              : "纸团先到，平纸随后触桌",
        );
      },
    ),
    "doc-intervals": scene(
      "压缩时间，保留时间刻度",
      "等帧播放，时间藏起来",
      "实时时标，标出缺拍",
      "中间的两张照片之间隔了多久？留意融冰变化与真实间隔。",
      (d, t, on) => {
        const i = Math.min(3, Math.floor(t / 1.5));
        const minutes = [0, 10, 30, 40][i];
        const s = 1 - minutes * 0.015;
        desk(d);
        d.line(
          [
            [245, 138],
            [265, 138],
            [265, 118],
          ],
          teal,
          3,
        );
        d.oval(402, 199, 47 + minutes * 1.8, 9 + minutes * 0.26, sky);
        d.transform(401, 192, s, 0, () => {
          d.poly(
            [
              [-50, 0],
              [-50, -73],
              [-18, -92],
              [48, -83],
              [48, -12],
              [20, 5],
            ],
            mint,
          );
          d.line(
            [
              [-50, -73],
              [18, -61],
              [48, -83],
            ],
            cream,
            3,
          );
          d.line(
            [
              [18, -61],
              [18, 3],
            ],
            cream,
            3,
          );
        });
        for (let n = 0; n < 4; n++) {
          const xx = on ? 189 + [0, 10, 30, 40][n] * 10.2 : 190 + n * 136;
          d.oval(xx, 239, n === i ? 9 : 5, n === i ? 9 : 5, n === i ? coral : teal);
          d.text(on ? ["0", "10", "30", "40 分"][n] : String(n + 1), xx, 264, 16, ink, "center");
        }
        if (on && i >= 2) d.text("20 分钟处缺拍", 527, 79, 18);
        d.caption(
          on
            ? "采样时刻随画面保留，10 到 30 分钟之间有一段空白"
            : "四张照片等长播放，大小突变容易被误读成融化加快",
        );
      },
    ),
    "doc-oral": scene(
      "由原声口述带动画面",
      "提到旧物就立刻配照片",
      "让停顿留在空踏板上",
      "字幕表示原话和停顿。第二版的照片推迟到哪一个词之后才出现？",
      (d, t, on) => {
        const photo = on ? t >= 4.05 : t >= 1.3;
        d.background(photo ? plum : paper);
        if (!photo) {
          d.box(214, 95, 358, 20, ink);
          d.line(
            [
              [248, 114],
              [231, 219],
            ],
            teal,
            7,
          );
          d.line(
            [
              [539, 114],
              [556, 219],
            ],
            teal,
            7,
          );
          d.oval(389, 173, 38, 31, teal);
          d.oval(389, 173, 27, 21, paper);
          d.box(332, 205 + 2 * Math.sin(t * 3), 114, 10, ink);
        } else {
          d.transform(400, 134, 1, -0.06, () => {
            d.box(-120, -83, 240, 165, cream);
            d.box(-103, -66, 206, 122, teal);
            d.person(-2, 41, 0.94, gold);
            d.text("家中旧照", 0, 73, 16, ink, "center");
          });
        }
        const words = t < 1.6 ? "「这台机器……」" : t < 4.05 ? "〔停顿〕" : "「是我妈妈留下的。」";
        d.text(words, 400, 254, 24, photo ? cream : ink, "center");
        d.caption(on ? "听说话者何时点明人物，再让画面跟上" : "还没有说到是谁，照片已经给出了答案");
      },
    ),
    "doc-archive": scene(
      "让观众辨认档案、证言与重现",
      "画面都套同一层旧色",
      "切换材料时标明身份",
      "最后一幕的窗内灯光，来自当年拍下的影像，还是根据回忆绘制的示意？",
      (d, t, on) => {
        const i = Math.min(2, Math.floor(t / 2));
        d.background(on ? [paper, mint, dark][i] : "#ae9980");
        if (i === 0) {
          d.transform(277 + 3 * Math.sin(t), 72, 1, -0.035, () => {
            d.box(-11, -11, 302, 156, cream);
            street(d, 0, 0, 1);
          });
        }
        if (i === 1) {
          d.person(365, 228, 1.65, on ? teal : ink);
          d.box(459, 105, 28, 87, ink);
          d.oval(474, 99, 18, 25, on ? coral : paper);
          d.text("“我记得窗里有盏灯。”", 409, 254, 17, on ? ink : cream, "center");
        }
        if (i === 2) {
          d.box(319, 52, 165, 159, ink);
          d.box(331, 64, 141, 134, on ? gold : paper);
          d.box(393, 64, 8, 134, ink);
          d.poly(
            [
              [346, 151],
              [368, 118],
              [390, 152],
            ],
            coral,
          );
          d.line(
            [
              [367, 151],
              [367, 183],
            ],
            ink,
            3,
          );
        }
        if (on) {
          d.box(32, 30, 239, 35, ink);
          d.text(["旧街照片 · 材料示例", "口述 · 街坊回忆", "据口述绘制 · 重现"][i], 45, 55, 19, cream);
        }
        d.caption(
          on ? "演示用材料依次标明来历，留意证据能支持到哪一步" : "同一种旧色贯穿照片、受访者与重现场景",
        );
      },
    ),
    "doc-scale": scene(
      "给尺度变化一个参照",
      "一路放大，没有比例尺",
      "每换尺度，带上标尺",
      "两版画面都在放大。刻度从厘米换成毫米时，你能估出网点实际有多大吗？",
      (d, t, on) => {
        d.background(cream);
        const z = 1 + 6 * ramp(t, 0.4, 5.4);
        const cx = 407,
          cy = 145;
        d.clip(50, 28, 700, 192, () =>
          d.transform(cx, cy, z, 0, () => {
            d.box(-360, -118, 710, 210, paper);
            d.line(
              [
                [-260, -40],
                [-94, 17],
                [-17, -15],
                [90, 36],
                [241, 3],
              ],
              sky,
              14,
            );
            d.line(
              [
                [-191, 69],
                [-62, 9],
                [12, 15],
                [200, -56],
              ],
              cream,
              5,
            );
            for (let i = -8; i <= 8; i++)
              for (let j = -4; j <= 4; j++) d.oval(i * 6, j * 6, 0.75, 0.75, teal);
          }),
        );
        if (on) {
          const mm = t < 2.2 ? 50 : t < 4.2 ? 10 : 5,
            w = mm * 1.3 * z;
          d.line(
            [
              [104, 232],
              [104, 242],
              [104 + w, 242],
              [104 + w, 232],
            ],
            ink,
            4,
          );
          d.text(t < 2.2 ? "5 厘米" : t < 4.2 ? "1 厘米" : "5 毫米", 109 + w, 249, 18);
        }
        d.caption(on ? "每个倍率都保留一条有单位的标尺" : "从图上的河道进入印刷网点，大小只能猜测");
      },
    ),
    "doc-sonify": sonify,
    "doc-work": scene(
      "跟着一次具体工作认识人物",
      "成品、人物、成品",
      "弹一声，倾听，再调整",
      "哪次重新伸手让你看出调音师还不满意？留意手停止动作的时刻。",
      (d, t, on) => {
        desk(d);
        const middle = t >= 1.65 && t < 3.8;
        if (!on && middle) {
          d.person(402, 238, 1.72, teal);
          d.text("调音师", 516, 156, 23);
        } else {
          d.box(168, 92, 455, 85, teal);
          d.box(201, 111, 324, 47, ink);
          const pluck = (t >= 0.3 && t < 1.5) || (t >= 3.9 && t < 4.8),
            v = pluck ? Math.sin(t * 35) * 6 : 0;
          d.line(
            [
              [192, 133],
              [343, 133 + v],
              [496, 133 - v],
              [603, 133],
            ],
            gold,
            3,
          );
          d.oval(604, 133, 13, 13, paper);
          const handX = on ? (middle ? 592 : lerp(386, 690, ramp(t, 4.75, 5.8))) : 690;
          d.box(handX, 57, 98, 25, coral);
          d.line(
            [
              [handX + 10, 73],
              [handX - 9, 107],
              [handX - 3, 126],
            ],
            coral,
            9,
          );
        }
        d.caption(
          on
            ? t < 1.65
              ? "第一声 · 手仍停在弦边"
              : middle
                ? "侧耳之后回到弦轴，补一次微调"
                : t < 4.8
                  ? "再弹一次，比对刚才的音"
                  : "确认完成，手终于离开"
            : "成品和肖像说明职业，判断的过程被省略",
        );
      },
    ),
    "doc-control": scene(
      "同一动作，比较两种条件",
      "换路面也换起点",
      "固定起点，只换路面",
      "读两次停点之前，先查两辆小车是否从同一条线释放。",
      (d, t, on) => {
        d.background(cream);
        const p = 1 - Math.pow(1 - ramp(t, 0.75, 5.4), 2);
        for (let i = 0; i < 2; i++) {
          const y = 114 + i * 103,
            start = on ? 168 : i === 0 ? 157 : 270,
            end = i ? 456 : 663;
          d.box(154, y + 1, 518, 14, i ? teal : sky);
          if (i)
            for (let q = 165; q < 665; q += 16)
              d.line(
                [
                  [q, y + 3],
                  [q + 6, y + 11],
                ],
                mint,
                2,
              );
          d.line(
            [
              [start, y - 46],
              [start, y + 14],
            ],
            coral,
            2,
          );
          wheelCar(d, lerp(start, end, p), y, i ? gold : coral);
          d.text(i ? "毛毡" : "光纸", 96, y, 19, ink, "center");
          ruler(d, 154, y + 22, 510, 18);
        }
        d.caption(
          on ? "小车、起点和刻度相同，只改变车道表面" : "两条红色释放线错开，起点也影响了停车位置",
        );
      },
    ),
    "doc-privacy": scene(
      "用取景与遮挡保护身份",
      "整张工作桌入画",
      "跟随遮挡保留模型",
      "镜头向右移时，角标是否始终被遮住，同时仍能看清模型拼接？名单用虚构代号演示。",
      (d, t, on) => {
        desk(d);
        const shift = lerp(25, -88, ramp(t, 0.2, 5.65));
        d.transform(shift, 0, 1, 0, () => {
          d.box(150, 66, 330, 137, teal);
          d.box(168, 80, 295, 108, mint);
          d.poly(
            [
              [185, 94],
              [209, 94],
              [185, 113],
            ],
            coral,
          );
          d.box(255, 118, 64, 25, ink);
          d.box(lerp(391, 317, ramp(t, 0.85, 4.7)), 120, 56, 21, gold);
          d.box(516, 63, 159, 149, ink);
          d.box(525, 74, 140, 115, cream);
          d.text("训练名单", 537, 101, 18);
          d.text("代号甲", 541, 135, 18);
          d.text("代号乙", 541, 163, 18);
          if (on) {
            d.box(522, 75, 146, 110, dark);
            d.text("已遮挡", 595, 137, 19, cream, "center");
          }
        });
        d.caption(on ? "遮挡跟随无关信息移动，保留模型的地标和动作" : "画框同时纳入模型与旁边的虚构训练名单");
      },
    ),
  });
  window.TechniqueScenes["doc-work"].notes = (on) =>
    (on
      ? [
          [0.35, 415],
          [3.92, 440],
        ]
      : [
          [0.35, 440],
          [3.92, 440],
        ]
    ).map(([at, f]) => ({ at, f, to: f, len: 0.63, wave: "triangle", amp: 0.068 }));
})();
