<div align="center">

# 烟花模拟器

一个可以模拟各种烟花效果的网页

它可以展示各种绚丽多彩的烟花效果 并让人仿佛置身于真实烟花的绚丽世界之中

<img src="./Image_Preview.png" alt="主界面" style="zoom:35%;" />

</div>

## 本地运行

在项目根目录下启动一个静态文件服务：

```bash
python -m http.server 8000
```

然后在浏览器中打开 http://localhost:8000/ 即可。

> 请勿直接双击 `index.html` 用 `file://` 方式打开，否则音效等资源会因跨域限制无法加载。

## 配置修改

### 修改默认背景

编辑 `js\app\config.js` 文件的第10行和第11行。

当 `mode` 为 `none` 时，不使用默认背景。

当 `mode` 为 `image` 时，在 `value` 中填入图片路径或地址，例如 `./Image_Preview.png`。

当 `mode` 为 `style` 时，在 `value` 中填入完整的 CSS 背景样式字符串，例如 `linear-gradient(#020024, #090979, #00d4ff)`。

### 修改文字烟花内容

编辑 `js\app\config.js` 文件的第7行。

### 修改是否默认打开文字烟花

编辑 `js\app\store.js` 文件的第78行，可选值为 `true` 或 `false`。

## 许可证

`Copyright © 2026 - 2027 MoYu. All rights reserved.`

本项目采用 [Apache-2.0](https://www.apache.org/licenses/LICENSE-2.0 "Apache-2.0") 许可证。简而言之，你可以自由使用、修改和分享本项目的代码，但前提是在其衍生作品中必须保留原始许可证和版权信息，并且必须以相同的许可证发布所有修改过的代码。

## 特别感谢

- [Firework Simulator v2](https://codepen.io/MillerTime/pen/XgpNwb)

- [haodong108/fireworks-2023](https://gitee.com/haodong108/fireworks-2023)

 
