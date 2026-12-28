# Options: everything a kit site can have, and where it comes from

The menu of finished pieces. Each one has been built and tested on a real site; this page says what it is,
where the working code lives and how to add it. **Keep it current:** whenever a site gains something reusable,
add a row here and a short page in docs/ the same day (see "Procedure" below).

## Models (6 Dec 2026)

Every site shares one base (Hugo, Sveltia, the back end: Overview, Posts, Tools; the shared fonts and palette).
On top of it, each site is a model - a set of features. Start a new site from the model it is closest to.

| Model | Example | Features on top of the base |
| --- | --- | --- |
| Portfolio + client management | cardopoli.com | Photo grid and filters, post page with INFO strip and slideshow, SEO layer, organising layers (discipline/client/project, internal credits), client pages with passcodes, briefs, profiles, deliverables from Dropbox, funnels and forms, lead alert email, Email everything |
| Artist website + content management | enricopolicardo.com | Projects as nested collections, margin text beside photo strips, PDF reader, Experiential section, Tools page |
| Project site (name to confirm) | thiswastomorrow.co.uk | One project: audio, visits, publication pages, take-part material |
| Web bookshop (planned) | Desire Lines Editions | To define when it is built (Cloudflare, Brevo already in use) |

| Option | What it gives | Status | Code lives in | How to add it |
| --- | --- | --- | --- | --- |
| Editor (Sveltia) | Edit text, photos, PDFs, design in the browser | In the kit | `static/admin/` | Comes with the kit; docs/sign-in.md |
| Catalogue + PDF reader | Covers, entry pages, full-screen reader | In the kit | `layouts/work/` | Comes with the kit |
| Photos from Dropbox | `![](name.jpg)`, `{{% folder %}}`, galleries | In the kit | `layouts/_default/_markup/`, `scripts/` | docs/photos-from-dropbox.md |
| Studio | Embeds, QR, ISBN, colour, type | In the kit | `static/tools/studio.html` | docs/shared.md |
| Tumblr move | Import tool, old-address forwarding, video/YouTube shortcodes | In the kit | `scripts/import_tumblr.py`, `layouts/404.html`, `layouts/shortcodes/` | docs/moving-from-tumblr.md |
| Nested photo collections | Projects as folders, manifest-safe moves | Optional | `examples/nested-photo-site/` | docs/nested-collections.md |
| Photo grid look | White masonry grid, calm post pages, keyboard paging | On cardopoli.com | `cardopoli/cardopoli.com`: `layouts/index.html`, `layouts/work/`, `layouts/partials/grid.html`, `cover.html`, `static/css/cardopoli.css` | Copy those files; docs/sites/cardopoli.md |
| Page colours (palette) | Every page/post picks a Page and Text colour from a fixed palette in the editor | On cardopoli.com | `layouts/_default/baseof.html` (colour block), `static/admin/config.yml` (select lists), `data/palette.yml` | docs/page-colours.md |
| Forms | Questionnaires edited in the editor, one page for all forms, answers as an Obsidian-ready .md | On cardopoli.com | `static/brief/`, Sveltia › Forms | docs/forms-and-funnels.md |
| Funnels | Campaign pages `/go/<name>/`: page → form → booking link, each step optional; service buttons that steer the form | On cardopoli.com (`/go/start/`) | `layouts/go/`, `content/go/`, Sveltia › Funnels | docs/forms-and-funnels.md |
| Client projects | Client profile and project briefs into numbered Dropbox folders; client pages `/studio/<client>` and deliverables `/studio/<client>/<project>` (big-shoot gallery, viewer, zips); owner link page `/studio/links` (project numbers built there, client codes, leads into clients, how-to) | Live on cardopoli.com (workers.dev), tested 3 Dec 2026 | `cardopoli/cardopoli.com`: `src/inbox.js`, `src/projects.js`, `src/studio.js`, `src/links.js`, `static/client-settings.json`, `src/worker.js`, `static/brief/` | docs/client-projects.md |
| Email-code login | Client pages behind a code sent by email (Cloudflare Access) | Planned | - | docs/client-projects.md |
| Alert email | An email to the owner whenever a form lands: who, what, where it's saved | Built on cardopoli.com (needs `BREVO_API_KEY`) | `cardopoli/cardopoli.com`: `alert()` in `src/inbox.js`, `ALERT_TO`/`ALERT_FROM` in `wrangler.jsonc` | docs/client-projects.md |
| Follow-up emails | An email to the person after a form is sent (Brevo) | Planned | - | docs/forms-and-funnels.md |
| Forms into Dropbox | Sent forms filed into `<CLIENTS_ROOT>/<code>/_inbox/` | Live on cardopoli.com (`/04_CLIENTS`, tested 3 Dec 2026) | `cardopoli/cardopoli.com`: `src/inbox.js`, `/inbox` and `CLIENTS_ROOT` in `wrangler.jsonc`, `static/brief/brief.js` | docs/client-projects.md |
| Site checks (28 Dec 2026) | Automatic checks on every push and every Monday: code tests, every page in a browser at desktop and phone size (404s, script errors, broken links, serious accessibility findings, screenshots), and the live site against main | Live on cardopoli/tools | `cardopoli/tools`: `.github/workflows/site-checks.yml`, `tests/site-audit.cjs`, `tests/live_check.py` | docs/site-checks.md |

