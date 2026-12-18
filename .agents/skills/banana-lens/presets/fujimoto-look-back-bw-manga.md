# 藤本树《蓦然回首》黑白内页

预设 ID 为 `fujimoto-look-back-bw-manga`。适用于「藤本树画风」「蓦然回首黑白漫」「川渝番外画风」。范围为《蓦然回首》原作的日常戏。用户明确指定《电锯人》等其他作品时，按该作品另行校准。

**使用记录**　《川渝番外创作设计》第 10–13 页保留了用户认可的改稿，第 17、35 页可对照停顿与翻页。藤野头像和眼部试画补充了造型检查方法。下方提示词据这些经验整理，尚未独立做过纯文字冷启动复测。默认使用 Track A，保留模型直出。

## 一、五项画风特征

1. **媒介与年代**　以 2021 年《蓦然回首》黑白漫画内页为目标。大面积平白纸面、少量实黑和局部平网。用一瞬间的动作交代人物关系，例如视线已经移开，手还停在半空。
2. **人物与环境**　先看人影和脸周围的留白。前景人物寥寥几笔，远景透视可信，窗框、电线、台阶等细节用更轻的线画。远处线条越密，越要减轻墨色。近景可让背景退成白纸。
3. **运笔**　肩线从短直段转入缓弯，松处提前提笔，遮挡处压实。衣褶只追着拉紧和堆叠的地方走，几笔长短不齐的短斜线即可。相邻轮廓可以断开，靠白纸补足形体。保留自然偏差，避免全图统一抖线。
4. **涂黑与留白**　先把黑发读成一整块，再让少数长短不一的发束破开剪影。转向处留窄白隙。脸颊和浅衣服留白，必要时在投影面贴一块边缘清楚的浅平网。食物、器物等画面重点可以比人物画得更密。
5. **骨相与神态**　五官小而舒展。先定双眼看向哪里，再决定眼皮盖住虹膜多少。上睑带一段平势，转折处加重，下睑只托住一部分。眼褶、睑缘和眼下短线各有轻重。鼻底用一两笔，口角的微小变化可以先于整张脸的反应。

## 二、从历史改稿中保留的纠偏方法

| 看到的问题 | 下轮优先修改 |
| --- | --- |
| 人物像摆拍，正对镜头展示道具 | 明确眼睛看向谁，手在做什么。让人物偏离中轴，镜头从同伴肩侧看过去 |
| 人、桌椅、房屋一样黑，满页细节抢眼 | 把笼统的「极致细节、强对比」拆开写。人物保留实黑，远景换成细淡灰线，留出空白 |
| 线条等粗封闭，头发像整齐的假发 | 写清哪一段压实、哪一段提前收笔。用两三束不等宽的头发改变外缘，去掉等距亮带 |
| 眼睛像镜像复制，低头看东西却显得困 | 分开写注视点与眼皮开合。通过两侧眼白、远眼宽度和刘海遮挡表现转头 |
| 靠汗滴、眼泪或对白才能看出情绪 | 先只看下睑、嘴角和肩颈。让一处动作停住，另一处泄露情绪 |

这些是改稿时可检查的差异。历史版本同时改过构图、画法和人物，单个词的效果未独立验证。

## 三、Track A 纯文字模板（默认）

**套用[七模块模板](../templates/prompt.md)**　先把固定画法记入 `STYLE`，再按下面的对应关系生成完整提示词。

把松动的墨线、黑发和浅网点留在画风里。`CHARACTER` 填入 `{SUBJECT}`，`STORY` 的瞬间和 `STORYBOARD` 的视角填入 `{MOMENT}`，`SCENE` 填入 `{SCENE}`。多格页在场景后按阅读顺序展开镜头和 `DIALOGUE`，用 `OUTPUT` 核对画幅和文字方向。

保留前两段，按本次要求替换三个槽位。单张用 `{SCENE}` 指定景别、环境和有无文字。多格页先读[分镜指南](../references/comic-storyboard-addon.md)，再把格位、阅读方向和对白写进场景。每次独立提交，只传填好的文本。

```text
Black-and-white interior manga drawing in Tatsuki Fujimoto's 2021 Look Back (藤本タツキ『ルックバック』) style. A quiet, candid moment observed at eye level. Loose, economical ink contours shift from short straight runs to shallow curves, pressing down at overlaps and lifting early into white paper. A few quick uneven diagonal strokes describe tension in cloth. Group dark hair into solid black shapes with irregular tapering ends and a few narrow white gaps. Keep cheeks and light fabric mostly paper-white. Use a small patch of flat screentone only where a shadow needs it.

Small, understated features. Let the upper lid briefly flatten and turn, merging with the iris where they touch. Indicate just part of the lower lid. The visible whites of both eyes locate the same point of attention. A short mark under the nose and a slight change at one corner of the mouth carry the expression. Draw nearby figures simply. Where architecture is visible, use accurate perspective and much finer, lighter lines that recede behind the figures.

{SUBJECT}

{MOMENT}

{SCENE}
```

### 可替换示例

- **人物** `{SUBJECT}`　藤野可用 `Fujino, short solid-black hair with an uneven side part, a few outward flicks behind the ears, softly tapering cheeks, a short rounded chin and a pale crew-neck sweatshirt.` 京本可用 `Kyomoto, long straight dark hair, a heavy angled fringe partly hiding one eye and a loose oversized plaid shirt.` 换人时重写剪影、脸型和衣服。
- **瞬间** `{MOMENT}`　`Someone calls from her left. Her eyes have already turned toward the voice. Her head has barely moved and the pencil tip still rests on the page.`
- **单格** `{SCENE}`　`A single off-centre waist-up view across the drawing desk. A pale window frame behind her, open white space in the direction of her gaze. No text.`

### 川渝番外的分镜用法

按情节选用。让藤野吃一口、停筷，切到对面仍在吃面的京本，再切回藤野努力绷住的嘴角。把「挺香的」留到翻页后。若只画一页，可停在表情上。需要跨桌夹面时，先交代两只碗的位置，再画伸手，最后切到筷子特写。

## 四、Track B 参考图模式（未复测）

仅在用户明确选择传图时使用。纯文字测试跳过此节。

```text
Match the reference's loose tapered ink contours, irregular solid-black hair silhouettes, white facial planes and lighter architectural linework. Draw {SUBJECT} at the instant {MOMENT}. Frame {SCENE}. Preserve the gaze, occlusion and restrained expression.
```

## 五、验收

缩到实际阅读尺寸，先看视线和动作，再看黑发围出的脸形。遮住对白，检查还能否读懂人物的反应。多格页复查手、道具和目光的连续性。将画风问题与分镜问题分开记录，每轮只改最明显的一两处。
