# DCF 现值对比示意图

## 解释任务

同一笔未来现金流不变时，投资者要求的年回报降低，今天愿意支付的价格上升。两行保持期限与未来金额相同，箭头从未来指向今天，显示折现方向。

这是一张假设模型示意图，不是实际市场数据或股价预测。金额框的大小不编码数值。

## 设计要求与生成方式

按照用户 2026-11-07 确认的编辑方向：两条对齐的时间轴，十年后都为 100 元，今天分别为 38.6 元与 46.3 元，要求年回报分别为 10% 与 8%；保持手机端可读，采用文章既有米色、绿色与橙色，不把财政、国债与选举的整段解释塞进图内。

使用文章本地 `build-dcf-figure.mjs` 输出 SVG，再通过 ImageMagick 转为 1000×730 PNG；未使用生成式图片模型，未新增依赖。字体使用 Noto Sans CJK SC。源 SVG 与 PNG 均保留。

## 假设与计算

- 十年末预计收到 100 元，中间没有其他现金流。
- 两种情景仅改变要求回报率，分别按 10% 和 8% 逐年复利折现。
- 100 / 1.10^10 = 38.55432894295314，图中四舍五入为 38.6 元。
- 100 / 1.08^10 = 46.31934880846842，图中四舍五入为 46.3 元。
- 现值相对增加约 20.1405%，图中表述为“约 20%”。
- 图中文字里的“可多付”指该模型假设下保持相应要求回报的现值，不是实际投资建议。

原理来源：[Aswath Damodaran，Discounted Cashflow Valuation](https://pages.stern.nyu.edu/~adamodar/New_Home_Page/lectures/val.html)。

## 重建

在仓库 Nix shell 中，确保 Fontconfig 能找到 Noto Sans CJK SC，运行：

```sh
nix develop -c node src/content/platformArticles/midterm-election-ai-volatility/build-dcf-figure.mjs
```

本次渲染沿用本机已存在的 CJK Fontconfig 配置 `/tmp/midterm-tv-reference/fonts.conf`，通过 `FONTCONFIG_FILE` 传入；该配置只选择已安装字体，不是图片内容依赖。