Sveltia list sections (5 Dec 2026):

| Option | What | Status | Where | Docs |
| --- | --- | --- | --- | --- |
| Sveltia sections per tag | `view_filters` on a collection: a filter menu per tag/filter in the entry list (Sveltia 0.249 matches list fields, so a post in several filters shows in each), plus Hidden and Off the homepage. Visual only - no nested folders, so the list can't drift from the repo | Live on cardopoli.com (5 Dec 2026) | `static/admin/config.yml` (work collection) | docs/backend.md |
| Organising layers (6 Dec 2026) | Internal `discipline` (multi select) and `client` (text) on every post; Sveltia filters per discipline and "Group by Client"; Posts > Organise tree (discipline > genre > client > posts). Not shown on the site. Client = who commissioned it, or "Personal" | Live on cardopoli.com; the Organise tab is in the kit's Posts page (off unless `organise` is set) | `static/admin/config.yml`, `static/admin/manage/` | docs/backend.md |
| Credits (internal) (6 Dec 2026) | A Credits list per post in Sveltia: role, name, link, source (the email or page the fact came from). Never shown on the site; Enrico decides case by case what goes public | Live on cardopoli.com | `static/admin/config.yml` | this table |
| Public filters by discipline/genre (6 Dec 2026) | The homepage bar shows what kind of work (Still life, People, E-com, Motion, Creative direction); grid tiles carry their discipline too, so Motion/Creative direction catch every post. Commissions/Personal stay as tags (old `?tag=` links still filter) | Live on cardopoli.com | `data/site.yml` featured_tags, `layouts/partials/grid.html` | this table |
| Post page with INFO strip (6 Dec 2026) | Photos edge to edge (header width); caption and discipline remain stable. Project INFO left, upper All work right, bottom All work centred. Click/tap INFO to open left frosted panel below project metadata, click INFO or Close/Esc to dismiss; no hover or remembered pin; solid on phones. | Committed to cardopoli.com; deployment and visual checks pending | `layouts/work/single.html`, `static/css/cardopoli.css` | this table |
| Slideshow per post (6 Dec 2026) | "Photos per row" gains Slideshow: one photo at a time fitted to the screen, arrows, arrow keys, swipe, counter, no autoplay; without JS all photos show in a column. Mosaic stays the default | Live on cardopoli.com (Scuola Furano) | `layouts/work/single.html`, `static/css/cardopoli.css`, `static/admin/config.yml` | this table |
| SEO layer A (6 Dec 2026) | Titles name the person; a post with no description gets its cover alt text + the site line; schema.org Person + WebSite (home) and CreativeWork (posts); og:type/locale; sitemap in robots.txt | Live on cardopoli.com; worth copying to every site | `layouts/_default/baseof.html`, `static/robots.txt` | this table |
| Facts per post (6 Dec 2026) | One or two plain lines per post: what it was, for whom, a link to their own site. Facts only, each checked against a page or email; never written in Enrico's voice | Ongoing on cardopoli.com | post text | docs/ai-notes.md |

## Parked ideas (decided not to build yet, and why)

