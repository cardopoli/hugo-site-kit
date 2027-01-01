# The back end - the same on every site

Since 4 Dec 2026 every site (cardopoli.com, thiswastomorrow.co.uk, enricopolicardo.com, and every new site from this
kit) has the same back end: same tools, same names, same black bar, same colours, same fonts. The model is
cardopoli.com's Clients page (`/studio/links`): a utilitarian look where links, buttons and differences are easy to
see. Sveltia keeps its own look; it only gets the small pill.

## The tools

| Tool | Address | Colour | What it does |
| --- | --- | --- | --- |
| Overview | `/manage/` | Dark by default, light on Cardopoli | Every tool, every page and file, with Edit / Text / Layout links. Build status and recent changes. |
| Posts | `/admin/manage/` | Lavender `#b1b4dc` | Many posts at once: titles typed in the list, hide and show, tags, filters or projects, order. One save = one commit. **New post** next to the title (one button per section; hidden with `books: true`, where the site has its own add button). |
| Tools | `/tools/studio.html` | Violet `#c99fe6` | Embeds, QR codes, ISBN barcodes, colours, type, snippets. |
| Design | `/admin/design/` | Rust `#c85028` | Optional (enricopolicardo.com): type, spacing, grid, colours with a live preview. |
| Clients | `/studio/links` | Orange `#ff6b1a` | Optional add-on (cardopoli.com only): clients, projects, forms, deliverables. See client-projects.md. |
| Website admin | `/admin/` | Rose `#d9adc8` (the pill's rim) | Sveltia 5.7.0. |

Every back-end page has the black bar at the top: ‹ Back, Forward ›, then the site's tools in this order (Clients,
Posts, Design, Overview, Tools), then Website admin and Website on the right. The open tool is filled with its colour,
and the page has a 6px strip of it along the top. Inside Sveltia the same links sit in a small black pill, bottom
left, opening in new tabs.

Type: Inter Tight for words, IBM Plex Mono (small capitals) for labels and code. Nothing else. Both are served from
the site (`static/fonts`, OFL).

## The files

The same files on every site. Change them here in the kit, then copy them to each site (never edit one site's copy
on its own, or the sites drift apart):

| File | What |
| --- | --- |
| `static/css/backend.css` | The whole look: tool colours, the Clients-page components, the bar, the pill, Overview in black |
| `static/js/backend.js` | Draws the bar (or the pill in Sveltia) from `/backend.json`, and sets `data-tool` from the address |
| `static/fonts/inter-tight-latin(-ext)-wght-normal.woff2`, `ibm-plex-mono-latin(-ext)-500-normal.woff2` | The two fonts |
| `static/admin/manage/index.html` | Posts |
| `static/tools/studio.html` | Tools (its own settings stay in `studio.json`, Sveltia › Settings › Tools) |
| `layouts/_default/manage.html` + `content/manage.md` | Overview |
| `static/admin/index.html` | Sveltia 5.7.0 + the pill (two lines: `backend.css` and `backend.js`) |

What differs per site, and only this:

- `static/backend.json`: the site's name and which tools it has.
  ```json
  { "site": "This Was Tomorrow", "tools": ["posts", "overview", "tools"], "clients": false,
    "posts_line": "What Posts does here, one line for the Overview." }
  ```
  `tools` can hold `posts`, `design`, `overview`, `tools`. `clients: true` only with the Clients add-on.
  `"bar": "worker"` when the site's worker draws the bar itself, for the owner only (cardopoli.com, `src/owner.js`).
- `static/admin/manage/settings.js`: where Posts finds the posts (comments in the kit copy explain each line).
- `hugo.toml` `[params.kit]`: repo, branch, and names for the files in `static/tools/` (`studio = ["Tools", "..."]`).
  Hugo's `[security.funcs] getenv` must allow `^GITHUB_SHA$` and `^CF_PAGES_COMMIT_SHA$` (the Overview shows the commit).

