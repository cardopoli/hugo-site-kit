# Client projects (agreed 3 Dec 2026; inbox, client pages and link page live)

Dropbox is the system; the website is a window onto it. Enrico keeps working in Dropbox as usual.

## Project number (also on the invoice) - one name, three uses
`PRO-<CODE>-<KIND>-<NAME>_<MON><YY>_<NN>`, e.g. `PRO-RMAR-PH-CLASSES_DEC26_01`. KIND or NAME may be left out (not both):
`PRO-RMAR-PH_DEC26_01`. Built for you on `/studio/links` (Make project), so it can't be typed wrong.
- CODE: the client's 2-8 letter code, chosen once (`<CLIENT>/code.txt`; unique, checked). Older folders without one
  use the folder name without spaces (`PRO-ROSAMONDMARTIN-...`), and still work.
- KIND: from the kinds list (PH photo, VID video, AD art direction, WEB website design, WC website care, GD graphic
  design, STR marketing strategy, DM digital marketing, CON consultation), edited in /admin/ > Settings > Client links
  (`static/client-settings.json`, with the link-page messages).
- NN: next free number for that client and month.
- The folder name is the number (and the invoice line). The web address and page heading are read from it: NAME
  given -> `/classes`, "Classes"; no NAME -> `/photo-dec26`, "Photo". A later project of the same client with the same
  address gets the month added (`/classes-jan27`), so links already sent never change.
- Don't rename a project folder after its links are out. Rules live in one file: `src/projects.js`.

## Dropbox
```
04_CLIENTS/<CLIENT>/                 made by Enrico when he takes a client on (the folder is the invitation)
  <project number>/
    brief.md                         this job (the client's taste is in <CLIENT>/profile.md)
    deliverables/                    what the client gets (shared with the client's email in Dropbox)
    working/                         never shown
```

## Addresses (live on cardopoli.com)
- `/studio/<client>/profile` - the client profile, once per client (who they are, tone, colours, type, references,
  what they have); saved as `<CLIENT>/profile.md`, an earlier one kept as `profile-<date>.md`.
- `/studio/<client>/<project>/brief` - brief; on Send makes the numbered project folder with `brief.md`,
  `deliverables/`, `working/` (later briefs for the same project join it). Route in `src/worker.js`,
  logic in `src/inbox.js`, page in `static/brief/`.
- `/studio/<client>` - the client's projects, newest first.
- `/studio/<client>/<project>` - deliverables, live from the project's `deliverables/` folder. Each subfolder is a
  section (files loose in `deliverables/` show first, as "Files"). Built for big shoots: uniform square grid, first 36
  pictures then "Show more", a full-screen viewer (arrows, swipe, Esc, download), a jump menu with counts, and zips
  (`/zip` everything, `/zip/<section>` one section; Dropbox limit 20 GB / 10,000 files). Files go out through
  short-lived Dropbox links; nothing outside `deliverables/` can be reached. `src/studio.js`.
- **Passcode per client** (4 Dec 2026, `src/gate.js`): everything under `/studio/<client>/` (projects, deliverables,
  zips, profile and brief forms) asks for that client's passcode once, then the browser remembers it for a year (cookie
  `cp_c_<client>`, Path=/studio/<client>, so it opens that client only). Six letters/numbers without look-alikes,
  worked out from the client's address and the Secret `CLIENT_KEY` (or `STUDIO_KEY` if unset), so nothing is stored;
  changing `CLIENT_KEY` gives every client a new one. Shown next to the client's name on the Clients page (Copy
  passcode); every Copy message includes it (`{passcode}` in the wording, otherwise added on its own line). A wrong
  passcode waits 0.8 s. The owner (cookie `cp_links`) is never asked.
- `/studio/links` - **Clients**, the owner's page (passcode: Secret `STUDIO_KEY`, remembered a year per browser).
  Two views, chosen by the address so the browser's Back/Forward work: **Clients** (search, client list, **+ New
  client**, **New leads** with **Make client**, **Help**, **Open in Dropbox**) and one client (`#rosamond-martin`:
  **‹ All clients**, code, **Client pages** card - Projects page, Profile form - and **Projects**: **+ New project**
  with a live project number, then a card per project with **Copy number**, **Open in Dropbox**, and Deliverables /
  Brief lines). Every shareable page has the same three buttons: **View**, **Copy link**, **Copy message** (filled
  black = the main action). Messages and kinds: /admin/ > Settings > Client links. `src/links.js`.
- Owner bar: a black bar on every /studio page, only in the passcode browser (cookie `cp_links`, Path=/studio):
  Back, Forward, Clients, This client, Projects page, Deliverables, Profile form, Website admin, Website. `src/owner.js`.
