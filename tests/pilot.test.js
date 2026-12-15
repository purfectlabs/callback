const { before, after, beforeEach, describe, test } = require("node:test");
const assert = require("node:assert/strict");
const { spawn } = require("node:child_process");
const path = require("node:path");
const { chromium } = require("playwright");

const root = path.resolve(__dirname, "..");
const port = 8791;
const base = `http://127.0.0.1:${port}`;

let server;
let browser;
let page;

function waitForServer() {
  const started = Date.now();
  return new Promise((resolve, reject) => {
    const tick = async () => {
      try {
        const response = await fetch(`${base}/app/`);
        if (response.ok) {
          resolve();
          return;
        }
      } catch (error) {
        // The static server is still starting.
      }
      if (Date.now() - started > 10000) {
        reject(new Error("Pilot server did not start"));
        return;
      }
      setTimeout(tick, 100);
    };
    tick();
  });
}

async function openPilot() {
  await page.goto(`${base}/app/`);
  await page.locator("#reset").click();
  await page.locator("h1").waitFor();
}

async function viewAs(role) {
  await page.locator("#role").selectOption(role);
  await page.waitForFunction((expected) => document.getElementById("role").value === expected, role);
}

async function openProject(id) {
  await page.goto(`${base}/app/#/project/${id}`);
  await page.locator("h1").waitFor();
}

before(async () => {
  server = spawn("python3", ["-m", "http.server", String(port), "--bind", "127.0.0.1"], {
    cwd: root,
    stdio: "ignore",
  });
  await waitForServer();
  browser = await chromium.launch({
    executablePath: "/usr/bin/google-chrome",
    headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
  });
  page = await browser.newPage();
});

after(async () => {
  if (browser) await browser.close();
  if (server) server.kill("SIGTERM");
});

beforeEach(async () => {
  await openPilot();
});

