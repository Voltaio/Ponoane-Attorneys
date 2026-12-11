import json, sys, pymupdf as fitz
from PIL import Image
orig = fitz.open(sys.argv[1]); tr = fitz.open(sys.argv[2])
R = 1200 / 72  # px per pt
def col(dr): return None if dr.get('fill') is None else '#%02x%02x%02x' % tuple(round(v*255) for v in dr['fill'])
opts = []
codes = {6: ['A3','A4','B3','B4','C3','C4'], 7: ['D3','D4','E3','E4','F3','F4']}
for pn in (6, 7):
    p = orig[pn]
    drs = p.get_drawings()
    panels = [dr['rect'] for dr in drs if col(dr) == '#172943' and dr['type']=='f' and 250 < dr['rect'].width < 260 and dr['rect'].height > 100]
    tiles = [dr['rect'] for dr in drs if col(dr) == '#f3f0e9' and abs(dr['rect'].width-28.5) < 0.6 and abs(dr['rect'].height-28.5)<0.6]
    labels = [b for b in p.get_text('words') if b[4].startswith('OPTION')]
    panels.sort(key=lambda r: (round(r.y0), r.x0)); tiles.sort(key=lambda r: (round(r.y0), r.x0))
    pix = tr[pn].get_pixmap(dpi=1200, alpha=True)
    im = Image.frombytes('RGBA', (pix.width, pix.height), pix.samples).getchannel('A')
    for i, (pr, tl) in enumerate(zip(panels, tiles)):
        lab = pr.y0 + 19
        def bb(x0, y0, x1, y1):
            box = im.crop((int(x0*R), int(y0*R), int(x1*R), int(y1*R))).point(lambda a: 255 if a > 8 else 0).getbbox()
            return [x0 + box[0]/R, y0 + box[1]/R, x0 + box[2]/R, y0 + box[3]/R]
        art = bb(pr.x0+1, lab+3, tl.x0-1, pr.y1-1)
        sym = bb(tl.x0+1.2, tl.y0+1.2, tl.x1-1.2, tl.y1-1.2)
        opts.append(dict(code=codes[pn][i], page=pn, panel=list(pr), tile=list(tl), art=art, sym=sym))
json.dump(opts, open(sys.argv[3], 'w'), indent=1)
for o in opts: print(o['code'], [round(v,2) for v in o['art']], [round(v,2) for v in o['sym']], 'tile', [round(v,2) for v in o['tile']])
