import { Compass, HeartHandshake, Rocket, Search, ShieldCheck } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Explore",
    text: "Browse verified crypto earning websites by category, filters, and real reviews.",
    accent: "orange",
  },
  {
    icon: HeartHandshake,
    title: "Engage",
    text: "Like, review, and report websites to help build a safer community directory.",
    accent: "green",
  },
  {
    icon: Rocket,
    title: "Grow",
    text: "Users find earning opportunities while owners gain targeted crypto traffic.",
    accent: "orange",
  },
];

export default function HowItWorksSection() {
  return (
    <section className="relative overflow-hidden bg-[#0B0F14] px-4 py-14 sm:px-5 lg:px-6 lg:py-16">
      <div className="mx-auto max-w-[1180px]">
        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#F97316]/20 bg-[#111827] px-4 py-2 text-sm font-semibold text-[#CBD5E1]">
            <ShieldCheck className="h-4 w-4 text-[#22C55E]" />
            The RewardYield Way
          </div>

          <h2 className="font-[family:var(--font-space-grotesk)] text-3xl font-black tracking-[-0.04em] text-white sm:text-4xl lg:text-5xl">
            Discover. Verify.{" "}
            <span className="bg-gradient-to-r from-[#F97316] to-[#22C55E] bg-clip-text text-transparent">
              Grow.
            </span>
          </h2>

          <p className="mt-4 text-base leading-7 text-[#CBD5E1]">
            A simple path for users to find trusted sites and owners to earn real visibility.
          </p>
        </div>

        {/* Desktop Process */}
        <div className="relative mt-12 hidden lg:block">
        
        

          <div className="grid grid-cols-3 gap-10">
            {steps.map((step) => {
              const Icon = step.icon;
              const isGreen = step.accent === "green";

              return (
                <div key={step.title} className="group relative text-center">
                  <div
                    className={`mx-auto flex h-[88px] w-[88px] items-center justify-center rounded-full border bg-[#111827] transition-all duration-300 ${
                      isGreen
                        ? "border-[#22C55E]/25 group-hover:border-[#22C55E]/60"
                        : "border-[#F97316]/25 group-hover:border-[#F97316]/60"
                    }`}
                  >
                    <div
                      className={`flex h-[58px] w-[58px] items-center justify-center rounded-full bg-[#161F2A] transition-all duration-300 ${
                        isGreen
                          ? "group-hover:bg-[#22C55E]"
                          : "group-hover:bg-[#F97316]"
                      }`}
                    >
                      <Icon
                        className={`h-6 w-6 transition-all duration-300 group-hover:text-white ${
                          isGreen ? "text-[#22C55E]" : "text-[#F97316]"
                        }`}
                      />
                    </div>
                  </div>

                  <h3 className="mt-5 font-[family:var(--font-space-grotesk)] text-2xl font-black tracking-[-0.03em] text-white">
                    {step.title}
                  </h3>

                  <p className="mx-auto mt-3 max-w-[300px] text-sm leading-7 text-[#CBD5E1]">
                    {step.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile Process */}
        <div className="relative mt-10 space-y-7 lg:hidden">
          <div className="absolute left-[31px] top-12 bottom-12 w-px bg-gradient-to-b from-[#F97316] via-[#F97316]/70 to-[#22C55E]" />

          {steps.map((step, index) => {
            const Icon = step.icon;
            const isGreen = step.accent === "green";

            return (
              <div key={step.title} className="relative flex gap-4">
                <div
                  className={`relative z-10 flex h-16 w-16 shrink-0 items-center justify-center rounded-full border bg-[#111827] ${
                    isGreen ? "border-[#22C55E]/35" : "border-[#F97316]/35"
                  }`}
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#161F2A]">
                    <Icon className={`h-5 w-5 ${isGreen ? "text-[#22C55E]" : "text-[#F97316]"}`} />
                  </div>
                </div>

                <div className="pt-1">
                  <div className="mb-1 flex items-center gap-2">
                    <Compass className="h-3.5 w-3.5 text-[#F97316]" />
                    <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#22C55E]">
                      {index === 0 ? "Start" : index === 1 ? "Community" : "Result"}
                    </span>
                  </div>

                  <h3 className="font-[family:var(--font-space-grotesk)] text-xl font-black tracking-[-0.03em] text-white">
                    {step.title}
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-[#CBD5E1]">
                    {step.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}