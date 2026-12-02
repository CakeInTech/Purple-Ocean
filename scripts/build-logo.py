"""Rebuild the Purple Ocean logo (from purpleocean.us) as clean vector files.

Usage: python3 scripts/build-logo.py path/to/CormorantGaramond.ttf
Writes public/brand/*.svg, src/app/icon.svg and src/components/brand/logo-paths.ts.
"""
import math, sys, json, pathlib
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen

ROOT = pathlib.Path(__file__).resolve().parent.parent
font = TTFont(sys.argv[1])
if "fvar" in font:
    from fontTools.varLib.instancer import instantiateVariableFont
    font = instantiateVariableFont(font, {"wght": 700})
gs = font.getGlyphSet(); cmap = font.getBestCmap(); upm = font["head"].unitsPerEm
CAP = font["OS/2"].sCapHeight or 0.63 * upm
S = 100 / CAP  # scale so cap height = 100 units

def glyph(ch):
    return cmap[ord(ch)]

def line_path(text, width, x0, baseline):
    """Lay out caps justified to `width`, returning (svg path, ink bounds)."""
    names = [glyph(c) for c in text]
    # ink extents of each glyph
    boxes = []
    for n in names:
        bp = BoundsPen(gs); gs[n].draw(bp); boxes.append(bp.bounds)
    inks = [(b[2] - b[0]) * S for b in boxes]
    gap = (width - sum(inks)) / (len(names) - 1)
    pen = SVGPathPen(gs, ntos=lambda v: f"{v:.1f}".rstrip("0").rstrip("."))
    x = x0
    for n, b, w in zip(names, boxes, inks):
        # place glyph so its ink starts at x; flip y (font is y-up)
        t = TransformPen(pen, (S, 0, 0, -S, x - b[0] * S, baseline))
        gs[n].draw(t)
        x += w + gap
    return pen.getCommands()

def wave(cx, cy, width, amp, periods=3.5, flat=0.05):
    """The logo's wave: a short flat at crest height, `periods` cosine waves,
    then a short flat at trough height. Slopes are zero where the flats join."""
    pts = []
    n = 280
    for i in range(n + 1):
        u = i / n
        x = cx - width / 2 + u * width
        v = min(1.0, max(0.0, (u - flat) / (1 - 2 * flat)))
        y = cy - amp * math.cos(v * periods * 2 * math.pi)
        pts.append((x, y))
    return "M" + " L".join(f"{x:.1f} {y:.1f}" for x, y in pts)

# Geometry, in units where cap height = 100 (proportions measured from the original).
W = 1180                       # width both text lines are justified to
TOP = 0
p1 = line_path("PURPLE", W, 0, TOP + 100)
p2 = line_path("OCEAN", W - 40, 20, TOP + 100 + 100 + 105)
WAVE_Y = TOP + 305 + 70 + 34 + 18
WAVE_W, AMP, STROKE = 900, 34, 36
wv = wave(W / 2, WAVE_Y, WAVE_W, AMP)
BOX = (0, 0, W, WAVE_Y + AMP + STROKE / 2)

# Horizontal lockup pieces: wave-only mark, single-line wordmark.
MARK_W = 300
mark = wave(MARK_W / 2, 0, 214, 32, periods=1.5, flat=0.08)

def single_line(text, tracking):
    names = [glyph(c) if c != " " else None for c in text]
    pen = SVGPathPen(gs, ntos=lambda v: f"{v:.1f}".rstrip("0").rstrip("."))
    x = 0.0
    space = font["hmtx"][cmap[32]][0] * S
    for n in names:
        if n is None:
            x += space + tracking; continue
        bp = BoundsPen(gs); gs[n].draw(bp); b = bp.bounds
        t = TransformPen(pen, (S, 0, 0, -S, x - b[0] * S, 100))
        gs[n].draw(t)
        x += (b[2] - b[0]) * S + tracking
    return pen.getCommands(), x - tracking

word, word_w = single_line("PURPLE OCEAN", 46)

out = {
    "stacked": {"viewBox": f"{BOX[0]} {-STROKE} {BOX[2]} {BOX[3] + STROKE}", "text": p1 + p2, "wave": wv, "stroke": STROKE},
    "wordmark": {"viewBox": f"0 0 {word_w:.0f} 100", "text": word},
    "mark": {"viewBox": f"0 -80 {MARK_W} 160", "wave": mark, "stroke": 30},
}

PURPLE = "#8c52fe"
brand = ROOT / "public" / "brand"; brand.mkdir(parents=True, exist_ok=True)
st = out["stacked"]
def svg(view, body, bg=None, pad=0):
    vb = [float(v) for v in view.split()]
    vb = [vb[0] - pad, vb[1] - pad, vb[2] + 2 * pad, vb[3] + 2 * pad]
    rect = f'<rect x="{vb[0]}" y="{vb[1]}" width="{vb[2]}" height="{vb[3]}" fill="{bg}"/>' if bg else ""
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{" ".join(f"{v:g}" for v in vb)}" role="img" aria-label="Purple Ocean">{rect}{body}</svg>\n'
stacked_body = lambda c: f'<path fill="{c}" d="{st["text"]}"/><path fill="none" stroke="{c}" stroke-width="{st["stroke"]}" stroke-linecap="round" stroke-linejoin="round" d="{st["wave"]}"/>'
(brand / "purple-ocean-logo.svg").write_text(svg(st["viewBox"], stacked_body("#ffffff"), PURPLE, 260))
(brand / "purple-ocean-logo-white.svg").write_text(svg(st["viewBox"], stacked_body("#ffffff"), None, 20))
(brand / "purple-ocean-logo-purple.svg").write_text(svg(st["viewBox"], stacked_body(PURPLE), None, 20))
mk = out["mark"]
mark_body = f'<path fill="none" stroke="#ffffff" stroke-width="{mk["stroke"]}" stroke-linecap="round" stroke-linejoin="round" d="{mk["wave"]}"/>'
icon = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -150 300 300"><rect x="0" y="-150" width="300" height="300" rx="68" fill="{PURPLE}"/>{mark_body}</svg>\n'
(brand / "purple-ocean-icon.svg").write_text(icon)
(ROOT / "src" / "app" / "icon.svg").write_text(icon)

ts = ROOT / "src" / "components" / "brand"; ts.mkdir(parents=True, exist_ok=True)
(ts / "logo-paths.ts").write_text(
    "// Generated by scripts/build-logo.py from the purpleocean.us logo. Do not edit by hand.\n"
    f"export const LOGO = {json.dumps(out, indent=2)} as const;\n"
)
print("ok", out["stacked"]["viewBox"], out["wordmark"]["viewBox"])
