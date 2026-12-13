import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import ImageOrVideo from "@/components/ui/ImageOrVideo";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type ClippedRowStackItem = {
  label?: string;
  title: string;
  description: string;
  tag?: string;
  metric?: string;
  feature?: string;
  imageSrc?: string;
  videoSrc?: string;
  linkText?: string;
  linkHref?: string;
};

export type ClippedRowStackProps = {
  items: ClippedRowStackItem[];
  topOffset?: number;
  className?: string;
  ariaLabel?: string;
};

const ClippedRowStack = ({
  items,
  topOffset = 96,
  className,
  ariaLabel,
}: ClippedRowStackProps) => {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root || items.length < 2) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const cards = Array.from(root.querySelectorAll<HTMLElement>("[data-card]"));
      const holders = Array.from(root.querySelectorAll<HTMLElement>("[data-holder]"));
      const n = cards.length;
      let tl: gsap.core.Timeline | null = null;

      const build = () => {
        tl?.scrollTrigger?.kill();
        tl?.kill();
        const p = topOffset;
        const h = cards[0].getBoundingClientRect().height;
        const a = Math.max(64, (64 * p) / 82);
        const o = Math.min(a / (n / (n - 1)), (window.innerHeight - p - h) / n);
        const s = (n * h - (h + n * o)) / (n - 1);

        tl = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: `top ${p + s}px`,
            end: `bottom ${p + h + n * o}px`,
            scrub: true,
          },
        });

        cards.forEach((card, i) => {
          const bar = card.querySelector("[data-bar]");
          if (bar) {
            tl!.fromTo(bar, { scaleX: 0 }, { scaleX: 1, ease: "none", duration: 1 }, i);
          }
          holders[i].style.top = `${p + a * i}px`;
          holders[i].style.paddingBottom = `${a * (n - i - 1)}px`;
          if (i < n - 1) {
            tl!.fromTo(
              card,
              { clipPath: "inset(0% 0% 0% 0%)" },
              {
                clipPath: `inset(0% 0% ${Math.max(0, 100 * ((h - a) / h))}% 0%)`,
                ease: "none",
                duration: 1,
              },
              i + 1,
            );
          }
        });
      };

      build();
      const ro = new ResizeObserver(() => {
        build();
        ScrollTrigger.refresh();
      });
      ro.observe(root);

      return () => {
        ro.disconnect();
        tl?.scrollTrigger?.kill();
        tl?.kill();
      };
    },
    { scope: rootRef, dependencies: [items.length, topOffset] }
  );

  return (
    <div
      ref={rootRef}
      aria-label={ariaLabel ?? "Features Stack"}
      className={cn("w-full space-y-4", className)}
    >
      {items.map((item, idx) => {
        const indexStr = item.label || `0${idx + 1}`;
        return (
          <div key={`${item.title}-${idx}`} data-holder className="sticky top-0 w-full">
            <div
              data-card
              className="relative flex min-h-[20rem] md:min-h-[18rem] w-full flex-col justify-between gap-6 card border border-foreground/10 rounded-2xl md:rounded-3xl p-6 md:p-8 bg-background shadow-sm overflow-hidden min-[880px]:flex-row min-[880px]:items-center min-[880px]:gap-10"
            >
              {/* Border Base Line */}
              <div className="absolute inset-x-0 top-0 h-px bg-border/60" />
              {/* Progress Animated Bar */}
              <div
                data-bar
                className="absolute inset-x-0 top-0 h-1 origin-left bg-primary-cta"
              />

              {/* Title & Index Section */}
              <div className="flex flex-col gap-3 pt-2 min-[880px]:w-5/12 shrink-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-3 py-1 text-xs font-bold card rounded w-fit text-foreground/75 uppercase tracking-wider shrink-0">
                    {indexStr}
                  </span>
                  {item.tag && (
                    <span className="px-2.5 py-0.5 text-xs font-semibold text-foreground/80 rounded-full bg-foreground/5 border border-foreground/15">
                      {item.tag}
                    </span>
                  )}
                </div>
                <h3 className="text-balance text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight text-foreground leading-tight">
                  {item.title}
                </h3>
                {(item.metric || item.feature) && (
                  <div className="flex items-center gap-2 mt-1 flex-wrap">
                    {item.metric && (
                      <span className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-md">
                        {item.metric}
                      </span>
                    )}
                    {item.feature && (
                      <span className="text-xs font-medium text-foreground/70 border border-foreground/15 px-2.5 py-1 rounded-full">
                        {item.feature}
                      </span>
                    )}
                  </div>
                )}
              </div>

              {/* Description & Media Section */}
              <div className="flex flex-col gap-4 min-[880px]:w-6/12 justify-center">
                <p className="text-balance text-base md:text-lg leading-relaxed text-foreground/80">
                  {item.description}
                </p>

                {(item.imageSrc || item.videoSrc) ? (
                  <div className="h-40 md:h-48 rounded-xl overflow-hidden border border-foreground/10 relative">
                    <ImageOrVideo
                      imageSrc={item.imageSrc}
                      videoSrc={item.videoSrc}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="rounded-xl border border-foreground/10 bg-card/60 p-4 relative overflow-hidden backdrop-blur-xs">
                    {/* Render customized vector UI mockup based on tag or title */}
                    {item.tag?.toLowerCase().includes("landscaping") ? (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-xs font-semibold text-foreground/70">
                          <span>Instant Quote Estimator UI</span>
                          <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 font-bold">Live Calculator</span>
                        </div>
                        <div className="grid grid-cols-3 gap-2 text-center text-xs">
                          <div className="p-2 rounded bg-background border border-foreground/10 font-medium">Turf & Lawns</div>
                          <div className="p-2 rounded bg-background border border-foreground/10 font-medium">Paving & Patio</div>
                          <div className="p-2 rounded bg-background border border-foreground/10 font-medium">Retaining Walls</div>
                        </div>
                        <div className="h-2 w-full bg-foreground/10 rounded-full overflow-hidden">
                          <div className="h-full w-2/3 bg-foreground rounded-full" />
                        </div>
                      </div>
                    ) : item.tag?.toLowerCase().includes("electric") ? (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-xs font-semibold text-foreground/70">
                          <span>1-Tap Call & Dispatch UI</span>
                          <span className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 font-bold">
                            <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            Active Melbourne
                          </span>
                        </div>
                        <div className="flex items-center justify-between p-3 rounded-lg bg-background border border-foreground/10">
                          <div className="space-y-0.5">
                            <p className="text-xs font-bold text-foreground">Emergency Electrical Call</p>
                            <p className="text-[11px] text-foreground/60">Instant direct phone connection</p>
                          </div>
                          <span className="px-3 py-1.5 rounded-md bg-foreground text-background text-xs font-bold">Call Now</span>
                        </div>
                      </div>
                    ) : item.tag?.toLowerCase().includes("detail") ? (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-xs font-semibold text-foreground/70">
                          <span>Package Gallery & Booking</span>
                          <span className="text-xs text-foreground/50">Ceramic & Paint Care</span>
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div className="p-2.5 rounded bg-background border border-foreground/10 space-y-1">
                            <p className="font-bold">Full Paint Correction</p>
                            <p className="text-[10px] text-foreground/60">Stage 2 polish + gloss</p>
                          </div>
                          <div className="p-2.5 rounded bg-background border border-foreground/10 space-y-1">
                            <p className="font-bold">Ceramic Shield</p>
                            <p className="text-[10px] text-foreground/60">Multi-year protection</p>
                          </div>
                        </div>
                      </div>
                    ) : item.tag?.toLowerCase().includes("plumb") ? (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-xs font-semibold text-foreground/70">
                          <span>Online Quote & Emergency Booking</span>
                          <span className="text-xs font-bold text-foreground">Fast Dispatch</span>
                        </div>
                        <div className="p-3 rounded-lg bg-background border border-foreground/10 flex items-center justify-between">
                          <div className="space-y-0.5">
                            <p className="text-xs font-bold">Hot Water & Gasfitting</p>
                            <p className="text-[11px] text-foreground/60">Select suburb for immediate booking</p>
                          </div>
                          <span className="px-2.5 py-1 rounded bg-foreground/10 text-foreground text-xs font-bold">Book Slot</span>
                        </div>
                      </div>
                    ) : item.tag?.toLowerCase().includes("carpen") || item.tag?.toLowerCase().includes("build") ? (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-xs font-semibold text-foreground/70">
                          <span>Project Showcase Portfolio</span>
                          <span className="text-xs text-foreground/50">Decks & Extensions</span>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                          <div className="h-12 rounded bg-foreground/10 border border-foreground/10 flex items-center justify-center text-[10px] font-bold">Renovations</div>
                          <div className="h-12 rounded bg-foreground/10 border border-foreground/10 flex items-center justify-center text-[10px] font-bold">Custom Decks</div>
                          <div className="h-12 rounded bg-foreground/10 border border-foreground/10 flex items-center justify-center text-[10px] font-bold">Pergolas</div>
                        </div>
                      </div>
                    ) : item.tag?.toLowerCase().includes("hvac") ? (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-xs font-semibold text-foreground/70">
                          <span>Heating & Cooling Selector</span>
                          <span className="text-xs text-foreground/50">Ducted & Split Systems</span>
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div className="p-2.5 rounded bg-background border border-foreground/10 font-bold text-center">Split System Air Con</div>
                          <div className="p-2.5 rounded bg-background border border-foreground/10 font-bold text-center">Ducted Gas Heating</div>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-2 py-1">
                        <div className="flex items-center justify-between text-xs font-semibold text-foreground/70">
                          <span>Evlo Digital Solution</span>
                          <span className="text-xs font-bold text-foreground">Melbourne VIC</span>
                        </div>
                        <div className="p-3 rounded-lg bg-background border border-foreground/10 text-xs font-medium text-foreground/80">
                          Tailored digital assets, fast Melbourne cloud hosting & custom local service mapping.
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {item.linkText && item.linkHref && (
                  <a
                    href={item.linkHref}
                    className="inline-flex items-center text-sm font-semibold text-primary-cta hover:underline mt-1"
                  >
                    {item.linkText} →
                  </a>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ClippedRowStack;