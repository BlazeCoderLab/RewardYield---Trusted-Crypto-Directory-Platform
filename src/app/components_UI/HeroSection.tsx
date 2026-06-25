import Image from "next/image";
import Link from "next/link";
import {
    ArrowRight,
    BadgeCheck,
    Globe2,
    Rocket,
    Search,
    ShieldCheck,
    Sparkles,
    Users,
} from "lucide-react";

const stats = [
    {
        icon: Globe2,
        value: "1,000+",
        label: "Verified Websites",
    },
    {
        icon: Users,
        value: "10,000+",
        label: "Active Users",
    },
    {
        icon: ShieldCheck,
        value: "100%",
        label: "Scam-Free Focus",
    },
];

export default function HeroSection() {
    return (
        <section className="relative isolate overflow-hidden bg-[#0B0F14]">
        
            <div className="absolute inset-0 -z-20">
                <Image
                    src="/ui_assets/herosection_bg.png"
                    alt="RewardYield background"
                    fill
                    priority
                    className="object-fill object-center opacity-80"
                />
            </div>

          
            <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#0B0F14_0%,rgba(11,15,20,0.97)_34%,rgba(11,15,20,0.82)_58%,rgba(11,15,20,0.50)_100%)]" />

        
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0B0F14] to-transparent" />

            <div className="mx-auto grid min-h-[calc(100vh-72px)] max-w-[1180px] items-center gap-12 px-4 py-16 sm:px-5 lg:grid-cols-[1fr_0.9fr] lg:px-6 lg:py-20">
               
                <div className="relative z-10 max-w-[700px]">
                  
                    <div className="mb-5 inline-flex items-center text-center gap-2 rounded-full border border-[#F97316]/25 bg-[#111827]/80 px-4 py-2 text-sm font-semibold text-[#CBD5E1] backdrop-blur-xl">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#22C55E] shadow-[0_0_16px_rgba(34,197,94,0.9)]" />
                        Trusted & Verified Crypto Websites Listing
                        <Sparkles className="h-4 w-4 text-[#F97316]" />
                    </div>

                  
                    <h1 className="font-[family:var(--font-space-grotesk)] text-[40px] font-black leading-[1.03] tracking-[-0.045em] text-white sm:text-[54px] md:text-[62px] lg:text-[68px] xl:text-[74px]">
                        Where Crypto Earning Websites{" "}
                        <span className="block bg-gradient-to-r from-[#F97316] to-[#22C55E] bg-clip-text text-transparent">
                            Come to Shine
                        </span>
                    </h1>

                   
                    <p className="mt-6 max-w-[640px] text-base leading-8 text-[#CBD5E1] sm:text-lg">
                        RewardYield connects website owners with their ideal crypto audience
                        and helps users discover legit earning opportunities — all in one
                        trusted, community-driven platform.
                    </p>

                  
                    <div className="mt-6 inline-flex max-w-full flex-wrap items-center gap-2 rounded-2xl border border-[#22C55E]/20 bg-[#111827]/75 px-4 py-3 text-sm font-medium text-[#CBD5E1] backdrop-blur-xl">
                        <BadgeCheck className="h-5 w-5 shrink-0 text-[#22C55E]" />
                        <span>
                            Trusted by{" "}
                            <strong className="text-white">500+ website owners</strong> ·{" "}
                            <strong className="text-white">10,000+ users</strong> ·{" "}
                            <strong className="text-[#22C55E]">community verified</strong>
                        </span>
                    </div>

                    
                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                        <Link
                            href="/add-website"
                            className="group inline-flex items-center text-center justify-center gap-2 rounded-2xl bg-[#F97316] px-6 py-4 text-sm font-bold text-white shadow-[0_0_30px_rgba(249,115,22,0.24)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#EA580C] hover:shadow-[0_0_42px_rgba(249,115,22,0.38)]"
                        >
                            <Rocket className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                            List Your Website — It&apos;s Free
                            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>

                        <Link
                            href="/explore"
                            className="group inline-flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-[#111827]/85 px-6 py-4 text-sm font-bold text-white backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#F97316]/45 hover:bg-[#161F2A] hover:text-[#F97316]"
                        >
                            <Search className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
                            Explore Now
                        </Link>
                    </div>

                    <div className="mt-10 grid max-w-[720px] grid-cols-1 gap-4 sm:grid-cols-3">
                        {stats.map((item) => {
                            const Icon = item.icon;

                            return (
                                <div key={item.label} className="ry-stat-card group">
                                    <div className="ry-stat-card-inner flex-center sm:block">
                                        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#161F2A] transition-all duration-300 group-hover:bg-[#F97316] border border-[#F97316]/20">
                                            <Icon className="h-5 w-5 text-[#F97316] transition-all duration-300 group-hover:text-white" />
                                        </div>

                                        <p className="font-[family:var(--font-space-grotesk)] text-2xl font-black tracking-[-0.04em] text-white">
                                            {item.value}
                                        </p>

                                        <p className="mt-2 text-sm font-medium text-[#CBD5E1]">
                                            {item.label}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

               
                <div className="relative z-10 hidden lg:flex justify-end">
                    <Image
                        src="/ui_assets/main_right.webp"
                        alt="RewardYield hero visual"
                        width={760}
                        height={560}
                        priority
                        sizes="(min-width: 1280px) 620px, (min-width: 1024px) 540px, 0px"
                        className="h-auto w-full max-w-[540px] select-none object-contain xl:max-w-[620px]"
                    />
                </div>
            </div>
        </section>
    );
}