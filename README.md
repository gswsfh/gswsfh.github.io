# Hao Fu 的个人主页

纯静态网页（一个 HTML 加一个 CSS，没有 JS），不依赖 Jekyll 主题或任何构建步骤，由 GitHub Pages 直接托管。[访问主页](https://gswsfh.github.io/)

## 文件结构

| 文件 | 内容 |
| --- | --- |
| [`index.html`](index.html) | 整个主页：简介、研究方向、论文、专利、荣誉、学术服务 |
| [`assets/style.css`](assets/style.css) | 样式（字体、颜色、间距）；椭圆头像在 `.header img` |
| [`images/`](images/) | 头像 `profile.jpg`（480×600）和网站图标 `favicon.svg` |
| [`files/`](files/) | 论文和专利 PDF |
| `publications/`、`cv/`、`about/`、`404.html` | 旧版网址的跳转，保证以前分享出去的链接还能打开 |

## 常见更新

**新增论文**：在 `index.html` 的 Publications 部分，按预印本、期刊或会议找到对应的 `<ul class="pubs">`，在最前面复制一个 `<li>…</li>` 并修改标题链接、作者（自己的名字用 `<b>Hao Fu</b>`）和出处。论文不编号，按时间倒序排列即可。PDF 放到 `files/` 下。

**修改简介、职位、联系方式**：编辑 `index.html` 开头的 Header 和 About Me 部分。顺手把页面底部的 “Last updated” 改成当前月份。

**更换头像**：替换 `images/profile.jpg`，建议 4:5 竖图、宽 480 像素左右、小于 100 KB。

**新增栏目**（如 News、Teaching、Service）：复制一组 `<h2>…</h2>` 加 `<div class="box">…</div>` 并修改内容。

## 本地预览

```sh
python3 -m http.server 8000
```

然后访问 `http://localhost:8000/`。推送到 `master` 分支后，GitHub Pages 会在一两分钟内更新。
