import assert from "node:assert/strict";
import { writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const lambda = 0.2, r = 1 - Math.exp(-lambda * 3), L = 7;
const percent = p => (100 * p).toFixed(1) + "%";
const S = t => Math.exp(-lambda * t);
const F = t => 1 - S(t);
const green = "#23795d", blue = "#376c96", orange = "#b85d18";
function text(x, y, value, size = 34, color = "#202520") {
  const escaped = String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  return '<text x="' + x + '" y="' + y + '" font-size="' + size + '" fill="' + color + '">' + escaped + "</text>";
}
function line(x1, y1, x2, y2, color = "#d9d2c8") {
  return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="4"/>';
}
function panel(y, h) {
  return '<rect x="35" y="' + y + '" width="830" height="' + h + '" rx="12" fill="#fffdf8" stroke="#d9d2c8"/>';
}
function curve(fn, y) {
  return Array.from({ length: 141 }, (_, i) => (140 + 640 * i / 140) + "," + (y + 300 * (1 - fn(L * i / 140)))).join(" ");
}
function plot(fn, y, color) {
  let b = "";
  for (const p of [0, 0.5, 1]) b += line(140, y + (1 - p) * 300, 780, y + (1 - p) * 300) + text(45, y + (1 - p) * 300 + 12, percent(p), 28);
  for (const t of [0, 1, 3, 5, 7]) b += text(130 + 640 * t / L, y + 345, t, 30);
  return b + '<polyline points="' + curve(fn, y) + '" fill="none" stroke="' + color + '" stroke-width="6"/>';
}
const events = [
  ["恢复＋B", r / 2, "q1/卡0 → 做B → q0/卡0", 320, "q1/卡1 → 做B → q0/卡1", 200],
  ["恢复＋无B", r / 2, "q1/卡0 → 无新任务 → q1/卡0", 120, "q1/卡1 → 做A → q0/卡1", 120],
  ["未恢复＋B", (1-r)/2, "q0/卡0 → B做不了 → q0/卡0", 120, "q0/卡1 → 兑卡做B → q0/卡0", 200],
  ["未恢复＋无B", (1-r)/2, "q0/卡0 → 无新任务 → q0/卡0", 120, "q0/卡1 → 兑卡做A → q0/卡0", 120],
];
const now = events.reduce((v, e) => v + e[1] * e[3], 0);
const hold = events.reduce((v, e) => v + e[1] * e[5], 0);
assert.ok(Math.abs(now - (120 + 100*r)) < 1e-12);
assert.equal(hold, 160);
assert.equal(events.reduce((v, e) => v + e[1], 0), 1);

let probability = text(40, 70, "累计概率升高，不等于“马上要来”", 40) + text(40, 125, "假设 λ=0.2 次/天；平均间隔 5 天", 32);
probability += panel(165, 510) + text(65, 215, "从现在起，至少一次直接恢复的概率", 34, green) + plot(F, 270, green);
for (const t of [1,3,7]) probability += text(140 + 640*t/L - (t === 7 ? 105 : 40), 245 + 300*(1-F(t)), percent(F(t)), 34, green);
probability += text(240, 650, "未来的时间跨度（天）", 30);
probability += panel(710, 520) + text(65, 770, "尚未发生时，瞬时发生率保持不变", 34, blue) + text(65, 815, "单位：次/天", 28);
probability += line(140, 850, 140, 1000) + line(140, 1000, 780, 1000) + line(140, 900, 780, 900, blue) + text(45, 912, lambda.toFixed(1), 30, blue);
[0,3,7].forEach(t => { probability += text(130+640*t/L, 1045, t, 30); });
probability += text(240, 1100, "已经等了多久（天）", 30) + text(65, 1170, "接下来 1 天的条件概率：始终 "+percent(F(1)), 32);

let valuation = text(40, 70, "这张卡值多少？比较两个选择", 42) + panel(125, 165);
valuation += text(65, 175, "同一状态 s，同一无卡基线", 38) + text(65, 224, "额度 / 需求 / 自然恢复 / 卡的有效期", 32) + text(65, 267, "单卡、行权前安排固定，成果统计到同一 H", 30);
valuation += panel(335, 210) + text(65, 390, "① 现在行权", 38, green) + text(65, 463, "G = 120", 50, green) + text(65, 510, "行权后的全部增量已算进 G", 32);
valuation += panel(590, 250) + text(65, 645, "② 继续等待 → 下一轮再择优", 38, blue) + text(65, 710, "50%：G=200；50%：G=0，可放弃", 32) + text(65, 782, "C = 0.5×200 + 0.5×0 = 100", 38, blue);
valuation += text(65, 920, "↓ 比较：V = max(120,100) = 120", 39, green) + text(65, 980, "ρ=0；下一轮为最后可兑换时点", 30) + text(65, 1030, "单位：增量成果分数，无卡基线已扣除", 30);

let decisions = text(40, 70, "同一份福利，两种用卡策略", 42) + panel(110, 270);
["初始 q=0，卡=1；q 为满额任务的额度份数",
 "今天 / 第3天：每个时点最多完成一项任务",
 "A=120，两天可做一次；B=200，第3天有50%",
 "无中间工作 / 自然恢复；最后一轮后卡过期",
 "直接恢复 r="+percent(r)+"：补到q=1，保留未用卡"].forEach((v,i) => { decisions += text(65, 157+i*48, v, 30); });
[true,false].forEach((immediate,i) => {
  const top = 425+i*740, color = immediate ? green : blue;
  decisions += panel(top,690) + text(65,top+55,immediate ? "① 今天用：先完成A，q=0，卡=0" : "② 今天不做：留到第3天，q=0，卡=1",34,color);
  events.forEach((e,j) => {
    const y = top+115+j*120;
    decisions += line(65,y-10,830,y-10) + text(65,y+27,e[0]+" · "+percent(e[1]),32) + text(660,y+27,"成果"+e[immediate ? 3 : 5],32,color) + text(65,y+78,e[immediate ? 2 : 4],32);
  });
  decisions += text(65,top+645,immediate ? "总成果期望：120 + 100r = "+now.toFixed(1) : "总成果期望：50%×200 + 50%×120 = "+hold,32,color);
});
decisions += text(65, 1920, "r=0：今天用120；等待160", 34) + text(65, 1975, "余卡到期变0；有效额度不因此清零", 30) + text(65, 2025, "期限后无任务奖励；这是总成果，不是卡的增量价", 28);

let schedule = text(40,70,"提前准备，留出有用的工作时点",42) + text(40,125,"时间线仅为示意，不代表普遍最优排程",30);
schedule += panel(165,360) + text(65,225,"较早准备：条件成熟时开工",36,green) + line(95,340,785,340,green);
["准备","开工","判断兑换","复核交付"].forEach((v,i) => { schedule += text(70+i*180,310,v,32,green); });
schedule += text(65,420,"额度挡住有价值的工作时，再比较用与等",30) + text(65,480,"结合自然恢复、未来需求和剩余有效期",30);
schedule += panel(565,300) + text(65,625,"接近到期才开始准备",36,orange) + text(95,705,"任务一直未安排",34) + line(95,760,785,760,orange) + text(580,735,"准备",32,orange) + text(695,815,"开工？",32,orange);
schedule += line(790,240,790,860,orange) + text(755,155,"到期",30,orange) + text(65,935,"时点被压缩；任务未成熟时，不必硬赶",32);

const cover = text(85,150,"花开堪折直须折",90) + text(90,245,"你的 Codex 重置卡，究竟该怎样用",48) + text(120,430,"重置卡",64,green) + text(490,430,"→ 选择时点 →",52,orange) + text(1110,430,"做成的事",64,blue) + text(90,595,"概率、后续成果与剩余选择",38);
const notes = {
  "reset-probability": "齐次泊松假设，λ=0.2次/天、平稳独立增量，均值间隔5天。F(t)=1-exp(-λt)。1/3/7天标注与曲线共用函数。下图条件为事件尚未发生；瞬时发生率h(t)=λ保持0.2次/天，横轴为已等待天数。已等0/3/7天后，随后一天的条件概率均为"+percent(F(1))+"。时间基线0，横轴天，概率无单位；140等分函数采样，无历史数据或预测。",
  "exercise-or-continue": "单卡、行权前安排固定，共同成果截止H。G已扣除同一无卡基线，包含全部行权后结果，单位增量成果分数。ρ=0；下一轮为最后可兑换时点，各50%为200或0，可放弃；C=100，V=max(120,100)=120。不是总成果或现金报价。",
  "two-period-decisions": "完整假设在图顶。B出现与恢复独立。恢复补到q=1且保留未兑换卡，两策略均收到。无中间工作，多次恢复等效于至少一次。r="+r+". A最多做一次；无其他任务、奖励或期限内自然恢复。下列状态为第3天工作前后；今天用策略已做A120，等待策略今日无成果。\n"+events.map(e => "- "+e[0]+"，p="+e[1]+"；今天用："+e[2]+"，总"+e[3]+"；等待："+e[4]+"，总"+e[5]).join("\n")+"\n工作后余卡过期变0，无终值；有效额度不随卡到期清零，但期限后无任务奖励。今天用总成果120+100r="+now+"；等待160；r=0为120/160，r=1为220/160。统一无卡基线总成果160r，图不是增量卡价。分数为假设。",
  "heavy-task-scheduling": "定性时间线，圆点顺序无比例尺、日期数据或收益计算。两行同一期限与到期基线，比较任务准备时机；有价值且可开工的任务被额度挡住时才比较兑换/等待。不主张提前安排普遍占优。",
  "x-article-cover": "5:2示意封面，无数据或价格单位。使用重置卡、选择时点和工作成果词汇；不主张即时兑换普遍最优。",
};
const figures = [
  ["reset-probability",900,1280,probability],["exercise-or-continue",900,1090,valuation],
  ["two-period-decisions",900,2070,decisions],["heavy-task-scheduling",900,985,schedule],
  ["x-article-cover",1600,640,cover],
];
for (const [name,w,h,body] of figures) {
  const source = '<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+" "+h+'"><title>'+name+'</title><style>text{font-family:"Noto Sans CJK SC",sans-serif}</style><rect width="'+w+'" height="'+h+'" fill="#f7f3ec"/>'+body+"</svg>\n";
  writeFileSync(join(dir,name+".svg"),source);
  const result = spawnSync("magick",["-background","none",join(dir,name+".svg"),"-strip","PNG24:"+join(dir,name+".png")],{stdio:"inherit"});
  if (result.error) throw result.error;
  assert.equal(result.status,0);
  writeFileSync(join(dir,name+".md"),"# "+name+"\n\n确定性Node/SVG绘图，非AI图；SVG源及PNG "+w+"×"+h+"，Noto Sans CJK SC字体。复现：仓库根运行 nix develop -c node src/content/platformArticles/banked-reset-exercise/build-article-assets.mjs。ImageMagick按SVG尺寸栅格化PNG24、去元数据；无裁切或重采样。百分比与显示均值四舍五入到一位小数。\n\n"+notes[name]+"\n\n来源：概率—https://ocw.mit.edu/courses/6-262-discrete-stochastic-processes-spring-2011/3a19ce0e02d0008877351bfa24f3716a_MIT6_262S11_chap02.pdf\n行权结构—https://people.maths.ox.ac.uk/~gilesm/mc/module_6/american.pdf\n任务分数、账户规则与时间线为本文假设或示意，不是上述来源的观测数据。\n");
  console.log(name+" "+w+"x"+h);
}
