# reset-probability

确定性Node/SVG绘图，非AI图；SVG源及PNG 900×1280，Noto Sans CJK SC字体。复现：仓库根运行 nix develop -c node src/content/platformArticles/banked-reset-exercise/build-article-assets.mjs。ImageMagick按SVG尺寸栅格化PNG24、去元数据；无裁切或重采样。百分比与显示均值四舍五入到一位小数。

齐次泊松假设，λ=0.2次/天、平稳独立增量，均值间隔5天。F(t)=1-exp(-λt)。1/3/7天标注与曲线共用函数。下图条件为事件尚未发生；瞬时发生率h(t)=λ保持0.2次/天，横轴为已等待天数。已等0/3/7天后，随后一天的条件概率均为18.1%。时间基线0，横轴天，概率无单位；140等分函数采样，无历史数据或预测。

来源：概率—https://ocw.mit.edu/courses/6-262-discrete-stochastic-processes-spring-2011/3a19ce0e02d0008877351bfa24f3716a_MIT6_262S11_chap02.pdf
行权结构—https://people.maths.ox.ac.uk/~gilesm/mc/module_6/american.pdf
任务分数、账户规则与时间线为本文假设或示意，不是上述来源的观测数据。
