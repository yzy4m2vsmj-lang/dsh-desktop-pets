# DSH Desktop Pets

给 [DeepSeek Harness](https://github.com/deepseek-ai)（DSH）做桌面宠物的插件集合：一只会浮在窗口角落、会眨眼、会说话、点一下会换动作的小家伙。

全部是 **DSH 客户端插件（bundle）**，注册在窗口级浮动层 `shell.overlay` 上——不占对话区、不挡侧边栏、不在滚动容器里。

| 插件 | 形象 | 实现 | 体积 |
| --- | --- | --- | --- |
| [`big-fat-fish-pet`](plugins/big-fat-fish-pet) | 大肥鱼（蓝色鲸鱼娘） | 手写 SVG + CSS 动画 | 12 KB |
| [`emilia-pet`](plugins/emilia-pet) | 艾米利亚（银发半精灵） | 手写 SVG + CSS 动画 | 13 KB |
| [`emilia-live2d`](plugins/emilia-live2d) | 艾米利亚 | **真 Live2D**（pixi.js + pixi-live2d-display + Cubism Core） | 需自备模型 |

前两个开箱即用，装完就有；第三个是「自带模型」的框架（见下）。

## 安装

1. 打开 DSH → 左侧「插件」页 →「添加插件」
2. 选择**本地目录**，指向 `plugins/<某个插件>` 文件夹（里面有 `package.json`）
3. 确认安装

装好后形象出现在窗口角落：

| 操作 | 效果 |
| --- | --- |
| 看 | 自己浮动、眨眼、甩头发；Live2D 版每 12 秒换一个动作 |
| 点 | 轻跳 + 冒气泡说话（Live2D 版是换动作） |
| 拖 | 按住拖到任意位置，位置会记住（`localStorage`） |

## Live2D 版：自带模型

仓库**不分发任何 Live2D 模型**（模型版权归各自权利人）。要跑起来，自己准备模型：

```
plugins/emilia-live2d/model/
├─ Character.moc3            # 必需，一个
├─ Character.physics3.json   # 可选
├─ textures/*.png            # 必需
└─ motions/00_*.motion3.json # 可选，动作
```

然后：

```bash
cd tools/emilia-live2d
pnpm install
node build.mjs
```

脚本会：下载 Live2D Cubism Core → 把模型 base64 内联 → 用 rollup 打成 `plugins/emilia-live2d/client.js`（约 7 MB）。之后按上面的安装步骤装插件即可。

模型从哪来：自己购买/授权、或使用授权允许的免费模型；**不要用游戏提取素材做公开分发**。

## 技术要点（踩过的坑）

这两条在别的地方查不到，但会让 Live2D 在 DSH 里「有模型、没动作」：

1. **PIXI 的 `Ticker` 在 DSH 页面里不转**（`app.ticker.started === false`，帧数恒为 0）。必须自己用 `requestAnimationFrame` 驱动 `model.update(dt)` + `app.renderer.render(app.stage)`，并给 `Live2DModel.from` 传 `autoUpdate: false`。
2. **`dt` 要用毫秒**。传秒的话动作慢 1000 倍，看起来完全静止。

另外：模型画布是 3000×4500（2:3），画布也要做成 2:3（比如 300×450），否则脚会被裁掉。

## 目录

```
plugins/           三个 DSH 插件，可直接安装
tools/emilia-live2d/   Live2D 打包工程（rollup + pixi）
```

## 授权

- **代码**：MIT，见 [LICENSE](LICENSE)
- **角色形象**：大肥鱼是社区为 DeepSeek 鲸鱼标创作的拟人形象；艾米利亚出自《Re:Zero》，版权归原作者与 KADOKAWA。这里的 SVG 属粉丝二创，**仅供个人使用、非商业**，与任何官方无关联。
- **Live2D**：`Live2D Cubism Core` 版权归 Live2D Inc.，由构建脚本从官方地址下载，不随仓库分发；[pixi.js](https://github.com/pixijs/pixijs) 与 [pixi-live2d-display](https://github.com/guansss/pixi-live2d-display) 均为 MIT。

详见 [NOTICE](NOTICE)。

## English

A small collection of desktop-pet plugins for DeepSeek Harness. Two self-contained SVG characters and one "bring your own model" Live2D pipeline. Install a plugin directory from **Plugins → Add plugin** in DSH. Code is MIT; character likenesses are fan work, non-commercial, not affiliated with any rights holder.