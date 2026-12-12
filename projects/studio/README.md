# 样板工坊

[打开样板索引](https://wd-su.github.io/projects/studio/) · [组合多份参考](https://wd-su.github.io/projects/studio/#mix) · [导入自己的 Word](https://wd-su.github.io/projects/studio/#personal) · [下载机器可读的索引](catalog.json)

用同一个灯塔对比八种画风，或者把三线表、黑白配色和多级标题拼成自己的 Word 样式。这里提供 58 套带源文件的样板，同时收录 131 个界面样本和 100 项镜头、剪辑及叙事技法。

## 选样板的三种方式

- **有明确用途。** 搜索「三线表」「低多边形」或「口播」。点预览看参数，可复制此样板的链接，或点「下载整套 ZIP」，解压后把样板文件、同名说明和这次任务的材料交给 AI。
- **只想借用一部分。** 点「加入组合」，给每份样板写清借用范围。比如主样板用「学术三线表」，辅助样板只借「分级操作手册」的 1 / 1.1 编号。编辑合并的说明后复制，或导出为 Markdown。在网站上点「下载组合包 ZIP」，当前说明、样板附件和预览会一起打包。含私人参考时仅能导出文字，原件由你自行决定是否附上。
- **还没定方向。** 点「换个灵感」，挑几种处理方法。让 AI 先做两个短样，每次只换一个变量，再决定要延续哪种风格。

## 样板里有什么

| 想做的东西 | 可以直接拿到的文件 |
| --- | --- |
| [Word](https://wd-su.github.io/projects/studio/#category/Word) | [学术三线表](https://wd-su.github.io/projects/studio/#sample/word-threeline)、[黑白工作通知](kits/word-notice.zip)、[灰底验收单](kits/word-grid.zip)、[蓝色项目周报](kits/word-blue.zip)、[分级操作手册](kits/word-manual.zip)、[人物访谈稿](kits/word-interview.zip)，每套有 DOCX、预览和说明 |
| 制片与提案 | [排期、镜头清单与费用工作簿](kits/sheet-production.zip)、[灯塔短片三页提案](kits/slides-lighthouse.zip)，保留公式或可编辑的图文对象 |
| 插画与建模 | 八幅原创灯塔 SVG、五套 OBJ 和 MTL。导入三维软件时将 OBJ 与 MTL 放在同一目录。模型用于展示，未为 3D 打印合并相交部件 |
| 图表与品牌 | 五份图表 SVG 与 JSON 数据、四份品牌示意和 CSS 变量。替换数据后请重绘图形 |
| 摄影、写作与动效 | 五张布光示意、五种文体的提纲和片段、四个可独立播放的 HTML 关键帧样例 |
| 配音、配乐与音效 | 四份朗读设计及预排 SRT、五首站内配乐、五个程序合成 WAV。字幕时码需随实际录音校准 |
| 界面与视频技法 | 点「打开互动示例」，继续在[形色档案](https://wd-su.github.io/projects/animation/)和[镜间手册](https://wd-su.github.io/projects/film/)中组合或试放 |

## 带自己的 Word 来

把 `年度回顾.docx` 和 `年度回顾.md` 放在一起。后者只需写一两句你想保留的格式，也可使用[说明示例](说明示例.md)。在「我的参考」同时选择这两个文件，或选择包含它们的文件夹。

浏览器在本地解析文件，仅将格式摘要和你写的说明用于组合。可以按标题、标签或排版特征搜索自己的参考。私人条目不加入公开索引或收藏，刷新后需重新选择。缺少解压支持的浏览器只能读取说明。自动分析无法还原每一处版式，复杂文档建议同时提供脱敏后的参考原件。分享前检查文件名、批注、修订、隐含的文档属性及说明中的隐私信息。

## 给 AI 的示例要求

> 我准备一份两页调研简报。参考附件的黑白三线表和三级标题，沿用表头对齐与栏宽。正文只用我提供的采访和数据。先列出要复用的五个排版参数，再给一页样稿。表格用可编辑单元格，缺失值标为待补。

`catalog.json` 中可以按 `id`、`category`、`tags`、`summary` 和 `prompt` 查找条目。`scope=sample` 提供同目录相对路径的 `kit` 和 `files`，`scope=archive` 提供交互页链接。索引仅包含公开内容。

也可以直接把这段话发给可以访问网页的 AI。

> 读取 https://wd-su.github.io/projects/studio/catalog.json ，为一份要黑白打印的研究简报挑选三份参考。用 https://wd-su.github.io/projects/studio/ 作为文件路径的起点，阅读候选的 Markdown 说明。列出编号和想借用的排版细节，给我两套不同的标题与表格组合，正文只用这次提供的资料。

样板里的名称和业务数据为排版演示。音乐限制作参考与试剪，用于发布前请阅读[曲源与授权](https://wd-su.github.io/projects/music/#guide)。影片和界面示例的来源见[影片署名](https://wd-su.github.io/projects/film/#sources/credits)与[设计参考](https://wd-su.github.io/projects/animation/#sources)。
