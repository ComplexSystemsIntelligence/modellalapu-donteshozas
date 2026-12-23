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
      "kiemel": "#00B0B9", "zold": "#3E8E63", "piros": "#B83A3A", "lila": "#7A5C99", "sarga": "#D9A520",
      "szurke": "#6B7280", "szurkeH": "#F1F2F4", "szoveg": "#1F2933"}

plt.rcParams.update({
    "font.family": ["IBM Plex Sans", "DejaVu Sans"], "font.size": 9.5, "axes.titlesize": 9.5, "axes.labelsize": 9.5,
    "xtick.labelsize": 9, "ytick.labelsize": 9, "legend.fontsize": 9, "axes.edgecolor": PE["szurke"],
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


SZELESSEG = 5.3  # hüvelyk (kb. 135 mm): a nyomtatott szövegtükör szélessége, így a betűméret 1:1-ben jelenik meg


def _korlatoz(figsize):
    if figsize is None:
        return figsize
    w, h = figsize
    return (SZELESSEG, h * SZELESSEG / w) if w > SZELESSEG else (w, h)


_eredeti_subplots, _eredeti_figure = plt.subplots, plt.figure
plt.subplots = lambda *a, figsize=None, **k: _eredeti_subplots(*a, figsize=_korlatoz(figsize), **k)
plt.figure = lambda *a, figsize=None, **k: _eredeti_figure(*a, figsize=_korlatoz(figsize), **k)


def ment(fig, nev):
    # az ábrát a nyomtatási szélességre kicsinyítjük; a betűk pontmérete változatlan marad
    w, h = fig.get_size_inches()
    if w > SZELESSEG:
        k = SZELESSEG / w; fig.set_size_inches(w * k, h * k)
    gen = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(".")
    gen.mkdir(parents=True, exist_ok=True)
    fig.savefig(gen / f"{nev}.svg")
    fig.savefig(gen / f"{nev}.pdf")
    plt.close(fig)
