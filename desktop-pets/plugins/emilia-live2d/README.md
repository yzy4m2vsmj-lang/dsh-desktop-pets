# emilia-live2d

艾米利亚 Live2D 桌宠（DSH 插件）。

**开箱即用需要先构建**：仓库不分发 Live2D 模型和 Cubism Core 运行时（版权原因），
`client.js` 是构建产物，也没有入库。请自备模型后运行构建：

```bash
cd ../../tools/emilia-live2d
pnpm install
node build.mjs
```

详见 [构建工程说明](../../tools/emilia-live2d/README.md)。

构建完成后再从 DSH「插件 → 添加插件 → 本地目录」安装本目录。
