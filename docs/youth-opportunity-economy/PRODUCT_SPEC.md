# Callback product spec

Working name: **Callback**. Tagline: “Get the callback.”

Status: product spec. The version 1 pilot app lives in `app/`. It records budget commitments and does not move money.

This is product planning, not legal advice. Paid work for people aged 16 and 17 stays gated on a legal review of employment status, pay, hours, and prohibited occupations before any real payout.

Names that have not been checked for trademark or domain availability: Callback, Fame, Rudy, Drumline, Runway, YouthWorks, NextForge, SkillSpring, FutureFoundry, and the earlier working names Launchpad and FirstGig. Callback is the name used in this spec. FirstGig was set aside because it sounded like freelancing.

## Mission

Callback creates opportunities for young people. It turns a real business need into structured projects, helps a young person complete those projects under supervision, and records the finished work as evidence of skill.

A young person can enter without prior work experience, money, professional connections, or a chosen career, and leave with completed work, a verified portfolio, and a clearer picture of what they can do next.

The product position is a youth opportunity economy. The first release proves one loop: a business need becomes funded projects, young people aged 16–24 complete them, supervisors confirm the work, and portfolios update.

```mermaid
flowchart LR
  businessNeed[Business need] --> aiSplit[AI splits need into projects]
  aiSplit --> businessApprove[Business approves and funds]
  businessApprove --> youthApply[Youth 16 to 24 apply]
  youthApply --> supervise[School or mentor supervises]
  supervise --> deliver[Work submitted]
  deliver --> portfolio[Verified portfolio]
  discovery[Ages 13 to 15 discovery] --> portfolio
```

## Problem

Many young people cannot get internships because they lack experience, and they cannot gain experience because no one offers them a first project.

Matching tools help people who already qualify for openings that employers have created. Small businesses often lack the time, budget process, or knowledge to design an age-appropriate project. The gap this product addresses is opportunity creation: structured, supervised, fundable work that a young person can finish and show.

## Geography and legal floor

