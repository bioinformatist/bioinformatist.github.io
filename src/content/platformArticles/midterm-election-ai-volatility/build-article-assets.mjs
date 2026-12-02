import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const source = `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="640" viewBox="0 0 1600 640">
<title>跳楼机与远处建设中的城市</title>
<defs>
  <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#ede8db"/><stop offset="1" stop-color="#c9d9d1"/></linearGradient>
</defs>
<rect width="1600" height="640" fill="url(#sky)"/>
<circle cx="1270" cy="165" r="83" fill="#f5c482"/>
<path d="M0 425Q200 340 430 405T850 410T1250 390T1600 405V640H0Z" fill="#a9c0b6"/>
<g fill="#8aa79d">
  <path d="M790 440V305H860V440M875 440V250H945V440M965 440V325H1015V440M1040 440V205H1125V440M1145 440V285H1205V440M1230 440V245H1305V440M1330 440V320H1400V440M1420 440V275H1490V440"/>
</g>
<g fill="#547f75">
  <path d="M830 475V365H900V475M930 475V320H1010V475M1055 475V290H1140V475M1180 475V345H1255V475M1310 475V280H1380V475M1435 475V365H1510V475"/>
</g>
<g fill="none" stroke="#dce6dc" stroke-width="7">
  <path d="M1070 315H1125M1070 345H1125M1070 375H1125M1070 405H1125M1070 435H1125M1325 305H1365M1325 335H1365M1325 365H1365M1325 395H1365M1325 425H1365"/>
</g>
<g fill="none" stroke="#547f75" stroke-width="7" stroke-linejoin="round">
  <path d="M1100 290V145H990L1155 115V145H1100M1005 145V195M1100 145L1155 115M1350 280V180H1240L1430 150V180H1350M1255 180V225M1350 180L1430 150"/>
</g>
<path d="M0 535Q300 485 630 530T1160 510T1600 525V640H0Z" fill="#365d55"/>
<path d="M745 640Q825 555 1045 500" fill="none" stroke="#9db5a3" stroke-width="40"/>
<path d="M300 600H650L605 575H345Z" fill="#163e39"/>
<path d="M425 575V65H525V575" fill="#214f49" stroke="#163e39" stroke-width="8"/>
<path d="M445 80V570M505 80V570" stroke="#92b5a4" stroke-width="8"/>
<path d="M455 100H495M455 145H495M455 190H495M455 235H495M455 280H495M455 325H495M455 370H495M455 415H495M455 460H495M455 505H495M455 550H495" stroke="#517f70" stroke-width="6"/>
<path d="M415 65H535L520 45H430Z" fill="#163e39"/>
<g stroke="#bd673e" stroke-width="6" stroke-linecap="round" opacity=".6">
  <path d="M355 175V235M380 145V210M570 165V230M595 195V240"/>
</g>
<rect x="335" y="260" width="280" height="72" rx="15" fill="#d47847" stroke="#163e39" stroke-width="7"/>
<path d="M350 316H600" stroke="#f6c18a" stroke-width="8"/>
<g fill="#163e39" stroke="#163e39" stroke-width="7" stroke-linecap="round">
  <circle cx="368" cy="248" r="12"/><path d="M368 267V292M358 280L349 253M378 280L385 252M361 327V350M375 327V350"/>
  <circle cx="410" cy="247" r="12"/><path d="M410 266V292M400 280L392 260M420 280L428 260M403 327V348M417 327V348"/>
  <circle cx="540" cy="248" r="12"/><path d="M540 267V292M530 280L524 252M550 280L560 245M533 327V350M547 327V350"/>
  <circle cx="582" cy="247" r="12"/><path d="M582 266V292M572 280L565 258M592 280L600 255M575 327V347M589 327V347"/>
</g>
<path d="M0 612Q400 570 785 615T1600 595V640H0Z" fill="#163e39"/>
</svg>
`;

writeFileSync(join(dir, "x-article-cover.svg"), source);
const result = spawnSync("magick", [
  "-background", "none", join(dir, "x-article-cover.svg"),
  "-strip", `PNG24:${join(dir, "x-article-cover.png")}`,
], { stdio: "inherit" });
if (result.error) throw result.error;
assert.equal(result.status, 0);
console.log("x-article-cover 1600x640");
