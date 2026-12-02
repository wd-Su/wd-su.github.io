"""重建镜间手册的分类目录、技法与组合单页。可从任意工作目录运行。

使用 Python 3.9+，安装依赖：python -m pip install playwright。
脚本优先使用系统 Chrome，也支持 python -m playwright install chromium 安装的浏览器。
数据来自各分类的 cards.js 和组合方案/recipes.js。新增技法的专属图在馆藏资源/diagrams.js 登记。
"""

from html import escape, unescape
import os
from pathlib import Path
import re
from tempfile import NamedTemporaryFile
from unicodedata import normalize
from urllib.parse import quote, urlsplit

from playwright.sync_api import Error as PlaywrightError, sync_playwright


FILM_ROOT = Path(__file__).resolve().parents[1] / "projects" / "film"
GENERATOR_MARK = '<meta name="generator" content="jingjian-film-pages">'
RECIPE_SECTION = "组合方案"

DESCRIPTIONS = {
    "镜头设计": "挑选景别、机位、焦点和摄影机运动，让观众知道该看哪里。",
    "剪辑设计": "比较动作、时间和空间的连接方式，找到适合这一段的剪点。",
    "叙事结构": "安排观众何时知道一件事，试出同一事件的不同讲法。",
    "动画表演": "从预备动作、重心和逐帧位移入手，让角色的想法变得可见。",
    "声音与音乐": "安排声音进入、退出与重复的时刻，决定画面内外听起来有多远。",
    "光色与美术": "用明暗、冷暖、轮廓和画框分配注意力。",
    "纪实与教学": "通过方位、时间、参照物和来源，让观众自己看清动作和证据。",
    "组合方案": "按观看效果挑一套分镜，试拍后替换其中一项手法，比较两版的差别。",
}

SECTIONS = tuple(DESCRIPTIONS)
CATEGORIES = tuple(name for name in SECTIONS if name != RECIPE_SECTION)
SCENE_SCRIPTS = {
    "镜头设计": ("camera-space.js", "camera-stage.js"),
    "剪辑设计": ("edit-scenes.js",),
    "叙事结构": ("story-scenes.js",),
    "动画表演": ("acting-scenes.js",),
    "声音与音乐": ("sound-scenes.js",),
    "光色与美术": ("light-scenes.js",),
    "纪实与教学": ("documentary-scenes.js",),
}


def filename(name):
    if not isinstance(name, str) or not name.strip() or any(ord(c) < 32 for c in name):
        raise ValueError(f"无效页面名称 {name!r}")
    stem = (
        name.translate(str.maketrans('<>:"/\\|?*', "＜＞：＂／＼｜？＊"))
        .strip()
        .rstrip(". ")
    )
    if (
        not stem
        or stem.casefold() == "index"
        or re.fullmatch(
            r"(?:con|prn|aux|nul|com[1-9¹²³]|lpt[1-9¹²³])", stem.split(".")[0], re.I
        )
    ):
        raise ValueError(f"名称不能用于独立页面 {name!r}")
    return stem + ".html"


def checked_path(path):
    # resolve() also detects directory junctions on Windows.
    if path.is_symlink() or path.resolve() != path:
        raise ValueError(f"路径经链接指向其他位置：{path}")
    return path


def validate(groups):
    ids = set()
    for category, rows in groups.items():
        filenames = set()
        for row in rows:
            item_id = row["id"]
            if not isinstance(item_id, str) or not re.fullmatch(
                r"[a-z0-9]+(?:-[a-z0-9]+)*", item_id
            ):
                raise ValueError(f"{category} 中的编号无效：{item_id!r}")
            if item_id in ids:
                raise ValueError(f"条目编号重复：{item_id}")
            ids.add(item_id)
            relative_name = normalize("NFC", filename(row["name"])).casefold()
            if relative_name in filenames:
                raise ValueError(f"{category} 中的文件名冲突：{row['name']}")
            filenames.add(relative_name)
            if category != RECIPE_SECTION:
                if row["category"] != category:
                    raise ValueError(
                        f"{item_id} 的分类与数据文件 {category}/cards.js 不一致"
                    )
                src = urlsplit(row["source"]["url"])
                if src.scheme not in {"http", "https"} or not src.hostname:
                    raise ValueError(f"{item_id} 的来源网址无效")
    cards = {c["id"]: c for cat in CATEGORIES for c in groups[cat]}
    for r in groups[RECIPE_SECTION]:
        for seg in r["segments"]:
            if type(seg["seconds"]) is not int or seg["seconds"] <= 0:
                raise ValueError(f"{r['id']} 的段落时长须为正整数")
            for item_id in seg["ids"]:
                if item_id not in cards:
                    raise ValueError(f"{r['id']} 引用了不存在的技法 {item_id}")
    return cards


