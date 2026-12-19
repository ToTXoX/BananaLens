# 维护漫画画风库

网站首页是 [docs/index.html](../../index.html)。构建脚本同时更新[提示词索引](../README.md)和预览文件 `out/BananaLens.html`。编辑源文件后重新构建，手动修改生成的文件会被覆盖。

## 发布到 Cloudflare

网站域名为 [lens.usdts.de](https://lens.usdts.de/)。只需把生成的 `docs/index.html` 放在发布目录的根部，样图、样式和脚本都已内嵌。

使用 Cloudflare Pages 从仓库根目录构建时，构建命令填 `mkdir -p dist && cp docs/index.html dist/index.html`，输出目录填 `dist`。这样只发布画风库页面，其他项目文件保留在仓库中。

## 更新网页

在仓库根目录使用 Node.js 22 和 sharp 运行下面的命令。只在首次构建且缺少 sharp 时执行第一行。

```sh
npm install --no-save --no-package-lock sharp@0.35.5
node docs/gallery/src/build.cjs
```

- 编辑画风时先修改 [Nano Banana 预设](../../../.agents/skills/banana-lens/presets/README.md) 或 [GPT-Images 提示词库](../../../gpt-images/README.md)，再重新构建。
- [build.cjs](./build.cjs) 中的 `styles` 决定排序、画风段、示例图和原文对应关系。新增画风或调整预设内的代码块顺序时，核对画风段和示例原文。缺少对应原文时仅传入图片和名称。
- 「示例原文」只收录生成对应样图的完整提示词。网页「怎么用」里的说明取自 [GPT-Images 提示词通用指南](../../../gpt-images/guide.md)的引用段落。
- 卡片上的画风段供换题材使用，部分省略了人物和构图要求。示例原文保留原稿。网页使用 WebP 预览图，原图仍在各自的样例目录中。
- 本目录的 `page.html` 是构建模板。构建脚本将样图、样式和交互脚本写入网站首页，不会自动发布。
- 模型图标取自 Lobe Icons 的 [OpenAI](https://lobehub.com/icons/openai) 和 [Nano Banana](https://lobehub.com/icons/nanobanana)。SVG 和 [MIT 许可](../images/models/LICENSE) 随网站内嵌。新增模型时在 `build.cjs` 的 `modelIcons` 中登记文件名。
