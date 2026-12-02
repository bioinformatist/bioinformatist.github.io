import { spawnSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const future = 100;
const years = 10;
const rates = [0.10, 0.08];
const values = rates.map((rate) => future / (1 + rate) ** years);
const colors = ["#a85b35", "#286755"];
const rows = rates.map((rate, i) => {
  const y = 255 + i * 225;
  return `
  <rect x="40" y="${y - 90}" width="920" height="185" rx="20" fill="${i ? "#e5eee7" : "#f1e6d9"}"/>
  <rect x="70" y="${y - 45}" width="250" height="95" rx="12" fill="${colors[i]}"/>
  <text x="195" y="${y + 20}" class="amount" fill="#fff">${values[i].toFixed(1)} 元</text>
  <text x="510" y="${y - 22}" class="rate">年回报要求 ${rate * 100}%</text>
  <path d="M675 ${y + 19}H355M369 ${y + 5}L355 ${y + 19}L369 ${y + 33}" fill="none" stroke="${colors[i]}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="510" y="${y + 72}" class="small">折算到今天</text>
  <rect x="710" y="${y - 45}" width="220" height="95" rx="12" fill="#fff" stroke="#b1b7aa" stroke-width="2"/>
  <text x="820" y="${y + 20}" class="amount" fill="#253e35">100 元</text>`;
}).join("");

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="730" viewBox="0 0 1000 730">
<title>同样的未来收入，今天值多少钱？</title>
<desc>十年末预计收到100元，中间没有其他现金流。要求年回报10%时，现值约38.6元；要求年回报8%时，现值约46.3元，增加约20%。</desc>
<style>
  text { font-family: "Noto Sans CJK SC", sans-serif; text-anchor: middle; }
  .amount { font-size: 50px; font-weight: 700; }
  .rate { font-size: 36px; font-weight: 600; fill: #253e35; }
  .small { font-size: 32px; fill: #5d675e; }
</style>
<rect width="1000" height="730" fill="#faf7ef"/>
<text x="500" y="66" font-size="43" font-weight="700" fill="#253e35">同样的未来收入，今天值多少钱？</text>
<text x="195" y="137" font-size="38" fill="#253e35">今天</text>
<text x="820" y="137" font-size="38" fill="#253e35">10 年后</text>
${rows}
<text x="500" y="630" font-size="38" font-weight="700" fill="#286755">回报要求降低，今天可多付约 20%</text>
<text x="500" y="687" class="small">假设示例 · 中间无其他现金流 · 按年复利</text>
</svg>
`;

writeFileSync(join(dir, "dcf-present-value.svg"), svg);
const result = spawnSync("magick", [
  "-background", "none", join(dir, "dcf-present-value.svg"),
  "-strip", `PNG24:${join(dir, "dcf-present-value.png")}`,
], { stdio: "inherit" });
if (result.error) throw result.error;
if (result.status !== 0) process.exit(result.status ?? 1);
console.log(JSON.stringify({ future, years, rates, values, increasePercent: (values[1] / values[0] - 1) * 100 }));
