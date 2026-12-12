# 艾米利亚 Live2D 桌宠

用真正的 Live2D 模型（`.moc3`）渲染在 DSH 窗口角落，不是手绘图。

## 她会做什么

- **呼吸、眨眼、头发摆动**：由模型的物理设置（`physics3.json`）驱动，是原模型的自然动效，不是补间动画。
- **点一下**：随机播放一个动作（等待、开心、难过、害羞、惊讶、困惑、招手、呼唤、哭泣等 10 个动作组）。
- **拖一下**：按住可以拖到窗口任意位置，位置会记住（`localStorage`）。
- **待机**：没有操作时会自己循环待机动作。

## 素材来源与授权（重要）

| 项 | 内容 |
| --- | --- |
| 模型 | `HaiKonofanDesu/konofan-live2d` 仓库里 `147 - Emilia/4 star emilia` |
| 内容 | `Character.moc3`、`Character.physics3.json`、`texture_00.png`、若干 `.motion3.json` |
| 仓库许可 | **没有 LICENSE 文件**（GitHub 显示 license: null） |
| 性质 | 游戏内素材提取，角色与素材版权归原作者 / 版权方 |

**因此：仅限本机自用。不要外传、不要再分发、不要用于直播或商业用途。** 这个插件只装在你自己的 DSH 里，没有打包给第三方。

渲染所需的 Live2D Cubism Core 运行时来自 Live2D 官方（`cubism.live2d.com`），按 Live2D 的许可条款使用；`pixi.js` 与 `pixi-live2d-display` 均为 MIT。

## 实现方式

- 模型（moc3 + 贴图 + 动作）在打包时全部转成 base64，**内联进 `client.js`**（约 6.7 MB），所以页面运行时不需要额外的静态资源路由，也不发任何外部请求。
- 渲染用 `pixi.js 6.5.10` + `pixi-live2d-display 0.4.0`（Cubism 4 入口）。
- 注册在 `shell.overlay`（窗口级浮动层），只有 300×400 那一块接收鼠标，其余地方照常点。
- 打包脚本：`D:\dsh\工作区1\build\emilia-live2d\build.mjs`（模型改了就重跑它）。

## 限制

- 首次出现会慢一点：要下载并解析 6.7 MB 的客户端脚本。
- 只有动作，**没有口型同步、没有语音**；想让她说话得另外接 TTS。
- 模型是横版半身，尺寸固定 300×400；窗口太小可能被截断。
- 如果页面提示「模型加载失败」，多半是 moc3 版本与 Cubism Core 不匹配，把错误文字发我。
