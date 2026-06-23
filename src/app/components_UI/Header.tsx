"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  BadgeCheck,
  ChevronDown,
  LogIn,
  Menu,
  Rocket,
  ShieldCheck,
  X,
} from "lucide-react";

type DropdownItem = {
  label: string;
  href: string;
};

type NavItem = {
  label: string;
  href?: string;
  dropdown?: DropdownItem[];
};

const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Websites",
    dropdown: [
      { label: "Crypto Faucets", href: "/websites/crypto-faucets" },
      { label: "Airdrops", href: "/websites/airdrops" },
      { label: "Mining Platforms", href: "/websites/mining" },
      { label: "Reward Platforms", href: "/websites/rewards" },
    ],
  },
  {
    label: "Categories",
    dropdown: [
      { label: "Verified Sites", href: "/categories/verified" },
      { label: "High Reward", href: "/categories/high-reward" },
      { label: "New Listings", href: "/categories/new" },
      { label: "Top Rated", href: "/categories/top-rated" },
    ],
  },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Blog", href: "/blog" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>("Websites");

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#0B0F14]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[72px] items-center justify-between px-4 sm:px-5 lg:px-6">
       
          <Link href="/" className="flex shrink-0 items-center gap-3">
            
            <Image
             src="/logo/rewardyield-logo.png"
              alt="RewardYield"
              width={190}
              height={46}
              priority
              className="h-auto w-[155px] object-contain sm:w-[175px]"
            />
          </Link>

          
          <nav className="hidden items-center gap-1 xl:flex">
            {navItems.map((item) => (
              <div key={item.label} className="group relative">
                {item.dropdown ? (
                  <button
                    type="button"
                    className="flex items-center gap-1.5 rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#CBD5E1] transition-all duration-200 hover:bg-[#161F2A] hover:text-[#F97316]"
                  >
                    {item.label}
                    <ChevronDown className="h-4 w-4 transition-transform duration-200 group-hover:rotate-180" />
                  </button>
                ) : (
                  <Link
                    href={item.href || "#"}
                    className="block rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#CBD5E1] transition-all duration-200 hover:bg-[#161F2A] hover:text-[#F97316]"
                  >
                    {item.label}
                  </Link>
                )}

                {item.dropdown && (
                  <div className="invisible absolute left-0 top-full mt-3 w-[240px] translate-y-2 rounded-2xl border border-[#F97316]/15 bg-[#111827] p-2 opacity-0 shadow-2xl shadow-black/40 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    {/* <div className="mb-2 flex items-center gap-2 rounded-xl bg-[#0B0F14] px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#22C55E]">
                      <BadgeCheck className="h-3.5 w-3.5" />
                      Verified
                    </div> */}

                    {item.dropdown.map((dropdownItem) => (
                      <Link
                        key={dropdownItem.label}
                        href={dropdownItem.href}
                        className="block rounded-xl px-3.5 py-3 text-sm font-medium text-[#CBD5E1] transition-all duration-200 hover:bg-[#161F2A] hover:pl-4 hover:text-[#F97316]"
                      >
                        {dropdownItem.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          
          <div className="hidden shrink-0 items-center gap-2 xl:flex">
            <Link
              href="/login"
              className="group inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#111827] px-4 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:border-[#F97316]/50 hover:bg-[#161F2A] hover:text-[#F97316]"
            >
              <LogIn className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
              Login
            </Link>

            <Link
              href="/register"
              className="group inline-flex items-center gap-2 rounded-xl bg-[#F97316] px-4 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#EA580C]"
            >
              Get Started
              <Rocket className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#111827] text-white transition-all duration-200 hover:border-[#F97316]/50 hover:bg-[#161F2A] hover:text-[#F97316] xl:hidden"
            aria-label="Open mobile menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

     
      <div
        onClick={() => setMobileOpen(false)}
        className={`fixed inset-0 z-[80] bg-black/65 backdrop-blur-sm transition-opacity duration-300 xl:hidden ${
          mobileOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        className={`fixed right-0 top-0 z-[90] h-dvh w-[340px] max-w-[88vw] overflow-y-auto border-l border-[#F97316]/15 bg-[#0B0F14] shadow-2xl shadow-black/60 transition-transform duration-300 ease-out xl:hidden ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="sticky top-0 z-10 flex h-[72px] items-center justify-between border-b border-white/10 bg-[#0B0F14]/95 px-4 backdrop-blur-xl">
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2"
          >
            <Image
              src="/logo/rewardyield-logo.png"
              alt="RewardYield"
              width={160}
              height={42}
              className="h-auto w-[145px] object-contain"
            />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#111827] text-white transition-all duration-200 hover:border-[#F97316]/50 hover:bg-[#161F2A] hover:text-[#F97316]"
            aria-label="Close mobile menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="px-4 py-5">
          <div className="mb-5 rounded-2xl border border-[#F97316]/15 bg-[#111827] p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#161F2A]">
                <ShieldCheck className="h-5 w-5 text-[#22C55E]" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">
                  Trusted Crypto Listings
                </p>
                <p className="mt-0.5 text-xs text-[#CBD5E1]">
                  Verified reward websites only
                </p>
              </div>
            </div>
          </div>

          <nav className="space-y-2">
            {navItems.map((item) => {
              const isOpen = openDropdown === item.label;

              if (item.dropdown) {
                return (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-white/10 bg-[#111827]"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setOpenDropdown(isOpen ? null : item.label)
                      }
                      className="flex w-full items-center justify-between rounded-2xl px-4 py-3.5 text-left text-sm font-semibold text-white transition-all duration-200 hover:bg-[#161F2A] hover:text-[#F97316]"
                    >
                      {item.label}
                      <ChevronDown
                        className={`h-4 w-4 text-[#F97316] transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <div
                      className={`grid transition-all duration-300 ease-in-out ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="space-y-1 px-2 pb-2">
                          {item.dropdown.map((dropdownItem) => (
                            <Link
                              key={dropdownItem.label}
                              href={dropdownItem.href}
                              onClick={() => setMobileOpen(false)}
                              className="block rounded-xl px-3 py-3 text-sm font-medium text-[#CBD5E1] transition-all duration-200 hover:bg-[#161F2A] hover:pl-4 hover:text-[#F97316]"
                            >
                              {dropdownItem.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.label}
                  href={item.href || "#"}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-2xl border border-white/10 bg-[#111827] px-4 py-3.5 text-sm font-semibold text-[#CBD5E1] transition-all duration-200 hover:border-[#F97316]/30 hover:bg-[#161F2A] hover:text-[#F97316]"
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-6 grid grid-cols-1 gap-3">
            <Link
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="group inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#111827] px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:border-[#F97316]/50 hover:bg-[#161F2A] hover:text-[#F97316]"
            >
              <LogIn className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
              Login
            </Link>

            <Link
              href="/register"
              onClick={() => setMobileOpen(false)}
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#F97316] px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#EA580C]"
            >
              Get Started
              <Rocket className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
}