"use strict";
(() => {
  const P = {
    sky: "#adc4b7",
    back: "#79978b",
    paper: "#eddfba",
    light: "#fff0cb",
    floor: "#b0a083",
    ink: "#263a38",
    teal: "#437671",
    dark: "#294f4c",
    coral: "#c76d50",
    gold: "#e7af57",
    skin: "#dfac7d",
    rose: "#8e4c3c",
  };
  const pi = Math.PI,
    tau = 2 * pi;
  const mix = (a, b, p) => a + (b - a) * p;
  const clamp = (x) => Math.max(0, Math.min(1, x));
  const ramp = (t, a, b) => clamp((t - a) / (b - a));
  const soft = (k, t, a, b) => k.ease(ramp(t, a, b));
  function bar(g, pts, c, w) {
    g.save();
    g.strokeStyle = c;
    g.lineWidth = w;
    g.lineCap = "round";
    g.lineJoin = "round";
    g.beginPath();
    pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
    g.stroke();
    g.restore();
  }
  function room(g, k, ground = 252) {
    k.rect(g, 0, 0, 800, 330, P.sky);
    k.rect(g, 0, ground, 800, 330 - ground, P.floor);
    k.rect(g, 0, ground - 8, 800, 8, P.dark);
    for (let x = 42; x < 800; x += 138) k.rect(g, x, ground - 45, 3, 36, P.back);
  }
  function windowpane(g, k, x, y, w, h) {
    k.rect(g, x, y, w, h, P.dark);
    k.rect(g, x + 6, y + 6, w - 12, h - 12, P.paper);
    k.rect(g, x + w * 0.5 - 2, y + 5, 4, h - 10, P.back);
    k.rect(g, x + 5, y + h * 0.54, w - 10, 4, P.back);
  }
  function head(g, k, x, y, z = 1, dir = 1, col = P.skin) {
    g.save();
    g.translate(x, y);
    g.scale(z * dir, z);
    k.oval(g, 0, 0, 20, 25, col);
    k.poly(
      g,
      [
        [13, -7],
        [24, 2],
        [16, 5],
      ],
      col,
    );
    k.poly(
      g,
      [
        [-20, 8],
        [-23, -8],
        [-17, -23],
        [2, -29],
        [18, -20],
        [20, -11],
        [7, -14],
        [-7, -6],
        [-11, 7],
      ],
      P.ink,
    );
    k.oval(g, 12, -3, 2.1, 2.1, P.ink);
    g.restore();
  }
  function parcel(g, k, x, y, s = 1) {
    k.rect(g, x - 21 * s, y - 15 * s, 42 * s, 30 * s, P.gold);
    k.rect(g, x - 22 * s, y - 15 * s, 44 * s, 6 * s, P.paper);
    k.rect(g, x - 4 * s, y - 16 * s, 7 * s, 31 * s, P.coral);
  }
  function squash(g, t, on, k) {
    room(g, k, 260);
    windowpane(g, k, 50, 37, 100, 92);
    const ground = 260,
      r = 25,
      first = 1.35,
      contacts = [first, 2.95, 4.12, 4.93, 5.49];
    const ends = [0, ...contacts, 6],
      heights = [153, 98, 57, 29, 14, 5];
    let n = ends.findIndex((v, i) => i > 0 && t <= v) - 1;
    if (n < 0) n = ends.length - 2;
    const u = ramp(t, ends[n], ends[n + 1]);
    const altitude = n === 0 ? heights[0] * (1 - u * u) : heights[n] * 4 * u * (1 - u);
    const x = 220 + 375 * k.ease(t / 6);
    let sy = 1;
    if (on)
      for (const [i, hit] of contacts.entries()) {
        const d = t - hit,
          weight = 1 - i * 0.13;
        const compression = Math.exp(-((d / 0.115) ** 2));
        const stretch = Math.exp(-(((Math.abs(d) - 0.19) / 0.093) ** 2));
        sy += weight * (-0.39 * compression + 0.23 * stretch);
      }
    // In a 2-D drawing, multiplying one axis by the reciprocal preserves the area.
    const rx = r / sy,
      ry = r * sy;
    const y = ground - altitude - ry;
    k.oval(g, x, ground + 2, Math.max(8, 33 - altitude * 0.12), 3, P.back);
    k.oval(g, x, y, rx, ry, P.coral);
    k.oval(g, x - rx * 0.28, y - ry * 0.35, rx * 0.17, ry * 0.13, P.paper);
  }

  function overlap(g, t, on, k) {
    room(g, k);
    windowpane(g, k, 583, 41, 127, 147);
    const stop = 2.75,
      travel = clamp(t / stop),
      x = 178 + 300 * (1 - (1 - travel) ** 1.12);
    const timeAfter = t - stop;
    let swing = 0;
    if (on) {
      // During the run the bag lags. At the halt it swings past vertical and loses energy.
      swing =
        t < stop
          ? -0.31 * soft(k, t, 0, 0.55) + 0.045 * Math.sin(t * 9) * Math.sin(pi * travel)
          : Math.exp(-1.35 * timeAfter) *
            (-0.31 * Math.cos(5.1 * timeAfter) + 0.87 * Math.sin(5.1 * timeAfter));
    }
    const st = Math.sin(t * 8) * Math.sin(pi * travel);
    const y = 248;
    bar(
      g,
      [
        [x - 4, y - 48],
        [x - 9 - 9 * st, y - 22],
        [x - 13 - 14 * st, y - 2],
      ],
      P.ink,
      8,
    );
    bar(
      g,
      [
        [x + 6, y - 48],
        [x + 9 + 13 * st, y - 20],
        [x + 13 + 17 * st, y - 2],
      ],
      P.dark,
      8,
    );
    k.poly(
      g,
      [
        [x - 17, y - 89],
        [x + 10, y - 92],
        [x + 20, y - 52],
        [x + 13, y - 42],
        [x - 19, y - 43],
      ],
      P.teal,
    );
    head(g, k, x + 1, y - 112, 0.78);
    const anchor = [x - 3, y - 83],
      bag = [anchor[0] + Math.sin(swing) * 63, anchor[1] + Math.cos(swing) * 63];
    bar(g, [anchor, [bag[0] - 9, bag[1] - 10]], P.dark, 3);
    bar(g, [anchor, [bag[0] + 9, bag[1] - 10]], P.dark, 3);
    const lag =
      on && timeAfter > 0
        ? 0.45 * Math.exp(-1.18 * timeAfter) * Math.sin(5.6 * timeAfter - 0.8)
        : swing * 0.5;
    g.save();
    g.translate(bag[0], bag[1]);
    g.rotate(-swing * 0.65);
    k.rect(g, -18, -11, 36, 23, P.coral);
    k.poly(
      g,
      [
        [-18, -11],
        [18, -11],
        [11, -1],
        [-11, -1],
      ],
      P.gold,
    );
    bar(
      g,
      [
        [14, 9],
        [14 + Math.sin(lag) * 11, 20],
        [15 + Math.sin(lag) * 22, 30],
      ],
      P.gold,
      3,
    );
    g.restore();
    k.line(
      g,
      [
        [521, 250],
        [521, 265],
      ],
      P.rose,
      3,
    );
  }

  function canon(g, t, on, k) {
    k.rect(g, 0, 0, 800, 330, P.dark);
    k.rect(g, 0, 254, 800, 76, P.teal);
    for (let i = 0; i < 3; i++) {
      const x = 192 + 208 * i,
        y = 233,
        base = on ? i * 0.69 : 0,
        l = t - base;
      const spread = 0.07 + 1.14 * (soft(k, l, 0.35, 1.0) - soft(k, l, 3.1, 3.85));
      const rotation = 0.42 * (soft(k, l, 1.3, 2.3) - soft(k, l, 2.75, 3.75));
      g.save();
      g.translate(x, y);
      g.rotate(rotation);
      for (let j = 0; j < 12; j++) {
        const a = -pi / 2 - spread + (2 * spread * j) / 12,
          b = a + spread / 6;
        const pt = (q, r) => [Math.cos(q) * r, Math.sin(q) * r];
        k.poly(g, [[0, 0], pt(a, 102), pt(b, 102)], j % 2 ? P.gold : P.paper);
        k.line(g, [pt(a, 13), pt(a, 96)], P.rose, 1.3);
      }
      k.oval(g, 0, 0, 6, 6, P.coral);
      g.restore();
      k.oval(g, x, y + 8, 24, 2, P.ink);
    }
  }

  function secondary(g, t, on, k) {
    g.save();
    const close = soft(k, t, 2.05, 2.5) - soft(k, t, 4.2, 4.65),
      zoom = 1 + 1.45 * close;
    g.translate((1 - zoom) * 361, (1 - zoom) * 264 - 55 * close);
    g.scale(zoom, zoom);
    room(g, k, 263);
    windowpane(g, k, 82, 28, 145, 121);
    const bob = 2.4 * Math.sin(t * 3.1),
      roll = on ? 0.5 - 0.5 * Math.cos(t * 3.3) : 0;
    k.poly(
      g,
      [
        [308, 270],
        [322, 170],
        [355, 142],
        [398, 142],
        [438, 186],
        [452, 267],
      ],
      P.teal,
    );
    k.rect(g, 365, 122, 23, 26, P.skin);
    head(g, k, 371, 100 + bob, 1.3);
    bar(
      g,
      [
        [383, 113 + bob],
        [388, 114 + bob + 2 * Math.sin(t * 6)],
      ],
      P.rose,
      1.6,
    );
    bar(
      g,
      [
        [405, 166],
        [439, 205 + bob],
        [465, 204],
      ],
      P.teal,
      16,
    );
    bar(
      g,
      [
        [463, 204],
        [478, 194 + bob],
      ],
      P.skin,
      8,
    );
    k.rect(g, 93, 229, 594, 12, P.light);
    k.rect(g, 105, 241, 570, 12, P.floor);
    // Beneath the tabletop, the other hand worries the visitor label.
    k.rect(g, 319, 271, 57, 30, P.paper);
    k.rect(g, 322, 274, 32, 3, P.back);
    k.poly(
      g,
      [
        [376, 271],
        [376, 271 + roll * 19],
        [376 - roll * 21, 271],
      ],
      P.gold,
    );
    bar(
      g,
      [
        [332, 257],
        [348, 267],
        [369 - roll * 11, 271 + roll * 4],
      ],
      P.skin,
      7,
    );
    k.line(
      g,
      [
        [106, 253],
        [106, 329],
      ],
      P.dark,
      8,
    );
    k.line(
      g,
      [
        [673, 253],
        [673, 329],
      ],
      P.dark,
      8,
    );
    g.restore();
  }

  function arc(g, t, on, k) {
    room(g, k, 270);
    windowpane(g, k, 282, 26, 351, 191);
    const u = soft(k, t, 0.55, 5.0),
      shift = 144 * u,
      shoulder = [286 + shift, 196],
      wrist = [mix(322, 550, u), 160 - (on ? 73 * Math.sin(pi * u) : 0)];
    const cloth = [
      [wrist[0], 32],
      [645, 32],
      [645, 212],
      [wrist[0] + 2, 212],
    ];
    k.poly(g, cloth, P.teal);
    for (let j = 1; j <= 5; j++) {
      const x = mix(wrist[0], 645, j / 6);
      k.line(
        g,
        [
          [x, 32],
          [x + 3, 212],
        ],
        P.dark,
        2,
      );
    }
    const trail = [];
    for (let i = 0; i <= 12; i++) {
      const f = (u * i) / 12;
      trail.push([mix(322, 550, f), 160 - (on ? 73 * Math.sin(pi * f) : 0)]);
    }
    for (const [i, pt] of trail.entries()) if (i % 2 === 0) k.oval(g, pt[0], pt[1], 2.4, 2.4, P.rose);
    const upper = [mix(shoulder[0], wrist[0], 0.5) - 9, mix(shoulder[1], wrist[1], 0.5) + 27];
    k.poly(
      g,
      [
        [237 + shift, 182],
        [279 + shift, 172],
        [304 + shift, 192],
        [291 + shift, 267],
        [237 + shift, 267],
      ],
      P.coral,
    );
    head(g, k, 258 + shift, 148, 0.85);
    bar(g, [shoulder, upper, wrist], P.skin, 8);
    k.oval(g, wrist[0], wrist[1], 7, 7, P.skin);
  }

  function spacing(g, t, on, k) {
    k.rect(g, 0, 0, 800, 330, P.dark);
    k.rect(g, 121, 65, 557, 208, P.teal);
    k.rect(g, 166, 87, 465, 162, P.ink);
    k.rect(g, 186, 101, 426, 130, P.floor);
    const u = ramp(t, 0.65, 4.75),
      distance = (f) => (on ? f * f * f : f),
      x = 228 + 302 * distance(u);
    k.rect(g, 212, 147, 344, 33, P.dark);
    k.rect(g, 223, 159, 325, 8, P.back);
    for (let j = 0; j <= 8; j++) {
      const tick = 228 + 302 * distance(j / 8);
      k.line(
        g,
        [
          [tick, 194],
          [tick, 205],
        ],
        P.dark,
        1.7,
      );
    }
    k.oval(g, x, 164, 14, 22, P.gold);
    k.rect(g, 80, 139, x - 88, 17, P.coral);
    k.oval(g, x - 8, 148, 8, 8, P.coral);
    k.label(g, "等时间采样的位置", 399, 260, { align: "center", size: 14, color: P.light });
  }

  function keyPoses(g, t, on, k) {
    room(g, k, 272);
    k.rect(g, 552, 38, 119, 231, P.back);
    k.rect(g, 560, 47, 102, 222, P.dark);
    const visitor = soft(k, t, 1.75, 2.7);
    g.save();
    g.beginPath();
    g.rect(561, 49, 101, 220);
    g.clip();
    k.person(g, 690 - 70 * visitor, 255, 1.04, P.gold);
    g.restore();
    const settle = on ? soft(k, t, 2.8, 3.65) : ramp(t, 0.65, 4.85);
    const glance = soft(k, t, on ? 1.75 : 0.7, on ? 2.02 : 4.1);
    const torso = 361,
      x = mix(317, 408, settle),
      y = mix(169, 217, settle) - (on ? 33 * Math.sin(pi * settle) : 0);
    const body = () => {
      k.poly(
        g,
        [
          [325, 143],
          [358, 139],
          [382, 148],
          [400, 222],
          [385, 229],
          [326, 228],
        ],
        P.teal,
      );
      bar(
        g,
        [
          [343, 226],
          [336, 268],
        ],
        P.ink,
        9,
      );
      bar(
        g,
        [
          [375, 227],
          [382, 269],
        ],
        P.ink,
        9,
      );
      k.rect(g, 347, 123, 20, 24, P.skin);
      head(g, k, torso - 5 + 6 * glance, 108, 1, glance > 0.53 ? 1 : -1);
    };
    if (settle > 0.76) parcel(g, k, x, y);
    body();
    bar(
      g,
      [
        [334, 157],
        [315 + 65 * settle, 184],
        [x - 8, y + 4],
      ],
      P.skin,
      8,
    );
    if (settle <= 0.76) parcel(g, k, x, y);
    k.line(
      g,
      [
        [592, 230],
        [617, 230],
      ],
      P.back,
      2,
    );
  }

  function stepper(g, k, x, y, t, sneak, speed = 58) {
    const frequency = sneak ? 1.08 : 0.69,
      phase = t * frequency * tau;
    const stance = 0.6,
      stride = (speed * stance) / frequency,
      lift = sneak ? 12 : 19;
    const hips = [x + (sneak ? -4 : 0), y - (sneak ? 51 : 65) + Math.abs(Math.cos(phase)) * 3];
    for (let j = 0; j < 2; j++) {
      const gait = (t * frequency + j * 0.5) % 1,
        swing = clamp((gait - stance) / (1 - stance));
      // While this foot bears weight, its screen displacement exactly cancels body travel.
      const dx = gait < stance ? stride * (0.5 - gait / stance) : stride * (k.ease(swing) - 0.5);
      const foot = [x + dx, y - lift * Math.sin(pi * swing)];
      const knee = [mix(hips[0], foot[0], 0.54) + (sneak ? 17 : 7), mix(hips[1], foot[1], 0.54) - 3];
      bar(g, [hips, knee, foot], [P.dark, P.ink][j], 7);
      bar(g, [foot, [foot[0] + 10, foot[1] + (sneak ? 3 : 0)]], P.ink, 5);
    }
    const sx = hips[0] + (sneak ? 10 : 1),
      sy = hips[1] - 49;
    k.poly(
      g,
      [
        [sx - 14, sy],
        [sx + 13, sy - 3],
        [hips[0] + 14, hips[1] + 2],
        [hips[0] - 13, hips[1] + 2],
      ],
      P.coral,
    );
    const arm = sneak ? 12 : 12 * Math.sin(phase);
    bar(
      g,
      [
        [sx + 3, sy + 4],
        [sx + 10 + arm, sy + 23],
        [sx + 18 + arm, sy + (sneak ? 13 : 39)],
      ],
      P.skin,
      5,
    );
    head(g, k, sx + (sneak ? 8 : 0), sy - 13, 0.65);
  }
  function walk(g, t, on, k) {
    room(g, k, 252);
    windowpane(g, k, 89, 39, 145, 94);
    windowpane(g, k, 518, 39, 145, 94);
    for (let i = 0; i < 6; i++)
      k.line(
        g,
        [
          [i * 148, 252],
          [i * 148 - 27, 330],
        ],
        P.floor,
        2,
      );
    // The sleeping cat gives the quieter gait a reason.
    k.oval(g, 596, 254, 34, 11, P.dark);
    k.oval(g, 569, 246, 13, 10, P.dark);
    k.poly(
      g,
      [
        [557, 245],
        [557, 229],
        [567, 239],
        [578, 230],
        [578, 245],
      ],
      P.dark,
    );
    bar(
      g,
      [
        [613, 250],
        [630, 242],
        [623, 235],
      ],
      P.dark,
      5,
    );
    const x = 152 + 348 * ramp(t, 0, 6);
    k.oval(g, x + 1, 254, 34, 4, P.back);
    stepper(g, k, x, 252, t, on);
  }

  function eyes(g, t, on, k) {
    k.rect(g, 0, 0, 800, 330, P.sky);
    k.rect(g, 0, 260, 800, 70, P.floor);
    const shake = (soft(k, t, 1.1, 1.19) - soft(k, t, 1.6, 1.85)) * Math.sin(t * 28) * 4;
    k.rect(g, 94, 231, 156, 12, P.paper);
    k.rect(g, 105, 243, 7, 68, P.dark);
    g.save();
    g.translate(175 + shake, 228);
    k.poly(
      g,
      [
        [-25, -30],
        [20, -30],
        [14, 0],
        [-18, 0],
      ],
      P.light,
    );
    g.strokeStyle = P.light;
    g.lineWidth = 5;
    g.beginPath();
    g.arc(19, -18, 9, -pi / 2, pi / 2);
    g.stroke();
    g.restore();
    const turn = soft(k, t, 2.1, 3.27) - soft(k, t, 4.55, 5.5);
    const gaze = on ? soft(k, t, 1.22, 1.44) - soft(k, t, 4.04, 4.25) : turn;
    const hx = 492 - 21 * turn;
    k.poly(
      g,
      [
        [359, 330],
        [388, 248],
        [459, 215],
        [531, 216],
        [588, 244],
        [629, 330],
      ],
      P.teal,
    );
    k.rect(g, 465, 190, 51, 49, P.skin);
    k.oval(g, hx, 128, 75 - 7 * turn, 87, P.skin);
    k.poly(
      g,
      [
        [hx - 74, 130],
        [hx - 76, 89],
        [hx - 61, 62],
        [hx - 31, 40],
        [hx + 22, 41],
        [hx + 62, 64],
        [hx + 73, 103],
        [hx + 52, 122],
        [hx + 27, 93],
        [hx - 21, 80],
        [hx - 58, 98],
      ],
      P.ink,
    );
    const noseX = hx - 11 * turn;
    k.poly(
      g,
      [
        [noseX - 3, 137],
        [noseX - 8 - 6 * turn, 159],
        [noseX + 4, 159],
      ],
      P.coral,
    );
    for (const [i, dx] of [-27, 26].entries()) {
      const ex = hx + dx - 11 * turn,
        ey = 130 + i;
      k.oval(g, ex, ey, 15 - i * turn * 3, 8, P.light);
      k.oval(g, ex - 7 * gaze, ey, 4.3, 5.5, P.ink);
      bar(
        g,
        [
          [ex - 12, ey - 14],
          [ex + 8, ey - 15],
        ],
        P.ink,
        2.7,
      );
    }
    bar(
      g,
      [
        [hx - 13 - 8 * turn, 180],
        [hx + 10 - 8 * turn, 179],
      ],
      P.rose,
      2.4,
    );
  }

  function objectAct(g, t, on, k) {
    room(g, k, 249);
    k.rect(g, 78, 249, 645, 12, P.light);
    k.rect(g, 91, 261, 619, 12, P.floor);
    const approach = soft(k, t, 0.6, 2.35),
      pause = soft(k, t, 3.3, 4.45);
    const angle = on
      ? 0.35 + 0.87 * soft(k, t, 1.75, 2.65) - 0.38 * soft(k, t, 4.15, 5.15)
      : 0.35 - 0.33 * soft(k, t, 2.3, 3.8);
    const bx = 298,
      by = 239,
      l = 172;
    k.rect(g, bx, by - 1, l, 10, P.teal);
    k.rect(g, bx + 3, by - 5, l - 5, 7, P.paper);
    const end = [bx + l * Math.cos(angle), by - l * Math.sin(angle)];
    const hx = on ? 593 - 138 * approach + 64 * pause : mix(593, end[0] + 21, approach);
    const hy = on ? 142 + 37 * approach - 28 * pause : mix(142, end[1] - 12, approach);
    for (let i = 1; i <= 3; i++) {
      const a = (angle * i) / 4,
        edge = [bx + l * Math.cos(a), by - l * Math.sin(a)];
      k.poly(g, [[bx, by], edge, [edge[0] + 20, edge[1] - 8], [bx + 20, by - 8]], P.paper);
      k.line(g, [[bx, by], edge], P.floor, 1.2);
    }
    k.poly(g, [[bx, by], end, [end[0] + 20, end[1] - 8], [bx + 20, by - 8]], P.coral);
    k.line(g, [[bx, by], end], P.rose, 3);
    bar(
      g,
      [
        [731, 102],
        [hx + 84, hy - 37],
        [hx + 30, hy - 12],
      ],
      P.teal,
      29,
    );
    bar(
      g,
      [
        [hx + 34, hy - 14],
        [hx + 10, hy - 8],
        [hx, hy],
      ],
      P.skin,
      15,
    );
    bar(
      g,
      [
        [hx + 8, hy - 7],
        [hx - 8, hy + 1],
        [hx - 21, hy + 12],
      ],
      P.skin,
      6,
    );
  }

  function pixilate(g, t, on, k) {
    room(g, k, 247);
    windowpane(g, k, 44, 37, 161, 88);
    k.rect(g, 598, 154, 95, 9, P.light);
    k.rect(g, 607, 163, 7, 81, P.dark);
    k.rect(g, 678, 163, 7, 81, P.dark);
    k.rect(g, 629, 132, 42, 22, P.paper);
    k.line(
      g,
      [
        [635, 142],
        [665, 142],
      ],
      P.ink,
      2,
    );
    const progress = ramp(t, 0.4, 5.6),
      sampled = on ? Math.floor(progress * 18) / 18 : progress;
    const x = 126 + 462 * sampled;
    for (let j = 0; j < 10; j++)
      k.line(
        g,
        [
          [100 + j * 60, 256],
          [104 + j * 60, 262],
        ],
        P.dark,
        2,
      );
    if (on) {
      bar(
        g,
        [
          [x - 4, 195],
          [x - 4, 243],
          [x + 4, 243],
        ],
        P.ink,
        8,
      );
      bar(
        g,
        [
          [x + 5, 195],
          [x + 6, 243],
          [x + 13, 243],
        ],
        P.dark,
        7,
      );
      k.poly(
        g,
        [
          [x - 12, 155],
          [x + 12, 153],
          [x + 17, 202],
          [x - 15, 202],
        ],
        P.coral,
      );
      head(g, k, x, 141, 0.65);
      bar(
        g,
        [
          [x + 7, 160],
          [x + 12, 183],
          [x + 10, 192],
        ],
        P.skin,
        5,
      );
    } else stepper(g, k, x, 245, progress * 5.2, false, 462 / 5.2);
  }

  Object.assign((window.TechniqueScenes ||= {}), {
    "ani-squash": {
      labels: [
        "挤压与拉伸",
        "形状始终是圆球",
        "撞地时压扁，弹起时拉长",
        "两球的落点和起跳时间相同。盯住与地面接触前后的一小段，比较球给人的弹性。",
      ],
      draw: squash,
    },
    "ani-overlap": {
      labels: [
        "跟随与重叠动作",
        "人停，包也立即停",
        "人停，布包越过竖直线",
        "信使约在第三秒停步。继续看布包和流苏，谁先越过静止位置，谁最后平息？",
      ],
      draw: overlap,
    },
    "ani-canon": {
      labels: [
        "动作卡农",
        "三把扇子齐开齐合",
        "同一组动作依次进入",
        "认准开扇、转腕、合扇的顺序，看左扇已转动时，中扇和右扇分别在做哪一步。",
      ],
      draw: canon,
    },
    "ani-secondary": {
      labels: [
        "次要动作透露心事",
        "手安静放着",
        "手指卷起贴纸",
        "受访者回答时，两版的嘴和手势相同。把目光移到桌沿下面，比较那张贴纸透露的情绪。",
      ],
      draw: secondary,
    },
    "ani-arc": {
      labels: [
        "用弧线组织动作",
        "腕部沿直线过去",
        "腕部挑起再落下",
        "同一只手把帘边从左拉到右。看腕部经过的点，比较中段轨迹何时离开两端之间的连线。",
      ],
      draw: arc,
    },
    "ani-spacing": {
      labels: [
        "控制逐帧位移",
        "等距匀速压入",
        "先缓移，再迅速压入",
        "两根推杆同时出发，也同时压到底。刻线记录相等时间后的各个位置，越密处移动越慢。",
      ],
      draw: spacing,
    },
    "ani-key-poses": {
      labels: [
        "先摆关键姿势",
        "两端之间持续匀速过渡",
        "捧住、认出、藏好分拍摆姿",
        "等门边的人出现后，注意礼盒什么时候才开始移动。三次姿势把哪一个决定交给了观众？",
      ],
      draw: keyPoses,
    },
    "ani-walk": {
      labels: [
        "带性格的步态循环",
        "自然直立经过",
        "屈膝探脚经过",
        "人物在相同时间走过同一段地面。看他经过睡猫时膝盖的高度、脚尖和两臂的姿态。",
      ],
      draw: walk,
    },
    "ani-eyes": {
      labels: [
        "眼神先行",
        "眼和头同时转动",
        "眼先移，头稍后跟上",
        "杯子晃动时先找瞳孔，再看鼻尖。头转过去以前，你能否已经猜到他注意到了什么？",
      ],
      draw: eyes,
    },
    "ani-object": {
      labels: [
        "用物体演角色",
        "手靠近，封面顺势合下",
        "手靠近，封面先掀起来",
        "看最先动的是手还是封面。观察那次主动避让怎样让一本没有五官的书显出意愿。",
      ],
      draw: objectAct,
    },
    "ani-pixilation": {
      labels: [
        "真人逐格动画",
        "连续迈步去桌边",
        "并拢双脚逐格挪位",
        "盯住脚底与地面短线的关系。第二版每个位置都短暂定住，身体越过了正常走路的中间姿势。",
      ],
      draw: pixilate,
    },
  });
})();
