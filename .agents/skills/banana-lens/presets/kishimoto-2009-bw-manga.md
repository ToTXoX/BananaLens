# 岸本齐史《火影忍者》第二部黑白内页

预设 ID 为 `kishimoto-2009-bw-manga`。当用户提到「岸本黑白漫」「疾风传漫画内页」或「上海第二版」时，可用此预设。

**基准样张**为《外滩合影》上海第二版（`shanghai-02`）。用户认可的是 Nano Banana 3 纯文字单轮直出的 3:4 四格页，864 × 1152 JPEG。未上传参考图，未做后期。当前验证范围是鸣人、佐助双人旅行短篇。换角色或题材后需重新看图判断。

## 一、五项画风特征

1. **媒介与年代**　以 2009 年前后《周刊少年 Jump》连载内页为目标，提示词用单行本第 42–46 卷定位。画面像故事中间的一页，人物正在看人、说话或行动。
2. **线与面的主次**　缩小看，先读到视线和脸部白形。黑发、护额布带和高领形成大块实黑。建筑、江面等远景以细线交代空间，人物特写留出白底。
3. **运笔**　脸颊用长细线，行至下颌换向，颏尖短暂走平。上睑压实后尖收，下睑以轻断线托住眼球。鼻底两小笔，唇下一点短影。眼睑和眼下投影分开画。
4. **涂黑、排线与留白**　脸颊保留纸白。眼下短线向鼻梁聚拢，颌下平行斜线随颈部转向，排成小楔形，线间透白。黑衣领只留少数白缝。纯黑、纯白是提示目标，直出 JPEG 仍可见轻微灰纹。
5. **造型与情绪**　佐助颊部有宽度，下颌短收，长短不一的黑发束遮住部分眉眼，上睑盖住一截虹膜，嘴微启。鸣人转向佐助时远眼变窄，眉头靠近护额，三道颊纹顺脸面弯曲，左右嘴角有高低差。换人时重写这些特征，保留眼睑、视线和转面的关系。

## 二、上海两版的差别

| 第一版的问题 | 第二版采用的写法 |
| --- | --- |
| 只强调 `particularly fine`，脸、虹膜和颊纹都被概括成相似的细线 | 分开描述长轮廓、下颌转折、重上睑、断下睑、短排线 |
| 用 `spiky hair` 和 `long side bangs` 概括发型，发尖均匀，眼神不突出 | 写出发束大小、遮眉的位置和虹膜被眼睑遮住多少 |
| 两处大远景挤小了表情，人物正面朝向读者 | 开场背影压成窄横格，中排用斜格沟连接两个大特写，末格拉远 |

这次同时改了人物描述和镜头。复用时保留整段有效写法，单个词的影响尚未独立验证。检查模型原图，勿把后期收线或二值化的鸣人单人印稿当作测试基准。

## 三、Track A 纯文字模板（默认）

**套用[七模块模板](../templates/prompt.md)**　先把固定画法记入 `STYLE`，再按下面的对应关系生成完整提示词。

保留钢笔线、下颌转折和黑白处理的原句。用 `STORYBOARD` 的主镜头填写 `{FOCUS}`。这里的 `{SCENE}` 代表完整画面描述，先写 `OUTPUT` 的阅读与文字方向，再把 `CHARACTER`、`SCENE`、`STORY`、`STORYBOARD`、`DIALOGUE` 按格合并。上海原稿保留在下方，复测时按原始填法使用。

固定段取自上海第二版。只替换 `{FOCUS}` 和 `{SCENE}`。单张特写可用一句话指定画面焦点，再描述角色、姿态、视线和背景。多格页先读[分镜指南](../references/comic-storyboard-addon.md)，把阅读顺序、台词和各格内容写入场景。不要把上海地标、影分身或四格排版带进无关题材。

```text
Pure 1-bit black-and-white 2009 Weekly Shonen Jump manga interior page in Masashi Kishimoto's original NARUTO manga penmanship, tankobon volumes 42–46, 岸本斉史『NARUTO -ナルト-』第二部の本編の作画。Pure solid black G-pen ink on flat pure white (#FFFFFF) paper. This is a page from the middle of a chapter. {FOCUS}

Confident economical ink drawing. A long fine pen pull from the cheek breaks angle at the jaw and flattens briefly across the chin. Upper lids press down in one weighty stroke and snap to a point. The lower rim is a fine broken line, with short parallel strokes immediately beneath it. Tiny paired ticks at the nostril, small shadow beneath the lip. A compact wedge of straight diagonal hatch strokes under the jaw follows the turn of the neck, spaced with clear white paper gaps. Keep cheeks open white. Deep solid black hair and fabric shapes cut sharply against the paper. A few white incisions describe collar seams. Zero tint, grain or gray wash.

{SCENE}
```

### 上海第二版原始填法

将 `{FOCUS}` 替换为 `The faces in the two large central panels carry the page.`，将 `{SCENE}` 替换为下方全文。这样可还原当时的完整提示词。使用 3:4 竖版、单张、独立请求，不传 `--ref`。复用相同文字不保证逐像素复现。

```text
Four panels read right to left with three short vertical Simplified Chinese balloons. Hand-ruled black borders, narrow white gutters.

Shallow top strip: From behind the two young shinobi at the Bund railing, Naruto points across the Huangpu river at Shanghai's Oriental Pearl Tower and the twisting Shanghai Tower. Tiny ferry and finely inked distant waterfront. Naruto says「合个影吧！」

Largest central tier: two extreme close-ups meeting at a slanted gutter. Faces fill the frames, cropped through the hair and collar.
RIGHT: Teenage Uchiha Sasuke turns his eyes left. Broad cheek planes, short tapered jaw, thin straight mouth barely parted. Heavy black fringe splits into a few long unequal blades crossing the brows, one point drops across the inner corner of an eye. Flat angular upper lids partly cover round black irises. Fine strokes bunch beneath his eyes and fan toward the nose bridge. Upturned open white collar. His quiet question「谁来拍？」
LEFT: Teenage Uzumaki Naruto leans toward him in three-quarter view. Foreshortened far eye, round irises with small pupils, knitted brows nearly touching the black Leaf headband, three long curved pen strokes sweeping across each cheek, uneven white hair tufts. A crooked toothy grin. His crossed fingers rise into the foreground in the shadow clone seal. Black ribbed zipper collar. Silent.

Bottom wide shot over the shoulders of three Naruto shadow clones aiming phones. Beyond them the original Naruto flashes a V sign beside a deadpan Sasuke at the railing. Sasuke says「一个就够了。」 Wisps of white smoke. No other lettering.
```

## 四、Track B 参考图模式（未验证）

仅在用户明确选择传图时使用。纯文字测试跳过本节。

```text
Match the reference's fine angular jaw contours, weighted upper eyelids, broken lower lids, compact directional hatching, solid black shapes and open paper-white cheeks.
Draw {SUBJECT} in {POSE_AND_SCENE}. Keep the gaze and hair overlap consistent with the head turn.
```
