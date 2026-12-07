# 李行素 / Xingsu Li — Photography Archive

极简纯白画廊风格的个人摄影集网站，零构建依赖（纯 HTML / CSS / Vanilla JS），可直接免费托管在 **GitHub Pages**。

## 目录结构

- `index.html` / `styles.css` / `app.js` — 网站主体（支持中英切换、画册编排流、图版索引网格、全屏灯箱与深浅底切换）
- `data/books.js` — 所有摄影集的文字、顺序与排版节奏配置
- `assets/<series-id>/full/` & `thumb/` — 经网页优化的 2000px 高清图与 640px 缩略图
- `scripts/prepare_series.py` — 一键批量压缩新摄影集并生成 `books.js` 配置模板的脚本

## 如何添加新的摄影集

1. 准备好新摄影集的照片文件夹，运行：
   ```bash
   python3 scripts/prepare_series.py my-new-series "/path/to/your/photos"
   ```
2. 把终端输出的配置对象粘贴到 `data/books.js` 的 `books` 数组中，修改标题、序言和每张图的版式（`full` / `classic` / `left` / `right` / `intimate` / `diptych`）。

## 如何免费发布到 GitHub Pages

1. 在 GitHub 上新建一个公开仓库（推荐命名为 `<你的GitHub用户名>.github.io`，这样访问地址最简洁：`https://<你的GitHub用户名>.github.io/`）。
2. 将本目录推送到该仓库的 `main` 分支：
   ```bash
   git remote add origin https://github.com/<你的GitHub用户名>/<仓库名>.git
   git push -u origin main
   ```
3. 打开仓库的 **Settings → Pages**，将 **Source** 设为 `Deploy from a branch`，分支选择 `main` / `/ (root)`，保存后约 1–2 分钟即可访问。
