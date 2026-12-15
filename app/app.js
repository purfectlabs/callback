const STORAGE_KEY = "callback-pilot-v1";

const people = {
  noor: { name: "Noor Ellis", age: 22, band: "Graduate", canPaid: true, minor: false },
  maya: { name: "Maya Chen", age: 16, band: "Build", canPaid: true, minor: true },
  jordan: { name: "Jordan Hale", age: 14, band: "Discover", canPaid: false, minor: true },
  owner: { name: "Sam Ortiz", age: null, band: "Business", canPaid: false, minor: false },
  parent: { name: "Alex Chen", age: null, band: "Parent", canPaid: false, minor: false },
  school: { name: "Riley Adams", age: null, band: "School", canPaid: false, minor: false },
};

function isTalent(role = state.role) {
  return role === "noor" || role === "maya" || role === "jordan";
}

const seedProjects = [
  project("flyer", "Design a promotional flyer", "Corner Oven Bakery", "Beginner", "5 hours", "Design", 50, 16, "A one-page flyer for the weekend pastry box. Remote design work only.", true),
  project("research", "Research local competitors", "Corner Oven Bakery", "Beginner", "8 hours", "Research", 75, 16, "Compare five nearby bakeries on menu, price, and social presence. No customer contact.", true),
  project("social", "Create social media graphics", "Corner Oven Bakery", "Beginner", "6 hours", "Design", 100, 16, "Six square graphics for a two-week pastry campaign.", true),
  project("site", "Build a nonprofit website", "Riverbend Youth Arts", "Team project", "Mentorship included", "Web", 300, 16, "A simple public site with a program list, volunteer form, and contact page.", true),
  project("reel", "Cut a 20-second bakery reel", "Corner Oven Bakery", "Beginner", "4 hours", "Video", 80, 16, "A short vertical clip from photos the bakery already has.", true),
  project("training", "Portfolio basics session", "Callback training", "Training", "90 minutes", "Training", 0, 13, "A supervised session on showing work with photos and links.", true),
  project("intern", "Shop-floor marketing internship", "Corner Oven Bakery", "Internship", "4 weeks", "Internship", 0, 16, "A supervised internship. Any pay is arranged outside Callback.", true),
  project("challenge", "Neighborhood story challenge", "Callback discovery", "Personal project", "2 weeks", "Writing", 0, 13, "Interview a local maker, write a short profile, and add it to a private portfolio.", true),
  project("podcast", "Edit a studio podcast", "Northline Studio", "Creative", "6 hours", "Video", 120, 18, "Cut a 12-minute episode and deliver a clean audio file.", true),
  project("zine", "Write a weekend zine page", "Riverbend Youth Arts", "Creative", "5 hours", "Writing", 60, 16, "One page on a local maker, with a photo caption.", true),
  project("logo", "Refresh a cafe mark", "Juniper Cafe", "Graduate", "8 hours", "Design", 180, 18, "A simple mark and two color versions.", true),
  project("brief", "Write a hiring brief", "Northline Studio", "Graduate", "4 hours", "Research", 90, 18, "A one-page brief for a junior design opening.", true),
  project("interview", "First interview training", "Callback training", "Training", "60 minutes", "Training", 0, 16, "A supervised practice interview and a short replay.", true),
  project("assist", "Studio assistant internship", "Northline Studio", "Internship", "6 weeks", "Internship", 0, 18, "Shadow a producer. Any pay is arranged outside Callback.", true),
];

const categories = ["Design", "Marketing", "Writing", "Video", "Web", "Research", "Training", "Internship"];

const categoryIcons = {
  Design: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 16.5 14.5 6a2.1 2.1 0 0 1 3 3L7 19.5H4z"/><path d="m13 7.5 3.5 3.5"/></svg>',
  Marketing: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10v4h3l6 4V6L7 10H4z"/><path d="M16.5 9.5a4 4 0 0 1 0 5"/></svg>',
  Writing: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h9l3 3v13H6z"/><path d="M9 10h6M9 14h6"/></svg>',
  Video: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="6" width="12" height="12" rx="2"/><path d="m15.5 10 5-2.5v9L15.5 14"/></svg>',
  Web: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="14" rx="2"/><path d="M3.5 9h17"/></svg>',
  Research: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="5.5"/><path d="m15.5 15.5 4 4"/></svg>',
  Training: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5 12 6l8 3.5-8 3.5z"/><path d="M7 11.5v4.2c0 1.2 2.2 2.3 5 2.3s5-1.1 5-2.3v-4.2"/></svg>',
  Internship: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="8" width="16" height="11" rx="2"/><path d="M9 8V6.5A1.5 1.5 0 0 1 10.5 5h3A1.5 1.5 0 0 1 15 6.5V8"/></svg>',
};

