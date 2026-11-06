# work-choices

实物期权思路示意图，非数据。起点假设额度用完、有一项暂时不急的任务和一张有效卡。现在兑换能提前开工并消耗该卡；留卡则延后当前工作，保留以后决定的余地。后续分叉只从留卡节点延伸，代表三种可能情境而非穷尽或概率预测：急事出现且额度不足时可以选择用卡；自然恢复后额度足够时可继续留卡；一直未用直到期限时卡失效。路径不暗示这些事件无法先后发生，也不保证用卡能成功交付。连接线起止点均为节点边界，箭头大小采用固定用户空间，避免短线段与比例缩放造成巨型箭头。参考 https://web.mit.edu/rpindyck/www/Courses/ERE_17.pdf 。

确定性 SVG 场景插画与示意图；字体 Noto Sans CJK SC，ImageMagick 栅格化为 PNG24。复现：`nix develop -c node src/content/platformArticles/banked-reset-exercise/build-narrative-assets.mjs`。
