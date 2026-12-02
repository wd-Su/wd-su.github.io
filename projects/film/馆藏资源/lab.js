"use strict";
window.FilmLab = (() => {
  const experiments = {
    push: [
      "推近",
      "固定机位",
      "向前推进",
      "看近处栏杆与远处灯塔的间距如何变化。推进时，近景相对远景扩张得更快。",
    ],
    parallax: [
      "横移视差",
      "各层同速滑动",
      "近快远慢",
      "盯住前景的立柱，再看对岸的塔。不同深度在画面上移过的距离不同。",
    ],
    rack: [
      "移焦",
      "前景一直清楚",
      "焦点转向远景",
      "画框和物体位置固定。注意力何时从近处的系缆柱转到远处的灯塔？",
    ],
    anticipation: [
      "预备动作",
      "直接起跳",
      "下蹲后起跳",
      "两只鸟在同一时刻离开地面。起跳前的半拍，哪一版先让你猜到它要动？",
    ],
    hold: [
      "活动保持",
      "完全停住",
      "保留呼吸与眨眼",
      "比较鸟停下来等候的几秒。轮廓几乎静止时，微小的呼吸仍能维持生命感。",
    ],
    match: [
      "图形匹配",
      "圆心跳位",
      "圆心对齐",
      "港口钟面切到船舷圆窗。盯着圆心，比较切换时目光需要移动多远。",
    ],
    jcut: [
      "声音先入",
      "声画同时切",
      "汽笛先到",
      "画面都在第三秒切到船。打开声音，听哪一版让你先想到画外的船。",
    ],
    pace: [
      "镜头渐短",
      "等长切换",
      "逐步缩短",
      "同样六秒和六个镜头，比较横条上的切点如何改变最后两秒的急迫感。",
    ],
    parallel: [
      "交叉剪辑",
      "分别讲完两地",
      "两地交替",
      "旅客走向码头，船也将开走。观察什么时候开始担心他们赶不上。",
    ],
    foley: [
      "同步拟音",
      "只看落脚",
      "落脚配踏板声",
      "打开声音，观察鸟脚接触木板的一刻。听觉是否改变了你对脚下材质和重量的判断？",
    ],
    beat: [
      "动作对拍",
      "动作滞后",
      "动作落在拍点",
      "两版使用同一拍速。打开声音，看鸟落地与打击声是否贴合。",
    ],
    freeze: [
      "定格标注",
      "连续播放",
      "关键帧停留",
      "标线出现时，比较运动画面与定格画面，哪一版更容易定位风筝与塔尖的交点？",
    ],
  };
  const scenes = { ...window.CameraScenes, ...window.TechniqueScenes };
  for (const [id, scene] of Object.entries(scenes)) experiments[id] = scene.labels;
  const clamp = (n, a = 0, b = 1) => Math.max(a, Math.min(b, n));
  const ease = (n) => {
    n = clamp(n);
    return n * n * (3 - 2 * n);
  };
  const sky = (g, a, b) => {
    const grad = g.createLinearGradient(0, 0, 0, 330);
    grad.addColorStop(0, a);
    grad.addColorStop(1, b);
    g.fillStyle = grad;
    g.fillRect(0, 0, 800, 360);
  };
  function poly(g, pts, col) {
    g.fillStyle = col;
    g.beginPath();
    pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
    g.closePath();
    g.fill();
  }
  function rect(g, x, y, w, h, col) {
    g.fillStyle = col;
    g.fillRect(x, y, w, h);
  }
  function oval(g, x, y, rx, ry, col) {
    g.fillStyle = col;
    g.beginPath();
    g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    g.fill();
  }
  function line(g, points, col, width = 1) {
    g.strokeStyle = col;
    g.lineWidth = width;
    g.beginPath();
    points.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
    g.stroke();
  }
  function label(g, text, x, y, {size = 20, color = "#fff6de", align = "left"} = {}) {
    g.save();
    g.font = size + 'px "Microsoft YaHei", sans-serif';
    g.fillStyle = color;
    g.textAlign = align;
    g.fillText(text, x, y);
    g.restore();
  }
  function person(g, x, y, scale = 1, color = "#ddaa70") {
    g.save();
    g.translate(x, y);
    g.scale(scale, scale);
    g.lineCap = "round";
    oval(g, 0, -87, 11, 12, color);
    poly(g, [[-11, -71], [10, -71], [15, -31], [-14, -31]], color);
    line(g, [[-8, -35], [-12, -4]], color, 7);
    line(g, [[8, -35], [13, -4]], color, 7);
    line(g, [[-9, -65], [-18, -45], [-17, -34]], color, 6);
    line(g, [[9, -65], [17, -48], [19, -36]], color, 6);
    g.restore();
  }
  const drawing = { rect, oval, line, poly, ease, label, person };
  function layer(g, scale, dx, blur, draw) {
    g.save();
    g.translate(420 + dx, 205);
    g.scale(scale, scale);
    g.translate(-420, -205);
    if (blur > 0.1) g.filter = "blur(" + blur.toFixed(1) + "px)";
    draw();
    g.restore();
  }
  function harbor(g, time, opt = {}) {
    const p = opt.push || 0,
      pan = opt.pan || 0,
      flat = opt.flat,
      focus = opt.focus;
    const offsets = [0.18, 0.6, 1.58].map((x) => (flat ? 0.72 : x) * pan);
    sky(g, "#263f54", "#e7c090");
    layer(g, 1 + p * 0.12, offsets[0], focus == null ? 0 : 4 * (1 - focus), () => {
      oval(g, 575, 94, 34, 34, "#f3d09d");
      poly(
        g,
        [
          [-180, 230],
          [-180, 188],
          [50, 196],
          [160, 157],
          [235, 181],
          [390, 128],
          [500, 175],
          [660, 150],
          [755, 177],
          [940, 125],
          [940, 233],
        ],
        "#76838a",
      );
      poly(
        g,
        [
          [-180, 231],
          [-180, 204],
          [50, 207],
          [160, 187],
          [264, 204],
          [348, 171],
          [449, 200],
          [600, 183],
          [700, 204],
          [880, 158],
          [980, 225],
        ],
        "#536976",
      );
      rect(g, -160, 228, 1120, 110, "#546f77");
      for (let i = 0; i < 38; i++) {
        const y = 231 + i * 2.7,
          x = ((i * 93 + time * ((i % 3) + 1) * 1.7) % 1000) - 100;
        line(
          g,
          [
            [x, y],
            [x + 18 + (i % 7) * 9, y],
          ],
          i % 2 ? "#a99682" : "#70878a",
          1,
        );
      }
    });
    layer(g, 1 + p * 0.55, offsets[1], focus == null ? 0 : 4 * (1 - focus), () => {
      rect(g, 0, 224, 940, 5, "#43555e");
      poly(
        g,
        [
          [485, 226],
          [500, 143],
          [525, 143],
          [536, 226],
        ],
        "#ddc39e",
      );
      poly(
        g,
        [
          [493, 183],
          [530, 183],
          [528, 170],
          [495, 170],
        ],
        "#aa604e",
      );
      rect(g, 498, 128, 29, 18, "#394d54");
      rect(g, 503, 131, 18, 11, "#ffd58e");
      poly(
        g,
        [
          [491, 129],
          [513, 113],
          [534, 129],
        ],
        "#354950",
      );
      line(
        g,
        [
          [513, 116],
          [513, 103],
        ],
        "#354950",
        2,
      );
      for (let i = 0; i < 7; i++) {
        const x = 70 + i * 48,
          y = 207 - (i % 3) * 6;
        rect(g, x, y, 38, 224 - y, "#59646a");
        poly(
          g,
          [
            [x - 3, y],
            [x + 16, y - 10],
            [x + 41, y],
          ],
          "#405560",
        );
        rect(g, x + 9, y + 6, 5, 6, "#efbd82");
      }
      const bx = opt.boatX ?? 335 + time * 3;
      poly(
        g,
        [
          [bx - 51, 242],
          [bx + 55, 242],
          [bx + 38, 252],
          [bx - 38, 252],
        ],
        "#243b48",
      );
      rect(g, bx - 30, 229, 57, 13, "#c07754");
      rect(g, bx - 15, 219, 28, 10, "#e1c49b");
      rect(g, bx + 4, 209, 5, 12, "#293c47");
      for (let i = 0; i < 4; i++) rect(g, bx - 24 + i * 12, 232, 7, 5, "#f7d993");
    });
    layer(g, 1 + p, offsets[2], focus == null ? 0 : focus * 5, () => {
      poly(
        g,
        [
          [-120, 298],
          [950, 265],
          [950, 390],
          [-120, 390],
        ],
        "#263b46",
      );
      for (let k = 0; k < 12; k++)
        line(
          g,
          [
            [-150 + k * 98, 359],
            [k * 88, 278],
          ],
          "#344b54",
          2,
        );
      for (const x of [-55, 220, 780, 1050]) {
        rect(g, x, 202, 16, 96, "#182c37");
        oval(g, x + 8, 204, 11, 5, "#1c323d");
        rect(g, x + 2, 208, 3, 80, "#566069");
      }
      g.strokeStyle = "#253843";
      g.lineWidth = 4;
      g.beginPath();
      g.moveTo(-47, 211);
      g.quadraticCurveTo(98, 271, 228, 211);
      g.quadraticCurveTo(500, 312, 788, 211);
      g.quadraticCurveTo(925, 269, 1060, 211);
      g.stroke();
      rect(g, 200, 274, 53, 8, "#1d3039");
    });
  }
  function bird(g, x, y, sx = 1, sy = 1, blink = false) {
    g.save();
    g.translate(x, y);
    g.scale(sx, sy);
    line(
      g,
      [
        [-11, -12],
        [-14, -1],
        [-24, -1],
      ],
      "#332e35",
      5,
    );
    line(
      g,
      [
        [13, -12],
        [17, -1],
        [27, -1],
      ],
      "#332e35",
      5,
    );
    poly(
      g,
      [
        [-25, -33],
        [-51, -54],
        [-41, -25],
        [-15, -16],
      ],
      "#a45142",
    );
    oval(g, 0, -34, 35, 27, "#ebaa50");
    oval(g, 19, -51, 20, 20, "#f2bd66");
    poly(
      g,
      [
        [36, -52],
        [52, -46],
        [35, -43],
      ],
      "#704637",
    );
    oval(g, -6, -32, 19, 12, "#c77645");
    oval(g, 25, -54, 2.5, blink ? 0.65 : 3, "#212930");
    g.restore();
  }
  function stage(g, t, type, on, drawBird = true) {
    sky(g, "#516a7b", "#f2d5a5");
    oval(g, 593, 80, 40, 40, "#f0d7a3");
    poly(
      g,
      [
        [0, 226],
        [153, 151],
        [269, 207],
        [441, 152],
        [605, 202],
        [800, 139],
        [800, 300],
        [0, 300],
      ],
      "#82918f",
    );
    rect(g, 0, 233, 800, 95, "#a8b7ac");
    poly(
      g,
      [
        [0, 273],
        [800, 259],
        [800, 370],
        [0, 370],
      ],
      "#6c5144",
    );
    for (let i = 0; i < 13; i++)
      line(
        g,
        [
          [i * 70, 271],
          [i * 100 - 160, 360],
        ],
        "#463b37",
        3,
      );
    let x = 365,
      ground = 268,
      j = 0,
      crouch = 0,
      breath = 0;
    if (type === "anticipation") {
      const local = t % 3;
      j = Math.sin(Math.PI * clamp((local - 1.25) / 0.8)) * 84;
      crouch = on ? Math.sin(Math.PI * clamp((local - 0.52) / 0.73)) * 0.32 : 0;
      x += ease((local - 1.25) / 0.8) * 65;
    }
    if (type === "hold") {
      breath = on ? Math.sin(t * 3) * 0.035 : 0;
    }
    if (type === "foley" || type === "beat") {
      const ph = ((((t - (type === "beat" && !on ? 0.2 : 0)) % 0.75) + 0.75) % 0.75) / 0.75;
      j = Math.abs(Math.sin(Math.PI * ph)) * 38;
      x = 140 + t * 78;
    }
    if (!drawBird) return;
    oval(g, x, ground + 3, Math.max(14, 32 - j * 0.12), 5, "#4e433d");
    bird(g, x, ground - j, 1 + crouch, 1 - crouch + breath, type === "hold" && on && t % 2.1 > 1.92);
  }
  function circleScene(g, t, after, matched) {
    const cx = after && !matched ? 560 : 380,
      cy = 165,
      rad = 84;
    if (after) {
      sky(g, "#334e5b", "#98a8a2");
      rect(g, 0, 51, 800, 26, "#d7ad79");
      for (let i = 0; i < 10; i++) oval(g, i * 95, 235, 4, 4, "#596c6d");
    } else {
      sky(g, "#6f6356", "#dab98e");
      for (let x = 0; x < 800; x += 52)
        line(
          g,
          [
            [x, 0],
            [x - 24, 330],
          ],
          "#8f7e69",
          3,
        );
      rect(g, cx - 7, 0, 14, 100, "#443e39");
    }
    oval(g, cx, cy, rad + 9, rad + 9, "#263d42");
    oval(g, cx, cy, rad, rad, after ? "#849e9e" : "#dfc99e");
    if (after) {
      g.save();
      g.beginPath();
      g.arc(cx, cy, rad - 4, 0, Math.PI * 2);
      g.clip();
      rect(g, cx - rad, cy + 14, rad * 2, rad, "#547983");
      oval(g, cx + 22, cy - 24, 15, 15, "#edcb90");
      for (let i = 0; i < 7; i++)
        line(
          g,
          [
            [cx - 80 + i * 20, cy + 35 + i * 4],
            [cx - 46 + i * 20, cy + 35 + i * 4],
          ],
          "#a3ada0",
          2,
        );
      g.restore();
    } else {
      for (let i = 0; i < 12; i++) {
        const a = (i * Math.PI) / 6;
        line(
          g,
          [
            [cx + 68 * Math.sin(a), cy - 68 * Math.cos(a)],
            [cx + 76 * Math.sin(a), cy - 76 * Math.cos(a)],
          ],
          "#3d4d4d",
          3,
        );
      }
      line(
        g,
        [
          [cx + 29, cy - 30],
          [cx, cy],
          [cx - 8, cy - 51],
        ],
        "#384744",
        5,
      );
      oval(g, cx, cy, 5, 5, "#784a40");
    }
  }
  const paceA = [0, 1, 2, 3, 4, 5, 6],
    paceB = [0, 2.2, 3.8, 4.85, 5.45, 5.8, 6];
  const paraA = [0, 1, 2, 3, 4, 5, 6];
  const beats = [0, 0.75, 1.5, 2.25, 3, 3.75, 4.5, 5.25];
  const hornHits = on => on ? [2, 2.62] : [3, 3.62];
  function soundTrack(g, t, name, hits, length) {
    rect(g, 0, 282, 800, 48, "#223b3c");
    label(g, name, 17, 313);
    const x = time => 128 + 108 * time;
    line(g, [[x(0), 306], [x(6), 306]], "#8baba3", 2);
    for (const hit of hits) {
      rect(g, x(hit), 298, 108 * length, 16, t >= hit && t < hit + length ? "#ffe39c" : "#96bab3");
    }
    line(g, [[x(t), 289], [x(t), 321]], "#fff6de", 3);
  }
  function render(g, id, t, on) {
    if (Object.hasOwn(scenes, id)) {
      g.save();
      scenes[id].draw(g, t, on, drawing);
      g.restore();
      return;
    }
    if (["push", "parallax", "rack"].includes(id)) {
      harbor(g, t, {
        push: id === "push" && on ? ease(t / 5.5) * 0.8 : 0,
        pan: id === "parallax" ? -ease(t / 5.5) * 130 : 0,
        flat: !on,
        focus: id === "rack" ? (on ? ease((t - 1.7) / 1.8) : 0) : null,
      });
      return;
    }
    if (["anticipation", "hold", "foley", "beat"].includes(id)) {
      stage(g, t, id, on);
      if (id === "foley") soundTrack(g, t, "踏板声", on ? beats : [], 0.11);
      if (id === "beat") soundTrack(g, t, "节拍", beats, 0.09);
      return;
    }
    if (id === "match") {
      circleScene(g, t, t >= 3, on);
      return;
    }
    if (id === "jcut") {
      if (t < 3) circleScene(g, t, false, true);
      else harbor(g, t, { boatX: 360 + t * 12 });
      soundTrack(g, t, "汽笛声", hornHits(on), 0.48);
      return;
    }
    if (id === "freeze") {
      const phase = on && t >= 2.6 && t < 4.2 ? 2.6 : on && t >= 4.2 ? t - 1.6 : t;
      harbor(g, 0);
      const x = 305 + phase * 80,
        y = 117 + Math.sin(phase * 1.1) * 12;
      line(
        g,
        [
          [x, y + 11],
          [x - 20, y + 30],
          [x - 13, y + 47],
          [x - 33, y + 63],
        ],
        "#ede2bd",
        2,
      );
      poly(
        g,
        [
          [x, y - 12],
          [x + 13, y],
          [x, y + 15],
          [x - 13, y],
        ],
        "#dc794f",
      );
      if (t >= 2.6 && t < 4.2) {
        line(
          g,
          [
            [512, 98],
            [512, 79],
            [574, 79],
          ],
          "#fff0ae",
          3,
        );
        g.fillStyle = "#fff0ae";
        g.font = "17px sans-serif";
        g.fillText("塔尖", 581, 84);
      }
      return;
    }
    const marks = id === "pace" ? (on ? paceB : paceA) : paraA;
    let k = Math.min(5, Math.max(0, marks.findIndex((v, i) => i > 0 && t < v) - 1));
    if (t >= 5.99) k = 5;
    if (id === "parallel") {
      const isDock = on ? k % 2 === 0 : k < 3;
      const moment = on ? Math.floor(k / 2) : k % 3;
      if (isDock) {
        stage(g, 0, "hold", false, false);
        rect(g, 0, 235, 800, 94, "#594e43");
        line(
          g,
          [
            [40, 254],
            [735, 254],
          ],
          "#d2b185",
          4,
        );
        bird(g, 170 + moment * 175 + (t - k) * 25, 251);
      } else harbor(g, t, { boatX: 345 + moment * 110 + (t - k) * 28 });
    } else {
      const views = [
        () => harbor(g, t),
        () => circleScene(g, t, false, true),
        () => stage(g, t, "hold", true),
        () => circleScene(g, t, true, true),
        () => harbor(g, t, { push: 0.72, boatX: 350 }),
        () => circleScene(g, t, false, true),
      ];
      views[k]();
    }
  }
  let ac;
  function score(id, on) {
    if (scenes[id]?.notes) return scenes[id].notes(on);
    if (id === "jcut") {
      return hornHits(on).flatMap(at => [
        {at, f:158, to:150, len:0.43, wave:"sawtooth", amp:0.045},
        {at, f:239, to:229, len:0.48, amp:0.065},
      ]);
    }
    if (id === "beat") return beats.map(at => ({
      at, f:at % 1.5 === 0 ? 620 : 450, to:190, len:0.09, wave:"triangle", amp:0.18,
    }));
    if (id === "foley" && on) return beats.flatMap(at => [
      {at, f:142, to:40, len:0.11, wave:"triangle", amp:0.19},
      {at:at + 0.008, f:610, to:130, len:0.05, wave:"triangle", amp:0.065},
    ]);
    return [];
  }
  function mount(el, id = "jcut") {
    let variant = true,
      t = 0,
      playing = false,
      stamp = 0,
      raf = 0,
      sound = false;
    const soundID = () => Boolean(scenes[id]?.notes) || ["jcut", "foley", "beat"].includes(id);
    let voices = [];
    function silence() {
      for (const voice of voices) {
        voice.disconnect();
        voice.stop();
      }
      voices = [];
    }
    function syncSound() {
      silence();
      if (!playing || !sound || !ac) return;
      const now = ac.currentTime;
      for (const {at, f, to = f, len = 0.16, wave = "sine", amp = 0.09} of score(id, variant)) {
        const start = Math.max(at, t);
        const end = Math.min(at + len, 6);
        if (end <= start || amp <= 0) continue;
        const when = now + start - t;
        const until = now + end - t;
        const offset = (start - at) / len;
        const voice = ac.createOscillator();
        const gain = ac.createGain();
        voice.type = wave;
        voice.frequency.setValueAtTime(f * (to / f) ** offset, when);
        voice.frequency.exponentialRampToValueAtTime(to, until);
        gain.gain.setValueAtTime(0.0001, when);
        gain.gain.exponentialRampToValueAtTime(amp * (0.0001 / amp) ** offset, when + Math.min(0.012, (end - start) / 2));
        gain.gain.exponentialRampToValueAtTime(0.0001, until);
        voice.connect(gain).connect(ac.destination);
        voice.onended = () => { voice.disconnect(); gain.disconnect(); };
        voice.start(when);
        voice.stop(until);
        voices.push(voice);
      }
    }
    el.innerHTML =
      '<div class="lab-toggle" role="group" aria-label="选择对照版本"><button type="button" data-variant="0"><b>A</b> <span></span></button><button type="button" data-variant="1"><b>B</b> <span></span></button></div><div class="screen"><canvas width="800" height="330" role="img"></canvas></div><div class="transport"><button class="play" type="button">▶ 播放</button><input type="range" min="0" max="6" step=".01" value="0" aria-label="演示进度"><output>0.0 / 6 秒</output><button type="button" class="hear"></button></div><div class="edit-track" aria-hidden="true"></div><p class="lab-cue"></p>';
    const get = (s) => el.querySelector(s),
      cv = get("canvas"),
      g = cv.getContext("2d"),
      play = get(".play"),
      slider = get("input"),
      out = get("output"),
      hear = get(".hear");
    function panel() {
      for (const button of el.querySelectorAll("[data-variant]")) {
        const index = Number(button.dataset.variant);
        button.setAttribute("aria-pressed", String(index === Number(variant)));
        button.querySelector("span").textContent = experiments[id][index + 1];
      }
      get(".lab-cue").textContent = experiments[id][3];
      cv.setAttribute("aria-label", experiments[id][0] + "，" + experiments[id][variant ? 2 : 1]);
      hear.hidden = !soundID();
      hear.textContent = sound ? "关闭声音" : "开启声音";
      hear.setAttribute("aria-pressed", String(sound));
      const marks =
        id === "pace"
          ? variant
            ? paceB
            : paceA
          : id === "parallel"
            ? paraA
            : ["match", "jcut"].includes(id)
              ? [0, 3, 6]
              : [0, 6];
      get(".edit-track").innerHTML = marks
        .slice(1)
        .map((x, i) => '<i style="flex:' + (x - marks[i]) + '"></i>')
        .join("");
    }
    function paint() {
      g.clearRect(0, 0, 800, 330);
      render(g, id, t, variant);
      slider.value = t;
      out.textContent = t.toFixed(1) + " / 6 秒";
      play.textContent = playing ? "Ⅱ 暂停" : t >= 6 ? "↻ 重播" : "▶ 播放";
    }
    function stop() {
      playing = false;
      cancelAnimationFrame(raf);
      silence();
    }
    function tick(now) {
      if (!playing || !el.isConnected) return;
      t = clamp((now - stamp) / 1000, 0, 6);
      if (t >= 6) stop();
      paint();
      if (playing) raf = requestAnimationFrame(tick);
    }
    function enable() {
      const A = window.AudioContext || window.webkitAudioContext;
      if (!A) return false;
      try {
        ac ||= new A();
        ac.resume().catch(() => {});
        return true;
      } catch {
        return false;
      }
    }
    play.onclick = () => {
      if (playing) {
        stop();
        paint();
        return;
      }
      if (t >= 6) t = 0;
      if (sound) enable();
      playing = true;
      stamp = performance.now() - t * 1000;
      syncSound();
      raf = requestAnimationFrame(tick);
      paint();
    };
    hear.onclick = () => {
      sound = !sound && enable();
      panel();
      if (sound && !playing) play.click();
      else syncSound();
    };
    slider.oninput = () => {
      t = Number(slider.value);
      if (playing) stamp = performance.now() - t * 1000;
      syncSound();
      paint();
    };
    get(".lab-toggle").onclick = (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      variant = b.dataset.variant === "1";
      syncSound();
      panel();
      paint();
    };
    panel();
    paint();
    return {
      stop,
      change(newId) {
        stop();
        id = newId;
        variant = true;
        t = 0;
        panel();
        paint();
      },
    };
  }
  return { experiments, mount, drawFrame: render };
})();

// Standalone technique pages keep the static storyboard when scripting is disabled.
for (const host of document.querySelectorAll("[data-technique-demo], [data-camera-demo]")) {
  const id = host.dataset.techniqueDemo || host.dataset.cameraDemo;
  if (Object.hasOwn(FilmLab.experiments, id)) {
    FilmLab.mount(host, id);
    host.closest("section").hidden = false;
  }
}
