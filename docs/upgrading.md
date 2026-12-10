# Upgrading Hugo and Sveltia

How to move a kit site to a newer Hugo or Sveltia without changing what visitors see. Written after the 10 December 2026 upgrade (Hugo 0.160/0.170 to 0.171.2, Sveltia 0.249.0 to 5.7.0).

## Where the versions live

| What | cardopoli.com and the kit | enricopolicardo.com | thiswastomorrow.co.uk |
| --- | --- | --- | --- |
| Hugo | `package.json` (`hugo-extended`, exact version) and `package-lock.json` | `HUGO_VERSION` in `.github/workflows/site.yml` | `HUGO_VERSION` in `.github/workflows/hugo.yml` and `check.yml` |
| Sveltia | `static/admin/index.html` | `site/static/admin/index.html` | `static/admin/index.html` |

## The order

1. **Ask first.** Upgrades need Enrico's yes like any other change.
2. **Pilot on cardopoli.** Nothing goes to the other sites until it works there.
3. **Build every page twice.** Use the current Hugo and the new one, into separate folders (`npm i hugo-extended@<version>` in a temp folder gives you any version).
4. **Compare page by page.** Check visible text, counts of images, links and video, and the accessibility attributes: `alt`, `aria-*`, `role`, `lang`, `tabindex`, `title`. Spacing in minified CSS and the CSS cache-busting number will differ; that is expected.
5. **Fix breaks so both versions build.** Commit and deploy the fix while the site is still on the old version.
6. **Switch the version in its own commit.** Rolling back is then one revert.
7. **Check live.** Look for the generator tag (`Hugo x.y.z`), images loading, the footer, and `lang` on This Was Tomorrow.
8. **Sveltia: Enrico opens `/admin/` himself.** Do this before you roll it out. The browser Claude drives may be older than his.
9. **Log it.** Add an entry to each site's `SITE-KIT-LOG.md` and the kit log, and a row to the register in `docs/releases.md`.

The first Cloudflare build after a Hugo change can take around 15 minutes, because it rebuilds the image cache. Later builds are normal.

## Breaks we have already hit

| Version | What breaks | Fix |
| --- | --- | --- |
| Hugo 0.158 | `languageCode` is deprecated; `.Site.LanguageCode` warns | Use `locale = "en-gb"` in `hugo.toml` and `.Site.Language.Locale` in templates. Both work from 0.158. |
| Hugo 0.162 | `.html` content files (TWT transcripts) are refused: "text/html is not whitelisted in policy security.allowContent" | In `hugo.toml`, under `[security]`, set `allowContent = ['! ^text/org$']`. That allows the site's own HTML and still blocks Org files. |
| Hugo 0.171 | `site.Data` / `.Site.Data` removed | Use `hugo.Data`. It works from 0.156. |
| Hugo 0.171 | An image whose extension doesn't match its real type (a JPEG named `.png`) stops the build: "must provide Width or Height" | Rename the file to its real type and update its references. To find them: `file --mime-type` on every image and compare with the extension. |
| Sveltia 5 | "Your browser is not supported" | Needs Chrome 140+, Firefox, or Safari 18.2+ (it uses `Uint8Array` Base64 and iterator helpers). Update the browser. Rolling back is one version number. |

Sveltia 5 also removed some old config options: automatic_deployments, save_all_locales, omit_default_locale_from_filename, multiple_folders_i18n_root, `{{fields._slug}}`, slug_length and yaml_quote. Search the site's `config.yml` for them before upgrading.