function project(id, title, business, level, hours, kind, budget, minAge, summary, listed) {
  return {
    id, title, business, level, hours, kind, budget, minAge, summary, listed,
    deliverable: "A finished piece the business or supervisor can review.",
    skills: kind,
    mentor: "Riley Adams",
    safety: "Remote and non-hazardous.",
  };
}

function freshState() {
  return {
    role: "noor",
    projects: seedProjects.map((item) => ({ ...item })),
    need: "I run a studio. I need help with a podcast edit, a hiring brief, and a junior opening.",
    work: {},
    consent: { maya: false, jordan: false },
    withdrawn: { maya: false, jordan: false },
    reports: [],
    businessVerified: true,
    category: "All",
    interviews: {},
    goals: { noor: "Get a studio role", maya: "Build a design portfolio", jordan: "Try writing" },
    services: {},
    finder: "",
    certificates: {},
    mentorInterest: {},
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return freshState();
    const parsed = JSON.parse(raw);
    const next = { ...freshState(), ...parsed };
    if (!people[next.role]) return freshState();
    if (!next.goals || typeof next.goals !== "object") next.goals = freshState().goals;
    if (!next.services || typeof next.services !== "object") next.services = {};
    if (!next.certificates || typeof next.certificates !== "object") next.certificates = {};
    if (!next.interviews || typeof next.interviews !== "object") next.interviews = {};
    if (!next.work || typeof next.work !== "object") next.work = {};
    return next;
  } catch (error) {
    return freshState();
  }
}

let state = loadState();

