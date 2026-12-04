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
Each saved form emails the owner (Brevo transactional API, `POST https://api.brevo.com/v3/smtp/email`):
who, business, what they need, their email as reply-to, where it's saved, a Dropbox link.
Set-up: Brevo › SMTP & API › API keys › generate one; Brevo › Senders › add and verify the `ALERT_FROM` address;
on the site's worker add the Secret `BREVO_API_KEY`; set `ALERT_TO` and `ALERT_FROM` in `wrangler.jsonc` vars.

## Tested (3 Dec 2026)
Mock client `ROSAMOND MARTIN`: profile and brief sent through `/inbox`, project folder made and numbered by the
worker, 4 pictures + 1 video + 1 file in `deliverables/`, pages checked in Chrome. Gallery also checked offline with
150 pictures. 4 Dec: codes, numbering, duplicate names, code clash, lead moved into a new client and briefs by address
all checked offline against a pretend Dropbox.