| Idea | Why parked | Build it when |
| --- | --- | --- |
| "Also show in the grid": extra photos of a post as their own homepage tiles, opening the post at that photo (5 Dec 2026, cardopoli.com) | Only the McWilliams set needed it (5-6 tiles); it touches the grid, filtering and order - the most delicate part of the site - and adds a rule to remember. Separate posts do the job. Not the same as "Show on the homepage" (built), which picks which posts are on the homepage. | A future shoot needs several of its photos as tiles |
| Move thebehaviourist.net off Tumblr (6 Dec 2026) | Enrico: it's fine on Tumblr as it is. | He asks |
| Credits shown on posts (6 Dec 2026, cardopoli.com) | Credits are internal for now (Sveltia > Credits (internal), with a source per line); Enrico decides case by case. | He wants a credit public on a post |
| All projects list across clients on the Clients page (23 Dec 2026, cardopoli.com) | Built and removed the same evening: Enrico prefers Client view, the client's own list of all their projects, which is also the link to send them. | He wants an overview of every job on the go |
| Music: crossfade / gapless | Streamed Dropbox files do not reliably support precise transitions. | Streaming behaviour is proven with real files. |
| Music: audio-reactive visuals | Dropbox streaming may prevent browser audio analysis; unverified. The density wave needs no audio analysis. | Audio analysis is verified with Dropbox. |
| Music: offline downloads | Storage limits and sync behaviour are unresolved. | Enrico asks and storage and sync decisions are made. |
| Music: sleep timer | Not requested; simple to add later. | Enrico asks. |
| Windmill: new looks (mimeograph, newsprint, fax), after lookscanned's presets (28 Dec 2026) | Taste call for Enrico; not decided. | He picks one. |
| Windmill: automatic white underprint on dark paper (28 Dec 2026) | Separate white ink automatically before other colours would add a new separation and decision. Manual white ink in Screen print is enough for now. | Enrico approves the automatic white separation behaviour. |
| 1-bit: dithering in linear light, as didder does (28 Dec 2026) | Technically more correct, but the original Macs and PCs dithered in gamma space, so it would make 1-bit less faithful to the machines it imitates. | Someone wants accurate tone over period look. |
| 1-bit: palette import, blue noise (Image-to-Pixel, 28 Dec 2026) | Outside the period-machine idea. | 1-bit grows beyond period palettes. |
| Shredder: automatic background removal (namesake photocopy, 28 Dec 2026) | Large model download for an occasional gain. | Enrico uses photos in Shredder often. |
| Recipe reader: site-by-site rules like recipe-scrapers (28 Dec 2026) | The remaining 14% of test pages need one rule per site; too much upkeep for a browser tool. JSON-LD plus microdata now read 86%. | A site he uses often fails. |
| Recipe reader: recipe-scrapers' saved pages as permanent tests (28 Dec 2026) | They are other sites' content and the tools repo is published; tests/recipe-scrapers-check.mjs measures against a fresh clone instead. | Never in the public repo. |
| Il tavolo: spine width on the cover, from page count x paper thickness (Printwarden, 28 Dec 2026) | Only needed for glued flat spines; Desire Lines books are stapled, maybe sewn. | Enrico binds with a glued spine. |

## Procedure (every session, every site)

1. Build on the site first, test it there.
2. If it's reusable, add or update its row above (status, where the code lives) and its page in docs/.
3. If it's general enough for every new site, move the code into the kit itself and mark it "In the kit".
4. Update docs/shared.md (sites table) and docs/sites/<site>.md.
5. Keep secrets out: anything with a key or private link stays in the host's settings, never in these files.

| Back end (standard) | Overview, Posts, Tools (+ Design, + Clients where a site has them) under one black bar, a colour per tool, Inter Tight + IBM Plex Mono, Sveltia 0.249.0 with the pill | In the kit; live on cardopoli.com, thiswastomorrow.co.uk, enricopolicardo.com (4 Dec 2026) | `static/css/backend.css`, `static/js/backend.js`, `static/backend.json`, `static/admin/manage/`, `static/tools/studio.html`, `layouts/_default/manage.html` | docs/backend.md |
| Design tool | Live type, spacing, grid and colour settings with preview, saved to `site/data/design.yml` | Live on enricopolicardo.com | `cardopoli/enricopolicardo.com`: `site/static/admin/design/` | docs/backend.md |
| Owner-only bar (worker) | The black bar drawn by the site's worker, only for a browser with the passcode cookie; client pages get it too | Live on cardopoli.com | `cardopoli/cardopoli.com`: `src/owner.js` | docs/client-projects.md |
| Client document previews (6 Dec 2026) | Owner dashboard reads submitted profiles and briefs from Dropbox; status, expandable answers and dated submissions; existing forms and sharing remain available. | Committed; deployment and authenticated UI checks pending | `src/links.js` | docs/sites/cardopoli.md |

### 6 Dec 2026 - grouped back end and workflow help
Overview is the entry point. Content = Contact sheet (optional), Posts; Business = Clients (optional); Website = Admin, Design where enabled, Tools and existing advanced Code access via Overview. Help opens the expandable workflow guide at /manage/#workflow. Posts tabs: All posts, Tags, Display order, Organise, Content checks. Client terms: Enquiries, Client profile, Client portal. Contact sheet is not a client route. Browser Back/Forward replace redundant global buttons. The shared configuration uses `clients` and `contact_sheet` booleans and the existing `tools` list. Worker-managed Cardopoli supplies the authenticated bar and CMS pill; other sites use the shared browser script. Public-page owner shortcuts include Overview, Contact sheet, Posts, Clients and Help. Existing URLs, permissions, data and functionality are retained; navigation visibility does not constitute access control. The guide explains archive selections (manual post processing), client folders, submitted profiles/briefs, deliverables, owner/client/public access and deployment. Shared kit updated, other live sites not automatically migrated. Source changes committed; live deployment, Hugo build, accessibility and desktop/mobile authenticated visual checks remain outstanding. No new field-level tooltips added in this pass.

