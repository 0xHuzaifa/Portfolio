"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import Link from "next/link";
import { useRef } from "react";
import { aboutCtaSequence } from "@/animations/about-page/cta";
import {
  scale,
  sectionClass,
  stageClass,
  stageStyle,
} from "@/components/portfolio/stage";
import { AboutEyebrow } from "./AboutEyebrow";

gsap.registerPlugin(useGSAP);

/**
 * Section 09 — Close. Pinned.
 *
 * Same pill button and the same wipe-open treatment as the homepage's final
 * CTA, so both pages end the same way and the button is a recognisable object
 * rather than a new one. `ax-cta` is the wipe handle; `ax-orb` is the disc that
 * lands after the wipe finishes.
 */
export function AboutCta() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!root.current) return;

      // Returned so StrictMode's remount reverts the matchMedia; without it
      // the first run's pinned ScrollTrigger survives and fights the second.
      return aboutCtaSequence(root.current);
    },
    { scope: root },
  );

  return (
    <section ref={root} style={stageStyle} className={sectionClass}>
      <div style={scale} className={stageClass}>
        {/* background numeral, cropped by the bottom edge */}
        <div
          aria-hidden="true"
          className="ax-ghost pointer-events-none absolute hidden select-none font-extrabold leading-[0.7] tracking-[-0.02em] text-[var(--ghost-numeral)] lg:block lg:bottom-[calc(-114*var(--s))] lg:right-[calc(16*var(--s))] lg:text-[calc(486*var(--s))]"
        >
          09
        </div>

        <div className="lg:absolute lg:left-[calc(97*var(--s))] lg:top-[calc(168*var(--s))] lg:z-[5] lg:w-[calc(1260*var(--s))]">
          <AboutEyebrow className="ax-head">Next step</AboutEyebrow>

          <h2 className="ax-head mt-6 text-[clamp(2rem,8vw,64px)] font-extrabold leading-[1.06] tracking-[-0.035em] text-[hsl(var(--foreground))] lg:mt-[calc(36*var(--s))] lg:text-[calc(88*var(--s))] lg:leading-[calc(94*var(--s))]">
            If you need someone
            <br className="hidden lg:block" /> who thinks in product,
            <br className="hidden lg:block" /> architecture{" "}
            <span className="text-[hsl(var(--yellow-ink))]">
              and delivery.
            </span>
          </h2>

          <p className="ax-head mt-6 max-w-[520px] text-[17px] leading-[1.6] text-[hsl(var(--text-secondary))] lg:mt-[calc(34*var(--s))] lg:w-[calc(616*var(--s))] lg:max-w-none lg:text-[calc(19*var(--s))] lg:leading-[calc(31*var(--s))]">
            Bring the rough idea, the existing workflow, or the messy process.
            I&rsquo;ll help shape it into something worth building &mdash; and
            worth maintaining after launch.
          </p>

          {/* ---------- the button ---------- */}
          <Link
            href="/contact"
            className="ax-cta mt-10 flex h-[72px] w-full max-w-[420px] items-center gap-[14px] rounded-full pl-[22px] pr-[9px] [background:linear-gradient(95deg,#f8f45a_0%,#f2ee34_55%,#ece52a_100%)] text-[#111111] shadow-[0_16px_40px_rgba(246,242,60,0.35)] transition-all duration-200 ease-[var(--ease)] [transform:translateZ(0)] hover:-translate-y-[3px] hover:shadow-[0_20px_50px_rgba(246,242,60,0.45)] sm:h-[84px] sm:gap-[18px] sm:pl-[26px] sm:pr-[10px] lg:mt-[calc(74*var(--s))] lg:h-[calc(97*var(--s))] lg:w-[calc(648*var(--s))] lg:max-w-none lg:gap-[calc(22*var(--s))] lg:pl-[calc(32*var(--s))] lg:pr-[calc(13*var(--s))]"
          >
            <span className="whitespace-nowrap text-[17px] font-extrabold tracking-[-0.01em] text-[#111111] sm:text-[21px] lg:text-[calc(25*var(--s))]">
              Book a Strategy Call
            </span>
            <span className="ax-orb ml-auto flex h-[54px] w-[54px] flex-none items-center justify-center rounded-full bg-[#111111] text-[hsl(var(--yellow))] shadow-[0_4px_14px_rgba(0,0,0,0.25)] sm:h-[64px] sm:w-[64px] lg:h-[calc(71*var(--s))] lg:w-[calc(71*var(--s))]">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-[22px] w-[22px] sm:h-[26px] sm:w-[26px] lg:h-[calc(32*var(--s))] lg:w-[calc(32*var(--s))]"
              >
                <path d="M7 17L17 7M8 7h9v9" />
              </svg>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
