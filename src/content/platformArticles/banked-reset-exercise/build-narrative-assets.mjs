import assert from "node:assert/strict";
import { writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const ink = "#243a43", muted = "#60747b", green = "#246f58", blue = "#2d6689", orange = "#af5722";
function escape(value) { return String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;"); }
function text(x, y, value, size = 32, color = ink, weight = 400, anchor = "start") {
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" font-weight="${weight}" text-anchor="${anchor}">${escape(value)}</text>`;
}
function line(x1, y1, x2, y2, color = muted, width = 3) {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`;
}
function rect(x, y, w, h, fill = "#fffdf8", stroke = "#d8dce0", radius = 12) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${radius}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
}
function path(d, color = ink, width = 4, fill = "none") {
  return `<path d="${d}" fill="${fill}" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
}
function arrow(d) {
  return `<path d="${d}" fill="none" stroke="${muted}" stroke-width="3" stroke-linejoin="round" marker-end="url(#arrow)"/>`;
}
function circle(x, y, r, fill, stroke = "none") { return `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="3"/>`; }
function stop(x, ground, display, color) {
  let out = line(x, ground - 125, x, ground, ink, 5);
  out += rect(x - 49, ground - 186, 98, 63, color, color, 4);
  out += text(x, ground - 143, display, 38, "#ffffff", 700, "middle");
  out += line(x - 38, ground - 110, x + 38, ground - 110, ink, 3);
  out += text(x, ground - 78, "下一班", 23, muted, 400, "middle");
  return out;
}
function person(x, ground, waiting = false) {
  // The same person waits upright at first, then looks at their watch.
  let out = circle(x, ground - 98, 13, "#e6b493", ink);
  out += path(`M${x - 12} ${ground - 82} Q${x + 1} ${ground - 90} ${x + 16} ${ground - 78} L${x + 21} ${ground - 40} L${x - 14} ${ground - 40} Z`, ink, 3, "#df9a52");
  out += path(`M${x - 5} ${ground - 39} L${x - 11} ${ground - 6} L${x - 23} ${ground - 2} M${x + 13} ${ground - 39} L${x + 22} ${ground - 2} L${x + 32} ${ground - 2}`, ink, 5);
  out += waiting ? path(`M${x - 12} ${ground - 73} L${x - 29} ${ground - 55} L${x + 3} ${ground - 58} M${x + 17} ${ground - 72} L${x + 5} ${ground - 58}`, ink, 4) : path(`M${x - 13} ${ground - 74} L${x - 20} ${ground - 44} M${x + 17} ${ground - 72} L${x + 32} ${ground - 44}`, ink, 4);
  if (waiting) out += circle(x - 2, ground - 58, 4, "#ffffff", ink);
  return out;
}
function bus(x, y, direction = 1, scale = 1) {
  return `<g transform="translate(${x} ${y}) scale(${direction * scale} ${scale})">${rect(0, 0, 112, 53, "#edbc58", ink, 8)}${rect(8, 9, 25, 22, "#e9f5f5", ink, 2)}${rect(39, 9, 25, 22, "#e9f5f5", ink, 2)}${rect(70, 9, 31, 22, "#e9f5f5", ink, 2)}${line(6, 40, 105, 40, ink, 2)}${circle(24, 54, 10, ink)}${circle(88, 54, 10, ink)}${circle(24, 54, 4, "#fff")}${circle(88, 54, 4, "#fff")}</g>`;
}
function render(name, width, height, body, title, note, background = "#fffdf8") {
  const svg = `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><title>${escape(title)}</title><defs><marker id="arrow" markerWidth="13" markerHeight="12" refX="12" refY="6" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0 L12 6 L0 12 Z" fill="${muted}"/></marker></defs><style>text{font-family:"Noto Sans CJK SC",sans-serif}</style><rect width="${width}" height="${height}" fill="${background}"/>${body}</svg>\n`;
  writeFileSync(join(dir, `${name}.svg`), svg);
  const result = spawnSync("magick", ["-background", "none", join(dir, `${name}.svg`), "-strip", `PNG24:${join(dir, `${name}.png`)}`], { stdio: "inherit" });
  if (result.error) throw result.error;
  assert.equal(result.status, 0);
  writeFileSync(join(dir, `${name}.md`), `# ${name}\n\n${note}\n\n确定性 SVG 场景插画与示意图；字体 Noto Sans CJK SC，ImageMagick 栅格化为 PNG24。复现：\`nix develop -c node src/content/platformArticles/banked-reset-exercise/build-narrative-assets.mjs\`。\n`);
}

// Four snapshots use one waiting passenger, rather than abstract equal boxes.
let scene = text(190, 47, "刚开始等", 33, ink, 700, "middle") + text(570, 47, "9 分钟后", 33, ink, 700, "middle");
scene += line(380, 67, 380, 707, "#d8dedc", 2);
scene += rect(22, 76, 716, 51, "#e6f0e7", "#e6f0e7", 0) + text(40, 113, "准点班车 · 每 10 分钟一班", 32, green, 700);
scene += stop(96, 337, "10分", green) + person(208, 337) + bus(265, 288, 1, 0.7);
scene += line(44, 339, 352, 339, muted, 3) + line(236, 317, 247, 317, muted, 2) + line(232, 325, 246, 325, muted, 2);
scene += stop(476, 337, "1分", green) + person(572, 337, true) + bus(724, 288, -1, 0.7);
scene += line(417, 339, 728, 339, muted, 3);
scene += text(190, 384, "上一班刚走", 29, muted, 400, "middle") + text(570, 384, "下一班快到了", 29, green, 700, "middle");
scene += rect(22, 412, 716, 51, "#e6eff5", "#e6eff5", 0) + text(40, 449, "随机到站 · 假设符合泊松模型", 32, blue, 700);
scene += stop(96, 674, "?", blue) + person(208, 674) + line(44, 676, 352, 676, muted, 3);
scene += stop(476, 674, "?", blue) + person(572, 674, true) + line(417, 676, 728, 676, muted, 3);
scene += text(570, 716, "仍然没等到", 29, muted, 400, "middle");
scene += path("M100 745 V760 H660 V745", blue, 3) + text(380, 813, "接下来 5 分钟，到车机会相同", 32, blue, 700, "middle");
render("bus-memory", 760, 845, scene, "同一个人等车九分钟前后的两种规律", "四格示意插画，非实际公交数据。上排假设从上一班离开时开始等车，车辆严格每十分钟一班，因此刚开始等时还有十分钟，九分钟后剩一分钟；车的位置只为场景示意，不表示实际距离或速度。下排明确假设齐次泊松过程，比较刚开始等待与九分钟内未等到车两种条件，接下来五分钟至少等到一班的概率相同，均为 1−exp(−5λ)。问号表示实际到达时刻未知，不表示没有概率规律；画面没有提供对 Codex 临时重置的预测。参考 MIT https://ocw.mit.edu/courses/6-262-discrete-stochastic-processes-spring-2011/3a19ce0e02d0008877351bfa24f3716a_MIT6_262S11_chap02.pdf 。");

// Every arrow joins node edges. The lower fork belongs only to the hold path.
let choices = text(380, 54, "一张卡，两条路", 42, ink, 700, "middle");
choices += rect(140, 84, 480, 94) + text(380, 124, "额度用完，任务暂时不急", 31, ink, 700, "middle") + text(380, 161, "手里还有一张卡", 29, muted, 400, "middle");
choices += arrow("M380 178 V210 H190 V250") + arrow("M380 210 H570 V250");
choices += rect(40, 250, 300, 158, "#edf5ef", "#b8d7c5") + text(190, 295, "现在兑换", 35, green, 700, "middle") + text(190, 344, "任务提前开工", 30, ink, 400, "middle") + text(190, 386, "这张卡已用掉", 29, muted, 400, "middle");
choices += rect(420, 250, 300, 158, "#eaf2f7", "#b8cedd") + text(570, 295, "先留着", 35, blue, 700, "middle") + text(570, 344, "任务暂缓", 30, ink, 400, "middle") + text(570, 386, "卡暂时保留", 29, muted, 400, "middle");
choices += arrow("M570 408 V447 H380 V485");
choices += rect(174, 485, 412, 73, "#eaf2f7", "#b8cedd") + text(380, 533, "遇到新情况，再决定", 33, blue, 700, "middle");
choices += arrow("M380 558 V602 H132 V644") + arrow("M380 602 V644") + arrow("M380 602 H628 V644");
choices += rect(20, 644, 224, 165) + text(132, 688, "急事来了", 31, orange, 700, "middle") + text(132, 736, "额度不够", 29, ink, 400, "middle") + text(132, 784, "可以用卡", 31, orange, 700, "middle");
choices += rect(268, 644, 224, 165) + text(380, 688, "自然恢复", 31, green, 700, "middle") + text(380, 736, "额度够用", 29, ink, 400, "middle") + text(380, 784, "卡可留着", 31, green, 700, "middle");
choices += rect(516, 644, 224, 165) + text(628, 688, "一直没用", 31, muted, 700, "middle") + text(628, 736, "到了期限", 29, ink, 400, "middle") + text(628, 784, "卡会失效", 31, muted, 700, "middle");
render("work-choices", 760, 840, choices, "现在兑换与留卡后的选择", "实物期权思路示意图，非数据。起点假设额度用完、有一项暂时不急的任务和一张有效卡。现在兑换能提前开工并消耗该卡；留卡则延后当前工作，保留以后决定的余地。后续分叉只从留卡节点延伸，代表三种可能情境而非穷尽或概率预测：急事出现且额度不足时可以选择用卡；自然恢复后额度足够时可继续留卡；一直未用直到期限时卡失效。路径不暗示这些事件无法先后发生，也不保证用卡能成功交付。连接线起止点均为节点边界，箭头大小采用固定用户空间，避免短线段与比例缩放造成巨型箭头。参考 https://web.mit.edu/rpindyck/www/Courses/ERE_17.pdf 。");
console.log("Generated bus-memory and work-choices");
