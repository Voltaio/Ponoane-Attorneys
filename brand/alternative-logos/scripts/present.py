import json, os, sys, pymupdf as fitz
man, out = json.load(open(sys.argv[1])), sys.argv[2]
FD = '/usr/share/fonts/opentype/inter/'
NAVY, IVORY, CHAMP = (23/255, 41/255, 67/255), (243/255, 240/255, 233/255), (180/255, 154/255, 112/255)
INK, MUTE, RULE = (23/255, 41/255, 67/255), (0.42, 0.44, 0.48), (0.86, 0.85, 0.82)
W, H, M = 841.89, 595.28, 48
TERR = {'A': 'Wordmark', 'B': 'Monogram', 'C': 'Emblem', 'D': 'Abstract', 'E': 'Modern Classic', 'F': 'Experimental'}
doc = fitz.open()
def fonts(pg):
    for n, f in (('il', 'Inter-Light.otf'), ('ir', 'Inter-Regular.otf'), ('im', 'Inter-Medium.otf')):
        pg.insert_font(fontname=n, fontfile=FD + f)
def text(pg, x, y, s, size, font='ir', color=INK, align=0, spacing=0):
    f = fitz.Font(fontfile=FD + {'il': 'Inter-Light.otf', 'ir': 'Inter-Regular.otf', 'im': 'Inter-Medium.otf'}[font])
    if spacing: s2 = s
    w = f.text_length(s, fontsize=size) + spacing * max(len(s) - 1, 0)
    if align == 1: x -= w / 2
    if align == 2: x -= w
    if spacing:
        for ch in s:
            pg.insert_text((x, y), ch, fontsize=size, fontname=font, color=color); x += f.text_length(ch, fontsize=size) + spacing
    else:
        pg.insert_text((x, y), s, fontsize=size, fontname=font, color=color)
def chrome(pg, right, pno, total):
    text(pg, M, 40, 'PONOANE ATTORNEYS  ·  ALTERNATIVE LOGO OPTIONS', 7, 'im', MUTE, spacing=1.2)
    text(pg, W - M, 40, right, 7, 'im', MUTE, align=2, spacing=1.2)
    pg.draw_line((M, 50), (W - M, 50), color=RULE, width=0.5)
    pg.draw_line((M, H - 44), (W - M, H - 44), color=RULE, width=0.5)
    text(pg, M, H - 30, 'Extracted from: Ponoane Attorneys, Brand Identity Guidelines, pp. 7–8 (Round 2 finalist shortlist). Artwork unaltered.', 7, 'ir', MUTE)
    text(pg, W - M, H - 30, f'{pno} / {total}', 7, 'ir', MUTE, align=2)

variants = [e for e in man if e['ground'] != 'transparent']
variants.sort(key=lambda e: (e['n'], e['kind'] != 'lockup'))
total = len(variants) + 1
# ---- cover / index
pg = doc.new_page(width=W, height=H); fonts(pg); chrome(pg, 'INDEX', 1, total)
text(pg, M, 112, 'Alternative Logo Options', 30, 'il', INK)
text(pg, M, 136, 'Twelve Round 2 finalist concepts, each shown as its primary lockup and its standalone symbol. 24 variations, one per page.', 10, 'ir', MUTE)
y0, cols = 178, [M, M + 70, M + 120, M + 300, M + 420, M + 560]
for x, h in zip(cols, ['OPTION', 'CODE', 'NAME', 'TERRITORY', 'LOCKUP (VAR.)', 'SYMBOL (VAR.)']):
    text(pg, x, y0, h, 6.5, 'im', MUTE, spacing=1)
pg.draw_line((M, y0 + 7), (W - M, y0 + 7), color=RULE, width=0.5)
opts = []
for e in variants:
    if e['n'] not in [o['n'] for o in opts]: opts.append(e)
vno = {(e['n'], e['kind']): i + 1 for i, e in enumerate(variants)}
for i, o in enumerate(opts):
    y = y0 + 26 + i * 24
    row = [f"{o['n']:02d}", o['code'], o['name'], TERR[o['code'][0]], f"{vno[(o['n'], 'lockup')]:02d}  ·  page {vno[(o['n'], 'lockup')] + 1}", f"{vno[(o['n'], 'symbol')]:02d}  ·  page {vno[(o['n'], 'symbol')] + 1}"]
    for x, s, f in zip(cols, row, ['ir', 'im', 'ir', 'ir', 'ir', 'ir']): text(pg, x, y, s, 9.5, f, INK if f == 'im' or x == cols[2] else MUTE)
    pg.draw_line((M, y + 9), (W - M, y + 9), color=RULE, width=0.3)
# ---- variation pages
PX0, PY0, PX1, PY1 = M, 70, W - M, 452        # plate
pw, ph = PX1 - PX0, PY1 - PY0
lk = [e for e in variants if e['kind'] == 'lockup']; sy = [e for e in variants if e['kind'] == 'symbol']
s_lock = min(0.60 * pw / max(e['w'] for e in lk), 0.62 * ph / max(e['h'] for e in lk))
s_sym = 0.78 * ph / max(e['h'] for e in sy)
for i, e in enumerate(variants):
    v = i + 1
    pg = doc.new_page(width=W, height=H); fonts(pg); chrome(pg, f'VARIATION {v:02d} OF {len(variants)}', v + 1, total)
    lock = e['kind'] == 'lockup'
    pg.draw_rect(fitz.Rect(PX0, PY0, PX1, PY1), color=None if lock else RULE, fill=NAVY if lock else IVORY, width=0.5)
    s = s_lock if lock else s_sym
    w, h = e['w'] * s, e['h'] * s
    cx, cy = (PX0 + PX1) / 2, (PY0 + PY1) / 2
    r = fitz.Rect(cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2)
    src = fitz.open(os.path.join(e['dir'], e['base'] + '.pdf'))
    pg.show_pdf_page(r, src, 0)
    # label block
    text(pg, M, 492, f'{v:02d}', 26, 'il', CHAMP)
    text(pg, M + 50, 480, f"OPTION {e['code']}  ·  {TERR[e['code'][0]].upper()}", 7, 'im', MUTE, spacing=1.2)
    text(pg, M + 50, 499, e['name'], 15, 'ir', INK)
    sub = 'Primary lockup  ·  shown on its original Midnight Navy ground' if lock else 'Standalone symbol  ·  shown on its original Warm Ivory ground'
    text(pg, M + 50, 516, sub, 8.5, 'ir', MUTE)
    pg_src = 7 if e['page'] == 6 else 8
    text(pg, W - M, 480, 'SOURCE', 7, 'im', MUTE, align=2, spacing=1.2)
    text(pg, W - M, 497, f'Brand Identity Guidelines, page {pg_src}', 8.5, 'ir', INK, align=2)
    rel = os.path.basename(e['dir'])
    text(pg, W - M, 512, f'Files: logos/{rel}/', 8.5, 'ir', MUTE, align=2)
doc.set_metadata({'title': 'Ponoane Attorneys — Alternative Logo Options (extracted)', 'author': 'Ponoane Attorneys',
                  'subject': 'Alternative logo variations extracted from the Brand Identity Guidelines, pp. 7–8'})
doc.subset_fonts()
doc.save(out, garbage=4, deflate=True)
print('pages', len(doc), 's_lock', round(s_lock, 2), 's_sym', round(s_sym, 2))
