import { expect, type Page, type TestInfo } from "@playwright/test";
import ar from "../messages/ar.json";
import en from "../messages/en.json";
import { MOCK_DEVELOPMENT_PASSWORD } from "../src/mock-api/seed";

const messages = { ar, en };

export type TestLocale = keyof typeof messages;

function isTestLocale(value: unknown): value is TestLocale {
  return value === "ar" || value === "en";
}

export function localeOf(testInfo: TestInfo): TestLocale {
  const locale: unknown = testInfo.project.metadata.locale;
  if (!isTestLocale(locale)) {
    throw new Error("The Playwright project has no locale in its metadata");
  }
  return locale;
}

export function messagesFor(locale: TestLocale) {
  return messages[locale];
}

export async function signIn(
  page: Page,
  locale: TestLocale,
  username: string,
  password = MOCK_DEVELOPMENT_PASSWORD,
) {
  const text = messages[locale].login;
  await page.goto(`/${locale}/login`);
  await page.getByLabel(text.username).fill(username);
  await page.getByLabel(text.password).fill(password);
  await page.getByRole("button", { name: text.submit }).click();
  await page.waitForLoadState("networkidle");
}

export async function expectNoHorizontalOverflow(page: Page) {
  const overflows = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth,
  );
  expect(overflows).toBe(false);
}
