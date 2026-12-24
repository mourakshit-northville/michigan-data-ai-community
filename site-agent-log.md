# Site update log

## December 6, 2026: Genie Agent Best Practices recording

- Request: add Mou Rakshit’s publicly published Genie Agent Best Practices recording to MichiganDataAI.org.
- Added the recording as the newest entry on `recordings.html` and in the recorded-learning section of `resources.html`.
- Video: https://youtu.be/UdCRNSPIzc8
- Published December 6, 2026; duration 38 minutes 19 seconds.
- Used the existing YouTube thumbnail at https://i.ytimg.com/vi/UdCRNSPIzc8/maxresdefault.jpg without alteration.
- The entry describes a recorded presentation and does not claim the December 14 community event has already occurred.
- Validation: both edited HTML documents parse; each contains one video entry; image dimensions, accessible text and external-link protections are present; no existing recording was removed.
- Delivery workflow: dedicated branch and pull request, followed by merge to `main` and verification of the Vercel production deployment. The pull request records the publication outcome.

## 2026-12-06 — Add the focused Genie Agent review alongside the detailed recording

- Mou supplied the new public video https://youtu.be/njJIxFz_j2M and requested that both recordings remain available. YouTube metadata confirms the published title, public visibility, December 6 publication and 25:05 duration.
- Added the new 25-minute focused review with its original 1280×720 YouTube thumbnail, without alteration. Labeled the existing https://youtu.be/UdCRNSPIzc8 recording as the more detailed 38:19 explanation.
- Separated the December 6 publication date from the December 14 Genie community presentation date. The recording is described as prepared for that presentation, not as a replay of an event that has already happened.
- Preserved existing recordings, links, layout and images. Source validation checks both video IDs, distinct durations, unique section IDs, valid links and the unchanged thumbnail. Preview and production verification are recorded in the associated pull request and task receipt.

## 2026-12-18 — Prepare gallery privacy containment

- User confirmed that photo galleries alone should require approval; public event information, writing, recordings and contact pages remain available.
- Removed protected event photographs and direct originals from the home page, event recap galleries and other public pages that reused them. Removed the same photos from social-preview metadata.
- Added a private gallery landing and kept written event recaps public.
- Added an allowlisted static build with `dist/` as public output. All 50 gallery/event photo files, including unused legacy variants, remain in source for safe migration but are excluded from that output. The four public image assets are the founder portrait and three promotional/sponsor flyers.
- Updated maintenance instructions to prevent automatic republication of private photographs.
- This is containment only: managed account authentication, owner approval/revocation, private storage migration and historical-public-copy remediation are pending. Deployment and production validation are performed separately by the primary agent.


## 2026-12-18 — Restore public gallery access for MVP review

Mou asked to reopen photos on both websites for Databricks MVP review through January 15, 2027. Restore the original public event photographs, recaps and image links. Private account and storage work is suspended. The gallery.html link also returns visitors to the public photos and recaps page.


## 2026-12-19 — Add the Fabric User Group Tampa kickoff recording

- Mou supplied https://www.youtube.com/watch?v=oiIWcD2evCE and confirmed that she presented at this user group session.
- Added the recording as the newest entry on `recordings.html` and in the recorded-learning section of `resources.html`, with the original YouTube thumbnail and a link to the full video.
- Verified YouTube metadata: title “Fabric User Group Tampa - Kick Off,” channel Data Tech Florida, duration 1:01:37. The live start timestamp was December 19, 2026 at 00:01:37 UTC, which is December 18, 2026 in Eastern time. The description identifies the launch of Microsoft Fabric User Group Tampa by Avanade.
- Used the event title without inventing a session subtitle or technical agenda. Playback opens at the beginning; no unverified speaker handoff timestamp is added.
- Repaired adjacent malformed anchor markup in the existing December 14 Genie recording entry on `resources.html`, retaining both that recording and the first Context, Security & Metric Views recording.
- Preserved all existing recordings, event photos, gallery access and site styling. Source validation checks unique card IDs, video links, image attributes and the neighboring Genie links. Publication and live verification are handled by the parent task.


## 2026-12-24 — Prepare December 21 recording publication

- Continued the existing December 21 recording update in the open pull request, preserving prior recordings, photographs and gallery access.
- Used a neutral event description and dated roadmap context. Removed the new video's automatic thumbnail/player from website cards, retaining a direct YouTube watch link, because the current remote thumbnail shows a roadmap slide.
- The initial previews returned HTTP 200 and included the new recording and the previous Tampa kickoff recording. This revision keeps the website entry text-only; no presentation file is attached or uploaded.
- Exact recording confirmation and final production publication are tracked separately. This preparation entry does not claim the pull request has merged or the site has been published.


## 2026-12-24 — December 21 recording published

- Mou's current request explicitly approved adding the latest recording to both websites, superseding the earlier hold. Published the prepared text-only recording entry without uploading slides, changing YouTube visibility or changing the YouTube thumbnail.
- Recording: https://www.youtube.com/watch?v=lQjbIFR2gBs . The authenticated watch page showed the video as Unlisted, with a duration of 54:00.
- Merged PR #32 as `ee6388ce5a4637beda674467f68725dbbf57dc3b`. Vercel production deployment `dpl_4fvQeTkHXauyuFu4qDRchGPH2Tj5` reached READY.
- Verified https://michigandataai.org/recordings.html and https://michigandataai.org/resources.html returned HTTP 200 and showed the December 21 entry. Direct watch links resolve to the approved video ID. The new entry has no remote YouTube thumbnail or automatic embedded player; prior recordings remain present.
- No presentation file or new image was published. Existing photographs and gallery access remain unchanged.
