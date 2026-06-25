import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Crown,
  Flame,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";

const packages = [
  {
    type: "free",
    icon: ClipboardList,
    name: "Starter",
    label: "Free",
    tag: "Honest & Simple",
    description: "Establish your presence. Get discovered by active users browsing the RewardYield ecosystem.",
    features: [
      "Standard Directory Listing",
      "Basic Profile Visibility",
      "❌ Priority Explore Page Placement",
      "❌ Dedicated Campaign Support",
      "❌ Main Homepage Featured Spot",
      // "Community reviews & ratings included",
    ],
    cta: "Get Started — It’s Free",
    href: "/add-website",
  },
  {
    type: "nebula",
    icon: Star,
    name: "Nebula",
    label: "9 Slots Only",
    tag: "Most Popular",
    description: "Accelerate your growth. High-impact placement designed to multiply your daily traffic & build brand authenticity.",
    features: [
      "Enhanced Directory Listing",
      "High-Visibility Profile",
      "Priority Explore Page Placement",
      "Moderate Campaign Support",
      "❌ Main Homepage Featured Spot",
    ],
    cta: "Boost with Nebula",
    href: "/nebula-promotion",
  },
  {
    type: "supernova",
    icon: Crown,
    name: "Supernova",
    label: "Only 3 Slots",
    tag: "Best Value",
    description: "Maximum market dominance. Unrivaled exposure across the entire platform for elite projects.",
    features: [
      "Premium Directory Listing",
      "Maximum Profile Visibility",
      "Top-Tier Explore Page Placement",
      "Dedicated Campaign Support",
      "Main Homepage Featured Spot",
    ],
    cta: "Go Supernova Now",
    href: "/supernova-promotion",
  },
];

export default function PromotionPackagesSection() {
  return (
    <section className="relative overflow-hidden bg-[#0B0F14] px-4 py-14 sm:px-5 lg:px-6 lg:py-16">
      <div className="mx-auto max-w-[1180px]">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#F97316]/20 bg-[#111827] px-4 py-2 text-sm font-semibold text-[#CBD5E1]">
            <Sparkles className="h-4 w-4 text-[#F97316]" />
            Promotion Packages
          </div>

          <h2 className="font-[family:var(--font-space-grotesk)] text-3xl font-black tracking-[-0.04em] text-white sm:text-4xl lg:text-5xl">
            Stand Out.{" "}
            <span className="bg-gradient-to-r from-[#F97316] to-[#22C55E] bg-clip-text text-transparent">
              Get Noticed.
            </span>
          </h2>

          <p className="mt-4 text-base leading-7 text-[#CBD5E1]">
            Choose your promotion — no contracts, no hidden fees.
          </p>
        </div>

        {/* Packages */}
        <div className="mt-11 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {packages.map((item) => {
            const Icon = item.icon;
            const isNebula = item.type === "nebula";
            const isSupernova = item.type === "supernova";
            const isFree = item.type === "free";

            return (
              <div
                key={item.name}
                className={`ry-package-card group ${
                  isNebula ? "ry-package-card--nebula" : ""
                } ${isSupernova ? "ry-package-card--supernova" : ""} ${
                  isFree ? "ry-package-card--free" : ""
                }`}
              >
                <div className="ry-package-card-inner">
                  {(isNebula || isSupernova) && (
                    <div
                      className={`absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold ${
                        isSupernova
                          ? "border border-[#F97316]/30 bg-[#F97316]/15 text-[#F97316]"
                          : "border border-[#22C55E]/25 bg-[#22C55E]/10 text-[#22C55E]"
                      }`}
                    >
                      {isSupernova ? (
                        <Sparkles className="h-3.5 w-3.5" />
                      ) : (
                        <Flame className="h-3.5 w-3.5" />
                      )}
                      {item.tag}
                    </div>
                  )}

                  <div className="flex items-start gap-4">
                    <div
                      className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border bg-[#161F2A] transition-all duration-300 ${
                        isSupernova
                          ? "border-[#F97316]/30 group-hover:bg-[#F97316]"
                          : isNebula
                          ? "border-[#22C55E]/25 group-hover:bg-[#22C55E]"
                          : "border-white/10 group-hover:border-[#F97316]/40"
                      }`}
                    >
                      <Icon
                        className={`h-6 w-6 transition-all duration-300 ${
                          isNebula
                            ? "text-[#22C55E] group-hover:text-white"
                            : "text-[#F97316] group-hover:text-white"
                        }`}
                      />
                    </div>

                    <div className="min-w-0 pr-20 md:pr-0 lg:pr-16">
                      <p className="text-sm font-semibold text-[#CBD5E1]">
                        {item.label}
                      </p>

                      <h3 className="mt-1 font-[family:var(--font-space-grotesk)] text-3xl font-black tracking-[-0.04em] text-white">
                        {item.name}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-5 min-h-[56px] text-sm leading-7 text-[#CBD5E1]">
                    {item.description}
                  </p>

                  <div className="my-6 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />

                  <ul className="space-y-3.5">
                    {item.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#22C55E]" />
                        <span className="text-sm leading-6 text-[#CBD5E1]">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={item.href}
                    className={`mt-7 inline-flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-bold transition-all duration-300 ${
                      isFree
                        ? "border border-white/10 bg-[#111827] text-white hover:border-[#F97316]/45 hover:bg-[#161F2A] hover:text-[#F97316]"
                        : "bg-[#F97316] text-white shadow-[0_0_26px_rgba(249,115,22,0.20)] hover:-translate-y-1 hover:bg-[#EA580C] hover:shadow-[0_0_38px_rgba(249,115,22,0.35)]"
                    }`}
                  >
                    {item.cta}
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

       
      </div>
    </section>
  );
}