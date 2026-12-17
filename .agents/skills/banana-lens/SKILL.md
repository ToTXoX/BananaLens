---
name: banana-lens
description: >-
  Stylized image-generation and prompt-convergence skill powered by the Nano Banana
  (Gemini Image) API. Use whenever the user wants to replicate a specific manga,
  illustration, or visual art style, anchor a style from reference images or an
  interactive interview, iteratively converge prompts toward a target style without
  "AI sheen / corpus collapse", or produce style-consistent illustrations and comic
  pages via the Nano Banana API.
---

# BananaLens — 风格锚定与 Nano Banana 逼近出图技能

一套面向 Agent 的**物理工艺解构 + 无状态冷启动盲测 + 控制变量逼近**出图工作流。通过 Nano Banana（Gemini Image）API 将隐性画风转化为可稳定复现的提示词模板或局部垫图生产线，消除直出时常见的“油腻反光、AI 塑料感、衍生动画污染、笔触过于工整僵硬”问题。

## 目录导航（按需加载）

- **内置风格预设**：[presets/README.md](./presets/README.md) — 井上雄彦 1995 黑白漫、[岸本齐史《火影忍者》第二部黑白内页（上海第二版）](./presets/kishimoto-2009-bw-manga.md)、[藤本树《蓦然回首》黑白内页](./presets/fujimoto-look-back-bw-manga.md)、荒木飞吕彦 1998 彩漫、芥见下下粗粝黑白草稿漫，点名即可直接复用
- **风格解构与用户访谈**：[references/style-deconstruction.md](./references/style-deconstruction.md) — 5 轴物理工艺拆解法 + 无参考图时的低摩擦访谈提纲
- **Nano Banana 提示词法则**：[references/nano-banana-rules.md](./references/nano-banana-rules.md) — 正向框架、触发词雷区替换表、6 段/4 段式提示词公式与多轮 Keep Clause
- **盲测诊断与纠偏手册**：[references/convergence-diagnostics.md](./references/convergence-diagnostics.md) — 5 类典型坍缩（衍生动画污染、油腻反光、矢量过滑、钟摆过矫、AI 过度精致/浮夸）与实测案例
- **漫画分镜前置加挂**：[references/comic-storyboard-addon.md](./references/comic-storyboard-addon.md) — 生成多格/连载漫画前必做的情绪、台词减法、留白与连续性校验
- **工作区模板**：[templates/style-anchor.md](./templates/style-anchor.md)、[templates/iteration-log.md](./templates/iteration-log.md)
- **Nano Banana API 执行脚本**：[scripts/nano_banana.py](./scripts/nano_banana.py)

---

## 核心原则（不可违反）

1. **先锚定风格，绝不直接盲画**：进入出图前，必须先通过“参考图解构”或“用户风格访谈”产出并确认 `style-anchor.md`。
2. **用物理工艺与图层顺序替代审美形容词**：不要堆砌 `detailed, masterpiece, dynamic`；明确写出**年代与印刷载体、笔具与笔触力学、墨线与色彩的图层压盖关系、实心涂黑/排线/纸面留白**。
3. **验证与生成严格解耦（双上下文冷启动闭环）**：
   - **Critic（本 Agent）**：持有原始参考图、`style-anchor.md` 与 `iteration-log.md`，负责并排视觉诊断与定点改词。
   - **Generator（`scripts/nano_banana.py`）**：纯文本校准轮次**严禁携带参考图和聊天历史**，每次都是 100% 无状态冷启动（Zero-Shot），彻底消除“同对话隐式垫图红利”。
4. **控制变量迭代**：每轮盲测后只针对 **1–2 个最明显的视觉偏差**改词，冻结已经达标的维度，记录到 `iteration-log.md`，严禁整段推倒重写导致来回摆动（钟摆效应）。
5. **正向定义为主，极简排除为辅**：遵循 Nano Banana 官方 `Favor positive framing — with targeted exceptions` 原则，用具体物理形态（如 `uncolored white paper gaps`）替代末尾长串否定词（防语义泄漏/粉红大象效应）。

---

## 执行工作流

