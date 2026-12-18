# 风格预设：芥见下下（粗粝奔放黑白草稿漫）

- **预设 ID**：`akutami-raw-sketch-manga`
- **参考原型**：芥见下下（jjxx）《咒术回战》新宿决战期（约 236–237 话）粗粝狂放黑白漫画原稿
- **验证记录**：经过多页完整黑白分镜实战迭代验证；核心突破在于**打破 AI 直出“笔触过于精致僵硬 + 表情夸张浮夸”的两大通病**，以质感减法词 + 先磨极简留白分镜锁住原作呼吸感。

---

## 一、五轴风格 DNA

1. **物理载体与年代**：高反差黑白日本暗黑少年漫原稿，极强粗粝手绘纸感，**几乎不用平滑机械网点纸**，以原生态狂放墨迹主导。
2. **图层顺序**：纯黑白强对比（`high-contrast black and white, dramatic chiaroscuro`），大面积实心重墨块（`heavy solid black ink fills`）与极简大留白（`vast stark white negative space`）形成窒息级节奏反差。
3. **笔触力学（去 AI 精致僵硬的核心）**：**像草稿一样的随意感、笔触极其奔放简约**——粗粝未打磨的重墨线条（`raw energetic ink sketch, rough unpolished heavy ink linework`）、狂躁刮擦排线替代网点（`frantic scratchy cross-hatching instead of screentones`）、粗犷枯笔飞白（`rough dry-brush strokes`）与自然泼墨污渍（`ink splatters and smudges`）。**场景和人物切忌描绘得过于细致和精致**。
4. **镜头与构图节奏**：动作格用极端广角动态透视、夸张近大远小与速度线（`extreme dynamic wide-angle perspective, exaggerated foreshortening, kinetic speed lines`）；情绪/告别/转场格则陡然切换为**极简构图 + 大面积纯白留白或狂暴枯笔烟雾**。
5. **人物与情绪克制**：棱角锐利的五官与轮廓（`sharp angular features`）；**情绪必须压住浮夸感**——除非明确画狂气爆发，否则默认走“表情不要太夸张，平淡、冷彻或克制的忧伤/寂寥”，用沉默、半垂眼睑与背影替代咆哮式台词。

---

## 二、核心“去 AI 味”咒语词（实测高杠杆）

- **破除精致僵硬感**：
  - 中文：`保留原作那种草稿一样的随意感，笔触要极其奔放、简约，场景和人物不要描绘得过于细致和精致`
  - 英文：`raw energetic ink sketch, rough unpolished heavy ink linework, loose sketchy spontaneity, intentionally unrefined and minimal detail, rough dry-brush strokes, ink splatters and smudges`
- **压住表情浮夸感**：
  - 中文：`表情不要太夸张，一种克制的忧伤 / 极致的平静与寂寥`
  - 英文：`restrained understated expression, quiet understated melancholy, calm detachment rather than exaggerated melodrama`
- **分镜铁律**：先写完精简文字分镜、删掉直白解释性台词、核查特殊解剖设定（如四手四眼数量连续性），再带着本预设逐页出图。

---

## 三、Track A：纯文本通用模板（单图或单页漫画，替换 `{...}`）

**套用[七模块模板](../templates/prompt.md)**　先把固定画法记入 `STYLE`，再按下面的对应关系生成完整提示词。

保留粗笔、飞白和刮擦排线。填写 `{SUBJECT_OR_PAGE_STORYBOARD}` 时，单幅合并 `CHARACTER`、`SCENE`、`STORY` 和构图，多格按 `STORYBOARD` 排列镜头，并将对应动作与 `DIALOGUE` 放在各格内。用 `OUTPUT` 核对方向、语言和画幅。

```text
Authentic high-contrast black-and-white Japanese dark shonen manga manuscript page by Gege Akutami (Jujutsu Kaisen late-arc 237 style), executed as a raw, energetic, intentionally unpolished hand-drawn ink sketch on stark white paper.

Raw Brushwork & Anti-Polish Craft: Loose, spontaneous, rough-sketch energy with wildly expressive, unrestrained black ink brushwork—intentionally avoiding overly tidy, polished, or finely detailed rendering of characters and backgrounds. Rough unpolished heavy ink linework, frantic scratchy cross-hatching instead of smooth screentones, aggressive dry-brush strokes with white dry-brush gaps, heavy solid black ink fills, and raw ink splatters and smudges. Dramatic chiaroscuro with bold stark white negative space.

Visual Dynamics & Restraint: Sharp angular character features and gritty raw sketch aesthetic. Action panels use extreme dynamic wide-angle perspective, exaggerated foreshortening, and kinetic speed lines; quiet emotional beats drop into minimal sparse ink strokes and vast empty white breathing room. Facial expressions stay strictly understated and restrained—quiet melancholy, calm stillness, or subtle wry smile rather than exaggerated anime over-acting.

{SUBJECT_OR_PAGE_STORYBOARD — 若单图写主体/姿态/极简背景；若多格漫画写清：Japanese manga page layout read strictly from right to left, Simplified Chinese vertical dialogue text in clean hand-drawn speech bubbles，并按 【P1-1】【P1-2】【P1-3】 列出每格景别、精简台词、留白与解剖细节（如四手四眼务必显式写明数量）}

Strictly 2D raw monochrome black-and-white Japanese manga ink sketch; no color, no smooth digital vector lineart, no glossy gradients, no overly refined detailed illustration look.
```

---

## 四、Track B：连载逐页一致极简指令（配合 `--ref`）

第 1 页定型后，将最佳页作为 `--ref` 传入后续页面：

```text
Match the exact raw energetic rough-sketch ink linework, loose unrestrained dry-brush texture, heavy solid black ink fills, scratchy hatching, minimalist unpolished detail level, and character designs of the reference manga page.
Draw the next black-and-white manga page (read strictly right to left, Simplified Chinese vertical dialogue):
{CONCISE_PAGE_STORYBOARD_WITH_PANEL_NUMBERS_AND_LEAN_DIALOGUE}
Keep expressions restrained and subtle; generous stark white negative space; strictly monochrome black ink on white paper, no color.
```
