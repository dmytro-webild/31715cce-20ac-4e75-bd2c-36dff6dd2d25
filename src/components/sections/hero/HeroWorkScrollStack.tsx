import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Sparkles } from "lucide-react";
import NudgeFrame from "@/components/kit/NudgeFrame";
import NudgeHeader from "@/components/kit/NudgeHeader";
import Media from "@/components/kit/Media";
import { useButtonClick } from "@/hooks/useButtonClick";

interface WorkItem {
  title: string;
  description: string;
  imageSrc?: string;
  tag: string;
  location?: string;
  metric?: string;
  feature?: string;
}

interface HeroWorkScrollStackProps {
  tag: string;
  title: string;
  titleHighlight: string;
  description: string;
  descriptionMuted: string;
  primaryButton: { text: string; href: string; avatarSrc?: string; avatarLabel?: string };
  sectionTag: string;
  sectionTitle: string;
  sectionDescription: string;
  items: WorkItem[];
  secondaryButton?: { text: string; href: string };
  heroAnimationDelay?: number;
  textAnimation: "slide-up" | "fade-blur" | "fade";
}

const FOLDER_TONES = [
  "bg-secondary text-secondary-foreground",
  "bg-[var(--tint-1)] text-secondary-foreground",
  "bg-accent text-accent-foreground",
  "bg-[var(--tint-3)] text-secondary-foreground",
];

