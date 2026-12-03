#!/usr/bin/env node
/**
 * Records the Cascade split-screen demo (intro slides + live flow) (?demo=1) with Playwright.
 * Requires: Anvil + deployed lending/vault, `npm run dev`, `npx playwright install chromium`, ffmpeg.
 *
 *   node scripts/record-demo.mjs /tmp/cascade-demo/out.mp4
 *
 * Portfolio demo tooling only — not part of the production dApp.
 */
import { chromium } from "@playwright/test";
import { execFileSync } from "node:child_process";
import { mkdirSync, readdirSync, rmSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const OUT = process.argv[2] ?? "/tmp/cascade-demo/cascade-full-demo-en.mp4";
const BASE = process.env.DEMO_URL ?? "http://127.0.0.1:3000/?demo=1";
const SHOTS = process.env.DEMO_SHOTS ?? "";
const VIEWPORT = { width: 1440, height: 900 };
const BORROWER = "0x70997970C51812dc3A010C7d01b50e0d17dc79C8";

const workDir = mkdtempSync(join(tmpdir(), "cascade-rec-"));
if (SHOTS) mkdirSync(SHOTS, { recursive: true });

const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({
  viewport: VIEWPORT,
  recordVideo: { dir: workDir, size: VIEWPORT },
});
const page = await context.newPage();

await page.addInitScript(() => {
  const install = () => {
    if (document.getElementById("rec-cursor")) return;
    const dot = document.createElement("div");
    dot.id = "rec-cursor";
    dot.style.cssText =
      "position:fixed;left:0;top:0;width:22px;height:22px;margin:-11px 0 0 -11px;border-radius:50%;" +
      "background:rgba(255,214,10,.85);border:2px solid #7a5a00;box-shadow:0 0 0 3px rgba(255,214,10,.35);" +
      "z-index:2147483647;pointer-events:none;transition:transform 80ms ease;";
    document.documentElement.appendChild(dot);
    window.addEventListener(
      "mousemove",
      (e) => {
        dot.style.left = `${e.clientX}px`;
        dot.style.top = `${e.clientY}px`;
      },
      true,
    );
    window.addEventListener(
      "mousedown",
      () => (dot.style.transform = "scale(0.7)"),
      true,
    );
    window.addEventListener("mouseup", () => (dot.style.transform = "scale(1)"), true);
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", install);
  else install();
});

const startedAt = Date.now();
let pointer = { x: 700, y: 450 };

async function glide(x, y) {
  await page.mouse.move(x, y, { steps: 4 });
  pointer = { x, y };
}

async function center(locator) {
  await locator.scrollIntoViewIfNeeded();
  await page.waitForTimeout(120);
  const box = await locator.boundingBox();
  if (!box) throw new Error("no bounding box for target");
  return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
}

async function click(locator) {
  const { x, y } = await center(locator);
  await glide(x, y);
  await page.waitForTimeout(60);
  await page.mouse.down();
  await page.mouse.up();
}

async function type(locator, text, delay = 70) {
  await click(locator);
  await page.keyboard.type(text, { delay });
}

async function settleTx() {
  await page.waitForTimeout(350);
  await page.waitForFunction(
    () => !Array.from(document.querySelectorAll("button")).some((b) => /Confirm in wallet/.test(b.textContent ?? "")),
    undefined,
    { timeout: 30_000 },
  );
  await page.waitForTimeout(300);
}

async function wander(ms) {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    const dx = (Math.random() - 0.5) * 520;
    const dy = (Math.random() - 0.5) * 300;
    await glide(
      Math.min(980, Math.max(120, pointer.x + dx)),
      Math.min(640, Math.max(120, pointer.y + dy)),
    );
    await page.waitForTimeout(260);
  }
}

async function shot(name) {
  if (SHOTS) await page.screenshot({ path: join(SHOTS, `${name}.png`) });
}

async function countdownThenNext() {
  for (const n of [3, 2, 1]) {
    await page.evaluate((value) => window.dispatchEvent(new CustomEvent("demo:countdown", { detail: value })), n);
    await wander(1_000);
  }
  await next();
}

async function next() {
  await click(page.locator(".demo-popup").getByRole("button", { name: "Next", exact: true }));
  await page.waitForTimeout(900);
}

const actions = page.locator(".actions-panel");
const vault = page.locator(".vault-panel");

await page.goto(BASE, { waitUntil: "networkidle" });
await page.getByRole("button", { name: "Anvil account" }).waitFor();
await page.locator(".demo-script").waitFor();
await page.waitForTimeout(800);
const readyOffsetSec = (Date.now() - startedAt) / 1000 - 0.3;
await page.locator(".demo-slide").waitFor();

// Intro slides (main area) while the English script column follows along.
const SLIDE_DWELL_MS = [9_000, 10_000, 14_000, 12_000, 9_000, 7_000];
for (const [i, dwell] of SLIDE_DWELL_MS.entries()) {
  await shot(`01-slide-${i + 1}-start`);
  await wander((dwell - 3_000) / 2);
  await shot(`01-slide-${i + 1}-end`);
  await wander((dwell - 3_000) / 2);
  await countdownThenNext();
}

// 1 connect

await click(page.getByRole("button", { name: "Anvil account" }));
await page.getByText(/0xf39F/).first().waitFor();
await shot("02-connected");
await wander(1_000);
await countdownThenNext();

// 3 mint
await click(actions.getByRole("button", { name: /Mint 100k DAI/ }));
await settleTx();
await click(actions.getByRole("button", { name: /Mint 10 WETH/ }));
await settleTx();
await shot("03-minted");
await wander(1_000);
await countdownThenNext();

// 4 supply
await type(actions.getByLabel("Supply liquidity", { exact: true }), "5000");
await shot("04-supply-typed");
await click(actions.getByRole("button", { name: "Supply", exact: true }));
await settleTx();
await shot("04-supplied");
await wander(2_000);
await countdownThenNext();

// 5 collateral
await click(actions.getByRole("tab", { name: "Collateral" }));
await type(actions.getByLabel("Deposit collateral", { exact: true }), "1");
await shot("05-collateral-typed");
await click(actions.getByRole("button", { name: "Deposit", exact: true }));
await settleTx();
await wander(4_000);
await countdownThenNext();

// 6 borrow
await click(actions.getByRole("tab", { name: "Borrow / repay" }));
await type(actions.getByLabel("Borrow", { exact: true }), "500");
await shot("06-borrow-typed");
await click(actions.getByRole("button", { name: "Borrow", exact: true }));
await settleTx();
await wander(2_000);
await countdownThenNext();

// 7 health factor
await shot("07-health");
await wander(4_000);
await countdownThenNext();

// 8 liquidate (filled, not submitted)
await type(page.locator("#borrower"), BORROWER, 25);
await type(page.locator("#debt-cover"), "10");
await shot("08-liquidate-filled");
await wander(3_000);
await countdownThenNext();

// 9 vault
await click(vault.getByRole("button", { name: /Mint 100k vault/ }));
await settleTx();
await type(vault.getByLabel("Deposit assets", { exact: true }), "100");
await shot("09-vault-typed");
await click(vault.getByRole("button", { name: "Deposit", exact: true }));
await settleTx();
await shot("09-vault-deposited");
await wander(2_000);
await countdownThenNext();

// 10 summary
await shot("10-summary");
await wander(12_000);

await context.close();
const video = readdirSync(workDir).find((f) => f.endsWith(".webm"));
mkdirSync(join(OUT, ".."), { recursive: true });
execFileSync("ffmpeg", [
  "-y",
  "-ss",
  readyOffsetSec.toFixed(2),
  "-i",
  join(workDir, video),
  "-c:v",
  "libx264",
  "-preset",
  "medium",
  "-crf",
  "23",
  "-pix_fmt",
  "yuv420p",
  "-movflags",
  "+faststart",
  "-an",
  OUT,
]);
rmSync(workDir, { recursive: true, force: true });
await browser.close();
console.log("saved", OUT);
