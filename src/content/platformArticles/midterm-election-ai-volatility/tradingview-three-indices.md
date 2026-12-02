# TradingView 三指数原生快照

## 采集要求

在 TradingView 原生图表中，用同一百分比坐标比较道琼斯工业平均指数、标普 500 指数和纳斯达克综合指数。以纽约时间 2026 年 11 月 3 日 16:00 收盘为 0%，显示至 11 月 5 日 16:00，采用五分钟收盘价折线。保留图例、时间轴、百分比坐标和 TradingView 署名，通过原生 Chart snapshot 功能生成图片。

## 来源与口径

- 原始快照：https://www.tradingview.com/x/sTqbYKax/
- 原始 PNG：https://s3.tradingview.com/snapshots/s/sTqbYKax.png
- 生成时间：2026-11-06 09:25，UTC−5；对应北京时间 22:25。图片页眉中的时间是快照生成时间。
- 图表时区：`America/New_York`；区间内为 UTC−5。
- 可见范围及可见柱范围均核对为 `1793739600` 至 `1793912400`，对应 11 月 3 日 16:00 至 11 月 5 日 16:00。
- 请求符号：`DJ:DJI`、`SP:SPX`、`NASDAQ:IXIC`。
- 已登录页面实际解析符号：`DJ_DLY:DJI`、`SP_DLY:SPX`、`NASDAQ_DLY:IXIC`，分别来自 DJ、SP、NASDAQ 的延迟现货指数行情。没有使用股指期货、ETF 或纳斯达克 100 替代。
- 周期：五分钟；折线价格源为 Close。
- 颜色：紫色为道指，蓝色为标普 500，绿色为纳斯达克综合指数。
- 图右端累计变化：道指 −0.51%，标普 500 −2.84%，纳斯达克综合 −4.17%。这些是相对 11 月 3 日收盘的区间变化，不是 11 月 5 日单日跌幅。
- 采集过程中，11 月 4 日收盘读数约为 +3.03%、+1.58%、+1.44%，与正文约数口径相符。

## 采集记录

用户在 linglong 的专用 Chrome 中完成 TradingView 登录；通过用户建立的 SSH 隧道操作原生图表。移除了成交量图层和买卖报价按钮，收起侧栏，并将道指设为单色折线。显示整理后再次使用 Go to → Custom range 对齐起点，等待范围更新，核对原生快照生成前后可见范围一致。

使用 Take a snapshot → Open in new tab 生成官方快照，再下载该快照页的原始 PNG。文件没有裁剪、重绘或修改像素。

- 尺寸：1791 × 907 像素。
- SHA-256：`8404cd64468aa5156290e2598867908a8ea75d129aa8ebdd952956a28c5bec60`。
- 手机缩略显示时，三条曲线的方向和相对位置可辨；精确刻度和英文图例宜打开原图查看。正文图注同时提供中文颜色对应、日期、基准和口径。
- 本记录只覆盖图表采集与主协调者核验，不代表文章已获得独立审读批准。

## 平台说明

- 原生快照：https://www.tradingview.com/support/solutions/43000482537-how-to-share-a-snapshot/
- 百分比比较的起点随可见范围改变：https://www.tradingview.com/support/solutions/43000543053-compare-see-how-symbols-perform-side-by-side/
