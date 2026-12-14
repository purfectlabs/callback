const projects = [
  {
    id: "flyer",
    title: "Design a promotional flyer",
    business: "Corner Oven Bakery",
    level: "Beginner",
    hours: "5 hours",
    kind: "Design",
    budget: 50,
    minAge: 16,
    summary: "A one-page flyer for the weekend pastry box. Remote design work only.",
  },
  {
    id: "research",
    title: "Research local competitors",
    business: "Corner Oven Bakery",
    level: "Beginner",
    hours: "8 hours",
    kind: "Research",
    budget: 75,
    minAge: 16,
    summary: "Compare five nearby bakeries on menu, price, and social presence. No customer contact.",
  },
  {
    id: "social",
    title: "Create social media graphics",
    business: "Corner Oven Bakery",
    level: "Beginner",
    hours: "6 hours",
    kind: "Design",
    budget: 100,
    minAge: 16,
    summary: "Six square graphics for a two-week pastry campaign.",
  },
  {
    id: "site",
    title: "Build a nonprofit website",
    business: "Riverbend Youth Arts",
    level: "Team project",
    hours: "Mentorship included",
    kind: "Web",
    budget: 300,
    minAge: 16,
    summary: "A simple public site with a program list, volunteer form, and contact page.",
  },
  {
    id: "challenge",
    title: "Neighborhood story challenge",
    business: "Callback discovery",
    level: "Personal project",
    hours: "2 weeks",
    kind: "Writing",
    budget: 0,
    minAge: 13,
    summary: "Interview a local maker, write a short profile, and add it to your private portfolio.",
  },
];

const state = {
  role: "maya",
  wire: false,
  applied: {},
  submitted: {},
  confirmed: {},
  notes: {},
  drafts: [],
  funded: {},
  need: "I own a bakery. I need help with marketing, and I do not have the budget or time to hire someone full-time.",
};

const people = {
  maya: { name: "Maya Chen", age: 16, band: "Build", canPaid: true },
  jordan: { name: "Jordan Hale", age: 14, band: "Discover", canPaid: false },
  owner: { name: "Sam Ortiz", age: null, band: "Business", canPaid: false },
  parent: { name: "Alex Chen", age: null, band: "Parent", canPaid: false },
  school: { name: "Riley Adams", age: null, band: "School", canPaid: false },
};

const app = document.getElementById("app");
const dock = document.getElementById("dock");
const roleSelect = document.getElementById("role");
const wireButton = document.getElementById("wire");

