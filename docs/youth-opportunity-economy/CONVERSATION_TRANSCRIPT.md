# Callback conversation transcript

This is a working record of the Cursor Cloud Agent conversation that produced Callback. It is reconstructed from the chat history of the “Opportunity creation platform” run. It is not a machine-exported dump of every system event.

- Agent run: https://cursor.com/agents/bc-01a2688a-8905-7111-be38-ff9c8006cbf5
- Repository: https://github.com/purfectlabs/callback
- Live MVP: https://callback-sooty-delta.vercel.app
- Time zone for dates below: America/Chicago (CT)

## What this transcript covers

- The product brief and age rules
- Spec, brand, prototype, and pilot work
- The move out of Play-activities into `purfectlabs/callback`
- Naming: Launchpad and FirstGig set aside, Callback chosen
- Review, merge, and deploy
- Visual direction: stop relying on AI stock photos, use icons, keep video slots
- Light and dark appearance research
- The working MVP visual and access pass

## Timeline

### Early direction

**User:** Asked for a youth opportunity-creation platform, not an internship matcher. Wanted coding after planning. Later narrowed the first ask to product planning: ages 16–24 for supervised paid projects where legal, ages 13–15 for discovery with parent or school supervision.

**Agent:** Wrote the product spec and pilot plan. Put early planning into Play-activities by mistake.

**User:** Asked whether the work was a mock or a design. Asked for branding, wireframes, and a clickable prototype or visual.

**Agent:** Built brand direction and a clickable prototype under working names that later changed.

### Naming

**User:** Did not like Launchpad. Skipped some naming questions. Wanted something more futuristic or find-related. Later liked “first gig,” then asked for a better or more movie or Gen Z direction. Said Callback seemed good.

**Agent:** Tried Launchpad, then FirstGig. FirstGig was set aside because it sounded like freelancing. Callback was chosen as the working name: the moment someone gets called back for the role. Trademark and domain checks remain open.

### Wrong repo, then the right one

**User:** Said the work was in the wrong repo again and asked for a new repo, not Play-activities. Later confirmed Callback should live at https://github.com/purfectlabs/callback and asked to clean Play-activities back to kids coding notes.

**Agent:** Moved the project into `purfectlabs/callback`. Restored Play-activities with a cleanup pull request. Left older Play-activities Callback pull requests open as historical work.

### Broader product vision

**User:** Widened Callback into a go-to platform for graduates, creatives, young adults, and businesses seeking talent, help, or training. No platform payments or credits. Listings may show value ranges. Agreements fulfilled off-platform. US-first verification. AI matching and opportunity chat. Portfolios and optional portfolio help. Later paths: job offers, Callback certificates, mentoring.

**User:** Liked an idea board and approved it. Said to keep moving to a point the product could be used.

**Agent:** Wrote the idea board and build record. Built a usable sample pilot with local browser storage, sample people, age gates, consent, supervised workspaces, interviews, certificates, and dashboards. No money movement.

### Review, merge, and deploy

**User:** “go ahead self review with an agents and merge. we can deploy anywhere”

**Agent:** Ran a review agent. Fixed important issues before merge: talent could not confirm their own work, safety reporting returned to the dock, dashboards showed the real applicant and interview requests, age-ineligible listing URLs stayed closed. Merged Callback direction, usable pilot, and hosting entry pull requests, plus the Play-activities cleanup. Deployed a temporary host, then a permanent Vercel production deploy for Purfect Labs.

**User:** Asked whether this was a team of bots working to the end without a human in the loop.

**Agent:** Explained that one agent runs the chat, can call helpers for review or browsing, and stops when the asked step is done. Permanent hosting and some approvals still need a person.

### Tests, then post-deploy changes

**User:** “our plan is complete we will want tests and will need at the end to make changes after we deploy v1”

**Agent:** Added a Chrome browser suite for the pilot: age gates, consent, confirmation, reports, finder, and studio drafts. Opened the tests pull request.

**User:** “done. I mean vercel, aws or gcp all are options or any recommended platform”

**Agent:** Recommended Vercel for this static pilot. Deployed production to https://callback-sooty-delta.vercel.app. AWS and GCP would add setup without changing what v1 does.

### Visual credibility

**User:** Liked the product, but said the AI-generated images looked fake and could lower credibility. Wanted something young adults would respect. Graphics were fine. Did not know the exact direction.

**Agent:** Agreed. Recommended graphics for categories now, and real photos later when there is real work to show.

**User:** Wanted logos or icons for services. Wanted to leave some images for later explainer videos.

**Agent:** Proposed category icons, and keeping the two heroes and three reel frames as video slots.

**User:** Said the design style is Apple UI and UX guidelines: minimal design, strong usability, gestures, and accessibility with graphics.

**Agent:** Fit that direction: quiet interface, clear type, large targets, contrast, reduced motion, sideways scrolling for category rows.

**User:** Asked what research says about dark fields for these age groups and the platforms they use.

**Agent:** Summarized reading studies, preference surveys, Apple’s appearance guidance, and Pew teen platform use. Reading performance favors a light field for normal vision. Younger people often prefer dark mode. Recommendation: follow the device light or dark setting.

**User:** Asked for good places to search that information, and asked to add the references to markdown files.

**Agent:** Added `VISUAL_RESEARCH.md`, linked it from the brand page and README, and opened a pull request with the sources.

### Working MVP

**User:** “swell complete the work we need for a working mvp”

**Agent:** Finished the MVP visual and access pass:

- Category photos replaced by icons
- Hero and reel frames kept as media slots labeled for videos
- Appearance follows the device light or dark setting
- Larger tap targets, visible focus, skip link
- Browser tests expanded and passing
- Deployed to Vercel production

Opened [Callback pull request #7](https://github.com/purfectlabs/callback/pull/7).

### This request

**User:** Asked whether there is a transcript of the conversation, and asked to save it to a markdown file.

**Agent:** Created this file from the conversation history and linked it from the README and related docs.

## Decisions that still stand

| Decision | Status |
| --- | --- |
| Working name: Callback | Chosen, trademark and domain unchecked |
| Repo: `purfectlabs/callback` | Done |
| Play-activities is kids coding notes again | Cleanup merged |
| Sample pilot, no money movement | Done |
| Ages 13–15 discovery only | Done in pilot rules |
| Ages 16–17 need consent and supervision | Done in pilot rules |
| Category graphics are icons | Done in MVP |
| Hero and reel frames reserved for explainer videos | Done in MVP |
| Appearance follows device light or dark setting | Done in MVP |
| Host on Vercel for v1 | Production live |
| Real identity checks, payments, live AI | Later |
| Explainer videos replacing the media slots | Later, owner-supplied |

## Related documents

- [PRODUCT_SPEC.md](PRODUCT_SPEC.md)
- [PILOT_PLAN.md](PILOT_PLAN.md)
- [BUILD_RECORD.md](BUILD_RECORD.md)
- [IDEA_BOARD.md](IDEA_BOARD.md)
- [BRAND.md](BRAND.md)
- [VISUAL_RESEARCH.md](VISUAL_RESEARCH.md)
