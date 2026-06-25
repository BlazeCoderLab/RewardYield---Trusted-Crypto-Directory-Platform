import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Compass,
  Eye,
  LineChart,
  MousePointerClick,
  Rocket,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  Users,
} from "lucide-react";

const ownerFeatures = [
  {
    icon: Eye,
    text: "Free listing with instant visibility",
  },
  {
    icon: Star,
    text: "Supernova & Nebula promotion slots for premium exposure",
  },
  {
    icon: BarChart3,
    text: "Real-time analytics for clicks, views, and engagement",
  },
];

const userFeatures = [
  {
    icon: ShieldCheck,
    text: "1,000+ verified websites across multiple categories",
  },
  {
    icon: Users,
    text: "Real user reviews, ratings, and reports",
  },
  {
    icon: MousePointerClick,
    text: "Like/unlike system to show what is trusted",
  },
];

export default function DualValueSection() {
  return (
    <section className="relative overflow-hidden bg-[#0B0F14] px-4 py-16 sm:px-5 sm:py-20 lg:px-6 lg:py-24">
      {/* Background accents */}
      <div className="pointer-events-none absolute left-[-180px] top-20 h-[360px] w-[360px] rounded-full bg-[#F97316]/10 blur-[100px]" />
      <div className="pointer-events-none absolute right-[-180px] bottom-20 h-[360px] w-[360px] rounded-full bg-[#22C55E]/8 blur-[100px]" />

      <div className="relative mx-auto max-w-[1180px]">
        {/* Section Head */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-[#F97316]/20 bg-[#111827]/80 px-4 py-2 text-sm font-semibold text-[#CBD5E1] backdrop-blur-xl">
            <Sparkles className="h-4 w-4 text-[#F97316]" />
            Built for both sides of crypto growth
          </div>

          <h2 className="font-[family:var(--font-space-grotesk)] text-3xl font-black tracking-[-0.04em] text-white sm:text-4xl lg:text-5xl">
            One platform, Two powerful ways to{" "}
            <span className="bg-gradient-to-r from-[#F97316] to-[#22C55E] bg-clip-text text-transparent">
              grow.
            </span>
          </h2>

          <p className="mt-5 text-base leading-8 text-[#CBD5E1] sm:text-lg">
            RewardYield helps website owners get discovered and helps users find
            trusted crypto earning opportunities without guessing.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-12 grid gap-5 lg:grid-cols-2 lg:gap-6">
          {/* Website Owners Card */}
          <div className="ry-value-card group">
            <div className="ry-value-card-inner">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#F97316]/25 bg-[#161F2A] transition-all duration-300 group-hover:border-[#F97316]/50 group-hover:bg-[#F97316]">
                    <TrendingUp className="h-7 w-7 text-[#F97316] transition-all duration-300 group-hover:text-white" />
                  </div>

                  <span className="inline-flex rounded-full border border-[#F97316]/20 bg-[#F97316]/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-[#F97316]">
                    For Website Owners
                  </span>
                </div>

                <div className="flex items-center gap-2 rounded-full border border-[#22C55E]/20 bg-[#22C55E]/10 px-3 py-1.5 text-xs font-bold text-[#22C55E]">
                  <span className="h-2 w-2 rounded-full bg-[#22C55E] shadow-[0_0_12px_rgba(34,197,94,0.9)]" />
                  Traffic Growth
                </div>
              </div>

              <h3 className="mt-7 font-[family:var(--font-space-grotesk)] text-3xl font-black leading-tight tracking-[-0.04em] text-white sm:text-4xl">
                Get Your Site in Front of Thousands
              </h3>

              <p className="mt-5 text-base leading-8 text-[#CBD5E1]">
                Stop relying only on SEO and word-of-mouth. RewardYield puts
                your website directly in front of a targeted crypto audience.
                Whether you run a faucet, shortlink, offerwall, or PTC — we help
                you grow.
              </p>

              <div className="mt-7 space-y-4">
                {ownerFeatures.map((feature) => {
                  const Icon = feature.icon;

                  return (
                    <div key={feature.text} className="flex items-center gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#F97316]/20 bg-[#F97316]/10">
                        <Icon className="h-4 w-4 text-[#F97316]" />
                      </div>
                      <p className="text-sm leading-7 text-[#CBD5E1]">
                        {feature.text}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8">
                <Link
                  href="/add-website"
                  className="group/btn inline-flex w-full items-center justify-center text-center gap-2 rounded-2xl bg-[#F97316] px-6 py-4 text-sm font-bold text-white shadow-[0_0_30px_rgba(249,115,22,0.22)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#EA580C] hover:shadow-[0_0_42px_rgba(249,115,22,0.38)] sm:w-auto"
                >
                  <Rocket className="h-5 w-5 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
                  Add Your Website Now
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>

          {/* Users Card */}
          <div className="ry-value-card group">
            <div className="ry-value-card-inner">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#22C55E]/25 bg-[#161F2A] transition-all duration-300 group-hover:border-[#22C55E]/50 group-hover:bg-[#22C55E]">
                    <Compass className="h-7 w-7 text-[#22C55E] transition-all duration-300 group-hover:text-white" />
                  </div>

                  <span className="inline-flex rounded-full border border-[#22C55E]/20 bg-[#22C55E]/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-[#22C55E]">
                    For Users
                  </span>
                </div>

                <div className="flex items-center gap-2 rounded-full border border-[#F97316]/20 bg-[#F97316]/10 px-3 py-1.5 text-xs font-bold text-[#F97316]">
                  <span className="h-2 w-2 rounded-full bg-[#F97316] shadow-[0_0_12px_rgba(249,115,22,0.9)]" />
                  Verified Discovery
                </div>
              </div>

              <h3 className="mt-7 font-[family:var(--font-space-grotesk)] text-3xl font-black leading-tight tracking-[-0.04em] text-white sm:text-4xl">
                Discover Legit Crypto Earning Sites
              </h3>

              <p className="mt-5 text-base leading-8 text-[#CBD5E1]">
                Tired of wasting time on scams and dead sites? Or maybe you just don't know where to start? RewardYield
                community reviews, ratings, and reports help you find the most
                trusted and rewarding platforms faster.
              </p>

              <div className="mt-7 space-y-4">
                {userFeatures.map((feature) => {
                  const Icon = feature.icon;

                  return (
                    <div key={feature.text} className="flex items-center gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#22C55E]/20 bg-[#22C55E]/10">
                        <Icon className="h-4 w-4 text-[#22C55E]" />
                      </div>
                      <p className="text-sm leading-7 text-[#CBD5E1]">
                        {feature.text}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8">
                <Link
                  href="/explore"
                  className="group/btn inline-flex w-full items-center justify-center text-center gap-2 rounded-2xl border border-white/10 bg-[#111827] px-6 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#F97316]/45 hover:bg-[#161F2A] hover:text-[#F97316] sm:w-auto"
                >
                  <Search className="h-5 w-5 transition-transform duration-300 group-hover/btn:scale-110" />
                  Explore the Directory
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}