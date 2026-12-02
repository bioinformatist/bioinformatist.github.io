# X 专用方形时间线

用途：原 720×1300 竖版时间线在用户的 X Article 编辑器中显示不完整，改用 1080×1080 方形版，减少纵向长度。日期及事件类型放在左栏，事件标题和补充说明放在右栏；六个节点仍按时间从上到下排列。

内容与来源沿用 [原时间线说明](election-risk-timeline.md)。节点等距，仅表示时序，不编码真实时间间隔，不证明逐一因果关系。保留最后一个节点的“亚洲报道”口径。

生成方式：使用原有 build-timeline-figure.mjs 的共享节点数据，通过 --x 参数输出 SVG 和 PNG；ImageMagick 栅格化，Noto Sans CJK SC 字体。未使用生成式图片模型，无裁切或拉伸。设计指令是“以左右两栏重排原时间线，保留六节点全部文字，使用方形画布适配 X”。

重建命令：

```sh
nix develop -c node src/content/platformArticles/midterm-election-ai-volatility/build-timeline-figure.mjs --x
```

本机生成时使用 FONTCONFIG_FILE=/tmp/midterm-tv-reference/fonts.conf 选择已安装的中文字体。导出器会自动将本图用于 X 插入清单；完整审阅与微信仍引用原版。

方形版是针对用户反馈的版式调整，不将某个未经验证的比例声称为 X 的硬性限制。最终上传后的实际显示仍需在 X 编辑器中确认。
