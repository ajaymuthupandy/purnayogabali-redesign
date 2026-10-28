// QA gate for the single-page site (stands in for the a-eweb check-site.mjs, which is not installed).
// Usage: node scripts/qa.mjs http://localhost:3100 [--viewports 1440x900,1280x720,390x844] [--out qa]
import { createRequire } from "node:module";
import { mkdir, writeFile, readFile, readdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import os from "node:os";

const args = process.argv.slice(2);
const url = args.find((a) => !a.startsWith("--")) ?? "http://localhost:3100";
const opt = (k, d) => {
  const i = args.indexOf(`--${k}`);
  return i >= 0 ? args[i + 1] : d;
};
const viewports = opt("viewports", "1440x900,1280x720,390x844").split(",").map((v) => v.split("x").map(Number));
const OUT = path.resolve(opt("out", "qa"));
const SHOTS = path.join(OUT, "shots");
const profile = JSON.parse(await readFile(opt("profile", "a-eweb.profile.json"), "utf8").catch(() => "{}"));
const originalDomain = profile.originalDomain ?? "purnayogabali.com";
const maxSideMargin = profile.layout?.maxSideMarginPx ?? 64;
const maxFooterVh = profile.layout?.maxFooterVh ?? 0.4;
const maxFamilies = profile.fonts?.maxFamilies ?? 1;
const navMin = profile.header?.navMinPx ?? 16;

function loadPlaywright() {
  const roots = [
    path.resolve("package.json"),
    path.join(process.env.APPDATA ?? path.join(os.homedir(), "AppData/Roaming"), "npm/node_modules/@playwright/cli/package.json"),
    path.join(process.env.APPDATA ?? path.join(os.homedir(), "AppData/Roaming"), "npm/node_modules/package.json"),
  ];
  for (const r of roots) {
    try {
      return createRequire(r)("playwright");
    } catch {}
  }
  throw new Error("Playwright not found. Run: npm i -g @playwright/cli");
}
const { chromium } = loadPlaywright();

const results = [];
const add = (status, check, vp, detail) => results.push({ status, check, viewport: vp, detail });

await mkdir(SHOTS, { recursive: true });
async function launch() {
  try {
    return await chromium.launch();
  } catch (err) {
    // Fall back to the newest browser already in the Playwright cache.
    const cache = path.join(process.env.LOCALAPPDATA ?? path.join(os.homedir(), "AppData/Local"), "ms-playwright");
    const dirs = (await readdir(cache).catch(() => [])).filter((d) => /^chromium(_headless_shell)?-\d+$/.test(d));
    dirs.sort((a, b) => Number(b.split("-").pop()) - Number(a.split("-").pop()));
    for (const d of dirs) {
      for (const exe of ["chrome-headless-shell-win64/chrome-headless-shell.exe", "chrome-win64/chrome.exe", "chrome-win/chrome.exe"]) {
        const p = path.join(cache, d, exe);
        if (existsSync(p)) return chromium.launch({ executablePath: p });
      }
    }
    throw err;
  }
}
const browser = await launch();

for (const [w, h] of viewports) {
  const vp = `${w}x${h}`;
  const desktop = w >= 1024 && h >= 640;
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  const errors = [];
  page.on("console", (m) => m.type() === "error" && errors.push(`console: ${m.text()}`));
  page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
  page.on("requestfailed", (r) => errors.push(`requestfailed: ${r.url()} ${r.failure()?.errorText}`));
  page.on("response", (r) => r.status() >= 400 && errors.push(`HTTP ${r.status()}: ${r.url()}`));

  await page.goto(url, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(1200);

  // Scroll through the page so lazy images load and reveals fire.
  await page.evaluate(async () => {
    const step = Math.round(innerHeight * 0.6);
    for (let y = 0; y <= document.documentElement.scrollHeight; y += step) {
      window.scrollTo({ top: y, behavior: "instant" });
      await new Promise((r) => setTimeout(r, 160));
    }
    window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" });
    await new Promise((r) => setTimeout(r, 700));
  });
  await page.waitForLoadState("networkidle");
  await page.screenshot({ path: path.join(SHOTS, `bottom-${vp}.png`) });

  // Footer fit + what is on top at the bottom of the page.
  const bottom = await page.evaluate(() => {
    const sections = [...document.querySelectorAll("main > section")];
    const last = sections.at(-1);
    const footer = document.querySelector("footer");
    const lr = last.getBoundingClientRect();
    const fr = footer.getBoundingClientRect();
    const stray = [];
    for (const [el, r] of [[last, lr], [footer, fr]]) {
      for (let i = 1; i < 5; i++)
        for (let j = 1; j < 4; j++) {
          const x = r.left + (r.width * i) / 5;
          const y = Math.max(0, r.top) + ((Math.min(r.bottom, innerHeight) - Math.max(0, r.top)) * j) / 4;
          const hit = document.elementFromPoint(x, y);
          if (hit && !el.contains(hit)) stray.push(`${el.id || el.tagName} @${Math.round(x)},${Math.round(y)} shows ${hit.tagName}.${hit.className?.toString().slice(0, 40)}`);
        }
    }
    return { lastTop: lr.top, footerBottom: fr.bottom, footerH: fr.height, vh: innerHeight, stray };
  });
  if (desktop) {
    const ok = bottom.lastTop >= -1 && bottom.lastTop <= 2 && Math.abs(bottom.footerBottom - bottom.vh) <= 2;
    add(ok ? "PASS" : "FAIL", "footer-fit", vp, `last section top ${bottom.lastTop.toFixed(1)}px, footer bottom ${bottom.footerBottom.toFixed(1)} / ${bottom.vh}`);
  }
  add(bottom.footerH / bottom.vh <= maxFooterVh ? "PASS" : "FAIL", "footer-height", vp, `${Math.round(bottom.footerH)}px = ${((bottom.footerH / bottom.vh) * 100).toFixed(0)}% of screen`);
  add(bottom.stray.length ? "FAIL" : "PASS", "covered", vp, bottom.stray.slice(0, 5).join(" | ") || "nothing foreign on top");

  // Layout measurements.
  const m = await page.evaluate(
    async ({ originalDomain }) => {
      const out = {};
      const de = document.documentElement;
      out.overflowX = de.scrollWidth - innerWidth;
      const header = document.querySelector("header");
      const sections = [...document.querySelectorAll("main > section")];
      const footer = document.querySelector("footer");
      const abs = (el) => {
        const r = el.getBoundingClientRect();
        return { top: r.top + scrollY, bottom: r.bottom + scrollY, left: r.left, right: r.right, height: r.height };
      };
      const chain = [header, ...sections, footer].map((el) => ({ id: el.id || el.tagName.toLowerCase(), ...abs(el) }));
      out.chain = chain;
      out.headerPos = getComputedStyle(header).position;
      out.headerH = header.getBoundingClientRect().height;

      // Content cut off inside tiles or sections.
      const cut = [];
      const textish = (el) => [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) || ["BUTTON", "INPUT", "A"].includes(el.tagName);
      for (const box of document.querySelectorAll("main > section, main .tile")) {
        const br = box.getBoundingClientRect();
        for (const el of box.querySelectorAll("*")) {
          if (!textish(el) || el.closest(".sr-only") || el.closest("[role=dialog]")) continue;
          // Items of a horizontal scroller run past their frame on purpose; the frame clips them.
          const scroller = el.closest("[data-scroller]");
          if (scroller && box.contains(scroller)) continue;
          const r = el.getBoundingClientRect();
          if (!r.width || !r.height) continue;
          if (r.bottom > br.bottom + 1.5 || r.top < br.top - 1.5 || r.right > br.right + 1.5 || r.left < br.left - 1.5) {
            const owner = box.id || box.closest("section")?.id;
            cut.push(`${owner}: "${el.textContent.trim().slice(0, 40)}" (${Math.round(r.bottom - br.bottom)}px below)`);
          }
        }
      }
      out.cut = [...new Set(cut)];

      // Side margin: the left-most visible content in each section.
      out.margins = sections.map((s) => {
        const lefts = [...s.querySelectorAll("*")]
          .filter((el) => !el.closest(".sr-only") && !el.closest("[data-scroller]"))
          .map((el) => el.getBoundingClientRect())
          .filter((r) => r.width > 0 && r.height > 0)
          .map((r) => r.left);
        return lefts.length ? Math.round(Math.min(...lefts)) : null;
      });

      // Fonts in visible text.
      const fams = new Map();
      for (const el of document.querySelectorAll("body *")) {
        if (!textish(el) || el.closest(".sr-only")) continue;
        const r = el.getBoundingClientRect();
        if (!r.width) continue;
        const fam = getComputedStyle(el).fontFamily.split(",")[0].replace(/["']/g, "").trim();
        fams.set(fam, (fams.get(fam) ?? 0) + 1);
      }
      out.fonts = Object.fromEntries(fams);

      // Nav sizes.
      const navSize = (sel) => [...document.querySelectorAll(sel)].filter((a) => a.getBoundingClientRect().width).map((a) => parseFloat(getComputedStyle(a).fontSize));
      out.headerNav = navSize('header nav[aria-label="Main"] a');
      out.footerNav = navSize("footer nav a");
      out.navAnchors = [...document.querySelectorAll('header nav a[href^="#"], footer nav a[href^="#"]')].map((a) => a.getAttribute("href"));
      out.missingAnchors = out.navAnchors.filter((h) => !document.querySelector(h));

      // Labels the brief bans.
      const labels = { eyebrow: [], tagline: [], number: [] };
      for (const el of document.querySelectorAll("body *")) {
        if (!textish(el) || el.closest(".sr-only")) continue;
        const t = el.textContent.trim();
        const cs = getComputedStyle(el);
        if (t.length < 40 && (cs.textTransform === "uppercase" || parseFloat(cs.letterSpacing) >= 1)) {
          const next = el.nextElementSibling;
          if (next && /^H[1-3]$/.test(next.tagName)) labels.eyebrow.push(t);
        }
        if (/ · /.test(t) && t.length < 80) labels.tagline.push(t);
        if (/^\s*0\d(\s*\/\s*0?\d+)?\s*$/.test(t)) labels.number.push(t);
      }
      for (const hd of document.querySelectorAll("h1,h2,h3")) {
        const prev = hd.previousElementSibling;
        if (!prev) continue;
        const pt = prev.textContent.trim();
        const ps = parseFloat(getComputedStyle(prev).fontSize);
        const hs = parseFloat(getComputedStyle(hd).fontSize);
        if (pt && pt.length < 40 && ps < hs * 0.6 && !prev.querySelector("img,svg,button")) labels.eyebrow.push(`${pt} -> ${hd.textContent.trim().slice(0, 30)}`);
      }
      out.labels = labels;

      out.videoControls = document.querySelectorAll("video[controls]").length;
      out.originalLinks = [...document.querySelectorAll("a[href]")]
        .map((a) => a.getAttribute("href"))
        .filter((h) => h.includes(originalDomain) && !h.startsWith("mailto:"));

      // Images.
      const imgs = [...document.querySelectorAll("img")].filter((i) => !i.closest("[role=dialog]"));
      out.broken = imgs.filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.currentSrc || i.src);
      out.blurry = [];
      // naturalWidth is density-corrected for srcset images, so load the chosen file on its own to get real pixels.
      const realSize = (src) =>
        new Promise((res) => {
          const probe = new Image();
          probe.onload = () => res([probe.naturalWidth, probe.naturalHeight]);
          probe.onerror = () => res([0, 0]);
          probe.src = src;
        });
      for (const i of imgs) {
        const r = i.getBoundingClientRect();
        if (r.width < 200 || !i.naturalWidth) continue;
        const [nw, nh] = await realSize(i.currentSrc || i.src);
        if (!nw) continue;
        const fit = getComputedStyle(i).objectFit;
        const sx = r.width / nw;
        const sy = r.height / nh;
        const scale = fit === "contain" ? Math.min(sx, sy) : fit === "cover" ? Math.max(sx, sy) : sx;
        // next/image picks a srcset entry; compare against the original file through its url param.
        const src = decodeURIComponent((i.currentSrc.match(/url=([^&]+)/) || [])[1] || i.currentSrc);
        if (scale > 1.25) out.blurry.push(`${src.split("/").pop()} shown ${Math.round(r.width)}x${Math.round(r.height)} from ${nw}x${nh}`);
      }

      // Anything still invisible after scrolling past it.
      const hidden = [];
      for (const el of document.querySelectorAll("main *")) {
        if (!(textish(el) || el.tagName === "IMG") || el.closest(".sr-only") || el.closest("[role=dialog]")) continue;
        const r = el.getBoundingClientRect();
        if (!r.width || !r.height) continue;
        let o = 1;
        for (let n = el; n && n !== document.body; n = n.parentElement) o *= parseFloat(getComputedStyle(n).opacity);
        if (o >= 0.05) continue;
        // Inactive crossfade slides sit under a visible sibling: not a defect.
        let hider = el;
        while (hider && parseFloat(getComputedStyle(hider).opacity) >= 0.05) hider = hider.parentElement;
        const sibs = hider?.parentElement ? [...hider.parentElement.children] : [];
        if (sibs.some((s) => s !== hider && parseFloat(getComputedStyle(s).opacity) > 0.5 && Math.abs(s.getBoundingClientRect().top - hider.getBoundingClientRect().top) < 4)) continue;
        hidden.push((el.textContent.trim() || el.getAttribute("alt") || el.tagName).slice(0, 40));
      }
      out.hidden = hidden;
      out.cursor = getComputedStyle(document.body).cursor;
      return out;
    },
    { originalDomain },
  );

  add(m.overflowX > 1 ? "FAIL" : "PASS", "overflow-x", vp, `${m.overflowX}px wider than screen`);
  for (let i = 1; i < m.chain.length; i++) {
    const a = m.chain[i - 1];
    const b = m.chain[i];
    const d = b.top - a.bottom;
    if (d < -2) add("FAIL", "section-overlap", vp, `${b.id} starts ${-d.toFixed(1)}px inside ${a.id}`);
    else if (d > 2) add("FAIL", "section-gap", vp, `${d.toFixed(1)}px of bare page between ${a.id} and ${b.id}`);
  }
  add("PASS", "section-chain", vp, m.chain.map((c) => `${c.id}:${Math.round(c.height)}`).join(" "));
  if (desktop) {
    const secs = m.chain.slice(1, -1);
    const footerH = m.chain.at(-1).height;
    for (const [i, s] of secs.entries()) {
      const allowed = i === 0 ? h - m.headerH : i === secs.length - 1 ? h - footerH : h;
      const ok = Math.abs(s.height - allowed) <= 2;
      add(ok ? "PASS" : "FAIL", "section-height", vp, `${s.id} ${Math.round(s.height)}px (screen slot ${Math.round(allowed)}px)`);
    }
  }
  add(m.cut.length ? "FAIL" : "PASS", "content-overflow", vp, m.cut.slice(0, 8).join(" | ") || "all text inside its tile");
  if (w >= 1440) {
    const worst = Math.max(...m.margins.filter((x) => x !== null));
    add(worst <= maxSideMargin ? "PASS" : "FAIL", "side-margin", vp, `largest left edge ${worst}px`);
  }
  const fams = Object.keys(m.fonts);
  add(fams.length <= maxFamilies ? "PASS" : "FAIL", "font-families", vp, JSON.stringify(m.fonts));
  if (desktop) {
    const hs = [...new Set(m.headerNav)];
    const fs = [...new Set(m.footerNav)];
    const ok = hs.length === 1 && fs.length === 1 && Math.abs(hs[0] - fs[0]) <= 1 && hs[0] >= navMin;
    add(ok ? "PASS" : "FAIL", "nav-font", vp, `header ${hs.join("/")}px, footer ${fs.join("/")}px`);
  }
  add(["fixed", "sticky"].includes(m.headerPos) ? "FAIL" : "PASS", "header-behaviour", vp, `header position: ${m.headerPos} (profile: non-sticky)`);
  add(m.missingAnchors.length ? "FAIL" : "PASS", "nav-anchor-missing", vp, m.missingAnchors.join(", ") || `${m.navAnchors.length} anchors resolve`);
  add(m.labels.eyebrow.length ? "FAIL" : "PASS", "eyebrow", vp, m.labels.eyebrow.slice(0, 5).join(" | ") || "none");
  add(m.labels.tagline.length ? "REVIEW" : "PASS", "tagline-label", vp, m.labels.tagline.slice(0, 5).join(" | ") || "none");
  add(m.labels.number.length ? "FAIL" : "PASS", "number-label", vp, m.labels.number.join(" | ") || "none");
  add(m.videoControls ? "FAIL" : "PASS", "video-controls", vp, `${m.videoControls} videos with controls`);
  add(m.originalLinks.length ? "FAIL" : "PASS", "original-site-link", vp, m.originalLinks.join(", ") || "none");
  add(m.broken.length ? "FAIL" : "PASS", "image-broken", vp, m.broken.join(", ") || "none");
  add(m.blurry.length ? "FAIL" : "PASS", "image-blurry", vp, m.blurry.slice(0, 6).join(" | ") || "none");
  add(m.hidden.length ? "FAIL" : "PASS", "hidden-content", vp, m.hidden.slice(0, 6).join(" | ") || "none");
  add(m.cursor === "none" ? "FAIL" : "PASS", "cursor-effect", vp, `body cursor: ${m.cursor}`);

  // One screenshot per section, and what is on top inside it.
  const ids = m.chain.slice(1, -1).map((c) => c.id);
  for (const id of ids) {
    const stray = await page.evaluate(async (id) => {
      const s = document.getElementById(id);
      window.scrollTo({ top: s.getBoundingClientRect().top + scrollY, behavior: "instant" });
      await new Promise((r) => setTimeout(r, 500));
      const r = s.getBoundingClientRect();
      const bad = [];
      for (let i = 1; i < 6; i++)
        for (let j = 1; j < 6; j++) {
          const x = r.left + (r.width * i) / 6;
          const y = Math.max(0, r.top) + ((Math.min(r.bottom, innerHeight) - Math.max(0, r.top)) * j) / 6;
          const hit = document.elementFromPoint(x, y);
          if (hit && !s.contains(hit)) bad.push(`${hit.tagName}.${hit.className?.toString().slice(0, 30)}`);
        }
      return bad;
    }, id);
    if (stray.length) add("FAIL", "covered", vp, `#${id}: ${[...new Set(stray)].join(", ")}`);
    await page.screenshot({ path: path.join(SHOTS, `section-${id}-${vp}.png`) });
  }

  // Menu landing: click each header link from the top and measure where the target lands.
  if (desktop) {
    const hrefs = await page.$$eval('header nav[aria-label="Main"] a', (as) => as.map((a) => a.getAttribute("href")));
    for (const href of hrefs) {
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
      await page.waitForTimeout(150);
      await page.click(`header nav[aria-label="Main"] a[href="${href}"]`);
      await page.waitForFunction(
        () =>
          new Promise((res) => {
            let last = scrollY;
            let still = 0;
            const t = setInterval(() => {
              if (Math.abs(scrollY - last) < 0.5) still++;
              else still = 0;
              last = scrollY;
              if (still >= 6) {
                clearInterval(t);
                res(true);
              }
            }, 60);
          }),
        null,
        { timeout: 8000 },
      );
      const land = await page.evaluate((href) => {
        const t = document.querySelector(href);
        const r = t.getBoundingClientRect();
        const prev = t.previousElementSibling?.getBoundingClientRect();
        const next = (t.nextElementSibling ?? document.querySelector("footer"))?.getBoundingClientRect();
        const isLast = !t.nextElementSibling;
        return { top: r.top, prevBottom: prev?.bottom ?? 0, nextTop: next?.top ?? innerHeight, vh: innerHeight, isLast };
      }, href);
      const peekPrev = land.prevBottom > 1;
      const peekNext = !land.isLast && land.nextTop < land.vh - 1;
      const ok = Math.abs(land.top) <= 6 && !peekPrev && !peekNext;
      add(ok ? "PASS" : "FAIL", "nav-landing", vp, `${href}: top ${land.top.toFixed(1)}px${peekPrev ? ", previous section visible" : ""}${peekNext ? ", next section peeks in" : ""}`);
      await page.screenshot({ path: path.join(SHOTS, `nav-${href.slice(1)}-${vp}.png`) });
    }
  }

  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(SHOTS, `top-${vp}.png`) });
  await page.screenshot({ path: path.join(SHOTS, `full-${vp}.png`), fullPage: true });
  add(errors.length ? "FAIL" : "PASS", "console-error", vp, [...new Set(errors)].slice(0, 6).join(" | ") || "none");
  await page.close();
}

await browser.close();

const count = (s) => results.filter((r) => r.status === s).length;
const md = [
  `# QA report: ${url}`,
  ``,
  `Viewports: ${viewports.map((v) => v.join("x")).join(", ")}  `,
  `**FAIL ${count("FAIL")}**, REVIEW ${count("REVIEW")}, PASS ${count("PASS")}`,
  ``,
  `| Status | Check | Viewport | Detail |`,
  `|---|---|---|---|`,
  ...results
    .sort((a, b) => ["FAIL", "REVIEW", "PASS"].indexOf(a.status) - ["FAIL", "REVIEW", "PASS"].indexOf(b.status))
    .map((r) => `| ${r.status} | ${r.check} | ${r.viewport} | ${r.detail.replace(/\|/g, "/")} |`),
].join("\n");
await writeFile(path.join(OUT, "report.md"), md);
await writeFile(path.join(OUT, "report.json"), JSON.stringify(results, null, 2));
console.log(md.split("\n").slice(0, 4).join("\n"));
for (const r of results.filter((r) => r.status !== "PASS")) console.log(`${r.status}  ${r.check}  ${r.viewport}  ${r.detail}`);
process.exit(count("FAIL") ? 1 : 0);
