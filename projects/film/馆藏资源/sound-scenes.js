"use strict";

(() => {
  const ink = "#203a43",
    wood = "#91694f",
    paper = "#f4dca7",
    teal = "#52988e";
  const rust = "#bf7056",
    gold = "#eebe74",
    skin = "#dfac88";
  const colors = ["#a1c8b2", "#e6b56f", "#d8947f"];
  const beat = (at, f, to = f, len = 0.18, wave = "sine", amp = 0.065) => ({ at, f, to, len, wave, amp });
  const seq = (n, make) => Array.from({ length: n }, (_, i) => make(i));
  const spread = (times, pitches, amp = 0.065, wave = "triangle", len = 0.18) =>
    times.map((t, i) =>
      beat(t, pitches[i % pitches.length], pitches[i % pitches.length] * 0.98, len, wave, amp),
    );
  const band = (name, notes) => ({ name, notes });

  function toneTracks(g, k, t, bands) {
    k.rect(g, 0, 202, 800, 128, ink);
    const start = 123,
      w = 653,
      row = 90 / bands.length,
      y0 = 221;
    bands.forEach(({ name, notes }, i) => {
      const y = y0 + i * row,
        color = colors[i % 3];
      k.label(g, name, 16, y + row * 0.55, { size: 16, color: paper });
      k.rect(g, start, y + 4, w, row - 8, "#34545b");
      for (const n of notes) {
        const x = start + (w * n.at) / 6,
          nw = Math.max(3, (Math.min(6 - n.at, n.len) * w) / 6);
        const h = Math.max(2, Math.min(1, n.amp / 0.14) * (row - 10));
        k.rect(g, x, y + (row - h) / 2, nw, h, color);
      }
    });
    const x = start + (w * Math.min(6, t)) / 6;
    k.line(
      g,
      [
        [x, y0],
        [x, 311],
      ],
      paper,
      2,
    );
    k.poly(
      g,
      [
        [x - 5, y0 - 4],
        [x + 5, y0 - 4],
        [x, y0 + 2],
      ],
      gold,
    );
    k.label(g, "0 秒", start, 325, { size: 12, color: "#c8dad0" });
    k.label(g, "6 秒", start + w, 325, { size: 12, color: "#c8dad0", align: "right" });
  }
  function scene(labels, score, painter) {
    const versions = [score(false), score(true)];
    return {
      labels,
      notes(on) {
        return versions[+on].flatMap((track) => track.notes).sort((a, b) => a.at - b.at);
      },
      draw(g, t, on, k) {
        g.save();
        g.beginPath();
        g.rect(0, 0, 800, 202);
        g.clip();
        painter(g, t, on, k, versions[+on]);
        g.restore();
        toneTracks(g, k, t, versions[+on]);
      },
    };
  }
  function set(g, k, bg = "#74948c", base = "#a99473") {
    k.rect(g, 0, 0, 800, 202, bg);
    k.rect(g, 0, 159, 800, 44, base);
    k.line(
      g,
      [
        [0, 159],
        [800, 159],
      ],
      ink,
      2,
    );
  }
  function subtitle(g, k, text) {
    g.save();
    g.font = '15px "Microsoft YaHei", sans-serif';
    const w = Math.min(740, g.measureText(text).width + 26);
    k.rect(g, (800 - w) / 2, 166, w, 27, ink);
    k.label(g, text, 400, 185, { size: 15, color: paper, align: "center" });
    g.restore();
  }
  function face(g, k, x, y, s, look, shirt = teal) {
    g.save();
    g.translate(x, y);
    g.scale(s, s);
    k.poly(
      g,
      [
        [-42, 67],
        [-32, 34],
        [-8, 23],
        [12, 24],
        [35, 37],
        [46, 67],
      ],
      shirt,
    );
    k.oval(g, 0, 0, 24, 28, skin);
    k.poly(
      g,
      [
        [-24, 4],
        [-24, -12],
        [-15, -26],
        [2, -31],
        [19, -23],
        [25, -12],
        [5, -16],
        [-14, -8],
      ],
      ink,
    );
    k.oval(g, -8 + look * 3, 1, 2, 2.6, ink);
    k.oval(g, 10 + look * 3, 1, 2, 2.6, ink);
    g.restore();
  }
  function chair(g, k, x, y, s = 1) {
    k.rect(g, x, y, 65 * s, 8 * s, wood);
    k.rect(g, x + 4 * s, y + 8 * s, 6 * s, 35 * s, wood);
    k.rect(g, x + 53 * s, y + 8 * s, 6 * s, 35 * s, wood);
    k.rect(g, x + 53 * s, y - 44 * s, 6 * s, 49 * s, wood);
    k.rect(g, x + 5 * s, y - 44 * s, 53 * s, 9 * s, wood);
  }
  function pulses(track, t) {
    return track.notes.reduce(
      (v, n) => (t >= n.at && t < n.at + n.len ? Math.max(v, 1 - (t - n.at) / n.len) : v),
      0,
    );
  }
  function wave(g, k, x, y, t, color, n = 2) {
    g.save();
    g.lineWidth = 2;
    g.strokeStyle = color;
    for (let i = 0; i < n; i++) {
      const r = 10 + ((t * 27 + i * 12) % 30);
      g.beginPath();
      g.arc(x, y, r, -0.8, 0.8);
      g.stroke();
    }
    g.restore();
  }

  const phrase = [174, 209, 184, 226, 168, 214, 189, 159, 199, 171, 146];
  function lcutAudio(on) {
    const notes = spread(
      [0.35, 0.61, 0.88, 1.23, 1.65, 1.96, 2.31, 2.58, 3.04, 3.42, 3.83],
      phrase,
      0.09,
      "triangle",
      0.22,
    );
    return [
      band("奶奶的话音", on ? notes : notes.filter((n) => n.at < 2.8)),
      band("椅脚摩擦", [beat(4.26, 145, 74, 0.37, "sawtooth", 0.038)]),
    ];
  }
  function lcut(g, t, on, k) {
    set(g, k, t < 2.8 ? "#7f9185" : "#9a9e87");
    if (t < 2.8) {
      face(g, k, 330, 106, 1.65, 0.7, rust);
      k.rect(g, 490, 57, 116, 68, wood);
      k.rect(g, 497, 64, 102, 54, "#cbcead");
      subtitle(g, k, "奶奶：回来吃饭吧……");
    } else {
      k.rect(g, 248, 108, 273, 11, wood);
      k.rect(g, 260, 119, 8, 40, ink);
      chair(g, k, 515 + 30 * k.ease((t - 4.15) / 0.7), 135, 0.87);
      subtitle(g, k, on && t < 4.22 ? "奶奶：给你留了椅子。" : "餐桌边的空椅");
    }
  }
  function roomAudio(on) {
    const bed = seq(16, (i) => beat(0.02 + i * 0.36, 83, 83, 0.5, "sine", 0.042));
    return [
      band(
        "修琴师说话",
        spread([0.41, 0.66, 1.03, 1.29, 1.75, 3.68, 3.98, 4.33, 4.75, 5.01, 5.44], phrase, 0.105),
      ),
      band("房间底声", on ? bed : bed.filter((n) => n.at < 1.85 || n.at >= 3.6)),
    ];
  }
  function roomtone(g, t, on, k) {
    set(g, k);
    const close = t >= 2.38;
    face(g, k, close ? 303 : 340, close ? 109 : 119, close ? 1.5 : 1.14, 0.35);
    k.rect(g, 506, 61, 110, 42, ink);
    for (let i = 0; i < 5; i++) k.rect(g, 514, 68 + i * 5, 92, 2, teal);
    const present = on || t < 2.25 || t >= 3.61;
    if (present) wave(g, k, 613, 79, t, teal);
    subtitle(
      g,
      k,
      t < 2.25
        ? "采访前句"
        : t < 3.61
          ? present
            ? "剪掉停顿，仍能听见室内低鸣"
            : "剪掉停顿，房间忽然安静了"
          : "采访后句",
    );
  }

  function distanceAudio(on) {
    const keys = [],
      echo = [];
    for (let i = 0; i < 8; i++) {
      const at = 0.22 + i * 0.72,
        p = i / 7,
        amp = on ? 0.115 * (1 - 0.72 * p) : 0.115;
      keys.push(
        beat(at, 1040, 790, 0.085, "triangle", amp),
        beat(at + 0.054, 1640, 1370, 0.095, "sine", amp * (on ? 1 - 0.83 * p : 0.72)),
      );
      if (on) echo.push(beat(at + 0.105 + p * 0.09, 770, 685, 0.23, "sine", 0.012 + 0.018 * p));
    }
    return [band("钥匙直达声", keys), band("楼梯间反射", echo)];
  }
  function distance(g, t, on, k) {
    set(g, k, "#607e81", "#8b8f77");
    const p = k.ease(t / 5.65);
    for (let i = 0; i < 8; i++) {
      const x = 203 + i * 37,
        y = 167 - i * 12;
      k.line(
        g,
        [
          [x, y],
          [x + 36, y],
          [x + 36, y - 12],
        ],
        paper,
        4,
      );
    }
    const x = 215 + p * 264,
      y = 164 - p * 87,
      s = 1.05 - p * 0.54;
    k.person(g, x, y, s, gold);
    k.oval(g, x + 17 * s, y - 38 * s, 4 * s, 5 * s, ink);
    if (t % 0.72 < 0.27) wave(g, k, x + 21 * s, y - 39 * s, t, gold, 1);
    subtitle(g, k, on ? "人走远了，金属高音渐弱，回声更明显" : "人走远了，钥匙仍像贴着耳边");
  }
  function subjectiveAudio(on) {
    const scene = seq(14, (i) =>
      beat(0.12 + 0.42 * i, 310 + (i % 4) * 153, 230 + (i % 3) * 40, 0.27, "triangle", 0.065),
    );
    const wet = seq(7, (i) => beat(1.88 + 0.42 * i, 117 + (i % 2) * 12, 74, 0.36, "sine", 0.086));
    return [
      band("场馆广播", on ? scene.filter((n) => n.at < 1.75 || n.at >= 4.65) : scene),
      band("水下低鸣", on ? wet : []),
    ];
  }
  function subjective(g, t, on, k) {
    set(g, k, "#688f96", "#579c9f");
    const depth = k.ease((t - 1.4) / 0.62) - k.ease((t - 4.15) / 0.6);
    for (let i = 0; i < 12; i++) k.oval(g, 65 + i * 59, 68 + (i % 3) * 3, 6, 7, "#47666e");
    const y = 104 + depth * 68;
    k.oval(g, 394, y, 23, 27, skin);
    k.oval(g, 390, y - 14, 22, 12, paper);
    k.rect(g, 366, y - 4, 27, 6, ink);
    k.rect(g, 0, 137, 800, 65, "rgba(72,148,156,.72)");
    k.line(
      g,
      [
        [0, 137],
        [800, 137],
      ],
      "#c4e1c9",
      3,
    );
    subtitle(
      g,
      k,
      depth > 0.6 ? (on ? "入水后，只听见水下低鸣" : "入水后，仍听见看台广播") : "水面上能听见看台广播",
    );
  }
  function offscreenAudio(on) {
    const cart = seq(7, (i) =>
      beat(1.05 + i * 0.36, 100 + (i % 2) * 15, 55, 0.19, "sawtooth", 0.018 + i * 0.009),
    );
    cart.push(beat(3.79, 165, 58, 0.15, "triangle", 0.14), beat(3.94, 91, 60, 0.15, "triangle", 0.07));
    return [
      band("室内翻页", [
        beat(0.53, 490, 167, 0.18, "triangle", 0.04),
        beat(4.97, 447, 154, 0.15, "triangle", 0.035),
      ]),
      band("画外书车", on ? cart : []),
    ];
  }
  function offscreen(g, t, on, k) {
    set(g, k, "#7c9589");
    for (let i = 0; i < 7; i++)
      k.rect(g, 91 + i * 23, 63 - (i % 3) * 5, 15, 52 + (i % 3) * 5, [wood, rust, teal][i % 3]);
    k.rect(g, 77, 116, 179, 5, ink);
    face(g, k, 426, 112, 1.15, t > 3.5 ? 1 : -0.3);
    k.poly(
      g,
      [
        [395, 160],
        [426, 147],
        [446, 155],
        [465, 149],
        [471, 166],
        [398, 176],
      ],
      paper,
    );
    if (on && t > 1 && t < 4.32) {
      g.save();
      g.translate(796, 91);
      g.scale(-1, 1);
      wave(g, k, 0, 0, t, gold, 3);
      g.restore();
    }
    subtitle(g, k, on ? "右边画外传来滚轮声，书碰到了车架" : "孩子抬头时，画面留在他的脸上");
  }

  function duckAudio(on) {
    const music = seq(20, (i) => {
      const at = 0.04 + i * 0.29,
        low = at >= 1.56 && at < 4.12;
      const gain = on && low ? 0.02 : 0.11;
      const f = [392, 440, 494, 523, 440, 392, 349, 392][i % 8];
      return beat(at, f, f, 0.37, "triangle", gain);
    });
    return [
      band("讲解员", spread([1.78, 2.09, 2.48, 2.8, 3.12, 3.47, 3.77], phrase, 0.096, "sawtooth", 0.17)),
      band("背景音乐", music),
    ];
  }
  function duck(g, t, on, k, bands) {
    set(g, k, "#71867b");
    k.rect(g, 325, 29, 155, 110, wood);
    k.rect(g, 333, 37, 139, 94, paper);
    k.poly(
      g,
      [
        [344, 120],
        [389, 66],
        [432, 111],
        [456, 75],
        [466, 120],
      ],
      teal,
    );
    k.oval(g, 438, 59, 10, 10, gold);
    k.person(g, 238, 168, 1.17, rust);
    const active = t >= 1.7 && t < 4.1,
      pulse = pulses(bands[1], t);
    if (pulse > 0.04)
      k.oval(g, 577, 123, 4 + pulse * (active && on ? 3 : 10), 4 + pulse * (active && on ? 3 : 10), gold);
    subtitle(g, k, active ? "讲解员：《山间来信》。" : "展厅配乐");
  }
  function motifAudio(on) {
    const names = [
      [330, 440, 392],
      on ? [330, 440, 392] : [520, 349, 294],
      on ? [330, 440, 392] : [523, 494, 587],
    ];
    const notes = [];
    [0.38, 2.33, 4.43].forEach((base, i) => {
      const d = i === 2 ? 0.42 : 0.25;
      names[i].forEach((f, j) =>
        notes.push(beat(base + j * d, f, f, 0.24, i === 1 ? "triangle" : "sine", 0.1)),
      );
    });
    return [band("人物短乐句", notes)];
  }
  function motif(g, t, on, k, bands) {
    set(g, k, "#7d8f80");
    benchTop(g, k);
    k.oval(g, 493, 88, 34, 34, ink);
    k.oval(g, 493, 88, 29, 29, paper);
    k.line(
      g,
      [
        [493, 68],
        [493, 88],
        [511, 88],
      ],
      ink,
      3,
    );
    const period = Math.min(2, Math.floor(t / 2));
    if (period < 2) face(g, k, 300 + period * 32, 112, 1.22, 1, teal);
    const events = bands[0].notes.slice(period * 3, period * 3 + 3);
    events.forEach((n, j) => {
      const x = 573 + j * 34,
        y = 113 - (n.f - 294) * 0.12;
      k.oval(g, x, y, 7, 5, t >= n.at && t < n.at + 0.3 ? paper : teal);
      k.line(
        g,
        [
          [x + 7, y],
          [x + 7, y - 18],
        ],
        ink,
        2,
      );
    });
    subtitle(
      g,
      k,
      period === 2 ? "人没有入画，乐句又响了" : period === 1 ? "第二次见到修钟人" : "第一次见到修钟人",
    );
  }
  function benchTop(g, k) {
    k.rect(g, 176, 144, 410, 8, wood);
    k.rect(g, 192, 152, 8, 25, ink);
    k.rect(g, 562, 152, 8, 25, ink);
  }
  function layerAudio(on) {
    const motor = seq(10, (i) => beat(0.22 + i * 0.26, 145 + (i % 3) * 24, 70, 0.1, "triangle", 0.102));
    const wings = spread([2.63, 2.71, 2.91, 3.22], [792, 1110, 664], 0.11, "triangle", 0.1);
    const glide = seq(6, (i) =>
      beat(3.53 + i * 0.35, 425 - i * 22, 276 - i * 11, 0.41, "sine", 0.04 - i * 0.004),
    );
    return [band("发条齿轮", motor), band("翅膀展开", on ? wings : []), band("滑翔风声", on ? glide : [])];
  }
  function layer(g, t, on, k) {
    set(g, k, "#849d91", "#bdab88");
    const fly = k.ease((t - 2.7) / 2.3),
      x = 287 + fly * 236,
      y = 136 - fly * 64;
    const wing = k.ease((t - 2.42) / 0.7);
    k.oval(g, x, y, 36, 21, gold);
    k.oval(g, x + 27, y - 12, 15, 15, gold);
    k.poly(
      g,
      [
        [x + 39, y - 16],
        [x + 56, y - 10],
        [x + 39, y - 5],
      ],
      wood,
    );
    k.poly(
      g,
      [
        [x - 9, y + 2],
        [x - 49, y - 11 - wing * 49],
        [x + 8, y - 6],
      ],
      paper,
    );
    k.oval(g, x + 31, y - 16, 2, 2, ink);
    const a = t * 6;
    k.line(
      g,
      [
        [x - 16, y + 1],
        [x - 29, y + 7],
        [x - 29 + Math.cos(a) * 9, y + 7 + Math.sin(a) * 9],
      ],
      ink,
      3,
    );
    subtitle(g, k, t < 2.45 ? "发条拧紧" : t < 3.45 ? "纸翼展开" : "发条鸟滑翔");
  }

  function restAudio(on) {
    const crowd = seq(20, (i) =>
      beat(0.04 + i * 0.29, 260 + (i % 5) * 90, 231 + (i % 3) * 50, 0.27, "triangle", 0.07),
    );
    return [
      band("观众席", on ? crowd.filter((n) => n.at < 2.45 || n.at > 4.68) : crowd),
      band("脚步和笑声", [
        beat(3.23, 167, 57, 0.17, "triangle", 0.073),
        ...spread([4.47, 4.66, 4.88], [340, 432, 386], 0.11, "sine", 0.13),
      ]),
    ];
  }
  function rest(g, t, on, k) {
    set(g, k, "#6b8589");
    for (let i = 0; i < 19; i++) k.oval(g, 28 + i * 41, 74 + (i % 3) * 5, 6, 7, "#4c6871");
    k.rect(g, 318, 29, 157, 55, ink);
    k.label(g, t < 4.32 ? "— —" : "第 1 名", 396, 65, { size: 25, color: paper, align: "center" });
    k.person(g, 328, 167, 0.8, teal);
    k.person(g, 457, 167, 0.86, rust);
    if (t > 4.32)
      k.line(
        g,
        [
          [463, 111],
          [477, 94],
          [480, 81],
        ],
        rust,
        5,
      );
    subtitle(
      g,
      k,
      t < 2.45
        ? "观众席响着欢呼"
        : t < 4.32
          ? on
            ? "等成绩时，只剩鞋底挪动的声音"
            : "等成绩时，欢呼声还在继续"
          : "亮出成绩 · 笑声回来",
    );
  }
  function patternAudio() {
    return [
      band(
        "底鼓 · 路灯",
        seq(8, (i) => beat(0.1 + i * 0.72, 109, 41, 0.15, "sine", 0.14)),
      ),
      band(
        "和弦 · 招牌",
        [0.46, 1.9, 3.34, 4.78].flatMap((at, i) => {
          const root = i % 2 ? 392 : 349;
          return [1, 1.26, 1.5].map((interval) =>
            beat(at, root * interval, root * interval, 0.3, "triangle", 0.04),
          );
        }),
      ),
      band("铃音 · 车铃", spread([3.71, 4.42, 5.13, 5.83], [991, 1175], 0.061, "sine", 0.11)),
    ];
  }
  function pattern(g, t, on, k, bands) {
    set(g, k, "#4e707b", "#778679");
    const time = on ? t : (t + 0.39) % 6;
    const [kick, chord, bell] = bands.map((b) => pulses(b, time));
    for (let i = 0; i < 3; i++) {
      const x = 135 + i * 183;
      k.rect(g, x, 84, 144, 70, ["#77918a", "#728383", "#64827f"][i]);
      k.rect(g, x + 16, 108, 21, 22, teal);
      k.rect(g, x + 51, 108, 21, 22, teal);
    }
    k.line(
      g,
      [
        [248, 158],
        [248, 65],
        [272, 62],
      ],
      ink,
      5,
    );
    k.oval(g, 272, 64, 8 + kick * 9, 5 + kick * 6, kick > 0.08 ? gold : paper);
    k.rect(g, 384, 87, 102, 26, chord > 0.07 ? gold : ink);
    k.label(g, "夜行", 435, 106, { size: 16, color: chord > 0.07 ? ink : paper, align: "center" });
    k.oval(g, 604, 141, 15, 15, ink);
    k.oval(g, 658, 141, 15, 15, ink);
    k.line(
      g,
      [
        [604, 141],
        [624, 120],
        [636, 140],
        [656, 140],
        [646, 110],
      ],
      rust,
      4,
    );
    k.oval(g, 646, 109, 5 + bell * 7, 5 + bell * 7, bell > 0.05 ? gold : teal);
    subtitle(g, k, on ? "看哪件东西随着哪种声音亮起" : "同一首音乐，图像出现得晚或早了半拍");
  }
  function counterpointAudio(on) {
    const tune = on ? [392, 494, 587, 659, 587, 494] : [349, 330, 294, 262, 247, 220];
    return [
      band(
        "闭馆广播",
        spread(
          on ? [0.28, 0.62, 0.96, 1.32, 1.62, 2.04] : [0.28, 0.7, 1.12, 1.54, 1.96, 2.38],
          tune,
          0.105,
          on ? "triangle" : "sine",
          on ? 0.24 : 0.4,
        ),
      ),
      band(
        "广播尾句",
        spread(
          [3.26, 3.55, 3.84, 4.14, 4.49, 4.88],
          on ? [392, 440, 523, 494, 587, 659] : [294, 277, 262, 247, 220, 196],
          0.068,
          on ? "triangle" : "sine",
          0.18,
        ),
      ),
    ];
  }
  function counterpoint(g, t, on, k) {
    set(g, k, "#748980", "#9c8a70");
    k.rect(g, 261, 36, 231, 120, wood);
    k.rect(g, 269, 42, 215, 108, "#456264");
    k.poly(
      g,
      [
        [302, 100],
        [317, 82],
        [340, 72],
        [359, 74],
        [379, 82],
        [392, 98],
        [372, 93],
        [353, 98],
        [338, 92],
        [321, 98],
      ],
      gold,
    );
    k.line(
      g,
      [
        [348, 92],
        [348, 130],
        [344, 137],
        [338, 134],
      ],
      paper,
      3,
    );
    if (t > 4.2) {
      g.save();
      g.globalAlpha = 0.57 * k.ease((t - 4.2) / 0.95);
      k.rect(g, 0, 0, 800, 165, ink);
      g.restore();
    }
    subtitle(g, k, on ? "广播：祝大家满载而归！" : "广播：今日营业已经结束。");
  }

  Object.assign((window.TechniqueScenes ||= {}), {
    "snd-lcut": scene(
      [
        "声音后出",
        "画面和话音一起切",
        "切画面后继续听尾句",
        "两版都在 2.8 秒见到空椅子。比较旧场景的话音在哪一版越过了这个剪点。音节用短音示意。",
      ],
      lcutAudio,
      lcut,
    ),
    "snd-room": scene(
      [
        "用房间底声补剪口",
        "剪口出现声场空洞",
        "同场底声跨过剪口",
        "小声听采访中间的停顿，也看第二轨。同一间修琴室是否突然安静得像换了地方？",
      ],
      roomAudio,
      roomtone,
    ),
    "snd-perspective": scene(
      [
        "用远近声交代距离",
        "远处保持贴耳音色",
        "直达声衰减、回声加入",
        "人物走到楼梯上方时，比较钥匙的响度、明亮程度和较晚到达的回声。",
      ],
      distanceAudio,
      distance,
    ),
    "snd-subjective": scene(
      [
        "切到角色的主观听觉",
        "始终听场馆广播",
        "听觉随头部潜入水下",
        "画面里的人都在同一刻入水。看他浮出水面时，哪一种声音跟着恢复？",
      ],
      subjectiveAudio,
      subjective,
    ),
    "snd-offscreen": scene(
      [
        "用画外声扩展空间",
        "只留画内声",
        "加入门外驶来的书车",
        "书车始终在取景框外。声音靠近、碰撞再停下时，孩子抬头的理由有什么变化？",
      ],
      offscreenAudio,
      offscreen,
    ),
    "snd-duck": scene(
      [
        "对白出现时压低配乐",
        "背景旋律维持响度",
        "讲解时音乐让位",
        "盯住字幕出现的这句话，再听它前后的旋律。下方声轨的高度表示各层的相对响度，音节用短音示意。",
      ],
      duckAudio,
      duck,
    ),
    "snd-motif": scene(
      [
        "让短乐句代表角色",
        "三次换不同旋律",
        "同一三音反复变奏",
        "最后一次人没有出现。先听熟他前两次登场的三音，再比较空桌能否让你想到他。",
      ],
      motifAudio,
      motif,
    ),
    "snd-layer": scene(
      [
        "分层构造一个声音",
        "只听齿轮",
        "补出翼响与风声",
        "把拧紧、展开、滑翔三段依次听过去。每层声都对应发条鸟动作的哪一部分？",
      ],
      layerAudio,
      layer,
    ),
    "snd-rest": scene(
      [
        "关键瞬间抽去声层",
        "观众席持续有声",
        "等成绩时抽掉人群声",
        "成绩亮起之前，观众席轨上是否出现一段空白？比较那一下鞋声在两版里的存在感。",
      ],
      restAudio,
      rest,
    ),
    "snd-pattern": scene(
      [
        "把乐器变成反复出现的画面",
        "视觉错开节拍",
        "三件物体对应三种声部",
        "先盯路灯听底鼓，再换到招牌和车铃。每次出现同一种声音，你能预测哪件东西会亮吗？",
      ],
      patternAudio,
      pattern,
    ),
    "snd-counterpoint": scene(
      [
        "用声画反差制造反讽",
        "沉静闭馆提示",
        "欢快的满载而归",
        "两版都是失物柜里无人领取的雨伞。把广播字幕与合成旋律一起看，哪一句在关灯时有了反讽意味？",
      ],
      counterpointAudio,
      counterpoint,
    ),
  });
})();