在项目输出目录（默认 `./banana_runs/<project_slug>/`）下维护 `style-anchor.md`、`iteration-log.md` 与各轮生成图。

### 阶段 0：前置环境检查

运行一次环境检查确认脚本、API Key 和 Base URL 就绪（支持 `GEMINI_API_KEY` / `GOOGLE_API_KEY`，以及自定义代理 `GEMINI_API_BASE_URL` / `GEMINI_BASE_URL` / `GOOGLE_GEMINI_BASE_URL`、`--base-url`、`--auth-mode`）：

```bash
python .agents/skills/banana-lens/scripts/nano_banana.py --check-env
```

若缺少 API Key，直接告知用户配置 `GEMINI_API_KEY`（或复制 `.env.example` 为 `.env` 填入），不要猜测或伪造密钥。

---

### 阶段 1：风格锚定（三入口）

先判断用户目标是否命中内置预设或已提供参考图；若信息不足，读取 [references/style-deconstruction.md](./references/style-deconstruction.md)。

- **入口 0 — 命中内置预设（最快复用）**：
  1. 先查 [presets/README.md](./presets/README.md) 是否已有匹配风格。「岸本黑白漫」「疾风传漫画内页」「上海第二版」对应 [kishimoto-2009-bw-manga](./presets/kishimoto-2009-bw-manga.md)，默认使用纯文字模板。
  2. 「藤本树画风」「蓦然回首黑白漫」「川渝番外画风」对应 [fujimoto-look-back-bw-manga](./presets/fujimoto-look-back-bw-manga.md)，默认纯文字。指定藤本树其他作品时按该作单独校准。
  3. 若命中，读取对应预设文件，核对验证范围，保留固定段，仅按用户需求替换主体、姿态和分镜槽位。出现新偏差时再进入阶段 3 微调。

- **入口 A — 用户已提供 1–3 张参考图（首选）**：
  1. 用 `read_file` 仔细查看参考图，**忽略背景建筑、封面文字与装饰元素**，只看主体本体。
  2. 按 5 轴拆解：**① 物理载体与年代 → ② 图层顺序与主导权 → ③ 笔触力学 → ④ 明暗/涂黑/留白逻辑 → ⑤ 造型骨相与情绪克制度**。
  3. 识别潜在的**语料引力雷区**（如：某漫画的 TV 动画版标签、易触发塑料反光的词），写入 `style-anchor.md`。
  4. 向用户简明呈现拆解出的“核心风格 DNA + 避坑项”，确认方向无误后再进入首测。

- **入口 B — 用户暂无参考图（交互式访谈锚定）**：
  1. 提出 **3–5 个精炼问题**（可一次问完，避免冗长问卷）：目标媒介/年代质感、最接近的画师或作品气味、笔触偏粗粝奔放还是精致细腻、上色与光影工艺、情绪氛围与应用场景（单人插画 / 多格漫画）。
  2. 提炼 3–5 个“高杠杆质感词 + 减法约束”（例如：“草稿一样的随意感、笔触奔放、画面不要过于精致、表情克制”）。
  3. 生成 1–2 张不同微调方向的探针样图让用户挑选一张作为**视觉锚点（Synthetic Reference）**，确认后再固化 `style-anchor.md`。

> **若目标是漫画分镜 / 多格连载**：在开始批量出图前，必须先执行 [references/comic-storyboard-addon.md](./references/comic-storyboard-addon.md) 锁定文字分镜（情绪基调、台词减法、景别与留白、人物连续性）。

---

### 阶段 2：去干扰冷启动首测（V1）

1. 读取 [references/nano-banana-rules.md](./references/nano-banana-rules.md)，按 **6 段式（或 4 段精简式）结构**拼装 V1 纯文本英文提示词，保存为 `prompts/v1.txt`：
   - **首段定调（经验法则）**：将物理载体、年代扫描件与“墨线/主媒介压在色彩之上”的图层顺序写在第一句。
   - **去干扰建议**：前 1–2 轮校验画风时，建议采用单一主体 + 纯净纸底（如 `isolated on a plain flat off-white paper background, no scenery, no text`）切断环境光污染；若用户明确要求带场景测试则尊重用户要求。
