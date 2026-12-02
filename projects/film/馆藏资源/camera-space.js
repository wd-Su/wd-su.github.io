"use strict";
(() => {
  const C = {
    sky: "#aec7be",
    far: "#839e95",
    light: "#e9d8ac",
    pale: "#f7e9c3",
    gold: "#eab965",
    clay: "#d5855c",
    rust: "#934f3c",
    teal: "#356b65",
    deep: "#284947",
    ink: "#192e30",
    floor: "#9b9a77",
    trim: "#64847b",
    coat: "#c9694d",
    skin: "#e9ba88",
  };
  const pi = Math.PI;
  const phase = (t, start, end, kit) => kit.ease(Math.max(0, Math.min(1, (t - start) / (end - start))));
  function box(kit, g, x, y, w, h, color) {
    kit.rect(g, x, y, w, h, color);
  }
  function dot(kit, g, x, y, r, color) {
    kit.oval(g, x, y, r, r, color);
  }
  function stroke(g, pts, color, width) {
    g.save();
    g.lineCap = "round";
    g.lineJoin = "round";
    g.beginPath();
    for (const [i, [x, y]] of pts.entries()) i ? g.lineTo(x, y) : g.moveTo(x, y);
    g.strokeStyle = color;
    g.lineWidth = width;
    g.stroke();
    g.restore();
  }
  function sky(g, kit, ground = 230) {
    box(kit, g, 0, 0, 800, 330, C.sky);
    box(kit, g, 0, ground, 800, 330 - ground, C.floor);
  }

  // The same forward travel in both takes. Focal length compensates for subject distance in B.
  function dollyZoom(g, t, on, k) {
    const travel = 2.12 * phase(t, 0.45, 5.55, k);
    const subjectDepth = 5.1,
      focal = 460 * (on ? (subjectDepth - travel) / subjectDepth : 1);
    const project = (x, y, z) => [
      400 + (focal * x) / (z - travel),
      128 + (focal * (1.45 - y)) / (z - travel),
    ];
    const plane = (pts, c) =>
      k.poly(
        g,
        pts.map(([x, y, z]) => project(x, y, z)),
        c,
      );
    box(k, g, 0, 0, 800, 330, C.trim);
    plane(
      [
        [-3.8, 3.4, 3.15],
        [3.8, 3.4, 3.15],
        [3.8, 3.4, 20],
        [-3.8, 3.4, 20],
      ],
      C.light,
    );
    plane(
      [
        [-3.8, 0, 3.15],
        [3.8, 0, 3.15],
        [3.8, 0, 20],
        [-3.8, 0, 20],
      ],
      C.floor,
    );
    plane(
      [
        [-3.8, 0, 20],
        [-3.8, 3.4, 20],
        [3.8, 3.4, 20],
        [3.8, 0, 20],
      ],
      C.far,
    );
    plane(
      [
        [-0.7, 0, 20],
        [-0.7, 2.45, 20],
        [0.7, 2.45, 20],
        [0.7, 0, 20],
      ],
      C.deep,
    );
    for (let z = 18; z > 3; z -= 2.35) {
      plane(
        [
          [-3.84, 0, z],
          [-3.84, 3.4, z],
          [-3.55, 3.4, z],
          [-3.55, 0, z],
        ],
        C.deep,
      );
      plane(
        [
          [3.55, 0, z],
          [3.55, 3.4, z],
          [3.84, 3.4, z],
          [3.84, 0, z],
        ],
        C.deep,
      );
      plane(
        [
          [-3.84, 3.3, z],
          [3.84, 3.3, z],
          [3.84, 3.48, z],
          [-3.84, 3.48, z],
        ],
        C.teal,
      );
      k.line(g, [project(-3.6, 0, z), project(3.6, 0, z)], C.trim, 1.1);
    }
    for (const x of [-2, -0.8, 0.8, 2]) k.line(g, [project(x, 0, 3.15), project(x, 0, 20)], C.trim, 1.2);
    const [x, y] = project(0, 0, subjectDepth);
    k.oval(g, x + 4, y, (22 * focal) / (subjectDepth - travel) / 90, 4, C.trim);
    k.person(g, x, y, (1.48 * focal) / (subjectDepth - travel) / 100, C.coat);
  }

  // The facets are defined by their outlines at one ideal viewpoint, then reprojected by depth.
  const facets = [
    {
      z: 3.4,
      col: C.teal,
      xy: [
        [-103, -49],
        [-24, -36],
        [8, 0],
        [-22, 8],
      ],
    },
    {
      z: 6.7,
      col: C.deep,
      xy: [
        [-103, -49],
        [-22, 8],
        [-62, 1],
      ],
    },
    {
      z: 4.1,
      col: C.teal,
      xy: [
        [-22, 8],
        [8, 0],
        [45, -31],
        [42, -4],
        [5, 22],
        [-48, 25],
      ],
    },
    {
      z: 8.4,
      col: C.teal,
      xy: [
        [-48, 25],
        [-22, 8],
        [-87, 16],
        [-105, 39],
      ],
    },
    {
      z: 5.5,
      col: C.deep,
      xy: [
        [8, 0],
        [2, -61],
        [15, -35],
        [28, -22],
      ],
    },
    {
      z: 3.75,
      col: C.teal,
      xy: [
        [35, -21],
        [48, -41],
        [63, -44],
        [70, -34],
        [63, -20],
        [42, -4],
      ],
    },
    {
      z: 7.4,
      col: C.gold,
      xy: [
        [70, -34],
        [92, -29],
        [64, -25],
      ],
    },
  ];
  function anamorph(g, t, on, k) {
    const sweep = phase(t, 0.15, 2.7, k) + phase(t, 3.3, 5.85, k) - 1;
    const offset = (on ? 0 : 2.25) + sweep;
    sky(g, k, 241);
    for (let j = -1; j <= 6; j++) box(k, g, 70 + j * 144 - offset * 9, 33, 3, 208, C.far);
    box(k, g, 0, 39, 800, 8, C.trim);
    for (const f of [...facets].sort((a, b) => b.z - a.z)) {
      const dx = offset * (490 / f.z - 91);
      const pts = f.xy.map(([x, y]) => [400 + 1.73 * x + dx, 151 + 1.73 * y]);
      const top = pts.reduce((a, b) => (a[1] < b[1] ? a : b));
      k.line(g, [[top[0], 46], top], C.far, 1);
      k.poly(g, pts, f.col);
    }
    k.line(
      g,
      [
        [0, 242],
        [800, 242],
      ],
      C.trim,
      2,
    );
    // Two floor marks recall that the camera must pass through a precise station.
    for (const x of [188, 612])
      k.line(
        g,
        [
          [x - offset * 18, 287],
          [x + 48 - offset * 18, 287],
        ],
        C.light,
        3,
      );
  }

  function pan(g, t, on, k) {
    const yaw = on ? 0.92 * phase(t, 1.35, 4.5, k) : 0;
    const map = (bearing, y, z = 1) => [
      400 + 510 * Math.tan(bearing - yaw),
      148 + (y - 148) / (Math.cos(bearing - yaw) * z),
    ];
    const plane = (pts, c) =>
      k.poly(
        g,
        pts.map(([a, y]) => map(a, y)),
        c,
      );
    sky(g, k, 235);
    box(k, g, 0, 0, 800, 236, C.deep);
    // A continuous back wall seen from a pivoting camera. All elements share that pivot.
    for (let j = 0; j < 16; j++) {
      const a = -0.68 + j * 0.14;
      if (Math.abs(a - yaw) > 1.05) continue;
      plane(
        [
          [a, 192],
          [a + 0.135, 192],
          [a + 0.135, 219],
          [a, 219],
        ],
        j % 2 ? C.teal : C.trim,
      );
    }
    for (const a of [-0.63, 0.47, 1.35]) {
      if (Math.abs(a - yaw) > 0.98) continue;
      const ripple =
        a === 0.47 ? 0.027 * Math.sin((t - 1) * 7) * (phase(t, 0.9, 1.3, k) - phase(t, 1.8, 2.8, k)) : 0;
      plane(
        [
          [a - 0.04, 9],
          [a + 0.04, 9],
          [a + 0.04 + ripple, 229],
          [a - 0.04 + ripple, 229],
        ],
        C.rust,
      );
      for (let i = 0; i < 3; i++) {
        const xx = a - 0.032 + i * 0.023;
        k.line(g, [map(xx, 10), map(xx + ripple, 227)], C.coat, 2);
      }
    }
    plane(
      [
        [-0.25, 175],
        [0.06, 175],
        [0.06, 184],
        [-0.25, 184],
      ],
      C.light,
    );
    for (const a of [-0.232, 0.044]) k.line(g, [map(a, 184), map(a, 221)], C.ink, 5);
    const a = 0.94,
      [x, y] = map(a, 228);
    k.person(g, x, y, 1.13 / Math.cos(a - yaw), C.gold);
    if (t > 1.25 && t < 2.05) {
      for (let i = 0; i < 3; i++) {
        const d = (t - 1.25) / 0.8;
        k.line(
          g,
          [
            [x - 22 - i * 8, y - 3],
            [x - 25 - i * 9, y - 9 - d * 3],
          ],
          C.pale,
          2,
        );
      }
    }
    box(k, g, 0, 272, 800, 5, C.trim);
  }

  // One ring formation and opening schedule, projected from the auditorium or from above.
  function overhead(g, t, on, k) {
    const centreY = on ? 169 : 221,
      radius = on ? 125 : 154;
    const tilt = on ? pi / 2 : 0.105;
    const ground = (x, z) => [400 + x, centreY + z * Math.sin(tilt)];
    box(k, g, 0, 0, 800, 330, on ? C.trim : C.deep);
    if (!on) {
      box(k, g, 0, 205, 800, 125, C.trim);
      box(k, g, 0, 68, 800, 3, C.teal);
    }
    [radius + 27, radius - 28].forEach((r) => {
      g.beginPath();
      g.ellipse(400, centreY, r, r * Math.sin(tilt), 0, 0, 2 * pi);
      g.strokeStyle = C.far;
      g.lineWidth = 1.5;
      g.stroke();
    });
    const cast = Array.from({ length: 10 }, (_, i) => ({ a: -pi / 2 + (i * pi) / 5, i })).sort(
      (a, b) => Math.sin(a.a) - Math.sin(b.a),
    );
    for (const { a, i } of cast) {
      const [x, y] = ground(radius * Math.cos(a), radius * Math.sin(a));
      const opening = phase(t, 0.4 + i * 0.37, 0.76 + i * 0.37, k);
      const r = 4 + opening * (on ? 22 : 29);
      if (!on) {
        k.person(g, x, y, 0.69, i % 2 ? C.light : C.pale);
      }
      const topY = y - (on ? 0 : 66);
      const ry = on ? r : 4 + opening * 6;
      k.oval(g, x, topY, r, ry, i % 2 ? C.clay : C.gold);
      for (let j = 0; j < 8; j++) {
        const angle = (j * pi) / 4;
        k.line(
          g,
          [
            [x, topY],
            [x + Math.cos(angle) * r * 0.92, topY + Math.sin(angle) * ry * 0.92],
          ],
          C.rust,
          1,
        );
      }
      dot(k, g, x, topY, 1.7, C.light);
    }
  }

  function face(g, cx, foot, facing, actor, time, k) {
    g.save();
    g.translate(cx, foot);
    g.scale(facing, 1);
    const shirt = actor === 0 ? C.coat : C.teal,
      hair = actor === 0 ? C.ink : C.rust;
    const nod = (actor === 1 ? phase(time, 3.2, 3.65, k) - phase(time, 3.65, 4.2, k) : 0) * 4;
    k.poly(
      g,
      [
        [-82, 30],
        [-68, -41],
        [-39, -87],
        [-13, -94],
        [28, -88],
        [55, -60],
        [73, 30],
      ],
      shirt,
    );
    k.poly(
      g,
      [
        [-13, -133],
        [14, -138],
        [17, -82],
        [3, -73],
        [-15, -87],
      ],
      C.skin,
    );
    g.save();
    g.translate(0, nod);
    k.poly(
      g,
      [
        [-37, -161],
        [-30, -197],
        [-6, -215],
        [19, -212],
        [37, -192],
        [42, -173],
        [52, -162],
        [39, -158],
        [36, -140],
        [18, -125],
        [-9, -128],
        [-35, -150],
      ],
      C.skin,
    );
    k.poly(
      g,
      [
        [-38, -153],
        [-47, -180],
        [-35, -204],
        [-14, -219],
        [16, -221],
        [37, -207],
        [39, -193],
        [13, -195],
        [-3, -179],
        [-17, -154],
        [-24, -141],
      ],
      hair,
    );
    dot(k, g, 30, -175, 3, C.ink);
    k.line(
      g,
      [
        [35, -146],
        [42, -149],
      ],
      C.rust,
      2,
    );
    g.restore();
    g.restore();
  }
  function axisMap(g, speaker, cross, k) {
    const x = 624,
      y = 12;
    box(k, g, x, y, 156, 91, C.ink);
    k.line(
      g,
      [
        [x + 14, y + 43],
        [x + 143, y + 43],
      ],
      C.trim,
      1.5,
    );
    dot(k, g, x + 45, y + 43, 7, C.coat);
    dot(k, g, x + 110, y + 43, 7, "#8dc1b2");
    const cam = speaker === 0 ? [x + 94, y + 69] : [x + 57, y + (cross ? 18 : 69)];
    const target = [x + (speaker === 0 ? 45 : 110), y + 43];
    k.line(g, [cam, target], C.pale, 1.7);
    box(k, g, cam[0] - 4, cam[1] - 3, 8, 6, C.pale);
    k.label(g, "轴线 / 机位", x + 11, y + 13, { size: 12, color: C.light });
  }
  function axis(g, t, on, k) {
    const speaker = t < 3 ? 0 : 1,
      cross = speaker === 1 && !on;
    const facing = speaker === 0 || cross ? 1 : -1;
    sky(g, k, 250);
    box(k, g, 0, 0, 800, 229, C.far);
    const side = speaker === 0 ? 82 : cross ? 90 : 510;
    box(k, g, side, 27, 150, 132, C.deep);
    box(k, g, side + 7, 34, 136, 117, C.sky);
    box(k, g, side + 71, 33, 6, 119, C.trim);
    box(k, g, 0, 226, 800, 6, C.deep);
    box(k, g, 0, 286, 800, 44, C.light);
    face(g, facing === 1 ? 332 : 465, 294, facing, speaker, t, k);
    box(k, g, 0, 300, 800, 30, C.floor);
    const c = speaker === 0 ? C.coat : C.teal;
    box(k, g, 24, 251, 6, 34, c);
    k.label(g, speaker === 0 ? "甲 · 发问" : "乙 · 回应", 40, 276, { size: 21, color: C.ink });
    axisMap(g, speaker, cross, k);
  }

  function hand(g, x, y, right, reach, k) {
    const s = right ? 1 : -1;
    g.save();
    g.translate(x, y);
    g.scale(s, 1);
    stroke(
      g,
      [
        [14, 95],
        [10, 62],
        [2, 38],
      ],
      right ? C.coat : C.teal,
      34,
    );
    stroke(
      g,
      [
        [2, 40],
        [-4, 27],
        [-12, 18],
      ],
      C.skin,
      23,
    );
    stroke(
      g,
      [
        [-6, 25],
        [-14, 12],
        [-17, -4 - reach * 3],
      ],
      C.skin,
      8,
    );
    stroke(
      g,
      [
        [-3, 26],
        [-5, 11],
        [-7, 2],
      ],
      C.skin,
      7,
    );
    stroke(
      g,
      [
        [1, 29],
        [3, 18],
        [2, 11],
      ],
      C.skin,
      7,
    );
    g.restore();
  }
  function operatorSide(g, t, on, k) {
    box(k, g, 0, 0, 800, 330, C.deep);
    g.save();
    g.translate(400, 165);
    if (!on) g.rotate(pi);
    box(k, g, -381, -142, 762, 284, C.floor);
    box(k, g, -350, -122, 700, 244, C.light);
    box(k, g, -176, -84, 352, 168, C.deep);
    box(k, g, -162, -73, 324, 146, C.teal);
    for (const x of [-148, 148]) for (const y of [-56, 56]) dot(k, g, x, y, 2.8, C.light);
    k.poly(
      g,
      [
        [-98, -41],
        [-80, -11],
        [-116, -11],
      ],
      C.gold,
    );
    k.oval(g, 91, -17, 20, 20, C.deep);
    k.oval(g, 91, -17, 13, 13, C.sky);
    const reach = phase(t, 0.6, 2.8, k) - phase(t, 4.4, 5.65, k);
    hand(g, -146, 43, false, 0, k);
    hand(g, 181 - 73 * reach, 95 - 106 * reach, true, reach, k);
    g.restore();
    k.label(g, on ? "机位在示范者一侧" : "机位在桌子对面", 22, 315, { size: 18, color: C.pale });
  }

  function lowAngle(g, t, on, k) {
    const eyeHeight = on ? 0.4 : 1.55;
    const tilt = on ? 0.28 : 0.055;
    const f = 374;
    function point(x, y, z) {
      const h = y - eyeHeight;
      const depth = z * Math.cos(tilt) + h * Math.sin(tilt);
      return [400 + (f * x) / depth, 149 - (f * (h * Math.cos(tilt) - z * Math.sin(tilt))) / depth];
    }
    const facePlane = (points, color) =>
      k.poly(
        g,
        points.map(([x, y, z]) => point(x, y, z)),
        color,
      );
    const panel = (x1, x2, y1, y2, z, col) =>
      facePlane(
        [
          [x1, y1, z],
          [x2, y1, z],
          [x2, y2, z],
          [x1, y2, z],
        ],
        col,
      );
    box(k, g, 0, 0, 800, 330, C.sky);
    panel(-10, 10, -2.1, 4.2, 8.1, C.floor);
    panel(-2.64, 2.64, 0.05, 4.58, 6.5, C.trim);
    panel(-2.22, 2.22, 0.05, 3.47, 6.46, C.deep);
    panel(-2.03, -0.03, 0.15, 3.27, 6.4, C.teal);
    panel(0.03, 2.03, 0.15, 3.27, 6.4, C.teal);
    for (const x of [-2.75, 2.32]) {
      facePlane(
        [
          [x, 0.05, 6.65],
          [x + 0.4, 0.05, 6.65],
          [x + 0.4, 4.63, 6.65],
          [x, 4.63, 6.65],
        ],
        C.light,
      );
      facePlane(
        [
          [x + 0.4, 0.05, 6.65],
          [x + 0.4, 0.05, 6.26],
          [x + 0.4, 4.63, 6.26],
          [x + 0.4, 4.63, 6.65],
        ],
        C.floor,
      );
      panel(x, x + 0.4, 0.05, 4.63, 6.26, C.pale);
    }
    panel(-3.08, 3.08, 3.65, 4.36, 6.2, C.rust);
    panel(-3.18, 3.18, 4.35, 4.53, 6.15, C.light);
    const [sx, sy] = point(0, 3.91, 6.16);
    k.label(g, "剧　院", sx, sy, { align: "center", size: 24, color: C.light });
    for (let i = 0; i < 3; i++) {
      const z = 6.45 - i * 0.42,
        h = 0.4 - i * 0.12;
      facePlane(
        [
          [-4, h, z],
          [4, h, z],
          [4, h, z - 0.4],
          [-4, h, z - 0.4],
        ],
        C.light,
      );
      panel(-4, 4, h - 0.11, h, z - 0.4, C.trim);
    }
    const s = phase(t, 0.35, 4.9, k),
      z = 4.4 + 0.42 * s,
      floor = 0.1 * s;
    const [x, foot] = point(-1.26 + 0.47 * s, floor, z),
      [, head] = point(-1.26 + 0.47 * s, floor + 1.54, z);
    k.oval(g, x + 3, foot, 18, 3.3, C.trim);
    k.person(g, x, foot, (foot - head) / 100, C.coat);
  }

  function walker(g, x, y, s, t, k) {
    g.save();
    g.translate(x, y);
    g.scale(s, s);
    const step = Math.sin(t * 6.4),
      sway = Math.cos(t * 12.8) * 1.1;
    stroke(
      g,
      [
        [-4, -36],
        [2 - 10 * step, -20],
        [-4 - 21 * step, -3],
      ],
      C.deep,
      6.5,
    );
    stroke(
      g,
      [
        [2, -37],
        [6 + 12 * step, -18],
        [7 + 19 * step, -3],
      ],
      C.ink,
      7,
    );
    k.poly(
      g,
      [
        [-9, -68 + sway],
        [4, -72 + sway],
        [12, -59 + sway],
        [11, -36],
        [-12, -35],
      ],
      C.coat,
    );
    dot(k, g, 2, -80 + sway, 9, C.skin);
    k.oval(g, 0, -86 + sway, 10, 5, C.ink);
    const hx = 13 - 8 * step,
      hy = -46 + sway;
    stroke(
      g,
      [
        [3, -63 + sway],
        [9, -51 + sway],
        [hx, hy],
      ],
      C.skin,
      4.4,
    );
    stroke(
      g,
      [
        [hx, hy],
        [hx - 4, hy + 6],
        [hx + 4, hy + 6],
        [hx, hy],
      ],
      C.ink,
      1,
    );
    box(k, g, hx - 6, hy + 6, 12, 13, C.gold);
    box(k, g, hx - 8, hy + 5, 16, 2, C.ink);
    g.restore();
  }
  function follow(g, t, on, k) {
    const move = 648 * phase(t, 0.25, 5.75, k),
      shift = on ? move : 0;
    sky(g, k, 225);
    for (let i = -1; i < 12; i++) {
      const x = 12 + i * 160 - shift * 0.42;
      box(k, g, x, 85 + (i % 3) * 12, 146, 143, C.far);
      for (let j = 0; j < 3; j++) box(k, g, x + 15 + j * 42, 116 + (i % 3) * 12, 22, 31, C.sky);
    }
    const signs = ["茶", "花", "布", "灯", "米", "纸"],
      colors = [C.teal, C.rust, C.trim];
    for (let i = 0; i < 6; i++) {
      const x = 28 + i * 230 - shift * 0.92;
      if (x > 820 || x < -220) continue;
      box(k, g, x, 133, 177, 93, colors[i % 3]);
      box(k, g, x + 7, 158, 160, 56, C.deep);
      k.poly(
        g,
        [
          [x - 9, 151],
          [x + 10, 125],
          [x + 158, 125],
          [x + 186, 151],
        ],
        i % 2 ? C.pale : C.clay,
      );
      box(k, g, x + 13, 90, 40, 36, C.light);
      k.label(g, signs[i], x + 33, 117, { align: "center", size: 23, color: C.ink });
      box(k, g, x + 8, 203, 160, 10, C.floor);
    }
    box(k, g, 0, 223, 800, 4, C.trim);
    box(k, g, 0, 227, 800, 103, C.light);
    for (let i = -2; i < 15; i++) {
      const x = i * 117 - shift * 1.38;
      k.line(
        g,
        [
          [x + 19, 285],
          [x + 1, 330],
        ],
        C.floor,
        2,
      );
    }
    const x = 230 + move - shift;
    k.oval(g, x, 274, 25, 4, C.floor);
    walker(g, x, 273, 1.18, t, k);
  }

  Object.assign((window.CameraScenes ||= {}), {
    "cam-dolly-zoom": {
      labels: [
        "移动变焦",
        "固定焦距向前推",
        "推进时同时拉广",
        "两版向前走同样远。盯住旅客衣领和尽头的门，比较人物变大与人物大小保持时，走廊有怎样的变化。",
      ],
      draw: dollyZoom,
    },
    "cam-anamorph": {
      labels: [
        "单视点错觉",
        "在偏侧横移",
        "经过准确对位点",
        "看悬挂的纸片。两版都横移并在中间短停，只有经过对位点时，不同距离的碎片才会合成一只鸟。",
      ],
      draw: anamorph,
    },
    "cam-pan": {
      labels: [
        "摇镜揭示",
        "固定朝向空台",
        "原地向右摇",
        "从空长椅出发，观察右侧幕边何时进入画框。横摇时，摄影机留在原处，改变的是观看方向。",
      ],
      draw: pan,
    },
    "cam-overhead": {
      labels: [
        "垂直俯拍",
        "从观众席平视",
        "从正上方俯拍",
        "十把伞以同一顺序打开。看哪一版能分辨前后两排，哪一版能看出开伞绕场走了一圈。",
      ],
      draw: overhead,
    },
    "cam-axis": {
      labels: [
        "同侧机位保持方向",
        "反打时跳到轴线另一侧",
        "反打留在轴线同侧",
        "第三秒从甲切到乙。对照右上方的机位图，再看两人的鼻尖是彼此相对，还是同时朝向画右。",
      ],
      draw: axis,
    },
    "cam-operator-side": {
      labels: [
        "操作者同侧视角",
        "隔着桌子看",
        "从操作者一侧看",
        "穿红袖的右手在两版都指向蓝色圆扣。试着同时伸出自己的右手，判断哪一版的左右关系和你一致。",
      ],
      draw: operatorSide,
    },
    "cam-low": {
      labels: [
        "低机位仰拍",
        "站在视线高度看",
        "降低机位向上看",
        "同一个人向同一扇门走去。比较门柱向上收拢的线条和门楣在人物头顶的位置，体会建筑的高度。",
      ],
      draw: lowAngle,
    },
    "cam-follow": {
      labels: [
        "跟拍",
        "机位停在第一个摊位",
        "机位跟着提灯人走",
        "盯住提灯人的屏幕位置，再读摊位招牌。跟拍时，人物保持在画面里，沿街的地标依次经过。",
      ],
      draw: follow,
    },
  });
})();
