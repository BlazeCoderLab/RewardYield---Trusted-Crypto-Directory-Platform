import Link from "next/link";
import {
    ArrowRight,
    BadgeCheck,
    MessageCircle,
    Rocket,
    ShieldCheck,
    Sparkles,
    Users,
    Zap,
} from "lucide-react";

export default function FinalCTASection() {
    return (
        <section className="bg-[#0B0F14] px-4 py-14 sm:px-5 lg:px-6 lg:py-16">
            <div className="mx-auto max-w-[1180px]">
                <div className="relative overflow-hidden rounded-[34px] border border-white/10 bg-[#111827]">
                    {/* Internal Banner Background Only */}
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(249,115,22,0.22),transparent_32%),radial-gradient(circle_at_82%_36%,rgba(34,197,94,0.14),transparent_34%),linear-gradient(135deg,rgba(22,31,42,0.98),rgba(17,24,39,0.96))]" />

                    {/* Grid texture inside CTA */}
                    <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:42px_42px] opacity-40" />

                    {/* Decorative rings */}
                    <div className="pointer-events-none absolute -right-20 -top-20 h-[260px] w-[260px] rounded-full border border-[#F97316]/15" />
                    <div className="pointer-events-none absolute -right-10 -top-10 h-[160px] w-[160px] rounded-full border border-[#22C55E]/15" />

                    <div className="relative grid gap-8 p-6 sm:p-8 lg:grid-cols-[1fr_0.72fr] lg:items-center lg:p-10">
                        {/* Left Content */}
                        <div>
                            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#F97316]/20 bg-[#0B0F14]/70 px-4 py-2 text-sm font-semibold text-[#CBD5E1] backdrop-blur-xl">
                                <Sparkles className="h-4 w-4 text-[#F97316]" />
                                Join the Movement
                            </div>

                            <h2 className="font-[family:var(--font-space-grotesk)] text-4xl font-black leading-[1.04] tracking-[-0.05em] text-white sm:text-5xl lg:text-6xl">
                                Ready to Grow{" "}
                                <span className="bg-gradient-to-r from-[#F97316] to-[#22C55E] bg-clip-text text-transparent">
                                    Together?
                                </span>
                            </h2>

                            <p className="mt-5 max-w-2xl text-base leading-8 text-[#CBD5E1] sm:text-lg">
                                Whether you&apos;re a website owner looking for an audience or a
                                user searching for trustworthy platforms — RewardYield is your
                                home.
                            </p>

                            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                                <Link
                                    href="/add-website"
                                    className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-[#F97316] px-6 py-4 text-sm font-bold text-white shadow-[0_0_28px_rgba(249,115,22,0.24)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#EA580C] hover:shadow-[0_0_40px_rgba(249,115,22,0.36)]"
                                >
                                    <Rocket className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                                    List Your Website
                                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                                </Link>

                                <Link
                                    href="/community"
                                    className="group inline-flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-[#0B0F14]/70 px-6 py-4 text-sm font-bold text-white backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F97316]/45 hover:bg-[#161F2A] hover:text-[#F97316]"
                                >
                                    <MessageCircle className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
                                    Join Our Community
                                </Link>
                            </div>
                        </div>

                        {/* Right Proof Cluster */}
                        <div className="relative">
                            <div className="rounded-[28px] border border-white/10 bg-[#0B0F14]/65 p-5 backdrop-blur-xl">
                                {/* Header */}
                                <div className="grid grid-cols-[1fr_auto] items-center gap-5 border-b border-white/10 pb-5">
                                    <div>
                                        <p className="text-sm font-semibold text-[#CBD5E1]">
                                            RewardYield Network
                                        </p>
                                        <h3 className="mt-1 font-[family:var(--font-space-grotesk)] text-2xl font-black tracking-[-0.04em] text-white">
                                            Built for trust
                                        </h3>
                                    </div>

                                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#F97316]">
                                        <Zap className="h-7 w-7 text-white" />
                                    </div>
                                </div>

                                {/* Proof Rows */}
                                <div className="mt-5 space-y-3">
                                    <div className="grid grid-cols-[48px_1fr_auto] items-center gap-4 rounded-2xl border border-white/10 bg-[#111827] p-4">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#161F2A]">
                                            <ShieldCheck className="h-5 w-5 text-[#22C55E]" />
                                        </div>

                                        <div className="min-w-0">
                                            <p className="text-sm font-bold leading-none text-white">
                                                Verified websites
                                            </p>
                                            <p className="mt-1.5 text-xs leading-none text-[#CBD5E1]">
                                                Reviewed before approval
                                            </p>
                                        </div>

                                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#22C55E]/10">
                                            <BadgeCheck className="h-5 w-5 text-[#22C55E]" />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-[48px_1fr_auto] items-center gap-4 rounded-2xl border border-white/10 bg-[#111827] p-4">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#161F2A]">
                                            <Users className="h-5 w-5 text-[#F97316]" />
                                        </div>

                                        <div className="min-w-0">
                                            <p className="text-sm font-bold leading-none text-white">
                                                Community powered
                                            </p>
                                            <p className="mt-1.5 text-xs leading-none text-[#CBD5E1]">
                                                Reviews, likes, and reports
                                            </p>
                                        </div>

                                        <div className="flex h-9 min-w-14 items-center justify-center rounded-xl bg-[#22C55E]/10 px-3">
                                            <span className="text-xs font-bold text-[#22C55E]">Live</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Stats */}
                                <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-3">
                                    <div className="rounded-2xl border border-white/10 bg-[#111827] p-4 text-center">
                                        <p className="font-[family:var(--font-space-grotesk)] text-2xl font-black leading-none text-white">
                                            1k+
                                        </p>
                                        <p className="mt-2 text-xs text-[#CBD5E1]">Sites</p>
                                    </div>

                                    <div className="rounded-2xl border border-white/10 bg-[#111827] p-4 text-center">
                                        <p className="font-[family:var(--font-space-grotesk)] text-2xl font-black leading-none text-white">
                                            10k+
                                        </p>
                                        <p className="mt-2 text-xs text-[#CBD5E1]">Users</p>
                                    </div>

                                    <div className="rounded-2xl border border-white/10 bg-[#111827] p-4 text-center">
                                        <p className="font-(--font-space-grotesk) text-2xl font-black leading-none text-[#22C55E]">
                                            24/7
                                        </p>
                                        <p className="mt-2 text-xs text-[#CBD5E1]">Access</p>
                                    </div>
                                </div>

                                {/* Bottom Tag */}
                                <div className="mt-5 inline-flex rounded-full border border-[#F97316]/20 bg-[#0B0F14] px-4 py-2 text-xs font-bold text-[#F97316]">
                                    Crypto earning starts here
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}