# Hosting on GitHub Pages instead of Cloudflare

Fine for a simple site. What you lose: clean `/pdf/` addresses, Dropbox PDFs in the reader, big files in R2 and
Dropbox folder galleries (all of these need the Cloudflare worker). Uploaded PDFs still work.

1. In `hugo.toml`, set `worker = false` (under `[params.kit]`).
2. Move `docs/hugo.yml` to `.github/workflows/hugo.yml`. Commit and push.
3. GitHub › your repository › **Settings › Pages** › Source: **GitHub Actions**.
4. Custom domain: same page, type your address, then follow GitHub's instructions for the DNS records.

Without the worker, `/_pdf-map.json` is a plain public file listing where each PDF lives. Harmless for uploads,
but don't put private links in the PDF field on a GitHub Pages site.