function route() {
  const hash = location.hash.replace(/^#/, "") || "/home";
  const parts = hash.split("/").filter(Boolean);
  return { name: parts[0] || "home", id: parts[1] || "" };
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function money(value) {
  return value ? `$${value} project budget` : "Unpaid discovery project";
}

function visibleProjects() {
  const person = people[state.role];
  if (state.role === "jordan" || (person.age && person.age < 16)) {
    return projects.filter((project) => project.minAge <= 15);
  }
  if (state.role === "maya") return projects;
  return projects.filter((project) => project.budget > 0);
}

function statusFor(id) {
  if (state.confirmed[id]) return "Confirmed";
  if (state.submitted[id]) return "Submitted";
  if (state.applied[id]) return "In progress";
  if (state.funded[id]) return "Funded, open";
  return "Open";
}

function navItems() {
  if (state.role === "owner") {
    return [
      ["home", "Studio"],
      ["create", "Create"],
      ["projects", "Projects"],
    ];
  }
  if (state.role === "parent" || state.role === "school") {
    return [
      ["home", "Overview"],
      ["dashboard", "Status"],
      ["portfolio", "Portfolio"],
    ];
  }
  return [
    ["home", "Home"],
    ["explore", "Explore"],
    ["community", "Community"],
    ["portfolio", "Portfolio"],
  ];
}

function renderDock(current) {
  dock.innerHTML = navItems()
    .map(([name, label]) => {
      const currentAttr = current === name || (name === "explore" && current === "project") ? ' aria-current="page"' : "";
      return `<a href="#/${name}"${currentAttr}>${label}</a>`;
    })
    .join("");
}

const categoryImages = {
  Design: "media/cat-design.jpg",
  Research: "media/cat-research.jpg",
  Web: "media/cat-web.jpg",
  Writing: "media/cat-writing.jpg",
  Marketing: "media/cat-marketing.jpg",
  Video: "media/cat-video.jpg",
  Training: "media/cat-training.jpg",
  Internship: "media/cat-internship.jpg",
};

function projectCard(project) {
  const image = categoryImages[project.kind] || "media/cat-design.jpg";
  return `<article class="card media-card">
    <img src="${image}" alt="">
    <span class="pill">${project.kind}</span>
    <h3>${project.title}</h3>
    <p class="price">${money(project.budget)}</p>
    <a class="btn secondary" href="#/project/${project.id}">Open</a>
  </article>`;
}

function categoryRow() {
  return `<div class="cats">${["Design", "Marketing", "Writing", "Video", "Web", "Research", "Training", "Internship"].map((name) => `<a class="cat" href="#/explore"><img src="${categoryImages[name]}" alt=""><span>${name}</span></a>`).join("")}</div>`;
}

function reelRow(kind) {
  const reels = kind === "employer"
    ? [["media/reel-employer.jpg", "Post a listing"], ["media/cat-marketing.jpg", "See the work"], ["media/reel-interview.jpg", "Interview"]]
    : [["media/reel-portfolio.jpg", "Show the work"], ["media/reel-interview.jpg", "Interview"], ["media/cat-design.jpg", "Make something"]];
  return `<div class="reels">${reels.map(([src, label]) => `<figure class="reel"><img src="${src}" alt=""><figcaption>${label}</figcaption></figure>`).join("")}</div>`;
}

function homeYouth() {
  const person = people[state.role];
  const featured = visibleProjects().slice(0, 3);
  const paidNote = person.canPaid
    ? "Paid projects are supervised, remote, and limited to non-hazardous work."
    : "At 14, this view is discovery only. Paid employer projects stay hidden.";
  return `<section class="hero-visual">
    <img src="media/hero-youth.jpg" alt="">
    <div class="hero-copy">
      <p class="pill clay">${person.band}</p>
      <h1>Get the callback.</h1>
      <a class="btn" href="#/explore">Explore</a>
    </div>
  </section>
  ${reelRow("youth")}
  ${categoryRow()}
  <div class="grid">${featured.map(projectCard).join("")}</div>`;
}

function homeOwner() {
  return `<section class="hero-visual">
    <img src="media/hero-employer.jpg" alt="">
    <div class="hero-copy">
      <p class="pill clay">Employer</p>
      <h1>Post the work.</h1>
      <a class="btn clay" href="#/create">Create listing</a>
    </div>
  </section>
  ${reelRow("employer")}
  ${categoryRow()}`;
}

function homeAdult(kind) {
  const mayaProjects = projects.filter((project) => state.applied[project.id] || state.submitted[project.id]);
  return `<section class="hero">
    <p class="pill">${kind}</p>
    <h1>${kind === "Parent" ? "See the work, and the adult watching it." : "Supervise the cohort."}</h1>
    <p class="lede">Maya Chen is 16. Jordan Hale is 14 and limited to discovery. Messages stay in the project workspace.</p>
    <a class="btn" href="#/dashboard">Open status</a>
  </section>
  <div class="grid">
    <article class="card"><h3>Maya</h3><p>${mayaProjects.length ? mayaProjects.map((project) => project.title).join(", ") : "No paid project yet."}</p></article>
    <article class="card"><h3>Jordan</h3><p>Discovery portfolio only. No paid employer project.</p></article>
    <article class="card"><h3>Safety contact</h3><p>Riley Adams, school coordinator. Sample contact for this prototype.</p></article>
  </div>`;
}

function explore() {
  const person = people[state.role];
  const list = visibleProjects();
  const heading = person.canPaid ? "Projects you can apply for" : "Discovery projects";
  return `<h1>${heading}</h1>${categoryRow()}<div class="grid">${list.map(projectCard).join("")}</div>`;
}

function projectView(id) {
  const project = projects.find((item) => item.id === id);
  if (!project) return `<h1>Project not found</h1>`;
  const person = people[state.role];
  const blocked = project.budget > 0 && !person.canPaid && (state.role === "maya" || state.role === "jordan");
  const youth = state.role === "maya" || state.role === "jordan";
  let action = "";
  if (youth && blocked) {
    action = `<p class="note">This paid project is not available at age ${person.age}.</p>`;
  } else if (youth && state.confirmed[id]) {
    action = `<p class="note">Confirmed. This work is on the portfolio.</p>`;
  } else if (youth && state.submitted[id]) {
    const note = state.notes[id] ? `<p>Submission note: ${escapeHtml(state.notes[id])}</p>` : "";
    action = `${note}<button class="btn" data-confirm="${id}">Supervisor confirms the work</button>`;
  } else if (youth && state.applied[id]) {
    action = `<a class="btn" href="#/workspace/${id}">Open workspace</a>`;
  } else if (youth) {
    action = `<button class="btn clay" data-apply="${id}">Apply</button>`;
  } else if (state.role === "owner") {
    action = `<button class="btn clay" data-fund="${id}">Record budget commitment</button>`;
  }
  return `<p><a href="#/explore">Back to explore</a></p>
    <article class="card">
      <span class="pill">${project.kind}</span>
      <h1>${project.title}</h1>
      <p class="meta">${project.business} · ${project.level} · ${project.hours} · ages ${project.minAge}+</p>
      <p>${project.summary}</p>
      <p class="price">${money(project.budget)}</p>
      <p>Deliverable: a finished piece the business or supervisor can review.</p>
      <p>Supervision: school coordinator Riley Adams can see status and workspace messages.</p>
      ${action}
    </article>`;
}

function workspace(id) {
  const project = projects.find((item) => item.id === id);
  if (!project) return `<h1>Workspace not found</h1>`;
  if (!state.applied[id]) return `<h1>Apply before opening the workspace</h1><a class="btn" href="#/project/${id}">Open project</a>`;
  return `<h1>${project.title}</h1>
    <p class="lede">Supervised workspace. Sample messages only.</p>
    <div class="split">
      <section class="card stack">
        <h2>Tasks</h2>
        <p>1. Read the scope.</p>
        <p>2. Draft the deliverable.</p>
        <p>3. Submit for review.</p>
        <label class="block">Submission note
          <textarea id="note" placeholder="What you made, and what you want feedback on."></textarea>
        </label>
        <button class="btn clay" data-submit="${id}">Submit work</button>
      </section>
      <aside class="card">
        <h2>Messages</h2>
        <p><strong>Riley Adams:</strong> Keep the first draft inside this workspace.</p>
        <p><strong>Sam Ortiz:</strong> Use the bakery colors from the brief.</p>
        <p class="meta">A parent can see status. They do not get a private side channel.</p>
      </aside>
    </div>`;
}

function portfolio() {
  const items = projects.filter((project) => state.confirmed[project.id] || (state.role === "jordan" && project.id === "challenge" && state.submitted[project.id]));
  const discovery = state.role === "jordan" || state.role === "parent";
  return `<h1>Portfolio</h1>
    <p class="lede">${discovery ? "Private to the young person, parent, and supervising organization." : "Verified work appears after a supervisor confirms it."}</p>
    <div class="grid">
      ${items.length ? items.map((project) => `<article class="card"><span class="pill pine">Verified</span><h3>${project.title}</h3><p class="meta">${project.business}</p><p>${project.summary}</p></article>`).join("") : `<article class="card"><h3>No verified work yet</h3><p>Finish a project and have it confirmed.</p></article>`}
      <article class="card"><span class="pill">Self-described</span><h3>Drawing, writing, beginner web</h3><p>Shown as self-described until a project confirms it.</p></article>
    </div>`;
}

function community() {
  return `<h1>Community</h1>
    <p class="lede">A supervised cohort, not an open social network.</p>
    <div class="grid">
      <article class="card"><span class="pill pine">Cohort</span><h3>Saturday makers</h3><p>Mentor: Riley Adams. Check-in this week: show one draft.</p></article>
      <article class="card"><h3>Design path</h3><p>Flyer, social graphics, and a simple landing page.</p></article>
      <article class="card"><h3>House rules</h3><p>No private messages with unverified adults. Report a concern to the coordinator.</p></article>
    </div>`;
}

function createView() {
  const generated = state.drafts.length
    ? state.drafts.map((project) => `<article class="card">
        <span class="pill clay">Draft</span>
        <h3>${project.title}</h3>
        <p class="meta">${project.hours} · ages ${project.minAge}+ · remote</p>
        <p>${project.summary}</p>
        <label class="block">Budget
          <input type="text" data-budget="${project.id}" value="${project.budget}">
        </label>
        <button class="btn clay" data-approve="${project.id}">Approve and record commitment</button>
        <p class="meta">${state.funded[project.id] ? "Commitment recorded. Listed for ages 16–24." : "Not listed yet."}</p>
      </article>`).join("")
    : `<article class="card"><p>Generate projects from the need. Nothing is listed until you approve and fund it.</p></article>`;
  return `<h1>Create opportunities</h1>
    <div class="split">
      <section class="card stack">
        <label class="block">Business need
          <textarea id="need">${state.need}</textarea>
        </label>
        <button class="btn" id="generate">Generate projects</button>
        <p class="note">Sample generator. It splits this bakery need into the projects in the product spec.</p>
      </section>
      <section class="stack">${generated}</section>
    </div>`;
}

function dashboard() {
  const rows = projects.filter((project) => project.budget > 0).map((project) => {
    return `<article class="card">
      <h3>${project.title}</h3>
      <p class="meta">Maya Chen · supervising adult: Riley Adams</p>
      <p>${statusFor(project.id)}</p>
      ${state.notes[project.id] ? `<p>Submission note: ${escapeHtml(state.notes[project.id])}</p>` : ""}
      <p class="price">${money(project.budget)}</p>
    </article>`;
  }).join("");
  return `<h1>${state.role === "parent" ? "Parent status" : "School status"}</h1>
    <p class="lede">Status only. This prototype does not send messages or store consent.</p>
    <div class="grid">${rows}</div>
    <article class="card">
      <h3>Jordan Hale, 14</h3>
      <p>Discovery. Neighborhood story challenge can be added to a private portfolio. Paid listings stay hidden.</p>
    </article>`;
}

function render() {
  document.body.classList.toggle("wire", state.wire);
  wireButton.setAttribute("aria-pressed", String(state.wire));
  wireButton.textContent = state.wire ? "Designed" : "Wireframe";
  const current = route();
  renderDock(current.name);
  const person = people[state.role];
  let html = "";
  if (current.name === "home") {
    if (state.role === "owner") html = homeOwner();
    else if (state.role === "parent") html = homeAdult("Parent");
    else if (state.role === "school") html = homeAdult("School");
    else html = homeYouth();
  } else if (current.name === "explore" || current.name === "projects") html = explore();
  else if (current.name === "project") html = projectView(current.id);
  else if (current.name === "workspace") html = workspace(current.id);
  else if (current.name === "portfolio") html = portfolio();
  else if (current.name === "community") html = community();
  else if (current.name === "create") html = createView();
  else if (current.name === "dashboard") html = dashboard();
  else html = `<h1>Page not found</h1>`;
  app.innerHTML = `<p class="meta">Viewing as ${person.name}</p>${html}`;
}

roleSelect.addEventListener("change", () => {
  state.role = roleSelect.value;
  location.hash = "#/home";
  render();
});

wireButton.addEventListener("click", () => {
  state.wire = !state.wire;
  render();
});

window.addEventListener("hashchange", render);

app.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;
  if (target.id === "generate") {
    const need = document.getElementById("need");
    if (need instanceof HTMLTextAreaElement) state.need = need.value;
    state.drafts = projects.filter((project) => project.business === "Corner Oven Bakery");
    render();
    return;
  }
  const applyId = target.getAttribute("data-apply");
  if (applyId) {
    state.applied[applyId] = true;
    location.hash = `#/workspace/${applyId}`;
    return;
  }
  const submitId = target.getAttribute("data-submit");
  if (submitId) {
    const note = document.getElementById("note");
    state.notes[submitId] = note instanceof HTMLTextAreaElement ? note.value.trim() : "";
    state.submitted[submitId] = true;
    location.hash = `#/project/${submitId}`;
    return;
  }
  const confirmId = target.getAttribute("data-confirm");
  if (confirmId) {
    state.confirmed[confirmId] = true;
    render();
    return;
  }
  const fundId = target.getAttribute("data-fund") || target.getAttribute("data-approve");
  if (fundId) {
    state.funded[fundId] = true;
    render();
  }
});

if (!location.hash) location.hash = "#/home";
render();
