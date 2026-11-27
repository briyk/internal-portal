import { expect, test } from "@playwright/test";
import ar from "../messages/ar.json";
import en from "../messages/en.json";

const messages = { ar, en };

test("shell renders the catalog in the project locale without overflow", async ({
  page,
}, testInfo) => {
  const locale = testInfo.project.metadata.locale as keyof typeof messages;
  const expected = messages[locale];

  await page.goto(`/${locale}`);

  await expect(page.locator("html")).toHaveAttribute("lang", locale);
  await expect(page.locator("html")).toHaveAttribute(
    "dir",
    locale === "ar" ? "rtl" : "ltr",
  );
  await expect(
    page.getByRole("heading", { level: 1, name: expected.catalog.title }),
  ).toBeVisible();
  await expect(page.getByTestId("service-LEAVE_REQUEST")).toContainText(
    expected.catalog.services.LEAVE_REQUEST.name,
  );

  const hasHorizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth,
  );
  expect(hasHorizontalOverflow).toBe(false);
});

test("language switch keeps the page and flips direction", async ({
  page,
}, testInfo) => {
  const locale = testInfo.project.metadata.locale as keyof typeof messages;
  const target = locale === "ar" ? "en" : "ar";

  await page.goto(`/${locale}`);
  await page
    .getByRole("link", { name: messages[locale].locale.switchLabel })
    .click();

  await expect(page).toHaveURL(new RegExp(`/${target}$`));
  await expect(page.locator("html")).toHaveAttribute(
    "dir",
    target === "ar" ? "rtl" : "ltr",
  );
});
