import { ShieldCheck, Hammer, Wrench, Zap, Sparkles, Wind } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import NudgeHeader from "@/components/kit/NudgeHeader";
import NudgeFrame from "@/components/kit/NudgeFrame";

type CategoryItem = {
  name: string;
  imageSrc?: string;
  videoSrc?: string;
};

interface TestimonialTrustCardProps {
  quote: string;
  rating?: number;
  author: string;
  avatars?: CategoryItem[];
  textAnimation?: "slide-up" | "fade-blur" | "fade";
}

const tradeBadges = [
  { name: "Tradies & Builders", icon: Hammer, tone: "bg-secondary text-secondary-foreground" },
  { name: "Landscapers", icon: ShieldCheck, tone: "bg-[var(--tint-3)] text-secondary-foreground" },
  { name: "Electricians", icon: Zap, tone: "bg-[var(--tint-1)] text-secondary-foreground" },
  { name: "Plumbers", icon: Wrench, tone: "bg-accent text-accent-foreground" },
  { name: "Car Detailers", icon: Sparkles, tone: "bg-muted text-foreground" },
  { name: "HVAC Specialists", icon: Wind, tone: "bg-deep text-deep-foreground" }
];

const TestimonialTrustCard = ({
  quote,
  author,
}: TestimonialTrustCardProps) => {
  const reduce = useReducedMotion();

  return (
    <section aria-label="Trade focus section" className="relative py-[var(--section-space)] border-t border-border" id="trust" data-section="trust">
      <div className="mx-auto w-[var(--container)] flex flex-col items-center text-center gap-8">
        
        {/* Nudge Styled Header */}
        <NudgeHeader
          note="Built Specifically for Melbourne Local Trade Businesses"
          title={quote}
          description={author}
        />

        {/* Interactive Sticker Block Grid of Trade Badges */}
        <div className="w-full pt-4">
          <NudgeFrame tone="secondary" className="p-6 md:p-8 bg-background border-2 border-foreground max-w-4xl mx-auto rounded-[var(--radius-card)]">
            <p className="font-[family-name:var(--font-label)] text-xs font-bold uppercase tracking-widest text-muted-foreground mb-6">
              SELECT YOUR TRADE CATEGORY
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {tradeBadges.map((trade, idx) => {
                const Icon = trade.icon;
                const tilt = idx % 2 === 0 ? -2 : 2;
                return (
                  <motion.div
                    key={trade.name}
                    initial={reduce ? false : { scale: 0.8, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1, rotate: tilt }}
                    whileHover={{ scale: 1.05, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 400, damping: 17, delay: idx * 0.05 }}
                    className={`inline-flex items-center gap-2.5 px-4 py-2.5 rounded-md border-2 border-foreground shadow-sm font-[family-name:var(--font-label)] text-xs md:text-sm font-bold uppercase cursor-pointer ${trade.tone}`}
                  >
                    <Icon className="size-4" />
                    <span>{trade.name}</span>
                  </motion.div>
                );
              })}
            </div>
          </NudgeFrame>
        </div>

      </div>
    </section>
  );
};

export default TestimonialTrustCard;
