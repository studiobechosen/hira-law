# Favicon proposal: gold capital H (Cormorant Garamond, ordinary type, SIL OFL) on a charcoal rounded square.
# Glyph outline is converted to a path so the SVG needs no font. No part of the logo is reused.
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
f = TTFont('node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-700-normal.woff')
gs = f.getGlyphSet(); name = f.getBestCmap()[ord('H')]
g = gs[name]; upm = f['head'].unitsPerEm
cap = f['OS/2'].sCapHeight or 0.63 * upm
size = 512
scale = (size * 0.46) / cap
adv = g.width * scale
ox = (size - adv) / 2; baseline = size * 0.66
pen = SVGPathPen(gs, ntos=lambda v: ('%.1f' % v).rstrip('0').rstrip('.'))
g.draw(TransformPen(pen, (scale, 0, 0, -scale, ox, baseline)))
d = pen.getCommands()
def svg(underline=True, rx=112):
    ul = f'<rect x="{ox:.1f}" y="{baseline+28:.1f}" width="{adv:.1f}" height="9" fill="#C9971C"/>' if underline else ''
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {size} {size}">'
            f'<rect width="{size}" height="{size}" rx="{rx}" fill="#303030"/>'
            f'<path d="{d}" fill="#C9971C"/>{ul}</svg>')
open('public/icon.svg', 'w').write(svg())
open('tools/icon-flat.svg', 'w').write(svg(True, 0))      # square, for apple-touch / maskable
open('tools/icon-nounderline.svg', 'w').write(svg(False))  # for 16px
print(len(d))
