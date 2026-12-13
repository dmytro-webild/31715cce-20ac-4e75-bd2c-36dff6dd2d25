import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import NudgeHeader from "@/components/kit/NudgeHeader";
import Media from "@/components/kit/Media";
import { ArrowRight, MessageSquare, ThumbsUp } from "lucide-react";

type FaqItem = {
  question: string;
  answer: string;
};

type FaqCategory = {
  name: string;
  items: FaqItem[];
};

interface FaqTabbedAccordionProps {
  tag: string;
  title: string;
  description: string;
  categories: FaqCategory[];
  textAnimation?: "slide-up" | "fade-blur" | "fade";
  cta?: {
    name: string;
    role: string;
    buttonText: string;
    buttonHref: string;
    imageSrc?: string;
    videoSrc?: string;
  };
}

const CHIPS = [
  "border-secondary bg-[color-mix(in_srgb,var(--secondary)_15%,var(--background))] text-secondary-foreground",
  "border-[var(--tint-3)] bg-[color-mix(in_srgb,var(--tint-3)_15%,var(--background))] text-foreground",
  "border-[var(--tint-1)] bg-[color-mix(in_srgb,var(--tint-1)_15%,var(--background))] text-foreground",
  "border-accent bg-[color-mix(in_srgb,var(--accent)_15%,var(--background))] text-foreground",
];

const FaqTabbedAccordion = ({
  tag,
  title,
  description,
  categories,
  cta,
}: FaqTabbedAccordionProps) => {
  const [activeCategory, setActiveCategory] = useState(categories[0]?.name || "");
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reduce = useReducedMotion();

  const currentCategoryObj = categories.find((c) => c.name === activeCategory) || categories[0];
  const currentItems = currentCategoryObj?.items || [];

  return (
    <section aria-label="FAQ section" className="relative py-[var(--section-space)] border-t border-border" id="faq" data-section="faq">
      <div className="mx-auto w-[var(--container)] flex flex-col gap-10">
        
        {/* Nudge Header */}
        <NudgeHeader
          note={tag}
          title={title}
          description={description}
        />

        {/* Category Tabs */}
        {categories.length > 1 && (
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((c) => {
              const isActive = c.name === activeCategory;
              return (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => {
                    setActiveCategory(c.name);
                    setOpenIndex(0);
                  }}
                  className={`px-4 py-2 font-[family-name:var(--font-label)] text-xs font-bold uppercase transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-foreground text-background shadow-md border-2 border-foreground"
                      : "bg-card text-foreground hover:bg-muted border border-border"
                  }`}
                >
                  {c.name}
                </button>
              );
            })}
          </div>
        )}

        {/* FAQ Comment Threads */}
        <div className="grid grid-cols-1 gap-6 max-w-4xl mx-auto w-full">
          {currentItems.map((item, idx) => {
            const isOpen = openIndex === idx;
            const chipStyle = CHIPS[idx % CHIPS.length];

            return (
              <motion.div
                key={`${activeCategory}-${idx}`}
                initial={reduce ? false : { opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="flex flex-col rounded-[var(--radius-card)] bg-background border-2 border-foreground p-5 md:p-6 shadow-md"
              >
                {/* Thread Header */}
                <div
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex items-start gap-4 cursor-pointer justify-between"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="size-10 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center shrink-0 font-bold">
                      <MessageSquare className="size-5" />
                    </div>
                    <div>
                      <span className="font-[family-name:var(--font-label)] text-xs text-muted-foreground uppercase font-bold tracking-wider">
                        QUESTION 0{idx + 1}
                      </span>
                      <h3 className="font-[family-name:var(--font-heading)] text-xl md:text-2xl font-bold uppercase text-foreground leading-snug mt-0.5">
                        {item.question}
                      </h3>
                    </div>
                  </div>

                  <span className={`px-2.5 py-1 text-xs font-[family-name:var(--font-label)] font-bold uppercase border shrink-0 ${chipStyle}`}>
                    {isOpen ? "Close" : "Read"}
                  </span>
                </div>

                {/* Answer Thread */}
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="mt-4 pt-4 border-t border-border flex items-start gap-3 pl-2 md:pl-4"
                  >
                    <div className="size-8 rounded-full bg-muted flex items-center justify-center shrink-0">
                      <ThumbsUp className="size-4 text-foreground" />
                    </div>
                    <div className="p-4 rounded-[var(--radius)] bg-muted/30 border border-border flex-1">
                      <p className="text-sm md:text-base text-foreground/90 leading-relaxed font-medium">
                        {item.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Optional CTA Bar */}
        {cta && (
          <div className="mt-6 p-6 rounded-[var(--radius-card)] bg-background border-2 border-foreground flex flex-col sm:flex-row items-center justify-between gap-6 max-w-4xl mx-auto w-full shadow-lg">
            <div className="flex items-center gap-4">
              {cta.imageSrc ? (
                <Media
                  src={cta.imageSrc}
                  alt={cta.name}
                  className="size-12 rounded-full object-cover border-2 border-foreground"
                />
              ) : (
                <div className="size-12 rounded-full bg-foreground text-background flex items-center justify-center font-bold text-sm">
                  ED
                </div>
              )}
              <div className="flex flex-col">
                <span className="font-[family-name:var(--font-heading)] text-lg uppercase font-bold text-foreground">
                  {cta.name}
                </span>
                <span className="font-[family-name:var(--font-label)] text-xs text-muted-foreground uppercase">
                  {cta.role}
                </span>
              </div>
            </div>

            <a
              href={cta.buttonHref}
              className="btn-primary group gap-2 text-sm px-5 py-3"
            >
              <span className="btn-label font-bold">{cta.buttonText}</span>
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        )}

      </div>
    </section>
  );
};

export default FaqTabbedAccordion;
