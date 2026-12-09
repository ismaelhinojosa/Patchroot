"use client";

import { ArrowRight, Bug, ShieldCheck } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef } from "react";
import { activateRadar } from "./radar";
import Link from "next/link";

export default function Hero() {
  const radar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (radar.current) return activateRadar(radar.current);
  }, []);
  const t = useTranslations("Hero");

    return (
        <section className="relative overflow-hidden bg-[#080808] text-white">

      {/* Glow Background */}
      <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[#E6007E]/20 blur-[160px]" />

      <div className="relative mx-auto flex min-h-screen max-w-7xl items-center px-6">

        <div className="grid w-full gap-16 lg:grid-cols-2">

          {/* Left */}

          <div className="flex flex-col justify-center">

            <div className="mb-8 flex w-fit items-center gap-2 rounded-full border border-[#E6007E]/30 bg-[#E6007E]/10 px-4 py-2">

              <ShieldCheck
                size={18}
                className="text-[#FF2E93]"
              />

              <span className="text-sm text-[#FF2E93]">
                {t("trust")}
              </span>

            </div>

            <h1 className="text-5xl font-black leading-tight md:text-7xl">

              PatchRoot

            </h1>

            <p className="mt-8 max-w-xl text-lg leading-8 text-[#D9D9D9]">

              {t("subtitle")}

            </p>

            <div className="mt-10 flex flex-wrap gap-4">

              <Link 
                href="/services"
                className="flex items-center gap-2 rounded-xl bg-[#E6007E] px-7 py-4 font-semibold transition hover:bg-[#FF2E93]"
              >
                {t("start")}
                <ArrowRight size={18} />

              </Link>

              <Link
                href="/contact"
                className="rounded-xl border border-[#2C2C2C] px-7 py-4 transition hover:border-[#E6007E] hover:bg-[#141414]"
              >
                {t("contact")}
              </Link>

            </div>

          </div>

          {/* Right */}

          <div className="hidden items-center justify-center lg:flex">

            <div ref={radar} aria-hidden="true" className="patchroot-radar relative flex aspect-square h-[460px] w-[460px] min-w-[460px] shrink-0 items-center justify-center">

              <div className="radar-sweep absolute inset-0 rounded-full" />

              <div className="radar-bug"><Bug size={19} /></div>

              <div className="absolute inset-0 rounded-full border border-white/10" />

              <div className="absolute inset-10 rounded-full border border-[#E6007E]/20" />

              <div className="absolute inset-24 rounded-full border border-[#FF2E93]/30" />

              <div className="relative z-10 flex h-24 w-24 items-center justify-center">

                <ShieldCheck
                  size={90}
                  strokeWidth={2.5}
                  className="text-[#E6007E] drop-shadow-[0_0_12px_rgba(230,0,126,0.5)]"
                />
              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}