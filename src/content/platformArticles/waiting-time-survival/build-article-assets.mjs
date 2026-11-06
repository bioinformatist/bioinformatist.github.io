import assert from "node:assert/strict";
import { writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const lambda = 0.2, L = 7;
const percent = p => (100 * p).toFixed(1) + "%";
const S = t => Math.exp(-lambda * t);
const green = "#23795d", orange = "#b85d18";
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
let survival = text(40,70,"曲线下面积，是一段平均时间",42) + text(40,125,"数学示意：没有患者、事件或删失样本",30);
survival += panel(165,650) + text(65,220,"群体：E[min(T,L)] = 曲线下面积",34,green) + text(65,270,"概率 S(t)；横轴：天，L=7",30);
survival += '<polygon points="140,610 '+curve(S,310)+' 780,610" fill="#d4e8d6"/>' + plot(S,310,green);
const changing = t => Math.exp(-0.05*Math.min(t,3)-0.35*Math.max(t-3,0));
survival += '<polyline points="'+curve(changing,310)+'" fill="none" stroke="'+orange+'" stroke-width="5" stroke-dasharray="12 9"/>' + text(285,570,"阴影：RMST",34,green);
survival += text(65,720,"实线：λ=0.2 /天",30,green) + text(65,775,"虚线：第3天改变发生率（非指数示意）",30,orange);
survival += panel(855,420) + text(65,910,"单条路径：min(T,L) = 未发生的长度",32,green);
survival += '<rect x="140" y="975" width="228.5714" height="150" fill="#d4e8d6"/>' + line(140,1125,780,1125) + '<polyline points="140,975 368.5714,975 368.5714,1125 780,1125" fill="none" stroke="'+green+'" stroke-width="6"/>';
survival += text(95,988,"1",30) + text(95,1138,"0",30) + text(130,1175,"0",30) + text(320,1175,"事件T",32,green) + text(770,1175,"L",32) + text(65,1235,"逐条路径加时间，再对路径取平均",30);
survival += text(65,1330,"面积单位：时间；事件发生不等于卡被销毁",29);

const notes = {
  "survival-area": "纯数学示意，无临床样本或KM拟合。t=0、L=7天；实线exp(-0.2t)，阴影面积(1-exp(-1.4))/0.2="+((1-S(L))/lambda)+"天。虚线exp[-0.05min(t,3)-0.35max(t-3,0)]；发生率第3天变化。曲线140等分函数采样。下图T=2.5天<L，一条假设路径的指示函数。概率无单位，面积单位天，不是卡价。首次指定事件发生不表示卡毁灭。",
};
const figures = [["survival-area",900,1380,survival]];
for (const [name,w,h,body] of figures) {
  const source = '<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+" "+h+'"><title>'+name+'</title><style>text{font-family:"Noto Sans CJK SC",sans-serif}</style><rect width="'+w+'" height="'+h+'" fill="#f7f3ec"/>'+body+"</svg>\n";
  writeFileSync(join(dir,name+".svg"),source);
  const result = spawnSync("magick",["-background","none",join(dir,name+".svg"),"-strip","PNG24:"+join(dir,name+".png")],{stdio:"inherit"});
  if (result.error) throw result.error;
  assert.equal(result.status,0);
  writeFileSync(join(dir,name+".md"),"# "+name+"\n\n确定性Node/SVG绘图，非AI图；SVG源及PNG "+w+"×"+h+"，Noto Sans CJK SC字体。复现：仓库根运行 nix develop -c node src/content/platformArticles/waiting-time-survival/build-article-assets.mjs。ImageMagick按SVG尺寸栅格化PNG24、去元数据；无裁切或重采样。百分比与显示均值四舍五入到一位小数。\n\n"+notes[name]+"\n\n来源：概率—https://ocw.mit.edu/courses/6-262-discrete-stochastic-processes-spring-2011/3a19ce0e02d0008877351bfa24f3716a_MIT6_262S11_chap02.pdf\nRMST—https://pmc.ncbi.nlm.nih.gov/articles/PMC3922847/ （同篇PDF：https://bmcmedresmethodol.biomedcentral.com/counter/pdf/10.1186/1471-2288-13-152.pdf）。2026-11-04 从重置卡文章迁入本篇，原有构图、参数及 PNG 像素保持不变。图中曲线不来自本篇四台设备的 KM 演示数据，也不来自临床观察。\n");
  console.log(name+" "+w+"x"+h);
}