def open_browser(playwright):
    try:
        return playwright.chromium.launch(channel="chrome")
    except PlaywrightError:
        try:
            return playwright.chromium.launch()
        except PlaywrightError as error:
            raise RuntimeError(
                "无法启动 Chrome 或 Chromium。请执行 python -m playwright install chromium。"
            ) from error


def read_data(page, path, variable):
    # Each category registers its own records using the same script as the live site.
    script = checked_path(path).read_text(encoding="utf-8-sig")
    rows = page.evaluate(
        """([script, name]) => {
        delete window[name];
        (0, eval)(script);
        if (!Array.isArray(window[name])) throw Error(name + ' 未注册为数组');
        return window[name];
    }""",
        [script, variable],
    )
    return rows


def catalog(root):
    with sync_playwright() as playwright:
        browser = open_browser(playwright)
        try:
            page = browser.new_page()
            groups = {
                cat: read_data(page, root / cat / "cards.js", "VIDEO_CARDS")
                for cat in CATEGORIES
            }
            groups[RECIPE_SECTION] = read_data(
                page, root / RECIPE_SECTION / "recipes.js", "VIDEO_RECIPES"
            )
            cards = validate(groups)
            diagrams = checked_path(root / "馆藏资源" / "diagrams.js")
            page.add_script_tag(path=str(diagrams))
            artwork = page.evaluate(
                """cards => {
                const pictures = {};
                for (const card of cards) {
                    const canvas = document.createElement('canvas');
                    canvas.width = 800; canvas.height = 230;
                    if (window.drawTechnique(canvas, card)) {
                        pictures[card.id] = canvas.toDataURL('image/webp', 0.93);
                    }
                }
                return pictures;
            }""",
                list(cards.values()),
            )
        finally:
            browser.close()
    return groups, cards, artwork


def filehref(name):
    return quote(filename(name), safe="")


def catlink(name):
    return "../" + quote(name, safe="") + "/index.html"


def mainroute(cat):
    return (
        "../index.html#recipes"
        if cat == "组合方案"
        else "../index.html#library/" + quote(cat)
    )


def link(href, label, cls="source-link"):
    return (
        '<a class="'
        + cls
        + '" href="'
        + escape(href, quote=True)
        + '">'
        + escape(label)
        + "</a>"
    )


def section(title, body):
    return '<section class="block"><h2>' + escape(title) + "</h2>" + body + "</section>"


def tags(values):
    return "".join('<span class="tag">' + escape(v) + "</span>" for v in values)


def paras(text):
    return "<p>" + escape(text) + "</p>"


def duration(r):
    return sum(s["seconds"] for s in r["segments"])


def stamp(n):
    return f"{n//60:02}:{n%60:02}"


