# BananaLens 命令行参考

[BananaLens Skill](./installation.md) · [生图脚本](../.agents/skills/banana-lens/scripts/nano_banana.py) · [创作实验室](../examples/README.md)

用 Agent 画漫画时可以跳过这份文档。以下命令供手动复测、检查配置和排查错误使用，均在仓库根目录运行。脚本使用 Python 3 标准库，无需安装额外依赖。

## 先检查，再生成

检查女排跨页的请求内容。加上 `--dry-run` 可在没有密钥时预览请求，不联网，也不生成图片。

```bash
python .agents/skills/banana-lens/scripts/nano_banana.py --model nb3 --prompt-file examples/inoue-volleyball/prompt.txt --aspect-ratio 16:9 --dry-run
```

生成前，把 [`.env.example`](../.env.example) 复制为仓库根目录的 `.env` 并填写 `GEMINI_API_KEY`，或设置同名环境变量。已有配置时无需覆盖。以下命令在本地检查配置，不验证密钥是否有效。

```bash
python .agents/skills/banana-lens/scripts/nano_banana.py --model nb3 --check-env
```

以下命令会调用模型并消耗配额。复测外滩合影第二版时，将提示词路径换成 `examples/naruto-shanghai/prompt.txt`，画幅换成 `3:4`，并指定新的输出文件名。

```bash
python .agents/skills/banana-lens/scripts/nano_banana.py --model nb3 --prompt-file examples/inoue-volleyball/prompt.txt --aspect-ratio 16:9 --out out/volleyball.png
```

默认在图片旁保存 `.meta.json`，记录模型、提示词和生成参数。使用 `--no-meta` 可关闭记录。相同提示词每次生成的细节可能不同。

## 带图编辑和参数

<details>
<summary><strong>带图编辑示例</strong></summary>

下面的命令会将仓库中的少女样张发给模型。只改变视线，同时保留人物轮廓与墨色。多图任务可以重复传入 `--ref`，并按输入顺序说明每张图的用途。

```bash
python .agents/skills/banana-lens/scripts/nano_banana.py --model nb3 --ref examples/inoue-cardigan/result.png --prompt "Shift her gaze slightly to the left. Keep the head angle, face shape, clothing, framing and ink lines unchanged." --aspect-ratio 16:9 --out out/cardigan-edit.png
```

</details>

<details>
<summary><strong>模型别名与默认值</strong></summary>

| 别名 | 模型 ID |
| :--- | :--- |
| `nb3` | `gemini-nano-banana-3` |
| `nb2.1` / `nb21` | `gemini-nano-banana-2.1` |
| `lite` / `nb2-lite` | `gemini-3.1-flash-lite-image` |
| `flash` / `nb2` | `gemini-3.1-flash-image` |
| `pro` | `gemini-3-pro-image` |
| `legacy` / `nb1` | `gemini-2.5-flash-image` |

`--model` 可直接传入完整模型 ID。省略时优先读取 `NANO_BANANA_MODEL`，未设置时脚本默认使用 `flash`。仓库的 `.env.example` 选用 `nb3` 对应的模型。

</details>

<details>
<summary><strong>API 地址与鉴权</strong></summary>

默认调用 Google Gemini API。需要兼容端点时，按优先级读取 `GEMINI_API_BASE_URL`、`GEMINI_BASE_URL`、`GOOGLE_GEMINI_BASE_URL`。支持裸域名和已包含 `/v1beta` 或 `/v1` 的地址。

单次调用可用 `--base-url`、`--api-version` 和 `--auth-mode` 覆盖配置。鉴权支持 `header`（默认）、`bearer` 和 `query`。完整选项见 `--help`。

</details>
