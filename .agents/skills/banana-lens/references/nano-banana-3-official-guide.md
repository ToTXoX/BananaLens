# Nano Banana 3 官方教程要点（前置必读）

设计、复用、优化或诊断提示词前先读本页，包括直接调用预设的任务。以下为 Google 官方资料的中文摘要，示例由 BananaLens 编写。核对日期为 2026-12-18。

## 官方原文

| 要解决的问题 | 优先查阅 |
| --- | --- |
| 怎样写场景、控制风格、修改局部、处理常见偏差 | Google Cloud [Nano Banana 3 提示词教程](https://cloud.google.com/blog/products/ai-machine-learning/ultimate-prompting-guide-for-nano-banana) |
| 如何组织空间、指定多图用途、选择画幅和清晰度 | Google Cloud [图像生成最佳实践](https://docs.cloud.google.com/gemini/platform/models/capabilities/gemini-image-generation-best-practices?hl=en) |
| 模型能力、参数、输入输出和多轮请求 | [Gemini API 图像生成文档](https://ai.google.dev/gemini-api/docs/image-generation) · [Google Cloud Nano Banana 3 开发者指南](https://docs.cloud.google.com/gemini/platform/models/guides/gemini-nano-banana-3) |

日常写提示词可直接使用本页。涉及版本变化、具体参数或能力边界时，按所用 Google 官方 API 查阅最新文档。若摘要与现行文档不一致，以官方文档为准。

## 一、从零生成

按[官方提示词教程](https://cloud.google.com/blog/products/ai-machine-learning/ultimate-prompting-guide-for-nano-banana)和[生成最佳实践](https://docs.cloud.google.com/gemini/platform/models/capabilities/gemini-image-generation-best-practices?hl=en)检查画面信息。

1. **先说明用途与画面。** 用连贯的语句写清主体、动作、环境、构图、风格和交付要求。写出可见关系，尤其是谁在看谁、谁挡住谁、哪里需要留白。
2. **按任务安排顺序。** 机位或光线决定画面时，可先写视角、景别和光源。复杂场景可从背景写到中景、前景。测试画风时分别控制镜头和绘画媒介，避免两者同时漂移。
3. **用可见特征描述目标。** 把「有质感」落实到材料、表面和光线。优先描述想看到的状态。要删除某件物品、排除额外文字等明确要求，可用简短否定句。
4. **文字和色彩要可核对。** 用引号逐条标出实际文案，交代位置、语言、字形与用途。需要指定颜色时给出 HEX 值和对应区域。交付前检查拼写、位置和颜色。

**漫画示例（自拟）**

> 生成一格横向黑白漫画。平视近景，右侧女孩握着筷子，手停在嘴边，眼睛已转向左侧同伴。窗框用细线轻带，黑发整块铺墨，脸颊留白。右上方的竖排气泡只写「你先吃」。

## 二、已有图片时怎么改

从[官方教程的编辑与多轮工作流](https://cloud.google.com/blog/products/ai-machine-learning/ultimate-prompting-guide-for-nano-banana)提炼四个动作。

1. **点名目标。** 用图号、位置或标注消除歧义。多图时给每张图明确分工，说明哪些特征可以采用、哪些无需沿用。
2. **一次改一处，末尾列出保留项。** 指明改动结果，再列出不能变的构图、角色、光线或既有细节。保留指令需要有实际输入图或可用的上文。
3. **选对控制方式。** 文字足以描述的修改先用文字。位置不清时可用标注，区域边界要求严格时可用蒙版。需要真正透明、分层、可编辑 SVG 或放大时，同时选择对应的 API 功能。
4. **从认可的原图分支。** 关键变体尽量从清晰底图出发，经过一两次修改就复查。避免沿多次修改后的图持续派生，定稿后再放大。

**双图编辑示例（自拟）**

> 以图 1 为底图。图 2 只提供衣料的斜纹排列。仅把图 1 左侧人物的外套换成这种斜纹。保留图 1 的人物脸型、动作、衣褶方向、背景、构图和对白。

## 三、选择生成设置

依据[生成最佳实践](https://docs.cloud.google.com/gemini/platform/models/capabilities/gemini-image-generation-best-practices?hl=en)与[开发者指南](https://docs.cloud.google.com/gemini/platform/models/guides/gemini-nano-banana-3)，以下建议适用于 `gemini-nano-banana-3`。

- **画幅和分辨率**　版式固定时显式指定宽高比。快速试稿可从 1K 开始，文字密集或需要看清细线时优先试 2K。把构图问题留在试稿阶段解决。
- **思考等级**　快速草稿可用 `MINIMAL`，常规任务用 `MEDIUM`，复杂排版、多语言文字或分层对齐可考虑 `HIGH`，同时考虑耗时和成本。
- **上下文**　独立生成与多轮编辑分开处理。直接请求若需要延续前文，应按文档传入所需历史。使用有状态会话时，确认接续的是目标版本。

## 四、连续偏差时先查什么

以下为 BananaLens 根据[官方常见问题排查](https://cloud.google.com/blog/products/ai-machine-learning/ultimate-prompting-guide-for-nano-banana)整理的检查顺序。

| 画面现象 | 下一步 |
| --- | --- |
| 构图偏远、人物关系不清 | 先明确裁切位置、视线和前后遮挡，删掉与画面无关的要求 |
| 画风像贴纸、表面反光过强 | 回到目标媒介，写清反光、墨块或留白具体落在哪里。检查光源描述是否矛盾 |
| 参考图互相干扰 | 逐图限定用途，检查图号与实际输入顺序 |
| 修改牵连其他区域 | 缩小修改目标，补上保留项，必要时改用标注或蒙版 |
| 多轮后细节发软 | 回到最近认可的清晰底图重新分支，最后放大 |

## 五、在 BananaLens 中应用

- **官方建议**用于选择生成方式和组织画面描述。上述写作顺序可按任务调整。
- **项目经验**见[风格复刻实战手册](./nano-banana-rules.md)和[预设库](../presets/README.md)。保留已验证的预设固定段。画风前置、段数、词数和每轮修改量都是项目方法，不属于 Google API 限制。
- **待验证假设**写入 `iteration-log.md`，注明预期变化和对照版本。用户要求纯文字测试时，只提交完整文本，不传图、不接续对话。将带图编辑和纯文字测试的结果分别记录。
