# Style Convergence Log — <项目名称>

> 规则：纯文本校准轮次必须通过 `nano_banana.py` **无状态单轮冷启动**执行（不传 `--ref`）。每轮只修改 **1–2 个变量**，冻结已达标模块。

| 轮次 | 模式 | 模型 | 输出图 | 5 轴评分 (媒/线/影/色/型) | 暴露偏差（对照参考图） | 本轮冻结项 | 下轮定点手术（限 1–2 项） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| V1 | cold-start | `gemini-3.1-flash-image` | `renders/v1.png` | `-/-/-/-/-` | | | |
| V2 | cold-start | `gemini-3.1-flash-image` | `renders/v2.png` | `-/-/-/-/-` | | | |
| V3 | cold-start | `gemini-3.1-flash-image` | `renders/v3.png` | `-/-/-/-/-` | | | |

---

## 逐轮详细记录

### V1 — 初始冷启动基准
- **提示词文件**：`prompts/v1.txt`
- **生成图**：`renders/v1.png`
- **对照诊断**：
  - 做对的地方：
  - 跑偏的地方（具体到局部细节）：
  - 触发雷区定位：
- **下一轮修改（只改 1–2 点）**：
  1. 
  2. 

---

## 最终定稿交付
- **选定轨道**：Track A / Track B
- **定稿提示词模板**：`prompts/final_template.txt`
- **纯净风格垫图（若 Track B）**：`refs/style_anchor_clean.png`
- **验收结论**：