def shell(title, cat, main, foot, scripts=()):
    script_tags = "".join(
        f'<script defer src="../馆藏资源/{name}"></script>\n' for name in scripts
    )
    return f"""<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
{GENERATOR_MARK}
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{escape(title)} · 镜间手册</title>
<link rel="icon" href="data:,">
<link rel="stylesheet" href="../馆藏资源/style.css">
<style>
body{{overflow-wrap:anywhere}}.paper{{width:min(1120px,calc(100% - 32px));margin:auto}}.actions,.chips{{margin-block:12px}}.plate{{display:block;width:100%;height:auto}}.thumb .plate{{aspect-ratio:80/23}}.current-section{{font-weight:700;color:var(--ink)}}.more-links{{display:flex;flex-wrap:wrap;gap:6px 16px}}.more-links .source-link{{display:inline-block}}.source-link{{overflow-wrap:anywhere}}.segment + .segment{{margin-top:10px}}.segment .chips{{margin-bottom:0}}.timeline h3{{margin-bottom:6px}}.timeline .timecode{{margin-right:.75em}}.card-body h2{{font:700 21px/1.45 var(--serif);margin:4px 0}}.static-footer{{justify-content:space-between;align-items:flex-start}}.static-footer a:last-child{{margin-left:0}}.recipe-list{{margin-top:14px}}.block,.segment{{break-inside:avoid}}@media print{{header,footer,.actions,.skip{{display:none}}main{{padding:0}}.wrap,.paper{{width:100%}}.two-col{{display:block}}.plate{{max-width:14cm}}}}
</style>
{script_tags}</head>
<body>
<a class="skip" href="#content">跳至内容</a>
<header><div class="top paper"><a class="brand" href="../index.html"><i class="logo" aria-hidden="true"></i><strong>镜间手册</strong></a>
<nav aria-label="页面导航"><a href="../index.html">首页</a><a href="index.html">{escape(cat)}目录</a><a href="{mainroute(cat)}">互动分类</a></nav></div></header>
<main id="content" class="paper">{main}</main>
<footer class="paper static-footer">{foot}</footer>
</body></html>
"""


def siblings(group, index):
    before = group[index - 1] if index > 0 else None
    after = group[index + 1] if index + 1 < len(group) else None
    return (
        (link(filehref(before["name"]), "← " + before["name"]) if before else "")
        + link("index.html", "返回目录")
        + (link(filehref(after["name"]), after["name"] + " →") if after else "")
    )


def art(card, artwork, decorative=False):
    if card["id"] not in artwork:
        return ""
    alt = (
        ""
        if decorative
        else card["name"] + "示意。分镜次序：" + "、".join(card["beats"])
    )
    return (
        '<img class="plate" width="800" height="230" alt="'
        + escape(alt, quote=True)
        + '" src="'
        + artwork[card["id"]]
        + '">'
    )


def outlines(card):
    return (
        '<div class="beats">'
        + "".join(
            f'<div class="beat-cell"><small>{i:02}</small>{escape(b)}</div>'
            for i, b in enumerate(card["beats"], 1)
        )
        + "</div>"
    )


def static_related(card, recipes):
    related = [r for r in recipes if any(card["id"] in s["ids"] for s in r["segments"])]
    if not related:
        return ""
    links = "".join(
        "<p>" + link("../组合方案/" + filehref(r["name"]), r["name"]) + "</p>"
        for r in related
    )
    return section("用了这项技法的组合", links)


def card_page(c, group, i, artwork, recipes):
    demo_id = escape(c.get("demo") or c["id"], quote=True)
    scripts = (*SCENE_SCRIPTS[c["category"]], "lab.js")
    left = (
        '<section class="block" hidden><h2>A/B 动画对照</h2>'
        f'<div data-technique-demo="{demo_id}"></div></section>'
    )
    left += section("分镜练习", art(c, artwork) + outlines(c) + paras(c["example"]))
    left += static_related(c, recipes)
    right = section(
        "动手试一次",
        "<ol>" + "".join("<li>" + escape(s) + "</li>" for s in c["steps"]) + "</ol>",
    )
    right += section("常见失效", paras(c["pitfall"]))
    src = c["source"]
    right += section(
        "带着问题看来源",
        paras(src["watch"]) + "<p>" + link(src["url"], src["title"] + " ↗") + "</p>",
    )
    top = f'<div class="detail-top"><div class="meta">{escape(c["category"])} · {escape(" / ".join(c["effects"]))}</div><h1 class="detail-title">{escape(c["name"])}</h1><div class="alias">{escape(c["alias"])}</div><p class="detail-lead">{escape(c["summary"])}</p>{tags(c["genres"])}<div class="actions">{link("../index.html#card/"+c["id"],"进入互动卡片 →","primary")} {link("index.html","返回本类目录","secondary")}</div></div>'
    return shell(
        c["name"],
        c["category"],
        top
        + '<div class="two-col detail-layout"><div>'
        + left
        + "</div><div>"
        + right
        + "</div></div>",
        siblings(group, i),
        scripts=scripts,
    )