- The procedure is printed on the Clients page, always visible, in 7 numbered steps, and the same numbers sit on the
  matching buttons: once per client 1 lead arrives, 2 Make client, 3 send Profile form; every new job 4 + New project,
  5 send Brief (optional), 6 files into deliverables (Open in Dropbox), 7 send Deliverables. Clients keep one link:
  their Projects page, `/studio/<client-name>`.
- Standard names, used the same everywhere: Clients, New client, Make client, New leads, Projects page, Profile form,
  Deliverables, Brief, New project, Create project, Project number, View, Copy link, Copy message, Copy number,
  Open in Dropbox, Help, Website admin.
- A brief sent to `/studio/<client>/<project>/brief` joins the project with that address; if none exists yet, one is
  made with that name (fallback only - make projects on the link page).
- Invoices: later.

## Flow
1. The client sends the brief → a small worker (its own Dropbox app, write access) saves `brief.md` into
   `Clients/<CLIENT>/`, only if that folder exists; filed under a project once Enrico names it.
2. Enrico finishes files into `deliverables/`.
3. The client's page, `/studio/<client>`, lists their projects (number, name, brief, deliverables gallery and downloads),
   read live from Dropbox.

## Login
- **Email code (Cloudflare Access, one-time PIN):** the client types their email, gets a code that expires after
  10 minutes, and is in. Enrico adds each client's email to that client's rule. Free plan covers up to 50 users.
  Needs the domain's DNS on Cloudflare; until then, test with a private link on the workers.dev address.
- Files are also shared by email in Dropbox, so downloads are protected twice.
- To check before building: whether gallery previews need a link separate from the email-only Dropbox share.

## Inbox (live on cardopoli.com, tested 3 Dec 2026)
`src/inbox.js` (route `/inbox`, POST): a form sent with `?c=<CODE>` is saved as
`<CLIENTS_ROOT>/<CODE>/_inbox/<form>-<date-time>.md`, only if the client folder exists. Without a code or on
failure the visitor downloads the file and is asked to email it. On cardopoli.com `CLIENTS_ROOT` is `/04_CLIENTS`
(set in `wrangler.jsonc`, with `keep_vars: true`). Enrico chose to start fresh: the backlog stays where it is.

## One-off set-up (per site that uses it)
1. https://www.dropbox.com/developers/apps › Create app › **Scoped access**, **Full Dropbox**.
2. Permissions: `files.metadata.read`, `files.content.read`, `files.content.write`, `sharing.read`, `sharing.write` › Submit.
3. Refresh token as in docs/dropbox.md (step 2). Don't paste the secret or token into a chat.
4. On the site's worker, as **Secrets**: `INBOX_APP_KEY`, `INBOX_APP_SECRET`, `INBOX_REFRESH_TOKEN`; put
   `CLIENTS_ROOT` in `wrangler.jsonc` `vars`. Deploy.
5. Add the Secret `STUDIO_KEY` (any passcode) and open `/studio/links`: make the client there, copy their links.

## Alert email
Each saved form (new lead, profile, brief) emails the owner: who, business, what they need, their email as Reply-To
(replying to the alert answers them), where it's saved, a Dropbox link, the Clients page.
Sent with **Cloudflare Email Sending** through the Workers binding (`"send_email": [{ "name": "EMAIL" }]` in
`wrangler.jsonc`, `env.EMAIL.send({...})`). On the Workers Free plan it sends only to **verified destination
addresses** (the ones verified under Email Routing), free (Cloudflare docs, checked 4 Dec 2026).
Set-up: Cloudflare › the domain › Email › Email Sending › add the domain (it adds its DNS records); on the worker
add the variable `ALERT_TO` = the verified destination address (in the dashboard, not in a public repo);
`ALERT_FROM` (on the onboarded domain) is in `wrangler.jsonc` vars. Errors are logged (`alert not sent: <code>`,
e.g. `E_SENDER_DOMAIN_NOT_CONFIGURED`, `E_RECIPIENT_PLAN_RESTRICTED`) and the answers are saved in Dropbox anyway.
Brevo (Secret `BREVO_API_KEY`) is kept as a fallback when there is no `EMAIL` binding.

## Tested (3 Dec 2026)
Mock client `ROSAMOND MARTIN`: profile and brief sent through `/inbox`, project folder made and numbered by the
worker, 4 pictures + 1 video + 1 file in `deliverables/`, pages checked in Chrome. Gallery also checked offline with
150 pictures. 4 Dec: codes, numbering, duplicate names, code clash, lead moved into a new client and briefs by address
all checked offline against a pretend Dropbox.