**6 Dec 2026 - navigation refinement:** Contact sheet is a contextual action in Posts, not a top-level section. The `contact_sheet` option enables the Posts header link (owner-only on Cardopoli). Overview describes it within Posts; the workflow guide retains a direct link. On `/studio/sheet`, Posts is active and a breadcrumb returns to Posts. Global bar and public/CMS shortcuts no longer list Contact sheet separately. Existing route, selection logic and Dropbox storage are unchanged. This supersedes the earlier top-level Contact sheet arrangement. Live deployment and visual verification pending.

### 6 Dec 2026 - client dashboard UX refinement
The individual client dashboard now prioritises client identity and New project, followed by Client profile, Projects, and Client access & communication. Profiles/briefs distinguish Complete from View; submitted history remains available. Project rows distinguish project number, Dropbox project folder (working and deliverables), and Preview deliverables (client-facing page). All link and prepared-message actions are collapsed into Share profile questionnaire, Share project with client, or Share client access; expanded sections show the destination URL, purpose and specific copy labels. Prepared messages retain existing client passcodes; raw links do not include them. Client passcode lives in the access section, and Prepare email retains the editable mail workflow. Client folder and local help are secondary footer actions. No changes to client-facing routes, Dropbox folders, documents, authentication or message templates. Worker and embedded browser JS syntax checks passed; deployment and authenticated desktop/mobile and accessibility testing remain pending.

### 6 Dec 2026 - Sveltia deep links and work classification
Sveltia v0.249.0 resolves entry routes by collection-relative subPath without the file extension, not by the generated slug. For `content/work/example/index.md`, use `/admin/#/collections/work/entries/example/index`. File collection routes still use the configured file name. Encode path segments individually and preserve slashes. Cardopoli public Edit shortcuts, Posts manager and Overview have been corrected. Other site copies require a compatibility check against their pinned CMS version before synchronisation. Cardopoli's multi-select discipline field now covers Photography, Motion / video, Creative / art direction, Graphic design, Brand strategy, Marketing strategy, Digital marketing, Website design, Website management and Consultation. Existing discipline values and public filters are retained; do not infer historical service credits. Client project kinds keep existing codes and words; Brand strategy adds BS. Brief and start questionnaires include a dedicated Brand strategy section. No content migration or public filter expansion.

### Site-originated contributions - Cardopoli, 6 December 2026
Cardopoli commit 1a5468c introduces a separate management favicon at /favicon-backend.svg. Static admin, Posts, Overview and Tools pages link it; the owner worker injects it only for authenticated Clients and Contact sheet routes. Public and client-facing favicons remain independent. Reusable lesson: a distinct backend favicon is an optional convention, not a mandatory shared design. Each site supplies its own artwork. Do not propagate this specific icon or overwrite local template customisations. Record site-originated improvements as core candidates, optional modules or site-specific knowledge; the Kit receives reusable contributions as well as distributing reviewed releases. Source committed; deployment and visual verification pending.

- Terms page: `/manage/terms/` (layouts/_default/terms.html + content/terms.md, a copy of docs/glossary.md) with a search box; linked as "Terms" before Help in the owner bar. Live on cardopoli (7 Dec); other sites get it when they next take the kit. When the glossary changes, update docs/glossary.md and content/terms.md together.
- **Page notes (8 Dec 2026, cardopoli):** "Note" in the owner pill on any page saves a direction to one Dropbox JSON in the website folder (rule: Dropbox /03_PROJECTS/ZZ_Websites/<site folder>/Back end/site-notes.json, never a client-shareable folder) via an owner-only worker route (`src/notes.js`, `/studio/notes`). No repo write, no rebuild. Assistants act on "do the notes". Needs a Dropbox-connected worker; sites without one could use a Sveltia field instead.
- **Owner pill on public pages (8 Dec 2026):** `layouts/partials/owner-pill.html`, included before `</body>`. Shows only where the browser has opened the back end (`static/js/backend.js` sets `localStorage cp-owner`). Note opens the shared notes window (`params.kit.notes_url`, default `https://cardopoli.com/studio/note`). Also: Edit in Sveltia, Overview, Posts, Terms, Help.

- **Parked (8 Dec 2026), Enrico's decision:** no ICO data protection fee (he sends the forms only to people who have already enquired; told that the fee is about processing client data for business generally - his call). Business address on the sites is given as "Romsey Road, Winchester, UK" (street, no number - his home), in each Privacy page under Who. Don't raise either again unless he does.
