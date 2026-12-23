# 蔡淞霖 / Thomas C

## 背 / In Passing

有些照片，我拍的是人，想留下的却是时间。

Sometimes I photograph people. What I’m trying to hold on to is time.

[进入摄影网站](https://thomascai58.github.io/archive/)  
[浏览《背》画册](https://thomascai58.github.io/archive/edition.html)

---

## 关于这个网站

这是我的个人摄影档案，用来整理照片和摄影系列。

第一组作品《背 / In Passing》收录了 22 张在香港拍摄的照片。它们记录了街道、渡轮和日常生活中的人与场景。

## 仓库结构

- `index.html` — 摄影网站主页
- `styles.css` — 网站样式
- `app.js` — 画册展示、中英切换和灯箱功能
- `data/books.js` — 摄影集信息和图版顺序
- `edition.html` — 《背》的独立画册页面
- `assets/` — 照片及缩略图
- `scripts/prepare_series.py` — 处理新摄影集照片的脚本

## 添加新的摄影集

准备好照片文件夹后，可以在仓库目录运行：

```bash
python scripts/prepare_series.py my-new-series "照片文件夹路径"
```

按照脚本输出的提示，将摄影集配置加入 `data/books.js`，然后修改标题、文字和照片排版。

## 联系方式

[GitHub · ThomasCai58](https://github.com/ThomasCai58)