def recipe_page(r, group, i, items):
    n = 0
    segments = []
    for seg in r["segments"]:
        begin = n
        n += seg["seconds"]
        refs = "".join(
            link(
                "../" + quote(items[k]["category"]) + "/" + filehref(items[k]["name"]),
                items[k]["name"],
            )
            for k in seg["ids"]
        )
        segments.append(
            f'<section class="segment"><h3><span class="timecode">{stamp(begin)}–{stamp(n)}</span>{escape(seg["title"])}</h3>{paras(seg["note"])}<div class="chips more-links">{refs}</div></section>'
        )
    useful = {}
    for s in r["segments"]:
        for cid in s["ids"]:
            c = items[cid]
            src = c["source"]
            if src["url"] not in useful:
                useful[src["url"]] = (c["name"], src)
    sources = "".join(
        "<li><strong>"
        + escape(name)
        + "</strong>　"
        + escape(src["watch"])
        + " "
        + link(src["url"], src["title"] + " ↗")
        + "</li>"
        for name, src in useful.values()
    )
    top = f'<div class="detail-top"><div class="meta">组合方案 · {escape(r["genre"])} · {duration(r)} 秒 · {len(r["segments"])} 段</div><h1 class="detail-title">{escape(r["name"])}</h1><p class="detail-lead">{escape(r["intent"])}</p><div class="actions">{link("../index.html#recipe/"+r["id"],"进入互动方案 →","primary")} {link("index.html","返回本类目录","secondary")}</div></div>'
    left = section(
        "分段时间线", '<div class="timeline">' + "".join(segments) + "</div>"
    )
    remaining = (
        section("换一个手法试试", paras(r["swap"]))
        + '<details class="block"><summary>相关技法的观察来源（'
        + str(len(useful))
        + "）</summary><ul>"
        + sources
        + "</ul></details>"
    )
    # Keep the material list before the timeline in the source and mobile reading order.
    preparation = section("准备素材", paras(r["premise"]))
    style = "<style>.recipe-reading{display:grid;grid-template-columns:1.3fr 1fr;gap:0 clamp(20px,4vw,52px);align-items:start;margin-top:27px}.recipe-start{grid-column:2;grid-row:1}.recipe-shots{grid-column:1;grid-row:1 / span 2}.recipe-notes{grid-column:2;grid-row:2;align-self:start}@media(max-width:690px){.recipe-reading{display:block}}</style>"
    layout = (
        '<div class="recipe-reading"><div class="recipe-start">'
        + preparation
        + '</div><div class="recipe-shots">'
        + left
        + '</div><div class="recipe-notes">'
        + remaining
        + "</div></div>"
    )
    return shell(r["name"], "组合方案", top + layout, siblings(group, i)).replace(
        "</head>", style + "</head>"
    )


def category_page(cat, group, artwork):
    is_recipe = cat == "组合方案"
    unit = "套" if is_recipe else "项"
    top = f'<div class="page-title"><div class="meta">{len(group)} {unit}</div><h1>{escape(cat)}</h1><p>{DESCRIPTIONS[cat]}</p></div>'
    top += (
        '<div class="actions">'
        + link(mainroute(cat), "进入互动分类 →", "primary")
        + "</div>"
    )
    shelf = []
    for v in group:
        fh = filehref(v["name"])
        meta = (
            (v["genre"] + " · " + str(duration(v)) + " 秒")
            if is_recipe
            else " / ".join(v["effects"])
        )
        pic = (
            ""
            if is_recipe or v["id"] not in artwork
            else '<a aria-hidden="true" tabindex="-1" class="thumb" href="'
            + fh
            + '">'
            + art(v, artwork, True)
            + "</a>"
        )
        shelf.append(
            '<article class="card">'
            + pic
            + '<div class="card-body"><div class="meta">'
            + escape(meta)
            + "</div><h2>"
            + link(fh, v["name"])
            + "</h2>"
            + paras(v["intent"] if is_recipe else v["summary"])
            + "</div></article>"
        )
    sections = "".join(
        (
            f'<span class="current-section" aria-current="page">{escape(key)}</span>'
            if key == cat
            else link(catlink(key), key)
        )
        for key in SECTIONS
    )
    foot = (
        '<div class="more-links">'
        + sections
        + "</div>"
        + link("../index.html", "返回首页")
    )
    return shell(cat, cat, top + '<div class="grid">' + "".join(shelf) + "</div>", foot)


