# Page colours (palette)

From cardopoli.com (Dec 2026). One type style everywhere; only colours change. Each page or post can pick a
**Page colour** and a **Text colour** in the editor, from a fixed palette, so nothing goes off-brand.

- **Front matter:** `background: "#ff6b1a"` and `ink: "#111111"`. No `background` = the site's default (white).
- **Template:** `layouts/_default/baseof.html` turns them into CSS variables (`--cp-paper`, `--cp-ink`, and a dim
  and soft shade mixed from the two) and sets `theme-color`, so the phone's browser bar matches.
- **No white edges:** `html` carries the background and `overscroll-behavior-y: none`, so pulling past the top or
  bottom of the page never shows white.
- **Editor:** a `select` field with the palette as options (label = colour name, value = hex) on each collection
  that should have it. The list is written once in `static/admin/config.yml`; mirror it in `data/palette.yml`.
- **cardopoli palette:** White #ffffff, Orange #ff6b1a, Rust #c85028, Lavender #b1b4dc, Lilac #c4bad8,
  Violet #c99fe6, Rose #d9adc8; text Black #111111 or White #ffffff.
- **Stylesheet changes showing late:** load the site's CSS with `?v={{ now.Unix }}` so each build gets a fresh
  address (browsers kept an old copy otherwise).
