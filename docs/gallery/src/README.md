# 维护漫画画风库

在仓库根目录使用 Node.js 22 和 npm。第一次构建或依赖更新后运行 `npm ci`。日常更新只需运行 `npm run build`。

## 新增画风

在 [gpt-images](../../../gpt-images/README.md) 下新建一个文件夹。以下示例中，第一张图有配套原文，第二张图仅作参考。

```text
gpt-images/
└── my-style/
    ├── README.md
    ├── style.txt
    └── examples/
        ├── 午后.png
        ├── 午后.txt
        └── 晚风.jpg
```

1. 在 `README.md` 开头填写下面的 YAML 信息。介绍文字写在第二个 `---` 之后。
2. 在 `style.txt` 里放可直接复制的画风描述。
3. 把样图和生成它时使用的完整提示词放入 `examples/`，文件主名完全相同。没有原文就只放图。
4. 运行 `npm run build`。画风库网站、分类目录、每套画风的样图和提示词索引会一起更新。

```yaml
---
name: 午后速写
category: 插画
tags: [手绘细线, 平涂]
cover: 午后.png
---
```

- `name`、`category` 和 `tags` 必填。分类可以写「插画」或「漫画」，也可以新增。名称、分类、标签和图片标题都可以在网站搜索。
- `cover` 可省略。默认按文件名排序，取第一张图。指定时填写已有图片的完整文件名，不用另存封面。
- 黑白画风加 `color: false`。还可用 `artist` 标明画风来源，`position` 调整封面显示位置，`labels` 为图片指定展示标题。参考[火影复古彩绘](../../../gpt-images/naruto-retro-color/README.md)。
- 只读取每套画风 `examples/` 第一层的 PNG、JPG、JPEG、WebP 和同名 `.txt`。同一文件夹内的图片主名不能重复。没有配图的提示词会跳过。
- 目录和样图表格位于 `gallery:start` 与 `gallery:end` 注释之间。构建时只更新这段，介绍文字和通用指南写在这段之外。

## 网站与发布

[网站首页](../../index.html)内嵌图片、样式和脚本。[文字版索引](../README.md)和网站共用画风数据。网页「怎么用」中的 GPT-Images 指南读取[首页](../../../gpt-images/README.md#通用指南)的引用段。使用 `npm test` 检查自动收录规则。

Cloudflare Pages 从仓库根目录构建时，构建命令使用 `npm run build`，输出目录使用 `dist`，网站域名为 [lens.usdts.de](https://lens.usdts.de/)。本地构建也会更新 `out/BananaLens.html` 供预览，不会自动发布。

## Nano Banana

[Nano Banana 预设](../../../.agents/skills/banana-lens/presets/README.md)沿用原有格式。不同预设中的画风段、实验图和实发原文位置各异，由 [build.cjs](./build.cjs) 中的 `nano` 列表配对。调整预设内的代码块顺序时，需要核对取用的内容。

模型图标取自 Lobe Icons 的 [OpenAI](https://lobehub.com/icons/openai) 和 [Nano Banana](https://lobehub.com/icons/nanobanana)。SVG 和 [MIT 许可](../images/models/LICENSE) 随网站内嵌。
