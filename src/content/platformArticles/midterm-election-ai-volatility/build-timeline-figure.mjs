import { spawnSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const nodes = [
  { date: "9 月 · 选前背景", title: "监管压力已经出现", detail: "联邦立法主张 / 德州许可暂停", color: "#70796e" },
  { date: "11 月 1 日 · 竞选表态", title: "提出暂停新许可", detail: "Hinojosa：不停止在建项目", color: "#70796e" },
  { date: "11 月 3 日 · 选举", title: "政治格局改变", detail: "民主党赢得国会两院及德州州长", color: "#a85b35" },
  { date: "11 月 4 日 · 美股", title: "股市先涨", detail: "市场看重政治制衡的好处", color: "#286755" },
  { date: "11 月 5 日 · 美股", title: "AI 股领跌", detail: "财报压力与扩张担忧叠加", color: "#a85b35" },
  { date: "11 月 6 日 · 亚洲报道", title: "部分客户收到追保通知", detail: "前一天的跌势传到融资账户", color: "#a85b35" },
];
const rows = nodes.map((node, i) => {
  const y = 215 + i * 185;
  return `
  ${i === 2 ? `<rect x="36" y="${y - 64}" width="648" height="148" rx="18" fill="#f1e6d9"/>` : ""}
  <circle cx="81" cy="${y}" r="${i === 2 ? 17 : 12}" fill="${node.color}" stroke="#faf7ef" stroke-width="5"/>
  <text x="127" y="${y - 29}" font-size="29" fill="${node.color}">${node.date}</text>
  <text x="127" y="${y + 22}" font-size="40" font-weight="700" fill="#253e35">${node.title}</text>
  <text x="127" y="${y + 66}" font-size="30" fill="#596454">${node.detail}</text>`;
}).join("");

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="720" height="1300" viewBox="0 0 720 1300">
<title>从选前风险到选后卖盘</title>
<desc>六节点竖版时间线，按日期排列九月监管背景、十一月一日竞选主张、三日选举、四日上涨、五日AI股下跌与六日亚洲部分客户追保报道。节点等距，不表示事件之间存在逐一因果关系。</desc>
<style>text { font-family: "Noto Sans CJK SC", sans-serif; }</style>
<rect width="720" height="1300" fill="#faf7ef"/>
<text x="40" y="70" font-size="46" font-weight="700" fill="#253e35">从选前风险到选后卖盘</text>
<text x="42" y="118" font-size="29" fill="#596454">2026 年 · 风险早已出现，选举改变分量</text>
<path d="M81 215V400" stroke="#bcc1b5" stroke-width="5" stroke-dasharray="8 9"/>
<path d="M81 400V1140" stroke="#bcc1b5" stroke-width="5"/>
${rows}
<path d="M40 1231H680" stroke="#d7dbce" stroke-width="2"/>
<text x="40" y="1273" font-size="26" fill="#596454">日期口径、来源与分析说明见图注及正文</text>
</svg>
`;

const forX = process.argv.includes("--x");
const basename = forX ? "election-risk-timeline-x" : "election-risk-timeline";
const xRows = nodes.map((node, i) => {
  const y = 225 + i * 140;
  const [date, context] = node.date.split(" · ");
  return [
    i === 2 ? '<rect x="28" y="' + (y - 62) + '" width="1024" height="122" rx="18" fill="#f1e6d9"/>' : '',
    '<circle cx="242" cy="' + y + '" r="' + (i === 2 ? 17 : 12) + '" fill="' + node.color + '" stroke="#faf7ef" stroke-width="5"/>',
    '<text x="44" y="' + (y - 8) + '" font-size="38" fill="' + node.color + '">' + date + '</text>',
    '<text x="44" y="' + (y + 35) + '" font-size="30" fill="' + node.color + '">' + context + '</text>',
    '<text x="288" y="' + (y - 8) + '" font-size="46" font-weight="700" fill="#253e35">' + node.title + '</text>',
    '<text x="288" y="' + (y + 40) + '" font-size="34" fill="#596454">' + node.detail + '</text>',
  ].join('\n');
}).join('\n');
const xSvg = [
  '<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1080" viewBox="0 0 1080 1080">',
  '<title>从选前风险到选后卖盘</title>',
  '<desc>六节点方形时间线。日期从上到下排列，节点等距，仅表示事件时序。</desc>',
  '<style>text { font-family: "Noto Sans CJK SC", sans-serif; }</style>',
  '<rect width="1080" height="1080" fill="#faf7ef"/>',
  '<text x="44" y="80" font-size="58" font-weight="700" fill="#253e35">从选前风险到选后卖盘</text>',
  '<text x="46" y="134" font-size="32" fill="#596454">2026 年 · 风险早已出现，选举改变分量</text>',
  '<path d="M242 225V365" stroke="#bcc1b5" stroke-width="5" stroke-dasharray="8 9"/>',
  '<path d="M242 365V925" stroke="#bcc1b5" stroke-width="5"/>',
  xRows,
  '<path d="M44 1005H1036" stroke="#d7dbce" stroke-width="2"/>',
  '<text x="44" y="1051" font-size="29" fill="#596454">节点等距，仅表示时序；日期口径与来源见图注及正文</text>',
  '</svg>',
].join('\n');
writeFileSync(join(dir, basename + ".svg"), forX ? xSvg : svg);
const result = spawnSync("magick", [
  "-background", "none", join(dir, basename + ".svg"),
  "-strip", "PNG24:" + join(dir, basename + ".png"),
], { stdio: "inherit" });
if (result.error) throw result.error;
if (result.status !== 0) process.exit(result.status ?? 1);
console.log("Created " + basename + ".svg and .png (" + (forX ? "1080×1080" : "720×1300") + ").");