const app = document.getElementById("app");
const dock = document.getElementById("dock");
const roleSelect = document.getElementById("role");

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    state.storageOk = false;
  }
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function route() {
  const parts = (location.hash.replace(/^#/, "") || "/home").split("/").filter(Boolean);
  return { name: parts[0] || "home", id: parts[1] || "" };
}

function mineStatus(work, role) {
  if (isTalent(role) && work.youth && work.youth !== role) return "Taken";
  return work.status;
}

function workFor(id) {
  if (!state.work[id]) {
    state.work[id] = { status: "open", youth: "", note: "", hours: 0, messages: [] };
  }
  return state.work[id];
}

function money(value) {
  return value ? `$${value} listed value` : "Unpaid";
}

function canApply(project) {
  const person = people[state.role];
  if (!isTalent()) return false;
  if (state.withdrawn[state.role]) return false;
  if (person.minor && !state.consent[state.role]) return false;
  if (project.budget > 0 && !person.canPaid) return false;
  if (person.age < project.minAge) return false;
  return project.listed;
}

function interviewRequested(id) {
  return Object.keys(state.interviews).some((key) => key.endsWith(`:${id}`) && state.interviews[key]);
}

function categoryIcon(kind) {
  return categoryIcons[kind] || categoryIcons.Design;
}

function visibleProjects() {
  return state.projects.filter((project) => {
    if (!project.listed && state.role !== "owner") return false;
    if (state.category && state.category !== "All" && project.kind !== state.category) return false;
    if (state.role === "jordan") return project.minAge <= 15;
    if (state.role === "maya") return project.minAge <= 16;
    if (state.role === "noor") return true;
    return true;
  });
}

function categoryRow() {
  const chips = ["All"].concat(categories).map((name) => {
    const on = state.category === name ? " on" : "";
    const icon = name === "All" ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14M5 12h14M5 17h10"/></svg>' : categoryIcon(name);
    return `<button type="button" class="cat${on}" data-category="${name}" aria-pressed="${state.category === name}">${icon}<span>${name}</span></button>`;
  }).join("");
  return `<div class="cats" aria-label="Categories">${chips}</div>`;
}

function reelRow(kind) {
  const reels = kind === "employer"
    ? [["media/reel-employer.jpg", "Post a listing"], ["media/hero-employer.jpg", "See the work"], ["media/reel-interview.jpg", "Interview"]]
    : [["media/reel-portfolio.jpg", "Show the work"], ["media/reel-interview.jpg", "Interview"], ["media/hero-youth.jpg", "Make something"]];
  return `<div class="reels">${reels.map(([src, label]) => `<figure class="reel"><img src="${src}" alt=""><figcaption>${label}<span class="slot">Video slot</span></figcaption></figure>`).join("")}</div>`;
}

function navItems() {
  if (state.role === "owner") return [["home", "Studio"], ["create", "Create"], ["explore", "Openings"], ["talent", "Talent"]];
  if (state.role === "parent" || state.role === "school") return [["home", "Overview"], ["dashboard", "Status"], ["portfolio", "Portfolio"]];
  return [["home", "Home"], ["explore", "Explore"], ["find", "Find"], ["community", "Report"], ["portfolio", "Portfolio"]];
}

function renderDock(current) {
  dock.innerHTML = navItems().map(([name, label]) => {
    const on = current === name || (name === "explore" && current === "project") ? ' aria-current="page"' : "";
    return `<a href="#/${name}"${on}>${label}</a>`;
  }).join("");
}

function projectCard(item) {
  const work = state.work[item.id];
  const status = work ? work.status : item.listed ? "Open" : "Draft";
  return `<article class="card media-card">
    <div class="service-icon">${categoryIcon(item.kind)}</div>
    <span class="pill">${escapeHtml(item.kind)}</span>
    <h3>${escapeHtml(item.title)}</h3>
    <p class="price">${money(item.budget)}</p>
    <p class="meta">${escapeHtml(status)}</p>
    <a class="btn secondary" href="#/project/${item.id}">Open</a>
  </article>`;
}

function gateNote() {
  if (state.role !== "maya" && state.role !== "jordan") return "";
  if (state.withdrawn[state.role]) return `<p class="note">Participation is withdrawn. A parent can restore it from the parent view.</p>`;
  if (!state.consent[state.role]) return `<p class="note">A parent has not recorded consent yet. Paid and discovery work stay closed until the parent view records consent.</p>`;
  return "";
}

function homeYouth() {
  const person = people[state.role];
  const featured = visibleProjects().slice(0, 6);
  const goal = state.goals[state.role] || "";
  return `<section class="hero-visual">
    <img src="media/hero-youth.jpg" alt="">
    <div class="hero-copy">
      <p class="slot">Video slot</p>
      <p class="pill clay">${person.band}</p>
      <h1>Get the callback.</h1>
      <a class="btn" href="#/explore">Explore</a>
    </div>
  </section>
  ${gateNote()}
  <form class="goal" id="goal-form">
    <label class="block">Goal
      <input id="goal" type="text" maxlength="80" value="${escapeHtml(goal)}">
    </label>
    <button class="btn secondary" type="submit">Save goal</button>
  </form>
  ${reelRow("youth")}
  ${categoryRow()}
  <div class="grid">${featured.map(projectCard).join("")}</div>`;
}

function homeOwner() {
  const drafts = state.projects.filter((item) => !item.listed);
  const listed = state.projects.filter((item) => item.listed);
  return `<section class="hero-visual">
    <img src="media/hero-employer.jpg" alt="">
    <div class="hero-copy">
      <p class="slot">Video slot</p>
      <p class="pill clay">Employer</p>
      <h1>Post the work.</h1>
      <a class="btn clay" href="#/create">Create listing</a>
    </div>
  </section>
  ${reelRow("employer")}
  ${categoryRow()}
  <div class="grid">
    <article class="card media-card"><div class="service-icon">${categoryIcon("Design")}</div><h3>${drafts.length} drafts</h3></article>
    <article class="card media-card"><div class="service-icon">${categoryIcon("Internship")}</div><h3>${listed.length} live</h3></article>
    <article class="card media-card"><div class="service-icon">${categoryIcon("Training")}</div><h3><a href="#/talent">Talent</a></h3></article>
  </div>`;
}

function homeAdult(kind) {
  return `<section class="hero">
    <p class="pill">${kind}</p>
    <h1>${kind === "Parent" ? "See the work, and the adult watching it." : "Supervise the cohort."}</h1>
    <p class="lede">Maya Chen is 16. Jordan Hale is 14 and limited to discovery. Messages stay in the project workspace.</p>
    <a class="btn" href="#/dashboard">Open status</a>
  </section>
  <div class="grid">
    <article class="card"><h3>Maya consent</h3><p>${state.consent.maya ? "Recorded" : "Not recorded"}</p></article>
    <article class="card"><h3>Jordan</h3><p>Discovery only. Consent ${state.consent.jordan ? "recorded" : "not recorded"}.</p></article>
    <article class="card"><h3>Safety contact</h3><p>Riley Adams, school coordinator.</p></article>
  </div>`;
}

function explore() {
  const person = people[state.role];
  const heading = state.role === "owner" ? "Listed projects" : person.canPaid ? "Projects you can apply for" : "Discovery projects";
  return `<h1>${heading}</h1>${gateNote()}${categoryRow()}<div class="grid">${visibleProjects().map(projectCard).join("")}</div>`;
}

function projectView(id) {
  const item = state.projects.find((project) => project.id === id);
  if (!item) return `<h1>Project not found</h1>`;
  if (state.role === "jordan" && item.budget > 0) {
    return `<h1>This opening is not in your catalog</h1><a class="btn" href="#/explore">Back to explore</a>`;
  }
  if (isTalent() && people[state.role].age < item.minAge) {
    return `<h1>This opening starts at age ${item.minAge}</h1><a class="btn" href="#/explore">Back to explore</a>`;
  }
  const work = state.work[id] || { status: "open", youth: "", note: "", hours: 0, messages: [] };
  const person = people[state.role];
  const mine = work.youth === state.role;
  let action = "";
  if (isTalent()) {
    if (mine && work.status === "confirmed") {
      action = `<p class="note">Confirmed. This work is on the portfolio.</p>`;
    } else if (mine && work.status === "submitted") {
      action = `<p>Submission note: ${escapeHtml(work.note || "No note")}</p><p class="note">Waiting for the organization or supervisor to confirm.</p>`;
    } else if (mine && work.status === "in progress") {
      action = `<a class="btn" href="#/workspace/${id}">Open workspace</a>`;
    } else if (people[state.role].age && people[state.role].age < item.minAge) {
      action = `<p class="note">This opening starts at age ${item.minAge}.</p>`;
    } else if (work.youth && !mine && work.status !== "open") {
      action = `<p class="note">Another person is already on this opening.</p>`;
    } else if (!canApply(item)) {
      action = `<p class="note">This project is not open for ${escapeHtml(person.name)} right now.</p>`;
    } else {
      action = `<button class="btn clay" data-apply="${id}">Apply</button>`;
    }
  } else if (state.role === "owner" && !item.listed) {
    action = `<button class="btn clay" data-fund="${id}">Record budget commitment</button>`;
  } else if ((state.role === "school" || state.role === "owner") && work.status === "submitted") {
    action = `<p>Submission note: ${escapeHtml(work.note || "No note")}</p><button class="btn" data-confirm="${id}">Confirm the work</button>`;
  }
  return `<p><a href="#/explore">Back</a></p>
    <article class="card">
      <span class="pill">${escapeHtml(item.kind)}</span>
      <h1>${escapeHtml(item.title)}</h1>
      <p class="meta">${escapeHtml(item.business)} · ${escapeHtml(item.hours)} · ages ${item.minAge}+</p>
      <div class="detail-icon service-icon">${categoryIcon(item.kind)}</div>
      <p class="price">${money(item.budget)}</p>
      <p class="meta">${escapeHtml(item.hours)} · ${escapeHtml(item.safety)}</p>
      <p class="meta">Interview: ${interviewRequested(id) ? "Requested" : "Optional"}</p>
      ${((isTalent() && canApply(item) && !state.interviews[`${state.role}:${id}`]) || (state.role === "owner" && !interviewRequested(id))) ? `<button class="btn secondary" data-interview="${id}">Request interview</button>` : ""}
      <p class="meta">Status: ${escapeHtml(people[state.role].age && people[state.role].age < item.minAge ? "Age " + item.minAge + "+" : mineStatus(work, state.role))}</p>
      ${action}
    </article>`;
}

function workspace(id) {
  const item = state.projects.find((project) => project.id === id);
  const work = workFor(id);
  if (!item) return `<h1>Workspace not found</h1>`;
  if (work.youth && work.youth !== state.role && isTalent()) {
    return `<h1>This workspace belongs to another young person</h1><a class="btn" href="#/project/${id}">Open project</a>`;
  }
  if (work.status === "open") return `<h1>Apply before opening the workspace</h1><a class="btn" href="#/project/${id}">Open project</a>`;
  const messages = work.messages.map((message) => `<p><strong>${escapeHtml(message.from)}:</strong> ${escapeHtml(message.text)}</p>`).join("") || "<p class=\"meta\">No messages yet.</p>";
  return `<h1>${escapeHtml(item.title)}</h1>
    <p class="lede">Supervised workspace. Messages stay here for the coordinator to review.</p>
    <div class="split">
      <section class="card stack">
        <h2>Tasks</h2>
        <p>1. Read the scope.</p>
        <p>2. Draft the deliverable.</p>
        <p>3. Submit for review.</p>
        <label class="block">Hours logged
          <input id="hours" type="number" min="0" max="40" value="${Number(work.hours) || 0}">
        </label>
        <label class="block">Submission note
          <textarea id="note">${escapeHtml(work.note || "")}</textarea>
        </label>
        <label class="block">Workspace message
          <input id="message" type="text" maxlength="240" placeholder="Ask the supervisor a question">
        </label>
        <div class="actions">
          <button class="btn secondary" data-message="${id}">Send message</button>
          <button class="btn clay" data-submit="${id}">Submit work</button>
        </div>
      </section>
      <aside class="card">
        <h2>Messages</h2>
        ${messages}
        <p class="meta">A parent can see status. There is no private side channel.</p>
      </aside>
    </div>`;
}

function portfolio() {
  const youth = isTalent() ? state.role : "maya";
  const items = state.projects.filter((item) => state.work[item.id] && state.work[item.id].status === "confirmed" && state.work[item.id].youth === youth);
  const service = state.services[youth] || "";
  const cert = state.certificates[youth];
  return `<h1>Portfolio</h1>
    <p class="meta">${escapeHtml(state.goals[youth] || "No goal yet")}</p>
    <form class="goal" id="service-form">
      <label class="block">Offer a service
        <input id="service" type="text" maxlength="80" value="${escapeHtml(service)}" placeholder="Logo refresh, podcast edit">
      </label>
      <button class="btn secondary" type="submit">Save offer</button>
    </form>
    <div class="grid">
      ${items.length ? items.map((item) => `<article class="card media-card"><div class="service-icon">${categoryIcon(item.kind)}</div><span class="pill pine">Verified</span><h3>${escapeHtml(item.title)}</h3></article>`).join("") : `<article class="card"><h3>No verified work yet</h3></article>`}
      ${cert ? `<article class="card"><span class="pill pine">Callback certificate</span><h3>${escapeHtml(cert)}</h3></article>` : ""}
      ${cert && state.role === "noor" ? `<article class="card"><h3>Mentor later</h3><p class="meta">${state.mentorInterest.noor ? "Interest recorded" : "Paid or unpaid, still open"}</p><button class="btn secondary" id="mentor">Offer to mentor</button></article>` : ""}
    </div>`;
}

function talentView() {
  if (state.role !== "owner") return `<h1>Talent is for organizations</h1>`;
  const rows = ["noor", "maya", "jordan"].map((id) => {
    const person = people[id];
    const offer = state.services[id] ? escapeHtml(state.services[id]) : "No service offer yet";
    const goal = state.goals[id] ? escapeHtml(state.goals[id]) : "No goal yet";
    return `<article class="card media-card"><div class="service-icon monogram" aria-hidden="true">${escapeHtml(person.name.slice(0, 1))}</div><h3>${escapeHtml(person.name)}</h3><p class="meta">${escapeHtml(person.band)}</p><p>${goal}</p><p class="meta">${offer}</p></article>`;
  }).join("");
  return `<h1>Talent</h1><p class="meta">Sample people and the offers they saved.</p><div class="grid">${rows}</div>`;
}

function findView() {
  const query = (state.finder || state.goals[state.role] || "").toLowerCase();
  const words = query.split(/\s+/).filter((word) => word.length > 2);
  const matches = visibleProjects().filter((item) => {
    if (!words.length) return true;
    const hay = `${item.title} ${item.kind} ${item.business} ${item.summary}`.toLowerCase();
    return words.every((word) => hay.includes(word));
  }).slice(0, 6);
  return `<h1>Find</h1>
    <form class="goal" id="find-form">
      <label class="block">What do you want next
        <input id="finder" type="text" maxlength="80" value="${escapeHtml(state.finder || state.goals[state.role] || "")}">
      </label>
      <button class="btn" type="submit">Find openings</button>
    </form>
    <p class="meta">Local finder. It matches the catalog. It does not promise a placement.</p>
    <div class="grid">${matches.map(projectCard).join("")}</div>`;
}

function community() {
  return `<h1>Community</h1>
    <p class="lede">A supervised cohort, not an open social network.</p>
    <div class="grid">
      <article class="card"><span class="pill pine">Cohort</span><h3>Saturday makers</h3><p>Mentor: Riley Adams. Check-in: show one draft.</p></article>
      <article class="card"><h3>Design path</h3><p>Flyer, social graphics, and a simple landing page.</p></article>
      <article class="card stack">
        <h3>Report a concern</h3>
        <label class="block">What happened
          <textarea id="report"></textarea>
        </label>
        <button class="btn secondary" id="send-report">Send to Riley Adams</button>
      </article>
    </div>`;
}

function generateDrafts(need) {
  const text = need.toLowerCase();
  const blocked = ["drive", "roof", "weapon", "hazard", "ladder", "forklift"];
  if (blocked.some((word) => text.includes(word))) return [];
  if (text.includes("studio") || text.includes("podcast")) {
    return [
      project("draft-notes", "Write podcast show notes", "Northline Studio", "Creative", "3 hours", "Writing", 50, 18, "Show notes and timestamps for one episode.", false),
      project("draft-kit", "Build an interview kit", "Northline Studio", "Graduate", "5 hours", "Research", 80, 18, "Questions and a score sheet for a junior opening.", false),
      project("draft-photo", "Studio photo assist internship", "Northline Studio", "Internship", "4 weeks", "Internship", 0, 18, "Assist a shoot. Any pay is arranged outside Callback.", false),
    ];
  }
  if (text.includes("bakery") || text.includes("marketing")) {
    return [
      project("draft-flyer", "Design a promotional flyer", "Corner Oven Bakery", "Beginner", "5 hours", "Design", 50, 16, "A one-page flyer for the weekend pastry box.", false),
      project("draft-research", "Research local competitors", "Corner Oven Bakery", "Beginner", "8 hours", "Research", 75, 16, "Compare five nearby bakeries. No customer contact.", false),
      project("draft-social", "Create social media graphics", "Corner Oven Bakery", "Beginner", "6 hours", "Design", 100, 16, "Six square graphics for a two-week campaign.", false),
      project("draft-menu", "Design a digital menu", "Corner Oven Bakery", "Beginner", "7 hours", "Design", 150, 16, "A readable digital menu for phones.", false),
      project("draft-page", "Build a simple landing page", "Corner Oven Bakery", "Beginner", "10 hours", "Web", 300, 16, "A one-page site with hours, menu link, and contact.", false),
    ];
  }
  return [
    project("draft-brief", "Write a one-page brief", "Northline Studio", "Beginner", "4 hours", "Writing", 40, 16, "Turn the need into a short brief.", false),
    project("draft-scan", "Summarize three options", "Northline Studio", "Beginner", "6 hours", "Research", 60, 16, "Compare three ways to meet the need and recommend one.", false),
  ];
}

function createView() {
  const drafts = state.projects.filter((item) => !item.listed);
  const cards = drafts.length ? drafts.map((item) => `<article class="card stack">
    <span class="pill clay">Draft</span>
    <label class="block">Title <input type="text" data-edit="${item.id}" data-field="title" value="${escapeHtml(item.title)}"></label>
    <label class="block">Budget <input type="text" data-edit="${item.id}" data-field="budget" value="${escapeHtml(item.budget)}"></label>
    <p class="meta">${escapeHtml(item.business)} · ${escapeHtml(item.hours)} · ages ${item.minAge}+</p>
    <p>${escapeHtml(item.summary)}</p>
    <button class="btn clay" data-fund="${item.id}">Approve and record commitment</button>
  </article>`).join("") : `<article class="card"><p>Generate projects from the need. Nothing is listed until a commitment is recorded.</p></article>`;
  return `<h1>Create opportunities</h1>
    <div class="split">
      <section class="card stack">
        <label class="block">Business need
          <textarea id="need">${escapeHtml(state.need)}</textarea>
        </label>
        <button class="btn" id="generate">Generate projects</button>
        <p class="note">Local generator. A studio need becomes podcast, hiring, and internship drafts. Hazardous requests are refused.</p>
      </section>
      <section class="stack">${cards}</section>
    </div>`;
}

function dashboard() {
  const rows = state.projects.filter((item) => item.budget > 0 && item.listed).map((item) => {
    const work = state.work[item.id];
    return `<article class="card">
      <h3>${escapeHtml(item.title)}</h3>
      <p class="meta">${work && work.youth && people[work.youth] ? escapeHtml(people[work.youth].name) : "No applicant yet"} · supervisor Riley Adams</p>
      <p>${work ? escapeHtml(work.status) : "Open"}</p>
      <p class="meta">Interview: ${work && work.youth && state.interviews[`${work.youth}:${item.id}`] ? "Requested" : "None"}</p>
      ${work && work.note ? `<p>Submission note: ${escapeHtml(work.note)}</p>` : ""}
      <p class="meta">Hours logged: ${work ? Number(work.hours) || 0 : 0}</p>
      <p class="price">${money(item.budget)}</p>
    </article>`;
  }).join("");
  const reports = state.reports.length
    ? state.reports.map((report) => `<p>${escapeHtml(report.from)}: ${escapeHtml(report.text)}</p>`).join("")
    : "<p class=\"meta\">No safety reports.</p>";
  const parentTools = state.role === "parent" ? `<article class="card stack">
    <h3>Parent controls</h3>
    <button class="btn" data-consent="maya">Record consent for Maya</button>
    <button class="btn secondary" data-consent="jordan">Record consent for Jordan</button>
    <button class="btn secondary" data-withdraw="maya">Withdraw Maya</button>
    <button class="btn secondary" data-restore="maya">Restore Maya</button>
    <button class="btn secondary" data-withdraw="jordan">Withdraw Jordan</button>
    <button class="btn secondary" data-restore="jordan">Restore Jordan</button>
  </article>` : "";
  return `<h1>${state.role === "parent" ? "Parent status" : "School status"}</h1>
    <p class="lede">Sample pilot records stay in this browser.</p>
    ${parentTools}
    <div class="grid">${rows}</div>
    <article class="card"><h3>Jordan Hale, 14</h3><p>Discovery only. Paid listings stay hidden. Withdrawn: ${state.withdrawn.jordan ? "yes" : "no"}.</p></article>
    <article class="card"><h3>Safety reports</h3>${reports}</article>`;
}

function render() {
  roleSelect.value = state.role;
  const current = route();
  renderDock(current.name);
  let html = "";
  if (current.name === "home") {
    if (state.role === "owner") html = homeOwner();
    else if (state.role === "parent") html = homeAdult("Parent");
    else if (state.role === "school") html = homeAdult("School");
    else html = homeYouth();
  } else if (current.name === "explore") html = explore();
  else if (current.name === "project") html = projectView(current.id);
  else if (current.name === "workspace") html = workspace(current.id);
  else if (current.name === "portfolio") html = portfolio();
  else if (current.name === "community") html = community();
  else if (current.name === "find") html = findView();
  else if (current.name === "talent") html = talentView();
  else if (current.name === "create") html = createView();
  else if (current.name === "dashboard") html = dashboard();
  else html = `<h1>Page not found</h1>`;
  app.innerHTML = html;
}

roleSelect.addEventListener("change", () => {
  state.role = roleSelect.value;
  save();
  location.hash = "#/home";
  render();
});

document.getElementById("reset").addEventListener("click", () => {
  state = freshState();
  save();
  location.hash = "#/home";
  render();
});

window.addEventListener("hashchange", render);

app.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.target;
  if (!(form instanceof HTMLFormElement)) return;
  if (form.id === "goal-form") {
    const goal = document.getElementById("goal");
    if (goal instanceof HTMLInputElement) state.goals[state.role] = goal.value.trim();
    save();
    render();
  }
  if (form.id === "service-form") {
    const service = document.getElementById("service");
    if (service instanceof HTMLInputElement) state.services[state.role] = service.value.trim();
    save();
    render();
  }
  if (form.id === "find-form") {
    const finder = document.getElementById("finder");
    if (finder instanceof HTMLInputElement) state.finder = finder.value.trim();
    save();
    render();
  }
});

