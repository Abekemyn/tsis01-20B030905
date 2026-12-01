/* Automated acceptance tests for the portfolio site.
   Serves src/ over http://127.0.0.1 and drives headless Chrome (puppeteer-core).
   Prints a JSON array of results and writes screenshots to docs/evidence/.
   Run: node tools/test_site.cjs   (Chrome at /usr/bin/google-chrome-stable) */
const http = require("http");
const fs = require("fs");
const path = require("path");
const puppeteer = require("/home/programmer/.npm-global/lib/node_modules/puppeteer-core");

const ROOT = path.join(__dirname, "..", "src");
const EVID = path.join(__dirname, "..", "docs", "evidence");
const CHROME = "/usr/bin/google-chrome-stable";
const TARGET = process.env.TARGET_URL || null; // if set, test a live URL instead of serving src/ locally
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "application/javascript", ".svg": "image/svg+xml" };

const results = [];
function rec(id, ac, category, desc, expected, actual, pass) {
  results.push({ id, ac, category, desc, expected, actual: String(actual), result: pass ? "PASS" : "FAIL" });
}

function serve() {
  return new Promise((resolve) => {
    const srv = http.createServer((req, res) => {
      let p = decodeURIComponent(req.url.split("?")[0]);
      if (p === "/") p = "/index.html";
      const fp = path.join(ROOT, p);
      if (!fp.startsWith(ROOT) || !fs.existsSync(fp)) { res.statusCode = 404; return res.end("404"); }
      res.setHeader("Content-Type", TYPES[path.extname(fp)] || "application/octet-stream");
      res.end(fs.readFileSync(fp));
    });
    srv.listen(0, "127.0.0.1", () => resolve(srv));
  });
}

