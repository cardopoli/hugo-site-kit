# Client projects (planned, agreed 3 Dec 2026)

Dropbox is the system; the website is a window onto it. Enrico keeps working in Dropbox as usual.

## Project number (also on the invoice)
`PRO-<CLIENT>-<NAME>_<MON><YY>_<NN>` - e.g. `PRO-3B1-MCWILLIAMS_JUN26_01`.
Client code = the client's Dropbox folder; NAME = given by Enrico; month as a word and year = when it starts;
NN = running number within that client and month. (Earlier invoices: `PRO-3B103`.)

## Dropbox
```
Clients/<CLIENT>/                    made by Enrico when he takes a client on (the folder is the invitation)
  <project number>/
    brief.md                         the client's answers
    deliverables/                    what the client gets (shared with the client's email in Dropbox)
    working/                         never shown
```

## Flow
1. The client sends the brief → a small worker (its own Dropbox app, write access) saves `brief.md` into
   `Clients/<CLIENT>/`, only if that folder exists; filed under a project once Enrico names it.
2. Enrico finishes files into `deliverables/`.
3. The client's page, `/c/<client>`, lists their projects (number, name, brief, deliverables gallery and downloads),
   read live from Dropbox.

## Login
- **Email code (Cloudflare Access, one-time PIN):** the client types their email, gets a code that expires after
  10 minutes, and is in. Enrico adds each client's email to that client's rule. Free plan covers up to 50 users.
  Needs the domain's DNS on Cloudflare; until then, test with a private link on the workers.dev address.
- Files are also shared by email in Dropbox, so downloads are protected twice.
- To check before building: whether gallery previews need a link separate from the email-only Dropbox share.

## Enrico's one-off set-up
A Dropbox app with write access (walk-through when it's built).
