# thiswastomorrow.co.uk - how it works

The site for "Is This the Future We Were Dreaming Of?" (Arts Council England DYCP). Repo
`cardopoli/this-was-tomorrow`, Hugo, built by GitHub Actions and hosted on GitHub Pages (no Worker of its own), deploys on push to `main`. The kit was built from it.

| Thing | Where |
| --- | --- |
| Studio | `static/tools/studio.html` + `studio.json` (tabs, palette, `dropbox_proxy`) - https://thiswastomorrow.co.uk/tools/studio.html |
| Dropbox galleries (live, in the browser) | `static/JS/gallery.js`: `window._twt.buildGallery(proxy, folderLink, id)`; POSTs `{endpoint, body}` to the proxy: `files/list_folder` with `shared_link`, then `files/get_temporary_link` per file |
| Dropbox proxy | `https://dropbox-proxy.cardopoli.workers.dev` (the same one `{{% folder %}}` uses at build time) |
| Installs | `content/installs.md`: one entry per install (venue, dates, info, `embed_code` from the Studio's Gallery tab) |
| Cressingham map | `content/cressingham-install.md` + `static/JS/cressingham-map.js`: letters A-J, each a Dropbox folder gallery |
| Forms (Formspree) | release form + usage licence share `xkoqaqyo` (told apart by a hidden `formType`); RSVP `xaeylyqo`. If "Restrict to Domain" is ever set in Formspree it must be `thiswastomorrow.co.uk` |
| Old Tumblr pages | `/fieldguide` › `/development/field-guide/`, `/selftapeguide` › `/development/self-tape/`, `/twtreleaseform` › `/development/release-form/`, `/twtusagelicence` › `/development/usage-licence/`, `/twtrsvp` › `/rsvp/`, `/thiswastomorrow` › `/development/` |

- The funder line used on every page: "Supported using public funding by the National Lottery through Arts Council
  England", with the logo `https://thiswastomorrow.co.uk/images/lottery_Logo_Black_RGB.png`. Check wording against
  the offer letter before reusing it elsewhere.
- WebFetch-style readers see only the map page's text: the gallery photos load in the browser from Dropbox, so
  to find them read the source files (`dropbox_url` / `data-full`) or list the folder.

## Back end (4 Dec 2026)

The kit's shared back end ([backend.md](../backend.md)): Overview `/manage/` (black), Posts `/admin/manage/` (Sites,
Audio, Publications: titles, hide and show), Tools `/tools/studio.html` and `/tools/qr.html`, the black bar, Sveltia
5.7.0 (since 10 Dec 2026; `media_libraries` and `logo` keep the form introduced with 0.249) with the pill.
Settings: `static/backend.json`, `static/admin/manage/settings.js`, `[params.kit]` in `hugo.toml`. The repo is private,
so the Overview's build status needs the Sveltia sign-in in the same browser. Built by GitHub Actions
(`.github/workflows/hugo.yml`, Hugo 0.171.2).
