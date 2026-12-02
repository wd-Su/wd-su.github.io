"use strict";
(() => {
  const cards = window.VIDEO_CARDS,
    recipes = window.VIDEO_RECIPES || [],
    studies = window.FILM_STUDIES,
    rights = window.FILM_CREDITS;
  const byID = new Map(cards.map((c) => [c.id, c]));
  const references = window.VIDEO_REFERENCES || [];
  const cats = [
    "镜头设计",
    "剪辑设计",
    "叙事结构",
    "动画表演",
    "声音与音乐",
    "光色与美术",
    "纪实与教学",
  ];
  const genres = ["电影", "动画", "MV", "手术教学", "纪录片", "广告", "科普", "舞台", "体育"];
  const effects = [
    "交代空间",
    "引导注意",
    "制造悬念",
    "加快节奏",
    "放慢感受",
    "表达主观",
    "建立对比",
    "交代过程",
    "增强律动",
    "塑造角色",
    "呈现证据",
    "连接时空",
  ];
  const main = document.getElementById("main"),
    $ = (s, el = main) => el.querySelector(s),
    $$ = (s, el = main) => Array.from(el.querySelectorAll(s));
  const esc = (v) =>
    String(v ?? "").replace(
      /[&<>"']/g,
      (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
    );
  const eid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const two = (n) => String(n).padStart(2, "0"),
    tc = (n) => two(Math.floor(n / 60)) + ":" + two(Math.floor(n % 60));
  const ext = (url, title) =>
    '<a class="source-link" href="' +
    esc(url) +
    '" target="_blank" rel="noopener noreferrer">' +
    esc(title) +
    " ↗</a>";
  const opt = (value, text = value, selected = false) =>
    '<option value="' + esc(value) + '"' + (selected ? " selected" : "") + ">" + esc(text) + "</option>";
  const cardLink = (id) =>
    byID.has(id)
      ? '<a class="source-link" href="#card/' + id + '">' + esc(byID.get(id).name) + "</a>"
      : "";
  const empty = (msg) => '<p class="empty">' + esc(msg) + "</p>";
  const pageTitle = (h, sub = "") =>
    '<div class="page-title"><h1>' +
    esc(h) +
    "</h1>" +
    (sub ? "<p>" + esc(sub) + "</p>" : "") +
    "</div>";
  const navTo = (hash) => {
    if (location.hash === "#" + hash) route();
    else location.hash = hash;
  };
  const media = (p) => "放映室/" + p;
  let timer = 0,
    lab = null,
    activeView = "",
    libraryY = 0;
  function toast(msg) {
    clearTimeout(timer);
    const box = document.getElementById("status");
    box.textContent = msg;
    timer = setTimeout(() => (box.textContent = ""), 2600);
  }
  let diskOK = true;
  let state;
  try {
    state = JSON.parse(localStorage.getItem("jingjian.atlas.v1") || "{}");
  } catch {
    state = {};
  }
  if (!state || typeof state !== "object") state = {};
  if (!Array.isArray(state.saved)) state.saved = [];
  if (!Array.isArray(state.plans)) state.plans = [];
  function persist() {
    try {
      localStorage.setItem("jingjian.atlas.v1", JSON.stringify(state));
      diskOK = true;
    } catch {
      diskOK = false;
      toast("本次修改只保留在当前页，可在工作台导出分镜单。");
    }
  }
  function segment(title = "新段落", seconds = 4, ids = [], note = "") {
    return { key: eid(), title, seconds, ids: [...ids], note };
  }
  function makePlan(name = "我的分镜", from = null) {
    const p = {
      key: eid(),
      name,
      from: from?.id || "",
      segments: from
        ? from.segments.map((s) => segment(s.title, s.seconds, s.ids, s.note))
        : [segment("开场")],
    };
    state.plans.push(p);
    state.current = p.key;
    state.segment = p.segments[0].key;
    persist();
    return p;
  }
  function plan() {
    return state.plans.find((p) => p.key === state.current) || state.plans[0] || makePlan();
  }
  function currentSegment(p = plan()) {
    return p.segments.find((s) => s.key === state.segment) || p.segments[0];
  }
  function toggleSave(id) {
    state.saved = state.saved.includes(id) ? state.saved.filter((x) => x !== id) : [...state.saved, id];
    persist();
    document.getElementById("save-count").textContent = state.saved.length;
    for (const b of $$('[data-save="' + id + '"]')) {
      const v = state.saved.includes(id);
      b.setAttribute("aria-pressed", String(v));
      b.textContent = b.classList.contains("icon-btn") ? (v ? "★" : "☆") : v ? "★ 已收藏" : "☆ 收藏技法";
      b.setAttribute("aria-label", (v ? "取消收藏" : "收藏") + byID.get(id).name);
    }
    if (activeView === "saved") paintLibrary(true);
  }
  function addToPlan(id) {
    const p = plan(),
      s = currentSegment(p);
    if (!byID.has(id)) return;
    if (s.ids.includes(id)) {
      toast("这项技法已在「" + s.title + "」中");
      return;
    }
    s.ids.push(id);
    persist();
    toast("已加入「" + p.name + "」的「" + s.title + "」");
    if (activeView === "mix") paintMix();
  }
  function cardsInterleaved() {
    const groups = cats.map((c) => cards.filter((x) => x.category === c));
    return Array.from({ length: Math.max(...groups.map((g) => g.length)) }, (_, i) =>
      groups.map((g) => g[i]).filter(Boolean),
    ).flat();
  }
  const sorted = cardsInterleaved();
  const filters = { cat: "", genre: "", effect: "", q: "", page: 0 };
  let sourceCat = "",
    sourceQ = "",
    pickerCat = "",
    pickerQuery = "";
  const marks = (id) => state.saved.includes(id);
  let preview = null;
  let previewFrame = 0;
  function previewLabel(button, text) {
    button.querySelector(".preview-label").textContent = text;
    button.setAttribute("aria-label", text + " · " + byID.get(button.dataset.preview).name);
  }
  function pausePreview() {
    cancelAnimationFrame(previewFrame);
    if (preview) previewLabel(preview, "▶ 继续预览");
    preview = null;
  }
  function playPreview(button) {
    const wasPlaying = preview === button;
    pausePreview();
    if (wasPlaying) return;
    preview = button;
    const c = byID.get(button.dataset.preview);
    const id = c.demo || c.id;
    const ctx = button.querySelector("canvas").getContext("2d");
    const start = performance.now() - Number(button.dataset.time || 0) * 1000;
    previewLabel(button, "Ⅱ 暂停预览");
    function tick(now) {
      const t = Math.min(6, Math.max(0, (now - start) / 1000));
      ctx.clearRect(0, 0, 800, 330);
      FilmLab.drawFrame(ctx, id, t, true);
      button.dataset.time = t < 6 ? t : 0;
      if (t < 6) previewFrame = requestAnimationFrame(tick);
      else {
        preview = null;
        previewLabel(button, "↻ 重播预览");
      }
    }
    tick(performance.now());
  }
  function cardHTML(c) {
    const id = c.demo || c.id;
    const animated = Object.hasOwn(FilmLab.experiments, id);
    const thumb = animated
      ? '<button class="thumb preview" type="button" data-preview="' + c.id + '" aria-label="预览动画 · ' +
        esc(c.name) + '"><canvas data-poster="' + id + '" width="800" height="330" aria-hidden="true"></canvas>' +
        '<span class="preview-bar"><b class="preview-label">▶ 预览动画</b><span>6 秒 · 静音</span></span></button>'
      : '<a class="thumb" href="#card/' + c.id + '" aria-label="查看' + esc(c.name) + '"><canvas data-diagram="' +
        c.id + '" width="640" height="184" aria-hidden="true"></canvas></a>';
    return (
      '<article class="card">' + thumb + '<div class="card-body"><div class="meta"><i class="dot"></i>' +
      esc(c.category) +
      " · " +
      esc(c.effects[0]) +
      '</div><h3><a href="#card/' +
      c.id +
      '">' +
      esc(c.name) +
      "</a></h3><p>" +
      esc(c.summary) +
      '</p></div><div class="card-foot"><a class="text-btn" href="#card/' +
      c.id +
      (animated ? '/demo">看 A/B 对照' : '">看做法') +
      ' →</a><div class="actions"><button class="mini" data-add="' +
      c.id +
      '">＋ 加入分镜</button><button class="icon-btn" data-save="' +
      c.id +
      '" aria-label="' +
      (marks(c.id) ? "取消收藏" : "收藏") +
      esc(c.name) +
      '" aria-pressed="' +
      marks(c.id) +
      '">' +
      (marks(c.id) ? "★" : "☆") +
      "</button></div></div></article>"
    );
  }
  function diagrams() {
    for (const cv of $$("[data-poster]")) {
      FilmLab.drawFrame(cv.getContext("2d"), cv.dataset.poster, 2.25, true);
    }
    for (const cv of $$("[data-diagram]")) {
      const c = byID.get(cv.dataset.diagram);
      if (window.drawTechnique && c) window.drawTechnique(cv, c);
    }
  }
  const hero = () =>
    '<section class="hero"><div class="hero-text"><div class="kicker">视频创作技法库</div><h1>镜间手册</h1><p>选一张卡，先看六秒动画，再切换 A/B。比较同一个动作换了拍法、剪点或声音，会给观众什么感受。</p><div class="actions"><button type="button" class="primary" data-action="browse-demos">▶ 浏览技法动画</button><a class="text-btn" href="#recipes">浏览组合方案 →</a></div></div><a class="hero-media" href="#theater/compare" aria-label="观看同片双剪：草丛里的旁观者"><img src="' +
    media("watcher.webp") +
    '" alt="从树枝和前景身影之间望向草地上的兔子"><div class="film-cap"><div><strong>草丛里的旁观者</strong><small>BIG BUCK BUNNY · 三个镜头，两种顺序</small></div><span class="round-play">▶</span></div></a></section>';
  function library(saved = false, queryCat = "") {
    if (queryCat && cats.includes(queryCat)) {
      Object.assign(filters, { cat: queryCat, q: "", genre: "", effect: "", page: 0 });
    }
    main.innerHTML =
      (saved ? pageTitle("收藏夹", "收下想试的手法，随时加入当前分镜。") : hero()) +
      '<section id="catalog"><div class="title-row"><h2>' +
      (saved ? "已收藏技法" : "技法索引") +
      '</h2><span class="count">' +
      cats.length +
      " 个分类 / " +
      cards.length +
      ' 项技法</span></div><div class="categories" aria-label="技法分类"></div><div class="filterbar"><label class="search-wrap"><input id="query" type="search" aria-label="搜索技法" placeholder="搜索技法、英文名、场景…" value="' +
      esc(filters.q) +
      '"></label><label class="field">片种 <select id="genre">' +
      opt("", "全部") +
      genres.map((v) => opt(v, v, v === filters.genre)).join("") +
      '</select></label><label class="field">想要的效果 <select id="effect">' +
      opt("", "全部") +
      effects.map((v) => opt(v, v, v === filters.effect)).join("") +
      '</select></label><button class="text-btn" data-action="reset">清除筛选</button><span class="count" id="results-count" aria-live="polite"></span></div><div id="grid" class="grid"></div><div class="page-controls"></div></section>';
    $("#query").oninput = (e) => {
      filters.q = e.target.value;
      filters.page = 0;
      paintLibrary(saved);
    };
    $("#genre").onchange = (e) => {
      filters.genre = e.target.value;
      filters.page = 0;
      paintLibrary(saved);
    };
    $("#effect").onchange = (e) => {
      filters.effect = e.target.value;
      filters.page = 0;
      paintLibrary(saved);
    };
    paintLibrary(saved);
  }
  function paintLibrary(saved = false) {
    pausePreview();
    const base = sorted.filter((c) => !saved || state.saved.includes(c.id)),
      q = filters.q.trim().toLowerCase();
    const found = base.filter(
      (c) =>
        (!filters.cat || c.category === filters.cat) &&
        (!filters.genre || c.genres.includes(filters.genre)) &&
        (!filters.effect || c.effects.includes(filters.effect)) &&
        (!q ||
          [c.name, c.alias, c.summary, c.example, c.category, ...c.genres, ...c.effects]
            .join(" ")
            .toLowerCase()
            .includes(q)),
    );
    const pp = 12,
      n = Math.ceil(found.length / pp);
    filters.page = Math.min(filters.page, Math.max(0, n - 1));
    $(".categories").innerHTML = ["", ...cats]
      .map(
        (c) =>
          '<button class="pill" data-cat="' +
          c +
          '" aria-pressed="' +
          (c === filters.cat) +
          '">' +
          (c || "全部分类") +
          "</button>",
      )
      .join("");
    $("#results-count").textContent = found.length + " 项";
    $("#grid").innerHTML = found.length
      ? found
          .slice(filters.page * pp, (filters.page + 1) * pp)
          .map(cardHTML)
          .join("")
      : empty(
          saved && !base.length
            ? "还没有收藏。打开技法卡，点星标就能收在这里。"
            : "没有符合这些条件的技法，试试清除一项筛选。",
        );
    $(".page-controls").innerHTML =
      n > 1
        ? '<button class="mini" data-page="-1" ' +
          (filters.page === 0 ? "disabled" : "") +
          '>上一页</button><span class="count">' +
          (filters.page + 1) +
          " / " +
          n +
          '</span><button class="mini" data-page="1" ' +
          (filters.page >= n - 1 ? "disabled" : "") +
          ">下一页</button>"
        : "";
    diagrams();
  }
  function detail(c) {
    if (!c) {
      main.innerHTML = empty("没有找到这项技法。") + '<a href="#library">返回索引</a>';
      return;
    }
    const demo = c.demo || c.id;
    const matches = recipes.filter((r) => r.segments.some((s) => s.ids.includes(c.id))),
      films = studies.filter((s) => s.tags.includes(c.id));
    const relatedVideos = references.filter((v) => v.cards?.includes(c.id) && v.url !== c.source.url);
    main.innerHTML =
      '<a class="back" data-back href="#library">← 返回技法索引</a><div class="detail-top"><div class="meta"><a class="jump-link" href="#library/' +
      encodeURIComponent(c.category) +
      '">' +
      esc(c.category) +
      "</a><span> / </span>" +
      esc(c.effects.join(" · ")) +
      '</div><h1 class="detail-title">' +
      esc(c.name) +
      '</h1><div class="alias">' +
      esc(c.alias) +
      '</div><p class="detail-lead">' +
      esc(c.summary) +
      "</p><div>" +
      c.genres.map((g) => '<span class="tag">' + g + "</span>").join("") +
      '</div><div class="actions" style="margin-top:14px"><button class="primary" data-add="' +
      c.id +
      '">＋ 加入当前分镜</button><button class="secondary" data-save="' +
      c.id +
      '" aria-pressed="' +
      marks(c.id) +
      '">' +
      (marks(c.id) ? "★ 已收藏" : "☆ 收藏技法") +
      '</button><a class="text-btn" href="#mix">打开工作台 →</a></div></div><div class="two-col detail-layout"><div>' +
      (Object.hasOwn(FilmLab.experiments, demo)
        ? '<section class="block" id="animation"><h2>A/B 动画对照</h2><div id="detail-lab"></div></section>'
        : "") +
      '<section class="block"><h2>分镜练习</h2><div class="diagram"><canvas width="640" height="184" data-diagram="' +
      c.id +
      '" role="img" aria-label="' +
      esc(c.name + "概念图") +
      '"></canvas></div><p style="margin-top:12px">' +
      esc(c.example) +
      '</p><div class="beats">' +
      c.beats
        .map((b, i) => '<div class="beat-cell"><small>' + two(i + 1) + "</small>" + esc(b) + "</div>")
        .join("") +
      "</div></section>" +
      '</div><div><section class="block"><h2>动手试一次</h2><ol>' +
      c.steps.map((s) => "<li>" + esc(s) + "</li>").join("") +
      '</ol></section><section class="block"><h2>常见失效</h2><p>' +
      esc(c.pitfall) +
      '</p></section><section class="block"><h2>带着问题看来源</h2><p>' +
      esc(c.source.watch) +
      "</p><p>" +
      ext(c.source.url, c.source.title) +
      "</p></section>" +
      (relatedVideos.length
        ? '<section class="block"><h2>相关参考视频</h2>' + relatedVideos.map((v) => '<p>' + ext(v.url, v.title) + '</p><p>' + esc(v.watch) + '</p>').join("") + '</section>'
        : "") +
      (films.length
        ? '<section class="block"><h2>本地片段</h2>' +
          films
            .map(
              (f) =>
                '<p><a class="source-link" href="#theater/film/' +
                f.id +
                '">' +
                esc(f.title) +
                " →</a></p>",
            )
            .join("") +
          "</section>"
        : "") +
      (matches.length
        ? '<section class="block"><h2>采用这项手法的组合</h2>' +
          matches
            .map(
              (r) =>
                '<p><a class="source-link" href="#recipe/' + r.id + '">' + esc(r.name) + " →</a></p>",
            )
            .join("") +
          "</section>"
        : "") +
      "</div></div>";
    diagrams();
    if ($("#detail-lab")) lab = FilmLab.mount($("#detail-lab"), demo);
  }
  function credit(name) {
    const c = rights[name];
    return (
      '<div class="rights"><b>' +
      name +
      "</b><p>" +
      esc(c.credit) +
      "</p><p>" +
      esc(c.unit) +
      "</p><p>" +
      ext(c.original, "原作与下载") +
      " · " +
      ext(c.license, "项目授权说明") +
      " · " +
      ext("https://creativecommons.org/licenses/by/3.0/", "CC BY 3.0") +
      "</p></div>"
    );
  }
  function theater(tab = "compare", id = "") {
    if (!["compare", "film", "lab", "refs"].includes(tab)) tab = "compare";
    main.innerHTML =
      pageTitle("放映室", "先完整看一遍，再按观察点重播。原片、重剪与动态示意都可以离线观看。") +
      '<nav class="subnav" aria-label="放映室内容">' +
      [
        ["compare", "同片双剪"],
        ["film", "原片精读"],
        ["lab", "动态实验"],
        ["refs", "参考片单"],
      ]
        .map(
          ([v, t]) =>
            '<a class="' + (v === tab ? "active" : "") + '" href="#theater/' + v + '">' + t + "</a>",
        )
        .join("") +
      '</nav><div id="screen-content"></div>';
    const area = $("#screen-content");
    if (tab === "compare") {
      area.innerHTML =
        '<div class="film-hero"><div><video controls playsinline preload="metadata" poster="' +
        media("watcher.webp") +
        '" src="' +
        media("watch-first.mp4") +
        '" aria-label="草地上的旁观者，静音重剪"></video><div class="variant-group"><button data-cut="watch-first" aria-pressed="true">A　先见旁观者</button><button data-cut="watch-last" aria-pressed="false">B　最后才揭晓</button></div><p class="film-note">《Big Buck Bunny》三段原片，每段 1.25 秒。两版均为静音重剪。 <a class="jump-link" href="#sources/credits">素材署名</a></p></div><div><div class="kicker">镜头顺序对照</div><h2 class="media-title">草丛里的旁观者</h2><p>同样三个镜头，把树丛里的目光放在开头或结尾。试着说出你在哪一刻开始觉得，兔子并不独自待在草地上。</p><div class="screening-strip"><b>当前顺序</b><div id="order" class="chips"></div></div><p id="cut-cue"></p><div class="actions" style="margin-top:13px"><a class="text-btn" href="#theater/film/watcher">看原片段 →</a><a class="text-btn" href="#card/story-suspense">看观众先知手法 →</a></div></div></div>';
      const set = (v, start = false) => {
        const a = v === "watch-first",
          video = $("video", area);
        if (start) {
          video.src = media(v + ".mp4");
          video.removeAttribute("poster");
          video.play().catch(() => {});
        }
        $$("[data-cut]", area).forEach((b) =>
          b.setAttribute("aria-pressed", String(b.dataset.cut === v)),
        );
        $("#order").innerHTML = (
          a ? ["树后窥看", "兔子背影", "花丛近景"] : ["兔子背影", "花丛近景", "树后窥看"]
        )
          .map((s, i) => '<span class="tag">' + (i + 1) + " · " + s + "</span>")
          .join("");
        $("#cut-cue").textContent = a
          ? "先给旁观者的位置，后两个镜头带着“它被看着”的前提。"
          : "最后才给出观看位置，前两镜的平静在结尾被重新理解。";
      };
      set("watch-first");
      for (const b of $$("[data-cut]", area)) b.onclick = () => set(b.dataset.cut, true);
    } else if (tab === "film") {
      const f = studies.find((s) => s.id === id) || studies[0];
      area.innerHTML =
        '<div class="film-hero"><div><video controls playsinline preload="metadata" poster="' +
        media(f.poster + ".webp") +
        '" src="' +
        media(f.id + ".mp4") +
        '" aria-label="' +
        esc(f.title) +
        '"></video><p class="film-note">《' +
        f.film +
        "》原片 " +
        esc(f.start) +
        " – " +
        esc(f.end) +
        ' · <a class="jump-link" href="#sources/credits">素材署名</a></p></div><div><div class="kicker">' +
        esc(f.film) +
        '</div><h2 class="media-title">' +
        esc(f.title) +
        "</h2><p>" +
        esc(f.idea) +
        '</p><div style="margin-top:12px">' +
        f.cues
          .map(
            ([t, msg]) =>
              '<button class="cue-btn" data-cue="' +
              t +
              '"><b>▶ ' +
              tc(t) +
              (t % 1 ? "." + Math.round((t % 1) * 10) : "") +
              "</b>" +
              esc(msg) +
              "</button>",
          )
          .join("") +
        '</div><p class="film-note">按钮时间从本片段开头算起。</p><div class="actions" style="margin-top:10px">' +
        f.tags.map(cardLink).join(" · ") +
        '</div></div></div><div class="title-row"><h2>选一段看</h2><span class="count">' +
        studies.length +
        ' 个原片段</span></div><div class="film-list">' +
        studies
          .map(
            (s) =>
              '<a class="film-tile ' +
              (s.id === f.id ? "selected" : "") +
              '" href="#theater/film/' +
              s.id +
              '"><img loading="lazy" src="' +
              media(s.poster + ".webp") +
              '" alt=""><span>' +
              esc(s.title) +
              "<small>" +
              s.film +
              " · " +
              s.start +
              "</small></span></a>",
          )
          .join("") +
        "</div>";
      for (const b of $$("[data-cue]", area))
        b.onclick = () => {
          const v = $("video", area);
          v.currentTime = Number(b.dataset.cue);
          v.play().catch(() => {});
        };
    } else if (tab === "refs") {
      area.innerHTML = '<h2 class="panel-title">参考片单</h2><p class="muted">打开片名看原作，再按下面的问题重看片段。</p>' +
        (references.length ? references.map((v) => {
          const links = (v.cards || []).map(cardLink).filter(Boolean);
          return '<article class="source-item"><h3>' + ext(v.url, v.title) +
            '</h3><p>' + esc(v.watch) + '</p>' +
            (links.length ? '<div class="actions">' + links.join(" · ") + '</div>' : '') + '</article>';
        }).join("") : empty("片单里还没有视频。"));
    } else {
      const k = Object.hasOwn(FilmLab.experiments, id) ? id : "jcut",
        related = cards.filter((c) => (c.demo || c.id) === k);
      area.innerHTML =
        '<div class="demo-layout"><div><h2 class="panel-title">' +
        esc(FilmLab.experiments[k][0]) +
        '</h2><div id="demo"></div>' +
        (related.length
          ? '<div class="block"><b>对应技法　</b>' +
            related.map((c) => cardLink(c.id)).join(" · ") +
            "</div>"
          : "") +
        '</div><div><h3 style="margin-bottom:10px">按分类选动画</h3><div class="demo-groups">' +
        cats.map(cat => {
          const group = cards.filter(c => c.category === cat && Object.hasOwn(FilmLab.experiments, c.demo || c.id));
          const open = group.some(c => (c.demo || c.id) === k);
          return '<details' + (open ? " open" : "") + '><summary>' + esc(cat) +
            '<small>' + group.length + '</small></summary><div class="demo-menu">' +
            group.map(c => {
              const id = c.demo || c.id;
              return '<a class="demo-btn' + (id === k ? ' active" aria-current="page' : '') +
                '" href="#theater/lab/' + id + '">' + esc(c.name) + '</a>';
            }).join('') + '</div></details>';
        }).join('') +
        "</div></div></div>";
      lab = FilmLab.mount($("#demo"), k);
    }
  }
  const total = (p) => p.segments.reduce((sum, s) => sum + s.seconds, 0);
  const recId = (s) => recipes.find((r) => r.id === s);
  function timeRanges(p) {
    let t = 0;
    return p.segments.map((s) => {
      const start = t;
      t += s.seconds;
      return tc(start) + " – " + tc(t);
    });
  }
  function recipeShelf() {
    main.innerHTML =
      pageTitle(
        "组合方案",
        "每套都给出具体素材、分段时长和一次替换实验。前两套用同一批排练室素材，分别试悬念和节拍。",
      ) +
      '<a class="back" href="#mix">← 我的组合工作台</a><div class="recipe-list">' +
      recipes
        .map(
          (r) =>
            '<article class="recipe"><div class="meta">' +
            r.genre +
            " · " +
            total(r) +
            " 秒 · " +
            r.segments.length +
            ' 段</div><h3><a href="#recipe/' +
            r.id +
            '">' +
            esc(r.name) +
            "</a></h3><p>" +
            esc(r.intent) +
            '</p><a class="text-btn" href="#recipe/' +
            r.id +
            '">看分镜与替换实验 →</a></article>',
        )
        .join("") +
      "</div>";
  }
  function recipe(r) {
    if (!r) return recipeShelf();
    const times = timeRanges(r);
    main.innerHTML =
      '<a class="back" href="#recipes">← 全部组合方案</a>' +
      pageTitle(r.name, r.intent) +
      '<div class="two-col"><div><div class="kicker">' +
      r.genre +
      " / " +
      total(r) +
      ' 秒</div><section class="block" style="border-top:0"><h2>这次拍什么</h2><p>' +
      esc(r.premise) +
      '</p></section><div class="segments">' +
      r.segments
        .map(
          (s, i) =>
            '<div class="segment"><span class="timecode">' +
            times[i] +
            "</span><h3>" +
            esc(s.title) +
            "</h3><p>" +
            esc(s.note) +
            '</p><div class="actions">' +
            s.ids.map(cardLink).join(" · ") +
            "</div></div>",
        )
        .join("") +
      '</div></div><aside class="workspace"><h3>换一种处理</h3><p>' +
      esc(r.swap) +
      '</p><button class="primary" data-load="' +
      r.id +
      '" style="margin-top:15px">用这套新建分镜</button></aside></div>';
  }
  function segHTML(s, i, p, range) {
    return (
      '<section class="segment ' +
      (s === currentSegment(p) ? "current" : "") +
      '" data-key="' +
      s.key +
      '"><div class="seg-row"><b data-range>' +
      range +
      '</b><div class="actions"><button class="mini" data-selectseg="' +
      s.key +
      '" aria-pressed="' +
      (s === currentSegment(p)) +
      '">' +
      (s === currentSegment(p) ? "当前加入此段" : "选择此段") +
      '</button><button class="mini" aria-label="上移此段" data-move="-1" ' +
      (i === 0 ? "disabled" : "") +
      '>↑</button><button class="mini" aria-label="下移此段" data-move="1" ' +
      (i === p.segments.length - 1 ? "disabled" : "") +
      '>↓</button><button class="mini" data-delseg="' +
      s.key +
      '" ' +
      (p.segments.length === 1 ? "disabled" : "") +
      '>移除段落</button></div></div><div class="seg-fields"><label class="editor">段落名<input data-sfield="title" value="' +
      esc(s.title) +
      '"></label><label class="editor">时长（秒）<input type="number" min="1" max="3600" step="1" data-sfield="seconds" value="' +
      s.seconds +
      '"></label></div><div class="chips">' +
      (s.ids.length
        ? s.ids
            .filter((id) => byID.has(id))
            .map(
              (id) =>
                '<span class="chip">' +
                cardLink(id) +
                '<button aria-label="移除' +
                esc(byID.get(id).name) +
                '" data-remove="' +
                id +
                '">×</button></span>',
            )
            .join("")
        : '<span class="count">这个段落可以叠加镜头、声音、剪辑等手法。</span>') +
      '</div><label class="editor">拍摄 / 剪辑笔记<textarea data-sfield="note" rows="2" placeholder="画面怎么变？声音何时进入？">' +
      esc(s.note) +
      "</textarea></label></section>"
    );
  }
  let undone = null;
  function paintMix() {
    const p = plan(),
      s = currentSegment(p),
      r = recId(p.from),
      ranges = timeRanges(p);
    main.innerHTML =
      pageTitle(
        "组合工作台",
        "把想拍的画面排成时间表。例如先用全景交代车站，再切乘客捏紧车票的手，让汽笛提前响起。试放时看每段图解停留多久，导出的清单可以带去拍摄或剪辑。",
      ) +
      '<div class="actions" style="margin-bottom:20px"><a class="primary" href="#recipes">选用现成组合（' +
      recipes.length +
      '）</a><button class="secondary" data-action="new">＋ 新建空白分镜</button></div><div class="mix-layout"><div class="workspace"><div class="strip"><label class="field">当前分镜 <select id="plan-select">' +
      state.plans.map((t) => opt(t.key, t.name || "未命名分镜", t.key === p.key)).join("") +
      '</select></label><span class="count" id="total"></span></div><label class="editor">分镜标题<input id="plan-name" value="' +
      esc(p.name) +
      '"></label>' +
      (r
        ? "<details><summary>原方案与替换实验</summary><p>" +
          esc(r.premise) +
          "</p><p>" +
          esc(r.swap) +
          "</p></details>"
        : "") +
      '<div class="segments" style="margin-top:14px">' +
      p.segments.map((se, i) => segHTML(se, i, p, ranges[i])).join("") +
      '</div><div class="actions" style="margin-top:14px"><button class="secondary" data-action="addseg">＋ 添加段落</button><a class="primary" href="#reel">▶ 试放分镜</a><button class="secondary" data-action="export">导出分镜单 .md</button>' +
      (undone && undone.key === p.key
        ? '<button class="text-btn" data-action="undo">撤销移除段落</button>'
        : "") +
      '</div><p class="film-note">' +
      (diskOK
        ? "当前浏览器自动保存。导出的文件可以带走或打印。"
        : "浏览器存储当前不可用，请导出分镜单。") +
      '</p></div><aside class="mix-side"><h2 class="panel-title">挑选技法</h2><p class="muted" id="target" style="margin:5px 0 12px">加入「' +
      esc(s.title) +
      '」</p><label class="field">分类 <select id="pick-category">' +
      opt("", "全部分类") +
      opt("saved", "我的收藏", pickerCat === "saved") +
      cats.map((v) => opt(v, v, pickerCat === v)).join("") +
      '</select></label><label class="search-wrap" style="display:block"><input type="search" id="pick-search" placeholder="输入名称或效果" aria-label="搜索备选技法" value="' +
      esc(pickerQuery) +
      '"></label><div id="pick-list"></div></aside></div>';
    $("#plan-select").onchange = (e) => {
      state.current = e.target.value;
      state.segment = plan().segments[0].key;
      persist();
      paintMix();
    };
    $("#plan-name").oninput = (e) => {
      p.name = e.target.value;
      $("#plan-select").selectedOptions[0].textContent = p.name || "未命名分镜";
      persist();
    };
    $("#pick-category").onchange = (e) => {
      pickerCat = e.target.value;
      paintPicker();
    };
    $("#pick-search").oninput = (e) => {
      pickerQuery = e.target.value;
      paintPicker();
    };
    $("#total").textContent = total(p) + " 秒 · " + p.segments.length + " 段";
    paintPicker();
  }
  function paintPicker() {
    const s = currentSegment(),
      q = pickerQuery.trim().toLowerCase();
    const found = sorted.filter(
      (c) =>
        (!pickerCat || (pickerCat === "saved" ? marks(c.id) : c.category === pickerCat)) &&
        (!q || [c.name, c.alias, c.summary, ...c.effects].join(" ").toLowerCase().includes(q)),
    );
    $("#pick-list").innerHTML = found.length
      ? '<div class="count" style="margin-top:9px">' +
        found.length +
        ' 项可选</div><label class="editor" style="display:block;margin:7px 0">技法 <select id="pick-one">' +
        found
          .map((c) =>
            opt(c.id, c.name + " · " + c.category + (s.ids.includes(c.id) ? "（已加入）" : "")),
          )
          .join("") +
        '</select></label><div id="pick-desc"></div>'
      : empty("没有匹配项。");
    if (found.length) {
      const show = () => {
        const c = byID.get($("#pick-one").value);
        $("#pick-desc").innerHTML =
          '<p style="margin-bottom:8px">' +
          esc(c.summary) +
          '</p><div class="actions"><button class="secondary" data-add="' +
          c.id +
          '" ' +
          (s.ids.includes(c.id) ? "disabled" : "") +
          ">" +
          (s.ids.includes(c.id) ? "已加入此段" : "＋ 加入此段") +
          "</button>" +
          cardLink(c.id) +
          "</div>";
      };
      $("#pick-one").onchange = show;
      show();
    }
  }
  function exportPlan(p) {
    const r = recId(p.from),
      ranges = timeRanges(p);
    const lines = [
      "# " + (p.name || "未命名分镜"),
      "",
      "总长 " + total(p) + " 秒，共 " + p.segments.length + " 段。",
      "",
    ];
    if (r)
      lines.push(
        "拍摄素材：" + r.premise,
        "",
        "希望达到的效果：" + r.intent,
        "",
        "替换实验：" + r.swap,
        "",
      );
    for (const [i, s] of p.segments.entries()) {
      lines.push("## " + ranges[i] + "　" + (s.title || "未命名段落"), "");
      if (s.note) lines.push(s.note, "");
      for (const id of s.ids) {
        const c = byID.get(id);
        if (c) lines.push("- " + c.name + "（" + c.category + "）　" + c.summary);
      }
      lines.push("");
    }
    const used = [...new Set(p.segments.flatMap((s) => s.ids))]
      .map((id) => byID.get(id))
      .filter(Boolean);
    if (used.length)
      lines.push(
        "## 参考来源",
        "",
        ...used.map((c) => "- " + c.name + " · [" + c.source.title + "](" + c.source.url + ")"),
        "",
      );
    const blob = new Blob(["\uFEFF", lines.join("\r\n")], { type: "text/markdown;charset=utf-8" }),
      url = URL.createObjectURL(blob),
      a = document.createElement("a");
    a.href = url;
    a.download = (p.name || "分镜单").replace(/[<>:"/\\|?*\x00-\x1f]/g, "-").slice(0, 100) + ".md";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    toast("分镜单已导出");
  }
  function sources(credits = false) {
    const urls = new Set(cards.map((c) => c.source.url));
    main.innerHTML =
      pageTitle(
        "参考来源",
        "每个条目保留原始资料和观察问题。外部原作或访谈需要联网，部分播放器需要登录或受地区网络影响。",
      ) +
      '<div class="subnav"><a href="#sources" class="' +
      (!credits ? "active" : "") +
      '">技法来源（' +
      urls.size +
      '）</a><a href="#sources/credits" class="' +
      (credits ? "active" : "") +
      '">本地素材署名</a></div>' +
      (credits
        ? Object.keys(rights).map(credit).join("") +
          '<div class="block"><h3>原创练习</h3><p>技法图解、动态实验、分镜练习与组合方案为本库制作。原片精读中的时间以所列发行版为准。</p></div>'
        : '<div class="source-filters"><label class="search-wrap"><input type="search" id="source-query" aria-label="搜索来源" placeholder="输入机构、作品或技法名" value="' +
          esc(sourceQ) +
          '"></label><label class="field">分类 <select id="source-cat">' +
          opt("", "全部") +
          cats.map((c) => opt(c, c, sourceCat === c)).join("") +
          '</select></label></div><div id="source-list"></div>');
    if (!credits) {
      $("#source-query").oninput = (e) => {
        sourceQ = e.target.value;
        sourceList();
      };
      $("#source-cat").onchange = (e) => {
        sourceCat = e.target.value;
        sourceList();
      };
      sourceList();
    }
  }
  function sourceList() {
    const groups = new Map(),
      q = sourceQ.trim().toLowerCase();
    for (const c of cards) {
      if (sourceCat && c.category !== sourceCat) continue;
      const src = c.source;
      if (!groups.has(src.url)) groups.set(src.url, []);
      groups.get(src.url).push(c);
    }
    const hits = [...groups].filter(([url, a]) =>
      [url, ...a.flatMap((c) => [c.source.title, c.name, c.source.watch])]
        .join(" ")
        .toLowerCase()
        .includes(q),
    );
    $("#source-list").innerHTML =
      '<div class="count">' +
      hits.length +
      " 个来源</div>" +
      hits
        .map(
          ([url, a]) =>
            '<article class="source-item"><div class="meta">' +
            esc(new URL(url).hostname) +
            " · " +
            esc([...new Set(a.map((c) => c.category))].join(" / ")) +
            "</div><h3>" +
            ext(url, a[0].source.title) +
            "</h3><details><summary>看什么 · " +
            a.length +
            " 项关联技法</summary><ul>" +
            a.map((c) => "<li>" + cardLink(c.id) + "　" + esc(c.source.watch) + "</li>").join("") +
            "</ul></details></article>",
        )
        .join("");
  }
  function route() {
    pausePreview();
    lab?.stop();
    lab = null;
    const old = activeView;
    let parts;
    try {
      parts = location.hash.slice(1).split("/").map(decodeURIComponent);
    } catch {
      parts = [];
    }
    let [view, a, b] = parts;
    if (
      !["library", "card", "saved", "theater", "mix", "recipes", "recipe", "reel", "sources"].includes(
        view,
      )
    )
      view = "library";
    if (old === "library" && view === "card") libraryY = window.scrollY;
    activeView = view;
    document.getElementById("save-count").textContent = state.saved.length;
    const nav = ["reel", "recipe", "recipes"].includes(view)
      ? "mix"
      : view === "card"
        ? "library"
        : view;
    document.querySelectorAll("[data-nav]").forEach((x) => {
      x.classList.toggle("active", x.dataset.nav === nav);
      if (x.dataset.nav === nav) x.setAttribute("aria-current", "page");
      else x.removeAttribute("aria-current");
    });
    if (view === "library") library(false, a);
    else if (view === "saved") {
      if (old !== "saved") Object.assign(filters, { cat: "", genre: "", effect: "", q: "", page: 0 });
      library(true);
    } else if (view === "card") detail(byID.get(a));
    else if (view === "theater") theater(a || "compare", b);
    else if (view === "recipes") recipeShelf();
    else if (view === "recipe") recipe(recId(a));
    else if (view === "mix") paintMix();
    else if (view === "reel") {
      const p = plan();
      main.innerHTML =
        '<a class="back" href="#mix">← 返回工作台修改</a>' +
        pageTitle(p.name || "未命名分镜", "按段落时长试放各项技法的动画。同段的动画并排播放，拍摄笔记显示在上方。") +
        '<section id="reel-preview"></section>';
      lab = window.mountStoryboard($("#reel-preview"), p, byID);
    } else sources(a === "credits");
    const title = $("h1")?.textContent || "视频技法库";
    document.title = title === "镜间手册" ? "镜间手册 · 视频技法库" : title + " · 镜间手册";
    window.scrollTo({
      top: old === "card" && view === "library" && !a ? libraryY : 0,
      behavior: "instant",
    });
    if (view === "library" && a) $("#catalog").scrollIntoView({ behavior: "instant" });
    if (view === "card" && b === "demo") $("#animation")?.scrollIntoView({ behavior: "instant" });
  }
  main.addEventListener("input", (e) => {
    const el = e.target;
    if (!el.dataset.sfield) return;
    const p = plan(),
      s = p.segments.find((v) => v.key === el.closest("[data-key]").dataset.key),
      f = el.dataset.sfield;
    if (f === "seconds") {
      if (!el.checkValidity() || el.value === "") return;
      s.seconds = Number(el.value);
      const ranges = timeRanges(p);
      $$("[data-range]").forEach((b, i) => (b.textContent = ranges[i]));
      $("#total").textContent = total(p) + " 秒 · " + p.segments.length + " 段";
    } else {
      s[f] = el.value;
      if (f === "title" && s === currentSegment(p)) $("#target").textContent = "加入「" + s.title + "」";
    }
    persist();
  });
  main.addEventListener("focusout", (e) => {
    const el = e.target;
    if (el.dataset?.sfield === "seconds" && (el.value === "" || !el.checkValidity())) {
      const s = plan().segments.find((v) => v.key === el.closest("[data-key]").dataset.key);
      el.value = s.seconds;
      toast("时长使用 1 至 3600 的整数秒。");
    }
  });
  main.addEventListener("click", (e) => {
    const b = e.target.closest("button,[data-back]");
    if (!b) return;
    const d = b.dataset;
    if (d.preview) return playPreview(b);
    if (d.action === "browse-demos") {
      $("#catalog").scrollIntoView({ behavior: "instant" });
      $("#catalog .categories button")?.focus({preventScroll:true});
      return;
    }
    if (d.save) return toggleSave(d.save);
    if (d.add) return addToPlan(d.add);
    if ("cat" in d) {
      filters.cat = d.cat;
      filters.page = 0;
      paintLibrary(activeView === "saved");
      return;
    }
    if (d.page) {
      filters.page += Number(d.page);
      paintLibrary(activeView === "saved");
      $("#catalog").scrollIntoView({ behavior: "instant" });
      return;
    }
    if (d.action === "reset") {
      Object.assign(filters, { cat: "", q: "", genre: "", effect: "", page: 0 });
      $("#query").value = $("#genre").value = $("#effect").value = "";
      paintLibrary(activeView === "saved");
      return;
    }
    if (d.load) {
      const r = recId(d.load);
      if (r) {
        makePlan(r.name, r);
        navTo("mix");
      }
      return;
    }
    if (activeView !== "mix") return;
    if (d.action === "new") {
      makePlan("新分镜 " + (state.plans.length + 1));
      paintMix();
      $("#plan-name").select();
      return;
    }
    const p = plan(),
      s = p.segments.find((s) => s.key === b.closest("[data-key]")?.dataset.key);
    if (d.action === "export") return exportPlan(p);
    if (d.action === "addseg") {
      const added = segment("段落 " + (p.segments.length + 1));
      p.segments.push(added);
      state.segment = added.key;
    } else if (d.action === "undo" && undone && undone.key === p.key) {
      p.segments.splice(Math.min(undone.at, p.segments.length), 0, undone.s);
      state.segment = undone.s.key;
      undone = null;
    } else if (d.selectseg) {
      state.segment = d.selectseg;
    } else if (d.move && s) {
      const ix = p.segments.indexOf(s),
        into = ix + Number(d.move);
      if (into >= 0 && into < p.segments.length) {
        p.segments.splice(ix, 1);
        p.segments.splice(into, 0, s);
      }
    } else if (d.delseg && s && p.segments.length > 1) {
      const ix = p.segments.indexOf(s);
      undone = { key: p.key, at: ix, s };
      p.segments.splice(ix, 1);
      if (state.segment === s.key) state.segment = p.segments[Math.min(ix, p.segments.length - 1)].key;
    } else if (d.remove && s) {
      s.ids = s.ids.filter((id) => id !== d.remove);
    } else return;
    persist();
    paintMix();
  });
  window.addEventListener("hashchange", route);
  route();
})();
