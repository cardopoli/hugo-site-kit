#!/usr/bin/env python3
"""Lighter PDFs for the websites - the same rules as the PDF tab in Tools (static/tools/studio.html).

  python3 scripts/pdf_compress.py FILE_OR_FOLDER ... [--preset web|standard|high|lossless] [--out FOLDER]

- Two-tone images saved as greyscale or RGB (dithered artwork, line drawings, scans) are repacked
  as 1 bit per pixel. Lossless: every dot stays where it was.
- Photos (8-bit greyscale or RGB, JPEG or Flate) are re-saved as JPEG, no longer than the preset's
  long side: web 1600 px, standard 2400 px, high 3500 px. 'lossless' leaves photos alone.
- Untouched: text, vectors, images already 1-bit (JBIG2, CCITT), JPEG 2000, CMYK, indexed, masked.
- An image is only replaced if it gets at least 5% smaller; a file only if it gets at least 2% smaller.
  Originals are never changed: results are written next to them as NAME_web.pdf (or into --out).

Needs: pip install pikepdf pillow   (Mac: python3 -m pip install --user pikepdf pillow)
"""
import argparse, io, sys, zlib
from pathlib import Path

try:
    import pikepdf
    from pikepdf import Name, PdfImage
    from PIL import Image
except ImportError:
    sys.exit('Needs pikepdf and Pillow:  python3 -m pip install pikepdf pillow')

PRESETS = {'web': (1600, 72), 'standard': (2400, 80), 'high': (3500, 88), 'lossless': (0, 0)}


def channels(img):
    cs = img.obj.get('/ColorSpace')
    if cs == Name.DeviceGray: return 1
    if cs == Name.DeviceRGB: return 3
    if isinstance(cs, pikepdf.Array) and len(cs) == 2 and cs[0] == Name.ICCBased:
        n = int(cs[1].get('/N', 0))
        return n if n in (1, 3) else 0
    return 0


def two_tone(pil):
    """(lo, hi, 1-bit packed bytes) if the image holds only two grey tones, else None."""
    if pil.mode == 'RGB':
        r, g, b = pil.split()
        if r.tobytes() != g.tobytes() or r.tobytes() != b.tobytes(): return None
        pil = r
    if pil.mode != 'L': return None
    cols = pil.getcolors(2)
    if cols is None: return None
    tones = sorted(c[1] for c in cols)
    lo, hi = tones[0], tones[-1]
    bw = pil.point(lambda v: 255 if v == hi else 0).convert('1', dither=Image.Dither.NONE)
    return lo, hi, bw.tobytes()   # mode '1' packs 8 px per byte, MSB first, rows padded: as PDF wants


def shrink(pdf, obj, max_px, quality):
    d = obj
    if d.get('/BitsPerComponent') != 8 or '/ImageMask' in d or '/Mask' in d or '/Decode' in d: return False
    filt = d.get('/Filter')
    if isinstance(filt, pikepdf.Array): filt = filt[0] if len(filt) == 1 else None
    if filt not in (Name.DCTDecode, Name.FlateDecode): return False
    if int(d.Width) * int(d.Height) < 40000: return False
    img = PdfImage(obj)
    if not channels(img): return False
    old = len(obj.read_raw_bytes())
    pil = img.as_pil_image()
    if filt == Name.FlateDecode:
        tt = two_tone(pil)
        if tt:
            lo, hi, bits = tt
            z = zlib.compress(bits, 9)
            if len(z) >= old * 0.95: return False
            obj.write(z, filter=Name.FlateDecode)
            obj.BitsPerComponent = 1
            obj.ColorSpace = Name.DeviceGray if (lo, hi) == (0, 255) else pikepdf.Array([Name.Indexed, Name.DeviceGray, 1, pikepdf.String(bytes([lo, hi]))])
            for k in ('/DecodeParms', '/DL'):
                if k in obj: del obj[k]
            return True
    if not max_px: return False
    pil = pil.convert('RGB')
    k = min(1, max_px / max(pil.size))
    if k < 1: pil = pil.resize((max(1, round(pil.width * k)), max(1, round(pil.height * k))), Image.Resampling.LANCZOS)
    buf = io.BytesIO(); pil.save(buf, 'JPEG', quality=quality, optimize=True)
    jpg = buf.getvalue()
    if len(jpg) >= old * 0.95: return False
    obj.write(jpg, filter=Name.DCTDecode)
    obj.Width, obj.Height, obj.ColorSpace, obj.BitsPerComponent = pil.width, pil.height, Name.DeviceRGB, 8
    for k in ('/DecodeParms', '/DL', '/SMaskInData'):
        if k in obj: del obj[k]
    return True


def one(src, out_dir, preset):
    max_px, q = PRESETS[preset]
    dst = (out_dir or src.parent) / (src.stem + '_web.pdf')
    before = src.stat().st_size
    with pikepdf.open(src) as pdf:
        imgs = [o for o in pdf.objects if isinstance(o, pikepdf.Stream) and o.get('/Subtype') == Name.Image]
        changed = 0
        for o in imgs:
            try: changed += shrink(pdf, o, max_px, q)
            except Exception as e: print(f'   skipped one image ({e})')
        pdf.remove_unreferenced_resources()
        pdf.save(dst, object_stream_mode=pikepdf.ObjectStreamMode.generate, compress_streams=True)
    after = dst.stat().st_size
    if after >= before * 0.98:
        dst.unlink()
        print(f'{src.name}: {before/1e6:.1f} MB - nothing worth shrinking, original left as it is')
    else:
        print(f'{src.name}: {before/1e6:.1f} MB -> {after/1e6:.1f} MB ({100-after*100//before}% lighter, {changed} of {len(imgs)} images) -> {dst.name}')


def main():
    ap = argparse.ArgumentParser(description='Lighter PDFs: photos to JPEG, two-tone art to 1-bit, everything else untouched.')
    ap.add_argument('paths', nargs='+', type=Path)
    ap.add_argument('--preset', choices=PRESETS, default='standard')
    ap.add_argument('--out', type=Path)
    a = ap.parse_args()
    if a.out: a.out.mkdir(parents=True, exist_ok=True)
    files = []
    for p in a.paths:
        files += sorted(f for f in p.rglob('*.pdf') if not f.stem.endswith('_web')) if p.is_dir() else [p]
    for f in files:
        try: one(f, a.out, a.preset)
        except pikepdf.PasswordError: print(f'{f.name}: password-protected - remove the password first')
        except Exception as e: print(f'{f.name}: could not read ({e})')


if __name__ == '__main__':
    main()
