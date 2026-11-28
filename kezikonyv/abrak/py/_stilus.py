"""Közös matplotlib-stílus a kézikönyv Python-ábráihoz (PE-arculat).
Minden ábraszkript: python3 <szkript>.py <gen-mappa>; SVG-t és PDF-et ír azonos néven."""
import sys
from pathlib import Path
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib import font_manager as _fm

# a tároló betűi (IBM Plex, Raleway) – CI-ben és helyben is ugyanazok
for _f in (Path(__file__).resolve().parents[3] / "_shared" / "fonts" / "ttf").glob("*.ttf"):
    _fm.fontManager.addfont(str(_f))

PE = {"kek": "#285780", "sotet": "#1B3A57", "kozep": "#4F7FAD", "vilagos": "#A9C4DE", "halvany": "#E6EEF6",
      "kiemel": "#E07B39", "zold": "#3E8E63", "piros": "#B83A3A", "lila": "#7A5C99", "sarga": "#D9A520",
      "szurke": "#6B7280", "szurkeH": "#F1F2F4", "szoveg": "#1F2933"}

plt.rcParams.update({
    "font.family": ["IBM Plex Sans", "DejaVu Sans"], "font.size": 9, "axes.titlesize": 9.5, "axes.labelsize": 9,
    "xtick.labelsize": 8, "ytick.labelsize": 8, "legend.fontsize": 8, "axes.edgecolor": PE["szurke"],
    "axes.labelcolor": PE["szoveg"], "xtick.color": PE["szurke"], "ytick.color": PE["szurke"],
    "axes.spines.top": False, "axes.spines.right": False, "axes.grid": True, "grid.color": "#e6e9ee",
    "grid.linewidth": 0.6, "svg.fonttype": "path", "pdf.fonttype": 42, "axes.formatter.use_locale": False,
    "axes.titleweight": "semibold", "figure.dpi": 150, "savefig.bbox": "tight", "savefig.pad_inches": 0.04})


def tizedesvesszo(ax, x=True, y=True, d=None):
    """Tizedesvessző a tengelyfeliratokon (magyar szedés)."""
    from matplotlib.ticker import FuncFormatter
    def f(v, _):
        s = (f"{v:.{d}f}" if d is not None else f"{v:g}")
        return s.replace(".", ",").replace("-", "−")
    if x: ax.xaxis.set_major_formatter(FuncFormatter(f))
    if y: ax.yaxis.set_major_formatter(FuncFormatter(f))


def ment(fig, nev):
    gen = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(".")
    gen.mkdir(parents=True, exist_ok=True)
    fig.savefig(gen / f"{nev}.svg")
    fig.savefig(gen / f"{nev}.pdf")
    plt.close(fig)
