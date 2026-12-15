# Nano Banana 提示词工程法则

本手册区分 **Google 官方指南背书规则** 与 **风格复刻实操经验**，避免混淆依据。

---

## 一、四大底层机制（官方背书 + 实操体感）

1. **结构化自然语言替代标签堆砌**（官方建议：*Write a narrative scene, not keywords*）
   - Nano Banana 基于 Gemini 原生多模态语义理解，对完整、清晰的英文句段响应远优于逗号拼接的扩散模型标签词堆（不要使用 `(word:1.5)` 语法或 `masterpiece, 8k, best quality`）。
2. **正向框架为主，极简排除为辅**（官方原文：*Favor positive framing — with targeted exceptions*）
   - 直接描述画面中**物理上存在什么**，把否定句严格留给干净的排除项（`no text, no logos, no watermarks, no borders`）。
   - 长提示词末尾堆砌 `no glossy, no 3D, no oily skin, no airbrushed gradients` 不仅注意力稀释，还容易触发**粉红大象效应（语义泄漏）**，反向激活油光特征。
3. **具体物理介质与不完美纹理破除塑料感**（官方排查建议）
   - 官方明确将 `airbrushed skin` 和 `CGI sheen` 列为塑料感元凶；用具体纸张纹理、油墨颗粒、笔触顿挫、织物折痕等真实物理工艺词锁定 2D 印刷/手绘质感。
4. **核心风格前置（风格复刻实操经验）**
   - 官方通用场景公式通常将 Style 放在末尾（`Subject → Action → Setting → Composition → Style`）；但在**专攻复刻特定画师/印刷工艺**的实战中，把**“年代载体 + 图层顺序”放在首段第一句**，在体感上最容易在构图初期锁死全局质感底色，防止后文长篇人物动作描写冲淡风格权重。
5. **多轮上下文视觉记忆（官方特性：*Multi-turn consistency*）**
   - 同一对话流中模型会自动延续前文图片与修改指令——这在**局部精修**时是优势，但在**验证通用提示词**时会制造“隐式垫图幻觉”。因此校准提示词必须走**无状态单轮 API 调用**。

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

## 三、定稿提示词架构公式

### 模式 1：完整 6 段式（约 250–350 词，适合含复杂原创角色/动态的纯文本模板）

按权重依次排列：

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
合并第 2+3 段为“墨线与色彩工艺”，合并第 4+5 段为“主体造型与动态”，总词数控制在 200 词内，减少长文本注意力稀释。

### 模式 3：Track B 局部垫图极简指令（<80 词，配合 `--ref`）
当传入 1–3 张已裁掉文字与背景的纯净参考图时，**不要重复堆砌长篇画风形容词**（避免与参考图打架），只写简短绑定指令 + 角色/动作/分镜：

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
