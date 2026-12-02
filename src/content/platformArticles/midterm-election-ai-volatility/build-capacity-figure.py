"""Two separate capacity shares from dated SemiAnalysis estimates."""

import hashlib
import json
import os
from pathlib import Path
from tempfile import TemporaryDirectory

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.font_manager import FontProperties
from matplotlib.patches import Rectangle
from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

directory = Path(__file__).resolve().parent
data = json.loads((directory / "datacenter-buildout-shares.json").read_text())
started = data["buildout"]["under_construction_share_approx"]
moratoriums = data["local_moratoriums"]
delayed = moratoriums["delayed_capacity"] / moratoriums["exposed_capacity_approx"]
paper, ink, muted = "#faf7ef", "#253e35", "#596454"
green, orange, neutral = "#286755", "#a85b35", "#e0e2d7"
plt.rcParams.update({"svg.hashsalt": "datacenter-capacity-2026"})

with TemporaryDirectory(prefix="capacity-chart-font-") as font_directory:
    fonts = {}
    for weight in (400, 700):
        face = TTFont(os.environ["ARTICLE_CJK_FONT"], fontNumber=2)
        # Only the figure's glyphs are needed before instantiating the CJK font.
        glyphs = subset.Subsetter()
        glyphs.populate(text=Path(__file__).read_text() + "0123456789.%")
        glyphs.subset(face)
        face = instantiateVariableFont(face, {"wght": weight}, inplace=True)
        font_path = Path(font_directory) / f"NotoSansCJKsc-{weight}.otf"
        face.save(font_path)
        face.close()
        fonts[weight] = FontProperties(fname=font_path)

    fig = plt.figure(figsize=(7.2, 7.8), dpi=150, facecolor=paper)
    ax = fig.add_axes([0, 0, 1, 1])
    ax.set_xlim(0, 1)
    ax.set_ylim(0, 1)
    ax.axis("off")

    def label(x, y, text, size=20, weight=400, color=ink, align="left"):
        ax.text(x, y, text, fontsize=size, fontproperties=fonts[weight],
                color=color, ha=align, va="center")

    label(.5, .945, "已有建设打底，限制也有边界", 25, 700, align="center")
    label(.5, .889, "每根横条分别代表该组全部容量", 18, color=muted, align="center")

    label(.08, .805, "2027 年投运容量：开工进度", 22, 700)
    label(.08, .758, "11 月 1 日估计 · 美国 20 州样本 · 33.8 GW", 17, color=muted)
    left, bar_width, bar_height = .08, .84, .09
    ax.add_patch(Rectangle((left, .625), bar_width * started, bar_height, color=green, lw=0))
    ax.add_patch(Rectangle((left + bar_width * started, .625), bar_width * (1 - started), bar_height, color=neutral, lw=0))
    label(left + bar_width * started / 2, .67, f"约 {started:.0%}", 29, 700, "white", "center")
    label(left + bar_width * (1 + started) / 2, .67, f"约 {1-started:.0%}", 23, 700, align="center")
    label(left + bar_width * started / 2, .585, "已开工", 21, 700, green, "center")
    label(left + bar_width * (1 + started) / 2, .585, "尚未开工", 21, 700, align="center")
    label(.5, .533, "开工状态不等于后续许可已全部解决", 17, color=muted, align="center")

    ax.plot([.08, .92], [.48, .48], color="#d5d9cc", lw=1)
    label(.08, .429, "地方暂停令：真正延误多少", 22, 700)
    label(.08, .382, "9 月 15 日估计 · 受限区域内约 20 GW", 17, color=muted)
    ax.add_patch(Rectangle((left, .255), bar_width * delayed, bar_height, color=orange, lw=0))
    ax.add_patch(Rectangle((left + bar_width * delayed, .255), bar_width * (1 - delayed), bar_height, color=neutral, lw=0))
    label(left + bar_width * (1 + delayed) / 2, .3, f"未因此延误约 {1-delayed:.1%}", 21, 700, align="center")
    ax.plot([left + bar_width * delayed / 2] * 2, [.255, .219], color=orange, lw=1.5)
    label(.08, .189, f"因此延误约 {delayed:.1%}", 23, 700, orange)
    label(.92, .189, "1.525 GW", 21, 700, orange, "right")

    label(.5, .104, "两组样本不同；非德州选举后的延误率", 17, color=muted, align="center")
    label(.5, .055, "来源：SemiAnalysis · 2026 年 9 月、11 月", 16, color=muted, align="center")
    for suffix in ("png", "svg"):
        output = directory / f"datacenter-buildout-shares.{suffix}"
        fig.savefig(output, dpi=150, facecolor=paper,
                    metadata={"Date": None} if suffix == "svg" else {"Software": "Matplotlib"})
        print(f"{output.name}: sha256={hashlib.sha256(output.read_bytes()).hexdigest()}")
    plt.close(fig)
print(json.dumps({"started_share": started, "delayed_share": delayed, "not_delayed_by_these_moratoriums": 1-delayed}))
