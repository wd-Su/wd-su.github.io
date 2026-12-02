"use strict";
(() => {
  const mounted = new WeakMap();
  const sheetID = "filmatlas-storyboard-styles";

  function element(tag, className, content) {
    const item = document.createElement(tag);
    if (className) item.className = className;
    if (content !== undefined) item.textContent = content;
    return item;
  }

  function installStyles() {
    if (document.getElementById(sheetID)) return;
    const sheet = element("style");
    sheet.id = sheetID;
    sheet.textContent = `
      .sb-player {min-width:0; overflow-wrap:anywhere}
      .sb-player .sb-controls {display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 8px}
      .sb-player .sb-time {margin-left:auto;font:600 14px/1.5 monospace;color:var(--green)}
      .sb-player .sb-progress {width:100%;margin:3px 0;padding:0;accent-color:var(--green);display:block;cursor:pointer}
      .sb-player .sb-strip {display:flex;gap:2px;margin:6px 0 16px;height:5px}
      .sb-player .sb-strip i {min-width:0;background:var(--line)}
      .sb-player .sb-strip i.sb-current {background:var(--green)}
      .sb-player .sb-choose {display:flex;gap:7px;align-items:center;flex-wrap:wrap;font-size:14px;color:var(--soft);margin:0 0 18px}
      .sb-player .sb-choose select {max-width:100%;min-width:0}
      .sb-player .sb-stage {border-top:1px solid var(--line);padding-top:16px;display:grid;gap:8px}
      .sb-player .sb-stage h2 {font:700 clamp(23px,2.3vw,32px)/1.35 var(--serif);letter-spacing:-.035em}
      .sb-player .sb-note {white-space:pre-wrap;color:var(--ink);max-width:72ch}
      .sb-player .sb-techniques {display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,265px),1fr));gap:12px;margin-top:5px}
      .sb-player figure {min-width:0;margin:0;background:var(--ivory);border:1px solid var(--line)}
      .sb-player figcaption {padding:7px 10px;font-size:14px;line-height:1.5}
      .sb-player figcaption small {display:block;color:var(--soft)}
      .sb-player canvas {display:block;width:100%;height:auto}
      @media(max-width:440px) {.sb-player .sb-choose select {width:100%}.sb-player .sb-time {font-size:12px}}
    `;
    document.head.append(sheet);
  }

  function timecode(seconds) {
    const time = Math.floor(seconds);
    return String(Math.floor(time / 60)).padStart(2, "0") + ":" + String(time % 60).padStart(2, "0");
  }

  window.mountStoryboard = function mountStoryboard(container, plan, byID) {
    mounted.get(container)?.stop();
    container.replaceChildren();
    installStyles();
    const root = element("div", "sb-player");
    container.append(root);
    let total = 0;
    const segments = (plan?.segments || []).map((seg, i) => {
      const seconds = Number(seg.seconds);
      const duration = Number.isFinite(seconds) && seconds > 0 ? seconds : 1;
      const start = total;
      total += duration;
      return {
        start, end:total, duration,
        title: String(seg.title || "段落 " + (i + 1)),
        note: String(seg.note || ""),
        cards: (Array.isArray(seg.ids) ? seg.ids : []).map(id => byID.get(id)).filter(Boolean)
      };
    });
    if (!segments.length) {
      root.append(element("p", "empty", "当前分镜还没有段落。"));
      return {stop() {}};
    }

    const controls = element("div", "sb-controls");
    const toggle = element("button", "primary", "▶ 播放");
    const restart = element("button", "secondary", "从头重播");
    toggle.type = restart.type = "button";
    const time = element("span", "sb-time");
    time.setAttribute("aria-label", "已播放时间与总时长");
    controls.append(toggle, restart, time);

    const range = element("input", "sb-progress");
    range.type = "range";
    range.min = "0";
    range.max = String(total);
    range.step = "0.1";
    range.setAttribute("aria-label", "分镜播放进度");

    const strip = element("div", "sb-strip");
    strip.setAttribute("aria-hidden", "true");
    const chooser = element("label", "sb-choose", "跳到段落");
    const menu = element("select");
    chooser.append(menu);
    for (const [i, seg] of segments.entries()) {
      const bar = element("i");
      bar.style.flex = seg.duration + " 1 0%";
      strip.append(bar);
      const item = element("option", "", (i + 1) + ". " + seg.title + "　" + timecode(seg.start));
      item.value = String(i);
      menu.append(item);
    }

    const stage = element("section", "sb-stage");
    const segmentTime = element("div", "timecode");
    const title = element("h2");
    title.setAttribute("aria-live", "polite");
    const notes = element("p", "sb-note");
    const diagrams = element("div", "sb-techniques");
    stage.append(segmentTime, title, notes, diagrams);
    root.append(controls, range, strip, chooser, stage);

    let active = -1;
    let position = 0;
    let startedAt = 0;
    let playing = false;
    let frame = 0;
    let lastTenth = -1;
    let motion = [];
    let lastMotionFrame = -1;
    const listeners = new AbortController();

    function showSegment(i) {
      strip.children[active]?.classList.remove("sb-current");
      active = i;
      strip.children[i].classList.add("sb-current");
      menu.value = String(i);
      const seg = segments[i];
      segmentTime.textContent = "第 " + (i + 1) + " / " + segments.length + " 段　" +
        timecode(seg.start) + " – " + timecode(seg.end) + "　" + seg.duration + " 秒";
      title.textContent = seg.title;
      notes.textContent = seg.note;
      notes.hidden = !seg.note;
      diagrams.replaceChildren();
      motion = [];
      lastMotionFrame = -1;
      if (!seg.cards.length) {
        diagrams.append(element("p", "muted", "此段尚未添加技法。"));
        return;
      }
      for (const card of seg.cards) {
        const figure = element("figure");
        const canvas = element("canvas");
        const id = card.demo || card.id;
        const animated = card.category === "镜头设计" && Object.hasOwn(FilmLab.experiments, id);
        canvas.width = animated ? 800 : 640;
        canvas.height = animated ? 330 : 184;
        canvas.setAttribute("role", "img");
        canvas.setAttribute("aria-label", card.name + "，" + card.summary);
        if (animated) motion.push({ ctx: canvas.getContext("2d"), id });
        else window.drawTechnique(canvas, card);
        const caption = element("figcaption", "", card.name);
        caption.append(element("small", "", animated ? "镜头设计 · 动态示意" : card.category));
        figure.append(canvas, caption);
        diagrams.append(figure);
      }
    }

    function update(nextPosition) {
      position = Math.max(0, Math.min(total, nextPosition));
      let i = active;
      if (i < 0 || position < segments[i].start || (position >= segments[i].end && i < segments.length - 1)) {
        i = segments.findIndex(seg => position < seg.end);
        if (i < 0) i = segments.length - 1;
      }
      if (i !== active) showSegment(i);
      // Stretch each silent technique example to the duration chosen for this segment.
      const elapsed = position - segments[i].start;
      const motionFrame = Math.floor(elapsed * 24);
      if (motion.length && motionFrame !== lastMotionFrame) {
        const demoTime = 6 * elapsed / segments[i].duration;
        for (const {ctx, id} of motion) {
          ctx.clearRect(0, 0, 800, 330);
          FilmLab.drawFrame(ctx, id, demoTime, true);
        }
        lastMotionFrame = motionFrame;
      }
      const tenth = Math.floor(position * 10);
      if (tenth === lastTenth) return;
      lastTenth = tenth;
      range.value = String(tenth / 10);
      const display = timecode(position) + " / " + timecode(total);
      range.setAttribute("aria-valuetext", display);
      time.textContent = display;
    }

    function pause() {
      cancelAnimationFrame(frame);
      playing = false;
      toggle.textContent = position >= total ? "▶ 重播" : "▶ 播放";
      toggle.setAttribute("aria-pressed", "false");
    }
    function tick(now) {
      update((now - startedAt) / 1000);
      if (position >= total) pause();
      else frame = requestAnimationFrame(tick);
    }
    function play() {
      if (playing) return;
      if (position >= total) update(0);
      playing = true;
      startedAt = performance.now() - position * 1000;
      toggle.textContent = "暂停";
      toggle.setAttribute("aria-pressed", "true");
      frame = requestAnimationFrame(tick);
    }
    function seek(seconds) {
      update(seconds);
      if (position >= total || !playing) pause();
      else startedAt = performance.now() - position * 1000;
    }
    toggle.addEventListener("click", () => {
      if (playing) {
        update((performance.now() - startedAt) / 1000);
        pause();
      } else play();
    }, {signal:listeners.signal});
    restart.addEventListener("click", () => { seek(0); play(); }, {signal:listeners.signal});
    range.addEventListener("input", () => seek(Number(range.value)), {signal:listeners.signal});
    menu.addEventListener("change", () => seek(segments[Number(menu.value)].start), {signal:listeners.signal});
    update(0);
    pause();
    const controller = {stop() {
      pause();
      listeners.abort();
      if (mounted.get(container) === controller) mounted.delete(container);
    }};
    mounted.set(container, controller);
    return controller;
  };
})();
