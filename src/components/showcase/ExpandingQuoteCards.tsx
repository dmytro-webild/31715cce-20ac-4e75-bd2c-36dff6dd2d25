"use client";

import { useState, type CSSProperties } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Plus } from "lucide-react";
import ImageOrVideo from "@/components/ui/ImageOrVideo";

export type ExpandingCardItem = {
  tag?: string;
  title: string;
  description?: string;
  imageSrc?: string;
  videoSrc?: string;
};

export type ExpandingQuoteCardsProps = {
  items: ExpandingCardItem[];
  initialIndex?: number;
  className?: string;
  ariaLabel?: string;
};

const ExpandingQuoteCards = ({
  items,
  initialIndex = 0,
  className = "",
  ariaLabel = "Services Highlights",
}: ExpandingQuoteCardsProps) => {
  const [active, setActive] = useState(initialIndex);
  const reduce = useReducedMotion();
  const transition = reduce ? { duration: 0 } : { type: "spring" as const, duration: 0.4, bounce: 0 };
  const n = items.length;

  if (n === 0) return null;

  return (
    <section aria-label={ariaLabel} className={`w-full ${className}`}>
      <div
        style={
          {
            "--open-w": `calc((100cqw - ${n - 1} * 0.75rem - ${n} * 3.5rem) * ${66 / (66 + 17 * (n - 1))})`,
            "--closed-w": `calc((100cqw - ${n - 1} * 0.75rem - ${n} * 3.5rem) * ${17 / (66 + 17 * (n - 1))})`,
          } as CSSProperties
        }
        className="@container mx-auto flex w-full flex-col gap-4 lg:h-[500px] lg:flex-row lg:gap-3"
      >
        {items.map((item, i) => {
          const open = i === active;
          const displayTag = item.tag || `0${i + 1}`;

          return (
            <motion.div
              key={`${item.title}-${i}`}
              role="button"
              tabIndex={0}
              aria-expanded={open}
              onClick={() => setActive(i)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActive(i);
                }
              }}
              initial={false}
              animate={{ flexGrow: open ? 66 : 17 }}
              transition={transition}
              className="relative flex min-w-0 basis-auto cursor-pointer flex-col justify-between overflow-hidden rounded-2xl card border border-foreground/10 p-6 text-foreground lg:basis-0 lg:p-8"
            >
              {/* Header / Number Tag */}
              <div className="flex items-center justify-between gap-4">
                <span className="px-3 py-1 text-xs font-bold card rounded w-fit text-foreground/75 uppercase tracking-wider">
                  {displayTag}
                </span>

                <motion.div
                  initial={false}
                  animate={{ rotate: open ? 45 : 0, opacity: open ? 0.6 : 1 }}
                  transition={transition}
                  aria-hidden="true"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-cta text-primary-cta-text"
                >
                  <Plus className="h-4 w-4" />
                </motion.div>
              </div>

              {/* Main Content Area */}
              <div className="flex-1 flex flex-col justify-end pt-6">
                <motion.div
                  initial={false}
                  animate={{ opacity: open ? 1 : 0.85 }}
                  transition={transition}
                >
                  <h3 className="font-semibold text-balance text-2xl lg:text-3xl leading-snug tracking-tight">
                    {item.title}
                  </h3>
                </motion.div>

                {/* Expanded Description & Media */}
                <motion.div
                  initial={false}
                  animate={{
                    height: open ? "auto" : 0,
                    opacity: open ? 1 : 0,
                    marginTop: open ? 16 : 0,
                  }}
                  transition={transition}
                  className="overflow-hidden"
                >
                  <div className="space-y-4 pt-1">
                    {item.description && (
                      <p className="text-base leading-relaxed text-foreground/80 text-balance">
                        {item.description}
                      </p>
                    )}

                    {(item.imageSrc || item.videoSrc) && (
                      <div className="h-44 rounded-xl overflow-hidden border border-foreground/10 relative">
                        <ImageOrVideo
                          imageSrc={item.imageSrc}
                          videoSrc={item.videoSrc}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default ExpandingQuoteCards;
