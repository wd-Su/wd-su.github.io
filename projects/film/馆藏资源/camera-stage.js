"use strict";

(() => {
  const ink = "#18353b",
    teal = "#407578",
    pale = "#eee1ba",
    gold = "#edb66b";
  const rust = "#bd664d",
    peach = "#e7b08a",
    wood = "#8b6653";
  const mix = (a, b, p) => a + (b - a) * p;

  function wash(g, top, bottom) {
    const bg = g.createLinearGradient(0, 0, 0, 330);
    bg.addColorStop(0, top);
    bg.addColorStop(1, bottom);
    g.fillStyle = bg;
    g.fillRect(0, 0, 800, 330);
  }

  function frame(g, cx, cy, scale, paint, roll = 0) {
    g.save();
    g.translate(400, 165);
    g.rotate(roll);
    g.scale(scale, scale);
    g.translate(-cx, -cy);
    paint();
    g.restore();
  }

  function stroke(g, points, color, width) {
    g.save();
    g.lineJoin = g.lineCap = "round";
    g.beginPath();
    points.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
    g.strokeStyle = color;
    g.lineWidth = width;
    g.stroke();
    g.restore();
  }

  // The head, torso and feet share a local baseline, including while walking.
  function actor(g, k, x, y, scale, coat, step = 0, facing = 1) {
    g.save();
    g.translate(x, y);
    g.scale(scale * facing, scale);
    stroke(
      g,
      [
        [-7, -39],
        [-8 + step * 6, -20],
        [-9 + step * 11, 0],
        [-4 + step * 11, 0],
      ],
      ink,
      7,
    );
    stroke(
      g,
      [
        [7, -39],
        [8 - step * 6, -19],
        [9 - step * 11, 0],
        [14 - step * 11, 0],
      ],
      ink,
      7,
    );
    k.poly(
      g,
      [
        [-13, -74],
        [6, -77],
        [14, -66],
        [16, -35],
        [-16, -35],
      ],
      coat,
    );
    stroke(
      g,
      [
        [-7, -68],
        [-11 - step * 4, -53],
        [2 - step * 7, -44],
      ],
      coat,
      9,
    );
    k.oval(g, 1, -86, 10, 12, peach);
    k.poly(
      g,
      [
        [-10, -86],
        [-10, -95],
        [-4, -100],
        [5, -99],
        [11, -93],
        [2, -93],
        [-6, -84],
      ],
      ink,
    );
    g.restore();
  }

  function lamp(g, k, x, y) {
    k.line(
      g,
      [
        [x, -30],
        [x, y - 12],
      ],
      ink,
      2,
    );
    k.poly(
      g,
      [
        [x - 12, y],
        [x - 3, y - 13],
        [x + 3, y - 13],
        [x + 12, y],
      ],
      ink,
    );
    k.oval(g, x, y + 1, 7, 2, gold);
  }

  function curtain(g, k, x, y, t) {
    const swing = Math.sin(Math.max(0, t - 3.15) * 6) * Math.exp(-Math.max(0, t - 3.15) * 0.85) * 11;
    k.rect(g, x, y, 124, 138, ink);
    k.poly(
      g,
      [
        [x + 3, y + 1],
        [x + 115, y + 1],
        [x + 110 + swing, y + 128],
        [x + 7 + swing, y + 133],
      ],
      rust,
    );
    for (let i = 0; i < 6; i++) {
      const xx = x + 11 + i * 17;
      k.line(
        g,
        [
          [xx, y + 4],
          [xx + 2, y + 72],
          [xx + swing, y + 128],
        ],
        i % 2 ? "#974e43" : "#d78760",
        3,
      );
    }
    k.line(
      g,
      [
        [x - 7, y],
        [x + 132, y],
      ],
      pale,
      4,
    );
  }

  function shop(g, k, t) {
    k.rect(g, -200, -100, 1300, 360, "#79948b");
    k.rect(g, -200, 241, 1300, 200, "#a18c70");
    k.rect(g, 29, 77, 132, 165, ink);
    k.rect(g, 36, 82, 117, 156, "#b6ceba");
    k.rect(g, 46, 92, 95, 89, "#82a3a0");
    k.line(
      g,
      [
        [131, 194],
        [131, 204],
      ],
      ink,
      3,
    );
    k.label(g, "入口", 92, 121, { size: 17, color: ink, align: "center" });
    lamp(g, k, 236, 64);
    lamp(g, k, 699, 70);
    const x = mix(96, 530, k.ease(t / 3.4));
    actor(g, k, x, 249, 1.1, teal, Math.sin(t * 8) * (1 - k.ease((t - 2.9) / 0.45)));
    curtain(g, k, 497, 99, t);
    actor(g, k, 693, 241, 0.9, "#dbc098");
    k.rect(g, 649, 200, 112, 8, wood);
    k.rect(g, 657, 208, 6, 36, ink);
    k.rect(g, 748, 208, 6, 36, ink);
    k.poly(
      g,
      [
        [658, 197],
        [674, 183],
        [690, 187],
        [704, 199],
      ],
      pale,
    );
  }

  function establish(g, t, on, k) {
    wash(g, "#77938a", "#b69a77");
    const after = t >= 3;
    const x = after ? 556 : on ? 400 : mix(96, 474, k.ease(t / 3.4));
    frame(g, x, after ? 170 : on ? 165 : 186, after ? 3.7 : on ? 1 : 2.08, () => shop(g, k, t));
  }

  let backgroundLayer;
  function deep(g, t, on, k) {
    if (!backgroundLayer) {
      backgroundLayer = document.createElement("canvas");
      backgroundLayer.width = 800;
      backgroundLayer.height = 330;
    }
    const bg = backgroundLayer.getContext("2d");
    wash(bg, "#4d7274", "#b5aa86");
    k.rect(bg, 475, 42, 158, 183, ink);
    k.rect(bg, 483, 49, 143, 169, "#f2d89e");
    const open = k.ease((t - 0.6) / 1.9);
    actor(bg, k, 542 + open * 18, 215, 0.97, rust);
    const finger = k.ease((t - 2.2) / 1.1);
    stroke(
      bg,
      [
        [568, 150],
        [578, 152],
        [570, 149 - finger * 19],
      ],
      peach,
      5,
    );
    k.poly(
      bg,
      [
        [478, 43],
        [626 - open * 125, 51],
        [626 - open * 125, 215],
        [478, 222],
      ],
      "#886f56",
    );
    k.rect(bg, 501 - open * 14, 137, 3, 10, gold);
    k.rect(bg, 0, 222, 800, 110, "#7d8977");
    g.save();
    if (!on) g.filter = "blur(8px)";
    // Keep the entire back plane at one focus distance.
    g.drawImage(backgroundLayer, -7, -3, 814, 336);
    g.restore();
    actor(g, k, 187, 361, 2.52, teal);
    k.rect(g, 0, 267, 800, 63, wood);
    k.rect(g, 231, 220, 145, 49, "#e3ca9d");
    k.poly(
      g,
      [
        [226, 220],
        [253, 205],
        [381, 205],
        [375, 220],
      ],
      pale,
    );
    k.rect(g, 298, 219, 10, 51, rust);
    const knot = k.ease((t - 0.3) / 4.3);
    stroke(
      g,
      [
        [303, 218],
        [284 - knot * 12, 205],
        [286, 196],
        [303, 216],
        [321, 193],
        [330 + knot * 9, 199],
        [303, 218],
      ],
      rust,
      4,
    );
    stroke(
      g,
      [
        [172, 212],
        [221, 234],
        [282 - mix(17, 0, knot), 211],
      ],
      peach,
      12,
    );
  }

  function clockBench(g, k, t) {
    k.rect(g, -80, -80, 960, 520, "#496e6c");
    k.rect(g, 0, 213, 800, 117, wood);
    actor(g, k, 220, 345, 2.27, "#9fba9f");
    k.rect(g, 341, 105, 154, 127, "#6b4f42");
    const side = Math.cos(Math.PI * k.ease((t - 1.02) / 0.91));
    g.save();
    g.translate(401, 164);
    g.scale(Math.max(0.05, Math.abs(side)), 1);
    k.oval(g, 0, 0, 45, 45, gold);
    k.oval(g, 0, 0, 39, 39, side > 0 ? pale : "#b28a61");
    if (side > 0) {
      for (let i = 0; i < 12; i++) {
        const a = (i * Math.PI) / 6;
        k.line(
          g,
          [
            [32 * Math.sin(a), 32 * Math.cos(a)],
            [36 * Math.sin(a), 36 * Math.cos(a)],
          ],
          wood,
          2,
        );
      }
      k.line(
        g,
        [
          [-17, -5],
          [0, 0],
          [12, -24],
        ],
        ink,
        3,
      );
    } else {
      k.rect(g, -29, -6, 58, 18, "#e9c990");
      k.label(g, "1978.04", 0, 7, { size: 11, color: "#483f37", align: "center" });
      k.oval(g, 0, -23, 3, 3, wood);
    }
    g.restore();
    const turn = Math.min(t, 3.8) * 4;
    k.oval(g, 474, 157, 6, 6, gold);
    const hx = 475 + Math.cos(turn) * 12,
      hy = 157 + Math.sin(turn) * 12;
    stroke(
      g,
      [
        [474, 157],
        [hx, hy],
      ],
      gold,
      4,
    );
    stroke(
      g,
      [
        [328, 240],
        [396, 237],
        [hx + 8, hy + 2],
      ],
      peach,
      11,
    );
  }

  function insert(g, t, on, k) {
    wash(g, "#496e6c", wood);
    const close = on && t >= 2 && t < 4.2;
    frame(g, close ? 401 : 400, close ? 167 : 165, close ? 4.8 : 1, () => clockBench(g, k, t));
  }

  function bag(g, k, x, y, s) {
    g.save();
    g.translate(x, y);
    g.scale(s, s);
    k.poly(
      g,
      [
        [-26, -47],
        [-23, -56],
        [-12, -50],
        [0, -55],
        [13, -50],
        [24, -55],
        [28, 0],
        [-34, 0],
      ],
      "#cf925a",
    );
    k.poly(
      g,
      [
        [-34, 0],
        [-26, -47],
        [-20, -44],
        [-22, 0],
      ],
      "#a36f4a",
    );
    k.line(
      g,
      [
        [-6, -51],
        [-5, -64],
        [4, -68],
        [12, -63],
        [11, -51],
      ],
      wood,
      3,
    );
    g.restore();
  }

  function pov(g, t, on, k) {
    const slide = k.ease((t - 1.6) / 2),
      tip = k.ease(t / 0.9) - k.ease((t - 4.9) / 0.85);
    wash(g, "#688d88", "#ddd5ad");
    if (!on) {
      const seller = 558 - 102 * slide;
      actor(g, k, seller, 245, 1.8, "#d4ad80", -0.1, -1);
      k.rect(g, 313, 173, 325, 126, "#986749");
      k.rect(g, 303, 165, 347, 10, "#e8c99a");
      const x = mix(518, 342, slide);
      stroke(
        g,
        [
          [seller - 16, 126],
          [seller - 39, 135],
          [x + 17, 143],
        ],
        peach,
        10,
      );
      bag(g, k, x, 164, 0.67);
      actor(g, k, 255, 269 - tip * 8, 1.09, teal);
      stroke(
        g,
        [
          [259, 195 - tip * 8],
          [277, 205 - tip * 6],
          [282 + slide * 32, 197 - slide * 13],
        ],
        peach,
        6,
      );
      return;
    }
    // At counter height, the near edge fills the lower field and the adult's head is above frame.
    const lip = 172 + tip * 17,
      x = mix(605, 426, slide);
    k.poly(
      g,
      [
        [467, -20],
        [621, -20],
        [683, 145],
        [459, 144],
      ],
      "#b49b77",
    );
    k.rect(g, 0, lip - 13, 800, 18, pale);
    k.rect(g, 0, lip + 5, 800, 180, "#976a50");
    for (let i = 0; i < 8; i++) k.rect(g, i * 110 + 35, lip + 9, 3, 140, "#8a604a");
    stroke(
      g,
      [
        [610, 10],
        [614, 66],
        [x + 39, lip - 52],
      ],
      peach,
      19,
    );
    bag(g, k, x, lip - 12, 1.64);
    const reach = k.ease((t - 3.25) / 1.45);
    stroke(
      g,
      [
        [220, 360],
        [244 + reach * 59, 317 - reach * 30],
        [260 + reach * 114, 309 - reach * 103],
      ],
      peach,
      19,
    );
  }

  function restaurant(g, k, t) {
    k.rect(g, -400, -80, 2200, 465, "#688880");
    for (const x of [126, 653, 1214]) {
      k.rect(g, x - 85, 64, 192, 103, ink);
      k.rect(g, x - 78, 71, 178, 89, "#b3c2a8");
      k.line(
        g,
        [
          [x + 9, 70],
          [x + 9, 160],
        ],
        teal,
        6,
      );
      lamp(g, k, x + 114, 50);
    }
    k.rect(g, -400, 232, 2200, 160, "#a28b70");
    k.rect(g, 78, 201, 158, 51, wood);
    actor(g, k, 701, 233, 0.96, "#dccaa5", 0, -1);
    k.oval(g, 699, 140, 12, 6, pale);
    k.rect(g, 689, 139, 20, 7, pale);
    const handoff = k.ease((t - 2.1) / 0.65) - k.ease((t - 3.1) / 0.65);
    stroke(
      g,
      [
        [690, 173],
        [679, 183],
        [669 - 19 * handoff, 181],
      ],
      peach,
      5,
    );
    k.rect(g, 587, 183, 170, 10, ink);
    k.rect(g, 595, 193, 9, 54, wood);
    k.rect(g, 735, 193, 9, 54, wood);
    actor(g, k, 1190, 250, 0.91, rust, 0, -1);
    k.rect(g, 1087, 213, 135, 8, wood);
    k.rect(g, 1151, 221, 7, 41, ink);
    k.label(g, "点单", 157, 148, { size: 20, color: ink, align: "center" });
    k.label(g, "厨房", 683, 148, { size: 20, color: ink, align: "center" });
    const toKitchen = k.ease(t / 2.8),
      toGuest = k.ease((t - 2.95) / 2.8);
    const x = mix(163, 635, toKitchen) + toGuest * 478;
    actor(
      g,
      k,
      x - 19,
      253,
      1.11,
      teal,
      Math.sin(t * 9) * Math.sin(Math.PI * (t < 2.8 ? toKitchen : toGuest)),
    );
    stroke(
      g,
      [
        [x - 16, 185],
        [x - 6, 201],
        [x + 13, 191],
      ],
      peach,
      6,
    );
    if (t < 2.95) {
      k.poly(
        g,
        [
          [x + 4, 172],
          [x + 27, 168],
          [x + 30, 192],
          [x + 7, 195],
        ],
        pale,
      );
      k.line(
        g,
        [
          [x + 10, 178],
          [x + 22, 176],
        ],
        teal,
        2,
      );
    } else {
      const y = 188 + 24 * k.ease((t - 5.3) / 0.55);
      k.oval(g, x + 21, y, 24, 5, pale);
      k.oval(g, x + 22, y - 3, 11, 4, rust);
    }
  }

  function longTake(g, t, on, k) {
    const track = 213 + 420 * k.ease(t / 2.8) + 457 * k.ease((t - 2.95) / 2.8);
    const center = on ? track : t < 1.6 ? 230 : t < 4.15 ? 640 : 1090;
    wash(g, "#688880", "#a28b70");
    frame(g, center, 172, 1.24, () => restaurant(g, k, t));
  }

  function dancer(g, k, x, y, t, on, back = false) {
    const start = back ? 0.65 : 0.15;
    const reach = Math.sin(Math.PI * k.ease((t - start) / 5.45));
    const body = on ? (back ? "#32565b" : "#294b50") : back ? "#577879" : "#bd755e";
    const skin = on ? body : back ? "#bd9b7c" : peach;
    const elbow = [x + 24 + 32 * reach, y - 92 - 13 * reach],
      hand = [x + 5 + 106 * reach, y - 125 - 30 * reach];
    if (on) stroke(g, [[x + 1, y - 111], elbow, hand], back ? "#91b5a5" : "#ffdc9b", 13);
    stroke(
      g,
      [
        [x + 1, y - 109],
        [elbow[0] - 2, elbow[1] + 2],
        [hand[0] - 2, hand[1] + 2],
      ],
      skin,
      10,
    );
    stroke(
      g,
      [
        [x, y - 63],
        [x - 17, y - 30],
        [x - 28, y],
      ],
      body,
      15,
    );
    stroke(
      g,
      [
        [x + 6, y - 63],
        [x + 24, y - 31],
        [x + 52, y],
      ],
      body,
      14,
    );
    if (on)
      stroke(
        g,
        [
          [x - 7, y - 63],
          [x - 23, y - 30],
          [x - 34, y],
        ],
        back ? "#769c92" : "#d4b481",
        2.5,
      );
    k.poly(
      g,
      [
        [x - 9, y - 115],
        [x + 8, y - 115],
        [x + 22, y - 62],
        [x - 20, y - 63],
      ],
      body,
    );
    if (on) {
      k.oval(g, x - 1, y - 131, 13, 16, back ? "#91b5a5" : "#ffdc9b");
      k.line(
        g,
        [
          [x - 7, y - 114],
          [x - 14, y - 90],
          [x - 20, y - 64],
        ],
        back ? "#91b5a5" : "#ffdc9b",
        2,
      );
    }
    k.oval(g, x + 1, y - 130, 13, 16, skin);
  }

  function rim(g, t, on, k) {
    wash(g, on ? "#152d34" : "#49686a", on ? "#284448" : "#839087");
    for (let i = 0; i < 11; i++) k.rect(g, i * 78, 0, 8, 239, on ? "#1c373d" : "#486467");
    k.rect(g, 0, 244, 800, 86, on ? "#213b40" : "#827e69");
    k.oval(g, 412, 252, 131, 8, on ? "#193339" : "#696f62");
    dancer(g, k, 428, 247, t, on, true);
    dancer(g, k, 365, 254, t, on);
  }

  function shoulder(g, t, on, k) {
    wash(g, "#466c70", "#a9b39a");
    k.poly(
      g,
      [
        [0, 0],
        [260, 67],
        [260, 242],
        [0, 330],
      ],
      "#537c79",
    );
    k.rect(g, 540, 54, 121, 186, ink);
    k.rect(g, 545, 60, 110, 180, "#718b80");
    k.label(g, "试镜", 595, 100, { size: 17, color: pale, align: "center" });
    actor(g, k, 449, 344, 2.35, "#9e634f", 0.03, -1);
    const squeeze = k.ease((t - 1.5) / 1.5) - 0.55 * k.ease((t - 4.1) / 1.45),
      w = 70 - 7 * squeeze;
    k.rect(g, 445 - w / 2, 179, w, 36, "#e6d3a6");
    k.label(g, "37", 445, 206, { size: 25, color: ink, align: "center" });
    for (const dir of [-1, 1]) {
      const x = 445 + dir * (w / 2 + 4);
      stroke(
        g,
        [
          [445 + dir * 31, 195],
          [445 + dir * 40, 216],
          [x, 196],
        ],
        peach,
        9,
      );
      stroke(
        g,
        [
          [x, 196],
          [x - dir * (5 + squeeze * 4), 189 - squeeze * 2],
        ],
        peach,
        5,
      );
    }
    if (on) {
      k.poly(
        g,
        [
          [0, 332],
          [0, 205],
          [78, 171],
          [170, 181],
          [240, 214],
          [324, 332],
        ],
        "#1b383e",
      );
      k.oval(g, 112, 95, 67, 86, "#213a40");
      k.poly(
        g,
        [
          [148, 156],
          [175, 135],
          [173, 172],
          [205, 186],
          [156, 207],
          [117, 177],
        ],
        "#29494c",
      );
      k.line(
        g,
        [
          [155, 204],
          [178, 190],
          [234, 213],
          [268, 260],
        ],
        "#618180",
        3,
      );
    }
  }

  function costume(g, k, t) {
    const lift = k.ease((t - 1.35) / 1.65),
      y = 203 - 32 * lift;
    k.rect(g, -100, -50, 1100, 450, "#567775");
    k.rect(g, 97, 35, 579, 186, "#354f53");
    for (const x of [104, 132, 158, 593, 621, 647])
      k.rect(g, x, 30, 18, 190, x % 2 ? "#985f52" : "#a76d5d");
    k.rect(g, 0, 223, 800, 108, "#9e896f");
    for (const x of [42, 153, 264]) {
      k.rect(g, x, 246, 74, 26, ink);
      k.rect(g, x + 5, 270, 6, 22, ink);
      k.rect(g, x + 63, 270, 6, 22, ink);
    }
    actor(g, k, 464, 245, 1.22, teal);
    k.poly(
      g,
      [
        [459, y - 37],
        [473, y - 42],
        [484, y - 33],
        [496, y - 42],
        [511, y - 36],
        [522, y - 13],
        [511, y - 9],
        [504, y - 18],
        [508, y + 33],
        [459, y + 33],
        [464, y - 18],
        [456, y - 10],
        [445, y - 14],
      ],
      "#ddc39b",
    );
    k.line(
      g,
      [
        [474, y - 41],
        [482, y - 26],
        [488, y - 34],
      ],
      wood,
      1.5,
    );
    k.line(
      g,
      [
        [483, y - 27],
        [485, y + 32],
      ],
      "#af967c",
      1,
    );
    for (const [dy, c] of [
      [-13, teal],
      [0, rust],
      [13, teal],
    ]) {
      k.oval(g, 486, y + dy, 3.9, 3.9, c);
      k.line(
        g,
        [
          [484.7, y + dy - 1],
          [487.2, y + dy + 1],
        ],
        pale,
        0.8,
      );
    }
    stroke(
      g,
      [
        [451, 165],
        [440, 180],
        [456, y - 32],
      ],
      peach,
      6,
    );
  }

  function scale(g, t, on, k) {
    const tier = on ? (t < 2 ? 0 : t < 4 ? 1 : 2) : 0;
    const framing = [
      [400, 165, 1],
      [480, 171, 2.45],
      [486, 171, 6.6],
    ][tier];
    wash(g, "#567775", "#9e896f");
    frame(g, ...framing, () => costume(g, k, t));
  }

  function castingRoom(g, k, t, x) {
    k.rect(g, -200, -100, 1350, 570, "#829589");
    for (const doorX of [136, 420, 691]) {
      k.rect(g, doorX, 45, 137, 189, ink);
      k.rect(g, doorX + 7, 52, 124, 179, "#6c827c");
      k.rect(g, doorX + 16, 72, 49, 77, "#afbeaa");
      k.rect(g, doorX + 111, 154, 7, 3, gold);
    }
    k.rect(g, -200, 231, 1350, 160, "#a78e71");
    k.rect(g, 260, 197, 107, 7, wood);
    k.rect(g, 267, 204, 6, 39, ink);
    actor(g, k, x, 248, 1.23, rust, Math.sin(t * 9) * (1 - k.ease((t - 3.25) / 0.8)), t < 2.68 ? 1 : -1);
    const lift = k.ease((t - 3.25) / 1.15),
      px = 345 + 19 * lift,
      py = 195 - 49 * lift;
    if (t > 3.05)
      stroke(
        g,
        [
          [x - 7, 164],
          [x - 21, 184],
          [px + 6, py + 5],
        ],
        peach,
        7,
      );
    stroke(
      g,
      [
        [px - 6, py],
        [px + 3, py - 4],
        [px + 9, py - 3],
        [px + 10, py],
        [px + 3, py + 3],
        [px - 6, py + 2],
      ],
      gold,
      2.4,
    );
  }

  function handheld(g, t, on, k) {
    const path = (s) => 331 + 177 * k.ease(s / 2.6) - 138 * k.ease((s - 2.65) / 0.95);
    const walk = k.ease(t / 0.4) - k.ease((t - 3.45) / 0.95);
    const lagged = on ? path(t - 0.33) : path(t);
    const vertical = on ? Math.sin(t * 10.4) * 4.4 * walk : 0;
    const roll = on
      ? 0.008 * Math.sin(t * 5.2) * walk + 0.018 * (k.ease((t - 2.76) / 0.24) - k.ease((t - 3.2) / 0.73))
      : 0;
    wash(g, "#829589", "#a78e71");
    frame(g, lagged, 169 + vertical, 1.63, () => castingRoom(g, k, t, path(t)), roll);
  }

  Object.assign((window.CameraScenes ||= {}), {
    "cam-establish": {
      labels: [
        "建立镜头",
        "近景跟着来客",
        "先给店内全景",
        "两版都在三秒处切到试衣帘。哪一版先让你记住店门、帘子和工作台的位置？",
      ],
      draw: establish,
    },
    "cam-deep": {
      labels: [
        "深焦分层调度",
        "只让礼盒清楚",
        "前后景都清楚",
        "盯住前景系丝带的手，再看门口。哪一刻能认出寿星已经进门做了手势？",
      ],
      draw: deep,
    },
    "cam-insert": {
      labels: [
        "细节插入镜头",
        "一直看工作台",
        "插入钟背日期",
        "修复师都会停手。两秒处看一次拨盘背面的日期，再回到手，停顿多了一层什么含义？",
      ],
      draw: insert,
    },
    "cam-pov": {
      labels: [
        "主观镜头",
        "从柜台侧面看",
        "从孩子眼睛看",
        "看纸袋被推过来的时刻。孩子的高度改变了柜台挡住的范围，也改变了你看见的身体部位。",
      ],
      draw: pov,
    },
    "cam-long-take": {
      labels: [
        "长镜头调度",
        "三处机位切换",
        "一镜跟着传递",
        "跟住浅色单据，等它在厨房换成餐盘。比较用切镜换地点与连续跟过去时，怎样认出两处之间的距离。",
      ],
      draw: longTake,
    },
    "cam-rim": {
      labels: [
        "逆光勾勒动作轮廓",
        "柔光照亮正面",
        "侧后光勾亮边缘",
        "看手臂从肩线中分开、再回到身旁。深色衣服重叠时，亮起的是哪一道外轮廓？",
      ],
      draw: rim,
    },
    "cam-shoulder": {
      labels: [
        "过肩镜头",
        "试镜者单人画面",
        "隔着导师肩膀看",
        "盯住试镜者捏号码牌的手，再看画面左边。肩膀入画怎样改变你与她的相对位置？",
      ],
      draw: shoulder,
    },
    "cam-scale": {
      labels: [
        "景别递进",
        "全景看完整动作",
        "全景、中景、特写",
        "先找礼堂里的裁缝，再看举起的演出服。到第四秒，哪一颗纽扣的颜色值得注意？",
      ],
      draw: scale,
    },
    "cam-handheld": {
      labels: [
        "手持摄影",
        "平稳同步跟随",
        "手持反应后跟上",
        "演员回身找发夹时，看门框和人物的相对移动。机位晚半拍改向，等手举起后重新稳定。",
      ],
      draw: handheld,
    },
  });
})();
