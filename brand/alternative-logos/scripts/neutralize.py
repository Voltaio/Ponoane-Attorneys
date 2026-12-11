import sys, re, pymupdf as fitz
src, out = sys.argv[1], sys.argv[2]
d = fitz.open(src)
pat = re.compile(rb'(-?[\d.]+) (-?[\d.]+) ([\d.]+) ([\d.]+) re\n([fS])\b')
for pn in (6, 7):
    p = d[pn]
    for xref in p.get_contents():
        s = d.xref_stream(xref)
        n = 0
        def rep(m):
            global n
            w, h = float(m.group(3)), float(m.group(4))
            if w >= 30 and h >= 30:
                n += 1
                return m.group(0)[:-1] + b'n'
            return m.group(0)
        s2 = pat.sub(rep, s)
        d.update_stream(xref, s2)
        print('page', pn+1, 'neutralised', n)
d.save(out, garbage=0)
