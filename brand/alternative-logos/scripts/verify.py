import json, os, sys, pymupdf as fitz
from PIL import Image, ImageChops
orig, tr = fitz.open(sys.argv[1]), fitz.open(sys.argv[2])
m = json.load(open(sys.argv[3]))
worst = 0
for e in m:
    src = (tr if e['ground'] == 'transparent' else orig)[e['page']]
    a = src.get_pixmap(dpi=600, clip=fitz.Rect(e['clip']), alpha=True)
    b = fitz.open(os.path.join(e['dir'], e['base'] + '.pdf'))[0].get_pixmap(dpi=600, alpha=True)
    ia = Image.frombytes('RGBA', (a.width, a.height), a.samples)
    ib = Image.frombytes('RGBA', (b.width, b.height), b.samples).resize(ia.size)
    diff = ImageChops.difference(ia, ib)
    hist = diff.convert('L').histogram()
    big = sum(hist[40:]) / (ia.width * ia.height) * 100
    worst = max(worst, big)
    if big > 0.05: print('CHECK', e['base'], f'{big:.3f}% px differ >40')
print('checked', len(m), 'worst %.4f%%' % worst)