A page that is not one of the tools can still have the bar: add `<link rel="stylesheet" href="/css/backend.css">` and
`<script src="/js/backend.js" defer></script>` to its head (enricopolicardo.com's old `/admin/start/` does).
To give a new tool its own colour, add it to the table above, to `ALL` in `backend.js` and a
`body[data-tool="..."]` line in `backend.css`, then copy both to every site.

## Posts settings, per site (4 Dec 2026)

| Site | Sections | Groups | Also |
| --- | --- | --- | --- |
| cardopoli.com | Work (`content/work`) | the seven filters, as a list | tags, order of the home page grid (`data/order.yml`) |
| enricopolicardo.com | Work (`site/content/work`) | projects, from the folders in `site/content/projects` | tags, Move folder (keeps `site/tools/media-audit.json` in step), order of the home page and each project |
| thiswastomorrow.co.uk | Sites, Audio (`content/exhibition`), Publications (`content/readers`) | none | titles and hide/show only |

Optional `homeSwitch: true` adds **Off / On the homepage** (writes `home: false`); the site's grid must read it.
On cardopoli.com an off-homepage post leaves the All grid but still shows under its filters, so the homepage is a
selection and nothing is lost (Sveltia: "Show on the homepage").

Optional `organise` adds an **Organise** tab: the posts as a collapsible tree by any fields, e.g. discipline >
genre > client > project (cardopoli.com, 6 Dec 2026). For organising only; levels with nothing set are skipped.

A post is a folder with `index.md` in it, or a single `.md` file (not `_index.md`). Posts only ever changes the
`title`, `tags`, `projects` and `draft` lines, and the order file. It uses Sveltia's sign-in (same browser): sign in
to `/admin/` once, then Posts and the Overview's build status work, private repos included.

## Gotchas

- Sveltia 0.249.0 wants `media_libraries: default: config: {...}` and `logo: src:` (0.182's `media_libraries: all:` and
  `logo_url` were changed on This Was Tomorrow when it moved up). Test a new Sveltia at a second address first.
- Sveltia 0.249.0 has no `{{#if field}}...{{/if}}` in a collection's `summary`: it reads `#if field` as a field name
  and shows an error. Use plain `{{title}} · {{location}}` (This Was Tomorrow's Audio collection, fixed 4 Dec 2026).
- The Overview's "Status unavailable" means the browser has no Sveltia sign-in for a private repo: sign in at `/admin/`.
- On cardopoli.com the bar is drawn by the worker and only for the owner (passcode cookie); `backend.js` stays out.

### 6 Dec 2026 - grouped back end and workflow help
Overview is the entry point. Content = Contact sheet (optional), Posts; Business = Clients (optional); Website = Admin, Design where enabled, Tools and existing advanced Code access via Overview. Help opens the expandable workflow guide at /manage/#workflow. Posts tabs: All posts, Tags, Display order, Organise, Content checks. Client terms: Enquiries, Client profile, Client portal. Contact sheet is not a client route. Browser Back/Forward replace redundant global buttons. The shared configuration uses `clients` and `contact_sheet` booleans and the existing `tools` list. Worker-managed Cardopoli supplies the authenticated bar and CMS pill; other sites use the shared browser script. Public-page owner shortcuts include Overview, Contact sheet, Posts, Clients and Help. Existing URLs, permissions, data and functionality are retained; navigation visibility does not constitute access control. The guide explains archive selections (manual post processing), client folders, submitted profiles/briefs, deliverables, owner/client/public access and deployment. Shared kit updated, other live sites not automatically migrated. Source changes committed; live deployment, Hugo build, accessibility and desktop/mobile authenticated visual checks remain outstanding. No new field-level tooltips added in this pass.

**6 Dec 2026 - navigation refinement:** Contact sheet is a contextual action in Posts, not a top-level section. The `contact_sheet` option enables the Posts header link (owner-only on Cardopoli). Overview describes it within Posts; the workflow guide retains a direct link. On `/studio/sheet`, Posts is active and a breadcrumb returns to Posts. Global bar and public/CMS shortcuts no longer list Contact sheet separately. Existing route, selection logic and Dropbox storage are unchanged. This supersedes the earlier top-level Contact sheet arrangement. Live deployment and visual verification pending.

### 6 Dec 2026 - client dashboard UX refinement
The individual client dashboard now prioritises client identity and New project, followed by Client profile, Projects, and Client access & communication. Profiles/briefs distinguish Complete from View; submitted history remains available. Project rows distinguish project number, Dropbox project folder (working and deliverables), and Preview deliverables (client-facing page). All link and prepared-message actions are collapsed into Share profile questionnaire, Share project with client, or Share client access; expanded sections show the destination URL, purpose and specific copy labels. Prepared messages retain existing client passcodes; raw links do not include them. Client passcode lives in the access section, and Prepare email retains the editable mail workflow. Client folder and local help are secondary footer actions. No changes to client-facing routes, Dropbox folders, documents, authentication or message templates. Worker and embedded browser JS syntax checks passed; deployment and authenticated desktop/mobile and accessibility testing remain pending.

### 6 Dec 2026 - Sveltia deep links and work classification
Sveltia v0.249.0 resolves entry routes by collection-relative subPath without the file extension, not by the generated slug. For `content/work/example/index.md`, use `/admin/#/collections/work/entries/example/index`. File collection routes still use the configured file name. Encode path segments individually and preserve slashes. Cardopoli public Edit shortcuts, Posts manager and Overview have been corrected. Other site copies require a compatibility check against their pinned CMS version before synchronisation. Cardopoli's multi-select discipline field now covers Photography, Motion / video, Creative / art direction, Graphic design, Brand strategy, Marketing strategy, Digital marketing, Website design, Website management and Consultation. Existing discipline values and public filters are retained; do not infer historical service credits. Client project kinds keep existing codes and words; Brand strategy adds BS. Brief and start questionnaires include a dedicated Brand strategy section. No content migration or public filter expansion.


### Posts workflow

Select posts in All posts, then stage bulk edits and save once. Add several tags by separating them with commas. Manage tags handles renaming and merging. Browse by group uses the site's `organise` configuration. Portfolio client tools require `clients: true` in Posts settings and are separate from the client portal. Display order appears on sites with an order file and supports drag and drop plus button controls. Only offer category or project ordering where the site consumes those keys.


## Optional Clean / House style (16 December 2026)

The navigation can install a shared, persistent per-origin Clean / House switch. Clean uses the familiar neutral application surfaces and common back-end typography. House inherits a site's own design tokens (not necessarily Cardopoli's terminal treatment). Opt in per site by adding `"house_css": "/_design.css"` to `static/backend.json` and copying `static/js/backend-theme.js`, `static/css/backend-theme.css` and the updated `static/js/backend.js`. The site stylesheet should expose `--paper`, `--ink`, `--display`, `--ui`, `--serif` at `:root`; no site-specific text or colour defaults are hard-coded into general back-end panels. Native Sveltia retains its own UI; only the navigation switches. Optional `extra` links specify `key`, `href`, `label` and `group` (Content, Business or Website); `data-own-style` prevents automatic tool colours. Worker-managed sites retain their own authenticated bar (`bar: worker`); do not replace that bar or switch them automatically. Desire Lines uses this feature, with the same Clean/House preference in Il tavolo and Orders. Adoption on other sites requires approval and desktop/mobile verification.

## Responsive back-end menu (17 December 2026)

The desktop bar and the Sveltia floating navigation retain their existing links. At widths of 960px and below the navigation becomes a compact 44px-high Back end disclosure button. Opening it reveals the grouped links and optional Clean / House switch in a scrollable, safe-area-aware panel. Escape, tapping/clicking outside, moving focus outside, following a link and changing viewport close the panel. The native Sveltia interface is not restyled or replaced.

Shared assets: `static/js/backend-menu.js` and `static/css/backend-menu.css`. The existing `backend.js` loads the component; `backend-theme.js` places its optional selector inside the panel when present. The component preserves existing DOM nodes, links, target/new-tab behaviour, active-link state and event listeners. If the stylesheet cannot load, it leaves the existing navigation usable. For Worker-managed sites, load the component only alongside the existing authorised bar; it does not create or authorise a bar or change any permissions.

Test the component with `node tests/backend-menu.browser.cjs` after installing Playwright and the axe Playwright integration and Chromium (see `.github/workflows/backend-menu.yml`). This checks 320px, 390px, landscape and desktop, visible geometry, 44px target sizes, keyboard/outside dismissal, existing links, persistent House mode, Worker-supplied markup, stylesheet failure and scoped accessibility. The kit does not publish websites; copy the approved assets into each site's own repository after tests, preserving its custom configuration and authentication. Verify the deployed site and real iPhone Safari controls when available.

## One menu (`/admin/`, `static/admin/shell.js`)
- The list of tools is `window.cpTools` in `static/admin/index.html`, per site. Each site lists only the tools it has.
- `later: true`: the tool is reached from Overview; it opens inside the admin and then joins the menu, like a tab.
- A link that would replace unsaved work asks first ("Keep my changes" / "Open it and lose them").
- The public pages' owner pill is only Note and Admin, and never appears inside another page (Design's preview).
- Test: `tests/admin-shell.browser.cjs` at 1360, 1000, 800 and 390 pixels (`WIDTHS=800` runs one width).
