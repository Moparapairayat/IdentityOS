import { expect, test } from "@playwright/test";

test("sign-in page presents the protected workspace entry point", async ({ page }) => {
  await page.goto("/sign-in");
  await expect(page.getByRole("heading", { name: "Welcome back" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Continue securely" })).toBeVisible();
});