(async () => {
  const srv = TARGET ? null : await serve();
  const base = TARGET ? TARGET.replace(/\/$/, "") : `http://127.0.0.1:${srv.address().port}`;
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: "new", args: ["--no-sandbox", "--disable-dev-shm-usage"] });

  try {
    const page = await browser.newPage();

    // ---- INDEX, desktop ----
    await page.setViewport({ width: 1280, height: 900, deviceScaleFactor: 1 });
    await page.goto(base + "/index.html", { waitUntil: "networkidle0" });

    // T01 language buttons present (FR-02)
    const langBtns = await page.$$eval('[data-testid^="lang-"]', els => els.map(e => e.getAttribute("data-testid")));
    rec("T01", "FR-02", "automated", "Language buttons present on home", "lang-kk,lang-ru,lang-en",
      langBtns.sort().join(","), ["lang-en", "lang-kk", "lang-ru"].every(x => langBtns.includes(x)));

    // T02 click kk -> html lang kk + Kazakh content (AC-01a)
    await page.click('[data-testid="lang-kk"]');
    const kk = await page.evaluate(() => ({ lang: document.documentElement.lang, nav: document.querySelector('[data-i18n="nav.intro"]').textContent.trim() }));
    rec("T02", "AC-01a", "automated", "Switch to Kazakh sets lang and content", "lang=kk & nav=Басты",
      `lang=${kk.lang} & nav=${kk.nav}`, kk.lang === "kk" && kk.nav === "Басты");

    // T03 persistence across reload — lang AND Kazakh content (AC-01b)
    await page.reload({ waitUntil: "networkidle0" });
    const persisted = await page.evaluate(() => ({ lang: document.documentElement.lang, nav: document.querySelector('[data-i18n="nav.intro"]').textContent.trim() }));
    rec("T03", "AC-01b", "automated", "Language + Kazakh content persist after reload", "lang=kk & nav=Басты",
      `lang=${persisted.lang} & nav=${persisted.nav}`, persisted.lang === "kk" && persisted.nav === "Басты");

    // T04 switch to en sets lang + title changes (AC-01a)
    await page.click('[data-testid="lang-en"]');
    const en = await page.evaluate(() => ({ lang: document.documentElement.lang, title: document.title }));
    rec("T04", "AC-01a", "automated", "Switch to English sets lang and title", "lang=en & English title",
      `lang=${en.lang} & title=${en.title}`, en.lang === "en" && /Abubakir/.test(en.title));

    // reset to ru for remaining checks
    await page.click('[data-testid="lang-ru"]');

    // T05 data-section blocks (FR-05)
    const secs = await page.$$eval("[data-section]", els => els.map(e => e.getAttribute("data-section")));
    const need = ["intro", "education", "subjects", "activities", "projects", "plans", "contact"];
    rec("T05", "FR-05", "automated", "Required home sections present", need.join(","), secs.join(","), need.every(s => secs.includes(s)));

    // T06 meta charset + viewport + title (spec)
    const meta = await page.evaluate(() => ({
      charset: document.characterSet,
      viewport: !!document.querySelector('meta[name="viewport"]'),
      title: document.title.length
    }));
    rec("T06", "FR-01", "automated", "Charset UTF-8, viewport, non-empty title", "UTF-8 & viewport & title>0",
      `${meta.charset} & vp=${meta.viewport} & len=${meta.title}`, meta.charset === "UTF-8" && meta.viewport && meta.title > 0);

    // T07 every img has alt (NFR-03)
    const imgs = await page.$$eval("img", els => els.map(e => ({ src: e.getAttribute("src"), alt: e.getAttribute("alt") })));
    const allAlt = imgs.every(i => i.alt !== null && i.alt.trim().length > 0);
    rec("T07", "NFR-03", "automated", "Every <img> has non-empty alt", "all imgs have alt",
      `${imgs.length} imgs, allAlt=${allAlt}`, allAlt);

    // T08 no http:// assets or links (NFR-02)
    const insecure = await page.$$eval("[src],[href]", els => els
      .map(e => e.getAttribute("src") || e.getAttribute("href"))
      .filter(v => v && v.indexOf("http://") === 0));
    rec("T08", "NFR-02", "automated", "No http:// (insecure) assets or links", "none",
      insecure.length ? insecure.join(" ") : "none", insecure.length === 0);

    // T09 projects: >=5 cards each with https href (AC-02a)
    const cards = await page.$$eval("#projects .card", els => els.map(e => e.getAttribute("href")));
    const okCards = cards.length >= 5 && cards.every(h => /^https:\/\//.test(h));
    rec("T09", "AC-02a", "automated", "At least 5 project cards each with HTTPS link", ">=5 & all https",
      `${cards.length} cards`, okCards);

    // T10 contact has email + github, no tel/phone (AC-04a)
    const contact = await page.evaluate(() => {
      const root = document.querySelector('[data-section="contact"]');
      const hrefs = [...root.querySelectorAll("a")].map(a => a.getAttribute("href"));
      return {
        email: hrefs.some(h => h && h.startsWith("mailto:")),
        github: hrefs.some(h => h && h.includes("github.com")),
        tel: hrefs.some(h => h && h.startsWith("tel:")),
        text: root.textContent
      };
    });
    const phoneLike = /\+?\d[\d ()-]{8,}\d/.test(contact.text);
    rec("T10", "AC-04a", "automated", "Contact has email + GitHub, no phone/address", "email & github & no phone",
      `email=${contact.email} github=${contact.github} tel=${contact.tel} phoneLike=${phoneLike}`,
      contact.email && contact.github && !contact.tel && !phoneLike);

    // T11 language buttons have accessible names (AC-06a)
    const names = await page.$$eval('[data-testid^="lang-"]', els => els.map(e => (e.getAttribute("aria-label") || e.textContent).trim()));
    rec("T11", "AC-06a", "automated", "Language buttons have accessible names", "all non-empty",
      names.join(","), names.every(n => n.length > 0));

    // T12 education shows KBTU + Information Systems + student id (AC-07a) — check across languages
    const eduOk = await page.evaluate(() => {
      const t = document.querySelector('[data-section="education"]').textContent;
      return /20B030905/.test(t);
    });
    // switch en to confirm specialty wording too
    await page.click('[data-testid="lang-en"]');
    const eduEn = await page.evaluate(() => document.querySelector('[data-section="education"]').textContent);
    await page.click('[data-testid="lang-ru"]');
    rec("T12", "AC-07a", "automated", "Education shows KBTU, Information Systems, student id", "id + KBTU + spec",
      `id=${eduOk} KBTU=${/KBTU/.test(eduEn)} IS=${/Information Systems/.test(eduEn)}`,
      eduOk && /KBTU/.test(eduEn) && /Information Systems/.test(eduEn));

    // T24 i18n dictionaries have identical key sets (NFR-05)
    const parity = await page.evaluate(() => {
      const L = window.I18N, ks = o => Object.keys(o).sort();
      const kk = ks(L.kk), ru = ks(L.ru), en = ks(L.en);
      const same = kk.length === ru.length && ru.length === en.length && kk.every((k, i) => k === ru[i] && k === en[i]);
      return { same, kk: kk.length, ru: ru.length, en: en.length };
    });
    rec("T24", "NFR-05", "automated", "i18n dictionaries have identical key sets", "kk=ru=en keys",
      `kk=${parity.kk} ru=${parity.ru} en=${parity.en} same=${parity.same}`, parity.same);

    // T25 every data-i18n/-attr key used in the DOM exists in all 3 languages (FR-01)
    const missing = await page.evaluate(() => {
      const L = window.I18N, miss = [];
      document.querySelectorAll("[data-i18n]").forEach(n => {
        const k = n.getAttribute("data-i18n");
        ["kk", "ru", "en"].forEach(c => { if (L[c][k] == null) miss.push(c + ":" + k); });
      });
      document.querySelectorAll("[data-i18n-attr]").forEach(n => {
        n.getAttribute("data-i18n-attr").split(",").forEach(p => {
          const parts = p.split(":"); if (parts[1]) { const key = parts[1].trim(); ["kk", "ru", "en"].forEach(c => { if (L[c][key] == null) miss.push(c + ":" + key); }); }
        });
      });
      return miss;
    });
    rec("T25", "FR-01", "automated", "Every DOM i18n key exists in all 3 languages", "none missing",
      missing.length ? missing.join(",") : "none", missing.length === 0);

    // T23 invalid stored language falls back to default ru (FR-03)
    await page.evaluate(() => { try { localStorage.setItem("lang", "zz"); } catch (e) {} });
    await page.reload({ waitUntil: "networkidle0" });
    const fb = await page.evaluate(() => document.documentElement.lang);
    rec("T23", "FR-03", "automated", "Invalid stored language falls back to ru", "ru", fb, fb === "ru");

    // T13 reduced-motion disables animation (AC-08a)
    await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
    await page.reload({ waitUntil: "networkidle0" });
    const rm = await page.evaluate(() => {
      const el = document.querySelector(".reveal");
      const s = getComputedStyle(el);
      return { opacity: s.opacity, anim: s.animationName };
    });
    // robust: under reduce, the animation must be disabled (name none) AND content visible
    rec("T13", "AC-08a", "automated", "Reduced-motion disables animation, content visible", "animationName=none & opacity=1",
      `anim=${rm.anim} opacity=${rm.opacity}`, rm.anim === "none" && parseFloat(rm.opacity) === 1);
    await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "no-preference" }]);

    // ---- MOBILE 375 ----
    await page.setViewport({ width: 375, height: 812, deviceScaleFactor: 2 });
    await page.goto(base + "/index.html", { waitUntil: "networkidle0" });

    // T14 no horizontal scroll at 375 (AC-03a)
    const scroll = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth }));
    rec("T14", "AC-03a", "automated", "No horizontal scroll at 375px", "scrollWidth<=innerWidth+1",
      `sw=${scroll.sw} iw=${scroll.iw}`, scroll.sw <= scroll.iw + 1);

    // T26 no element's right edge exceeds the viewport at 375px (true overflow, not masked by overflow-x) (NFR-01)
    const ov = await page.evaluate(() => {
      const vw = document.documentElement.clientWidth; let maxRight = 0, worst = "";
      document.querySelectorAll("body *").forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.width > 0 && r.height > 0 && r.right > maxRight) { maxRight = r.right; worst = el.tagName.toLowerCase() + (el.className ? "." + String(el.className).split(" ")[0] : ""); }
      });
      return { vw, maxRight: Math.round(maxRight), worst };
    });
    rec("T26", "NFR-01", "automated", "No element overflows the viewport at 375px", "maxRight<=vw+1",
      `vw=${ov.vw} maxRight=${ov.maxRight} worst=${ov.worst}`, ov.maxRight <= ov.vw + 1);

    // T15 mobile menu toggle works (FR-09)
    const menuBefore = await page.$eval("#primary-nav", n => n.classList.contains("open"));
    await page.click('[data-testid="menu"]');
    const menuAfter = await page.$eval("#primary-nav", n => n.classList.contains("open"));
    rec("T15", "FR-09", "automated", "Mobile menu toggle opens nav", "closed->open",
      `${menuBefore}->${menuAfter}`, menuBefore === false && menuAfter === true);

    await page.screenshot({ path: path.join(EVID, "mobile-375-home.png"), fullPage: true });

    // ---- PRIVACY page ----
    await page.setViewport({ width: 1280, height: 900 });
    await page.goto(base + "/privacy.html", { waitUntil: "networkidle0" });

    // T16 privacy section + lang buttons present (FR-05/FR-02)
    const priv = await page.evaluate(() => ({
      section: !!document.querySelector('[data-section="privacy"]'),
      langs: document.querySelectorAll('[data-testid^="lang-"]').length
    }));
    rec("T16", "FR-05", "automated", "Privacy page has privacy section + language buttons", "section & 3 langs",
      `section=${priv.section} langs=${priv.langs}`, priv.section && priv.langs === 3);

    // T17 privacy states only language stored / no tracking (AC-05a)
    await page.click('[data-testid="lang-en"]');
    const privText = await page.evaluate(() => document.querySelector('[data-section="privacy"]').textContent.toLowerCase());
    const privOk = privText.includes("language") && (privText.includes("no cookies") || privText.includes("no tracking") || privText.includes("localstorage"));
    rec("T17", "AC-05a", "automated", "Privacy page states only language stored, no tracking", "mentions language + no tracking/cookies",
      `ok=${privOk}`, privOk);

    // T18 no broken internal links across both pages (FR-10)
    const broken = [];
    for (const url of ["/index.html", "/privacy.html"]) {
      await page.goto(base + url, { waitUntil: "networkidle0" });
      const links = await page.$$eval("[href],[src]", els => els.map(e => e.getAttribute("href") || e.getAttribute("src")));
      for (const l of links) {
        if (!l || l.startsWith("http") || l.startsWith("mailto:") || l.startsWith("tel:")) continue;
        if (l.startsWith("#")) {
          const id = l.slice(1);
          const found = await page.evaluate(i => !!document.getElementById(i), id);
          if (!found) broken.push(url + " " + l);
        } else {
          const target = l.split("#")[0];
          if (TARGET) {
            const abs = new URL(target, base + url).href;
            const st = await page.evaluate(async (u) => { try { const r = await fetch(u, { method: "GET" }); return r.status; } catch (e) { return 0; } }, abs);
            if (st !== 200) broken.push(url + " " + l + " (" + st + ")");
          } else {
            const fp = path.join(ROOT, target);
            if (!fs.existsSync(fp)) broken.push(url + " " + l);
          }
        }
      }
    }
    rec("T18", "FR-10", "automated", "No broken internal links/assets", "none", broken.length ? broken.join("; ") : "none", broken.length === 0);

    // final desktop screenshot (ru)
    await page.goto(base + "/index.html", { waitUntil: "networkidle0" });
    await page.screenshot({ path: path.join(EVID, "desktop-home.png"), fullPage: true });

    // kk screenshot
    await page.click('[data-testid="lang-kk"]');
    await page.screenshot({ path: path.join(EVID, "desktop-home-kk.png"), fullPage: true });

  } finally {
    await browser.close();
    if (srv) srv.close();
  }

  const pass = results.filter(r => r.result === "PASS").length;
  const fail = results.filter(r => r.result === "FAIL").length;
  console.log(JSON.stringify({ summary: { total: results.length, pass, fail }, results }, null, 2));
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error("HARNESS ERROR:", e); process.exit(2); });
