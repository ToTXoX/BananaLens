# BananaLens

**BananaLens** 是一套面向 AI Agent 的**风格化提示词锚定与逼近出图技能**，底层调用 **Nano Banana（Google Gemini Image）API**。

它的核心方法论提炼自真实的多部漫画画风复刻实验（《JOJO 黄金之风》五轮冷启动盲测、《咒术回战》粗粝笔触减法与分镜节奏控制、《蓦然回首》川渝番外翻页节奏控制）：解决 AI 出图最顽固的**“语料坍缩、油腻反光、过度精致僵硬、跨对话风格失效”**问题。

---

## 核心工作流

```text
[用户提供参考图 / 或交互访谈]
          │
          ▼
① 风格锚定 (Style Anchor)
   按 5 轴拆解物理工艺：载体年代 → 图层顺序 → 笔触力学 → 涂黑/留白 → 骨相与克制
          │
          ▼
② 无状态冷启动盲测 (Stateless Zero-Shot API Call)
   通过 scripts/nano_banana.py 独立单轮纯文本出图，彻底消除“隐式垫图幻觉”
          │
          ▼
③ 并排视觉诊断 + 控制变量微调 (V1 → Vn)
   Agent 并排对比参考图与成图，冻结达标模块，每轮仅改 1–2 个变量（破除钟摆效应）
          │
          ▼
④ 双轨生产落地
   • Track A：收敛后的纯文本通用模板（~80–85% 还原度，适合原创角色与自由动作）
   • Track B：纯净局部垫图 (--ref) + <80 词极简指令（95%+ 一致性，适合连载漫画与固定人设）
```

---

## 目录结构

```text
BananaLens/
├── .env.example
├── README.md
└── .agents/
    └── skills/
        └── banana-lens/
            ├── SKILL.md                              # Agent 主运行手册（渐进式加载入口）
            ├── scripts/
            │   └── nano_banana.py                    # 零第三方依赖 Nano Banana REST API CLI
            ├── presets/                              # 风格预设库，各项验证状态见索引
            │   ├── README.md                         # 预设索引与新预设沉淀规范
            │   ├── inoue-1995-bw-manga.md            # 井上雄彦 1995 后期黑白内页（V4 实测收敛）
            │   ├── kishimoto-2009-bw-manga.md        # 岸本齐史《火影忍者》第二部黑白内页（上海第二版）
            │   ├── fujimoto-look-back-bw-manga.md    # 藤本树《蓦然回首》黑白内页（川渝番外）
            │   ├── araki-1998-color-manga.md         # 荒木飞吕彦 1998 黄金之风彩漫（V5 实测收敛）
            │   └── akutami-raw-sketch-manga.md       # 芥见下下粗粝奔放黑白草稿漫（实战验证）
            ├── references/
            │   ├── style-deconstruction.md           # 5 轴物理工艺解构 + 无图访谈提纲
            │   ├── nano-banana-rules.md              # Nano Banana 提示词法则、雷区替换表与模板公式
            │   ├── convergence-diagnostics.md        # 5 类坍缩诊断表 + JOJO/JJK 调优案例
            │   └── comic-storyboard-addon.md         # 漫画/多格连载前置分镜加挂清单
            └── templates/
                ├── style-anchor.md                   # 项目风格锚点档案模板
                └── iteration-log.md                  # V1–Vn 盲测控制变量迭代日志模板
```

---

## 快速开始

### 1. 配置 Nano Banana API Key 与 Base URL

复制 `.env.example` 为 `.env` 并填入你的 Gemini API Key（或直接设置环境变量 `GEMINI_API_KEY`）：

```bash
cp .env.example .env
```

如需通过自定义中转站 / 反向代理调用，支持在 `.env`、环境变量或命令行中配置 Base URL（自动兼容**不带 `/v1beta` 的域名**与**已带 `/v1beta`、`/v1` 的地址**，无需担心重复拼接）：

```bash
# 环境变量（优先级从高到低）：
# GEMINI_API_BASE_URL > GEMINI_BASE_URL > GOOGLE_GEMINI_BASE_URL
GEMINI_API_BASE_URL=https://your-proxy.example.com
# 如中转站要求 Bearer 或 ?key= 鉴权，可选配：header（默认 x-goog-api-key）| bearer | query
# GEMINI_AUTH_MODE=header
```

也可以在单次调用时通过 CLI 参数覆盖：`--base-url https://your-proxy.example.com --api-version v1beta --auth-mode header`。

检查环境、Base URL 与最终拼接出的端点（不会发起网络请求，也不会明文打印密钥）：

```bash
python .agents/skills/banana-lens/scripts/nano_banana.py --check-env
```

### 2. 在 Agent 中使用技能

- **当前仓库直接使用**：支持 `.agents/skills/` 规范的 Agent（如 Antigravity、Codex、Claude Code 等）会自动发现 `.agents/skills/banana-lens/SKILL.md`。
- **全局安装**（可选）：将 `.agents/skills/banana-lens` 复制或软链接到 `~/.agents/skills/banana-lens`。

触发示例：
- 有参考图：`用 banana-lens 技能分析这几张漫画参考图，帮我调出一套能在 Nano Banana 冷启动稳定复现画风的提示词，并出图验证。`
- 无参考图：`我想用 banana-lens 定一套 90 年代粗粝黑白漫画风格，先问我需求再帮我一步步逼近画风。`
- 连载漫画：`用 banana-lens 先帮我把这段剧情改写成克制留白的分镜脚本，再按锚定画风逐页出图。`

### 3. 直接调用 CLI（`nano_banana.py`）

**纯文本无状态冷启动（校准风格 / Track A）：**

```bash
python .agents/skills/banana-lens/scripts/nano_banana.py \
  --prompt-file banana_runs/demo/prompts/v1.txt \
  --out banana_runs/demo/renders/v1.png \
  --aspect-ratio 3:4
```

**局部参考垫图（高一致性生产 / Track B / Keep Clause 精修）：**

```bash
python .agents/skills/banana-lens/scripts/nano_banana.py \
  --ref refs/clean_anchor.png \
  --prompt "Match the exact hand-inked G-pen line weight and solid black ink density of the reference. Draw a lean young woman standing in profile, calm restrained expression, plain white paper background." \
  --model pro \
  --image-size 2K \
  --out banana_runs/demo/renders/prod_01.png
```

**Dry-Run 检查请求体（不消耗配额）：**

```bash
python .agents/skills/banana-lens/scripts/nano_banana.py \
  --prompt "Test prompt" \
  --aspect-ratio 3:4 \
  --dry-run
```

---

## 支持的模型别名

| 别名 | 实际模型 ID | 适用场景 |
| :--- | :--- | :--- |
| `nb3` | `gemini-nano-banana-3` | Nano Banana 3（高还原度画风复刻与细节控制） |
| `nb2.1` | `gemini-nano-banana-2.1` | Nano Banana 2.1 |
| `lite` | `gemini-3.1-flash-lite-image` | Nano Banana 2 Lite（低延迟批量初筛） |
| `flash` / `nb2`（默认） | `gemini-3.1-flash-image` | Nano Banana 2（高速均衡，适合 V1–V5 冷启动迭代） |
| `pro` | `gemini-3-pro-image` | Nano Banana Pro（4K 精修、多图参考、复杂漫画排版） |
| `legacy` / `nb1` | `gemini-2.5-flash-image` | 旧版 Nano Banana 兼容 |

也可直接传入任意完整模型 ID（例如 `--model gemini-3-pro-image-preview`），或通过 `GEMINI_BASE_URL` 接入兼容代理网关。
