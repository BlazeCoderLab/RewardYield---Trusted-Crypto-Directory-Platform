import {
    ArrowRight,
    BadgeCheck,
    Bitcoin,
    MessageSquareText,
    Scale,
    SearchCheck,
    ShieldCheck,
    Users,
} from "lucide-react";

const trustPillars = [
    {
        icon: SearchCheck,
        title: "Human-Verified",
        text: "Every website is reviewed by real people before approval. No bots, no automation — just genuine oversight.",
        accent: "orange",
    },
    {
        icon: MessageSquareText,
        title: "Community-Powered",
        text: "Ratings, reviews, and reports come from real users. You decide what is trustworthy.",
        accent: "green",
    },
    {
        icon: Scale,
        title: "Fair & Transparent",
        text: "Supernova and Nebula slots are limited and first-come, first-served. No bidding wars or hidden auctions.",
        accent: "orange",
    },
    {
        icon: Bitcoin,
        title: "Crypto-Native",
        text: "Built for the crypto community. Pay with crypto, earn with crypto, and grow with crypto.",
        accent: "green",
    },
];

const proofItems = [
    {
        label: "Verified Review",
        value: "Manual",
    },
    {
        label: "User Signals",
        value: "Live",
    },
    {
        label: "Promotion Slots",
        value: "Limited",
    },
];

export default function TrustTransparencySection() {
    return (
        <section className="bg-[#0B0F14] px-4 py-14 sm:px-5 lg:px-6 lg:py-16">
            <div className="mx-auto max-w-[1180px]">
                <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
                    {/* Left Trust Panel */}
                    <div className="relative overflow-hidden rounded-[30px] border border-white/10 bg-[#111827] p-6 sm:p-7">
                        <div className="absolute right-[-80px] top-[-80px] h-[190px] w-[190px] rounded-full border border-[#F97316]/10" />
                        <div className="absolute right-[-38px] top-[-38px] h-[110px] w-[110px] rounded-full border border-[#22C55E]/10" />

                        <div className="relative">
                            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#22C55E]/20 bg-[#22C55E]/10 px-4 py-2 text-sm font-semibold text-[#CBD5E1]">
                                <ShieldCheck className="h-4 w-4 text-[#22C55E]" />
                                Built for the Community
                            </div>

                            <h2 className="font-[family:var(--font-space-grotesk)] text-3xl font-black tracking-[-0.04em] text-white sm:text-4xl lg:text-5xl">
                                Why Users Trust{" "}
                                <span className="bg-gradient-to-r from-[#F97316] to-[#22C55E] bg-clip-text text-transparent">
                                    RewardYield
                                </span>
                            </h2>

                            <p className="mt-4 text-base leading-7 text-[#CBD5E1]">
                                RewardYield combines manual verification, real community
                                feedback, transparent promotion rules, and crypto-native tools
                                to make discovery safer.
                            </p>

                            <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3">
                                {proofItems.map((item) => (
                                    <div
                                        key={item.label}
                                        className="rounded-2xl border border-white/10 bg-[#0B0F14] py-3 px-4"
                                    >
                                        <p className="font-[family:var(--font-space-grotesk)] text-lg font-black text-white sm:text-xl">
                                            {item.value}
                                        </p>
                                        <p className="mt-1 text-[11px] font-medium leading-4 text-[#CBD5E1] sm:text-xs">
                                            {item.label}
                                        </p>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-6 flex items-center gap-3 rounded-2xl border border-[#F97316]/15 bg-[#0B0F14]/70 p-4">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#161F2A]">
                                    <Users className="h-5 w-5 text-[#F97316]" />
                                </div>

                                <div>
                                    <p className="text-sm font-bold text-white">
                                        Trust is not claimed. It is earned.
                                    </p>
                                    <p className="mt-1 text-xs leading-5 text-[#CBD5E1]">
                                        Every review, rating, and report makes the directory better.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Verification Rows */}
                    <div className="space-y-3">
                        {trustPillars.map((item) => {
                            const Icon = item.icon;
                            const isGreen = item.accent === "green";

                            return (
                                <div
                                    key={item.title}
                                    className="group relative overflow-hidden rounded-[24px] border border-white/10 bg-[#111827] p-4 transition-all duration-300 hover:border-[#F97316]/40 hover:bg-[#161F2A] sm:p-5"
                                >
                                    {/* Full height left accent border */}
                                    <div
                                        className={`absolute left-0 top-0 h-full w-1 rounded-l-[24px] transition-all duration-300 ${isGreen ? "bg-[#22C55E]" : "bg-[#F97316]"
                                            }`}
                                    />

                                    <div className="flex items-center gap-4">
                                        <div
                                            className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border bg-[#0B0F14] transition-all duration-300 ${isGreen
                                                    ? "border-[#22C55E]/25 group-hover:bg-[#22C55E]"
                                                    : "border-[#F97316]/25 group-hover:bg-[#F97316]"
                                                }`}
                                        >
                                            <Icon
                                                className={`h-6 w-6 transition-all duration-300 group-hover:text-white ${isGreen ? "text-[#22C55E]" : "text-[#F97316]"
                                                    }`}
                                            />
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            <h3 className="font-[family:var(--font-space-grotesk)] text-xl font-black tracking-[-0.03em] text-white">
                                                {item.title}
                                            </h3>

                                            <p className="mt-2 text-sm leading-7 text-[#CBD5E1]">
                                                {item.text}
                                            </p>
                                        </div>

                                        {/* Fixed right action icons */}
                                        <div className="ml-auto hidden w-16 shrink-0 items-center justify-end gap-3 self-center sm:flex">
                                            <BadgeCheck
                                                className={`h-5 w-5 shrink-0 ${isGreen ? "text-[#22C55E]" : "text-[#F97316]"
                                                    }`}
                                            />

                                            <ArrowRight className="h-4 w-4 shrink-0 text-[#CBD5E1] opacity-40 transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#F97316] group-hover:opacity-100" />
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}