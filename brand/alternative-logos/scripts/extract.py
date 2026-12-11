import json, os, subprocess, sys, pymupdf as fitz
orig_p, tr_p, bounds_p, outdir, tmp = sys.argv[1:6]
gdoc = fitz.open(sys.argv[6]); gdoc_sym = fitz.open(sys.argv[7])
orig, tr = fitz.open(orig_p), fitz.open(tr_p)
names = {'A3':'Twin-O Orbit','A4':'Stencil Chiaroscuro','B3':'Shadow Fold','B4':'Concentric Vault',
 'C3':'Octagon Rotunda','C4':'Solstice Quadrant','D3':'Poised Sphere','D4':'Twin Perspective',
 'E3':'Interlocked PA','E4':'Bevelled Signet','F3':'Palindrome Totem','F4':'Offset Shear'}
# variants that contain solid knockout shapes (navy/ivory) and so have no clean transparent form
no_transparent = {('A4','lockup'), ('F3','lockup'), ('F3','symbol')}
manifest = []
os.makedirs(tmp, exist_ok=True)
for n, o in enumerate(json.load(open(bounds_p)), 1):
    code = o['code']; slug = names[code].lower().replace(' ', '-')
    d = os.path.join(outdir, f'{n:02d}-{code}-{slug}'); os.makedirs(d, exist_ok=True)
    a, s, t = fitz.Rect(o['art']), fitz.Rect(o['sym']), fitz.Rect(o['tile'])
    jobs = [('lockup', 'navy', gdoc, a + (-10, -10, 10, 10)),
            ('symbol', 'ivory', gdoc_sym, t + (1, 1, -1, -1))]
    for kind in ('lockup', 'symbol'):
        if (code, kind) not in no_transparent:
            r = a if kind == 'lockup' else s
            jobs.append((kind, 'transparent', tr, r + (-1.5, -1.5, 1.5, 1.5)))
    for kind, ground, doc, clip in jobs:
        # pdftocairo rescales non-integer page sizes; grow the padding evenly to whole points
        import math
        gw, gh = math.ceil(clip.width - 1e-6) - clip.width, math.ceil(clip.height - 1e-6) - clip.height
        clip = fitz.Rect(clip.x0 - gw/2, clip.y0 - gh/2, clip.x1 + gw/2, clip.y1 + gh/2)
        base = f'ponoane-{code}-{slug}-{kind}-{ground}'
        raw = os.path.join(tmp, base + '-raw.pdf')
        x = fitz.open(); pg = x.new_page(width=clip.width, height=clip.height)
        pg.show_pdf_page(pg.rect, doc, o['page'], clip=clip); x.save(raw)
        pdf, svg, png = (os.path.join(d, base + e) for e in ('.pdf', '.svg', '.png'))
        subprocess.run(['pdftocairo', '-pdf', '-origpagesizes', raw, pdf], check=True)
        subprocess.run(['pdftocairo', '-svg', '-origpagesizes', raw, svg], check=True)
        # PNG preview: 3000 px on the long edge for lockups, 2000 px for symbols
        px = 3000 if kind == 'lockup' else 2000
        args = ['pdftocairo', '-png', '-singlefile', '-scale-to', str(px)]
        if ground == 'transparent': args.append('-transp')
        subprocess.run(args + [pdf, png[:-4]], check=True)
        manifest.append(dict(n=n, code=code, name=names[code], kind=kind, ground=ground, base=base, dir=d,
                             page=o['page'], clip=list(clip), w=clip.width, h=clip.height))
json.dump(manifest, open(os.path.join(tmp, 'manifest.json'), 'w'), indent=1)
print(len(manifest), 'files sets')
