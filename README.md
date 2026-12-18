# Michigan Data & AI Community

Production: https://michigandataai.org/
Repository: `mourakshit-northville/michigan-data-ai-community`
Hosting: Vercel, automatically deployed from `main`.

## October 2026 redesign
- Unified design across the homepage, events, event archive, about and all information pages.
- Recovered and reused the founder's original portrait from mourakshit.com.
- Restored six authentic Day of Data Detroit photographs and six original Southfield meetup photos.
- Removed references to low-quality or corrupted event images and avoided artificial event photography.
- Added a full-size photo gallery on the home and archive pages.
- Added two proposed virtual certification events:
  - Monday, November 23, 2026, 6:00–7:00 p.m. EST: Detroit Databricks certification roadmap.
  - Tuesday, November 24, 2026, 6:00–7:00 p.m. EST: Southeast Michigan Data & AI Microsoft Fabric (DP-600/DP-700) certification roadmap.
- Both events remain labeled **proposed** until their official chapter and Meetup registration links are published. No RSVP or meeting URL should be fabricated.

## Photo provenance
`assets/real/` contains exact copies of images already supplied by the organizer and published in the founder's portfolio repository. `assets/events/2026-10-21-southfield-genie/` contains original meetup photos. Small, corrupted legacy image assets are not used in the redesigned pages.

## Program ownership
Michigan Data & AI Community is a volunteer-led initiative, not a separately incorporated 501(c)(3). Day of Data Detroit uses the SQL Saturday event framework.

## Gallery privacy — current policy

Photo galleries require visitor authentication and Mou's approval. Public pages retain written event recaps, recordings, promotional flyers and the founder's existing portrait. Event photography must never be republished in a public page, social-preview tag, static asset directory, client manifest, or GitHub API fallback.

The current containment build is `npm run build`, with `dist/` as the only publish directory. It uses a small public-asset allowlist and excludes all photographs listed in `private-gallery-inventory.json`, including unused or duplicate legacy files. Newly added binary assets are not public automatically. The inventory and source photographs are migration input, not public output.

The gallery landing currently directs visitors to contact Mou. It does not claim that account registration or approval controls are active. Authentication must be wired and tested before the photographs are served again. Do not add a client-only gate or public image URLs behind a login screen.

Source bytes remain in this repository for a safe private-storage migration. This build does not revoke access to public Git history, external copies, or earlier Vercel deployments. Those require separate remediation before the gallery can be described as fully protected.
