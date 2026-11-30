# Editor buttons, PDFs, downloads and embeds in any page

One possible way to let an editor add PDFs, downloads, videos, sounds and Dropbox folders to a page without
typing code. Built on enricopolicardo.com (Nov 2026); copy the files from that repo (paths below) into a kit site
and adjust. Works on GitHub Pages and on Cloudflare.

## What the editor sees

In Sveltia (`/admin/`), a post's text switched to **Rich text** has a **+** menu with:

| Button | Form | Writes |
| --- | --- | --- |
| PDF (reader in the post) | upload or choose a PDF, or paste a Dropbox file link / a file name from the Dropbox photos folder; optional title; Show as: the reader in the post (default) or a cover that opens it | `{{< pdf src="booklet.pdf" title="..." >}}` or `... view="cover" cover="..." >}}` |
| Download | file (same choices) and link text | `{{< file src="notes.zip" label="Download the notes" >}}` |
| Video or sound | a YouTube, Vimeo, SoundCloud or Bandcamp link, optional title | `{{< embed url="..." title="..." >}}` |
| Dropbox folder | a folder share link | `{{% folder "https://www.dropbox.com/scl/fo/..." %}}` |
| Video file | a Dropbox link (plays straight from Dropbox, so big videos never weigh on the site), a file name in the photos folder, or a small upload; optional still | `{{< video src="..." poster="..." >}}` |
| Sound file | the same, for mp3/wav; optional title | `{{< audio src="..." title="..." >}}` |
| YouTube | kept so older codes survive Rich text mode | `{{< youtube-lite ... >}}` |

The built-in image button uploads and places photos as before. Raw mode still shows the plain codes, which can
also be typed by hand.

## The pieces (enricopolicardo.com repo)

| File | Does |
| --- | --- |
| `site/static/admin/components.js` | the buttons: `CMS.registerEditorComponent({...})` for each; loaded by `site/static/admin/index.html` right after the Sveltia script |
| `site/static/admin/config.yml` | uploads go in the post's own folder (`media_folder: ""`, `public_folder: ""` on the collection, path `{{slug}}/index`), capped by `media_libraries.default.config.max_file_size` (15 MB) |
| `site/layouts/partials/file-res.html` | finds a file: next to the post (uploaded, or copied from Dropbox at build) or a pasted link (downloaded once at build, so it's served from the site) |
| `site/layouts/shortcodes/pdf.html` | by default the reader itself in the post (an iframe of `/read/?...&embed=1`, with Full screen); `view="cover"`: the first page as a cover linking to the reader |
| `site/layouts/shortcodes/file.html` | a download link |
| `site/layouts/shortcodes/embed.html` | YouTube/Vimeo/SoundCloud become their player only when pressed; Bandcamp and others stay a link |
| `site/layouts/read/single.html` + `site/content/read.md` | one reader page for every PDF: `/read/?f=/work/post/file.pdf&t=Title&back=/work/post/` (only addresses on the site are opened) |
| `site/static/reader/pdf-reader.mjs`, `covers.mjs` | the kit's reader and cover drawing, pointed at the local pdf.js |
| `site/static/pdfjs/` | pdf.js 5.4.296 kept inside the site (about 5 MB: build, wasm, standard_fonts, cmaps) - nothing loads from a CDN |
| `site/tools/fetch_photos.py` | also picks up files named in `{{< pdf "..." >}}`, `{{< file "..." >}}`, `src=`, `cover=` from the Dropbox photos folder |

The post template moves `a.pdf` and `a.yt` onto the stage with the photos, like videos.

## Notes

- Sveltia's custom buttons only appear in **Rich text** mode. Rich text rewrites the Markdown when it saves:
  register a button for every code a site already uses (as done for `video` and `youtube-lite`), or old codes may
  be mangled. Raw HTML in a post is safest edited in Raw mode.
- `registerEditorComponent` needs `id`, `fields`, `pattern` and `toBlock`; `toBlock` is also called with an empty
  object, so every field needs a default. Docs: https://sveltiacms.app/en/docs/api/editor-components
- A `file` or `image` field inside a button uses the collection's media folder, so uploads land next to the post.
- This differs from the kit's own reader, which gives each Work entry a `/read/` page from its `pdf_url` field.
  Use the kit's for a catalogue of publications; use this for PDFs dropped into ordinary posts.
- Test the reader after a deploy with Claude in Chrome: the page should show `1/N` in the bottom bar.
