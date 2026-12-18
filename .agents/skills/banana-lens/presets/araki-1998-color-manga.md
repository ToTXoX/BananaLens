# 风格预设：荒木飞吕彦（1998《黄金之风》彩漫原稿）

- **预设 ID**：`araki-1998-color-manga`
- **参考原型**：1998《周刊少年 Jump》荒木飞吕彦第五部原稿扫描件 + 集英社高饱和波普彩漫上色（Digital Colored Comics）
- **验证记录**：经过 V1（去油成功但佝偻丧尸）→ V2（救回雕塑仪态但漆皮反光回潮）→ V3（黑稿底色但发灰跑偏欧漫水彩）→ V4（重涂黑与波普撞色回归但落入 2018 TV 动画粗描边立绘）→ **V5 精准反转定稿**五轮无状态冷启动收敛。

---

## 一、五轴风格 DNA

1. **物理载体与年代**：1998 年《周刊少年 Jump》纸质手绘漫画原稿扫描件（带极轻微 90 年代印刷颗粒的平白扫图底，既不像现代贴纸过度光滑，也不发黄变水彩纸）。
2. **图层顺序（去油腻悖论核心）**：**黑白模拟蘸水笔墨线 + 30%–40% 面积的霸道纯黑涂黑（`beta`）死死压在最顶层**，高饱和波普平涂色彩垫在墨线底层。只要黑白骨架够粗暴、涂黑面积够大，高饱和色与刺眼纯白留白就不会显油腻；反之删少黑块或压素色彩就会变欧漫淡彩或塑料厚涂。
3. **笔触力学**：外轮廓必须为**细脆、锐利、带轻微手绘震颤与几何折角断笔的钢制蘸水笔（G 笔）细线**（绝非均匀粗黑矢量描边）。深层阴影为锯齿状实心纯黑涂黑，**粗暴横切过肢体与紧绷衣褶中央**，并散裂成长短疏密剧烈跳动的不规则排线（打破机械“梳子排线”）。
4. **色彩与去油留白**：高饱和 90 年代波普撞色（如电光钴蓝配荧光酸绿/洋红），肤色冷白浅粉、明暗切换生硬干脆；**亮面严格靠紧贴黑块边缘切出的未上色纯白纸面裂隙（`uncolored white paper gaps / slivers`）表现**，零喷枪渐变与塑料高光。
5. **骨相与动态**：第五部标志性的**纤细、阴柔、带神经质与古希腊雕塑高傲感的修长骨架**（窄腰、极细手腕、修长反关节折角手指、紧绷如第二层皮肤的块状褶皱服装）；面部带有明确纯黑结构刻线（重上下眼睑、鼻底死黑投影、厚唇竖纹与下唇底黑三角、颧骨纯黑切面线）；搭配广角近大远小透视与头/胸/胯反向扭转。

---

## 二、实测踩坑与禁用触发词（不可违反）

| 雷区词 | 实测退步后果 | 正向替代 |
| :--- | :--- | :--- |
| `Golden Wind`, `Vento Aureo`, `JoJo pose`, `touching glasses` | 被 2018 TV 动画立绘与普通二次元同人语料碾压 | `1998 Weekly Shonen Jump manga scan`, `Hirohiko Araki's late-1990s hand-inked G-pen style`, 客观拆解头胸胯反向扭转角度 |
| `digital coloring`, `sheen`, `fabric sheen`, `metallic`, `highlight bands`, `shine streaks` | 激活现代板绘喷枪与 PVC/漆皮塑料反光 | `flat high-contrast printed comic coloring sitting strictly beneath dominant black ink`, `uncolored white paper slivers carved abruptly next to black shadows` |
| `thick bold graphic outer outlines`, `clean`, `neat`, `precision`, `sleek` | 变成防抖拉满的 2018 动画贴纸粗描边 + 机械梳子排线 | `fine, razor-crisp, slightly tremulous hand-drawn steel G-pen outer contours with angular kinks`, `erratic, uneven-length hatching` |
| `coarse paper`, `chalky`, `muted washes`, `gaunt + contorted` | 钟摆过矫：前者变发灰欧漫水彩，后者人物佝偻变暗黑丧尸漫 | `flat white manga scan page with subtle 1990s print grain`, `lithe, razor-slender, androgynous aristocratic poise` |

