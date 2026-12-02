"""Render Alphabet's reported Q3 cash-flow bridge; see the adjacent source notes."""

import hashlib
import json
import os
from pathlib import Path
from tempfile import TemporaryDirectory

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.font_manager import FontProperties
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

directory = Path(__file__).resolve().parent
data = json.loads((directory / "alphabet-cash-flow.json").read_text())
if data["operating_cash_flow"] - data["cash_capex"] != data["free_cash_flow"]:
    raise ValueError("The reported cash-flow figures do not reconcile")

# Source values are millions of USD; one 亿美元 is 100 million USD.
cfo, capex, fcf = (data[key] / 100 for key in (
    "operating_cash_flow", "cash_capex", "free_cash_flow"
))
font_collection = os.environ["ARTICLE_CJK_FONT"]
paper, ink, muted = "#faf7ef", "#253e35", "#596454"
green, orange = "#286755", "#a85b35"
plt.rcParams.update({"svg.hashsalt": "alphabet-cash-flow-2026-q3"})

with TemporaryDirectory(prefix="alphabet-chart-font-") as font_directory:
    # Noto Sans CJK's bundled variable collection has its SC face at index 2.
    # Instantiate readable regular and bold weights (the variable default is thin).
    fonts = {}
    for weight in (400, 700):
        face = TTFont(font_collection, fontNumber=2)
        face = instantiateVariableFont(face, {"wght": weight}, inplace=True)
        font_path = Path(font_directory) / f"NotoSansCJKsc-{weight}.otf"
        face.save(font_path)
        face.close()
        fonts[weight] = FontProperties(fname=font_path)

    fig = plt.figure(figsize=(7.2, 7.8), dpi=150, facecolor=paper)
    ax = fig.add_axes([0.12, 0.23, 0.83, 0.54], facecolor=paper)
    positions, width = [0, 1.25, 2.5], 0.76
    ax.bar(positions[0], cfo, width, bottom=0, color=green, zorder=3)
    ax.bar(positions[1], capex, width, bottom=fcf, color=orange, zorder=3)
    ax.bar(positions[2], -fcf, width, bottom=fcf, color=orange, zorder=3)
    ax.plot([positions[0] + width / 2, positions[1] - width / 2], [cfo, cfo],
            color=muted, linewidth=1.5, linestyle=(0, (3, 3)), zorder=2)
    ax.plot([positions[1] + width / 2, positions[2] - width / 2], [fcf, fcf],
            color=muted, linewidth=1.5, linestyle=(0, (3, 3)), zorder=2)
    ax.annotate("", xy=(positions[1], fcf + 12), xytext=(positions[1], cfo - 12),
                arrowprops={"arrowstyle": "->", "color": "#efd1bc", "lw": 2.5}, zorder=4)
    ax.axhline(0, color=ink, linewidth=1.25, zorder=2)
    ax.set_xlim(-0.65, 3.08)
    ax.set_ylim(-160, 500)
    ax.set_yticks([0, 200, 400])
    ax.set_yticklabels(["0", "200", "400"], fontproperties=fonts[400], fontsize=17, color=muted)
    ax.grid(axis="y", color="#d8dccf", linewidth=0.8, zorder=0)
    ax.set_xticks(positions)
    ax.set_xticklabels(["经营净现金", "减：资本开支", "自由现金流"],
                       fontproperties=fonts[700], fontsize=18, color=ink)
    ax.tick_params(axis="both", length=0, pad=9)
    for spine in ax.spines.values():
        spine.set_visible(False)

    ax.text(positions[0], cfo + 15, f"+{cfo:.0f}", ha="center", va="bottom",
            fontproperties=fonts[700], fontsize=28, color=green)
    ax.text(positions[1], (cfo + fcf) / 2, f"−{capex:.0f}", ha="center", va="center",
            fontproperties=fonts[700], fontsize=28, color="white",
            bbox={"facecolor": orange, "edgecolor": "none", "pad": 3}, zorder=5)
    ax.text(positions[2], fcf - 16, f"−{-fcf:.0f}", ha="center", va="top",
            fontproperties=fonts[700], fontsize=28, color=orange)

    fig.text(0.5, 0.94, "生意在回款，建设花得更多", ha="center", va="center",
             fontproperties=fonts[700], fontsize=27, color=ink)
    fig.text(0.5, 0.875, "Alphabet 集团 · 2026 年第三季度", ha="center",
             fontproperties=fonts[400], fontsize=21, color=muted)
    fig.text(0.5, 0.824, "单位：亿美元", ha="center",
             fontproperties=fonts[400], fontsize=19, color=muted)
    fig.text(0.5, 0.105, "扣掉建设支出，当季还差约 91 亿美元", ha="center",
             fontproperties=fonts[700], fontsize=21, color=ink)
    fig.text(0.5, 0.052, "来源：公司季度财报 · 金额四舍五入", ha="center",
             fontproperties=fonts[400], fontsize=17, color=muted)
    for suffix in ("png", "svg"):
        output = directory / f"alphabet-cash-flow.{suffix}"
        fig.savefig(output, dpi=150, facecolor=paper,
                    metadata={"Date": None} if suffix == "svg" else {"Software": "Matplotlib"})
        print(f"{output.name}: sha256={hashlib.sha256(output.read_bytes()).hexdigest()}")
    plt.close(fig)
print(json.dumps({"unit": "亿美元", "operating_cash_flow": cfo, "cash_capex": capex, "free_cash_flow": fcf}, ensure_ascii=False))
