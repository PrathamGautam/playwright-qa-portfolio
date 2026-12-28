import { expect, test } from "@playwright/test";

test.describe("Fieldwork storefront", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("shows the collection and product count", async ({ page }) => {
    await expect(page.getByRole("heading", { name: "Keep good company." })).toBeVisible();
    await expect(page.locator(".product-card")).toHaveCount(6);
    await expect(page.getByText("6 good things")).toBeVisible();
  });

  test("filters products by search and shows a useful empty state", async ({ page }) => {
    const search = page.getByRole("searchbox", { name: "Search products" });
    await search.fill("candle");
    await expect(page.locator(".product-card")).toHaveCount(1);
    await expect(page.getByRole("heading", { name: "After Hours Candle" })).toBeVisible();
    await search.fill("not-a-real-product");
    await expect(page.locator(".product-card")).toHaveCount(0);
    await expect(page.getByText("No good things found. Try another search.")).toBeVisible();
    await expect(page.locator(".results-count")).toHaveText("0 good things");
  });

  test("sorts the collection by price", async ({ page }) => {
    await page.getByLabel("Sort by").selectOption("price-low");
    const names = await page.locator(".product-card h3").allTextContents();
    expect(names[0]).toBe("Sunday Socks");
    expect(names.at(-1)).toBe("Trail Bottle");
    await page.getByLabel("Sort by").selectOption("price-high");
    await expect(page.locator(".product-card h3").first()).toHaveText("Trail Bottle");
  });

  test("adds items, updates subtotal, and removes an item from the bag", async ({ page }) => {
    await page.getByRole("button", { name: "Add The Sunday Mug to bag" }).click();
    await page.getByRole("button", { name: "Add Sunday Socks to bag" }).click();
    await expect(page.locator(".cart-count")).toHaveText("2");
    await page.getByRole("button", { name: "Open shopping bag" }).click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await expect(page.locator(".cart-total")).toHaveText("$44.00");
    await page.getByRole("button", { name: "Remove The Sunday Mug from bag" }).click();
    await expect(page.locator(".cart-count")).toHaveText("1");
    await expect(page.locator(".cart-total")).toHaveText("$16.00");
  });

  test("does not allow checkout with an empty bag", async ({ page }) => {
    await page.getByRole("button", { name: "Open shopping bag" }).click();
    await expect(page.getByText("Your bag is taking a little breather.")).toBeVisible();
    await expect(page.getByRole("button", { name: /Continue to checkout/ })).toBeHidden();
  });

  test("validates checkout fields and completes an order", async ({ page }) => {
    await page.getByRole("button", { name: "Add The Sunday Mug to bag" }).click();
    await page.getByRole("button", { name: "Open shopping bag" }).click();
    await page.getByRole("button", { name: /Continue to checkout/ }).click();
    await expect(page.getByRole("heading", { name: "Make it yours." })).toBeVisible();
    await page.getByRole("button", { name: /Place your order/ }).click();
    await expect(page.getByLabel("Full name")).toBeFocused();
    await page.getByLabel("Full name").fill("Alex Morgan");
    await page.getByLabel("Email address").fill("alex@example.com");
    await page.getByLabel("Shipping address").fill("123 Anywhere Street");
    await page.getByRole("button", { name: /Place your order/ }).click();
    await expect(page.getByRole("heading", { name: /Good things are on their way/ })).toBeVisible();
    await expect(page.locator(".order-number")).toHaveText(/FW-\d{6}/);
    await expect(page.locator(".cart-count")).toHaveText("0");
    await page.getByRole("button", { name: /Back to the collection/ }).click();
    await expect(page.locator(".product-card")).toHaveCount(6);
  });

  test("keeps product cards within the mobile viewport", async ({ page, isMobile }) => {
    test.skip(!isMobile, "Responsive viewport assertion is specific to the mobile project.");
    const viewportWidth = page.viewportSize()?.width ?? 0;
    const documentWidth = await page.locator("body").evaluate((body) => body.scrollWidth);
    expect(documentWidth).toBeLessThanOrEqual(viewportWidth);
    await expect(page.locator(".product-card")).toHaveCount(6);
  });
});
