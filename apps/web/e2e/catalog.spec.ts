import { expect, test } from "@playwright/test";
import {
  expectNoHorizontalOverflow,
  localeOf,
  messagesFor,
  signIn,
} from "./support";

test("the catalog lists services for the employee role in the active language", async ({
  page,
}, testInfo) => {
  const locale = localeOf(testInfo);
  const text = messagesFor(locale).catalog;

  await signIn(page, locale, "a.almansoori");

  await expect(
    page.getByRole("heading", { level: 1, name: text.headline }),
  ).toBeVisible();
  await expect(page.getByTestId("service-LEAVE_REQUEST")).toContainText(
    locale === "ar" ? "طلب إجازة" : "Leave Request",
  );
  await expect(page.getByTestId("service-LEAVE_REQUEST")).toContainText(
    text.available,
  );
  await expect(page.getByTestId("service-SALARY_CERTIFICATE")).toContainText(
    text.comingSoon,
  );
  await expect(page.getByTestId("stat-total")).toHaveText("3");
  await expect(page.getByTestId("stat-categories")).toHaveText("3");
  await expect(page.getByTestId("stat-available")).toHaveText("1");
  await expect(page.getByTestId("catalog-count")).toContainText("3");
  await expectNoHorizontalOverflow(page);
});

test("a user without roles sees no services", async ({ page }, testInfo) => {
  const locale = localeOf(testInfo);

  await signIn(page, locale, "k.visitor");

  await expect(
    page.getByRole("heading", {
      level: 1,
      name: messagesFor(locale).catalog.noAccess.title,
    }),
  ).toBeVisible();
  await expect(page.getByTestId("service-LEAVE_REQUEST")).toHaveCount(0);
});

test("a role-restricted service is shown only to its role", async ({
  page,
}, testInfo) => {
  const locale = localeOf(testInfo);

  await signIn(page, locale, "a.almansoori");
  await expect(page.getByTestId("service-LEAVE_REQUEST")).toBeVisible();
  await expect(page.getByTestId("service-SERVICE_ADMINISTRATION")).toHaveCount(
    0,
  );

  await page.context().clearCookies();
  await signIn(page, locale, "admin");

  await expect(
    page.getByTestId("service-SERVICE_ADMINISTRATION"),
  ).toBeVisible();
  await expect(page.getByTestId("stat-total")).toHaveText("4");
});

test("search narrows the catalog and the empty state resets it", async ({
  page,
}, testInfo) => {
  const locale = localeOf(testInfo);
  const text = messagesFor(locale).catalog;
  await signIn(page, locale, "a.almansoori");
  const search = page.getByLabel(text.searchLabel);

  await search.fill(locale === "ar" ? "راتب" : "salary");
  await expect(page.getByTestId("service-SALARY_CERTIFICATE")).toBeVisible();
  await expect(page.getByTestId("service-LEAVE_REQUEST")).toHaveCount(0);

  await search.fill("zzzz");
  await expect(page.getByTestId("catalog-empty")).toBeVisible();
  await page.getByRole("button", { name: text.empty.reset }).click();

  await expect(page.getByTestId("service-LEAVE_REQUEST")).toBeVisible();
  await expect(search).toHaveValue("");
});

test("a category filter shows only that category", async ({
  page,
}, testInfo) => {
  const locale = localeOf(testInfo);
  await signIn(page, locale, "a.almansoori");

  await page
    .getByRole("button", {
      name: locale === "ar" ? "الموارد البشرية" : "Human Resources",
    })
    .click();

  await expect(page.getByTestId("service-SALARY_CERTIFICATE")).toBeVisible();
  await expect(page.getByTestId("service-LEAVE_REQUEST")).toHaveCount(0);
  await expect(page.getByTestId("service-MEETING_ROOM_BOOKING")).toHaveCount(0);

  await page.getByLabel(messagesFor(locale).catalog.searchLabel).fill("zzzz");
  await page
    .getByRole("button", { name: messagesFor(locale).catalog.empty.reset })
    .click();

  await expect(page.getByTestId("service-LEAVE_REQUEST")).toBeVisible();
  await expect(page.getByTestId("service-MEETING_ROOM_BOOKING")).toBeVisible();
});

test("the side menu collapses and expands", async ({ page }, testInfo) => {
  const locale = localeOf(testInfo);
  const nav = messagesFor(locale).nav;
  await signIn(page, locale, "a.almansoori");
  const toggle = page.getByRole("button", { name: nav.toggle });

  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await toggle.click();

  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(page.getByRole("link", { name: nav.services })).toBeVisible();
  await expectNoHorizontalOverflow(page);
});

test("the services API refuses unauthenticated requests", async ({
  request,
}) => {
  const response = await request.get("/api/v1/services");

  expect(response.status()).toBe(401);
  expect((await response.json()).code).toBe("UNAUTHENTICATED");
});

test("the services API refuses a forged session cookie", async ({
  request,
}) => {
  const response = await request.get("/api/v1/services", {
    headers: { cookie: "portal_session=0b6f1c1e-3f0a-4d53-9a51-0d2d6a1f0004" },
  });

  expect(response.status()).toBe(401);
});

test("the services API rejects an invalid page size", async ({
  page,
}, testInfo) => {
  await signIn(page, localeOf(testInfo), "a.almansoori");

  const response = await page.request.get("/api/v1/services?size=0");

  expect(response.status()).toBe(400);
  expect((await response.json()).code).toBe("VALIDATION_FAILED");
});
