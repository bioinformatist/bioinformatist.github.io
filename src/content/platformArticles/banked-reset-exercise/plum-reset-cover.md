# plum-reset-cover

生成日期：2026-11-04。使用内置 image_gen 工具生成的概念封面；不是实物照片或产品界面截图。

设计：双手掰断五瓣梅花形的薄卡片，中心的重置箭头随断口裂开。深色背景、珠白卡面和梅红边缘形成对比；画面无标题、段落或解释文字，用动作呼应“花开堪折直须折”。

请求画幅为 5:2、1600×640；实际输出为 1983×793（宽高比 2.501，约 5:2）。原始 PNG 直接复制到文章目录，未裁切、重采样或二次修图。封面通过文章 frontmatter 的 cover 字段使用，标题仍为独立字段。旧的 x-article-cover.* 保留为原有绘图脚本的输出，不再作为当前封面。

## 完整生成提示词

```text
Use case: stylized-concept.
Asset type: a bold editorial cover for a Chinese essay titled "花开堪折直须折" about when to redeem a limited-use quota reset card. Generate one finished horizontal image, EXACTLY 1600 x 640 pixels (5:2). The title will be shown outside the image.
Primary request: show a RESET CARD shaped like a five-petaled PLUM BLOSSOM being physically snapped in half, captured at the precise instant the crack opens. The image itself carries the idea, with absolutely NO WORDS OR LETTERS.
Scene and composition: a cinematic macro product photograph with a surreal but physically believable object. Two natural human hands enter from the lower left and lower right, fingertips gripping opposite edges of ONE large, thin, five-lobed plum-blossom-shaped laminated smart card in the middle of the frame. Thumbs push forward and fingers pull back; the two halves have just snapped apart across a sharp jagged diagonal fracture through the flower's centre. Both halves still align so their combined five-petal plum-blossom silhouette is unmistakable. A small but clearly visible gap, bent laminate and one or two tiny fragments capture the brittle snap. Make the card the strong central focal point, fully visible, occupying about three quarters of the image height, with room around its outline. Hands cropped naturally at wrists.
Materials: the blossom-card is thin like a real premium plastic access card, with pale warm ivory pearlescent faces, a vivid plum-red translucent laminated rim, and very subtle hairline electronic traces. A single elegant circular RESET ARROW symbol embossed in red spans the centre and is visibly broken by the fracture. No screen, no UI, no numbers, no serial codes, no logos. The object should clearly read as a manufactured card with a floral outline, not a real flower, not a stone, not a thick biscuit.
Light and mood: nearly black ink-blue seamless background; strong directional softbox highlights on the fingertips and card; a narrow warm rim light makes the red fractured edge glow without sci-fi beams. High contrast, tactile material detail, rich restrained colour, a decisive physical gesture. A visually arresting art-directed magazine photograph with precise shadows and shallow depth of field, central card and crack sharply in focus.
Constraints: no typography, no labels, no captions, no charts, no explanatory boxes, no extra cards, no branches or actual flowers, no cash or coins, no weapons, no cuts or wounds. Anatomically convincing hands. The image must work as a wide 5:2 social cover, not a poster with text. Opaque background.
```
