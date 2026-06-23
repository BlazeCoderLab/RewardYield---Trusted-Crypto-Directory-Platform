import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BadgeCheck,
  Gamepad2,
  MessageCircle,
  Send,
  ShieldCheck,
} from "lucide-react";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Categories", href: "/categories" },
  { label: "Explore", href: "/explore" },
  { label: "Contact", href: "/contact" },
];

const ownerLinks = [
  { label: "Add Your Website", href: "/add-website" },
  { label: "VIP Promotion", href: "/vip-promotion" },
  { label: "Prime Promotion", href: "/prime-promotion" },
  { label: "Banner Ads", href: "/banner-ads" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms-of-service" },
  { label: "DMCA", href: "/dmca" },
];

const socialLinks = [
  { label: "X", href: "https://twitter.com", iconText: "𝕏" },
  { label: "Telegram", href: "https://telegram.org", icon: Send },
  { label: "Discord", href: "https://discord.com", icon: Gamepad2 },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-white/10 bg-[#0B0F14]">
      <div className="mx-auto max-w-[1180px] px-4 py-10 sm:px-5 lg:px-6 lg:py-12">
        
        <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.9fr_1fr]">
       
          <div>
            <Link href="/" className="inline-flex items-center">
              <Image
                src="/logo/rewardyield-logo.png"
                alt="RewardYield Logo"
                width={210}
                height={54}
                className="h-auto w-[180px] object-contain"
              />
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-[#CBD5E1]">
              The trusted directory for crypto earning websites. Discover
              verified platforms, read real reviews, and grow with the
              RewardYield community.
            </p>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
          
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#22C55E]/20 bg-[#22C55E]/10 px-3 py-1.5 text-xs font-bold text-[#22C55E]">
                <BadgeCheck className="h-4 w-4" />
                Community Verified
              </span>
            </div>
          </div>

          <div>
            <h3 className="font-[family:var(--font-space-grotesk)] text-lg font-black tracking-[-0.03em] text-white">
              Quick Links
            </h3>

            <ul className="mt-5 space-y-3">
              {quickLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-sm font-medium text-[#CBD5E1] transition-all duration-300 hover:text-[#F97316]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]/45 transition-all duration-300 group-hover:bg-[#F97316]" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-[family:var(--font-space-grotesk)] text-lg font-black tracking-[-0.03em] text-white">
              For Owners
            </h3>

            <ul className="mt-5 space-y-3">
              {ownerLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-sm font-medium text-[#CBD5E1] transition-all duration-300 hover:text-[#F97316]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#22C55E]/55 transition-all duration-300 group-hover:bg-[#22C55E]" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        
          <div>
            <h3 className="font-[family:var(--font-space-grotesk)] text-lg font-black tracking-[-0.03em] text-white">
              Legal & Social
            </h3>

            <ul className="mt-5 space-y-3">
              {legalLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm font-medium text-[#CBD5E1] transition-all duration-300 hover:text-[#F97316]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map((item) => {
                const Icon = item.icon;

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={item.label}
                    className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-[#111827] text-[#CBD5E1] transition-all duration-300 hover:border-[#F97316]/45 hover:bg-[#161F2A] hover:text-[#F97316]"
                  >
                    {Icon ? (
                      <Icon className="h-5 w-5" />
                    ) : (
                      <span className="text-lg font-black">{item.iconText}</span>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-9 flex flex-col gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-[#CBD5E1]">
            © {currentYear}{" "}
            <span className="font-semibold text-white">RewardYield</span>. All
            rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[#CBD5E1]">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#22C55E] shadow-[0_0_12px_rgba(34,197,94,0.9)]" />
              Live Directory
            </span>

            <span className="hidden h-1 w-1 rounded-full bg-white/25 sm:block" />

            <span>Crypto-native. Community-first.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}