app.addEventListener("input", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;
  const id = target.getAttribute("data-edit");
  const field = target.getAttribute("data-field");
  if (!id || !field || !(target instanceof HTMLInputElement)) return;
  const item = state.projects.find((project) => project.id === id);
  if (!item) return;
  item[field] = field === "budget" ? Number(target.value) || 0 : target.value;
  save();
});

app.addEventListener("click", (event) => {
  const raw = event.target;
  const target = raw instanceof Element ? (raw.closest("button, a, [data-category]") || raw) : null;
  if (!(target instanceof HTMLElement)) return;
  if (target.id === "generate") {
    const need = document.getElementById("need");
    if (need instanceof HTMLTextAreaElement) state.need = need.value;
    const drafts = generateDrafts(state.need);
    state.projects = state.projects.filter((item) => item.listed).concat(drafts);
    save();
    render();
    return;
  }
  if (target.id === "send-report") {
    const report = document.getElementById("report");
    const text = report instanceof HTMLTextAreaElement ? report.value.trim() : "";
    if (text) state.reports.push({ from: people[state.role].name, text });
    save();
    render();
    return;
  }
  const applyId = target.getAttribute("data-apply");
  if (applyId) {
    const item = state.projects.find((project) => project.id === applyId);
    if (!item || !canApply(item)) return;
    const work = workFor(applyId);
    work.status = "in progress";
    work.youth = state.role;
    work.messages = [
      { from: "Riley Adams", text: "Keep the first draft inside this workspace." },
      { from: item.business, text: "Follow the brief for this opening." },
    ];
    save();
    location.hash = `#/workspace/${applyId}`;
    return;
  }
  const messageId = target.getAttribute("data-message");
  if (messageId) {
    const input = document.getElementById("message");
    const hours = document.getElementById("hours");
    const note = document.getElementById("note");
    const work = workFor(messageId);
    if (hours instanceof HTMLInputElement) work.hours = Number(hours.value) || 0;
    if (note instanceof HTMLTextAreaElement) work.note = note.value;
    if (input instanceof HTMLInputElement && input.value.trim()) {
      work.messages.push({ from: people[state.role].name, text: input.value.trim() });
    }
    save();
    render();
    return;
  }
  const submitId = target.getAttribute("data-submit");
  if (submitId) {
    const note = document.getElementById("note");
    const hours = document.getElementById("hours");
    const work = workFor(submitId);
    work.note = note instanceof HTMLTextAreaElement ? note.value.trim() : "";
    work.hours = hours instanceof HTMLInputElement ? Number(hours.value) || 0 : 0;
    work.status = "submitted";
    save();
    location.hash = `#/project/${submitId}`;
    return;
  }
  const confirmId = target.getAttribute("data-confirm");
  if (confirmId) {
    if (state.role !== "owner" && state.role !== "school") return;
    const work = workFor(confirmId);
    const item = state.projects.find((project) => project.id === confirmId);
    work.status = "confirmed";
    if (work.youth && item) state.certificates[work.youth] = `${item.title} · confirmed by ${people[state.role].name}`;
    save();
    render();
    return;
  }
  if (target.id === "mentor") {
    state.mentorInterest.noor = true;
    save();
    render();
    return;
  }
  const categoryNode = target.closest("[data-category]");
  const category = categoryNode ? categoryNode.getAttribute("data-category") : null;
  if (category) {
    state.category = category;
    save();
    render();
    return;
  }
  const interviewId = target.getAttribute("data-interview");
  if (interviewId) {
    const item = state.projects.find((project) => project.id === interviewId);
    if (!item || (state.role !== "owner" && !canApply(item))) return;
    state.interviews[`${state.role}:${interviewId}`] = true;
    save();
    render();
    return;
  }
  const fundId = target.getAttribute("data-fund");
  if (fundId) {
    const item = state.projects.find((project) => project.id === fundId);
    if (item) item.listed = true;
    save();
    render();
    return;
  }
  const consentId = target.getAttribute("data-consent");
  if (consentId) {
    state.consent[consentId] = true;
    save();
    render();
    return;
  }
  const withdrawId = target.getAttribute("data-withdraw");
  if (withdrawId) {
    state.withdrawn[withdrawId] = true;
    save();
    render();
    return;
  }
  const restoreId = target.getAttribute("data-restore");
  if (restoreId) {
    state.withdrawn[restoreId] = false;
    save();
    render();
  }
});

if (!location.hash) location.hash = "#/home";
render();
