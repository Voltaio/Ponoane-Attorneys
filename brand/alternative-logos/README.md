# Ponoane Attorneys — Alternative Logo Options (extracted)

Source: *Ponoane Attorneys Brand Identity Guidelines* (8 pp.), pages 7–8, "Alternative Logo Options (1–6)" and "(7–12)".

## Result

- **12 alternative logo options** found: A3, A4, B3, B4, C3, C4, D3, D4, E3, E4, F3, F4.
- **24 distinct variations**: each option has a **primary lockup** (mark, wordmark and descriptor, on Midnight Navy) and a **standalone symbol** (Deep Navy on Warm Ivory).
- **All 24 were extracted cleanly from the original vector artwork.** The source contains no raster images; every logo is vector paths plus embedded and Type 3 fonts, now outlined to paths.

The Master Signature lockups on pages 1–3 are the recommended primary identity, not alternatives, so they are not included here.

## Deliverables

| Item | Path |
|---|---|
| Consolidated review PDF (index plus one variation per page, A4 landscape) | `Ponoane-Alternative-Logo-Options.pdf` |
| Individual files, one folder per option | `logos/NN-CODE-name/` |

Each folder contains, as **PDF (vector), SVG (vector) and PNG (preview)**:

- `…-lockup-navy`: lockup on its original Midnight Navy ground (#172943)
- `…-lockup-transparent`: lockup with the ground removed (transparent background)
- `…-symbol-ivory`: symbol on its original Warm Ivory tile ground (#F3F0E9)
- `…-symbol-transparent`: symbol with the ground removed

PNG previews are 3000 px on the long edge for lockups and 2000 px for symbols. Transparent PNGs have an alpha channel.

## Exceptions (no transparent version)

The source artwork has no transparency of its own. Every logo was drawn on a solid panel. Three variations build part of their shape with a solid "knockout" in the ground colour instead of a true cut-out:

| Variation | Knockout |
|---|---|
| A4 Stencil Chiaroscuro, lockup | a navy band slices horizontally across the wordmark |
| F3 Palindrome Totem, lockup | a navy shape forms the diagonal cut in the champagne "N" block |
| F3 Palindrome Totem, symbol | an ivory shape forms the diagonal cut in the navy "N" block |

Removing the ground would leave these knockouts as visible navy or ivory shapes. Turning them into real transparency would mean redrawing the artwork. Following the no-modification brief, these three are supplied **only on their original ground**. A designer can convert them to true cut-outs if transparent versions are needed.

## Method and fidelity

1. Each logo's exact bounds were measured from a 1200 dpi render of the original page. Option labels, captions and card frames were excluded.
2. Crops were cut straight from the original PDF's vector content, with no redrawing or rescaling. Navy-ground crops carry 10 pt of the original ground as padding. Symbol crops are the original ivory tile, inside its hairline border.
3. For the transparent versions, only the page, card, panel and tile background rectangles were disabled in a working copy. Artwork paths are untouched.
4. Verification:
   - Every output PDF was re-rendered and compared with the same region of the original. Ink bounds agree to within 1 px at 1200 dpi (≤ 0.06 pt).
   - Every SVG was rendered in Chromium and compared with its PDF. Differences are anti-aliasing only.
   - Colours are exact: #172943, #B49A70, #F3F0E9 and #E2DDD3. Original opacity is preserved, e.g. the descriptor line at 86%.

`scripts/` contains the extraction pipeline (PyMuPDF and Poppler `pdftocairo`) for reproducibility.
