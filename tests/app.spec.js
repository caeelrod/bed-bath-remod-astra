import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";

test.beforeEach(async ({ page }) => {
  page.on("pageerror", (e) => {
    throw e;
  });
});
const button = (p, name) => p.getByRole("button", { name, exact: true });
test("tour, finishes, saved ideas and export", async ({ page: p }) => {
  await p.goto("/");
  await button(p, "Night").click();
  await button(p, "Next room").click();
  await button(p, "Sea glass").click();
  await expect(p.locator(".hero .image-stack img").last()).toHaveAttribute(
    "src",
    /bath-light-night/,
  );
  await button(p, "Austin vanity").click();
  await p
    .getByRole("dialog")
    .getByRole("button", { name: "Save idea" })
    .first()
    .click();
  await p.keyboard.press("Escape");
  await button(p, "Expand room view").click();
  await p.keyboard.press("ArrowRight");
  await expect(p.locator(".theater h2")).toHaveText("Shower");
  await p.keyboard.press("Escape");
  await p.getByRole("link", { name: "Materials" }).click();
  await p.getByText("Flax linen").click();
  await button(p, "Save idea").filter({ hasText: "Save idea" }).click();
  await p.keyboard.press("Escape");
  await p.reload();
  await button(p, "Saved 2").click();
  await p.getByLabel("Decision notes").fill("Try samples");
  const result = p.waitForEvent("download");
  await button(p, "Download project").click();
  const file = readFileSync(await (await result).path(), "utf8");
  for (const item of [
    "Austin vanity",
    "Flax linen",
    "Try samples",
    "Sea glass",
    "$26,340",
  ])
    expect(file).toContain(item);
});
test("floor plan to budget and timeline", async ({ page: p }) => {
  await p.goto("/#plans");
  await p.getByText("Room for a tub", { exact: false }).first().click();
  await expect(p.locator(".warning")).toContainText("8.8");
  await p.getByRole("button", { name: /Open the vault/ }).click();
  const download = p.waitForEvent("download");
  await button(p, "Download plan").click();
  const svg = readFileSync(await (await download).path(), "utf8");
  expect(svg).toContain("72″ VANITY");
  await button(p, "3D view").click();
  await expect(p.locator("canvas")).toBeVisible();
  await button(p, "Reset view").click();
  await p.getByRole("link", { name: /Review/ }).click();
  await expect(p.locator("select")).toHaveValue("vault");
  await p.getByLabel("Window installation estimate").fill("1600");
  await expect(p.locator(".ledger h2")).toHaveText("$26,340");
  await p.getByLabel("Window installation paid").fill("500");
  await p.getByRole("checkbox").check();
  await p.reload();
  await expect(p.locator(".ledger h2")).toHaveText("$27,660");
  await expect(p.locator(".totals").last()).toContainText("$27,160");
  await p.getByRole("link", { name: "Timeline" }).click();
  await p.locator(".stages label").first().click();
  await p.reload();
  await expect(p.locator("progress")).toHaveAttribute("value", "1");
});
test("layouts fit phone through laptop", async ({ page: p }) => {
  for (const [width, height] of [
    [320, 640],
    [390, 844],
    [768, 1024],
    [1280, 720],
  ]) {
    await p.setViewportSize({ width, height });
    for (const name of ["tour", "plans", "materials", "budget", "timeline"]) {
      await p.goto("/#" + name);
      await p.waitForFunction(
        (n) => document.title.startsWith(n),
        name === "tour"
          ? "Room"
          : name === "plans"
            ? "Floor"
            : name[0].toUpperCase() + name.slice(1),
      );
      await p.evaluate(() => document.fonts.ready);
      expect(
        await p.evaluate(() => document.body.scrollWidth),
        name + " " + width,
      ).toBe(width);
      if (name === "tour") {
        await button(p, "Bathroom").click();
        await button(p, "Sea glass").click();
        await expect(p.locator(".hero")).toBeVisible();
        if (width === 1280)
          await expect(p.locator(".film")).toBeInViewport({ ratio: 1 });
        if (width === 390) {
          await button(p, "Navigation").click();
          await p.getByRole("link", { name: "Budget" }).click();
          await expect(p.locator(".ledger")).toBeVisible();
        }
      }
    }
  }
});
test("standalone file works without network access", async ({ page: p }) => {
  await p.context().setOffline(true);
  const missing = [];
  p.on("requestfailed", (r) => missing.push(r.url().slice(0, 80)));
  await p.setContent(readFileSync("dist/Astra.html", "utf8"));
  await expect(p.locator(".intro h1")).toContainText("Bedroom");
  await button(p, "Bathroom").click();
  await button(p, "Sea glass").click();
  await p.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map((i) => i.decode()));
  });
  await p.getByRole("link", { name: "Floor plans" }).click();
  await button(p, "3D view").click();
  await expect(p.locator("canvas")).toBeVisible();
  expect(missing).toEqual([]);
});
