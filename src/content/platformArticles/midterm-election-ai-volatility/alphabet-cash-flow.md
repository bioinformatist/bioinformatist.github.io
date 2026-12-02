# Alphabet 季度现金流瀑布图

## 解释任务

把“经营净现金仍然为正，但不足以覆盖资本开支”画成同一条加减关系，让读者看到自由现金流为什么为负。四家公司表格保留披露期间与口径，这张图只解释 Alphabet 一个季度的算式，正文不再重复逐个念出图中的数字。

使用瀑布图，不使用饼图：经营净现金、资本开支和自由现金流之间是减法关系，不是互斥的组成份额。第二根柱从第一步的余额向下扣减，第三根柱从零向下显示最终负值；各柱使用同一线性纵轴，零线明确可见。

## 数据与出处

- 公司：Alphabet Inc.，集团合并口径，不是 Google Cloud 或 AI 业务的单独现金流。
- 期间：截至 2026-09-30 的第三季度，单季度数据。静态季度财报无需交易时区或行情采样间隔。
- [SEC 的 Alphabet 2026 Q3 财报](https://www.sec.gov/Archives/edgar/data/1652044/000165204426000080/googexhibit991q32026.htm)：合并现金流量表原始单位为百万美元。
- [公司当季电话会](https://abc.xyz/investor/events/event-details/2026/2026-Q3-Earnings-Call-2026-Ujou16CTw9/default.aspx)：核对 CFO、CapEx、FCF、罚款与库存影响，以及过去 12 个月 FCF。
- 核对日期：2026-11-09。
- 原始数值及来源 URL 同时保存在 `alphabet-cash-flow.json`。

| 项目 | 原始值（百万美元） | 换算后（亿美元） | 图中标签（亿美元） |
| --- | ---: | ---: | ---: |
| 经营活动净现金 | 42,290 | 422.90 | +423 |
| 购建财产及设备的现金支出 | 51,355 | 513.55 | −514 |
| 自由现金流 | −9,065 | −90.65 | −91 |

计算：42,290 − 51,355 = −9,065。图形位置采用换算后的未取整数值，数字标签四舍五入至整数亿美元。表中其余公司的金额也从十亿美元统一换算为亿美元，期间与定义保持原样。

52 亿美元欧盟罚款现金支付和 TPU 系统备货影响已经包含在经营现金流中；图中没有再次扣减，也没有假定库存影响的金额。图没有把现金支出不足覆盖推断为现金余额不足、借款金额或经营亏损。过去 12 个月 FCF +197 亿美元留在正文表格，不与该季度相加。

## 设计与生成方式

依据用户 2026-11-09 的编辑要求，以准确图形代替重复数字叙述，保持普通读者在手机宽度下可读。沿用文章的米色、绿色与褐橙色；只展示三步与三组核心数字。

使用 Matplotlib 3.10.9 生成 PNG（1080×1170）和 SVG，未使用生成式图片模型。重建脚本是 `build-cashflow-figure.py`。中文字体为机器已有的 Noto Sans CJK SC；通过 fontTools 从 Noto Sans CJK 可变字体集合提取 SC 字体并生成 400/700 两种字重，临时字体在完成后清理。SVG 内嵌字形路径，可独立显示。

本次使用仓库锁定 nixpkgs 提供的临时 Python + Matplotlib 环境，未修改项目 devShell 或依赖清单。可在同等环境中重建：

```sh
ARTICLE_CJK_FONT=/path/to/NotoSansCJK-VF.otf.ttc \
  python3 src/content/platformArticles/midterm-election-ai-volatility/build-cashflow-figure.py
```

`ARTICLE_CJK_FONT` 应指向 Noto Sans CJK 的五地区集合，SC 字体索引为 2。实际源字体是 `/nix/store/ysq41nkq340qr8zxgpzyamxczvp5zl7y-noto-fonts-cjk-sans-2.004/share/fonts/opentype/noto-cjk/NotoSansCJK-VF.otf.ttc`。

- PNG SHA-256: `fb28b16c709879066eee031139b4962db975ad9490b0f5f9d814369f688511c5`
- SVG SHA-256: `7280060227fd5913ba06a92e5da47ec99911849e36003ac45689558aeaaf3118`
