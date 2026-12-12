# 个人项目主页使用手册

今后从 `E:\projects\github-home` 维护这个网站。首页负责把人带到各个项目，项目的网页、图片和视频都随各自的文件夹一起发布。第一次可以先在本机看一遍，再发布到自己的 GitHub Pages 地址。

## 1. 先认清要改哪个文件

| 想做什么 | 到哪里找 |
| --- | --- |
| 改首页标题、项目介绍、入口链接 | [首页 index.html](index.html) |
| 改首页的字体、颜色、卡片布局与移动端样式 | [首页样式 assets/home.css](assets/home.css) |
| 打开视频技法知识库「镜间手册」 | [projects/film/index.html](projects/film/index.html) |
| 打开动画设计知识库「形色档案」 | [projects/animation/index.html](projects/animation/index.html) |
| 打开视频配乐库「声景选集」 | [projects/music/index.html](projects/music/index.html) |
| 找源码维护工具 | [tools/](tools/) |

根目录里的 `.nojekyll` 是一个空文件。它告诉 GitHub Pages 直接发布这套静态网页；首次提交时把它一起带上。

## 2. 先在自己电脑上看

在 Windows 打开 PowerShell，执行下面两行。第一行决定「网站根目录」是哪一层，第二行让 Python 在本机提供网页。

```powershell
Set-Location -LiteralPath 'E:\projects\github-home'
py -3 -m http.server 8000 --bind 127.0.0.1
```

