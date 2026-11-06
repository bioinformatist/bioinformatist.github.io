# bus-memory

四格示意插画，非实际公交数据。上排假设从上一班离开时开始等车，车辆严格每十分钟一班，因此刚开始等时还有十分钟，九分钟后剩一分钟；车的位置只为场景示意，不表示实际距离或速度。下排明确假设齐次泊松过程，比较刚开始等待与九分钟内未等到车两种条件，接下来五分钟至少等到一班的概率相同，均为 1−exp(−5λ)。问号表示实际到达时刻未知，不表示没有概率规律；画面没有提供对 Codex 临时重置的预测。参考 MIT https://ocw.mit.edu/courses/6-262-discrete-stochastic-processes-spring-2011/3a19ce0e02d0008877351bfa24f3716a_MIT6_262S11_chap02.pdf 。

确定性 SVG 场景插画与示意图；字体 Noto Sans CJK SC，ImageMagick 栅格化为 PNG24。复现：`nix develop -c node src/content/platformArticles/banked-reset-exercise/build-narrative-assets.mjs`。
