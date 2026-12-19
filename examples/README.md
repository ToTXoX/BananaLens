# 创作实验室

[返回首页](../README.md) · [漫画创作手记](../docs/manga-notes/README.md) · [七模块模板](../.agents/skills/banana-lens/templates/prompt.md)

从一个画面问题开始，看看调整提示词之后，人物和分镜发生了什么变化。

| 想研究什么 | 从这里看起 |
| --- | --- |
| 五格漫画的分镜和对白怎么写？ | [纸白轻彩漫 · Helium 样图与实测原文](../gpt-images/paper-white-color/README.md) |
| 怎样从人物画报中提取通用画法？ | [火影复古彩绘 · 井野原稿拆解与旧模板](./naruto-retro-color/README.md) |
| 同一个动作，线条轻一点会怎样？ | [百合轻日常 · 两版牵手拌嘴](./yuri-daily/README.md) |
| 怎么把读者的目光引到关键一格？ | [外滩合影 · 两版分镜](#外滩合影) |
| 换人物、换球场，画风还能一致吗？ | [从单人特写到比赛跨页](#从单人特写到比赛跨页) |
| 人物造型、表情和留白怎么改？ | [三组历史试画](#历史试画) |
| 怎么从一张主图发展成一页短漫？ | [办公室与《就？》的创作手记](../docs/manga-notes/README.md) |

## 外滩合影

画风参考　[岸本齐史《火影忍者》第二部](../.agents/skills/banana-lens/presets/kishimoto-2009-bw-manga.md)

| [外滩合影 · 第一版](./naruto-shanghai/iterations/01/README.md) | [外滩合影 · 第二版](./naruto-shanghai/README.md) |
| --- | --- |
| [![外滩合影 · 第一版](./naruto-shanghai/iterations/01/result.jpg)](./naruto-shanghai/iterations/01/README.md) | [![外滩合影 · 第二版](./naruto-shanghai/result.jpg)](./naruto-shanghai/README.md) |
| [七模块拆解](./naruto-shanghai/iterations/01/prompt.md) · [原文](./naruto-shanghai/iterations/01/prompt.txt) | [七模块拆解](./naruto-shanghai/prompt.md) · [原文](./naruto-shanghai/prompt.txt) |

## 从单人特写到比赛跨页

画风参考　[井上雄彦《灌篮高手》后期](../.agents/skills/banana-lens/presets/inoue-1995-bw-manga.md)

| [篮球少年 · 比赛中的特写](./inoue-basketball/README.md) | [开衫少女 · 白底肖像](./inoue-cardigan/README.md) |
| --- | --- |
| [![篮球少年 · 比赛中的特写](./inoue-basketball/result.png)](./inoue-basketball/README.md) | [![开衫少女 · 白底肖像](./inoue-cardigan/result.png)](./inoue-cardigan/README.md) |
| [七模块拆解](./inoue-basketball/prompt.md) · [原文](./inoue-basketball/prompt.txt) | [七模块拆解](./inoue-cardigan/prompt.md) · [原文](./inoue-cardigan/prompt.txt) |

### [女排 7 号 · 扣球前一刻](./inoue-volleyball/README.md)

[![女排 7 号 · 扣球前一刻](./inoue-volleyball/result.png)](./inoue-volleyball/README.md)

[七模块拆解](./inoue-volleyball/prompt.md) · [原文](./inoue-volleyball/prompt.txt)

## 复用一个案例

> 读取 `examples/naruto-shanghai/prompt.md`，保留人物、剧情和分镜，把地点换成东京浅草寺。同步改掉江景和指向的地标。另存一版，先给我看改过的模块。

外滩合影和运动漫画这五张图均由 Nano Banana 3 纯文字生成。各自的 `README.md` 放中文请求和成图，`prompt.md` 放可替换的中英文模块，`prompt.txt` 保留当时提交的原文，`result.jpg` 或 `result.png` 保留原图。中文请求是为读者整理的示例。拆解版便于改写，未单独重新出图验证。

同一故事的较早版本放在 `iterations/` 下。整理新案例时保留每一版的原文与成图，改稿另存，避免覆盖。

## 历史试画

以下三组试画记录了人物造型和分镜的变化。除蓝衣青年的后期试画外，其余五张均选自《AI 漫画创作手记》。点击图片可查看大图。

### 蓝衣青年 · 彩稿试画

画风参考　[荒木飞吕彦《黄金之风》彩稿](../.agents/skills/banana-lens/presets/araki-1998-color-manga.md)

| 前期试画 | 后期试画 |
| :---: | :---: |
| [![蓝衣青年抬手扶眼镜](./history/araki-early.jpg)](./history/araki-early.jpg) | [![蓝衣青年竖起食指示意安静](./history/araki-later.jpg)](./history/araki-later.jpg) |

### 重庆小面 · 川渝番外

画风参考　[藤本树《蓦然回首》](../.agents/skills/banana-lens/presets/fujimoto-look-back-bw-manga.md)

| 初稿 · 六格等分 | 改稿 · 停在藤野的表情上 |
| :---: | :---: |
| [![重庆小面 · 川渝番外，初稿 · 六格等分](./history/fujimoto-early.png)](./history/fujimoto-early.png) | [![重庆小面 · 川渝番外，改稿 · 停在藤野的表情上](./history/fujimoto-later.png)](./history/fujimoto-later.png) |

### 告别 · 宿傩与里梅

画风参考　[芥见下下《咒术回战》](../.agents/skills/banana-lens/presets/akutami-raw-sketch-manga.md)

| 初稿 · 开口回答 | 改稿 · 微笑后走远 |
| :---: | :---: |
| [![告别 · 宿傩与里梅，初稿 · 开口回答](./history/akutami-early.jpg)](./history/akutami-early.jpg) | [![告别 · 宿傩与里梅，改稿 · 微笑后走远](./history/akutami-later.jpg)](./history/akutami-later.jpg) |