describe("Callback v1 pilot", () => {
  test("repository root opens the pilot", async () => {
    await page.goto(`${base}/`);
    await page.waitForURL(/\/app\/?/);
    await page.locator("h1").waitFor();
    assert.match(await page.locator("h1").innerText(), /Get the callback/);
  });

  test("Noor can save a goal and see it on the portfolio", async () => {
    await page.locator("#goal").fill("Edit studio podcasts");
    await page.getByRole("button", { name: "Save goal" }).click();
    await page.goto(`${base}/app/#/portfolio`);
    await page.getByText("Edit studio podcasts").waitFor();
  });

  test("Maya cannot apply until a parent records consent", async () => {
    await viewAs("maya");
    await openProject("flyer");
    await page.getByText("This project is not open for Maya Chen right now.").waitFor();
    assert.equal(await page.getByRole("button", { name: "Apply" }).count(), 0);

    await viewAs("parent");
    await page.goto(`${base}/app/#/dashboard`);
    await page.getByRole("button", { name: "Record consent for Maya" }).click();

    await viewAs("maya");
    await openProject("flyer");
    await page.getByRole("button", { name: "Apply" }).click();
    await page.waitForURL(/#\/workspace\/flyer/);
    await page.getByRole("heading", { name: "Design a promotional flyer" }).waitFor();
  });

  test("Jordan stays on discovery and cannot open a paid listing", async () => {
    await viewAs("parent");
    await page.goto(`${base}/app/#/dashboard`);
    await page.getByRole("button", { name: "Record consent for Jordan" }).click();

    await viewAs("jordan");
    await page.goto(`${base}/app/#/explore`);
    await page.getByRole("heading", { name: "Discovery projects" }).waitFor();
    assert.equal(await page.getByRole("heading", { name: "Design a promotional flyer" }).count(), 0);
    await page.getByRole("heading", { name: "Neighborhood story challenge" }).waitFor();

    await openProject("flyer");
    await page.getByRole("heading", { name: "This opening is not in your catalog" }).waitFor();
  });

  test("a parent can withdraw and restore Jordan", async () => {
    await viewAs("parent");
    await page.goto(`${base}/app/#/dashboard`);
    await page.getByRole("button", { name: "Record consent for Jordan" }).click();
    await page.getByRole("button", { name: "Withdraw Jordan" }).click();
    await page.getByText("Withdrawn: yes").waitFor();

    await viewAs("jordan");
    await page.getByText("Participation is withdrawn").waitFor();
    await openProject("challenge");
    await page.getByText("This project is not open for Jordan Hale right now.").waitFor();

    await viewAs("parent");
    await page.goto(`${base}/app/#/dashboard`);
    await page.getByRole("button", { name: "Restore Jordan" }).click();
    await page.getByText("Withdrawn: no").waitFor();

    await viewAs("jordan");
    await openProject("challenge");
    await page.getByRole("button", { name: "Apply" }).waitFor();
  });

  test("talent cannot confirm submitted work, and the organization can", async () => {
    await openProject("podcast");
    await page.getByRole("button", { name: "Apply" }).click();
    await page.waitForURL(/#\/workspace\/podcast/);
    await page.locator("#note").fill("Episode cut and levels checked.");
    await page.getByRole("button", { name: "Submit work" }).click();
    await page.waitForURL(/#\/project\/podcast/);
    await page.getByText("Episode cut and levels checked.").waitFor();
    await page.getByText("Waiting for the organization or supervisor to confirm.").waitFor();
    assert.equal(await page.getByRole("button", { name: "Confirm the work" }).count(), 0);

    await viewAs("owner");
    await openProject("podcast");
    await page.getByRole("button", { name: "Confirm the work" }).click();
    await page.getByText("Status: confirmed").waitFor();

    await viewAs("noor");
    await page.goto(`${base}/app/#/portfolio`);
    await page.getByText("Cut a 20-second bakery reel").count();
    await page.getByText("Edit a studio podcast · confirmed by Sam Ortiz").waitFor();
    await page.getByText("Verified").waitFor();
  });

  test("school status shows the real applicant and an interview request", async () => {
    await openProject("flyer");
    await page.getByRole("button", { name: "Request interview" }).click();
    await page.getByText("Interview: Requested").waitFor();
    await page.getByRole("button", { name: "Apply" }).click();
    await page.waitForURL(/#\/workspace\/flyer/);

    await viewAs("school");
    await page.goto(`${base}/app/#/dashboard`);
    const flyer = page.locator("article.card", { hasText: "Design a promotional flyer" });
    await flyer.getByText("Noor Ellis").waitFor();
    await flyer.getByText("Interview: Requested").waitFor();
    await flyer.getByText("in progress").waitFor();
  });

  test("a talent safety report reaches school status", async () => {
    await page.goto(`${base}/app/#/community`);
    await page.getByRole("link", { name: "Report" }).waitFor();
    await page.locator("#report").fill("The listing asked for a home address.");
    await page.getByRole("button", { name: "Send to Riley Adams" }).click();

    await viewAs("school");
    await page.goto(`${base}/app/#/dashboard`);
    await page.getByText("Noor Ellis: The listing asked for a home address.").waitFor();
  });

  test("the finder requires every meaningful word", async () => {
    await page.goto(`${base}/app/#/find`);
    await page.locator("#finder").fill("podcast edit");
    await page.getByRole("button", { name: "Find openings" }).click();
    await page.getByRole("heading", { name: "Edit a studio podcast" }).waitFor();
    assert.equal(await page.getByRole("heading", { name: "Design a promotional flyer" }).count(), 0);

    await page.locator("#finder").fill("bakery flyer");
    await page.getByRole("button", { name: "Find openings" }).click();
    await page.getByRole("heading", { name: "Design a promotional flyer" }).waitFor();
    assert.equal(await page.getByRole("heading", { name: "Edit a studio podcast" }).count(), 0);
  });

  test("studio drafts stay unlisted until a commitment is recorded", async () => {
    await viewAs("owner");
    await page.goto(`${base}/app/#/create`);
    await page.locator("#need").fill("I run a studio and need a podcast edit.");
    await page.getByRole("button", { name: "Generate projects" }).click();
    await page.getByRole("heading", { name: "Create opportunities" }).waitFor();
    const drafts = page.locator("article.card").filter({ hasText: "Draft" });
    assert.equal(await drafts.count(), 3);

    await drafts.first().getByRole("button", { name: "Approve and record commitment" }).click();
    await page.goto(`${base}/app/#/home`);
    await page.getByRole("heading", { name: "2 drafts" }).waitFor();
    await page.getByRole("heading", { name: "15 live" }).waitFor();
  });

  test("a hazardous studio request creates no drafts", async () => {
    await viewAs("owner");
    await page.goto(`${base}/app/#/create`);
    await page.locator("#need").fill("Need someone to climb a ladder and fix the roof.");
    await page.getByRole("button", { name: "Generate projects" }).click();
    await page.getByText("Generate projects from the need.").waitFor();
    assert.equal(await page.locator("article.card").filter({ hasText: "Draft" }).count(), 0);
  });

  test("pilot images load on the home screen", async () => {
    const hero = page.locator(".hero-visual img");
    await hero.waitFor();
    const loaded = await hero.evaluate((image) => image.complete && image.naturalWidth > 0);
    assert.equal(loaded, true);
  });

  test("service categories use icons instead of photos", async () => {
    const design = page.locator('.cat[data-category="Design"]');
    await design.waitFor();
    assert.equal(await design.locator("img").count(), 0);
    assert.equal(await design.locator("svg").count(), 1);
    await design.locator("svg").click();
    await page.waitForFunction(() => document.querySelector('.cat[data-category="Design"]').getAttribute("aria-pressed") === "true");
    await page.getByRole("heading", { name: "Design a promotional flyer" }).waitFor();
    assert.equal(await page.getByRole("heading", { name: "Edit a studio podcast" }).count(), 0);

    const card = page.locator("article.media-card", { hasText: "Design a promotional flyer" });
    assert.equal(await card.locator("img").count(), 0);
    assert.equal(await card.locator("svg").count(), 1);
  });

  test("hero and reel slots stay as media for later videos", async () => {
    assert.equal(await page.locator(".hero-visual img").count(), 1);
    assert.equal(await page.locator(".reel img").count(), 3);
    await page.getByText("Video slot").first().waitFor();
  });

  test("appearance follows the device light or dark setting", async () => {
    await page.emulateMedia({ colorScheme: "light" });
    const light = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    await page.emulateMedia({ colorScheme: "dark" });
    const dark = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    assert.notEqual(light, dark);
    const lightSum = light.match(/\d+/g).slice(0, 3).reduce((sum, value) => sum + Number(value), 0);
    const darkSum = dark.match(/\d+/g).slice(0, 3).reduce((sum, value) => sum + Number(value), 0);
    assert.ok(lightSum > darkSum);
  });

  test("primary controls are large enough to tap", async () => {
    const explore = page.locator("#app").getByRole("link", { name: "Explore" });
    const box = await explore.boundingBox();
    assert.ok(box && box.height >= 44);
    const dock = page.locator(".dock a").first();
    const dockBox = await dock.boundingBox();
    assert.ok(dockBox && dockBox.height >= 44);
  });
});
