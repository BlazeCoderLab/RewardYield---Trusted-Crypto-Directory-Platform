import Link from "next/link";
import {
    ArrowRight,
    Box,
    Droplets,
    Link2,
    MousePointer2,
    Sparkles,
    type LucideIcon,
} from "lucide-react";

type Category = {
    title: string;
    text: string;
    count: string;
    href: string;
    icon: LucideIcon;
    accent: "orange" | "green";
};

const categories: Category[] = [
    {
        title: "Faucets",
        text: "Claim free crypto daily",
        count: "240+ sites",
        href: "/categories/faucets",
        icon: Droplets,
        accent: "orange",
    },
    {
        title: "Shortlinks",
        text: "Earn by sharing links",
        count: "180+ sites",
        href: "/categories/shortlinks",
        icon: Link2,
        accent: "green",
    },
    {
        title: "Offerwalls",
        text: "Complete tasks for rewards",
        count: "320+ sites",
        href: "/categories/offerwalls",
        icon: Box,
        accent: "orange",
    },
    {
        title: "PTC",
        text: "Get paid to view ads",
        count: "150+ sites",
        href: "/categories/ptc",
        icon: MousePointer2,
        accent: "green",
    },
    {
        title: "Other",
        text: "Mining, airdrops, and more",
        count: "110+ sites",
        href: "/categories/other",
        icon: Sparkles,
        accent: "orange",
    },
];

export default function CategoriesSection() {
    return (
        <section className="bg-[#0B0F14] px-4 py-14 sm:px-5 lg:px-6 lg:py-16">
            <div className="mx-auto max-w-[1180px]">
                {/* Header */}
                <div className="mb-9 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                    <div className="max-w-2xl">
                        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#F97316]/20 bg-[#111827] px-4 py-2 text-sm font-semibold text-[#CBD5E1]">
                            <Sparkles className="h-4 w-4 text-[#F97316]" />
                            Find Your Niche
                        </div>

                        <h2 className="font-[family:var(--font-space-grotesk)] text-3xl font-black tracking-[-0.04em] text-white sm:text-4xl lg:text-5xl">
                            Everything You Need{" "}
                            <span className="bg-gradient-to-r from-[#F97316] to-[#22C55E] bg-clip-text text-transparent">
                                All in One Place
                            </span>
                        </h2>

                        <p className="mt-4 max-w-xl text-base leading-7 text-[#CBD5E1]">
                            Explore trusted crypto earning websites by category and find the
                            opportunities that match your goals.
                        </p>
                    </div>

                    <Link
                        href="/categories"
                        className="group inline-flex w-fit items-center gap-2 rounded-2xl border border-white/10 bg-[#111827] px-5 py-3 text-sm font-bold text-white transition-all duration-300 hover:border-[#F97316]/45 hover:bg-[#161F2A] hover:text-[#F97316]"
                    >
                        View All Categories
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                </div>

                {/* Category Tiles */}
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
                    {categories.map((item) => {
                        const Icon = item.icon;
                        const isGreen = item.accent === "green";

                        return (
                            <Link
                                key={item.title}
                                href={item.href}
                                className="group relative overflow-hidden rounded-[22px] border border-white/10 bg-[#111827] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F97316]/45 hover:bg-[#161F2A] sm:p-5"
                            >
                                <div
                                    className={`absolute left-4 right-4 top-0 h-px opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${isGreen
                                            ? "bg-gradient-to-r from-transparent via-[#22C55E]/70 to-transparent"
                                            : "bg-gradient-to-r from-transparent via-[#F97316]/70 to-transparent"
                                        }`}
                                />

                                <div className="flex items-start justify-between gap-3">
                                    <div
                                        className={`flex h-11 w-11 items-center justify-center rounded-2xl border bg-[#0B0F14] transition-all duration-300 group-hover:scale-[1.04] sm:h-12 sm:w-12 ${isGreen
                                                ? "border-[#22C55E]/25 group-hover:border-[#22C55E]/60"
                                                : "border-[#F97316]/25 group-hover:border-[#F97316]/60"
                                            }`}
                                    >
                                        <Icon
                                            className={`h-5 w-5 transition-all duration-300 sm:h-6 sm:w-6 ${isGreen ? "text-[#22C55E]" : "text-[#F97316]"
                                                }`}
                                        />
                                    </div>

                                    <ArrowRight className="mt-1 h-4 w-4 text-[#CBD5E1] opacity-45 transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#F97316] group-hover:opacity-100" />
                                </div>

                                <h3 className="mt-4 font-[family:var(--font-space-grotesk)] text-lg font-black tracking-[-0.04em] text-white sm:text-xl lg:text-2xl">
                                    {item.title}
                                </h3>

                                <p className="mt-1.5 min-h-[40px] text-xs leading-5 text-[#CBD5E1] sm:text-sm sm:leading-6">
                                    {item.text}
                                </p>

                                <div className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#22C55E]/15 bg-[#22C55E]/10 px-2.5 py-1.5 text-[11px] font-bold text-[#22C55E] sm:px-3 sm:text-xs">
                                    <span className="h-1.5 w-1.5 rounded-full bg-[#22C55E]" />
                                    {item.count}
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}