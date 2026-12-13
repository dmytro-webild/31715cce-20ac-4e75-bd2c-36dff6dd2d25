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

                {(item.imageSrc || item.videoSrc) && (
                  <div className="h-40 md:h-48 rounded-xl overflow-hidden border border-foreground/10 relative">
                    <ImageOrVideo
                      imageSrc={item.imageSrc}
                      videoSrc={item.videoSrc}
                      className="w-full h-full object-cover"
                    />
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