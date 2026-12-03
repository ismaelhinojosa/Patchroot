import { getTranslations } from "next-intl/server";
import Link from "next/link";

type Locale = "en" | "pt" | "es";

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: Locale }>;
}) {
    const { locale } = await params;
    const t= await getTranslations({
        locale,
        namespace: "cybersecurityPage",
    });

    return {
        title: t("metaTitle"),
        description: t("metaDescription"),
    };
}

export default async function cybersecurityPage({
    params,
}: {
    params: Promise<{ locale: Locale }>;
}) {
    const { locale } = await params;
    const t = await getTranslations({
        locale,
        namespace: "cybersecurityPage",
    });

    return (
        <main className="min-h-screen bg-[#08090B] text-white">
            {/* Hero */}
            <section className="mx-auto max-w-7xl px-6 py-24">
                <p className="text-sm font-medium tracking-widest text-[#E6007E]">
                    {t("eyebrow")}
                </p>

                <div className="mt-6 max-w-3xl">
                    <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-6xl">
                        {t("heading")}
                    </h1>
                </div>

                <p className="mt-6 max-w-2xl text-base lesing-8 text-[#A5A9B2] md:text-lg">
                    {t("intro")}
                </p>
            </section>

            { /*Services */}
            <section className="border-t border-white/10">
                <div className="mx-auto max-w-7xl px-6 py-24">
                    <div className="max-w-2xl">
                        <p className="text-sm font-medium tracking-widest text-[#E6007E]">
                            {t("services.eyebrow")}
                        </p>

                        <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
                            {t("services.heading")}
                        </h2>

                        <p className="mt-5 text-base leasing-8 text-[#A5A9B2]">
                            {t("services.intro")}
                        </p>
                    </div>

                    <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                        {(
                            [
                                "penetrationTesting",
                                "vulnerabilityAssessments",
                                "webApplicationAudits",
                                "securityHardening",
                                "riskManagement",
                                "complianceSupport",
                            ] as const
                        ).map((service, index) => (
                            <div
                                key={service}
                                className="group rounded-xl border border'white-10 bg-[#101114] p-7 transition duration-300 hover:border-[#E6007E]/50 hover:bg-[#141115]"
                            >
                                <span className="text-sm font-medium text-[#E6007E]">
                                    0{index + 1}
                                </span>

                                <h3 className="mt-6 text-xl font-semibold">
                                    {t(`services.${service}.title`)}
                                </h3>

                                <p className="mt-4 text-sm leading-7 text-[#A5A9B2]">
                                    {t(`services.${service}.description`)}
                                </p>

                                <ul className="mt-6 space-y-3">
                                    {(
                                        t.raw(`services.${service}.items`) as string[]
                                    ).map((item, itemIndex) => (
                                        <li
                                            key={itemIndex}
                                            className="flex items-start gap-3 text-sm text-[#D1D3D8]"
                                        >
                                            <span className="mt-1 text-[#E6007E]">↗</span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Approach */}
            <section className="border-t border-white/10">
                <div className="mx-auto max-w-7xl px-6 py-24">
                    <div className="mb-14 max-w-2xl">
                        <p className="text-sm font-medium tracking-widest text-[#E6007E]">
                            {t("approach.eyebrow")}
                        </p>

                        <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
                            {t("approach.heading")}
                        </h2>

                        <p className="mt-5 text-base leading-8 text-[#A5A9B2]">
                            {t("approach.intro")}
                        </p>
                    </div>

                    <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                        {(["step1", "step2", "step3", "step4"] as const).map(
                            (step, index) => (
                                <div key={step} className="border-t border-white/15 pt-6">
                                    <span key={step} className="border-t border-white/15 pt-6">
                                        0{index + 1}
                                    </span>

                                    <h3 className="mt-5 text-lg font-semibold">
                                        {t(`approach.${step}.title`)}
                                    </h3>

                                    <p className="mt-3 text-sm leading-7 text-[#A5A9B2]">
                                        {t(`approach.${step}.description`)}
                                    </p>
                                </div>
                            )
                        )}
                    </div>
                </div>
            </section>

            
            {/* Tools & Frameworks */}
            <section className="border-t border-white/10">
                <div className="mx-auto max-w-7xl px-6 py-24">
                    <div className="max-w-2xl">
                        <p className="text-sm font-medium tracking-widest text-[#E6007E]">
                            {t("technology.eyebrow")}
                        </p>

                        <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
                            {t("technology.heading")}
                        </h2>

                        <p className="mt-5 text-base leading-8 text-[#A5A9B2]">
                            {t("technology.intro")}
                        </p>
                    </div>

                    <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                        {(
                            ["vulnerability", "webSecurity", "riskManagement"] as const
                        ).map((category, index) => (
                            <div
                                key={category}
                                className="rounded-xl border border-white/10 bg-[#101114] p-7"
                            >
                                <span className="text-sm font-medium text-[#E6007E]">
                                    0{index + 1}
                                </span>

                                <h3 className="mt-6 text-xl font-semibold">
                                    {t(`technology.${category}.title`)}
                                </h3>

                                <p className="mt-4 text-sm leading-7 text-[#A5A9B2]">
                                    {t(`technology.${category}.description`)}
                                </p>

                                <div className="mt-6 flex flex-wrap gap-2">
                                    {(t.raw(`technology.${category}.items`) as string[]).map(
                                        (item) => (
                                            <span
                                                key={item}
                                                className="rounded-md border border-white/10 bg-white/[0.03] px-3 py-2 text-xs font-medium text-[#D1D3D8]"
                                            >
                                                {item}
                                            </span>
                                        )
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/*CTA*/}
            <section className="border-t border-white/5 bg-[#08090B] px-6 py-24">
                <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-[#E6007E]/30 bg-[#141115] px-8 py-16 text-center md:px-16 md:py-20">
                    
                    <div className="pointer-events-none absolute -top-32 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[#E6007E]/15 blur-[100px]"/>
                    <div className="relative z-10 mx-auto max-w-3xl">
                        <span className="rounded-full border border-[#E6007E]/30 bg-[#E6007E]/10 px-4 py-2 text-sm font-medium text-[#FF2E93]">
                            {t("cta.eyebrow")}
                        </span>

                        <h2 className="mt-8 text-3xl font-bold tracking-tight text-tight md:text-5xl">
                           {t("cta.heading")}
                        </h2>

                        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#B3B3B3] md:text-lg">
                            {t("cta.description")}
                        </p>

                        <Link
                            href="/contact"
                            className="mt-10 inline-flex items-center justify-center gap-3 rounded-xl bg-[#E6007E] px-8 py-4 font-semibold text-white transition duration-300 hover:bg-[#FF2E93] hover:shadow-[0_0_30px_rgba(230,0,126,0.25)]"
                        >
                            {t("cta.button")}
                            <span aria-hidden="true">→</span>
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}