import { expect, test } from "@playwright/test";

test("unauthenticated user is redirected from dashboard to login", async ({ page }) => {
  await page.goto("/dashboard");
  await page.waitForURL("**/login**");
  expect(page.url()).toContain("/login");
  expect(page.url()).toContain("callbackUrl");
});

test("404 page renders for unknown routes", async ({ page }) => {
  const response = await page.goto("/this-page-does-not-exist");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
  await expect(page.getByText("404")).toBeVisible();
});

test("health check API returns ok", async ({ request }) => {
  const response = await request.get("/api/health");
  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body.status).toBe("ok");
  expect(body.timestamp).toBeTruthy();
});

test("theme toggle switches to dark mode", async ({ page }) => {
  await page.goto("/");
  const html = page.locator("html");

  const toggleButton = page.getByRole("button", { name: /toggle theme/i });
  await expect(toggleButton).toBeVisible();

  await toggleButton.click();
  const darkOption = page.getByRole("menuitem", { name: "Dark" });
  await darkOption.click();

  await expect(html).toHaveClass(/dark/);
});
