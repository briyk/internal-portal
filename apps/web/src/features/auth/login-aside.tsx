import { useTranslations } from "next-intl";
import { BrandMark } from "@/components/brand-mark";

const highlights = ["availability", "languages"] as const;

export function LoginAside() {
  const t = useTranslations();

  return (
    <section
      aria-label={t("login.aside.label")}
      className="relative flex flex-1 basis-login-aside flex-col justify-between gap-10 overflow-hidden bg-night px-14 py-12 text-on-night"
    >
      <div className="absolute inset-x-0 top-0 h-1 bg-gold-500" />
      <div className="flex items-center gap-3.5">
        <BrandMark
          label={t("app.logoLabel")}
          className="flex size-14 shrink-0 items-center justify-center rounded-item bg-night-deep"
        />
        <div className="flex flex-col leading-tight">
          <span className="text-h2">{t("app.name")}</span>
          <span className="font-latin text-label font-normal text-on-night-subtle">
            {t("app.latinName")}
          </span>
        </div>
      </div>
      <div className="flex max-w-xl flex-col gap-5">
        <span className="text-label text-gold-200">
          {t("login.aside.eyebrow")}
        </span>
        <h1 className="text-hero">{t("login.aside.headline")}</h1>
        <p className="text-base text-on-night-muted">{t("login.aside.body")}</p>
        <ul className="mt-2 grid grid-cols-2 gap-3">
          {highlights.map((key) => (
            <li
              key={key}
              className="flex flex-col gap-1 rounded-item border border-night-line p-3.5"
            >
              <span className="font-latin text-title text-gold-200">
                {t(`login.aside.highlights.${key}.value`)}
              </span>
              <span className="text-label font-normal text-on-night-muted">
                {t(`login.aside.highlights.${key}.label`)}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <p className="text-label font-normal text-on-night-subtle">
        {t("login.aside.notice")}
      </p>
    </section>
  );
}
