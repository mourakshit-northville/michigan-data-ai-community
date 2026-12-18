# Michigan Data & AI Community maintenance

Read README.md and site-agent-log.md before editing.

## Permanent photo privacy preference

Mou requested private photo galleries only. Keep articles, events, public recaps, recordings, contact details, promotional banners and the existing founder portrait public. Do not add public event photography, photo thumbnails, social-preview photographs, downloadable originals, photo slideshows, or GitHub media-discovery fallbacks.

Serve approved photographs only through authenticated server routes that verify current owner-controlled approval on every request. Creating an account alone does not grant access. The owner must be able to approve and revoke visitors. Keep private manifests, source photographs, credentials and authorization records out of public build output.

## Build and publishing

Run `npm run build`. Only `dist/` is public. Do not deploy the repository root or bypass the public-asset allowlist in build-site.mjs. New photo uploads must go to private storage; never copy them into public output. Do not use robots.txt, hidden links or CSS hiding as an access control.

The current gallery landing is a temporary private-access notice while managed authentication is configured. Do not advertise sign-in, account approval or photo viewing as working until end-to-end tests pass.

Before publishing, check public home/events/recap/writing/recordings pages, anonymous access to the gallery, direct original URLs, metadata and social previews. Preserve source photos for migration until a verified private backup exists. Public repository history and old deployment URLs need separate containment.
