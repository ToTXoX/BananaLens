# BananaLens 风格复刻实战手册

**前置必读**　先读 [Nano Banana 3 官方教程要点](./nano-banana-3-official-guide.md)。以下整理项目经验。触发词、段数、词数和主观贴合度只供试验参考，不能据此推断模型的固定权重或 API 限制。

---

## 一、将官方建议用于画风复刻

1. **把标签写成画面。** 与其堆叠 `masterpiece, 8k, best quality`，可写清主体正在做什么、画面裁到哪里、哪些细节要看得见。下文提供英文示例，交付语言按任务选择。
2. **写出目标质感。** 例如把「不要反光」换成「衣领整块铺黑，缝线处留细白缝」。只在确有排除要求时加短句。
3. **按媒介选择细节。** 官方教程中的肤质、布纹和镜头描述适用于写实摄影。转到黑白漫画时，重点可换成墨线收锋、纸面留白和衣褶排线。要求平白纸底时，删去与之冲突的颗粒描述。
4. **按主要偏差决定首句。** 复刻特定画风时，可先写年代、媒介和墨线与色块的关系。若主要偏差在景别或构图，可单独测试把镜头前置。已验证的预设保留固定段。
5. **分开验证与编辑。** 纯文字盲测每次发送完整提示词，不带图和历史。局部精修才引用底图或明确接续已有会话。若新请求没有上文，仅说「保持上一版」无法指定参照。

---

## 二、高危触发词雷区与正向替换表

| 想要的效果 | 高危触发词（冷启动易翻车） | 踩坑后果 | 推荐正向替换写法 |
| :--- | :--- | :--- | :--- |
| 硬朗光泽 / 亮面 | `sheen`, `fabric sheen`, `glossy`, `highlight bands`, `shine streaks`, `metallic` | 激活 3D/PVC 漆皮反光与油腻高光 | `uncolored white paper gaps carved sharply next to solid black ink shadows`（紧贴黑块的未上色纸白留白） |
| 彩漫上色 | `digital comic coloring`, `cel-shaded`, `marker`（单独使用） | 滑向现代厚涂板绘或廉价同人赛璐璐 | `colored like an official high-contrast printed comic page, flat opaque color sitting strictly beneath dominant black analog ink` |
| 利落手绘墨线 | `clean`, `neat`, `precision`, `disciplined`, `sleek`, `uniform`, `thick graphic outer outlines` | 抛光掉咬纸感，变成防抖拉满的 TV 动画矢量贴纸边 | `fine, razor-crisp, slightly tremulous hand-drawn steel G-pen lines with angular kinks and abrupt pressure shifts` |
| 奔放草稿感 | `detailed`, `intricate`, `refined`, `polished` | 画面过度精致僵硬，充满 AI 味 | `raw energetic ink sketch, rough unpolished brush strokes, intentionally loose and unrefined, expressive dry-brush gaps` |
| 原作年代感 | 衍生动画季名 / 梗词（如 `Golden Wind`, `JoJo pose`, `touching glasses`） | 被高频 TV 动画与普通二次元同人语料碾压 | `1998 Weekly Shonen Jump manga scan`, `off-balance contrapposto runway twist`, 直接客观拆解肢体与镜头角度 |
| 去油腻哑光 | 过度叠加 `coarse paper`, `chalky`, `muted`, `faded watercolor washes` | 钟摆过矫，把高对比日漫拉偏成灰扑扑的欧漫水彩 | 保留 `flat white manga scan page with subtle print grain` + 恢复 `30-40% solid pitch-black beta` + `vivid high-contrast flat color` |
| 排除杂物 | 末尾长串 `Exclude: oily skin, glossy 3D shading, smooth blended...` | 注意力衰减 + 反向激活油光 | 正文全程正向描述物理材质；末尾仅保留极简 `no text, no logos, no borders, no modern airbrushed gradients` |

---

## 三、从七个模块写成完整提示词

按[七模块模板](../templates/prompt.md)管理可复用内容。下方的长版、短版和带图指令展示不同的成文方式，段落数可按画面调整。

| 模块 | 写进提示词的位置 |
| --- | --- |
| `STYLE` | 年代、介质、运笔、阴影、色彩和留白。可展开成长版的前 3 段。 |
| `CHARACTER`、`SCENE` | 交代人物和环境。白底肖像可将背景放到末句。 |
| `STORY`、`STORYBOARD`、`DIALOGUE` | 单幅写一个瞬间，多格把动作、构图和台词逐格对应。 |
| `OUTPUT` | 开头说明单幅、单页或跨页，核对画幅参数、文字和阅读方向。 |

复测旧稿直接使用当时的原文。下面的英文示例用于选取表达，提交前去掉说明和占位符。

### 模式 1：完整 6 段式（约 250–350 词，适合含复杂原创角色/动态的纯文本模板）

下面是一个画风前置的示例，可按任务调整顺序和篇幅。

```text
[1. 物理媒介与图层总纲 — 首段定调]
Authentic <year> <publication/medium scan> in <artist/school> hand-drawn <tool> style,
where dominant analog black ink linework sits strictly on top of <coloring craft>.

[2. 笔触力学与阴影雕刻]
Outer contours are <contour behavior: fine/brittle/angular/rough> with <pressure & corner mechanics>.
Deep shadows are rendered as <beta ratio & edge shape: e.g. 30-40% jagged solid pitch-black ink blocks
cutting across forms>, fracturing into <hatching behavior: erratic uneven directional strokes>.

[3. 色彩工艺与去油留白]
<Palette & contrast level> with abrupt, dry color transitions.
Bright highlights are formed strictly by <uncolored white paper slivers carved beside black ink>
rather than blended shading.

[4. 主体骨相与服饰材质]
Subject: <proportions, build, silhouette, garment fit and fold behavior: e.g. tight sculptural folds>.

[5. 动态透视、情绪克制与结构刻线]
Pose & Expression: <objective head/torso/hip angle twist, wide-angle foreshortening or calm framing>,
<restrained or intense facial specifics, signature structural ink lines on cheekbones/eyelids/knuckles>.

[6. 画布底色与极简排除]
<Isolated on plain flat white/off-white paper with subtle print grain / or specific scene>.
Strictly 2D <medium>; no text, no logos, no watermarks, no borders.
```

### 模式 2：精简 4 段式（约 150–200 词，适合快速盲测与复用）
将第 2、3 段合并为「墨线与色彩工艺」，第 4、5 段合并为「主体造型与动态」。优先保留影响构图和角色辨识度的信息。

### 模式 3：Track B 局部垫图极简指令（<80 词，配合 `--ref`）
下方为单图示例。传入多张图时，按实际输入顺序逐张注明用途，例如图 1 提供人物造型，图 2 只提供线条和纸纹，再写角色、动作与分镜。

```text
Match the exact hand-inked line weight, solid black shadow density, hatching rhythm,
and printed paper texture of the reference image(s).
Draw a new original scene/character: <concise subject, outfit, pose, expression, camera angle>.
Plain white background; no text, no logos.
```

---

## 四、局部精修公式：Keep Clause（80% 满意时用）

当某张生成图整体风格和构图已经 80%+ 满意，只需改局部（如多了一只手、调整台词气泡大小、换表情或加道具）时，传入该图作为 `--ref`，使用：

```text
[One clear, surgical change] +
Keep the exact art style, analog ink linework, solid black ink density, character proportions,
clothing details, and overall composition identical to the reference image.
```
