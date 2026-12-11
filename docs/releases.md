# Shared releases and cross-site improvement register

Hugo Site Kit is the source of shared code and technical knowledge. Sites created from a GitHub template are independent copies: updating the Kit does not automatically update them. Use explicit versioned releases and reviewed updates rather than uncontrolled copying.

## Release procedure

1. Fix the reusable component in the Kit, test it, and document the compatibility and affected sites.
2. Increment kit-release.json version (YYYY.MM.DD.sequence), add a CHANGELOG entry, record the immutable source commit containing the released files and update the shared-file list only after review.
3. Compare each site's existing files against its recorded baseline. Preserve local changes and site configuration; resolve conflicts before copying. Never copy content, media, secrets, hosting configuration or site-specific settings wholesale.
4. Apply only compatible components in one reviewable commit per repository, with a local SITE-KIT-LOG.md and kit-version.json. Record the release, source commit, applied files, exceptions and tests.
5. Verify build, authenticated editing, desktop/mobile layout and deployment separately. Update the central register after each site update; record blocked or deferred upgrades explicitly.

## Improvement register

| Improvement | Scope | Cardopoli | Enrico Policardo | This Was Tomorrow | Desire Lines Editions | Tools |
| --- | --- | --- | --- | --- | --- | --- |
| Sveltia 0.249 entry subpaths | Core | Source aligned | Source aligned | Source aligned | Applied 11 Dec (with Sveltia 5.7.0) | Not applicable |
| Grouped navigation and workflow help | Core | Source aligned | Source aligned | Source aligned | Applied 11 Dec | Not applicable |
| Work disciplines and client briefs | Optional business module | Applied | Not applicable | Not applicable | Not applicable | Not applicable |
| Inline app installation | Applications module | Not applicable | Link only | Link only | Not applicable | Applied in source |
| Hugo 0.171.2 and Sveltia 5.7.0 (docs/upgrading.md) | Core | Applied 10 Dec | Applied 10 Dec | Applied 10 Dec | Applied 10 Dec | Not applicable |
| Dropbox media build caching | Optional media module | Review | Existing implementation | Review | Review | Not applicable |
| Private application hosting | Optional security module | Review | Review | Review | Review | Pending |
| Dithered favicon support | Optional design module | Pending design approval | Review | Review | Review | Review |

## Protected configuration

Never automatically replace hugo.toml, CMS config, backend.json, Posts settings.js, site templates outside the explicit release list, Dropbox mappings, worker/authentication files or content. The artist site uses a site/ prefix. Desire Lines Editions moved to Sveltia 5.7.0 on 10 Dec 2026 and took the shared back end on 11 Dec 2026. Tools is not a Hugo consumer.

## Automation policy

Start with a read-only release check and a reviewed per-site update. A central push does not deploy dependent sites; each approved update must reach that site's repository, then its own deployment pipeline. Do not enable automatic writes or share personal repository credentials across projects. Future automation may open pull requests using a narrowly scoped GitHub App; merge only after compatibility/build checks. Never auto-merge site-specific changes.

## Read-only release check
Run `node /path/to/hugo-site-kit/scripts/check-release.mjs /path/to/website` with Node 18 or newer. It compares the local files, previously recorded immutable baseline, and the current upstream release. It reports aligned files, available updates and local divergence without writing anything. It is not a deployer. The initial three compatible sites are now source-aligned; Desire Lines Editions joined on 11 Dec 2026; Tools has a tracking record only.

### Site-originated contributions - Cardopoli, 6 December 2026
Cardopoli commit 1a5468c introduces a separate management favicon at /favicon-backend.svg. Static admin, Posts, Overview and Tools pages link it; the owner worker injects it only for authenticated Clients and Contact sheet routes. Public and client-facing favicons remain independent. Reusable lesson: a distinct backend favicon is an optional convention, not a mandatory shared design. Each site supplies its own artwork. Do not propagate this specific icon or overwrite local template customisations. Record site-originated improvements as core candidates, optional modules or site-specific knowledge; the Kit receives reusable contributions as well as distributing reviewed releases. Source committed; deployment and visual verification pending.

### 6 December 2026 - Studio navigation and deliverables
Cardopoli commit 3639577: project pages provide explicit All projects links, Project brief, whole-project ZIP whenever deliverables exist, and owner-only Dropbox deliverables/project folders and Manage client. Client list includes profile and owner-only client folder. Photo viewer has explicit Back to gallery, Download original, previous/next on mobile and desktop, Escape/browser Back, focus return and keyboard focus containment; overlay sits above owner bar. Preserve the existing passcode gate and never expose working folder links to clients. Reusable optional-module lesson: every nested client workflow needs deterministic parent navigation, and a full-screen viewer needs visible exit and download controls independent of global navigation. Source syntax checked; authenticated desktop/mobile browser, download and deployment tests pending. No shared core files changed.

### 7 December 2026 - Site-originated portfolio navigation
Cardopoli commits c0cead1, 4998ed8 and 0baef49: public-only Helvetica typography, fixed content-sized project information panel with animated plus/X, clickable client and existing category/discipline metadata, active filter and result count, reset and history-entry scroll restoration. Client filter uses exact normalised client field separately from tag membership. Curated homepage filters remain independent of available classifications. No related-work engine; existing previous/next footer links remain. Reusable UX principle: make existing metadata meaningful navigation, preserve browsing context, use a single expandable description and avoid redundant destinations. Optional site-specific implementation, not a mandatory core update. Backend unchanged. Source script syntax checked; Hugo build, deployment and real desktop/mobile browser tests remain pending.
