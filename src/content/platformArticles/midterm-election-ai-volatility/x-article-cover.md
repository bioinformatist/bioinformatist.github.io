# 跳楼机与远处建设中的城市

构图任务：近处跳楼机的瞬间下坠，与远处仍在建设的城市同时存在，表达短期波动与长期建设可以并存。纯示意插画，不含行情数据、预测曲线或文字面板。

设计提示：横幅 5:2；暖灰天空、橙色座舱、墨绿塔架，远景建筑和起重机；座舱旁短竖线表示下坠动作；不出现股票代码、价格、箭头走势或政治人物。

生成方式：确定性 Node 模板生成 SVG，ImageMagick 栅格化 PNG24、去元数据。非 AI 生成图片，无外部图片素材，无字体依赖、无裁切、无重采样。SVG 和 PNG 均为 1600×640。

复现（仓库根）：

```bash
nix develop -c node src/content/platformArticles/midterm-election-ai-volatility/build-article-assets.mjs
```

脚本只生成此封面，不采集或绘制行情图。行情图按批准方案单独使用 TradingView 原生 Snapshot。