- Market: United States.
- Pilot state: unnamed. Choose one state before any real paid work.
- Federal youth employment rules are the floor. State minor-employment rules, work permits, and hour limits also apply. Employers must follow both. See the [U.S. Department of Labor state labor law map](https://www.dol.gov/agencies/whd/state).
- Federal sources used for the age rules in this spec:
  - [Ages 14–15, non-agricultural work](https://www.dol.gov/agencies/whd/youthrules/young-workers/non-ag-14-15)
  - [Ages 16–17, non-agricultural work](https://www.dol.gov/agencies/whd/youthrules/young-workers/non-ag-16-17)
  - [FLSA child labor fact sheet](https://www.dol.gov/agencies/whd/fact-sheets/43-child-labor-non-agriculture)
- Under 13 is out of the product. [COPPA](https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions) requires verifiable parental consent before a covered service collects personal information from a child under 13. Callback will not be directed at children under 13 and will not knowingly collect their personal information.

## Users

| Role | Who | What they do in version 1 |
| --- | --- | --- |
| Young person, 13–15 | Discovery participant | Explore careers, complete personal or educational projects, join a supervised community, build a private portfolio. No paid employer projects. |
| Young person, 16–17 | Build participant | Apply for and complete supervised paid projects in non-hazardous work, with a parent or school adult able to see project status. |
| Young person, 18–24 | Launch participant | Complete paid projects, build a portfolio, and move toward freelancing, apprenticeships, or employment. |
| Parent or guardian | Supervisor of record for minors | Consent where required, see project status, and receive safety notices. |
| School or youth organization | Supervising organization | Approve participation, assign a supervising adult, and review outcomes. |
| Business | Opportunity sponsor | Describe a need, edit and approve generated projects, and commit a budget before anything is listed. |
| Mentor | Learning support | Give feedback inside a project or cohort. Mentors are verified adults tied to the school, organization, or business. |

Workforce development boards, local governments, and foundations are later buyers. They are not required for the first version. Related workforce work, including the Charlotte Works navigator proposal, is buyer context. Charlotte is not the assumed pilot site.

## Age rules for version 1

### Ages 13–15: Discover

- Career exploration, educational challenges, personal projects, and supervised community.
- A parent or school adult supervises participation.
- Portfolios for this band stay private to the young person, the parent or guardian, and the supervising organization.
- No paid employer projects in version 1.
- Federal rules can allow some paid non-agricultural work at ages 14 and 15, only outside school hours, with hour limits and a restricted job list. That path is a later legal decision. It is outside version 1.

### Ages 16–17: Build

- Supervised paid projects only where the law allows.
- Projects must be non-hazardous. Federal hazardous-occupation bans apply. Remote creative and knowledge work is the default project type: design, writing, research that does not involve restricted data, simple websites, and similar deliverables.
- On-site work, driving, hazardous equipment, and other prohibited occupations are out of scope.
- Federal law does not set an hour cap for ages 16–17 in non-hazardous work. State law may. The product still records hours and lets the supervising organization set a school-week cap.
- Communication with a business happens inside a moderated project workspace. A parent or school adult can see project status.
- State rules and any required work permit are checked before a minor is assigned paid work.

### Ages 18–24: Launch

- Paid projects, and later freelancing, micro-internships, apprenticeships, and employment pathways.
- Businesses must be verified before their projects are visible.
- Messaging stays inside project and cohort spaces. Version 1 does not offer open direct messages between strangers.

### Under 13

Not a user. The product does not offer accounts, profiles, or project participation for anyone under 13.

## Version 1 features

Features are specified as required behavior. Screens are not designed here.

### 1. Business opportunity generator

A business describes a need in plain language. Example: “I own a bakery. I need help with marketing, and I do not have the budget or time to hire someone full-time.”

The generator proposes several projects. Each proposal includes:

- Title and plain-language scope
- Deliverables
- Estimated hours
- Suggested budget
- Minimum and maximum age band
- Skills practiced and learning objectives
- Mentorship recommendation
- Safety notes, including whether the work is remote and non-hazardous

The business can edit every field. A project becomes available only after the business approves it and a budget commitment is recorded. The generator may refuse or rewrite a proposal that is age-inappropriate, hazardous, or too large for a first project.

Illustrative split, from the concept, for one bakery need. These amounts are examples, not a pricing study.

| Opportunity | Illustrative budget |
| --- | --- |
| Design a promotional flyer | $50 |
| Research local competitors | $75 |
| Create social media graphics | $100 |
| Design a digital menu | $150 |
| Build a simple landing page | $300 |

One business can create several opportunities without standing up a formal internship program.

### 2. Youth project marketplace

Young people aged 16–24 browse projects they are eligible for, see the scope, hours, budget, age band, and supervising requirements, and apply.

Matching uses age eligibility, skill profile, and availability. The marketplace does not run a public bidding war and does not rank young people by lowest price.

A young person can hold a limited number of active projects. The pilot organization sets that limit.

Ages 13–15 see discovery challenges and personal projects. They do not see paid employer listings.

### 3. Skill profiles and verified portfolios

A profile records interests, skills the young person wants to practice, completed projects, and supervisor confirmations.

A portfolio item is verified when the deliverable is submitted and a supervising adult or the business confirms the work met the agreed scope. Self-described skills can appear on the profile. They are labeled as self-described until a project confirms them.

For ages 13–17, the portfolio is visible to the young person, the parent or guardian, and the supervising organization. Public portfolio links are a later decision and require parent or guardian consent for anyone under 18.

### 4. Supervised project workspaces

Each accepted project has a workspace with:

- The approved scope and deliverables
- Tasks and due points
- File submission
- Feedback from the business and the mentor
- A status history: applied, accepted, in progress, submitted, confirmed, or closed
- The name of the supervising adult

Messages stay in the workspace. The supervising organization can review the thread. Version 1 has no private side channel between a minor and an adult the organization has not approved.

### 5. Mentorship and learning communities

Communities are cohorts tied to a school, youth organization, project, or career path.

A cohort can include short lessons, project check-ins, and mentor feedback. Membership is assigned by the supervising organization or joined from a project the young person is already on.

Version 1 does not include an open social network, public follower graphs, or unmoderated group chat.

### 6. Business, school, and parent dashboards

- Business dashboard: drafted projects, approval state, budget commitment, assigned young people, submissions, and confirmation of completed work.
- School or youth-organization dashboard: participating young people, supervising adults, project status, hours recorded, and outcomes.
- Parent dashboard, for anyone under 18: the young person’s projects, status, supervising adult, and whether the young person is in discovery or on a paid project. The parent can withdraw participation.

## Safety and compliance requirements

These requirements apply before any real young person uses a production system. The pilot plan says which of them must be true before paid work with minors.

- Age gate at signup. Accounts for ages 13–17 require parent or guardian consent and a supervising organization.
- Business verification before a project is listed: legal business name, contact, and a human review for the pilot.
- Mentor and supervisor verification. Adults who message minors are known to the school or youth organization.
- Moderated workspaces. Messages are retained for the supervising organization to review.
- Privacy: collect the minimum data needed to run a project. Do not sell youth data. Do not build advertising profiles of young people.
- Portfolios and public display for anyone under 18 require parent or guardian consent.
- Project catalog blocks hazardous occupations and work that federal youth rules prohibit for the project’s minimum age.
- Hour logging for participants under 18.
- A way to report a safety concern, and a named person at the supervising organization who receives it.
- No product behavior that looks like an unrestricted freelance marketplace for minors: no public bidding, no unsolicited messages from unverified adults, no payment held by the minor’s personal account in version 1.

Payment design is deferred. Before minors are paid, legal review must decide whether the young person is an employee or a contractor, who pays, how taxes and records work, and which state permits apply. Version 1 of this spec records a budget commitment. It does not move money.

## Competitor comparison

These notes describe public product pages as of December 2026. They are a planning baseline. The market gap still needs pilot validation.

| Platform | What it does | Relevance to Callback |
| --- | --- | --- |
| [Internships.com](https://www.internships.com/) | Chegg career product. Matches students to existing internship listings, ranks listings against a resume, tailors resumes and cover letters, helps with applications and alumni outreach, and points students to skill courses. | Helps a student pursue openings that already exist. Callback’s job is to create the opening. |
| [Parker Dewey](https://www.parkerdewey.com/faq) | Paid micro-internships, typically 10–40 hours, fixed fee, with payment handled by the platform. Participants must be at least 18. | Closest paid-project model. Age floor leaves high school students out. |
| [Riipen](https://help.riipen.com/en/articles/7336872-creating-a-project) | Employers create projects from a template, from scratch, or by generating a draft from a short goal. Projects are matched through educator-led experiences. Paid programs such as [Level UP](https://www.riipen.com/levelup) and [FuturePath](https://help.riipen.com/en/articles/11101100-riipen-futurepath-faqs) are built around eligible Canadian post-secondary students. | AI project drafting already exists. The opening is youth-first creation in the US: one business need split into several small projects a business approves and funds before they are listed. |
| [Pathful Opportunities](https://opportunities.pathful.com/) | Local employers post internships, apprenticeships, job shadows, and employment. Schools connect students, approve placements, and track work-based learning. | School administration and matching to posted openings. Callback can later feed completed projects into that kind of school record. Version 1 does not replace a district work-based learning system. |
| [Risers](https://risers.org/students/) | High-school career guides, public opportunities, and student participation with parental or guardian consent under 18. Each opportunity can set its own age rules. | Youth career exploration. Callback adds business-funded project creation and verified work evidence. |

## Revenue hypotheses

Youth access stays free. These prices are untested starting assumptions from the concept, not market findings.

| Revenue source | Price to test |
| --- | --- |
| Business subscriptions | $29–$99 per month |
| Project administration fees | 10–15% |
| School district licensing | $5,000–$25,000 per year |
| Corporate-sponsored challenges | $1,000–$20,000 or more |
| Workforce development contracts | Contract-based |
| White-label community platforms | Annual licensing, after version 1 |
| Foundation-sponsored programs | Grant-based |

Version 1 does not implement billing. The pilot records whether a business will commit a budget. It does not charge a subscription.

## Out of scope for version 1

- Real money movement, payouts, tax forms, and subscription billing
- Open messaging with strangers
- Paid employer projects for ages 13–15
- Public bidding or a minor-facing freelance marketplace
- White-label licensing and district-wide rollout
- Accounts for anyone under 13
- Automated hiring decisions
- Trademark or domain clearance for the working names

## Open decisions

- Pilot city
- Pilot state, and that state’s minor employment and work-permit rules
- Whether the supervising organization is a school or a nonprofit youth organization
- Legal review before anyone under 18 is paid
- Whether the pilot uses recorded budget commitments only, or a later-approved payment method
- Public portfolio visibility for ages 16–17 after consent
- Trademark and domain check for Callback

## Related documents

The pilot that tests this spec is in [PILOT_PLAN.md](PILOT_PLAN.md).

The later product direction, including two-sided signup, US verification, listings without platform payments, agreements, portfolios, and AI matching, is in [BUILD_RECORD.md](BUILD_RECORD.md). Where the two differ, the build record is the current direction for the next build.
