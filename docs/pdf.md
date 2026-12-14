# Lighter PDFs

Two ways, same rules:
- **Tools › Files › PDF** on every site (`/tools/studio.html`): drop PDFs, pick a preset, download. Runs in the browser, nothing is uploaded. pdf-lib 1.17.1 (MIT) from jsDelivr with an integrity hash, loaded only on Compress.
- **`scripts/pdf_compress.py`** for batches on the Mac: `python3 scripts/pdf_compress.py FOLDER --preset standard` (needs `pip install pikepdf pillow`). Writes `NAME_web.pdf` next to each file; originals never touched.

What it does:
- Two-tone images stored as greyscale/RGB (dithered artwork, line drawings, scans) become 1-bit. Lossless: pages render pixel-identical.
- Photos (8-bit grey/RGB, JPEG or Flate) become JPEG at the preset's long side: Web 1600 px, Standard 2400, High 3500. Lossless only leaves photos alone. Photos become RGB, so not for files going to a printer.
- Leaves alone: text, vectors, images already 1-bit (JBIG2, CCITT), JPEG 2000, CMYK, indexed, masked.
- Image replaced only if 5% smaller, file only if 2% smaller; otherwise the original comes back.

Not used: Internet Archive's archive-pdf-tools (needs hOCR per file, turns text pages into images, AGPL) and Ghostscript `/ebook` (made Enrico's JBIG2 1-bit packs 2.5x bigger and would downsample the dots).

Tested 14 Dec 2026 on TWT downloads: locations 3.2 → 2.0-2.2 MB, one-pager 1.1 → 0.8 MB (pixel-identical), press pack and THDVLPR unchanged (already 1-bit JBIG2), a 3-photo test 7.1 → 1.5 MB.
