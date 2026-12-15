# 风格解构与用户访谈指南

目标：把模糊的审美感觉（“高级感”“原稿味”“不要 AI 味”）翻译成 Nano Banana 能稳定执行的**物理介质、图层顺序、笔触力学与造型约束**。

---

## 一、五轴物理工艺解构法（适用于有参考图）

拿到用户的 1–3 张代表性原图后，**先忽略背景建筑、封面文字、花瓣特效与装帧边框**，聚焦人物或核心主体，从底层载体到表层造型依次拆解五个维度：

### 轴 1：物理载体与年代（Medium & Era）
决定底层渲染管线，是切断“现代数码板绘 / 3D 渲染”的第一道闸门。
- **问自己**：原稿是什么物理媒介？什么年代的印刷/显影工艺？
- **示例描述**：
  - `1998 Weekly Shonen Jump manga scan on flat white paper with subtle print grain`
  - `raw hand-drawn black-and-white Japanese manga manuscript on rough paper`
  - `1980s cel-animated OVA frame with slight film grain and painted gouache background`
  - `vintage Risograph print on uncoated matte stock with slight ink misregistration`

### 轴 2：图层顺序与主导权（Layer Order & Dominance）
决定“谁负责撑起画面立体感”。
- **核心问题**：体积感是由**墨线与涂黑**撑起（线主色辅），还是由**色块与笔触**撑起（色主线辅）？
- **示例描述**：
  - `analog black-and-white Japanese ink linework dominates 70% of visual structure, layered strictly on top of flat high-contrast comic coloring`
  - `thick opaque gouache brushstrokes build form directly with minimal dark outlines`

### 轴 3：笔触力学（Linework & Brush Mechanics）
细化到**具体工具 + 轮廓几何 + 起收笔能量**。
- **拆解项**：
  1. 工具类型：钢制蘸水笔（G-pen / Maru-pen）、枯笔毛笔（dry-brush）、粗记号笔、炭笔、铅笔。
  2. 轮廓走势：几何折线切面、轻微手绘震颤断线、奔放草稿飞白，还是流畅连续曲线。
  3. 粗细对比与起收笔：顿笔积墨（ink-pooling dwell stops）、尖锐出锋（sharp overshooting flicks）、狂草飞白。
- **反例提醒**：只要需要模拟手绘/印刷感，避开 `clean`, `neat`, `precision`, `sleek`, `uniform` 等把笔触“抛光”成现代矢量线的词。

### 轴 4：明暗、涂黑与留白逻辑（Shading, Beta & Highlights）
这是决定画面“油腻还是干爽”的胜负手。
- **阴影方式**：
  - 实心纯黑涂黑（`solid pitch-black ink blocks / beta`）占多大面积？（例如：5% 点缀 vs. 30–40% 霸道横切肢体中央）
  - 涂黑边缘形态：平滑几何边、锯齿刀劈边（`jagged, torn edges`），还是散裂成狂躁排线？
  - 排线形态（`hatching`）：顺应肌肉结构的短促羽毛排线、不规则长短跳动排线，还是网点纸（screentone）？
- **亮面与高光方式（最关键）**：
  - 是画上去的柔光/喷枪高光，还是紧贴黑块**刻意留出的未上色纸白裂隙**（`uncolored white paper gaps / slivers carved next to black shadows`）？
  - 色彩过渡是硬边色阶（`abrupt dry color transitions`），还是平滑渐变？

### 轴 5：造型骨相、服装力学与情绪克制（Anatomy, Drapery & Restraint）
防止 AI 自动把角色“美颜”成通用网红二次元脸或做出夸张的 AI 表情。
- **比例与骨相**：头身比、肩宽/腰细/手腕与指节特征（例如：纤细阴柔骨相 vs. 粗犷厚重骨架）。
- **标志性结构刻线**：脸颊阴影切线、重上下眼睑、鼻底死黑投影、厚唇竖纹、关节横纹。
- **服装与褶皱**：紧绷贴肉的块状锯齿褶皱 vs. 宽松写实垂坠褶皱。
- **动态拆解**：**严禁用高频梗词**（如 `JoJo pose`、`pushing up glasses`），改用客观的头/胸/胯反向扭转与镜头透视（`wide-angle foreshortening`）。
- **情绪与完成度减法**：AI 默认喜欢“极度精致 + 浮夸表情”。若原作偏草稿感或内敛，必须显式写明**减法指令**（如 `unpolished rough sketch energy, restrained understated expression, subtle quiet melancholy`）。

---

## 二、语料引力预检（Corpus Gravity Pre-Check）

在写首版提示词前，顺手检查目标风格是否存在**强干扰衍生语料**：
- 目标是**漫画原稿** → 是否存在热度更高的 **TV 动画版 / 手游立绘 / 3D 衍生图**？（若是，禁用动画季名与二次元梗词，改用“出版年份 + 刊物扫描件”）
- 目标是**复古胶片/手绘** → 是否混入了 `digital`, `4K`, `ultra-detailed`, `cinematic lighting` 等会把模型拉回现代 CG 管线的词？

---

## 三、无参考图时的用户访谈提纲（入口 B）

当用户没有参考图时，一次性提出 **4–5 个短问题**（提供选项降低回答负担）：

1. **目标载体与年代感**：更接近哪种画面？（如：黑白少年漫原稿 / 90 年代彩漫印刷 / 现代厚涂插画 / 水彩绘本 / 胶片动画截图 / 摄影风格）
2. **参考坐标（可选）**：有没有最接近感觉的画师、作品、杂志或电影？如果知道具体哪个时期/卷数更好。
3. **笔触与完成度**：希望偏**奔放粗粝、带草稿随意感**，还是**干脆利落、线条精密**？希望线条主导还是色块光影主导？
4. **色彩与氛围基调**：高饱和强撞色、低饱和哑光、纯黑白高反差，还是柔和淡彩？人物情绪偏向**克制内敛**还是**强张力爆发**？
5. **用途与画幅**：用来画单张角色/概念图，还是多格漫画/系列连载？（若为漫画，先确认阅读方向、对白语言与是否需要先过分镜脚本）

**访谈收尾动作**：
- 将用户回答压缩成一张《Style Anchor 草案》（包含 3–5 个核心正向工艺词 + 2–3 个防 AI 味减法词）。
- 用 Nano Banana API 生成 **1–2 张探针图（Probe）**（例如 Probe A 偏粗粝原稿、Probe B 偏清晰硬朗），请用户选定基准图或指出“哪部分对、哪部分跑偏”，随即转入正式的盲测逼近闭环。
