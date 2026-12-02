# 数据中心建设与地方暂停令：两组容量比例

## 解释任务与设计要求

根据用户 2026-11-09 的要求，用比例图替代读者需要逐个记住的容量数字，让“近期已有建设基础，限制也不自动变成延误”更直观。使用两个分开的 100% 堆积横条，每条对应一个明确的样本；不画成一条随时间变化的曲线，也不把地方统计套成德州选后的延误率。

上图看预计投运容量的开工状态，下图看落在地方暂停令区域内的容量中，有多少因此延误。颜色只服务各自面板：绿色表示已开工，橙色表示因当地暂停令延误，灰色表示该面板的其余容量。

## 原始数据、分母和计算

数据来自 SemiAnalysis 自己的项目调查与模型，属于该机构的估计，未表述为官方完工保证或本作者独立测量。原始数值和链接保存于 `datacenter-buildout-shares.json`。

1. [2026-11-01：The Datacenter Backlash Goes Bipartisan](https://newsletter.semianalysis.com/p/the-datacenter-backlash-goes-bipartisan)
   - 范围：该机构所覆盖的美国前 20 个州；期间：预计于 2027 年投运的容量。
   - 总量 33.8 GW，其中约四分之三已开工。图按 75% 绘制，其余 25% 为计算余数。
   - 正文“尚未开工约 8.5 GW”由 33.8 × 25% = 8.45 GW 粗算，比例本身是约数。
   - 未开工不等于未获批；已开工也可能仍需后续阶段许可。没有把未开工部分直接标为将被取消或延误。
2. [2026-09-15：Everyone Says Datacenter Moratoriums Are Killing the US Buildout](https://newsletter.semianalysis.com/p/everyone-says-datacenter-moratoriums)
   - 范围：美国地方暂停令限制边界内约 20 GW 容量，不包含纽约州级命令。
   - 因这些地方暂停令延误约 1.525 GW；1.525 ÷ 20 = 7.625%，标签四舍五入为 7.6%。
   - 未因这些暂停令延误为余数 92.375%，标签为 92.4%。它不表示不存在其他延误因素。
   - 图形宽度使用 7.625% 和 92.375%，并非将标签取整值反推为数据。
   - 正文保留的 2.3 GW 为地方暂停令加纽约州命令的合计，未放入分母为 20 GW 的横条。

两组统计的样本、日期、分母不同。图中既不比较 2027 与 2028 的完工率，也不表示德州选后的实际延误比例。正文的 2028 年全美净新增 62.2 GW 沿用 11 月 1 日模型，并只写“多数未开工”，未凭此绘制一个不存在的精确百分比。

## 生成与检查

- 使用 Matplotlib 3.10.9，输出 1080×1170 PNG 和保留字形路径的 SVG；非生成式图像。
- 脚本：`build-capacity-figure.py`，直接读取相邻 JSON。两个横条等宽，内部长度各按自己样本的份额计算。
- 中文字体：机器已有的 Noto Sans CJK SC。用 fontTools 对图中文字建立子集，然后生成 400/700 字重；临时字体在运行完成后删除。未修改仓库依赖或 devShell。
- 复核日期：2026-11-09。原始公开来源已重新读取，日期、范围、比例与正文核对。

重建命令（需要 Python、Matplotlib、fontTools）：

```sh
ARTICLE_CJK_FONT=/path/to/NotoSansCJK-VF.otf.ttc \
  python3 src/content/platformArticles/midterm-election-ai-volatility/build-capacity-figure.py
```

本机字体：`/nix/store/ysq41nkq340qr8zxgpzyamxczvp5zl7y-noto-fonts-cjk-sans-2.004/share/fonts/opentype/noto-cjk/NotoSansCJK-VF.otf.ttc`，SC 字体索引为 2。

- PNG SHA-256: `1a6544fa043c3534ff261ef177c45dec6f88feddfca36d38f4174aa9f447d89e`
- SVG SHA-256: `e70b9ede5c8a4590769fc842f0f8edd47119bd6115a9964f80afb89b48e4bf1b`
