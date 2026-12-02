"use strict";
(() => {
  const ink = "#213136",
    teal = "#447978",
    mint = "#9cc5ae",
    white = "#f6edce";
  const gold = "#ebba61",
    red = "#ca7156",
    blue = "#527e9c",
    dusk = "#425862";
  const between = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a)));
  const mix = (a, b, p) => a + (b - a) * p;

  function paint(g, k) {
    const box = (x, y, w, h, c) => k.rect(g, x, y, w, h, c);
    const oval = (x, y, rx, ry, c) => k.oval(g, x, y, rx, ry, c);
    const line = (pts, c, w = 3) => k.line(g, pts, c, w);
    const polygon = (pts, c) => k.poly(g, pts, c);
    const text = (s, x, y, size = 22, c = white, align = "left") =>
      k.label(g, s, x, y, { size, color: c, align });
    const person = (x, y, scale, color) => k.person(g, x, y, scale, color);
    function cutaway(x, y, scale, angle, draw) {
      g.save();
      g.translate(x, y);
      g.scale(scale, scale);
      g.rotate(angle);
      draw();
      g.restore();
    }
    function room(wall = dusk, floor = teal) {
      box(0, 0, 800, 330, wall);
      box(0, 220, 800, 110, floor);
      line(
        [
          [0, 220],
          [800, 220],
        ],
        ink,
        4,
      );
    }
    function caption(s) {
      box(0, 277, 800, 53, ink);
      box(22, 294, 5, 21, gold);
      text(s, 41, 311, 23);
    }
    function signal(x, y, t, c = gold) {
      for (let i = 0; i < 3; i++) {
        const p = (t * 1.1 + i / 3) % 1;
        g.save();
        g.globalAlpha = 1 - p;
        g.beginPath();
        g.arc(x, y, 12 + 38 * p, -0.65, 0.65);
        g.lineWidth = 3;
        g.strokeStyle = c;
        g.stroke();
        g.restore();
      }
    }
    return { box, oval, line, polygon, text, person, cutaway, room, caption, signal };
  }
  function boat(d, x, y, s = 1) {
    d.cutaway(x, y, s, 0, () => {
      d.polygon(
        [
          [-46, -6],
          [43, -6],
          [22, 11],
          [-20, 13],
        ],
        white,
      );
      d.polygon(
        [
          [-29, -8],
          [10, -34],
          [13, -7],
        ],
        gold,
      );
      d.polygon(
        [
          [11, -34],
          [34, -8],
          [13, -7],
        ],
        red,
      );
    });
  }
  function clock(d, x, y, r, angle) {
    d.oval(x, y, r, r, gold);
    d.oval(x, y, r - 6, r - 6, white);
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6;
      d.line(
        [
          [x + (r - 15) * Math.sin(a), y - (r - 15) * Math.cos(a)],
          [x + (r - 10) * Math.sin(a), y - (r - 10) * Math.cos(a)],
        ],
        ink,
        2,
      );
    }
    d.line(
      [
        [x - (r - 23) * 0.52, y - 8],
        [x, y],
        [x + (r - 20) * Math.sin(angle), y - (r - 20) * Math.cos(angle)],
      ],
      ink,
      4,
    );
  }
  function doors(d, dark) {
    d.room(dark ? "#303b42" : "#79958c", dark ? "#424b4c" : "#a9a184");
    for (const [i, x] of [90, 310, 530].entries()) {
      d.box(x, 39, 142, 181, ink);
      d.box(x + 8, 47, 126, 173, dark ? "#465157" : teal);
      d.box(x + 20, 59, 98, 53, dark ? "#414c50" : "#558481");
      d.oval(x + 111, 147, 5, 5, gold);
      if (!dark) d.text(String(i + 1), x + 72, 96, 24, white, "center");
    }
    if (dark) {
      d.box(26, 26, 40, 12, mint);
      d.line(
        [
          [29, 41],
          [52, 49],
        ],
        mint,
        2,
      );
    }
  }
  function score(d, x, y, a = 0) {
    d.cutaway(x, y, 1, a, () => {
      d.box(-33, -38, 66, 77, white);
      for (let i = 0; i < 4; i++)
        d.line(
          [
            [-23, -15 + i * 6],
            [23, -15 + i * 6],
          ],
          teal,
          1,
        );
      d.oval(1, -2, 4, 3, ink);
      d.line(
        [
          [4, -2],
          [4, -19],
        ],
        ink,
        2,
      );
    });
  }
  function fan(d, x, y, t) {
    d.oval(x, y, 38, 38, ink);
    d.oval(x, y, 33, 33, mint);
    for (let i = 0; i < 3; i++) d.cutaway(x, y, 1, t * 4 + i * 2.094, () => d.oval(0, -15, 8, 16, teal));
    d.oval(x, y, 5, 5, gold);
    d.line(
      [
        [x, y + 35],
        [x, y + 74],
      ],
      ink,
      6,
    );
  }
  function cup(d, x, y) {
    d.oval(x + 30, y - 9, 19, 15, blue);
    d.oval(x + 30, y - 10, 11, 8, ink);
    d.polygon(
      [
        [x - 33, y - 31],
        [x + 27, y - 31],
        [x + 23, y + 17],
        [x - 24, y + 17],
      ],
      blue,
    );
    d.oval(x - 3, y - 30, 30, 6, mint);
  }
  function radio(d, x, y) {
    d.box(x, y, 165, 84, ink);
    d.box(x + 6, y + 6, 153, 72, red);
    for (let i = 0; i < 6; i++)
      d.line(
        [
          [x + 19, y + 19 + i * 8],
          [x + 87, y + 19 + i * 8],
        ],
        ink,
        3,
      );
    d.box(x + 99, y + 15, 45, 17, gold);
    d.oval(x + 122, y + 51, 16, 16, white);
    d.line(
      [
        [x + 67, y],
        [x + 135, y - 53],
      ],
      white,
      3,
    );
    d.line(
      [
        [x + 81, y + 62],
        [x + 89, y + 52],
        [x + 97, y + 57],
      ],
      white,
      2,
    );
  }
  function windowFrame(d) {
    d.box(165, 23, 470, 216, ink);
    d.box(178, 36, 444, 177, blue);
    d.box(379, 35, 12, 178, ink);
    d.box(151, 217, 498, 13, gold);
  }
  function fingers(d, x, y, t, flipped = false) {
    const tap = Math.max(0, 1 - Math.abs((t % 0.42) - 0.19) / 0.105);
    d.cutaway(x + (flipped ? -1 : 1) * tap * 10, y, flipped ? -1 : 1, 0, () => {
      d.box(-93, -13, 65, 25, red);
      d.oval(-20, 0, 26, 17, gold);
      for (let i = 0; i < 3; i++)
        d.line(
          [
            [-16, -9 + i * 8],
            [12 - i * 4, -9 + i * 8],
          ],
          gold,
          5,
        );
    });
  }
  const scene = (title, a, b, watch, draw) => ({
    labels: [title, a, b, watch],
    draw(g, t, on, k) {
      draw(paint(g, k), Math.min(t, 5.9999), on);
    },
  });
  Object.assign((window.TechniqueScenes ||= {}), {
    "story-goal": scene(
      "让目标碰上障碍",
      "直接漂到鱼塘",
      "遇栅后借叶过桥",
      "第二次接近横栅时，纸船利用了哪件刚出现的东西？",
      (d, t, on) => {
        d.room(mint, teal);
        d.box(0, 141, 800, 100, blue);
        d.oval(725, 189, 100, 65, blue);
        d.oval(742, 149, 17, 6, mint);
        if (on) {
          for (let i = 0; i < 5; i++) d.box(405, 134 + i * 18, 14, 13, ink);
          if (t > 2.8)
            d.cutaway(mix(348, 413, between(t, 2.8, 3.7)), 178, 1, -0.2, () => d.oval(0, 0, 57, 11, gold));
        }
        const x = on
          ? t < 2
            ? mix(90, 362, t / 2)
            : t < 3.8
              ? 361 + Math.sin(t * 7) * 2
              : mix(362, 695, between(t, 3.8, 6))
          : mix(90, 695, t / 6);
        boat(d, x, 187 + (on ? -20 * Math.sin(Math.PI * between(t, 3.8, 5)) : 0));
        d.caption(
          on
            ? t < 2
              ? "目标就在水道另一头"
              : t < 3.8
                ? "横栅挡住纸船，叶片漂来"
                : "纸船借叶越过横栅"
            : "水道一路畅通，纸船持续前行",
        );
      },
    ),
    "story-quest": scene(
      "用连续线索带路",
      "直接亮出计时器",
      "循线索逐次排除",
      "观察停摆的钟。哪个线索在第一种解释失效后还存在？",
      (d, t, on) => {
        const i = on ? Math.min(2, Math.floor(t / 2)) : 2;
        d.room(i === 0 ? dusk : i === 1 ? teal : "#876c52", "#a49471");
        if (i < 2) {
          clock(d, i === 0 ? 495 : 380, 125, i === 0 ? 53 : 85, 0);
          d.person(i === 0 ? 245 + t * 19 : 210, 244, 1.2, red);
          d.signal(i === 0 ? 630 : 604, 147, t);
        } else {
          d.box(247, 88, 250, 129, ink);
          d.box(263, 106, 218, 55, mint);
          d.text("00:0" + Math.max(0, 6 - Math.floor(t)), 370, 146, 39, ink, "center");
          d.oval(382, 77, 19, 11, red);
          d.signal(502, 136, t);
        }
        d.caption(
          i === 0
            ? "先循着滴答声走向圆钟"
            : i === 1
              ? "钟针已停住，滴答声仍从右边传来"
              : "声音来自仍在倒数的计时器",
        );
      },
    ),
    "story-payoff": scene(
      "埋伏笔，再回收",
      "停电后才出现票角",
      "先见夹票，再靠它认门",
      "结尾是同一排暗门。哪一个版本让你提前知道应找什么？",
      (d, t, on) => {
        const dark = t >= 2.8;
        doors(d, dark);
        if (on || dark) {
          const w = dark ? 30 : mix(62, 30, between(t, 0.4, 1.8));
          d.polygon(
            [
              [385, 204],
              [385 + w, 210],
              [385, 223],
            ],
            white,
          );
        }
        d.person(dark ? mix(180, 385, between(t, 3.2, 5.5)) : on ? 440 : 180 + t * 27, 250, 1.05, red);
        d.caption(
          dark
            ? t < 4
              ? "停电，门牌全看不清"
              : "微光下，门缝露出白色票角"
            : on
              ? "关门前，她习惯把车票夹进门缝"
              : "路人经过一排相似的门",
        );
      },
    ),
    "story-suspense": scene(
      "让观众早知道一步",
      "先看歌手，最后掉谱",
      "先见风吹纸，再看歌手",
      "在谱页落下之前，你从哪个镜头开始等它出事？",
      (d, t, on) => {
        const clue = on && t < 1.8;
        d.room(dusk, teal);
        if (clue) {
          fan(d, 257, 123, t);
          score(d, 520, 140 + Math.sin(t * 7) * 3, 0.06 * Math.sin(t * 6));
          for (let i = 0; i < 3; i++)
            d.line(
              [
                [313, 102 + i * 20],
                [374, 99 + i * 20],
                [416, 103 + i * 20],
              ],
              mint,
              2,
            );
        } else {
          d.person(304, 243, 1.65, gold);
          d.line(
            [
              [465, 220],
              [465, 159],
              [430, 144],
            ],
            ink,
            7,
          );
          const p = between(t, 4.1, 5.2);
          score(d, 455 + 65 * p, 123 + 95 * p, -0.65 * p);
        }
        d.caption(clue ? "风扇对着谱页，边角开始颤动" : t < 4.1 ? "歌手仍在报幕" : "谱页滑下，歌手这才发现");
      },
    ),
    "story-deadline": scene(
      "给行动设最后期限",
      "桥板始终放平",
      "桥板一寸寸收起",
      "送琴人一直在跑。观察桥板的状态，哪一刻起你能估计还剩多少机会？",
      (d, t, on) => {
        d.room(mint, blue);
        d.box(0, 185, 435, 45, ink);
        d.polygon(
          [
            [520, 177],
            [785, 177],
            [753, 224],
            [557, 224],
          ],
          teal,
        );
        const a = on ? 0.92 * between(t, 1.3, 5.5) : 0;
        d.cutaway(545, 179, 1, a, () => d.box(-126, -6, 132, 13, gold));
        const x = mix(83, 426, between(t, 0, 5.5));
        d.person(x, 183 + Math.sin(t * 12) * 3, 1.15, red);
        d.oval(x + 31, 164, 10, 19, ink);
        d.box(x + 27, 132, 8, 23, ink);
        d.caption(
          on
            ? t < 1.3
              ? "末班船准备离岸"
              : t < 4
                ? "跳板开始转动，缺口渐宽"
                : "送琴人到达时，桥板已经离开岸边"
            : "他赶到码头，桥板一直在原位",
        );
      },
    ),
    "story-variants": scene(
      "同一开局，重演不同结果",
      "两次都抢过黄灯",
      "第二次选择停下",
      "找两遍共有的开头，再看骑车人做出不同决定的第一帧。",
      (d, t, on) => {
        const pass = t < 3 ? 1 : 2,
          u = t % 3;
        const stop = on && pass === 2;
        d.room(mint, "#829294");
        d.box(0, 237, 800, 8, white);
        d.box(423, 50, 14, 163, ink);
        d.box(405, 36, 50, 57, ink);
        d.oval(430, 65, 16, 16, gold);
        d.person(605, 224, 1.16, teal);
        d.line(
          [
            [610, 155],
            [631, 134],
            [645, 138 + Math.sin(t * 7) * 6],
          ],
          teal,
          6,
        );
        const x = 80 + (stop ? 291 * between(u, 0, 1.5) : 590 * between(u, 0, 2.8));
        d.oval(x - 25, 221, 17, 17, ink);
        d.oval(x + 25, 221, 17, 17, ink);
        d.line(
          [
            [x - 25, 220],
            [x, 188],
            [x + 25, 220],
            [x - 25, 220],
          ],
          red,
          5,
        );
        d.person(x, 212 + 2 * Math.sin(u * 10), 0.82, gold);
        if (stop && u > 1.6) d.signal(622, 130, u);
        d.caption(
          (pass === 1 ? "第一遍 · " : "重回同一盏灯 · ") +
            (stop ? "停在黄灯前，听见街边招呼" : "骑车人径直穿过路口"),
        );
      },
    ),
    "story-reverse": scene(
      "按逆序揭开原因",
      "约定 → 投递 → 封存",
      "封存 → 投递 → 约定",
      "单场动作仍向前。比较你知道蓝杯用途的时间。",
      (d, t, on) => {
        const s = Math.min(2, Math.floor(t / 2)),
          i = on ? 2 - s : s,
          u = t % 2;
        d.room([teal, dusk, "#756958"][i], "#9c8f74");
        if (i === 0) {
          d.person(291, 236, 1.15, gold);
          d.person(517, 235, 0.85, red);
          cup(d, 410, 181);
          d.signal(410, 125, u);
        }
        if (i === 1) {
          windowFrame(d);
          cup(d, mix(286, 446, between(u, 0, 1.55)), 191);
        }
        if (i === 2) {
          cup(d, 405, 173);
          d.line(
            [
              [324, 70],
              [477, 70],
              [470, 221],
              [330, 221],
              [324, 70],
            ],
            white,
            5,
          );
          d.box(321, 68, 160, 8, red);
          d.box(335, 185, 140, 30, white);
          d.text("物证 03", 348, 207, 17, ink);
        }
        d.caption(["最早 · 他们约好用蓝杯传信", "稍后 · 蓝杯被移到窗边", "最后 · 蓝杯作为物证被封存"][i]);
      },
    ),
    "story-witnesses": scene(
      "同一事件，多人讲述",
      "一直留在舞台正面",
      "鼓手、歌手、门外听众",
      "三段都以灯灭开始。留意每个人当时能看见或听见什么。",
      (d, t, on) => {
        const i = on ? Math.min(2, Math.floor(t / 2)) : 0,
          u = t % 2;
        d.room(u < 0.35 ? mint : dusk, teal);
        if (i === 0) {
          d.person(530, 235, 1.48, red);
          d.oval(187, 215, 72, 29, gold);
          d.line(
            [
              [171, 199],
              [213, 162 + 10 * Math.sin(u * 5)],
            ],
            white,
            4,
          );
        }
        if (i === 1) {
          d.person(269, 236, 1.55, gold);
          d.line(
            [
              [295, 125],
              [342, 107 + 9 * Math.sin(u * 6)],
            ],
            gold,
            8,
          );
          d.oval(542, 164, 60, 22, red);
        }
        if (i === 2) {
          d.box(315, 37, 168, 184, ink);
          d.box(328, 50, 142, 170, teal);
          d.oval(450, 145, 5, 5, gold);
          d.signal(487, 145, u);
        }
        d.caption(
          on
            ? ["鼓手看到舞台前方有人伸手", "歌手记得有人喊停", "门外听众只听见掌声"][i]
            : "舞台正面的同一个见证者",
        );
      },
    ),
    "story-frame": scene(
      "让外层故事包住内层",
      "始终留在球场回忆",
      "修收音机 → 球场 → 工作台",
      "片尾回到同一台收音机时，听故事的人多知道了什么？",
      (d, t, on) => {
        const outer = on && (t < 1.6 || t >= 4.3);
        d.room(outer ? dusk : mint, outer ? "#958268" : teal);
        if (outer) {
          radio(d, 332, 112);
          d.person(220, 237, 1.3, gold);
          d.person(581, 238, 0.91, red);
          if (t >= 4.3) {
            d.line(
              [
                [575, 176],
                [523, 165],
                [427, 168],
              ],
              red,
              6,
            );
            d.signal(426, 166, t);
          }
        } else {
          d.box(488, 90, 136, 100, white);
          d.box(494, 96, 124, 88, teal);
          d.person(330, 235, 1.22, gold);
          d.oval(
            mix(365, 528, between(t, on ? 1.6 : 0, on ? 4.3 : 6)),
            175 - 25 * Math.sin(t * 2),
            12,
            12,
            white,
          );
        }
        d.caption(
          outer
            ? t < 1.6
              ? "此刻 · 女儿请父亲讲起旧收音机"
              : "此刻 · 女儿指着那一年的划痕"
            : "回忆 · 球飞向球门，终场哨将响",
        );
      },
    ),
    "story-loop": scene(
      "回到开场，改变其含义",
      "离开车站后一径向前",
      "回忆之后重返同一扇窗",
      "认出相同的三下敲窗，再判断开场那只手在表达什么。",
      (d, t, on) => {
        if (t < 1.7 || (on && t >= 4.15)) {
          const elapsed = t < 1.7 ? t : t - 4.15;
          d.room(dusk, teal);
          windowFrame(d);
          fingers(d, t < 1.7 ? 356 : 443, 130, Math.min(1.25, elapsed), t >= 4.15);
          if (elapsed < 1.26) d.signal(391, 126, elapsed);
        } else if (on) {
          d.room("#47546c", teal);
          d.box(218, 163, 330, 63, ink);
          d.box(232, 151, 101, 26, white);
          d.box(344, 161, 196, 50, mint);
          d.person(589, 235, 1.15, gold);
          d.signal(535, 158, t);
        } else {
          d.room(mint, teal);
          d.box(220 + t * 37, 69, 242, 119, blue);
          d.box(235 + t * 37, 81, 70, 48, white);
          d.oval(265 + t * 37, 193, 21, 21, ink);
          d.oval(418 + t * 37, 193, 21, 21, ink);
        }
        d.caption(
          t < 1.7
            ? "车站 · 窗外传来三下轻敲"
            : on
              ? t < 4.15
                ? "儿时 · 床边三声是父亲的晚安"
                : "重回车窗 ·女儿也敲回三下"
              : "公交继续远行，窗外的人渐远",
        );
      },
    ),
    "story-contrast": scene(
      "让大小两件事彼此映照",
      "先彩排完，再去收椅子",
      "排练和收椅子交错",
      "留意同一句排练口令，和不断减少的椅子排数放在一起是什么滋味？",
      (d, t, on) => {
        const beat = Math.min(5, Math.floor(t));
        const stage = on ? beat % 2 === 0 : beat < 3;
        const round = on ? Math.floor(beat / 2) : beat % 3;
        d.room(stage ? dusk : "#ac9d83", stage ? teal : "#886d5c");
        if (stage) {
          for (let i = 0; i < 4; i++)
            d.person(180 + i * 130, 232 + Math.sin(t * 7 + i) * 3, 1.1, i % 2 ? gold : red);
          score(d, 607, 139);
        } else {
          for (let j = 0; j < 3 - round; j++)
            for (let i = 0; i < 5; i++) {
              const x = 173 + i * 85 + j * 18,
                y = 106 + j * 45;
              d.box(x, y, 32, 25, teal);
              d.line(
                [
                  [x, y + 25],
                  [x - 3, y + 40],
                ],
                ink,
                4,
              );
              d.line(
                [
                  [x + 31, y + 24],
                  [x + 34, y + 40],
                ],
                ink,
                4,
              );
            }
          d.person(650, 232, 1.15, gold);
        }
        d.caption(stage ? "练习室 · 末句又从头唱起" : "礼堂 · 只剩 " + (3 - round) + " 排椅子");
      },
    ),
    "story-escalate": scene(
      "重复动作，逐次升级",
      "每次同一只鸽子抢镜",
      "鸽子 → 游客 → 邀请合照",
      "看第三轮主角是否仍把闯入者赶出去，还是重新定义了自己想拍的照片。",
      (d, t, on) => {
        const i = Math.min(2, Math.floor(t / 2)),
          u = t % 2;
        d.room(mint, "#859384");
        d.line(
          [
            [130, 69],
            [130, 46],
            [185, 46],
          ],
          white,
          4,
        );
        d.line(
          [
            [612, 229],
            [670, 229],
            [670, 199],
          ],
          white,
          4,
        );
        d.person(400, 238, 1.6, red);
        if (!on || i === 0) {
          const x = mix(120, 654, u / 2);
          d.oval(x, 114, 21, 10, white);
          d.polygon(
            [
              [x - 3, 112],
              [x - 21, 80 + 17 * Math.sin(t * 11)],
              [x + 9, 111],
            ],
            blue,
          );
        } else {
          for (let j = 0; j < 4; j++)
            d.person(
              (i === 1 ? mix(690, 270, u / 2) : 242) + j * 74,
              237 + (j % 2) * 6,
              1.05,
              j % 2 ? teal : gold,
            );
          if (i === 2)
            d.line(
              [
                [410, 130],
                [449, 100],
                [486, 103],
              ],
              red,
              6,
            );
        }
        d.caption(
          !on
            ? "自拍又被同一只鸽子打断"
            : ["第一遍 · 鸽子抢镜", "第二遍 · 一队游客挡住人", "第三遍 · 请大家一起入镜"][i],
        );
      },
    ),
    "story-chain": scene(
      "让动作因果接力",
      "依次切给三个物件",
      "一个触点启动下一步",
      "从铅笔到卡片，再到琴键，能否指出两次真正接触的位置？",
      (d, t, on) => {
        d.room(dusk, "#8b856d");
        const pencil = mix(130, 361, between(t, 0, 2.15)),
          fall = between(t, 2.15, 4.1);
        const isolated = on ? -1 : Math.min(2, Math.floor(t / 2));
        if (isolated === -1 || isolated === 0) {
          d.polygon(
            [
              [62, 149],
              [371, 200],
              [62, 200],
            ],
            teal,
          );
          d.cutaway(pencil, 149 + (pencil - 62) * 0.165 - 8, 1, 0.165, () => {
            d.box(-38, -4, 67, 8, gold);
            d.polygon(
              [
                [29, -4],
                [41, 0],
                [29, 4],
              ],
              white,
            );
          });
        }
        if (isolated === -1 || isolated === 1)
          d.cutaway(403, 204, 1, fall * 1.48, () => {
            d.box(-14, -116, 28, 116, white);
            d.box(-9, -98, 18, 18, red);
          });
        if (isolated === -1 || isolated === 2) {
          for (let i = 0; i < 6; i++) {
            const hit = i === 1 && t >= 4;
            d.box(478 + i * 34, 203 + (hit ? 8 : 0), 32, 41, hit ? gold : white);
          }
          if (t >= 4.1) d.signal(526, 198, t);
        }
        d.caption(
          on
            ? t < 2.15
              ? "铅笔沿书脊滚向卡片"
              : t < 4.1
                ? "笔尖撞上卡片，卡片绕底边转动"
                : "卡片碰下琴键，乐句开始"
            : "只看单个物件，触发点留在画面以外",
        );
      },
    ),
    "story-metaphor": scene(
      "让物件演出一种关系",
      "手始终把线攥紧",
      "手松线，风筝才能升高",
      "最后两秒，比较手中的线圈与风筝高度。人物的态度如何通过一个物件变得可见？",
      (d, t, on) => {
        d.room(mint, teal);
        const release = on ? between(t, 2.2, 5.4) : 0;
        const x = 480 + 104 * release + 11 * Math.sin(t * 2),
          y = 170 - 113 * release + 6 * Math.cos(t * 3);
        d.person(250, 242, 1.3, red);
        d.line(
          [
            [263, 164],
            [301 + release * 20, 166],
          ],
          red,
          7,
        );
        d.line(
          [
            [301, 166],
            [379, 167 - 25 * release],
            [x, y],
          ],
          ink,
          2,
        );
        for (let i = 0; i < Math.max(1, 4 - Math.round(3 * release)); i++) {
          d.oval(296 + i * 5, 166, 9, 10, gold);
          d.oval(296 + i * 5, 166, 6, 7, red);
        }
        d.polygon(
          [
            [x, y - 25],
            [x + 25, y],
            [x, y + 28],
            [x - 23, y],
          ],
          gold,
        );
        d.polygon(
          [
            [x, y - 25],
            [x + 25, y],
            [x, y + 28],
          ],
          red,
        );
        d.line(
          [
            [x, y + 27],
            [x + 9, y + 36],
            [x + 4, y + 49],
          ],
          ink,
          2,
        );
        d.caption(on && release > 0 ? "手掌逐渐放线，风筝抬高" : "手里缠着几圈线，风筝贴近地面");
      },
    ),
  });
  const tapNotes = (times, f = 190) =>
    times.map((at) => ({ at, f, to: 105, len: 0.085, wave: "triangle", amp: 0.068 }));
  window.TechniqueScenes["story-loop"].notes = (on) =>
    tapNotes(on ? [0.19, 0.61, 1.03, 2.08, 2.5, 2.92, 4.34, 4.76, 5.18] : [0.19, 0.61, 1.03]);
  window.TechniqueScenes["story-quest"].notes = () =>
    tapNotes(
      Array.from({ length: 12 }, (_, i) => 0.08 + i * 0.5),
      440,
    );
  window.TechniqueScenes["story-chain"].notes = (on) => [
    ...tapNotes([on ? 2.15 : 1.25], 270),
    { at: on ? 4.1 : 4.55, f: 523, to: 523, len: 0.52, wave: "sine", amp: 0.072 },
  ];
})();
