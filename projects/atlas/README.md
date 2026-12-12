# 创作图谱

[打开首页](https://wd-su.github.io/) · [按任务选参考](https://wd-su.github.io/?route=route-2#map) · [浏览全部专题](https://wd-su.github.io/#topics) · [查看索引](https://wd-su.github.io/projects/atlas/catalog.json)

在[首页图谱](https://wd-su.github.io/#map)点击圆形节点，可逐级展开领域、专题、细类和资料。试着点「Word → 报告与论文 → 学术三线表」，再用详情面板打开原件。拖动节点可以调整布局，拖动空白处可平移。滚轮或双指缩放，点击「重置图谱」会恢复初始布局。拖动只影响当前浏览视图。

开启「任务连线」，虚线会标出一条任务路线中相邻的专题。搜索结果中的「定位」能直接展开通往目标的路径。点击结果标题则直接跳转。资料较多时，图谱每组显示十个节点，可在画布下方换组。

进入专题后，上半页用同一组素材试不同参数，下半页可以筛选分类、下载文件和摘录提示词。「我的选集」可以跨馆收集，置顶主要参考，写下借用范围，导出一份 Markdown 创作说明。选集保存在浏览器里。在网站点「打包选集 ZIP」可以下载选中资料的说明、源文件与附件。互动案例和外部资源以参考卡和来源链接收录。若只想借用样板的某些特征，可以在[样板组合](https://wd-su.github.io/projects/studio/#mix)逐项指定范围。

## 各馆可以试什么

| 领域 | 专题 | 试着动一个参数 |
| --- | --- | --- |
| 文稿与信息 | [纸页研究室](https://wd-su.github.io/projects/atlas/word/) | 切换三线表、网格、底纹、标题编号和行距，导出排版要求 |
| | [制表台](https://wd-su.github.io/projects/atlas/sheet/) | 增加十分钟拍摄时长，观察收工时间与预算 |
| | [提案放映厅](https://wd-su.github.io/projects/atlas/slides/) | 放映短片提案，调整分镜时长，导出讲稿 |
| | [文体切片](https://wd-su.github.io/projects/atlas/writing/) | 同题对读五种文体，换入自己的材料 |
| | [数据图解室](https://wd-su.github.io/projects/atlas/charts/) | 改图表数据，观察比例并导出 SVG 或 JSON |
| 视觉与空间 | [画风对照馆](https://wd-su.github.io/projects/atlas/art/) | 拖动分割线、放大笔触、取色、保存对照图 |
| | [立体标本室](https://wd-su.github.io/projects/atlas/model/) | 旋转灯塔，在材质、白模与网格间切换 |
| | [识别系统室](https://wd-su.github.io/projects/atlas/brand/) | 在三种应用场景中检查标志与配色 |
| | [布光暗房](https://wd-su.github.io/projects/atlas/photo/) | 移动光源，比较近似光照与布光图 |
| 影像与交互 | [镜间手册](https://wd-su.github.io/projects/atlas/film/) | 对照同一组素材的两种剪法 |
| | [形色档案](https://wd-su.github.io/projects/atlas/ui/) | 从排版、配色和布局进入原始方案 |
| | [运动实验台](https://wd-su.github.io/projects/atlas/motion/) | 同步对照四条运动轨迹，导出 CSS |
| 声音与节奏 | [节拍选曲台](https://wd-su.github.io/projects/atlas/music/) | 标记剪点、试听小节，或打开声景选集对画 |
| | [朗读节奏室](https://wd-su.github.io/projects/atlas/voice/) | 修改断句与停顿，导出 SRT |
| | [声响工作台](https://wd-su.github.io/projects/atlas/sfx/) | 敲击音垫，排一段八步节奏，导出 WAV |

演示中的文档试排、工作表计算与放映是网页交互样例。需要完整的可编辑文件时，请下载原件。摄影示范采用近似照明，立体模型用于视觉展示。音频来源和授权请分别核对[配乐指南](https://wd-su.github.io/projects/music/#guide)与曲目原页。

## 给能读取网页的 AI

> 读取 https://wd-su.github.io/projects/atlas/catalog.json ，按我的任务在不同专题里找三份互补的参考。给出编号、可借用的参数和原页链接。主参考负责整体风格，辅助参考只影响指定部分。先给两种明显不同的尝试，样例中的人物、数据和事实全部替换。

- `nodes` 是「领域 → 专题 → 细类」的分类树。`parent` 指向上级编号。`items[].node` 是资料归属，`related` 是显式关联，`tasks[].topics` 是可按顺序遍历的任务路线。
- `items` 可按 `name`、`tags`、`summary` 和 `prompt` 查找。`scope` 会标明内置样板、互动参考、外部曲源或者加入的资料。`files`、`kit` 和 `preview` 的相对路径从 `https://wd-su.github.io/projects/studio/` 开始解析。附加资料使用 `https://wd-su.github.io/projects/atlas/media/` 加 `assets[].key`。
- 专题入口在 `projects/atlas/专题编号/index.html?id=资料编号`。自建专题使用 `projects/atlas/library/index.html?topic=专题编号&id=资料编号`。外部资料的 `link` 指向来源页。

本站提供经过筛选的静态公开内容。在网页内试排、试听和导出不会写回仓库。