const HeroWorkScrollStack = ({
  tag,
  title,
  titleHighlight,
  description,
  descriptionMuted,
  primaryButton,
  sectionTag,
  sectionTitle,
  sectionDescription,
  items,
  secondaryButton,
  heroAnimationDelay = 0,
}: HeroWorkScrollStackProps) => {
  const handlePrimaryClick = useButtonClick(primaryButton.href);
  const handleSecondaryClick = useButtonClick(secondaryButton?.href || "#");
  const reduce = useReducedMotion();

  const fullTitle = `${title} ${titleHighlight}`;

  return (
    <div className="relative overflow-x-clip">
      {/* Grid Pattern Backdrop */}
      <div className="kit-pattern opacity-40" aria-hidden="true" />

      {/* HERO SECTION */}
      <div id="hero" data-section="hero" className="relative isolate py-[var(--section-space)] pt-[clamp(5rem,8vw,8rem)]">
        <div className="mx-auto w-[var(--container)]">
          <div className="flex flex-col lg:flex-row items-center gap-[clamp(2.5rem,5vw,5rem)]">
            
            {/* Left Content Column */}
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left w-full lg:w-[52%]">
              
              {/* Handwritten script note above title */}
              {tag && (
                <motion.div
                  initial={reduce ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: heroAnimationDelay }}
                  className="mb-2 flex flex-col items-center lg:items-start"
                >
                  <p className="font-[family-name:var(--font-script,var(--font-heading))] text-[length:var(--text-h3)] leading-[1.1] -rotate-[3deg] text-foreground">
                    {tag}
                  </p>
                  <svg viewBox="0 0 80 10" aria-hidden="true" className="h-[0.6rem] w-[4.5rem]" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
                    <path d="M2 3.5 C 25 2, 55 2, 78 3" />
                    <path d="M6 7.5 C 30 6, 52 6.2, 74 7" />
                  </svg>
                </motion.div>
              )}

              {/* Title framed with Nudge selection handles */}
              <NudgeFrame tone="secondary" delay={heroAnimationDelay + 0.1} className="w-full max-w-2xl px-4 py-3 bg-background">
                <h1 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h1)] uppercase leading-[0.95] tracking-tight">
                  {fullTitle}
                </h1>
              </NudgeFrame>

              {/* Description */}
              <motion.p
                initial={reduce ? false : { opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: heroAnimationDelay + 0.25 }}
                className="mt-6 max-w-xl text-[length:var(--text-body-lg)] leading-[1.4] text-foreground/80 font-medium"
              >
                {description} <span className="text-muted-foreground">{descriptionMuted}</span>
              </motion.p>

              {/* Primary CTA Button */}
              <motion.div
                initial={reduce ? false : { opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: heroAnimationDelay + 0.35 }}
                className="mt-8 flex items-center gap-4"
              >
                <a
                  href={primaryButton.href}
                  onClick={handlePrimaryClick}
                  className="btn-primary group gap-3 text-base px-6 py-3.5"
                >
                  {primaryButton.avatarSrc && (
                    <img
                      src={primaryButton.avatarSrc}
                      alt={primaryButton.avatarLabel || ""}
                      className="size-7 rounded-full object-cover border border-background"
                    />
                  )}
                  <span className="btn-label font-bold">{primaryButton.text}</span>
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </motion.div>
            </div>

            {/* Right Visual Stack Column (Design Canvas Cards) */}
            <div className="w-full lg:w-[48%] relative flex items-center justify-center min-h-[22rem]">
              <div className="relative w-full max-w-md aspect-4/3 flex items-center justify-center">
                
                {/* Back Tilted Card */}
                <div className="absolute inset-x-2 top-0 h-52 rounded-[var(--radius-card)] border-2 border-foreground bg-[var(--tint-1)] p-6 transform -rotate-6 transition-transform duration-500 hover:rotate-0 flex flex-col justify-between shadow-md">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 font-[family-name:var(--font-label)] text-xs font-bold uppercase rounded-full bg-foreground text-background">
                      Landscaping & Garden Design
                    </span>
                    <span className="font-[family-name:var(--font-label)] text-xs font-bold text-foreground">
                      Instant Quote Estimator
                    </span>
                  </div>
                  <div>
                    <p className="font-[family-name:var(--font-heading)] text-2xl uppercase font-bold text-foreground">
                      Custom Outdoor Living
                    </p>
                    <p className="font-[family-name:var(--font-label)] text-xs uppercase mt-1 text-foreground/80">
                      Melbourne Service Suburbs
                    </p>
                  </div>
                </div>

                {/* Middle Tilted Card */}
                <div className="absolute inset-x-4 top-4 h-52 rounded-[var(--radius-card)] border-2 border-foreground bg-[var(--tint-3)] p-6 transform rotate-3 transition-transform duration-500 hover:rotate-0 flex flex-col justify-between shadow-lg">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 font-[family-name:var(--font-label)] text-xs font-bold uppercase rounded-full bg-foreground text-background">
                      Electrical & Solar
                    </span>
                    <span className="font-[family-name:var(--font-label)] text-xs font-bold text-foreground">
                      1-Tap Call Button
                    </span>
                  </div>
                  <div>
                    <p className="font-[family-name:var(--font-heading)] text-2xl uppercase font-bold text-foreground">
                      High-Conversion Platforms
                    </p>
                    <p className="font-[family-name:var(--font-label)] text-xs uppercase mt-1 text-foreground/80">
                      Google Map Pack Ready
                    </p>
                  </div>
                </div>

                {/* Top Framed Canvas Card */}
                <NudgeFrame tone="foreground" delay={heroAnimationDelay + 0.3} className="relative w-full h-52 rounded-[var(--radius-card)] bg-background p-6 flex flex-col justify-between shadow-2xl border-2 border-foreground">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="size-2.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="font-[family-name:var(--font-label)] text-xs font-bold uppercase px-2.5 py-1 bg-secondary text-secondary-foreground">
                        Local Trade Websites
                      </span>
                    </div>
                    <span className="font-[family-name:var(--font-label)] text-xs font-bold uppercase text-foreground">
                      Melbourne VIC
                    </span>
                  </div>
                  <div>
                    <h3 className="font-[family-name:var(--font-heading)] text-3xl uppercase leading-none text-foreground">
                      Interactive Showcases
                    </h3>
                    <p className="text-sm font-medium text-foreground/75 mt-1">
                      Built for local Melbourne growth and maximum customer trust.
                    </p>
                  </div>
                  <div className="flex items-center gap-4 text-xs font-[family-name:var(--font-label)] uppercase font-semibold text-foreground/70">
                    <span className="flex items-center gap-1"><Sparkles className="size-3 text-secondary" /> Art-Directed Shoots</span>
                    <span>✓ Google Profile Care</span>
                  </div>
                </NudgeFrame>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* WORK SECTION */}
      <div id="work" data-section="work" className="py-[var(--section-space)] border-t border-border">
        <div className="mx-auto w-[var(--container)] flex flex-col gap-12">
          
          <NudgeHeader
            note={sectionTag}
            title={sectionTitle}
            description={sectionDescription}
          />

          {/* Folder Cards Grid/Stack */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item, idx) => {
              const toneClass = FOLDER_TONES[idx % FOLDER_TONES.length];
              return (
                <motion.div
                  key={idx}
                  initial={reduce ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="flex flex-col rounded-[var(--radius-card)] overflow-hidden border-2 border-foreground shadow-lg bg-background"
                >
                  {/* Folder Tab Header */}
                  <div className={`px-4 py-2.5 flex items-center justify-between border-b-2 border-foreground ${toneClass}`}>
                    <span className="font-[family-name:var(--font-label)] text-xs font-bold uppercase tracking-wider">
                      Item 0{idx + 1}
                    </span>
                    <span className="font-[family-name:var(--font-label)] text-xs font-bold uppercase px-2 py-0.5 bg-foreground text-background">
                      {item.tag}
                    </span>
                  </div>

                  {/* Optional Image */}
                  {item.imageSrc && (
                    <div className="relative h-44 overflow-hidden border-b-2 border-foreground bg-muted">
                      <Media
                        src={item.imageSrc}
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                      <div className="absolute top-2 right-2 px-2 py-1 bg-deep text-deep-foreground font-[family-name:var(--font-label)] text-[10px] uppercase font-bold">
                        IMAGE.JPG
                      </div>
                    </div>
                  )}

                  {/* Body Content */}
                  <div className="p-5 flex flex-col justify-between flex-1 gap-4">
                    <div>
                      <h3 className="font-[family-name:var(--font-heading)] text-2xl uppercase font-bold text-foreground leading-tight">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm text-foreground/80 leading-relaxed font-medium">
                        {item.description}
                      </p>
                    </div>

                    {(item.metric || item.feature) && (
                      <div className="flex flex-wrap gap-2 pt-2 border-t border-border font-[family-name:var(--font-label)] text-xs">
                        {item.metric && (
                          <span className="px-2 py-1 bg-muted font-bold text-foreground">
                            {item.metric}
                          </span>
                        )}
                        {item.feature && (
                          <span className="px-2 py-1 bg-secondary text-secondary-foreground font-bold">
                            {item.feature}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Secondary Button */}
          {secondaryButton && (
            <div className="flex justify-center pt-4">
              <a
                href={secondaryButton.href}
                onClick={handleSecondaryClick}
                className="btn-secondary group gap-2 text-base px-6 py-3"
              >
                <span className="btn-label font-bold">{secondaryButton.text}</span>
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default HeroWorkScrollStack;
