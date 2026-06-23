"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  ExternalLink,
  Flame,
  Heart,
  ShieldCheck,
  Star,
  TrendingUp,
} from "lucide-react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const featuredWebsites = [
  {
    name: "CryptoFaucetHub",
    category: "Faucets",
    rating: "4.9",
    reviews: "1.2k",
    likes: "8.4k",
    tag: "Top Rated",
    rank: "#01",
    score: "98%",
    logo: "/ui_assets/feature site/image.png",
    href: "/websites/crypto-faucet-hub",
  },
  {
    name: "AirdropFinder",
    category: "Airdrops",
    rating: "4.8",
    reviews: "940",
    likes: "6.7k",
    tag: "Trending",
    rank: "#02",
    score: "96%",
    logo: "/ui_assets/feature site/image.png",
    href: "/websites/airdrop-finder",
  },
  {
    name: "EarnCryptoZone",
    category: "Offerwalls",
    rating: "4.7",
    reviews: "810",
    likes: "5.9k",
    tag: "Verified",
    rank: "#03",
    score: "94%",
    logo: "/ui_assets/feature site/image.png",
    href: "/websites/earn-crypto-zone",
  },
  {
    name: "ShortLinkPay",
    category: "Shortlinks",
    rating: "4.8",
    reviews: "690",
    likes: "4.8k",
    tag: "Popular",
    rank: "#04",
    score: "92%",
    logo: "/ui_assets/feature site/image.png",
    href: "/websites/shortlink-pay",
  },
  {
    name: "View2Earn",
    category: "PTC",
    rating: "4.6",
    reviews: "520",
    likes: "3.9k",
    tag: "Community Pick",
    rank: "#05",
    score: "90%",
    logo: "/ui_assets/feature site/image.png",
    href: "/websites/view2earn",
  },
];

