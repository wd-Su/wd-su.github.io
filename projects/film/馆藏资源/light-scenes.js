"use strict";
(() => {
  const pi = Math.PI,
    tau = 2 * pi;
  const C = {
    ink: "#233634",
    night: "#1a2c35",
    blue: "#4b707b",
    cool: "#9db6b6",
    pale: "#eedfba",
    gold: "#deae65",
    orange: "#e68b46",
    wood: "#906c58",
    clay: "#bf7455",
    cream: "#f4e6c5",
    skin: "#d4a77e",
    gray: "#89968a",
  };
  const l = (a, b, n) => a + (b - a) * n;
  const f = (k, t, lo, hi) => k.ease(Math.max(0, Math.min(1, (t - lo) / (hi - lo))));
  function palette(a, b, t) {
    const read = (s, offset) => parseInt(s.slice(offset, offset + 2), 16);
    return "rgb(" + [1, 3, 5].map((i) => Math.round(l(read(a, i), read(b, i), t))).join(",") + ")";
  }
  function gradient(g, k, x, y, w, h, a, b) {
    const fill = g.createLinearGradient(x, y, x + w, y + h);
    fill.addColorStop(0, a);
    fill.addColorStop(1, b);
    k.rect(g, x, y, w, h, fill);
  }
  function stroke(g, points, color, w = 2) {
    g.save();
    g.strokeStyle = color;
    g.lineWidth = w;
    g.lineCap = "round";
    g.lineJoin = "round";
    g.beginPath();
    points.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
    g.stroke();
    g.restore();
  }
  function face(g, k, x, y, s, color, hair, detail = true) {
    g.save();
    g.translate(x, y);
    g.scale(s, s);
    k.oval(g, 0, 0, 16, 20, color);
    k.poly(
      g,
      [
        [10, -5],
        [21, 2],
        [13, 5],
      ],
      color,
    );
    k.poly(
      g,
      [
        [-15, 5],
        [-18, -8],
        [-12, -18],
        [3, -23],
        [15, -14],
        [16, -9],
        [2, -11],
        [-7, -2],
        [-11, 8],
      ],
      hair,
    );
    if (detail) k.oval(g, 10, -3, 1.7, 1.7, C.ink);
    g.restore();
  }

  function silhouette(g, t, on, k) {
    gradient(g, k, 0, 0, 800, 330, "#243633", "#172629");
    k.rect(g, 204, 7, 371, 285, "#31413b");
    gradient(g, k, 218, 16, 343, 270, "#f7db97", "#b28f66");
    k.rect(g, 232, 23, 13, 256, "#a28d67");
    k.rect(g, 244, 186, 315, 4, "#ae9672");
    k.rect(g, 0, 286, 800, 44, "#293c3a");
    k.poly(
      g,
      [
        [218, 286],
        [560, 286],
        [703, 329],
        [100, 329],
      ],
      "#756f50",
    );
    const shrink = f(k, t, 1.15, 3.85),
      shrug = 5 * (f(k, t, 3.45, 4.15) - f(k, t, 4.45, 5.45));
    const body = on ? "#21322f" : C.clay,
      arms = on ? body : C.skin,
      hair = on ? body : C.ink;
    const x = 391,
      y = 279;
    k.oval(g, x + 1, y + 2, 28, 4, "#5b5d49");
    stroke(
      g,
      [
        [x - 7, y - 58],
        [x - 11, y - 3],
        [x - 19, y - 2],
      ],
      on ? body : C.ink,
      8,
    );
    stroke(
      g,
      [
        [x + 7, y - 58],
        [x + 10, y - 5],
        [x + 21, y - 5],
      ],
      on ? body : C.blue,
      8,
    );
    k.poly(
      g,
      [
        [x - 24, y - 123 - shrug],
        [x + 15, y - 122 - shrug],
        [x + 26, y - 63],
        [x + 19, y - 54],
        [x - 24, y - 54],
      ],
      body,
    );
    k.rect(g, x - 4, y - 135, 16, 20, arms);
    face(g, k, x + 2, y - 151, 1.02, arms, hair, !on);
    const wrist = [438, 193 + 10 * shrink];
    stroke(g, [[405, 166 - shrug], [423, 192 - shrug], wrist], arms, 7);
    g.save();
    g.translate(...wrist);
    g.rotate(-0.35 + 1.1 * shrink);
    stroke(
      g,
      [
        [0, 7],
        [0, -78],
      ],
      on ? body : C.ink,
      3,
    );
    const span = l(68, 7, shrink),
      depth = l(35, 58, shrink);
    g.beginPath();
    g.moveTo(-span, -50);
    g.quadraticCurveTo(-span * 0.78, -50 - depth, 0, -50 - depth);
    g.quadraticCurveTo(span * 0.78, -50 - depth, span, -50);
    g.quadraticCurveTo(span * 0.52, -57, 0, -50);
    g.quadraticCurveTo(-span * 0.45, -57, -span, -50);
    g.fillStyle = on ? body : C.blue;
    g.fill();
    g.restore();
  }

  function practical(g, t, on, k) {
    const n = f(k, t, 0.75, 4.35),
      tipX = l(253, 327, n),
      tipY = l(110, 94, n),
      litX = l(393, 559, n);
    g.save();
    // Both views record the same moving light. Only the wider view includes its fixture.
    if (!on) {
      g.translate(-683, -211);
      g.scale(1.88, 1.88);
    }
    gradient(g, k, 0, 0, 1000, 450, "#343e3b", "#1e302e");
    k.rect(g, 0, 174, 1000, 246, "#735d4f");
    k.poly(
      g,
      [
        [327, 181],
        [621, 171],
        [708, 278],
        [350, 291],
      ],
      "#a99c80",
    );
    for (let i = 0; i < 5; i++)
      stroke(
        g,
        [
          [377, 198 + i * 13],
          [520 + i * 7, 192 + i * 13],
        ],
        "#686957",
        2,
      );
    k.label(g, "14", 537, 237, { size: 25, color: "#505047" });
    g.beginPath();
    g.ellipse(552, 229, 25, 17, -0.13, 0, tau);
    g.strokeStyle = "#8c4334";
    g.lineWidth = 3;
    g.stroke();

    k.oval(g, 174, 223, 51, 10, C.ink);
    stroke(
      g,
      [
        [169, 216],
        [160, 131],
        [207, 79],
        [tipX, tipY],
      ],
      C.ink,
      9,
    );
    stroke(
      g,
      [
        [172, 214],
        [166, 133],
        [210, 84],
        [tipX, tipY],
      ],
      "#a58f78",
      3,
    );
    const bulb = [tipX + 13, tipY + 13],
      focus = [litX, 230];
    g.save();
    g.globalCompositeOperation = "screen";
    const beam = g.createLinearGradient(bulb[0], bulb[1], focus[0], focus[1]);
    beam.addColorStop(0, "rgba(255,209,120,.065)");
    beam.addColorStop(1, "rgba(255,209,120,.2)");
    k.poly(g, [bulb, [focus[0] - 94, focus[1] + 15], [focus[0] + 79, focus[1] - 5]], beam);
    g.translate(...focus);
    g.scale(1, 0.33);
    const spot = g.createRadialGradient(0, 0, 6, 0, 0, 109);
    spot.addColorStop(0, "rgba(255,219,149,.61)");
    spot.addColorStop(0.7, "rgba(245,190,105,.33)");
    spot.addColorStop(1, "rgba(245,190,105,0)");
    k.rect(g, -112, -112, 224, 224, spot);
    g.restore();
    g.save();
    g.translate(tipX, tipY);
    g.rotate(0.47 + 0.13 * n);
    k.poly(
      g,
      [
        [-21, -13],
        [5, -15],
        [33, 12],
        [-30, 12],
      ],
      C.blue,
    );
    k.oval(g, 1, 12, 32, 4, C.gold);
    g.restore();
    g.restore();
  }

  function warmCool(g, t, on, k) {
    const cross = f(k, t, 0.7, 4.5),
      x = 236 + 322 * cross;
    const cold = on ? "#7397a3" : "#a39f8d",
      warm = on ? "#cc995f" : "#ada48b";
    gradient(g, k, 0, 0, 415, 246, cold, on ? "#415d6b" : "#837d70");
    gradient(g, k, 415, 0, 385, 246, warm, on ? "#e4ba7e" : "#b3a68c");
    k.rect(g, 47, 59, 104, 131, on ? "#456774" : "#7b7f74");
    for (const y of [83, 118, 152]) k.rect(g, 58, y, 78, 4, on ? "#799aa1" : "#a39e8b");
    k.rect(g, 404, 0, 12, 250, C.ink);
    k.rect(g, 480, 40, 226, 119, on ? "#ae774d" : "#918775");
    k.rect(g, 492, 51, 202, 96, on ? "#e7bc80" : "#b5ad95");
    for (let i = 0; i < 5; i++)
      k.rect(g, 505 + i * 38, 99 + (i % 2) * 8, 21, 39 - (i % 2) * 8, i % 2 ? "#817a61" : "#9b8160");
    k.rect(g, 0, 246, 800, 84, "#9b9480");
    k.rect(g, 403, 248, 15, 82, C.ink);
    const warmth = on ? f(k, x, 383, 448) : 0.53,
      bob = 2.2 * Math.sin(cross * tau * 4),
      look = f(k, t, 4.6, 5.35);
    const jacket = palette("#4a626f", "#b57b50", warmth),
      skin = palette("#a2b1ad", "#edbd81", warmth);
    k.oval(g, x, 263, 25, 5, "#797b69");
    stroke(
      g,
      [
        [x - 5, 207],
        [x - 8 + 5 * Math.sin(cross * 10 * pi), 257],
      ],
      C.ink,
      8,
    );
    stroke(
      g,
      [
        [x + 5, 207],
        [x + 8 - 5 * Math.sin(cross * 10 * pi), 258],
      ],
      C.ink,
      8,
    );
    k.poly(
      g,
      [
        [x - 18, 152 + bob],
        [x + 13, 151 + bob],
        [x + 22, 212],
        [x - 20, 213],
      ],
      jacket,
    );
    k.rect(g, x - 6, 137 + bob, 14, 18, skin);
    g.save();
    g.translate(x, 117 + bob);
    g.scale(look > 0.5 ? -1 : 1, 1);
    face(g, k, 0, 0, 1, skin, C.ink);
    g.restore();
    stroke(
      g,
      [
        [x + 6, 161 + bob],
        [x + 17, 183 + bob],
        [x + 15, 194],
      ],
      skin,
      5,
    );
  }

  function key(g, k, x, y, angle) {
    g.save();
    g.translate(x, y);
    g.rotate(angle);
    g.beginPath();
    g.arc(0, 0, 13, 0, tau);
    g.strokeStyle = C.orange;
    g.lineWidth = 7;
    g.stroke();
    k.rect(g, 9, -4, 40, 8, C.orange);
    k.rect(g, 34, 1, 6, 10, C.orange);
    k.rect(g, 43, 1, 6, 7, C.orange);
    g.restore();
  }
  function accent(g, t, on, k) {
    if (t < 3) {
      k.rect(g, 0, 0, 800, 330, "#77827c");
      for (let i = 0; i < 6; i++) {
        const x = 18 + i * 131;
        const col = on
          ? ["#8e9993", "#89958d", "#939c94"][i % 3]
          : ["#d59c55", "#6597a0", "#cd7358", "#99a160", "#997695", "#5f9592"][i];
        k.rect(g, x, 22, 117, 276, col);
        for (let j = 0; j < 4; j++) k.rect(g, x + 26, 46 + j * 8, 60, 3, "#65746a");
        k.oval(g, x + 83, 160, 6, 6, C.ink);
      }
      const sway = 0.15 * Math.sin(t * 4.2);
      key(g, k, 494, 163, pi * 0.53 + sway);
    } else {
      const n = f(k, t, 3.05, 5.4),
        x = 339 + 121 * n,
        y = 164 + 10 * Math.sin(pi * n);
      k.rect(g, 0, 0, 800, 330, on ? "#89938c" : "#8da5a3");
      for (let i = 0; i < 3; i++) {
        const xx = 96 + i * 306;
        const c = on ? "#818d84" : ["#a07883", "#6f9a9b", "#b48a59"][i];
        k.oval(g, xx, 99, 30, 33, c);
        k.poly(
          g,
          [
            [xx - 51, 244],
            [xx - 40, 158],
            [xx - 17, 134],
            [xx + 21, 135],
            [xx + 43, 161],
            [xx + 52, 244],
          ],
          c,
        );
      }
      stroke(
        g,
        [
          [0, 233],
          [185, 202],
          [x - 22, 163 + 17 * n],
        ],
        on ? "#546d66" : "#a16e86",
        45,
      );
      stroke(
        g,
        [
          [x - 36, 166 + 17 * n],
          [x - 10 - 20 * n, 159 + 15 * n],
        ],
        C.skin,
        18,
      );
      stroke(
        g,
        [
          [800, 230],
          [593, 206],
          [529 - 49 * n, 185 - 12 * n],
        ],
        on ? "#58645e" : "#c88458",
        43,
      );
      stroke(
        g,
        [
          [533 - 49 * n, 185 - 12 * n],
          [504 - 39 * n, 169],
        ],
        C.skin,
        20,
      );
      key(g, k, x, y, 0.14 + 0.1 * n);
    }
  }

  function reflection(g, t, on, k) {
    k.rect(g, 0, 0, 800, 330, "#766c5b");
    for (let i = 0; i < 5; i++) {
      const x = 520 + i * 59;
      k.rect(g, x, 58, 50, 82, ["#8b8872", "#756b60", "#839984"][i % 3]);
      k.oval(g, x + 25, 94, 15, 15, "#54695f");
    }
    k.rect(g, 90, 20, 470, 244, C.ink);
    gradient(g, k, 101, 31, 448, 222, "#6a9192", "#94aca0");
    g.save();
    g.beginPath();
    g.rect(103, 33, 444, 218);
    g.clip();
    if (on) {
      g.globalAlpha = 0.63;
      k.rect(g, 164, 38, 123, 205, "#446d71");
      k.rect(g, 177, 48, 99, 184, "#91a39b");
      const arrival = f(k, t, 0.65, 3.55),
        xx = 65 + 177 * arrival;
      k.person(g, xx, 233, 1.24, "#455960");
      k.oval(g, xx - 3, 123, 12, 7, "#5b6e6e");
    }
    g.globalAlpha = 0.15;
    k.poly(
      g,
      [
        [267, 28],
        [344, 28],
        [221, 252],
        [163, 252],
      ],
      C.cream,
    );
    g.restore();
    k.rect(g, 92, 254, 467, 10, C.wood);
    // The worker and the wiping hand remain identical in both versions.
    const turn = f(k, t, 4.1, 5.05),
      x = 487,
      y = 274;
    k.poly(
      g,
      [
        [x - 28, y + 56],
        [x - 45, y - 48],
        [x - 12, y - 89],
        [x + 21, y - 88],
        [x + 57, y - 55],
        [x + 65, y + 56],
      ],
      C.blue,
    );
    g.save();
    g.translate(x, y - 119);
    g.scale(turn > 0.53 ? 1 : -1, 1);
    face(g, k, 0, 0, 1.21, C.skin, C.ink);
    g.restore();
    const stop = Math.min(t, 4.06);
    const wx = 374 + 23 * Math.cos(stop * tau * 0.67),
      wy = 151 + 16 * Math.sin(stop * tau * 0.67);
    stroke(
      g,
      [
        [467, 208],
        [422, 203],
        [wx, wy],
      ],
      C.skin,
      10,
    );
    k.poly(
      g,
      [
        [wx - 15, wy - 13],
        [wx + 12, wy - 10],
        [wx + 18, wy + 10],
        [wx - 10, wy + 13],
      ],
      C.cream,
    );
  }

  function movingLight(g, t, on, k) {
    k.rect(g, 0, 0, 800, 330, "#263b3a");
    for (let row = 0; row < 2; row++) {
      const y = 37 + row * 137;
      k.rect(g, 41, y - 6, 718, 113, "#344641");
      k.rect(g, 41, y + 102, 718, 9, "#7b6950");
      let x = 62;
      for (let j = 0; x < 733; j++) {
        const w = [18, 28, 15, 32, 23, 21][(j + row) % 6],
          h = 72 + ((j * 11 + row * 7) % 26);
        const c = ["#846d54", "#637d73", "#526d6f", "#9e7856", "#798474"][(j + 2 * row) % 5];
        k.rect(g, x, y + 99 - h, w, h, c);
        k.rect(g, x + 4, y + 105 - h, w - 8, 2, "#ac9c7c");
        k.rect(g, x + 5, y + 83, w - 10, 3, "#b5a388");
        x += w + 3;
      }
    }
    const offset = on ? l(-128, 935, f(k, t, 0.45, 5.65)) : 170;
    g.save();
    g.beginPath();
    g.rect(42, 29, 717, 277);
    g.clip();
    g.globalCompositeOperation = "screen";
    for (const dx of [-60, 0, 64]) {
      const x = offset + dx;
      k.poly(
        g,
        [
          [x, 27],
          [x + 31, 27],
          [x - 52, 306],
          [x - 83, 306],
        ],
        "rgba(254,190,111,.46)",
      );
      k.poly(
        g,
        [
          [x - 4, 27],
          [x + 34, 27],
          [x - 49, 306],
          [x - 87, 306],
        ],
        "rgba(251,196,121,.11)",
      );
    }
    g.restore();
    k.rect(g, 37, 29, 6, 282, "#454c42");
    k.rect(g, 755, 29, 6, 282, "#454c42");
    // A repeatable in-frame event gives the fixed lighting take an observable clock as well.
    const handAngle = (t / 6) * pi * 0.68 - pi / 2,
      cx = 720,
      cy = 16;
    k.oval(g, cx, cy, 12, 12, C.pale);
    k.line(
      g,
      [
        [cx, cy],
        [cx + Math.cos(handAngle) * 9, cy + Math.sin(handAngle) * 9],
      ],
      C.ink,
      2,
    );
  }

  function shadow(g, t, on, k) {
    gradient(g, k, 0, 0, 800, 330, "#c8b79a", "#d4c3a6");
    const y = 116 + 6 * Math.sin((t * pi) / 3);
    g.save();
    g.translate(397, y + 55);
    g.rotate(-0.12 + 0.065 * Math.sin((t * pi) / 3));
    const pleat = [
      [-156, -49],
      [-104, -75],
      [-52, -48],
      [0, -75],
      [52, -48],
      [104, -75],
      [151, -50],
      [151, 48],
      [103, 23],
      [52, 50],
      [0, 25],
      [-52, 50],
      [-104, 24],
      [-156, 50],
    ];
    // Same light direction, object and camera. A larger source spreads the penumbra.
    g.save();
    g.translate(20, 24);
    if (on) g.filter = "blur(13px)";
    k.poly(g, pleat, on ? "rgba(58,51,43,.48)" : "rgba(58,51,43,.60)");
    g.restore();
    const top = [-49, -75, -48, -75, -48, -75, -50],
      bottom = [50, 24, 50, 25, 50, 23, 48],
      xs = [-156, -104, -52, 0, 52, 104, 151];
    for (let i = 0; i < 6; i++) {
      const x = xs[i],
        nx = xs[i + 1];
      const col = on ? (i % 2 ? "#e0d2b1" : "#e9dcbf") : i % 2 ? "#bcac8e" : "#f0e0bc";
      k.poly(
        g,
        [
          [x, top[i]],
          [nx, top[i + 1]],
          [nx, bottom[i + 1]],
          [x, bottom[i]],
        ],
        col,
      );
      for (let j = 0; j < 3; j++) {
        const py = -12 + 19 * j;
        k.line(
          g,
          [
            [x + 8, py],
            [nx - 8, py - 5],
          ],
          on ? "#d6c8ab" : i % 2 ? "#a99b81" : "#cfbd9c",
          1.5,
        );
      }
    }
    g.restore();
  }

  function present(g, k, t) {
    k.rect(g, 0, 0, 800, 330, "#7b948a");
    k.rect(g, 0, 208, 800, 122, "#9c8163");
    k.rect(g, 557, 28, 117, 128, "#48615c");
    k.rect(g, 564, 35, 103, 113, "#adc1ae");
    k.line(
      g,
      [
        [615, 36],
        [615, 147],
      ],
      "#6d8477",
      4,
    );
    const move = f(k, t, 0, 1.15) - f(k, t, 5.05, 6);
    k.poly(
      g,
      [
        [182, 214],
        [206, 146],
        [234, 125],
        [263, 125],
        [299, 150],
        [322, 214],
      ],
      C.blue,
    );
    k.rect(g, 234, 107, 23, 25, C.skin);
    face(g, k, 244, 84, 1.23, C.skin, C.ink);
    const x = 360 + 24 * move;
    k.poly(
      g,
      [
        [331, 219],
        [456, 214],
        [480, 253],
        [352, 265],
      ],
      "#e8d5a8",
    );
    k.poly(
      g,
      [
        [351, 225],
        [399, 220],
        [412, 239],
        [363, 248],
      ],
      "#889888",
    );
    stroke(
      g,
      [
        [276, 155],
        [313, 185],
        [x, 220 - 7 * move],
      ],
      C.skin,
      10,
    );
  }
  function memory(g, k, t) {
    gradient(g, k, 0, 0, 800, 330, "#92a293", "#d8ba83");
    k.rect(g, 0, 233, 800, 97, "#8d8065");
    k.poly(
      g,
      [
        [52, 208],
        [200, 113],
        [310, 197],
        [426, 97],
        [603, 205],
        [760, 145],
        [825, 207],
        [825, 235],
        [45, 235],
      ],
      "#77877a",
    );
    const x = 350 + 86 * f(k, t, 1.4, 4.6);
    k.person(g, x, 273, 1.18, "#504e40");
    const y = 102 + 7 * Math.sin(t * 2);
    k.line(
      g,
      [
        [x + 17, 218],
        [525, y + 29],
      ],
      "#625c47",
      1.8,
    );
    k.poly(
      g,
      [
        [525, y - 24],
        [551, y],
        [525, y + 32],
        [503, y],
      ],
      C.clay,
    );
    k.line(
      g,
      [
        [525, y + 31],
        [539, y + 42],
        [530, y + 49],
      ],
      "#716953",
      2,
    );
  }
  function ratio(g, t, on, k) {
    const inMemory = t >= 1.45 && t < 4.65;
    if (inMemory) memory(g, k, t);
    else present(g, k, t);
    if (on && inMemory) {
      const side = (800 - (330 * 4) / 3) / 2;
      k.rect(g, 0, 0, side, 330, C.night);
      k.rect(g, 800 - side, 0, side, 330, C.night);
    }
  }

  Object.assign((window.TechniqueScenes ||= {}), {
    "light-silhouette": {
      labels: [
        "剪影",
        "正面有补光，可见脸部",
        "亮门作背景，人物只余轮廓",
        "等他收拢伞沿，再看双肩微抬。失去面部细节后，你还能从哪些轮廓读出迟疑？",
      ],
      draw: silhouette,
    },
    "light-practical": {
      labels: [
        "画内光源",
        "只看局部，灯在画外",
        "取到灯罩，看见光从何来",
        "两版都是同一盏灯转向同一张纸。红圈被照亮时，哪一版让你能把手边的灯和页面上的光连起来？",
      ],
      draw: practical,
    },
    "light-warm-cool": {
      labels: [
        "分区冷暖光",
        "门里门外接近中性色",
        "从青冷天光走进暖色店内",
        "盯住同一张脸跨过门槛的瞬间。注意环境颜色和皮肤受光怎样共同交代位置的变化。",
      ],
      draw: warmCool,
    },
    "light-accent": {
      labels: [
        "单一强调色",
        "钥匙周围也有多种醒目色",
        "仅钥匙保留鲜橙色",
        "橙色钥匙先出现在柜门，随后换到两人手中。比较切镜后重新找到它花了多久。",
      ],
      draw: accent,
    },
    "light-reflection": {
      labels: [
        "用倒影同框",
        "玻璃只显出表面",
        "倒影先给出身后的来人",
        "店员擦窗的动作没有变。留意他转头之前，能否从窗里发现走到门口的人。",
      ],
      draw: reflection,
    },
    "light-moving-light": {
      labels: [
        "用移动光纹提示画外变化",
        "窗纹停在原处",
        "窗纹依次扫过两排书",
        "机位和书脊一直不动。从哪一排先亮、哪一排最后暗下来，判断画外光源经过的方向。",
      ],
      draw: movingLight,
    },
    "light-shadow": {
      labels: [
        "用阴影软硬交代质感",
        "较小光源形成硬边",
        "较大光源形成软边",
        "同一张折纸在同一入光方向缓缓转动。比较纸边投影的边缘宽度，以及压纹和折面各有多清楚。",
      ],
      draw: shadow,
    },
    "light-ratio": {
      labels: [
        "用画幅标记叙事层",
        "当下和回忆均为宽幅",
        "切入回忆时收成 4:3",
        "镜头从桌边的相册切入放风筝的往事，再回到访谈。两版内容相同，看哪一刻画框帮你认出时间层。",
      ],
      draw: ratio,
    },
  });
})();
