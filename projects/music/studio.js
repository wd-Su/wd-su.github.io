(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const tracks = window.TRACKS.filter(t => t.art);
  const video = $("video"), song = $("pickSong"), stage = $("monitor");
  const voice = $("voice"), bed = $("bed"), cycle = $("cycle"), start = $("start");
  const audition = $("audition");
  const music = new Audio();
  music.id = "studioAudio";
  music.hidden = true;
  music.preload = "auto";
  $("studio").append(music);

  let active = false, waiting = false, frame = 0;
  let picture = null, local = null, track = null;
  const seconds = n => String(Math.round(n * 100) / 100) + " 秒";
  const duration = () => Number.isFinite(video.duration) ? video.duration : Infinity;
  const offset = () => Math.min(duration(), Math.max(0, start.valueAsNumber || 0));
  const audioLength = () => track?.seconds || music.duration;
  const notify = msg => window.toast(msg);

  // The video is the only clock. Recalculate the position even after a backward
  // seek or a change of song. Native audio looping handles the short wrap itself.
  function sync(force = false) {
    if (!active || !track || music.error) {
      music.pause();
      return;
    }
    const elapsed = video.currentTime - offset();
    const length = audioLength();
    const known = Number.isFinite(length) && length > 0;
    const expired = known && !cycle.checked && elapsed >= length;
    const target = Math.max(0, known && cycle.checked ? elapsed % length : elapsed);
    const playing = picture && !video.paused && !video.ended && !video.seeking && !waiting;
    const audible = playing && elapsed >= 0 && !expired;
    if (!audible) music.pause();
    if (music.playbackRate !== video.playbackRate) music.playbackRate = video.playbackRate;
    if (music.readyState && known) {
      const position = Math.min(target, length);
      const diff = Math.abs(music.currentTime - position);
      const drift = cycle.checked ? Math.min(diff, Math.abs(length - diff)) : diff;
      // Let a native seek finish before correcting normal playback drift.
      if (force ? diff > .015 : !music.seeking && drift > .12) music.currentTime = position;
    }
    if (audible && music.paused && !music.ended) {
      const requested = track;
      music.play().catch(err => {
        if (err.name === "AbortError" || !active || track !== requested || music.error) return;
        video.pause();
        notify("配乐没有启动，请点「一起播放」重试或更换音乐。");
      });
    }
  }

  function tick() {
    frame = 0;
    if (!active || video.paused || video.ended) return;
    sync();
    frame = requestAnimationFrame(tick);
  }

  function updatePlayback() {
    const running = !video.paused && !video.ended;
    audition.textContent = running ? "暂停" : (video.ended ? "重新播放" : "一起播放");
    cancelAnimationFrame(frame);
    sync(true);
    if (active && running) frame = requestAnimationFrame(tick);
  }

  for (const event of ["play", "playing", "pause", "ended", "seeked"]) {
    video.addEventListener(event, () => {
      waiting = false;
      updatePlayback();
    });
  }
  video.addEventListener("waiting", () => { waiting = true; music.pause(); });
  video.addEventListener("seeking", () => music.pause());
  video.addEventListener("timeupdate", () => sync());
  video.addEventListener("ratechange", () => sync(true));
  music.addEventListener("loadedmetadata", () => sync(true));
  music.addEventListener("canplay", () => sync());
  music.addEventListener("error", () => {
    $("songNote").textContent = "无法读取配乐，请换一首或导入浏览器支持的 MP3、WAV 文件。";
    if (active) notify("配乐加载失败，请更换曲目。");
  });
  audition.addEventListener("click", () => {
    if (!video.paused && !video.ended) return video.pause();
    if (video.ended) video.currentTime = 0;
    video.play().catch(err => {
      if (err.name !== "AbortError") notify("视频无法播放，请尝试 H.264 编码的 MP4 或 WebM。");
    });
  });

  function volumeLabel(slider) {
    const value = slider.value + "%";
    slider.nextElementSibling.value = value;
    slider.setAttribute("aria-valuetext", value);
  }
  voice.addEventListener("input", () => {
    video.muted = false;
    video.volume = voice.valueAsNumber / 100;
    volumeLabel(voice);
  });
  video.addEventListener("volumechange", () => {
    voice.value = video.muted ? 0 : Math.round(video.volume * 100);
    volumeLabel(voice);
  });
  bed.addEventListener("input", () => {
    music.volume = bed.valueAsNumber / 100;
    volumeLabel(bed);
  });
  video.volume = voice.valueAsNumber / 100;
  music.volume = bed.valueAsNumber / 100;
  volumeLabel(voice);
  volumeLabel(bed);
  cycle.addEventListener("change", () => {
    music.loop = cycle.checked;
    sync(true);
  });
  start.addEventListener("input", () => sync(true));
  start.addEventListener("change", () => {
    if (start.valueAsNumber > duration()) notify("入乐时间超出视频长度，已移到片尾。");
    start.value = offset();
    sync(true);
  });

  function selectTrack(next) {
    if (!next || next === track) return;
    music.pause();
    track = next;
    song.value = track.id;
    $("songNote").textContent = track === local
      ? "本地音乐 · 仅本页可用。发布前请核对使用许可。"
      : [track.bpm + " BPM", seconds(track.seconds), track.tip].join(" · ");
    music.loop = cycle.checked = track.loop;
    music.src = track.url;
    music.load();
    sync(true);
  }
  tracks.forEach(t => song.add(new Option(t.title + " · " + t.style, t.id)));
  song.addEventListener("change", () => {
    selectTrack(tracks.find(t => t.id === song.value) || local);
  });

  // Keep a single local music option so that A/B comparisons do not require
  // selecting the file again. Blob URLs never enter the index or clipboard.
  function importFile(file, type) {
    if (!file) return;
    const audio = file.type.startsWith("audio/") ||
      /\.(mp3|wav|flac|m4a|aac|ogg|opus|weba)$/i.test(file.name);
    const movie = file.type.startsWith("video/") ||
      /\.(mp4|webm|m4v|mov|mkv|ogv|avi)$/i.test(file.name);
    if (!file.size || (type === "audio" ? !audio : type === "video" ? !movie : !movie && !audio)) {
      notify("请选取可播放的" + (type === "audio" ? "音频" : type === "video" ? "视频" : "视频或音频") + "文件。");
      return;
    }
    const url = URL.createObjectURL(file);
    if (type === "audio" || (!type && audio)) {
      const old = local;
      if (old) song.remove(tracks.length);
      local = {id: "local-file", title: file.name, url, loop: true};
      song.add(new Option("本地 · " + file.name, local.id));
      selectTrack(local);
      if (old) URL.revokeObjectURL(old.url);
      return;
    }
    const old = picture;
    video.pause();
    music.pause();
    waiting = false;
    picture = {name: file.name, url};
    audition.disabled = true;
    $("drop").hidden = true;
    video.hidden = false;
    $("replace").hidden = false;
    $("filename").textContent = file.name;
    video.src = url;
    video.load();
    if (old) URL.revokeObjectURL(old.url);
  }
  video.addEventListener("loadedmetadata", () => {
    if (!picture) return;
    $("filename").textContent = picture.name +
      (Number.isFinite(video.duration) ? " · " + seconds(video.duration) : "");
    start.value = start.valueAsNumber >= duration() ? 0 : offset();
    audition.disabled = false;
    updatePlayback();
  });
  video.addEventListener("error", () => {
    if (!picture) return;
    music.pause();
    URL.revokeObjectURL(picture.url);
    picture = null;
    audition.disabled = true;
    video.hidden = true;
    $("replace").hidden = true;
    $("drop").hidden = false;
    $("filename").textContent = "无法播放此视频，请尝试 H.264 编码的 MP4 或 WebM。";
  });
  for (const id of ["videoInput", "newVideo", "musicInput"]) {
    $(id).addEventListener("change", e => {
      importFile(e.target.files[0], id === "musicInput" ? "audio" : "video");
      e.target.value = "";
    });
  }
  stage.addEventListener("dragover", e => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "copy";
    stage.classList.add("dragover");
  });
  stage.addEventListener("dragleave", e => {
    if (!stage.contains(e.relatedTarget)) stage.classList.remove("dragover");
  });
  stage.addEventListener("drop", e => {
    e.preventDefault();
    stage.classList.remove("dragover");
    for (const file of e.dataTransfer.files) importFile(file);
  });

  $("cue").addEventListener("click", async () => {
    if (!track) return;
    const begin = offset(), length = audioLength();
    const lines = [
      "声景选集 · 对画记录",
      picture ? "视频　" + picture.name : "视频　尚未选择",
      "配乐　" + track.title + (Number.isFinite(length) ? " · " + seconds(length) : ""),
      "入乐　" + seconds(begin) + (cycle.checked ? " · 循环" : " · 单次"),
      "原声　" + voice.value + "%　配乐　" + bed.value + "%（播放器线性音量）"
    ];
    if (picture) lines.push("试听位置　" + seconds(video.currentTime) + " · " + video.playbackRate + "×");
    if (track === local) lines.push("本地导入，待核对使用许可");
    else {
      lines.push(track.credit, track.bpm + " BPM · " + track.key + " · " + track.meter);
      const marks = track.cuts.map(t => t + begin).filter(t => t < duration());
      if (marks.length) lines.push("首遍画面剪辑点　" + marks.map(seconds).join(" / "));
      lines.push("原曲提示　" + track.tip);
    }
    await window.copyText(lines.join("\n"));
  });

  function enter(id) {
    active = true;
    selectTrack(tracks.find(t => t.id === id) || track || tracks[0]);
    updatePlayback();
  }
  function leave() {
    active = false;
    cancelAnimationFrame(frame);
    video.pause();
    music.pause();
  }
  window.studio = {enter, leave};
  if (!$("studio").hidden) enter();
  window.addEventListener("pagehide", () => {
    video.pause();
    music.pause();
  });
})();