2. 调用 Nano Banana API 执行**无状态纯文本冷启动**：

```bash
python .agents/skills/banana-lens/scripts/nano_banana.py \
  --prompt-file banana_runs/<slug>/prompts/v1.txt \
  --out banana_runs/<slug>/renders/v1.png \
  --aspect-ratio 3:4
```

---

### 阶段 3：并排诊断与控制变量逼近循环（V2 → Vn）

每轮执行严格闭环，通常 **3–5 轮**收敛：

1. **视觉验收**：用 `read_file` **同时查看原始参考图与本轮生成图 `renders/vN.png`**（无参考图时对照已锁定的探针图和 `style-anchor.md`）。
2. **偏差定位**：读取 [references/convergence-diagnostics.md](./references/convergence-diagnostics.md)，按 5 轴打分并定位 **最致命的 1–2 项偏差**（对照 5 类典型坍缩：衍生动画污染 / 油腻反光 / 矢量过滑与梳子排线 / 钟摆过矫 / AI 精致僵硬与表情浮夸）。
3. **冻结 + 定点手术**：
   - 明确列出本轮**必须冻结保留**的已生效词句。
   - 仅修改 **1–2 个变量**（例如把 `thick graphic outlines` 改为 `fine, razor-crisp, slightly tremulous steel G-pen lines`；删掉触发油光的 `sheen` / `digital coloring`）。
   - 将本轮诊断、改动点、保留项写入 `iteration-log.md`。
4. **重新无状态冷启动出图**：保存 `prompts/v{N+1}.txt` 并调用 `nano_banana.py` 生成 `renders/v{N+1}.png`。
5. **用户检查点与收敛判定**：
   - 当 5 轴整体贴合度达到目标（纯文本通常稳定在 **80%–85%+**），或迭代满 3 轮出现明显方向取舍时，向用户展示最新图 + 简明差异总结，由用户确认**定稿 / 继续微调 / 切换垫图轨道**。
   - 若连续两轮出现**钟摆效应**（改 A 坏 B、改 B 坏 A），立即停下向用户说明两版各自成功的模块，提议采用**杂交融合**或切换至 **Track B（局部垫图）**。

---

### 阶段 4：定稿与双轨生产落地

风格收敛后，按用户的实际使用场景输出最终资产：

| 落地轨道 | 适用场景 | 交付物 | API 调用方式 |
| :--- | :--- | :--- | :--- |
| **Track A：纯文本通用模板** | 抽卡探索、原创角色、多变动作与构图（还原度 ~80–85%） | 参数化提示词模板（抽离 `{SUBJECT}` / `{POSE}` / `{SCENE}` 槽位，锁死风格段落） | 仅传 `--prompt-file`，无 `--ref` |
| **Track B：局部垫图 + 极简指令** | 连载漫画、固定人设、追求 **95%+** 原稿笔触与油墨颗粒一致 | 1–3 张裁掉封面字样与杂乱背景的纯净参考图 + `<80 词` 主体/分镜指令 | 传入 `--ref ref1.png` + 极简提示词 |

- **局部精修（80% 满意时不要重抽）**：使用 `--ref renders/best.png` 搭配 Nano Banana 的 **Keep Clause**（`[单点明确改动] + Keep the exact linework, shading craft, composition, and unaffected elements identical to the reference image.`）做定向修图。
- **固化为长期预设（可选）**：当一种新风格经过多轮冷启动收敛并验证泛化稳定后，按 [presets/README.md](./presets/README.md) 的格式整理成 `presets/<style-slug>.md` 沉淀进技能库，供后续对话直接复用。

---

## 完成校验清单

交付前确认以下各项已完成：
- [ ] `style-anchor.md` 已完整记录 5 轴风格工艺与触发词避坑表
- [ ] `iteration-log.md` 清晰记录每轮盲测的偏差诊断与 1–2 处变量修改
- [ ] 最终模板/成图已经过**无历史上下文冷启动验证**（或按用户选择走通 Track B `--ref` 验证）
- [ ] 输出文件路径清晰、可直接复用于后续批量出图
