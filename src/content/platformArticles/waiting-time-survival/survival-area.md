# survival-area

确定性Node/SVG绘图，非AI图；SVG源及PNG 900×1380，Noto Sans CJK SC字体。复现：仓库根运行 nix develop -c node src/content/platformArticles/waiting-time-survival/build-article-assets.mjs。ImageMagick按SVG尺寸栅格化PNG24、去元数据；无裁切或重采样。百分比与显示均值四舍五入到一位小数。

纯数学示意，无临床样本或KM拟合。t=0、L=7天；实线exp(-0.2t)，阴影面积(1-exp(-1.4))/0.2=3.7670151802919674天。虚线exp[-0.05min(t,3)-0.35max(t-3,0)]；发生率第3天变化。曲线140等分函数采样。下图T=2.5天<L，一条假设路径的指示函数。概率无单位，面积单位天，不是卡价。首次指定事件发生不表示卡毁灭。

来源：概率—https://ocw.mit.edu/courses/6-262-discrete-stochastic-processes-spring-2011/3a19ce0e02d0008877351bfa24f3716a_MIT6_262S11_chap02.pdf
RMST—https://pmc.ncbi.nlm.nih.gov/articles/PMC3922847/ （同篇PDF：https://bmcmedresmethodol.biomedcentral.com/counter/pdf/10.1186/1471-2288-13-152.pdf）。2026-11-04 从重置卡文章迁入本篇，原有构图、参数及 PNG 像素保持不变。图中曲线不来自本篇四台设备的 KM 演示数据，也不来自临床观察。