## Email everything (6 Dec 2026, cardopoli.com)

On a client in /studio/links: **Email everything** opens one email with their page, passcode, what they will find (profile, briefs, files) and every job with its brief and files links. Open in Mail (mailto, To remembered per client in that browser) or Copy message. Wording: Sveltia > Settings > Client links > Email ({name}, {link}, {profile}, {passcode}, {projects}). Code: `src/links.js` (emailPanel), `static/client-settings.json`.

### 6 Dec 2026 - grouped back end and workflow help
Overview is the entry point. Content = Contact sheet (optional), Posts; Business = Clients (optional); Website = Admin, Design where enabled, Tools and existing advanced Code access via Overview. Help opens the expandable workflow guide at /manage/#workflow. Posts tabs: All posts, Tags, Display order, Organise, Content checks. Client terms: Enquiries, Client profile, Client portal. Contact sheet is not a client route. Browser Back/Forward replace redundant global buttons. The shared configuration uses `clients` and `contact_sheet` booleans and the existing `tools` list. Worker-managed Cardopoli supplies the authenticated bar and CMS pill; other sites use the shared browser script. Public-page owner shortcuts include Overview, Contact sheet, Posts, Clients and Help. Existing URLs, permissions, data and functionality are retained; navigation visibility does not constitute access control. The guide explains archive selections (manual post processing), client folders, submitted profiles/briefs, deliverables, owner/client/public access and deployment. Shared kit updated, other live sites not automatically migrated. Source changes committed; live deployment, Hugo build, accessibility and desktop/mobile authenticated visual checks remain outstanding. No new field-level tooltips added in this pass.

**6 Dec 2026 - navigation refinement:** Contact sheet is a contextual action in Posts, not a top-level section. The `contact_sheet` option enables the Posts header link (owner-only on Cardopoli). Overview describes it within Posts; the workflow guide retains a direct link. On `/studio/sheet`, Posts is active and a breadcrumb returns to Posts. Global bar and public/CMS shortcuts no longer list Contact sheet separately. Existing route, selection logic and Dropbox storage are unchanged. This supersedes the earlier top-level Contact sheet arrangement. Live deployment and visual verification pending.

### 6 Dec 2026 - client dashboard UX refinement
The individual client dashboard now prioritises client identity and New project, followed by Client profile, Projects, and Client access & communication. Profiles/briefs distinguish Complete from View; submitted history remains available. Project rows distinguish project number, Dropbox project folder (working and deliverables), and Preview deliverables (client-facing page). All link and prepared-message actions are collapsed into Share profile questionnaire, Share project with client, or Share client access; expanded sections show the destination URL, purpose and specific copy labels. Prepared messages retain existing client passcodes; raw links do not include them. Client passcode lives in the access section, and Prepare email retains the editable mail workflow. Client folder and local help are secondary footer actions. No changes to client-facing routes, Dropbox folders, documents, authentication or message templates. Worker and embedded browser JS syntax checks passed; deployment and authenticated desktop/mobile and accessibility testing remain pending.

### 6 Dec 2026 - Sveltia deep links and work classification
Sveltia v0.249.0 resolves entry routes by collection-relative subPath without the file extension, not by the generated slug. For `content/work/example/index.md`, use `/admin/#/collections/work/entries/example/index`. File collection routes still use the configured file name. Encode path segments individually and preserve slashes. Cardopoli public Edit shortcuts, Posts manager and Overview have been corrected. Other site copies require a compatibility check against their pinned CMS version before synchronisation. Cardopoli's multi-select discipline field now covers Photography, Motion / video, Creative / art direction, Graphic design, Brand strategy, Marketing strategy, Digital marketing, Website design, Website management and Consultation. Existing discipline values and public filters are retained; do not infer historical service credits. Client project kinds keep existing codes and words; Brand strategy adds BS. Brief and start questionnaires include a dedicated Brand strategy section. No content migration or public filter expansion.

### 6 December 2026 - Studio navigation and deliverables
Cardopoli commit 3639577: project pages provide explicit All projects links, Project brief, whole-project ZIP whenever deliverables exist, and owner-only Dropbox deliverables/project folders and Manage client. Client list includes profile and owner-only client folder. Photo viewer has explicit Back to gallery, Download original, previous/next on mobile and desktop, Escape/browser Back, focus return and keyboard focus containment; overlay sits above owner bar. Preserve the existing passcode gate and never expose working folder links to clients. Reusable optional-module lesson: every nested client workflow needs deterministic parent navigation, and a full-screen viewer needs visible exit and download controls independent of global navigation. Source syntax checked; authenticated desktop/mobile browser, download and deployment tests pending. No shared core files changed.
