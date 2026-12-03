# Client projects (agreed 3 Dec 2026; inbox, client pages and link page live)

Dropbox is the system; the website is a window onto it. Enrico keeps working in Dropbox as usual.

## Project number (also on the invoice)
`PRO-<CLIENT>-<NAME>_<MON><YY>_<NN>` - e.g. `PRO-3B1-MCWILLIAMS_JUN26_01`.
Client code = the client's Dropbox folder name without spaces or hyphens (a hyphen in a link matches a space in the folder name); NAME = given by Enrico; month as a word and year = when it starts;
NN = running number within that client and month. (Earlier invoices: `PRO-3B103`.)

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
- `/studio/links` - the owner's link page (passcode: Secret `STUDIO_KEY`, remembered a year per browser). Every
  client folder (not `LEADS`, not `_...`) with Copy link / Copy message for: all projects, profile form, a new
  project's brief (type the name), and per project the deliverables page and another brief. A box makes a new client
  folder (upper case). Message wording: `MESSAGES` at the top of `src/links.js`. `src/links.js`.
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
150 pictures.
