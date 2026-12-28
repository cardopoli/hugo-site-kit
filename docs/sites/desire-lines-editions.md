# desirelineseditions.co.uk - how it works

Desire Lines Editions, Enrico's publishing imprint. Repo `cardopoli/desire-lines-editions` (private), Hugo, Cloudflare
Workers Builds, deploys on push to `main`. Worker name `desire-lines-editions`. Same rules as every site: START-HERE.

| Thing | Where |
| --- | --- |
| Catalogue | `content/catalogue/*.md`, one file per publication; Sveltia collection `catalogue`. The "Type" field is stored as `genre` (`type` and `kind` are reserved by Hugo) |
| PDF reader | `/catalogue/<entry>/read/` (the kit's pdf.js reader), made automatically when `pdf_url` is set |
| Clean PDF addresses | `/pdf/<entry>.pdf`, looked up in `/_pdf-map.json` (built by `layouts/index.pdfmap.json`, hidden from visitors) |
| Worker | `src/worker.js`: `/dropbox?u=` (dropbox.com links only; share as "anyone with the link" or it returns 502), `/files/` (R2 bucket `desire-lines-files`), `/pdf/` |
| Design | Sveltia › Settings › Design (`data/design.yml`), fonts in `data/fonts.yml` + `static/fonts`; per-publication overrides possible. `/_design.css` exposes the design values to tools |
| Il tavolo | `/tools/tavolo/`: cut PDFs into Sections, rebuild orders, print booklets (stapled or sewn in signatures, with creep correction by inside paper and numbered test sheets for every format; maths in `static/tools/tavolo/booklet.js`, 28 Dec 2026); used by readers for "Make your copy" (beta), so it has no back-end bar. Reads `/_kit.json` (`layouts/index.kitjson.json`, `data/kit.yml`) |
| Admin notes | `docs/admin/` (not published): ethos, money, legal UK/Italy, agreements, status. The repo copy is the master |

- Uploads: no WebP conversion in Sveltia (Safari uploads were lost); PDFs go to the normal media folder (`static/images`).
- Colour pairing that reads: pale orange `#f0a04a` on dark moss `#2f3a2c`.
- A `<!--more-->` line in a publication's body folds the rest behind a "Read more" button.

## Back end (11 Dec 2026)

The kit's shared back end ([backend.md](../backend.md)), copied unchanged: Overview `/manage/`, Posts `/admin/manage/`
(Catalogue: titles, hide and show; no tags, no order file - the catalogue is ordered by date), Admin `/admin/`, Tools
`/tools/studio.html` (and Il tavolo, listed through `[params.kit.tools]`), Terms `/manage/terms/`, the black bar, the
Sveltia pill and the owner pill on public pages. Settings: `static/backend.json`, `static/admin/manage/settings.js`,
`[params.kit]` in `hugo.toml`. The repo is private, so the Overview's build status needs the Sveltia sign-in in the
same browser.

## Versions

Hugo 0.171.2 (`hugo-extended` in `package.json`; needs Node 22+, Cloudflare's default is 24) and Sveltia 5.7.0, both
since 10 Dec 2026. A non-`main` branch failed to build on Cloudflare on 10 Dec while `main` built fine: work on `main`.

## Open

- Enrico to sign in at `/admin/` with Sveltia 5.7.0 and save one small change; then check Posts and the Overview's build status signed in.
- Redivo, Micelli, Crico, Galassi: author, cover and details still empty.
- Title font Traulha (Bureau Brut) to be bought; titles in Gilda Display until then.
- The unmerged branch `draft/upgrade-hugo-sveltia` is left alone (never delete); its work was redone on `main`.
