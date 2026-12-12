// Standalone ZIP32 writer. Store entries as-is so this also works via file://.
(() => {
  "use strict";
  const enc = new TextEncoder();
  const maxBytes = 256 * 1024 * 1024;
  const crcTable = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let bit = 0; bit < 8; bit++) c = (c >>> 1) ^ ((c & 1) ? 0xedb88320 : 0);
    crcTable[i] = c;
  }
  function crc32(bytes) {
    let crc = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) crc = (crc >>> 8) ^ crcTable[(crc ^ bytes[i]) & 255];
    return (crc ^ 0xffffffff) >>> 0;
  }

  function checkedName(name, paths, dirs) {
    if (typeof name !== "string" || !name || name.length > 512 || /[\uD800-\uDFFF]/u.test(name)) {
      throw new TypeError("压缩包文件名无效或过长。");
    }
    // Validate Windows-equivalent names too. Preserve the supplied UTF-8 bytes.
    const parts = name.split("/");
    const keys = parts.map(p => p.normalize("NFKC").toLowerCase());
    if (parts.length > 2 || keys.some((key, i) =>
      !key || key === "." || key === ".." || key !== key.trim() || key.endsWith(".") ||
      /[<>:"/\\|?*\x00-\x1f\x7f-\x9f]/.test(key) ||
      /^(?:con|prn|aux|nul|com[1-9]|lpt[1-9]) *(?:\.|$)/.test(key) ||
      enc.encode(parts[i]).length > 255
    )) throw new TypeError("请使用安全的文件名，最多允许一级相对目录。");
    const path = keys.join("/");
    if (paths.has(path) || dirs.has(path) || (keys.length === 2 && paths.has(keys[0]))) {
      throw new TypeError("压缩包中有重复路径或同名文件与目录。");
    }
    paths.add(path);
    if (keys.length === 2) dirs.add(keys[0]);
    return enc.encode(name);
  }

  window.packWorkshop = function packWorkshop(files) {
    if (!Array.isArray(files) || files.length < 1 || files.length > 1024) {
      throw new RangeError("请选择 1 至 1024 个文件打包。");
    }
    const now = new Date();
    const time = (now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1);
    const date = ((Math.max(1980, Math.min(2107, now.getFullYear())) - 1980) << 9) |
      ((now.getMonth() + 1) << 5) | now.getDate();
    const local = [], central = [], paths = new Set(), dirs = new Set();
    let offset = 0, centralSize = 0;
    const checkSize = n => {
      if (offset + centralSize + n + 22 > maxBytes) {
        throw new RangeError("组合下载上限为 256 MiB，请分批下载。");
      }
    };
    for (const {name, data} of files) {
      const path = checkedName(name, paths, dirs);
      if (typeof data !== "string" && !(data instanceof Uint8Array)) {
        throw new TypeError("文件内容须为字符串或 Uint8Array。");
      }
      const overhead = 30 + 46 + 2 * path.length;
      checkSize(data.length + overhead);
      const bytes = typeof data === "string" ? enc.encode(data) : data;
      checkSize(bytes.byteLength + overhead);

      const header = new Uint8Array(30 + path.length);
      const h = new DataView(header.buffer);
      h.setUint32(0, 0x04034b50, true);
      h.setUint16(4, 20, true);
      h.setUint16(6, 0x0800, true); // UTF-8. Method and extra field length remain zero.
      h.setUint16(10, time, true);
      h.setUint16(12, date, true);
      h.setUint32(14, crc32(bytes), true);
      h.setUint32(18, bytes.byteLength, true);
      h.setUint32(22, bytes.byteLength, true);
      h.setUint16(26, path.length, true);
      header.set(path, 30);
      local.push(header, bytes);

      const entry = new Uint8Array(46 + path.length);
      const c = new DataView(entry.buffer);
      c.setUint32(0, 0x02014b50, true);
      c.setUint16(4, 20, true);
      entry.set(header.subarray(4, 30), 6);
      c.setUint32(42, offset, true);
      entry.set(path, 46);
      central.push(entry);
      centralSize += entry.length;
      offset += header.length + bytes.byteLength;
    }
    const footer = new DataView(new ArrayBuffer(22));
    footer.setUint32(0, 0x06054b50, true);
    footer.setUint16(8, central.length, true);
    footer.setUint16(10, central.length, true);
    footer.setUint32(12, centralSize, true);
    footer.setUint32(16, offset, true);
    return new Blob([...local, ...central, footer], {type: "application/zip"});
  };
})();
