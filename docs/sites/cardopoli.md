# cardopoli.com

Enrico's commercial site (photography, art direction, visual marketing). Rebuilt from hugo-site-kit in Dec 2026 (on `main` since 3 Dec), ready to replace the Tumblr site when the export and theme arrive. The earlier static JSON version is kept on branch `archive/old-static` and in `cardopoli/archive/cardopoli-com/`.

## What's here
- The kit as it stands on 2 Dec 2026, set up for cardopoli.com (`npm run setup`, name "Cardopoli", section "Work"). Name, email and design are placeholders until Enrico decides.
- `/brief/` - the client brief page (`static/brief/`, see its README). Standalone: plain HTML and JS, uses the site's `/fonts/`.
- `scripts/import_tumblr.py` - turns the Tumblr export into `content/work/<slug>/index.md`, from the enricopolicardo.com move. Fill in its `PROJECTS` table from cardopoli's tags first. It writes `data/legacy_posts.json`.
- `layouts/404.html` - forwards old Tumblr addresses: `/post/<id>/...` (via `data/legacy_posts.json`), `/tagged/<tag>` (via `data/legacy_tags.json`), `/page/N`, `/archive`, `/rss`.

## Still to come
- Tumblr export and theme from Enrico (theme HTML/CSS, `posts/`, `media/`; never `conversations/`).
- Look and layouts from the Tumblr theme (projects/tags pages can follow enricopolicardo.com's).
- Client pages `/work/<client>/` and the brief inbox worker (see the handover in the project notes).

## Cut-over checklist (in order)
1. **Cloudflare build.** Workers & Pages › Create application › GitHub › `cardopoli/cardopoli.com`. Production branch `main`. Build `npm run build`, deploy `npx wrangler deploy`. A `workers.dev` address appears.
2. **Editor sign-in.** Add `cardopoli.com` (and the `workers.dev` address while testing) to `ALLOWED_DOMAINS` on `sveltia-cms-auth` (docs/sign-in.md).
3. **Old addresses.** Import, then list the Tumblr addresses (API, export, sitemap) and test each against the new site.
4. **Domain to Cloudflare DNS** (registration can stay at GoDaddy):
   - First note down every record in GoDaddy's DNS for cardopoli.com (screenshot), above all MX and email records.
   - Cloudflare › Domains › Onboard a domain › `cardopoli.com` › Free plan. Cloudflare scans the records; it can miss some, so check them against the screenshot.
   - Set every record to DNS only (grey cloud) at first, so Tumblr and email keep working unchanged.
   - If DNSSEC is on at GoDaddy, turn it off first.
   - GoDaddy › the domain › DNS › Nameservers › Change › enter my own nameservers › the two Cloudflare gives. Wait for Cloudflare to say Active.
5. **Switch.** Worker › Settings › Domains & Routes › Add › Custom domain › `cardopoli.com` (and `www`). Cloudflare replaces the Tumblr record for that name. Keep Tumblr as a backup.

## Look (3 Dec 2026)
- One style everywhere: Inter Tight, 14px, the same spacing. Photos sit on white by default.
- Any page or post can pick a **Page colour** and **Text colour** in the editor, from the cardopoli palette (White, Orange, Rust, Lavender, Lilac, Violet, Rose; text Black or White). The list is in `static/admin/config.yml`, mirrored in `data/palette.yml`.
- Info and Links use `layout: page` on Orange with black text. The orange cursor after the name takes the text colour on coloured pages.
- The old Tumblr theme is kept for reference only, in `docs/tumblr-theme/`.

## Forms and funnels (3 Dec 2026)
- **Forms:** `/brief/?f=<form>&c=<code>`; one file per form in `static/brief/forms/`, edited in Sveltia › Forms. `brief.json` is the client brief (default). A form can have a Next step link shown after Send.
- **Funnels:** campaign pages at `/go/<name>/` (`content/go/<name>/index.md`, Sveltia › Funnels), modular: the page (text, photos, palette colour), then optionally a form (opened with the campaign name as its code), then optionally a booking link (after the form, or straight from the button). Kept out of search engines and the sitemap. `hello` ("Hello there!", form `hello`, Enrico's own intro) and `start` are the live funnels; duplicate either to make a new one.
- **Not built yet:** follow-up emails (Brevo, needs a worker) and answers saved into Dropbox (inbox worker). Answers currently download as a .md file on the visitor's side.

## Next: client projects in Dropbox (agreed 3 Dec 2026, not built yet)
Dropbox is the system; the site is a window onto it. Enrico keeps working in Dropbox as usual.

- **Project number** (also used on the invoice): `PRO-<CLIENT>-<NAME>_<MON><YY>_<NN>`, e.g. `PRO-3B1-MCWILLIAMS_JUN26_01`.
  Client code = the client's Dropbox folder; NAME = given by Enrico; month and year = when the project starts;
  NN = running number within that client and month. (Enrico's earlier invoices: `PRO-3B103`.)
- **Dropbox:** `Clients/<CLIENT>/` is created by Enrico when he takes a client on (the folder is the invitation).
  Each project: `Clients/<CLIENT>/<project number>/` with `brief.md`, `deliverables/` (what the client gets) and
  `working/` (never shown).
- **Flow:** brief sent → a small worker (own Dropbox app, write access) saves `brief.md` into the client's folder,
  to be filed under a project once Enrico names it. Enrico finishes files into `deliverables/`.
- **Client page:** `cardopoli.com/c/<client>` lists their projects (number, name, brief, deliverables gallery,
  downloads), read live from Dropbox. Access: Dropbox email-specific sharing of each `deliverables/` folder;
  the page links through Dropbox. To check before building: whether gallery previews need a separate link.
- **Enrico's one-off set-up:** a Dropbox app with write access (walk-through next session).
- **Login (agreed):** client pages behind an email code (Cloudflare Access, one-time PIN), once the domain is on
  Cloudflare; files also shared by email in Dropbox. Full plan: hugo-site-kit docs/client-projects.md.

## Inbox (live 3 Dec 2026, tested: a brief landed in /04_CLIENTS/TEST/_inbox/)
- `src/inbox.js`, route `/inbox` (POST): a form sent with a client code (`?c=`) is saved as
  `<CLIENTS_ROOT>/<CODE>/_inbox/<form>-<date-time>.md`, only if that client folder already exists.
- Secrets on the `cardopoli` worker: `INBOX_APP_KEY`, `INBOX_APP_SECRET`, `INBOX_REFRESH_TOKEN` (own Dropbox app:
  Scoped, Full Dropbox; files.metadata.read, files.content.read, files.content.write, sharing.read, sharing.write).
  Optional variable `CLIENTS_ROOT` (`/04_CLIENTS`, set in `wrangler.jsonc`).
- No code, or a client folder that does not exist: saved to `/04_CLIENTS/LEADS/_inbox/` instead. Only if Dropbox itself fails does the visitor get the .md to email.

## Studio addresses (live 3 Dec 2026, tested)
Mirrors Dropbox. Prefix `/studio/` (chosen by Enrico; client names can't sit at the top level).
- `/studio/<client>/<project>/brief` - the brief. Enrico names the project by typing the link. On Send, the worker
  makes `/04_CLIENTS/<CLIENT>/PRO-<CLIENT>-<PROJECT>_<MON><YY>_<NN>/` with `brief.md`, `deliverables/`, `working/`
  (NN counts that client's projects started that month; CLIENT = folder name without spaces or hyphens). A later brief for the same project joins it as
  `brief-<date-time>.md`. The client folder must exist. Test: `/04_CLIENTS/TEST/PRO-TEST-COLOURS_DEC26_01/`.
- Next: `/studio/<client>/<project>` = that project's deliverables page; `/studio/<client>` = the client's projects.
  Login by email code once the domain is on Cloudflare. Invoices section: later.

## Start a project (live 3 Dec 2026)
- `/go/start/`: Enrico's own funnel. The nine services (Photos, Video, Art direction, Website design, Website
  management, Graphic design, Marketing strategy, Digital marketing, Consultation) as buttons; each opens the
  `start` form with that service ticked. The form's sections follow the choice (`selector: needs`, sections with
  `when`). Answers go to `/04_CLIENTS/LEADS/_inbox/` (funnel setting `client: leads`).
- Question wording is a stand-in (Claude's, from Enrico's list of services) - Enrico to rewrite in his words.
- Deliverables stay generic: one `deliverables/` folder per project; Enrico adds subfolders (Photos, Design,
  Files...) when a job needs them, and the deliverables page will show each as a section.

## Client profile + project brief (live 3 Dec 2026, tested)
Two levels, kept simple: taste lives with the client, job details with the project.
- `/studio/<client>/profile` - form `profile` (Lilac): you, tone, colours, type, references, what you have.
  Saved as `/04_CLIENTS/<CLIENT>/profile.md`; an earlier one is renamed `profile-<date>.md`.
- `/studio/<client>/<project>/brief` - form `brief` (Orange), short: the service choice steers the questions,
  then project details and references for this job. Saved in the numbered project folder.
- `/go/start/` (form `start`) stays the first contact for new people, filed in `LEADS/_inbox/`.
- Wording of all three forms is a stand-in; Enrico to rewrite in /admin/ › Forms.

## Alert email (built 3 Dec 2026, waiting on the Brevo key)
Every saved form sends an email to `ALERT_TO` (info@cardopoli.com): who, business, what they need, their email
(reply goes straight to them), where it's saved and a Dropbox link. Brevo transactional API from `src/inbox.js`.
Needs the secret `BREVO_API_KEY` on the cardopoli worker and `ALERT_FROM` verified as a sender in Brevo.
- Client folders may have spaces: a hyphen in the link matches a space (`/studio/rosamond-martin/...` finds
  `/04_CLIENTS/ROSAMOND MARTIN`); the number then reads `PRO-ROSAMONDMARTIN-<PROJECT>_<MON><YY>_<NN>`.
- Lead files are named after the person: `LEADS/_inbox/<date> <time> <Name> (<Business>) - <form>.md`.


## 4 Dec 2026 - live on cardopoli.com, off Tumblr
- **Domain:** DNS on Cloudflare (nameservers aspen/bjorn), registrar transfer from GoDaddy started. cardopoli.com and
  www are attached to the worker in the dashboard (Workers > cardopoli > Settings > Domains & Routes) - NOT in
  wrangler.jsonc: Workers Builds can't create domains and the build fails. www > root by a Redirect Rule
  ("Redirect from WWW to root"; deploy it despite the proxy warning). Delete old A/CNAME records first; expect a
  short NXDOMAIN on the machine that looked during the gap (negative caching up to 30 min).
- **Email:** Cloudflare Email Routing (info@ forwards to Enrico's inbox); delete GoDaddy's MX + SPF first.
  Lead alerts next via Cloudflare Email Sending (free to verified addresses). Gmail "Send mail as" ends Jan 2027.
- **Tumblr import:** GitHub Action `.github/workflows/import-tumblr.yml` (secret TUMBLR_EXPORT_URL = export folder
  share link with dl=1), `scripts/tumblr-live-ids.txt` (76 live posts), photos at 2400 px in the repo, originals stay
  in Dropbox. All 76 `/post/<id>` addresses tested; `/tagged/<tag>` forwards to `?tag=`.
- **Public look:** opener GIF fills the screen (centred crop; width-fit on upright phones; clear header over it);
  logo `cardopoli.`; site white #fcfcfc (the GIF's); type option D: Inter Tight + IBM Plex Mono capitals, served from
  /fonts; filters centred, chosen one with a dot, others faded, grid reshuffles in place (FLIP, no reload); posts:
  gallery first with a viewer, text in a quiet left panel, "Photos per row" setting; Info and Links on orange.
- **Back end, one family** (shared `static/css/backend.css` + `static/js/palette.js`):
  Clients (/studio/links), Posts (/admin/manage/ - Post manager from enricopolicardo.com, titles typed in the list,
  seven filters, pin posts on the homepage grid via data/order.yml + layouts/partials/ordered.html), Overview
  (/manage/, the kit dashboard, kept dark), Tools (/tools/studio.html), Website admin (Sveltia, with a bottom-left
  link pill). Owner bar on all of them in that order (src/owner.js, cookie Path=/).

### Back end on the kit's shared files (4 Dec 2026, evening)

`backend.css`, `js/backend.js`, Posts, Overview and Tools are now the kit's files, the same as This Was Tomorrow's and
enricopolicardo.com's ([backend.md](../backend.md)); `static/js/palette.js` is no longer loaded by the back end.
cardopoli's own: `static/backend.json` (`clients: true`, `bar: worker`) and `static/admin/manage/settings.js`
(the seven filters, home page grid order). The Sveltia pill now comes from `backend.js`.


## 6 Dec 2026 - organising, facts, SEO, slideshow

- Every post has `discipline` and `client` (internal); Posts > Organise shows the tree. Credits (internal) on posts with a sourced fact.
- Public filter bar: still life, people, ecom, motion, creative direction.
- SEO layer A live (titles, descriptions from alt text, schema.org, sitemap in robots.txt).
- Facts + links written on ~30 posts so far; still to do: fabric (which release each still life went on), Faux Naïf,
  Isabell Giardini, Afterlife/Anyma, Farfetch & Browns art direction, Browns bathroom, Barbican, Lauwd, Cork Midsummer,
  Charlie Boxer, Munari, the textures, Sticks.
- Slideshow option live; Scuola Furano uses it.
- Names fixed: McWilliam (client 3b1), Elliot Dodd, Henry Hudson.

### 6 Dec - portfolio contact sheet
- `/studio/sheet` (owner only, `src/sheet.js`): every job in Dropbox COMMISSIONS/<year>, up to 10 frames each as Dropbox thumbnails through the worker. New post / Add frames / Skip, click frames to mark. "Save picks" writes `COMMISSIONS/_portfolio-picks.json`; the next session reads that to build posts. Private-looking shoots (weddings, one-to-ones, family) sit in a collapsed list - Enrico decides.

### 6 Dec - project controls
Project INFO stays on the left with its left-hand frosted panel. The upper All work link aligns right with Links; the bottom All work remains centred. CSS only in `static/css/cardopoli.css`.

### 6 Dec - project INFO interaction and client document previews
- Project INFO opens on deliberate click/tap only. Left frosted panel starts below the project metadata (or sticky header when scrolling). Close, INFO or Escape dismisses; no hover, Keep open or remembered pin. Caption stays in place. All work alignment unchanged.
- Owner-only Clients dashboard shows profile/brief submission status, previews the actual Markdown text on demand, lists dated submissions, and offers existing forms for new submissions. Form sharing and How it works are collapsed. Dropbox folder and document names are resolved server-side under the authenticated owner route; no document content is added to Git. Existing submissions and forms are preserved.
- Source changes committed; worker and embedded client JavaScript syntax checked. Cloudflare deployment, Playwright desktop/mobile screenshots, axe and authenticated document preview checks remain outstanding. Existing Dropbox clients had no submitted profiles or briefs at inspection.

### 6 Dec 2026 - grouped back end and workflow help
Overview is the entry point. Content = Contact sheet (optional), Posts; Business = Clients (optional); Website = Admin, Design where enabled, Tools and existing advanced Code access via Overview. Help opens the expandable workflow guide at /manage/#workflow. Posts tabs: All posts, Tags, Display order, Organise, Content checks. Client terms: Enquiries, Client profile, Client portal. Contact sheet is not a client route. Browser Back/Forward replace redundant global buttons. The shared configuration uses `clients` and `contact_sheet` booleans and the existing `tools` list. Worker-managed Cardopoli supplies the authenticated bar and CMS pill; other sites use the shared browser script. Public-page owner shortcuts include Overview, Contact sheet, Posts, Clients and Help. Existing URLs, permissions, data and functionality are retained; navigation visibility does not constitute access control. The guide explains archive selections (manual post processing), client folders, submitted profiles/briefs, deliverables, owner/client/public access and deployment. Shared kit updated, other live sites not automatically migrated. Source changes committed; live deployment, Hugo build, accessibility and desktop/mobile authenticated visual checks remain outstanding. No new field-level tooltips added in this pass.

**6 Dec 2026 - navigation refinement:** Contact sheet is a contextual action in Posts, not a top-level section. The `contact_sheet` option enables the Posts header link (owner-only on Cardopoli). Overview describes it within Posts; the workflow guide retains a direct link. On `/studio/sheet`, Posts is active and a breadcrumb returns to Posts. Global bar and public/CMS shortcuts no longer list Contact sheet separately. Existing route, selection logic and Dropbox storage are unchanged. This supersedes the earlier top-level Contact sheet arrangement. Live deployment and visual verification pending.

### 6 Dec 2026 - client dashboard UX refinement
The individual client dashboard now prioritises client identity and New project, followed by Client profile, Projects, and Client access & communication. Profiles/briefs distinguish Complete from View; submitted history remains available. Project rows distinguish project number, Dropbox project folder (working and deliverables), and Preview deliverables (client-facing page). All link and prepared-message actions are collapsed into Share profile questionnaire, Share project with client, or Share client access; expanded sections show the destination URL, purpose and specific copy labels. Prepared messages retain existing client passcodes; raw links do not include them. Client passcode lives in the access section, and Prepare email retains the editable mail workflow. Client folder and local help are secondary footer actions. No changes to client-facing routes, Dropbox folders, documents, authentication or message templates. Worker and embedded browser JS syntax checks passed; deployment and authenticated desktop/mobile and accessibility testing remain pending.

### 6 Dec 2026 - Sveltia deep links and work classification
Sveltia v0.249.0 resolves entry routes by collection-relative subPath without the file extension, not by the generated slug. For `content/work/example/index.md`, use `/admin/#/collections/work/entries/example/index`. File collection routes still use the configured file name. Encode path segments individually and preserve slashes. Cardopoli public Edit shortcuts, Posts manager and Overview have been corrected. Other site copies require a compatibility check against their pinned CMS version before synchronisation. Cardopoli's multi-select discipline field now covers Photography, Motion / video, Creative / art direction, Graphic design, Brand strategy, Marketing strategy, Digital marketing, Website design, Website management and Consultation. Existing discipline values and public filters are retained; do not infer historical service credits. Client project kinds keep existing codes and words; Brand strategy adds BS. Brief and start questionnaires include a dedicated Brand strategy section. No content migration or public filter expansion.

### Site-originated contributions - Cardopoli, 6 December 2026
Cardopoli commit 1a5468c introduces a separate management favicon at /favicon-backend.svg. Static admin, Posts, Overview and Tools pages link it; the owner worker injects it only for authenticated Clients and Contact sheet routes. Public and client-facing favicons remain independent. Reusable lesson: a distinct backend favicon is an optional convention, not a mandatory shared design. Each site supplies its own artwork. Do not propagate this specific icon or overwrite local template customisations. Record site-originated improvements as core candidates, optional modules or site-specific knowledge; the Kit receives reusable contributions as well as distributing reviewed releases. Source committed; deployment and visual verification pending.

### 6 December 2026 - Studio navigation and deliverables
Cardopoli commit 3639577: project pages provide explicit All projects links, Project brief, whole-project ZIP whenever deliverables exist, and owner-only Dropbox deliverables/project folders and Manage client. Client list includes profile and owner-only client folder. Photo viewer has explicit Back to gallery, Download original, previous/next on mobile and desktop, Escape/browser Back, focus return and keyboard focus containment; overlay sits above owner bar. Preserve the existing passcode gate and never expose working folder links to clients. Reusable optional-module lesson: every nested client workflow needs deterministic parent navigation, and a full-screen viewer needs visible exit and download controls independent of global navigation. Source syntax checked; authenticated desktop/mobile browser, download and deployment tests pending. No shared core files changed.

### 7 December 2026 - Site-originated portfolio navigation
Cardopoli commits c0cead1, 4998ed8 and 0baef49: public-only Helvetica typography, fixed content-sized project information panel with animated plus/X, clickable client and existing category/discipline metadata, active filter and result count, reset and history-entry scroll restoration. Client filter uses exact normalised client field separately from tag membership. Curated homepage filters remain independent of available classifications. No related-work engine; existing previous/next footer links remain. Reusable UX principle: make existing metadata meaningful navigation, preserve browsing context, use a single expandable description and avoid redundant destinations. Optional site-specific implementation, not a mandatory core update. Backend unchanged. Source script syntax checked; Hugo build, deployment and real desktop/mobile browser tests remain pending.

### 7 Dec 2026 (evening) - public site signed off by Enrico ("excellent spot")
- Project panel: solid white, soft shadow, 4px corners, thin + / x. Sits inside the first photo. Client line hidden when the title already starts with the client.
- Mobile: two stages like desktop (title +, then details); the earlier arrow-tab third stage is hidden.
- Desktop only: drag the panel by its title bar; position remembered per visitor (localStorage cp-panel-pos), double-click resets. Hand cursor is the only hint.
- Homepage: no "All projects / N projects" line until a filter is picked. Opener is opener-glasses-3.gif (the previous one is kept).
- Checked at 390px on home, filtered grid, photo / slideshow / video / long-text posts, Info, Links, 404: no overflow, axe WCAG 2 AA clean. Cloudflare build d62372e succeeded 22:46.
- Open: on video posts the panel covers the top of the video on phones (suggested: sit above the video); panel categories show internal labels (commissions, photography) - Enrico to decide.

### 7 Dec 2026 (late evening) - navigation and polish
- **Logo = back to your spot:** opened a post from the grid? The logo returns to the same filter with that tile centred (sessionStorage `cp-trail`). Arrived from outside: homepage.
- **Pager** (bottom of posts): `← [icon] NAME` / `NAME [icon] →`, black text, 44px square 1-bit dithered icon of that project (canvas, Bayer 8x8, levels stretched), icon orange (`--cp-accent`) on hover, only the arrow moves. Previous/next follow the filter the visitor came from. Tried and dropped the same day: one big next cover (clunky), a lone dithered "next" square (Enrico preferred names).
- **Info / Links:** two columns from 900px - Info picture left, Links picture right (`cp-page--<name>` class on page.html); picture sticky; even spacing.
- **Panel:** no flash of the open details while loading (`html.js` set in the head; details closed by CSS before scripts run); panel fades at the pager.
- **Focus rings only for keyboard use** (`html.kbd`, set on Tab/arrows/Enter/Space, cleared on any pointer press) - no leftover frame on a photo after closing the viewer, or on the X. No selection flash on photos/controls.
- **Gotcha:** `.cp-next` / `.cp-prev` are the slideshow buttons - new navigation uses `.cp-pager` (and `.cp-steps`/`.cp-step` were removed).
- **Films (7 Dec night):** one frame like a photo - still, quiet white play button, plays in place; YouTube link in the panel; still not repeated. Panel fades only when the pager reaches it.

## 9 December 2026 - portfolio draft batch and Tasker pilot

See [dated handover](../handovers/2026-12-09.md). New Overview/Masonry modes deployed; Tasker registry deployed and real mixed batch retrieved. Portfolio draft commit 07aef2ffe0c6945de750b9972fdaed05e287ed82 (17 drafts, two existing pages updated) pushed; deployment/visual verification pending. No kit module promotion yet.
