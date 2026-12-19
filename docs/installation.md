# BananaLens Skill

[返回首页](../README.md) · [画风预设](../.agents/skills/banana-lens/presets/README.md) · [七模块模板](../.agents/skills/banana-lens/templates/prompt.md) · [命令行参考](./cli.md)

用一句话告诉 Agent 想画什么。它可以从预设或参考图中提取画法，写出人物、动作和分镜，再交给 Nano Banana 出图。只写提示词时无需密钥。

## 让 Agent 找到技能

在本地打开仓库，任选一种方式使用。

- **直接读取**　让智能体访问解压后的项目文件夹，并请它先读取 [`.agents/skills/banana-lens/SKILL.md`](../.agents/skills/banana-lens/SKILL.md)。保留目录结构，方便它按需查阅预设和模板。
- **安装技能**　如果智能体支持加载技能，把整个 [`banana-lens` 文件夹](../.agents/skills/banana-lens/) 复制到它指定的技能目录。具体路径取决于你使用的工具。

接着试试这句话。

> 请用 BananaLens 的井上雄彦预设写一份篮球少年特写的提示词，按模块给我看，先不生成图片。

也可以发给 Agent 一到三张参考图，让它先整理画风。改稿时点明要改的地方，例如「线条再细一点，分镜不变」。默认输出目录为 `banana_runs/`。

## 让 Agent 直接出图

1. 确认智能体能在项目环境中运行 Python 3 脚本。内置脚本只用标准库。
2. 在 [Google AI Studio](https://aistudio.google.com/apikey) 获取密钥。将 [`.env.example`](../.env.example) 复制到当前项目根目录并命名为 `.env`。如果已有 `.env`，只补充缺少的配置。
3. 在本地填写 `GEMINI_API_KEY`，保留示例里的模型设置。不要把密钥发给 Agent 或提交到仓库。
4. 让 Agent 检查配置。实际生成会消耗配额。

> 使用 BananaLens 检查本地生图配置，别输出密钥。配置好后，用 Nano Banana 3 画一张 16:9 黑白篮球少年特写，告诉我图片和提示词保存在哪里。

如果技能只安装在另一个项目中，想复用某个公开实验，也可以把对应的[案例目录](../examples/README.md)一并复制过去，把 `prompt.md` 的路径发给 Agent。
