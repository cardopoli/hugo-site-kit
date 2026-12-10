# Site Kit update log

## 10 December 2026 - Hugo 0.171.2

Kit moved to Hugo 0.171.2 and locale (f49b388), then Sveltia 5.7.0 (4bd8eb1) once Enrico confirmed it on cardopoli; all three sites now match. Upgrade breaks found across the sites, worth knowing for any kit site: Hugo 0.171 trusts image file extensions (a JPEG named .png stops the build); 0.162+ blocks .html content files unless security.allowContent allows them; 0.171 removed site.Data (use hugo.Data); languageCode is deprecated (use locale). Sveltia 5 needs Chrome 140+, Firefox or Safari 18.2+. Method used: build every page on both versions, compare text and accessibility attributes, fix so both versions build, then switch.

## 9 December 2026 - Shared admin workflow

Synced the Posts manager and improved responsive Overview and Posts styling. Posts tools follow site settings for tags, clients, browsing and order. Preserved each site's Overview links, theme and content configuration. Checked shared JavaScript syntax. Deployed browser verification pending.
