# Hao Fu 的学术主页

网站通过 Jekyll 生成，由 GitHub Pages 托管。[访问主页](https://gswsfh.github.io/)

## 更新入口

| 要更新的内容 | 编辑位置 | 操作 |
| --- | --- | --- |
| 首页姓名、职位和导师 | [`_pages/about.md`](_pages/about.md) | 修改文件顶部的 `title`、`position` 和 `advisor`。导师的 `name` 是显示名称，`url` 指向个人主页。 |
| 研究简介 | [`_pages/about.md`](_pages/about.md) | 直接修改文件底部的 Markdown 正文。 |
| 教育、荣誉和首页新增栏目 | [`_pages/about.md`](_pages/about.md) | 在 `sections` 下修改或添加包含 `title` 和 `entries` 的条目。列表为空的栏目不会显示。 |
| 联系方式、头像和全站设置 | [`_config.yml`](_config.yml) | 更新 `author` 下的 `email`、`github`、`orcid`、`avatar` 等字段。内页作者栏的地点用 `author.location`。站点标题、描述和域名也在此文件。 |
| 论文 | [`_publications/`](_publications/) | 每篇论文对应一个 Markdown 文件。首页、论文页和 Markdown CV 都会读取这一集合。 |
| CV | [`_pages/cv.md`](_pages/cv.md) | 直接更新 `/cv/` 的教育经历、技能和荣誉。首页的教育和荣誉需在 `about.md` 中同步更新。 |
| 菜单和导航顺序 | [`_data/navigation.yml`](_data/navigation.yml) | 在 `main` 中增删或调整 `title` 和 `url`。 |
| 图片、PDF 和其他下载 | [`images/`](images/)、[`files/`](files/) | 放入对应目录，再填写页面的文件链接。链接里的文件名和大小写应与仓库一致。 |
| 首页排版 | [`_layouts/research-home.html`](_layouts/research-home.html)、[`assets/css/research-home.css`](assets/css/research-home.css) | 布局文件控制栏目顺序和呈现逻辑，CSS 控制字体、间距和椭圆头像。 |
| 内页排版 | [`_layouts/`](_layouts/)、[`_includes/`](_includes/)、[`assets/css/main.scss`](assets/css/main.scss)、[`_sass/`](_sass/) | 根据页面的 `layout` 找到其结构，修改共用片段或内页样式。 |
| 独立页面 | [`_pages/`](_pages/) | 新建 Markdown 或 HTML 文件，设置 `title`、`layout` 和唯一的 `permalink`。需要菜单入口时再编辑导航配置。 |

## 新增论文

在 `_publications/` 下复制一篇现有论文作为起点。文件名可用 `YYYY-MM-DD-short-title.md`，顶部字段按以下结构填写。

```yaml
---
title: "Paper Title"
collection: publications
category: manuscripts
permalink: /publication/short-title
date: 2026-01-01
venue: "Journal or Conference Name"
excerpt: "A short summary or keywords."
paperurl: "/files/short-title.pdf"
citation: "Author(s). Paper Title. Venue, 2026."
---
```

- `date` 用于首页排序，新论文排在前面。保留已有论文的 `permalink`，以便外部链接继续有效。
- `category` 用于 [论文页](_pages/publications.html) 的分组。当前类别是 `manuscripts`（期刊）、`conferences`（会议）、`books`（书籍）和 `patents`（专利），定义在 [_config.yml](_config.yml) 的 `publication_category` 下。
- 将 PDF 放在 `files/` 下，也可以在 `paperurl` 填写公开的外部链接。引用、幻灯片和 BibTeX 可分别填入 `citation`、`slidesurl` 和 `bibtexurl`。
- 在第二个 `---` 下面写摘要或论文说明。主页显示全部论文的标题、出处、年份和可用的 PDF 链接。

## 启用其他内容模块

| 模块 | 内容目录 | 列表页 | 如何更新 |
| --- | --- | --- | --- |
| 学术报告 | [`_talks/`](_talks/) | [`/talks/`](_pages/talks.html) | 每场报告新增一篇，填写标题、类型、日期、场合和地点，正文添加摘要或材料链接。 |
| 教学 | [`_teaching/`](_teaching/) | [`/teaching/`](_pages/teaching.html) | 每门课新增一篇，填写课程名、类型、日期和开课单位，正文链接课程资料。 |
| 项目 | [`_portfolio/`](_portfolio/) | [`/portfolio/`](_pages/portfolio.html) | 每个项目新增一篇，填写标题和 `excerpt`，正文添加项目介绍与链接。 |
| 博客 | [`_posts/`](_posts/)、[`_drafts/`](_drafts/) | [`/year-archive/`](_pages/year-archive.html) | 草稿放在 `_drafts/`。发布时移到 `_posts/`，按 `YYYY-MM-DD-slug.md` 命名，并填写标题和日期。 |
| JSON CV | [`_data/cv.json`](_data/cv.json) | [`/cv-json/`](_pages/cv-json.md) | 想使用此版本时，先用真实履历替换示例数据，再将导航中的 CV 链接切到 `/cv-json/`。若使用其中的 PDF 下载入口，上传 `files/cv.pdf`。 |

启用模块前，先替换目录里的示例内容。需要显示在菜单里时，再在 `_data/navigation.yml` 中启用链接。如果只想在首页增加简短的教学、报告或学术服务清单，可直接在 `about.md` 的 `sections` 下添加条目。批量生成论文或报告的说明在 [`markdown_generator/`](markdown_generator/README.md)。

## 预览与发布

安装 Ruby 和 Bundler 后，在仓库根目录运行以下命令，再访问 `http://localhost:4000/`。

```sh
bundle install
bundle exec jekyll serve
```

Windows 上安装原生 Ruby 扩展需要 RubyInstaller DevKit。也可以使用仓库里的 Docker 配置运行 `docker compose up --build`。改动 `_config.yml` 后重启预览进程。

1. 在桌面和手机宽度检查首页，再打开论文页、CV 和本次新增的 PDF 或外链。
2. 运行 `bundle exec jekyll build` 检查完整构建。
3. 将改动提交到分支并开 PR。审核后合并到 `master`，然后在 GitHub 的 **Actions** 或 **Settings → Pages** 查看部署状态，并打开线上主页确认更新。
