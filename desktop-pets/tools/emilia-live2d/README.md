# emilia-live2d 构建工程

把任意 Live2D 模型（Cubism 3/4）内联打包成 DSH 插件的 `client.js`。

## 前置

- Node.js 20+
- pnpm

## 步骤

```bash
# 1. 把模型放进插件目录
#    plugins/emilia-live2d/model/
#      ├─ xxxx.moc3
#      ├─ xxxx.physics3.json   (可选)
#      ├─ textures/*.png
#      └─ motions/00_*.motion3.json  (可选)

# 2. 安装依赖
pnpm install

# 3. 构建
node build.mjs
```

产物：`plugins/emilia-live2d/client.js`（约 7 MB，含模型与 Cubism Core）。

## 说明

- Cubism Core 会在首次构建时自动从 `cubism.live2d.com` 下载到 `plugins/emilia-live2d/runtime/`，不随仓库分发。
- 只打包 `00_` 前缀的动作（这类动作同时带脸部和身体曲线）。`20_Expression_*` 是 0.03 秒的表情快照，不适合当动作播。
- 想换形象：改 `src/pet.js` 里的画布尺寸与缩放，保证画布比例与模型一致（例如模型 3000×4500 → 画布 300×450），否则会裁掉脚。
- 依赖 `pixi.js 6.5.10` + `pixi-live2d-display 0.4.0`（Cubism 4 入口）。