export default function FeaturedWebsitesSection() {
  return (
    <section className="relative overflow-hidden bg-[#0B0F14] px-4 py-14 sm:px-5 lg:px-6 lg:py-16">
      <div className="mx-auto max-w-[1180px]">
        {/* Header */}
        <div className="mb-9 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#F97316]/20 bg-[#111827] px-4 py-2 text-sm font-semibold text-[#CBD5E1]">
              <Flame className="h-4 w-4 text-[#F97316]" />
              Community Favorites
            </div>

            <h2 className="font-[family:var(--font-space-grotesk)] text-3xl font-black tracking-[-0.04em] text-white sm:text-4xl lg:text-5xl">
              What the Community{" "}
              <span className="bg-gradient-to-r from-[#F97316] to-[#22C55E] bg-clip-text text-transparent">
                Loves Right Now
              </span>
            </h2>

            <p className="mt-4 max-w-xl text-base leading-7 text-[#CBD5E1]">
              Highest-rated, most-liked, and best-reviewed crypto earning sites
              from the RewardYield community.
            </p>
          </div>

          <Link
            href="/explore"
            className="group inline-flex w-fit items-center gap-2 rounded-2xl border border-white/10 bg-[#111827] px-5 py-3 text-sm font-bold text-white transition-all duration-300 hover:border-[#F97316]/45 hover:bg-[#161F2A] hover:text-[#F97316]"
          >
            See All Websites
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Carousel */}
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="relative w-full sm:px-14"
        >
          <CarouselContent className="-ml-4 py-4">
            {featuredWebsites.map((site) => (
              <CarouselItem
                key={site.name}
                className="pl-4 md:basis-1/2 lg:basis-1/3"
              >
                <article className="group relative h-full overflow-hidden rounded-[28px] border border-white/10 bg-[#111827] p-[1px] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F97316]/40">
                  <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#F97316]/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                  <div className="relative h-full overflow-hidden rounded-[27px] bg-[linear-gradient(180deg,rgba(22,31,42,0.96),rgba(17,24,39,0.96))] p-5">
                    {/* Subtle circles */}
                    <div className="pointer-events-none absolute right-[-70px] top-[-70px] h-[170px] w-[170px] rounded-full border border-[#F97316]/10" />
                    <div className="pointer-events-none absolute right-[-35px] top-[-35px] h-[100px] w-[100px] rounded-full border border-[#22C55E]/10" />

                    {/* Top */}
                    <div className="relative flex items-start justify-between gap-4">
                      <div className="flex min-w-0 items-center gap-3">
                        {/* Site Logo */}
                        <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#F97316]/25 bg-[#0B0F14] ">
                          <Image
                            src={site.logo}
                            alt={`${site.name} logo`}
                            fill
                            className="object-contain p-1"
                          />

                          <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#22C55E]">
                            <BadgeCheck className="h-3.5 w-3.5 text-white" />
                          </span>
                        </div>

                        <div className="min-w-0">
                          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F97316]">
                            {site.rank} Featured
                          </p>

                          <h3 className="mt-1 truncate font-[family:var(--font-space-grotesk)] text-[22px] font-black tracking-[-0.04em] text-white">
                            {site.name}
                          </h3>

                          <p className="mt-1 text-sm font-semibold text-[#CBD5E1]">
                            {site.category}
                          </p>
                        </div>
                      </div>

                      <span className="shrink-0 rounded-full border border-[#22C55E]/20 bg-[#22C55E]/10 px-3 py-1.5 text-xs font-bold text-[#22C55E]">
                        {site.tag}
                      </span>
                    </div>

                    {/* Metrics */}
                    <div className="relative mt-6 grid grid-cols-3 overflow-hidden rounded-2xl border border-white/10 bg-[#0B0F14]/70">
                      <div className="p-3">
                        <p className="text-xs font-medium text-[#CBD5E1]">
                          Rating
                        </p>
                        <div className="mt-1 flex items-center gap-1.5">
                          <Star className="h-4 w-4 fill-[#F97316] text-[#F97316]" />
                          <span className="font-bold text-white">
                            {site.rating}
                          </span>
                        </div>
                      </div>

                      <div className="border-x border-white/10 p-3">
                        <p className="text-xs font-medium text-[#CBD5E1]">
                          Reviews
                        </p>
                        <p className="mt-1 font-bold text-white">
                          {site.reviews}
                        </p>
                      </div>

                      <div className="p-3">
                        <p className="text-xs font-medium text-[#CBD5E1]">
                          Likes
                        </p>
                        <div className="mt-1 flex items-center gap-1.5">
                          <Heart className="h-4 w-4 fill-[#F97316] text-[#F97316]" />
                          <span className="font-bold text-white">
                            {site.likes}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Trust Score */}
                    <div className="mt-5 rounded-2xl border border-white/10 bg-[#0B0F14]/45 p-4">
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-2">
                          <ShieldCheck className="h-4 w-4 text-[#22C55E]" />
                          <span className="text-sm font-semibold text-white">
                            Trust Score
                          </span>
                        </div>

                        <span className="text-sm font-black text-[#22C55E]">
                          {site.score}
                        </span>
                      </div>

                      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#161F2A]">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#F97316] to-[#22C55E]"
                          style={{ width: site.score }}
                        />
                      </div>
                    </div>

                    {/* Bottom */}
                    <div className="mt-5 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-2 text-sm font-medium text-[#CBD5E1]">
                        <TrendingUp className="h-4 w-4 text-[#22C55E]" />
                        Actively reviewed
                      </div>

                      <Link
                        href={site.href}
                        className="group/btn inline-flex items-center justify-center gap-2 rounded-xl bg-[#F97316] px-4 py-2.5 text-sm font-bold text-white transition-all duration-300 hover:bg-[#EA580C]"
                      >
                        Visit
                        <ExternalLink className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              </CarouselItem>
            ))}
          </CarouselContent>

          {/* Left / Right Arrows */}
          <CarouselPrevious className="z-20 hidden h-12 w-12 border border-white/10 bg-[#111827] text-white transition-all duration-300 hover:border-[#F97316]/45 hover:bg-[#161F2A] hover:text-[#F97316] sm:flex sm:left-0 lg:-left-2" />

          <CarouselNext className="z-20 hidden h-12 w-12 border border-white/10 bg-[#111827] text-white transition-all duration-300 hover:border-[#F97316]/45 hover:bg-[#161F2A] hover:text-[#F97316] sm:flex sm:right-0 lg:-right-2" />
        </Carousel>
      </div>
    </section>
  );
}