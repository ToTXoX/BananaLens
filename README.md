<h1 align="center"><img src="./docs/bananalens.svg" width="100%" alt="BananaLens"></h1>

<p align="center"><strong>让 AI Agent 用 Nano Banana 复刻漫画画风</strong></p>
<p align="center">
  <a href="#快速开始">快速开始</a> ·
  <a href="#实验效果">实验效果</a> ·
  <a href="./examples/README.md">实验画廊</a> ·
  <a href="./.agents/skills/banana-lens/presets/README.md">画风预设</a>
</p>

BananaLens 是一个给 AI Agent 用的漫画创作技能。你用中文说出喜欢的画风和想画的故事，Agent 负责分析画法、设计分镜、写提示词，再交给 Nano Banana 出图。

## 它是怎么复刻画风的？

核心思路是把**怎么画**和**画什么**分开。比如，先用黑白运动漫画的画风画一张篮球少年特写。等人物和线条画对了，再用同一套画风画一场女排比赛。

1. **分析画风**　Agent 从漫画内页中找出脸型、线条、阴影和留白的特点，写成具体的画法描述。已有预设时可以直接复用。
2. **试画对比**　Agent 把画风和这次的故事组合成提示词。测试新画风时，只把文字交给 Nano Banana，再对照原稿，看看哪些地方还不像。
3. **调整并保存**　每轮只改一两处，保留已经画对的部分。满意后，可以让 Agent 把画风存成预设，下次直接换人物或故事。

## 快速开始

1. 下载并解压仓库，让你常用的 AI 智能体读取 [`SKILL.md`](./.agents/skills/banana-lens/SKILL.md)。如果智能体支持安装技能，也可以把整个 [`banana-lens` 文件夹](./.agents/skills/banana-lens/) 放到它的技能目录里。
2. 按[安装说明](./docs/installation.md)配置生图密钥。只想分析画风或写提示词时可以跳过。
3. 直接对 Agent 说你想画什么。

> 用 BananaLens 画一页黑白少年漫画。两个朋友在上海外滩想合影，却找不到人帮忙拍照。

看到结果后，可以直接说「线条再细一点，分镜不变」。每一版的图片和提示词默认保存在 `banana_runs/`。

## 选择画风

**用内置预设**　从[预设库](./.agents/skills/banana-lens/presets/README.md)里选一种画风，告诉 Agent 预设名和想画的内容。

**试新画风**　发给 Agent 1–3 张喜欢的漫画内页，让它先分析画风，试画一张原创人物特写。没有参考图也可以先告诉它作品名和喜欢的时期。

## 实验效果

<table align="center">
  <tr>
    <td align="center" width="50%" valign="top"><a href="./docs/manga-notes/images/office-final.png"><img src="./docs/manga-notes/images/office-final.png" alt="办公室里，银发女子轻捏猫耳，猫尾巴绕住了她的手腕" width="100%"></a><br>尾巴绕腕</td>
    <td align="center" width="50%" valign="top"><a href="./docs/manga-notes/images/yuri-daily-v2.png"><img src="./docs/manga-notes/images/yuri-daily-v2.png" alt="两人吵架时仍十指相扣，转头一起看向劝架的紫发姑娘" width="94%"></a><br>牵手拌嘴</td>
  </tr>
</table>

<table align="center">
  <tr>
    <td align="center" width="25%"><a href="./examples/naruto-shanghai/result.jpg"><img src="./examples/naruto-shanghai/result.jpg" alt="两位少年在上海外滩合影" width="100%"></a><br>外滩合影</td>
    <td align="center" width="25%"><a href="./examples/history/araki-later.jpg"><img src="./examples/history/araki-later.jpg" alt="穿蓝色夹克的眼镜青年竖起食指示意安静" width="100%"></a><br>蓝衣青年</td>
    <td align="center" width="25%"><a href="./examples/history/fujimoto-later.png"><img src="./examples/history/fujimoto-later.png" alt="两个女孩吃重庆小面的黑白分镜" width="88%"></a><br>重庆小面</td>
    <td align="center" width="25%"><a href="./examples/history/akutami-later.jpg"><img src="./examples/history/akutami-later.jpg" alt="两人告别，一人转身走远" width="100%"></a><br>告别</td>
  </tr>
</table>

<table align="center">
  <tr>
    <td align="center" width="33%"><a href="./examples/inoue-basketball/result.png"><img src="./examples/inoue-basketball/result.png" alt="篮球少年特写" width="100%"></a><br>篮球少年</td>
    <td align="center" width="33%"><a href="./examples/inoue-volleyball/result.png"><img src="./examples/inoue-volleyball/result.png" alt="女排扣球跨页" width="100%"></a><br>女排跨页</td>
    <td align="center" width="33%"><a href="./examples/inoue-cardigan/result.png"><img src="./examples/inoue-cardigan/result.png" alt="开衫少女特写" width="100%"></a><br>开衫少女</td>
  </tr>
</table>

<p align="center">点击图片看大图，或到<a href="./examples/README.md">实验画廊</a>查看画风参考和改稿对比。</p>

---

[漫画创作手记](./docs/manga-notes/README.md) · [画风复刻流程](./.agents/skills/banana-lens/SKILL.md) · [七模块提示词模板](./.agents/skills/banana-lens/templates/prompt.md) · [安装说明](./docs/installation.md) · [命令行参考](./docs/cli.md)
