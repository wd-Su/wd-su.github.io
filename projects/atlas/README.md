# 创作图谱

[打开首页](https://wd-su.github.io/) · [按任务选参考](https://wd-su.github.io/?route=route-2#map) · [浏览全部专题](https://wd-su.github.io/#topics) · [风格参考](https://wd-su.github.io/projects/atlas/reference/) · [查看索引](https://wd-su.github.io/projects/atlas/catalog.json)

在[首页图谱](https://wd-su.github.io/#map)点击圆形节点，可逐级展开领域、专题、细类和资料。试着点「Word → 报告与论文 → 学术三线表」，再用详情面板打开原件。拖动节点可以调整布局，拖动空白处可平移。滚轮或双指缩放，点击「重置图谱」会恢复初始布局。拖动只影响当前浏览视图。

开启「任务连线」，虚线会标出一条任务路线中相邻的专题。搜索结果中的「定位」能直接展开通往目标的路径。点击结果标题则直接跳转。资料较多时，图谱每组显示十个节点，可在画布下方换组。

## 把作品交给 AI 作参考

1. **选一份主参考。** 试试[学术三线表](https://wd-su.github.io/projects/atlas/reference/?id=word-threeline)，或从任意专题选择一份喜欢的作品。想跨专题找灵感，可以把作品加入「我的选集」，置顶最喜欢的一份。导入选集时，第一份是主参考，其余作品提供补充灵感。
2. **按需补充要求。** 任务说明可以只写一句「用这次的数据写实验报告，重点讨论误差来源」。作品本身的标签帮助你查找资料，只有在[风格参考](https://wd-su.github.io/projects/atlas/reference/)里主动点选的标签才会成为本次明确要求。如果经常需要「深蓝表头、白色文字」，可把这句话保存为自定义标签，以后再选。
3. **交给 AI。** 复制说明，按需附上原件和本次材料。也可以下载 ZIP，其中会包含所选作品可用的原件或预览图。互动案例提供预览和原页，外部曲目保留来源链接。使用前请核对相应署名和许可。

也可以直接选择自己的文件。浏览器会尝试从 DOCX 提取标题、段落和表格等风格线索，实际版式以原件为准。文件只在当前页面读取，不会上传，刷新后需重新选择。选集和自定义标签保存在当前浏览器里。分享原件前请检查姓名、批注、修订记录和文档属性。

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
| | [角色图鉴](https://wd-su.github.io/projects/atlas/model/?section=model-8) | 并排看九款角色的全身比例和面部细节，复制对照链接。选集收录渲染图，模型原件和使用条款请看各自的来源页 |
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

> 从[公开索引](https://wd-su.github.io/projects/atlas/catalog.json)里找一份适合实验报告的参考，给出编号和原页链接。先读原件，参考整体结构和排版习惯，用这次的材料完成报告。旧报告中的数据和结论不要沿用。

- `nodes` 是「领域 → 专题 → 细类」的分类树。`parent` 指向上级编号。`items[].node` 是资料归属，`related` 是显式关联，`tasks[].topics` 是可按顺序遍历的任务路线。
- `items` 可按 `name`、`tags`、`summary` 和 `prompt` 查找。`scope` 会标明内置样板、互动参考、外部曲源或者加入的资料。`files`、`kit` 和 `preview` 的相对路径从 `https://wd-su.github.io/projects/studio/` 开始解析。附加资料使用 `https://wd-su.github.io/projects/atlas/media/` 加 `assets[].key`。
- 专题入口在 `projects/atlas/专题编号/index.html?id=资料编号`。自建专题使用 `projects/atlas/library/index.html?topic=专题编号&id=资料编号`。外部资料的 `link` 指向来源页。

本站提供经过筛选的静态公开内容。在网页内试排、试听和导出不会写回仓库。
