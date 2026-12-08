import { getTranslations } from "next-intl/server";
import Link from "next/link";

type Locale = "en" | "pt" | "es";


export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;

  const t = await getTranslations({
    locale,
    namespace: "servicesPage",
  });

  return (
  <main className="min-h-screen bg-[#08090B] text-white">

      
    {/* Hero */}
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute -right-40 -top-32 h-[500px] w-[500px] rounded-full bg-[#E6007E]/10 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-6 py-28 md:py-36">
        <p className="text-sm font-medium tracking-[0.2em] text-[#E6007E]">
          {t("eyebrow")}
        </p>

        <div className="mt-7 max-w-4xl">
          <h1 className="text-4xl font-bold leading-[1.12] tracking-tight md:text-6xl lg:text-7xl">
            {t("heading")}
          </h1>

          <p className="mt-8 max-w-2xl text-base leading-8 text-[#A5A9B2] md:text-lg">
            {t("intro")}
          </p>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            href="#services"
            className="inline-flex items-center gap-2 rounded-lg bg-[#E6007E] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#c9006e]"
          >
            {t("exploreServices")}
              <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>

    {/* Main Services */}
    <section id="services" className="border-t border-white/10">
      <div className="mx-auto max-w-7xl px-6 py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-medium tracking-[0.2em] text-[#E6007E]">
            {t("services.eyebrow")}
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-5xl">
            {t("services.heading")}
          </h2>

          <p className="mt-5 text-base leading-8 text-[#A5A9B2]">
            {t("services.intro")}
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {(
            [
              {
                key: "webDevelopment",
                href: `/${locale}/services/web-development`,
              },
              {
                key: "cybersecurity",
                href: `/${locale}/services/cybersecurity`,
              },
            ] as const
          ).map(({ key, href }) => (
            <Link
              key={key}
              href={href}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#101114] p-8 transition duration-300 hover:-translate-y-1 hover:border-[#E6007E]/50 hover:bg-[#141115] md:p-10"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium tracking-widest text-[#E6007E]">
                  {t(`services.${key}.category`)}
                </span>

                <span className="text-2xl font-light text-white/30 transition group-hover:text-[#E6007E]">
                  {t(`services.${key}.number`)}
                </span>
              </div>

              <h3 className="mt-10 text-2xl font-bold tracking-tight md:text-3xl">
                {t(`services.${key}.title`)}
              </h3>

              <p className="mt-5 max-w-xl text-sm leading-8 text-[#A5A9B2]">
                {t(`services.${key}.description`)}
              </p>

              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {(
                  t.raw(`services.${key}.features`) as string[]
                ).map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-3 text-sm text-[#D1D3D8]"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#E6007E]" />
                      {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-10 flex items-center gap-2 text-sm font-semibold text-[#E6007E]">
                {t(`services.${key}.link`)}
                <span className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>

    {/* Our Approach */}
    <section className="border-t border-white/10">
      <div className="mx-auto max-w-7xl px-6 py-24">
        <div className="max-w-3xl">
          <p className="text-sm font-medium tracking-[0.2em] text-[#E6007E]">
            {t("approach.eyebrow")}
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-5xl">
            {t("approach.heading")}
          </h2>

          <p className="mt-5 text-base leading-8 text-[#A5A9B2]">
            {t("approach.intro")}
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {(
            ["development", "security", "practical"] as const
          ).map((item, index) => (
            <div
              key={item}
              className="border-t border-white/15 pt-7"
            >
              <span className="text-sm font-medium text-[#E6007E]">
                0{index + 1}
              </span>

              <h3 className="mt-6 text-xl font-semibold">
                {t(`approach.${item}.title`)}
              </h3>

              <p className="mt-4 text-sm leading-8 text-[#A5A9B2]">
                {t(`approach.${item}.description`)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="border-t border-white/10">
      <div className="mx-auto max-w-7xl px-6 py-24">
        <div className="relative overflow-hidden rounded-2xl border border-[#E6007E]/30 bg-[#141115] px-8 py-16 text-center md:px-16">
          <div className="pointer-events-none absolute -right-20 -top-32 h-72 w-72 rounded-full bg-[#E6007E]/10 blur-3xl" />

          <div className="relative mx-auto max-w-2xl">
            <p className="text-sm font-medium tracking-[0.2em] text-[#E6007E]">
              {t("cta.eyebrow")}
            </p>

            <h2 className="mt-5 text-3xl font-bold tracking-tight md:text-5xl">
              {t("cta.heading")}
            </h2>

            <p className="mt-6 text-base leading-8 text-[#A5A9B2]">
              {t("cta.description")}
            </p>

            <Link
              href={`/${locale}/contact`}
              className="mt-9 inline-flex items-center justify-center gap-2 rounded-lg bg-[#E6007E] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#c9006e]"
            >
              {t("cta.button")}
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  </main>
  );
}