---

## 三、Track A：纯文本通用模板（V5 完整 6 段式，替换 `{...}`）

**套用[七模块模板](../templates/prompt.md)**　先把固定画法记入 `STYLE`，再按下面的对应关系生成完整提示词。

把笔触、色块层次和 `{PALETTE}` 配色写入画风。`CHARACTER` 填入 `{SUBJECT}`，`STORY` 与 `STORYBOARD` 的姿态和视角填入 `{POSE_AND_FACE}`，`SCENE` 填入 `{BACKGROUND}`。按 `DIALOGUE` 与 `OUTPUT` 核对有无文字、画幅和色彩，避免套用黑白页的约束。

```text
Authentic 1998 Weekly Shonen Jump manga scan in Hirohiko Araki's late-1990s hand-inked G-pen style, colored strictly like an official Shueisha high-contrast pop-art comic page where raw analog black-and-white Japanese ink linework dominates 70% of the visual structure and sits strictly on top of flat printed color.

Brittle Analog Linework & Beta Carving: Outer contours are fine, razor-crisp, slightly tremulous hand-drawn steel G-pen lines with sharp angular kinks, abrupt pressure shifts, and crisp broken corners. Roughly 35% of the figure is carved by aggressive, jagged solid pitch-black ink blocks (beta) that cut starkly across the center of limbs and tight fabric folds, fracturing directly into erratic, uneven-length, scratchy directional hatching strokes rather than uniform shading.

High-Contrast Print Coloring: Loud, vivid 1990s pop-art comic palette—{PALETTE — 例如：electric cobalt-blue fitted jacket with sharp acid-green trim and vivid contrasting accents} paired with pale, stark peachy-white skin and abrupt, dry color transitions. Bright areas and sharp fabric light are rendered strictly by uncolored pure-white paper slivers carved right beside solid black ink blocks, with zero soft airbrushed gradients.

Part 5 Lean Silhouette & Outfit: {SUBJECT — 例如：A lithe, razor-slender, androgynous young man with a narrow waist, delicate thin wrists, spindly hyper-articulated angular fingers, sharp jagged locks of black hair, and thin rectangular glasses, wearing a tight high-collared Italian tailored jacket with asymmetrical seams and form-fitting trousers showing bulging sculptural manga folds}.

Dynamic Foreshortening & 1998 Araki Face: {POSE_AND_FACE — 例如：Caught in an intense, proud, hyper-flexible contrapposto runway twist with dramatic wide-angle foreshortening—torso pitched diagonally, hips shifted opposite, one spindly hand angled sharply toward the camera; unmistakable 1998 Araki facial carving with heavy-lidded intense eyes, bold lower eyelid rims, sharp nose bridge with stark black underside shadow, thick sculpted lips with vertical ink creases and a harsh black notch under the lower lip, and stark black triangular shadow cuts across high cheekbones}.

{BACKGROUND — 测试/立绘建议：Isolated on a plain flat white manga scan page with subtle 1990s print grain; strictly raw scanned 1998 manga ink over high-contrast flat print color, no modern anime shading, no airbrushed gradients, no text, no logos, no borders.}
```

---

## 四、Track B：局部垫图 + 极简指令（95%+ 还原度，配合 `--ref`）

裁切一张去掉封面文字、花瓣与背景的纯白底原版单人局部图作为 `--ref`：

```text
Match the exact 1998 hand-inked steel G-pen line fragility, 35% jagged solid pitch-black beta density, erratic sculptural hatching, vivid flat pop-art print colors, and uncolored white paper edge gaps of the reference image.
Draw a new original character: {CONCISE_SUBJECT_OUTFIT_POSE_UNDER_60_WORDS}.
Plain flat white manga scan background; no text, no logos, no borders.
```
