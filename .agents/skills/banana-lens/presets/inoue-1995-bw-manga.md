# 风格预设：井上雄彦（1995–1996 后期黑白漫内页原稿）

- **预设 ID**：`inoue-1995-bw-manga`
- **参考原型**：1995–1996《周刊少年 Jump》井上雄彦《灌篮高手》山王战时期黑白内页
- **验证记录**：`gemini-nano-banana-3` 无状态纯文本冷启动 V1 → V2 → V3（退步定位）→ V4 收敛，并已通过原创女角色单图与 16:9 女排带场景四格跨页泛化验证。

---

## 一、五轴风格 DNA

1. **物理载体与年代**：1995 少年漫纯 1-bit 黑白内页印刷，纯黑墨水落在 **100% 纯平 `#FFFFFF` 白底**上，零纸纹灰雾、零四角暗角、零水彩/灰度晕染。
2. **图层顺序**：干脆的纯黑 G 笔墨线 + 大面积纯白纸面留白 + 头发/眉眼实心涂黑（`beta`）主导 95% 画面；机械平网点（flat halftone dot screentone）仅克制地点缀在球衣滚边、针织开衫或次要背景墙面，**人物面部与皮肤严禁贴灰网**。
3. **笔触力学**：高度凝练、黑白反差干脆的 1990 年代漫画图形笔法（拒绝现代精细针管笔素描风）；颈部、鼻底、下唇下缘与衣褶采用**间距清晰、笔笔分明的纯黑短平行排线**（`evenly-spaced pure-black short parallel pen-hatch ticks with clear white paper gaps`）。
4. **涂黑与高光**：头发为大块沉稳实心纯黑，仅顺发流留出极稀疏、利落的白色细缝；男性眉毛为块状实心粗眉，女性眉毛柔和简练；瞳孔纯黑内仅留一颗清晰小白点。
5. **骨相与情绪**：
   - **男性**：扎实方正的 90 年代运动骨骼感（非现代尖下巴美型男），真实宽鼻、厚实自然嘴唇、粗实上眼睑 + 清晰眼白，运动场景可加手绘 U 形水滴汗珠。
   - **女性**：1995 晴子/彩子系圆润写实骨相（拒绝尖下巴萌系大眼），自然清澈克制的真实眼神。

---

## 二、实测踩坑与禁用触发词（不可违反）

| 雷区词 | 实测退步后果 | 正向替代 |
| :--- | :--- | :--- |
| `ink-print grain`, `dry`, `slightly raw` | 诱发背景发黄发脏带暗角、颈部出现灰色水彩脏晕（V3 退步根因） | `pure 1-bit black-and-white`, `completely pure, uniform stark white (#FFFFFF) background with zero paper tint, zero vignette, and zero gray wash` |
| `delicate thin`, `ultra-fine hairlines for individual brow hairs` | 跑偏成现代精致素描同人/帅哥肖像，丢掉 1995 少年漫干脆图形感 | `confident, economical, high-contrast 1990s manga dip-pen linework`, `bold chunky eyebrows`（男）/ `soft natural dark eyebrows drawn with economical black ink strokes`（女） |
| `avoiding heavy outlines` | 否定式触发“粉红大象效应”，下颌线反而画粗 | 直接正向写清笔法，不堆砌否定词 |
| `The First Slam Dunk`, `Vagabond`, `sumi-e`, `anime` | 分别拉向 2022 3D 剧场版、后期水墨毛笔或 90 年代彩色动画 | 锁定 `1995 Weekly Shonen Jump` + `1-bit black-and-white interior page G-pen ink` |

---

## 三、Track A：纯文本通用模板（锁死风格段，替换 `{...}`）

**套用[七模块模板](../templates/prompt.md)**　先把固定画法记入 `STYLE`，再按下面的对应关系生成完整提示词。

固定 G 笔线、实黑、短排线和白纸。`CHARACTER` 填入 `{SUBJECT}`，`STORY` 的动作和表情填入 `{EXPRESSION_AND_POSE}`。`{BACKGROUND_OR_PANEL}` 用于 `SCENE` 与 `STORYBOARD`，多格时按格加入 `DIALOGUE`。按 `OUTPUT` 选择单幅或跨页，跨页时去掉单幅的无边框、无字要求。

```text
Pure 1-bit black-and-white 1995 Japanese shonen manga interior page drawing in Takehiko Inoue's mid-1990s Slam Dunk manga ink style, rendered strictly in crisp solid pitch-black G-pen ink on a completely pure, uniform stark white (#FFFFFF) background with zero paper tint, zero vignette, and zero gray wash.

Graphic Manga Ink Economy: Confident, economical, high-contrast 1990s manga dip-pen linework—crisp, clean, unhesitating pure-black ink lines defining facial structure with graphic simplicity rather than over-rendered fine-art portraiture. Shading beneath the jawline, along the neck, nose underside, beneath the lower lip, and around clothing folds is carved strictly with sparse, distinct, evenly-spaced pure-black short parallel pen-hatch ticks with clear white paper gaps between strokes—zero soft gray smudges, zero pencil-like faint strokes, and zero cross-hatching. Solid pitch-black ink fills (beta) form calm, substantial black hair masses broken only by sparse, crisp, clean white ink slivers following the hair's natural curve.

Strict Monochrome Contrast: Pure stark black ink and pure flat white paper only; zero grayscale gradients, zero airbrushed shading, zero ink wash smears, and zero off-white paper grain. Only minimal flat uniform light-gray halftone dot screentone appears on secondary clothing trim or background accents.

Authentic 1990s Inoue Character Anatomy: {SUBJECT — 男角色强调 solid, slightly square-jawed athletic bone structure, bold chunky eyebrows, broad realistic nose; 女角色强调 natural, gently rounded realistic 1990s facial bone structure (not a pointy modern moe anime V-chin), soft natural dark eyebrows, realistic nose and soft natural lips with a small short black shadow tick beneath the lower lip}.

Expression & Framing: {EXPRESSION_AND_POSE — 强调 clean bold curved upper eyelid line, light minimal lower eyelid line, clear visible white sclera, medium-sized dark realistic irises with a small sharp white dot; restrained grounded human focus; 运动场景可选加 a few simple hand-inked U-shaped teardrop sweat beads}.

{BACKGROUND_OR_PANEL — 单图角色：Isolated on a 100% pure flat solid #FFFFFF white background with no scenery, no shadows on background, no paper texture, no panel borders, no speech bubbles, no text, and no color. / 多格漫画页则补充 right-to-left 格位、极简纯黑线场景、干净白色格间留白与极简竖排简体中文对白}
```

---

## 四、Track B：局部垫图 + 极简指令（配合 `--ref`）

```text
Match the exact 1-bit pure black-and-white 1995 G-pen manga ink linework, pure flat #FFFFFF white background, spaced parallel black pen-hatch ticks, calm solid-black hair beta, and restrained flat halftone dot screentone of the reference image.
Draw: {CONCISE_SUBJECT_POSE_OR_COMIC_PANELS}.
Strictly 2D pure black ink on pure flat white paper; zero gray wash, zero paper tint, no color.
```
