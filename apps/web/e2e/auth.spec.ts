import { expect, test } from "@playwright/test";
import {
  expectNoHorizontalOverflow,
  localeOf,
  messagesFor,
  signIn,
} from "./support";

test("an unauthenticated visitor is sent to the login page", async ({
  page,
}, testInfo) => {
  const locale = localeOf(testInfo);

  await page.goto(`/${locale}`);

  await expect(page).toHaveURL(new RegExp(`/${locale}/login$`));
  await expect(
    page.getByRole("heading", { name: messagesFor(locale).login.title }),
  ).toBeVisible();
});

test("the login page is translated, directed, and fits the viewport", async ({
  page,
}, testInfo) => {
  const locale = localeOf(testInfo);

  await page.goto(`/${locale}/login`);

  await expect(page.locator("html")).toHaveAttribute("lang", locale);
  await expect(page.locator("html")).toHaveAttribute(
    "dir",
    locale === "ar" ? "rtl" : "ltr",
  );
  await expect(
    page.getByRole("heading", {
      name: messagesFor(locale).login.aside.headline,
    }),
  ).toBeVisible();
  await expectNoHorizontalOverflow(page);
});

test("an employee signs in and reaches the catalog", async ({
  page,
}, testInfo) => {
  const locale = localeOf(testInfo);

  await signIn(page, locale, "a.almansoori");

  await expect(page).toHaveURL(new RegExp(`/${locale}$`));
  await expect(page.getByTestId("current-user")).toContainText(
    locale === "ar" ? "أحمد المنصوري" : "Ahmed Al Mansoori",
  );
});

test("a wrong password shows a translated error and stays on login", async ({
  page,
}, testInfo) => {
  const locale = localeOf(testInfo);

  await signIn(page, locale, "a.almansoori", "wrong-password");

  await expect(page.locator("#login-error")).toHaveText(
    messagesFor(locale).login.errors.INVALID_CREDENTIALS,
  );
  await expect(page.locator("#login-error")).toHaveRole("alert");
  await expect(page).toHaveURL(new RegExp(`/${locale}/login$`));
});

test("empty fields show a translated required error", async ({
  page,
}, testInfo) => {
  const locale = localeOf(testInfo);
  const text = messagesFor(locale).login;

  await page.goto(`/${locale}/login`);
  await page.getByRole("button", { name: text.submit }).click();

  await expect(page.locator("#login-error")).toHaveText(text.errors.REQUIRED);
});

test("signing out ends the session", async ({ page }, testInfo) => {
  const locale = localeOf(testInfo);
  await signIn(page, locale, "a.almansoori");
  await expect(page.getByTestId("current-user")).toBeVisible();

  await page
    .getByRole("button", { name: messagesFor(locale).auth.signOut })
    .click();

  await expect(page).toHaveURL(new RegExp(`/${locale}/login$`));
  await page.goto(`/${locale}`);
  await expect(page).toHaveURL(new RegExp(`/${locale}/login$`));
});

test("the language switch keeps the page and flips direction", async ({
  page,
}, testInfo) => {
  const locale = localeOf(testInfo);
  const target = locale === "ar" ? "en" : "ar";

  await page.goto(`/${locale}/login`);
  await page
    .getByRole("link", { name: messagesFor(locale).locale.switchLabel })
    .click();

  await expect(page).toHaveURL(new RegExp(`/${target}/login$`));
  await expect(page.locator("html")).toHaveAttribute(
    "dir",
    target === "ar" ? "rtl" : "ltr",
  );
});

test("a signed-in user who opens the login page is sent to the catalog", async ({
  page,
}, testInfo) => {
  const locale = localeOf(testInfo);
  await signIn(page, locale, "a.almansoori");
  await expect(page.getByTestId("current-user")).toBeVisible();

  await page.goto(`/${locale}/login`);

  await expect(page).toHaveURL(new RegExp(`/${locale}$`));
});

test("the login API rejects a malformed body", async ({ request }) => {
  const response = await request.post("/api/v1/auth/login", {
    data: { username: "a.almansoori" },
  });

  expect(response.status()).toBe(400);
  expect((await response.json()).code).toBe("VALIDATION_FAILED");
});

test("the login form can be completed with the keyboard", async ({
  page,
}, testInfo) => {
  const locale = localeOf(testInfo);
  const text = messagesFor(locale).login;

  await page.goto(`/${locale}/login`);
  await page.getByLabel(text.username).focus();
  await page.keyboard.type("a.almansoori");
  await page.keyboard.press("Tab");
  await page.keyboard.type("portal");
  await page.keyboard.press("Enter");

  await expect(page.getByTestId("current-user")).toBeVisible();
});
