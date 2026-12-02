# 选前风险与选后市场反应时间线

## 解释任务

让读者分清监管主张、德州许可暂停和竞选表态都早于选举；选举后的上涨、下跌和亚洲部分客户追保则按日期接续。图只整理事件顺序，不把新闻排列当成逐一因果证明。市场如何理解政治变化，是文章作者结合同期评论给出的分析。

## 设计与生成说明

按用户 2026-11-09 接受的叙事方向，使用六节点竖版时间线。选前节点用灰绿色，选举节点用浅橙底突出，随后用绿色与褐橙色区分上涨、下跌和后续追保。节点等距，不编码实际时间间隔。每项只有日期、短标题和一行补充；具体容量、法案内容与机制留在正文。

复用文章现有 SVG 与 ImageMagick 工作方式，未使用生成式图片模型，未引入新依赖。`build-timeline-figure.mjs` 生成 720×1300 SVG 与 PNG，字体为 Noto Sans CJK SC。图为新闻时间线示意，不是行情图或统计估计。

## 节点来源与口径

1. 9 月：Sanders、Casar 于 9 月 3 日公告限制先进 AI 开发的立法主张；Abbott 于 9 月 21 日指示暂停数据中心相关许可、等待审查。联邦提案和州级行政指令是两种不同动作，图以斜线分列，不表示联邦提案已经成为法律。
   - https://www.sanders.senate.gov/press-releases/news-sanders-casar-introduce-legislation-to-ban-artificial-superintelligence-and-temporarily-pause-advanced-ai-development/
   - https://gov.texas.gov/uploads/files/press/TCEQ_Data_Center.pdf
2. 11 月 1 日：Hinojosa 竞选访谈提出暂停新许可，并区分已在建设的项目。图标为竞选表态，不表示当天已经实施。
   - https://www.aol.com/articles/big-country-politics-gina-hinojosa-230252000.html
3. 11 月 3 日：中期选举，民主党赢得国会两院及德州州长席位。按选举日归档，不推断所有计票结果在同一分钟确定。
   - https://www.texastribune.org/2026/11/03/texas-governor-greg-abbott-gina-hinojosa-election/
   - https://kesq.com/money/cnn-business-consumer/2026/11/04/dow-futures-jump-by-1100-points-as-democrats-take-control-of-congress/
4. 11 月 4 日：美股上涨。关于市场看重政治制衡的表述，依据同期报道及作者分析，不断言所有买盘只有这一原因。
   - https://kesq.com/money/cnn-business-consumer/2026/11/04/dow-futures-jump-by-1100-points-as-democrats-take-control-of-congress/
5. 11 月 5 日：AI 股票领跌；IBKR 当日盘中评论讨论高通和 AMD 财报反应、扩张疑虑与波动率策略，Cboe 收盘复盘讨论数据中心监管担忧。盘中指数跌幅与收盘跌幅不混用。
   - https://www.interactivebrokers.com/campus/traders-insight/ibkr-market-insights/yesterday-was-supposed-to-be-about-lower-volatility/
   - https://www.cboe.com/insights/posts/market-swims-in-a-sea-of-red
6. 11 月 6 日亚洲报道：Bloomberg 报道台湾至香港部分客户在美股周四暴跌后于周五面临追保。该项作为后续传导，不能倒推为 11 月 5 日美股下跌起因。
   - https://www.theedgesingapore.com/news/global-markets/asia-hedge-funds-rich-investors-face-big-losses-ai-rout

美国事件按当地日期；最后一个节点明确标明亚洲报道。来源于 2026-11-09 在本轮编辑讨论中重新核对；Bloomberg 转载正文直连返回 403，该报道的日期及追保信息以网页搜索索引返回的原文片段核对。

## 重建

在仓库 Nix shell 中，确保 Fontconfig 可以找到 Noto Sans CJK SC：

```sh
nix develop -c node src/content/platformArticles/midterm-election-ai-volatility/build-timeline-figure.mjs
```

本次渲染通过 `FONTCONFIG_FILE=/tmp/midterm-tv-reference/fonts.conf` 指定本机已有的 CJK 字体配置；该配置只选择字体，不参与内容生成。
