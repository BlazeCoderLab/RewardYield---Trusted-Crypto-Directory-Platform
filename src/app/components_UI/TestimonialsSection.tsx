"use client";

import { useEffect, useRef, useState } from "react";
import Autoplay from "embla-carousel-autoplay";
import {
  BadgeCheck,
  Quote,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
} from "lucide-react";

import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

const testimonials = [
  {
    name: "Alex Rivera",
    role: "Faucet Owner",
    type: "Website Owner",
    initials: "AR",
    result: "15x Traffic",
    quote:
      "RewardYield brought 15x more traffic to my faucet site in the first month. The Supernova placement is a game-changer.",
    accent: "orange",
  },
  {
    name: "Maria Chen",
    role: "Crypto Enthusiast",
    type: "User",
    initials: "MC",
    result: "Scam Avoided",
    quote:
      "I wasted months on scam offerwalls. RewardYield helped me find sites that actually pay. The reviews saved me.",
    accent: "green",
  },
  {
    name: "James Kim",
    role: "Beginner",
    type: "New User",
    initials: "JK",
    result: "Easy Start",
    quote:
      "I just started in crypto and had no idea where to start. RewardYield made it simple to find legit earning opportunities.",
    accent: "orange",
  },
];

export default function TestimonialsSection() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  const autoplay = useRef(
    Autoplay({
      delay: 3500,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
    })
  );

  useEffect(() => {
    if (!api) return;

    const onSelect = () => {
      setCurrent(api.selectedScrollSnap());
    };

    onSelect();
    api.on("select", onSelect);

    return () => {
      api.off("select", onSelect);
    };
  }, [api]);

  return (
    <section className="bg-[#0B0F14] px-4 py-14 sm:px-5 lg:px-6 lg:py-16">
      <div className="mx-auto max-w-[1180px]">
        {/* Header */}
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#F97316]/20 bg-[#111827] px-4 py-2 text-sm font-semibold text-[#CBD5E1]">
            <Sparkles className="h-4 w-4 text-[#F97316]" />
            Real Stories, Real Results
          </div>

          <h2 className="font-[family:var(--font-space-grotesk)] text-3xl font-black tracking-[-0.04em] text-white sm:text-4xl lg:text-5xl">
            What Our{" "}
            <span className="bg-gradient-to-r from-[#F97316] to-[#22C55E] bg-clip-text text-transparent">
              Community Says
            </span>
          </h2>

          <p className="mt-4 text-base leading-7 text-[#CBD5E1]">
            Real feedback from website owners, crypto earners, and new users
            discovering trusted opportunities.
          </p>
        </div>

        {/* Testimonials Carousel */}
        <Carousel
          setApi={setApi}
          plugins={[autoplay.current]}
          opts={{
            align: "start",
            loop: true,
            duration: 35,
          }}
          className="mx-auto max-w-[1040px]"
        >
          <CarouselContent className="-ml-4 py-3">
            {testimonials.map((item) => {
              const isGreen = item.accent === "green";

              return (
                <CarouselItem
                  key={item.name}
                  className="basis-full pl-4 lg:basis-1/2"
                >
                  <article className="group relative h-full overflow-hidden rounded-[30px] border border-white/10 bg-[#111827] p-[1px] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F97316]/40">
                    <div
                      className={`absolute left-0 top-0 h-full w-1 ${
                        isGreen ? "bg-[#22C55E]" : "bg-[#F97316]"
                      }`}
                    />

                    <div className="relative flex h-full flex-col overflow-hidden rounded-[29px] bg-[linear-gradient(180deg,rgba(22,31,42,0.96),rgba(17,24,39,0.96))] p-5 sm:p-6">
                      {/* Subtle design circles */}
                      <div className="pointer-events-none absolute right-[-70px] top-[-70px] h-[170px] w-[170px] rounded-full border border-[#F97316]/10" />
                      <div className="pointer-events-none absolute right-[-35px] top-[-35px] h-[100px] w-[100px] rounded-full border border-[#22C55E]/10" />

                      <div className="relative flex h-full flex-col">
                        {/* Top */}
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex min-w-0 items-center gap-3">
                            <div
                              className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border bg-[#0B0F14] font-[family:var(--font-space-grotesk)] text-lg font-black ${
                                isGreen
                                  ? "border-[#22C55E]/30 text-[#22C55E]"
                                  : "border-[#F97316]/30 text-[#F97316]"
                              }`}
                            >
                              {item.initials}
                            </div>

                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <h3 className="truncate font-[family:var(--font-space-grotesk)] text-xl font-black tracking-[-0.04em] text-white">
                                  {item.name}
                                </h3>

                                <BadgeCheck className="h-5 w-5 shrink-0 text-[#22C55E]" />
                              </div>

                              <p className="mt-1 text-sm font-semibold text-[#CBD5E1]">
                                {item.role}
                              </p>
                            </div>
                          </div>

                          <span
                            className={`hidden shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold sm:inline-flex ${
                              isGreen
                                ? "border-[#22C55E]/20 bg-[#22C55E]/10 text-[#22C55E]"
                                : "border-[#F97316]/20 bg-[#F97316]/10 text-[#F97316]"
                            }`}
                          >
                            <TrendingUp className="h-3.5 w-3.5" />
                            {item.result}
                          </span>
                        </div>

                        {/* Stars */}
                        <div className="mt-5 flex items-center gap-1.5">
                          {[...Array(5)].map((_, index) => (
                            <Star
                              key={index}
                              className="h-4 w-4 fill-[#F97316] text-[#F97316]"
                            />
                          ))}
                        </div>

                        {/* Quote */}
                        <div className="mt-5 flex gap-3">
                          <Quote
                            className={`mt-1 h-6 w-6 shrink-0 ${
                              isGreen ? "text-[#22C55E]" : "text-[#F97316]"
                            }`}
                          />

                          <p className="text-base font-semibold leading-8 text-white">
                            “{item.quote}”
                          </p>
                        </div>

                        {/* Bottom */}
                        <div className="mt-auto pt-6">
                          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold ${
                                isGreen
                                  ? "border-[#22C55E]/20 bg-[#22C55E]/10 text-[#22C55E]"
                                  : "border-[#F97316]/20 bg-[#F97316]/10 text-[#F97316]"
                              }`}
                            >
                              {item.type}
                            </span>

                            <div className="flex items-center gap-2 text-sm font-medium text-[#CBD5E1]">
                              <ShieldCheck className="h-4 w-4 text-[#22C55E]" />
                              Verified review
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                </CarouselItem>
              );
            })}
          </CarouselContent>

          {/* Bottom Dots */}
          <div className="mt-5 flex items-center justify-center gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => api?.scrollTo(index)}
                aria-label={`Go to testimonial ${index + 1}`}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  current === index
                    ? "w-8 bg-[#F97316]"
                    : "w-2.5 bg-[#161F2A] hover:bg-[#F97316]/60"
                }`}
              />
            ))}
          </div>
        </Carousel>
      </div>
    </section>
  );
}