保持这个窗口开着，在浏览器打开[本机首页](http://127.0.0.1:8000/)。点三张项目卡，再试着从首页直接访问[视频知识库](http://127.0.0.1:8000/projects/film/)和[动画知识库](http://127.0.0.1:8000/projects/animation/)，以及[视频配乐库](http://127.0.0.1:8000/projects/music/)。改完文件，保存并刷新网页就能看见效果。

地址 `http://127.0.0.1:8000/projects/film/` 分成四段，每一段都和刚才的启动命令有关。

| 部分 | 在这里表示什么 |
| --- | --- |
| `http://` | 浏览器使用 HTTP 请求网页。HTTP 的默认端口是 80，HTTPS 的默认端口是 443。使用默认端口时通常省略端口号。 |
| `127.0.0.1` | 本机回环地址，指向正在打开这个地址的那台电脑。 |
| `:8000` | 这次 Python 服务正在监听的端口，浏览器会把请求发给它。 |
| `/projects/film/` | 从网站根目录进入 `projects\film`。请求目录时，服务器会查找其中的 `index.html`。 |

看完在 PowerShell 按 **Ctrl+C** 停止预览。若端口已被占用，执行 `py -3 -m http.server 8001 --bind 127.0.0.1`，浏览器地址也要改成 `http://127.0.0.1:8001/`。这样只在自己的电脑上预览，无需设置路由器。发布后由 GitHub 托管，你可以关掉这个窗口，也不用让电脑 24 小时开机。[Python http.server 官方说明](https://docs.python.org/3/library/http.server.html)

## 3. 第一次发布

这份主页已在本机建立 `main` 分支和首次提交。第一次发布时，先按 3.1 创建空仓库，再按 3.3 连接并推送，最后按 3.4 开启 Pages。3.2 保留了从零初始化时的命令，供你了解本地快照如何建立。

### 3.1 在 GitHub 建一个空仓库

1. 用将要发布网站的 GitHub 账号登录，点右上角 **+ → New repository**。
2. **Owner** 选自己的账号。个人站仓库名写成「小写用户名.github.io」。例如账号是 `wd-Su`，仓库名就是 `wd-su.github.io`，公开站点地址将是 `https://wd-su.github.io/`。这里用它作示例，操作时以你实际登录的账号为准。
3. 可见性选 **Public**。保持仓库为空，跳过自动创建 README、.gitignore 和 License，然后点 **Create repository**。你会在下一步上传本地这份 README 及网站文件。如果账号下已经有同名且含有内容的仓库，先查看已有网站和历史，避免覆盖已有作品。

[GitHub 官方个人站建站说明](https://docs.github.com/zh/pages/getting-started-with-github-pages/creating-a-github-pages-site)

### 3.2 在本地建立第一个快照

先定位到网站目录，检查工具，再初始化名为 `main` 的主分支。若 `git --version` 提示找不到命令，先安装 [Git for Windows](https://git-scm.com/install/windows)，再重新打开 PowerShell。

```powershell
Set-Location -LiteralPath 'E:\projects\github-home'
git --version
git init -b main
git config --get user.name
git config --get user.email
```

最后两行用来查看提交署名。如果姓名或邮箱为空，或你希望这个网站使用另一套署名，在同一个窗口执行下面两行，按提示输入自己的信息。邮箱可以使用 GitHub **Settings → Emails** 中自己的 noreply 地址。这里写入的是提交历史中展示的作者信息。

```powershell
git config --local user.name (Read-Host '输入希望显示的提交作者名')
git config --local user.email (Read-Host '输入提交邮箱')
```

接着把网站文件加入暂存区，检查待提交的内容，再建立快照。

```powershell
git status --short
git add -- .
git status --short
git diff --cached --stat
git commit -m "Publish personal project homepage"
git log -1 --oneline
```

`git add` 选择这次快照包含的文件，`git commit` 把快照保存在本机。首次提交的清单里应该能看到 `index.html`、`.nojekyll`、首页样式和三个项目文件夹的内容。最后一行显示一段提交编号，之后可以据此在 GitHub 上核对部署版本。[GitHub 官方本地仓库导入说明](https://docs.github.com/zh/migrations/importing-source-code/using-the-command-line-to-import-source-code/adding-locally-hosted-code-to-github?platform=windows)

### 3.3 把本地快照推送到自己的仓库

先在提示中填写刚才创建仓库的账户名。例如输入 `wd-Su`，命令会自动生成小写的仓库名。保持在同一个 PowerShell 窗口执行。

```powershell
$githubUser = (Read-Host '输入 GitHub 用户名').Trim()
$repoName = $githubUser.ToLowerInvariant() + '.github.io'
$remoteUrl = "https://github.com/$githubUser/$repoName.git"
$remoteUrl
git remote -v
```

新初始化的本地仓库通常还没有远端。比较 `$remoteUrl` 和 GitHub 仓库 **Code → HTTPS** 显示的地址，确认它们指向自己的仓库，再设置远端并推送。

```powershell
git remote add origin $remoteUrl
git remote -v
git push -u origin main
```

`origin` 是给 GitHub 仓库地址起的本地名字。`git remote add` 保存目的地，`git push` 才会上传已提交的版本。`-u` 记住本地与远端分支的对应关系，以后通常只需输入 `git push`。

如果刚才的 `git remote -v` 已经列出正确的 `origin`，直接执行推送即可。如果你核实了旧地址确实需要改，用 `git remote set-url origin $remoteUrl` 更新，再用 `git remote -v` 复核。[GitHub 远端仓库说明](https://docs.github.com/zh/get-started/git-basics/managing-remote-repositories)

Git for Windows 自带的 Git Credential Manager 通常会在第一次通过 HTTPS 推送时打开浏览器。在浏览器中选对账户，完成登录、授权以及账户需要的双重验证，再回到 PowerShell 等推送结束。凭据管理器可以记住这次授权。看到推送成功后，到 GitHub 仓库的 **Code** 页核对文件和最近提交。[GitHub 官方凭据管理说明](https://docs.github.com/zh/get-started/git-basics/caching-your-github-credentials-in-git)

### 3.4 打开 Pages，验证公网地址

1. 在这个仓库进入 **Settings → Pages**。
2. 找到 **Build and deployment**，在 **Source** 选 **Deploy from a branch**。
3. 分支选 **main**，目录选 **/(root)**，点 **Save**。这是因为首页就在仓库根目录。
4. 打开 **Actions**，查看最新的 Pages 部署记录，等待部署步骤显示绿色成功。GitHub 会为分支发布生成部署记录，这套网站使用平台提供的流程即可。
5. 回到 **Settings → Pages**，点 **Visit site**。以示例账号为例，依次检查 `https://wd-su.github.io/`、`https://wd-su.github.io/projects/film/`、`https://wd-su.github.io/projects/animation/` 和 `https://wd-su.github.io/projects/music/`。如果根页面能开而某个项目出现 404，核对链接的大小写和目标目录中的 `index.html`。

[GitHub 官方 Pages 发布源说明](https://docs.github.com/zh/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 4. 以后怎样维护

### 修改现有项目或首页

从 `E:\projects\github-home` 打开要改的文件。改视频库时进入 `projects\film`，改动画库时进入 `projects\animation`，改配乐库时看下方「维护声景选集」，改首页时打开根目录的 `index.html`。在根目录启动本机预览，保存文件并刷新，确认链接、图片和视频都能打开。

### 给视频库添加参考视频

**平时收藏视频，只登记播放链接就够了。** 打开 [参考片单.js](projects/film/放映室/参考片单.js)，复制一条记录，换成片名、观看地址、观察点和关联技法。保存后刷新「镜间手册 → 放映室 → 参考片单」就能看到，不用运行生成器。记录里的 `cards` 来自技法页网址末尾，例如 `#card/cam-overhead` 对应 `"cam-overhead"`。暂时没有合适分类就填 `[]`。

| 手上的资料 | 视频放哪里 | 片单怎么填 |
| --- | --- | --- |
| B 站、YouTube、片方官网上的原作或幕后 | 留在原平台 | `url` 填公开播放页；在 `watch` 里记下值得回看的时间和细节。 |
| 自己拍的、或已获准公开的短演示，希望离线也能看 | 把压缩后的 MP4 放入 `projects/film/放映室/` | 例如文件名是 `my-focus.mp4`，`url` 就填 `"./放映室/my-focus.mp4"`。需要署名时一并写清作者和授权。 |
| 很长的录像、高清母版、个人收藏 | 原件留在仓库外的硬盘或私有网盘；要公开播放时可上传视频平台或对象存储 | 只登记适合公开的观看地址。盘符路径只在你自己的电脑上有效。 |

片单只在点击片名时打开视频。同一条记录可以关联多项技法，在互动技法页也能查到。GitHub Pages 的已发布站点上限为 1 GB，月流量软限制为 100 GB，收大量长片时优先用链接。[GitHub Pages 官方用量说明](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)

### 维护声景选集

从[配乐索引](projects/music/index.html)选类型、情绪、场景、来源与速度。点曲名看乐器和剪辑点，点外链箭头去原站。CC BY 曲目有署名草稿，发布前补上实际改动并核对原页。

[对画试听](projects/music/index.html#studio)可载入本机视频和配乐，试听入乐时间、音量和循环，复制剪辑记录。浏览器在本机读取文件。收藏保存在当前浏览器中，可在[收藏夹](projects/music/index.html#saved)里导出选曲单。

网页由静态 HTML、[曲目数据](projects/music/tracks.js)、两个交互脚本、样式、封面插画和站内试听 MP3 组成。外部曲目只登记原页、许可和署名。音频母版、私有片源、生成模型与密钥请留在仓库外。

如果在制作配乐的电脑上更新，先改同级 `ai音乐` 工作目录中 `library/demos.json` 与 `library/sources.json`，页面源码也在 `library`。在本仓库根目录执行 `python -X utf8 ..\ai音乐\library\build.py --site`，用 FFmpeg 从 MP3 提取波形并同步公开文件。同步会覆盖 `projects/music` 的同名网页文件，不会自动移除旧曲。只拿到本站仓库时可以独立修改 `tracks.js`，需要另行把改动带回制作目录，以免下次同步时丢失。

### 更新技法与独立单页

七个分类的每项技法都有六秒 A/B 动画。在技法索引点卡面即可静音预览，点「看 A/B 对照」可以拖动时间、比较同一刻的两种处理。声音类的完整播放器有声音开关。分镜工作台会把同段技法的 B 版并排静音试放，按你设的段落时长播放。

编辑时先在所属分类的 `cards.js` 找技法编号。如果条目有 `demo` 字段，按它的值在[共用播放器](projects/film/馆藏资源/lab.js)中找现有实验。其余按卡片编号到对应脚本修改画面、A/B 按钮和观察提示。

| 分类 | 动画脚本 |
| --- | --- |
| 镜头设计 | [机位与空间](projects/film/馆藏资源/camera-space.js)、[场面与表演](projects/film/馆藏资源/camera-stage.js) |
| 剪辑设计 | [edit-scenes.js](projects/film/馆藏资源/edit-scenes.js) |
| 叙事结构 | [story-scenes.js](projects/film/馆藏资源/story-scenes.js) |
| 动画表演 | [acting-scenes.js](projects/film/馆藏资源/acting-scenes.js) |
| 声音与音乐 | [sound-scenes.js](projects/film/馆藏资源/sound-scenes.js) |
| 光色与美术 | [light-scenes.js](projects/film/馆藏资源/light-scenes.js) |
| 纪实与教学 | [documentary-scenes.js](projects/film/馆藏资源/documentary-scenes.js) |

只改已有动画时，保存脚本并刷新页面即可。要添加新技法，在分类数据与对应动画脚本中使用同一个编号，然后生成下面的独立单页。

视频库和动画库都带有可以单独打开的静态 HTML。若改了知识库的源数据，希望对应的离线单页也同步更新，可在根目录运行相应工具。

| 改了什么 | 如何同步离线单页 |
| --- | --- |
| 视频库的分类 `cards.js`、组合 `recipes.js` 或技巧示意图 | 使用 Python 3.9 或更高版本，在 PowerShell 执行 `python .\tools\rebuild-film-pages.py`。新增技法的专属图在 `projects/film/馆藏资源/diagrams.js` 登记。[视频库生成器](tools/rebuild-film-pages.py) |
| 动画库中风格、配色或组合等样本数据 | 使用 Node.js，在 PowerShell 执行 `node ".\projects\animation\馆藏资源\生成单页.cjs"`。[动画库生成器](projects/animation/馆藏资源/生成单页.cjs) |

首次运行视频库生成器时，用同一个 Python 环境执行 `python -m pip install playwright` 安装依赖。脚本优先使用系统 Chrome。如果找不到可用的 Chrome，可执行 `python -m playwright install chromium` 下载它支持的浏览器，然后重试。[Playwright Python 官方安装说明](https://playwright.dev/python/docs/library)

运行后挑一张受影响的单页核对，并将更新的 HTML 和源数据一起提交。单纯改主页、加项目入口或首次上线时，GitHub Pages 会直接使用仓库里已有的网页。

### 在首页加个人介绍

打开根目录的 `index.html`，找到页头结束的 `</header>`。它下方有一行「将来写个人介绍」的注释。把个人介绍放在后面的 `<main>` 内、项目列表的 `<section aria-labelledby="projects-heading">` 之前。可以先用下面这段起步。

```html
<section class="profile" aria-labelledby="profile-title">
  <h2 id="profile-title">关于我</h2>
  <p>我是……。我在这里整理自己的项目与学习实践。</p>
</section>
```

把省略号换成自己的内容。如果要改介绍的上下留白、字体或文字宽度，在 `assets/home.css` 给 `.profile` 添加样式。

### 增加下一个项目

1. 在 `projects` 新建一个简短的小写英文目录，例如 `projects/sound-notes/`，把这个项目的 `index.html`、图片、样式及其他资源放进去，保留内部相对目录。
2. 打开根首页，找到 `<div class="project-grid">`。从其中一个 `<article class="project-card">` 复制到对应的 `</article>`，粘贴到最后一张卡片后、同一个 `project-grid` 里面。
3. 在副本里，将 `a.project-link` 的 `href` 改成 `./projects/sound-notes/index.html`，将 `img.cover` 的 `src` 改成新封面。把 `category`、`h3`、`description`、`open-label` 里的文字依次换成新项目的类别、名称、介绍和入口文案。沿用 `project-card` 类即可继承布局。想单独换配色，可在新卡片上增加一个类，再到 `assets/home.css` 写它的样式。
4. 从本机首页点新卡片，检查项目的图片、声音和导航。站内链接用相对 URL 和正斜杠，例如 `./projects/sound-notes/index.html`。这样在本机双击首页和发布到网上时，入口均指向项目首页。[本机首页](http://127.0.0.1:8000/)

### 确认改动，并发布一个新版本

```powershell
Set-Location -LiteralPath 'E:\projects\github-home'
git status --short
git diff
git add -- .
git diff --cached --stat
git commit -m "Update homepage and project links"
git push
git status
```

`git diff` 适合看已跟踪文件里尚未暂存的逐行修改，新文件会先在 `git status --short` 里显示为 `??`。`git add -- .` 会选中当前目录及其子目录内的改动，所以先读状态清单。若这次只想发首页，可以改用 `git add -- index.html assets/home.css`。提交说明换成这次实际做的事情。然后打开 **Actions** 确认最新提交部署成功，再刷新公网首页并点开你刚改过的入口。
