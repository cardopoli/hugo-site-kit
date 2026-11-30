# enricopolicardo.com - how it works

Enrico's art site, moved off Tumblr in Nov 2026. Repo `cardopoli/enricopolicardo.com` (public), Hugo in `site/`,
GitHub Pages. Live at https://enricopolicardo.com/ since 30 Nov 2026 (DNS at GoDaddy: four GitHub A records on
`@`, `www` CNAME to `cardopoli.github.io`; email records untouched). The domain is disconnected from Tumblr.

Direction (Enrico): an artist portfolio, "simple but a bit weird". Elegant and modern, the technology underneath
never shows off. Tumblr was the content source, not the blueprint.

## Where things are

| Thing | Where |
| --- | --- |
| Posts | `site/content/work/<slug>/index.md` (text only). 67 came from Tumblr; new ones made in the editor |
| Projects | `site/content/projects/<slug>/_index.md`; address `/<slug>/` |
| Tags | front matter `tags:`; address `/tagged/<tag>/` (Tumblr-style grouping) |
| Menu | `site/data/nav.yml` (editable in the editor: Pages › Menu) |
| Bio, Tools page | `site/content/bio.md`, `site/content/tools.md` (picks only; the tools live in `cardopoli/tools`) |
| Landing pages | `type: landing` (e.g. `site/content/thiswastomorrow.md`): pictures, text, link out, funder credit |
| Funder credit | `site/data/funder.yml`: which projects show the National Lottery / Arts Council England logo and line |
| Photos | Dropbox `/03_PROJECTS/ZZ_Websites/enricopolicardo.com/photos/` (any subfolders), secret `PHOTOS_URL` |
| Editor | `/admin/`, Sveltia 0.182.0, `site/static/admin/config.yml` |
| Build | `.github/workflows/site.yml`: photos from Dropbox, resources cache, `hugo --baseURL "https://enricopolicardo.com/"` |
| Old addresses | `site/layouts/404.html` (script) + `aliases` in posts |
| Tumblr importer | `site/tools/import_tumblr.py` (`--library`, `--map`, `--only`, `--resize`, `--link`) |

## Post pages ("layout C")

- A post with photos: the photos take the stage in one horizontal strip; title, date and text sit fixed in the
  left margin on desktop. The menu hides on photo posts and comes back when you point at the name.
- Videos (`{{< video src="file.mp4" poster="still.jpg" >}}`) and YouTube (`{{< youtube-lite id="VIDEO_ID" title="..." >}}`) are pulled
  out of the text onto the main stage.
- Full-screen viewer (a `<dialog>`), lazy loading with a fade, view transitions, prerender on hover. Esc goes back
  to the project. A project with a single post links straight to it.
- Tags are not shown on posts. No post counts, no bottom pager. Links underline only on hover.
- Measurements came from the Tumblr theme: menu 10px/18px, name 12px capitals, titles 12px, columns 315px with
  30px gutters, post column 800px. Ink `#1d1c1a`, paper `#fdfdfb`, letter-spacing .012em. System fonts.

## Photos in posts

See docs/photos-from-dropbox.md. On this site: `![](name.jpg)` (found anywhere in the photos folder),
`![](<name with spaces.jpg>)`, pasted Dropbox file links, `{{% folder "folder link" %}}`. Covers likewise.
Photos written one after another form one strip; the post template pulls every photo into a single strip.

## PDFs, downloads, embeds, editor buttons

`{{< pdf >}}`, `{{< file >}}`, `{{< embed >}}` and the Rich text + menu in the editor: docs/editor-buttons.md.
Editor uploads go in the post's folder (in GitHub), capped at 15 MB; big things stay in Dropbox.
Favicon: a dot drifting slowly dusty pink > red > forest green (`site/assets/js/favicon.js`; static in Safari).

## Old addresses

The 404 page forwards: Tumblr `/post/<id>/...` (via each post's `tumblr_id`), `/tagged/<tag>` (to the project
page), `/page/N` (home), the This Was Tomorrow landing slugs, and the old tool paths (to
`https://cardopoli.github.io/tools/`). All 67 old post addresses tested on the live domain, 30 Nov 2026.

## This Was Tomorrow, two different things

- "This Was Tomorrow" (project `this-was-tomorrow`): the earlier council-estates work and the book.
- "Is This the Future We Were Dreaming Of?" (project `is-this-the-future`, tag `ittfwwdo`): the Arts Council
  England DYCP project. Visits, On Subtraction, one post per install (tag `installs`), the reel. These carry the
  National Lottery credit. The `/thiswastomorrow/` landing page links to thiswastomorrow.co.uk.

## Working on it

- The editor and a bot also commit to `main`: always rebase on `origin/main` before pushing.
- After a push, the build log's "Photos from Dropbox" step says `N photos copied, M missing`. Expect 0 missing.
- The `relativeURLs` setting stays off (it broke the CSS path under `/enricopolicardo.com/`); use `relURL`.
- The logo links to `site.Home.RelPermalink`, so it goes to the right place before and after the domain move.
