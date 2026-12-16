# Hao Fu 的个人主页

纯静态网页（HTML + CSS + 少量 JS），不依赖 Jekyll 主题或任何构建步骤，由 GitHub Pages 直接托管。[访问主页](https://gswsfh.github.io/)

## 文件结构

| 文件 | 内容 |
| --- | --- |
| [`index.html`](index.html) | 整个主页：简介、研究方向、论文、专利、经历与荣誉 |
| [`assets/style.css`](assets/style.css) | 样式。顶部 `:root` 里是配色和字体，深色模式配色紧跟其后 |
| [`assets/main.js`](assets/main.js) | 论文筛选、按年份分组、摘要展开、导航高亮 |
| [`images/`](images/) | 头像 `profile.jpg`（480×600）和网站图标 `favicon.svg` |
| [`files/`](files/) | 论文和专利 PDF |
| `publications/`、`cv/`、`about/`、`404.html` | 旧版网址的跳转，保证以前分享出去的链接还能打开 |

## 常见更新

**新增论文**：在 `index.html` 里找到 `<ol class="pubs">`，复制一个 `<li class="pub">…</li>` 放到最前面（按时间倒序），然后修改：

- `data-type`：`journal` 或 `conference`；`data-year`：年份；第一作者加上 `data-first`
- `venue-tag`：左侧的期刊/会议缩写，顶级刊物可加 `strong` 类变成实心标签
- 标题链接、作者（自己的名字用 `<b class="me">Hao Fu</b>`）、出处
- `pub-actions` 里的 PDF / DOI / Code 等链接；摘要写在 `<p class="abstract" hidden>` 里，不需要可以连同 Abstract 按钮一起删掉

PDF 放到 `files/` 下即可。年份分组会自动生成。

**修改简介、职位、联系方式**：直接编辑 `index.html` 开头的 Intro 部分。

**更换头像**：替换 `images/profile.jpg`，建议 4:5 竖图、宽 480 像素左右、小于 100 KB。

**新增栏目**（如 News、Teaching、Service）：复制一个 `<section class="block">`，给它一个 `id`，再在顶部 `<nav>` 里加一个对应的链接。

## 本地预览

```sh
python3 -m http.server 8000
```

然后访问 `http://localhost:8000/`。推送到 `master` 分支后，GitHub Pages 会在一两分钟内更新。
