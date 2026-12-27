# A5FX Player · 字幕观赏

Bilibili Evolved 第三方组件，适用于 B 站桌面端普通视频页。放大视频画面里的硬字幕，方便看 OP、ED 中的特效字或对比双语排版。无需额外安装 A5FX Chrome 扩展。

## 安装

1. 启用 [Bilibili Evolved](https://github.com/the1812/Bilibili-Evolved)，在 B 站打开「设置 → 功能库 → 链接添加」。
2. 复制对应的 JS 文件地址，粘贴后点击「添加」。可选 [稳定版](https://raw.githubusercontent.com/a5566123s/Bilibili-Evolved/master/registry/dist/components/video/player/a5fx-player.js) 或 [预览版](https://raw.githubusercontent.com/a5566123s/Bilibili-Evolved/preview/registry/dist/components/video/player/a5fx-player.js)。
3. 刷新普通视频页，播放器就绪后，弹幕栏下方会出现 A5FX 工具栏。

也可以下载上述 JS 文件，在「功能库」中选择「本地浏览」安装。这是 Bilibili Evolved 组件，请勿单独当作油猴脚本安装。

## 用法

- 横排可选顶部、底部、上下对照。竖排可选左侧、右侧、左右对照。选择「完整」恢复全画面。
- 调节字幕区域的放大倍率。点击倍率可重置，长按时间两侧的按钮可连续逐帧查看。
- 在左侧「功能」面板点击「A5FX Player」切换工具栏。可在组件设置中关闭自动显示或卸载。
- 复用网页正在播放的视频。弹幕和独立 CC 字幕仍由 B 站处理。逐帧步长按播放时间戳估算，采样前默认为 24 fps。

已在 Chrome、Tampermonkey 5.5.1、Bilibili Evolved 2.12.1 的普通视频页测试。番剧、直播及其他播放器结构未验证。同一标签页建议只启用一个 A5FX 版本。

## 源码和构建

在本目录下使用 Node.js 和 npm 执行以下命令。

```sh
npm ci
npm test
```

`npm test` 会先构建再检查组件元数据和打包结果。单独构建可用 `npm run build`。输出文件为 [a5fx-player.js](../registry/dist/components/video/player/a5fx-player.js)。

- [组件入口](component/src/index.js) 负责菜单、选项和播放器生命周期。
- [工具栏](extension/src) 包含视频挂载、控件和样式。
- [字幕视图与长按逐帧](web/src) 由 A5FX Player 共享。

本目录及对应的 A5FX Player 安装文件由 A5FX Player contributors 按 [MITNC-1.0](LICENSE) 授权。Bilibili Evolved 本身沿用上游许可。

[播放器主页](https://www.wrp.name/a5fx-player/) · [A5FX Player Web](https://github.com/a5566123s/A5FX-Player-Web)