def generated_html(path, html):
    if GENERATOR_MARK in html.partition("</head>")[0]:
        return True
    # Recognize the unmarked, original edition before its first rebuild.
    cat = path.parent.name
    title = re.search(r"<title>([^<]+) · 镜间手册</title>", html)
    if title is None:
        return False
    if not all(
        token in html
        for token in (
            '<link rel="stylesheet" href="../馆藏资源/style.css">',
            '<a class="skip" href="#content">跳至内容</a>',
            f'<a href="index.html">{escape(cat)}目录</a><a href="{mainroute(cat)}">互动分类</a>',
            '<main id="content" class="paper">',
            '<footer class="paper static-footer">',
        )
    ):
        return False
    name = unescape(title[1])
    if path.name == "index.html":
        return (
            name == cat
            and f'<span class="current-section" aria-current="page">{escape(cat)}</span>'
            in html
        )
    route = "#recipe/" if cat == RECIPE_SECTION else "#card/"
    return filename(name) == path.name and f'href="../index.html{route}' in html


def render_pages(root, groups, cards, artwork):
    pages = {}
    recipes = groups[RECIPE_SECTION]
    for cat, group in groups.items():
        directory = checked_path(root / cat)
        pages[directory / "index.html"] = category_page(cat, group, artwork)
        for i, item in enumerate(group):
            target = directory / filename(item["name"])
            pages[target] = (
                recipe_page(item, group, i, cards)
                if cat == RECIPE_SECTION
                else card_page(item, group, i, artwork, recipes)
            )
    return pages


def synchronize(root, pages):
    # Finish all collision/ownership checks before changing the first output.
    changed = {}
    stale = []
    for target, content in pages.items():
        checked_path(target)
        if target.is_file():
            previous = target.read_text(encoding="utf-8-sig")
            if not generated_html(target, previous):
                raise ValueError(f"已存在非生成页面，保留原文件并停止：{target}")
            # Adopt legacy pages when their content changes, without rewriting for the marker alone.
            if previous == content or previous == content.replace(GENERATOR_MARK + "\n", "", 1):
                continue
        elif target.exists():
            raise ValueError(f"目标位置不是文件：{target}")
        changed[target] = content
    for category in SECTIONS:
        for path in (root / category).glob("*.html"):
            if path in pages or path.is_symlink() or not path.is_file():
                continue
            html = path.read_text(encoding="utf-8-sig", errors="replace")
            if generated_html(path, html):
                stale.append(checked_path(path))
    for target, content in changed.items():
        with NamedTemporaryFile(dir=target.parent, delete=False, suffix=".tmp") as temp:
            stage = Path(temp.name)
        try:
            stage.write_bytes(content.encode("utf-8"))
            os.replace(stage, target)
        finally:
            stage.unlink(missing_ok=True)
    for path in stale:
        path.unlink()
    return len(changed), len(stale)


def main():
    root = checked_path(FILM_ROOT)
    groups, cards, artwork = catalog(root)
    pages = render_pages(root, groups, cards, artwork)
    changed, removed = synchronize(root, pages)
    missing = sorted(cards.keys() - artwork.keys())
    if missing:
        print(
            "以下技法暂用文字分镜，可在 diagrams.js 补充专属示意图："
            + "、".join(missing)
        )
    print(
        f"技法 {len(cards)} 项，组合 {len(groups[RECIPE_SECTION])} 套，共 {len(pages)} 页。"
        f"写入 {changed} 页，清理无对应条目的生成页 {removed} 页。"
    )


if __name__ == "__main__":
    main()
