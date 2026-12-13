import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import TextAnimation from "@/components/ui/TextAnimation";
import HeroBackgroundSlot from "@/components/ui/HeroBackgroundSlot";
import ClippedRowStack, { type ClippedRowStackItem } from "@/components/showcase/ClippedRowStack";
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
  heroAnimationDelay,
  textAnimation,
}: HeroWorkScrollStackProps) => {
  const handlePrimaryClick = useButtonClick(primaryButton.href);
  const handleSecondaryClick = useButtonClick(secondaryButton?.href || "#");

  const stackItems: ClippedRowStackItem[] = items.map((item, idx) => ({
    label: `0${idx + 1}`,
    title: item.title,
    description: item.description,
    tag: item.tag,
    metric: item.metric,
    feature: item.feature,
    imageSrc: item.imageSrc,
  }));

  return (
    <div>
      <div id="hero" data-section="hero">
        <section aria-label="Hero section" className="relative h-fit md:h-svh pt-30 pb-20 md:py-0 flex items-center overflow-hidden md:overflow-visible">
          <HeroBackgroundSlot />

          <div className="w-content-width mx-auto">
            <div className="flex flex-col md:flex-row items-center gap-10 md:gap-20 w-full">
              <motion.div
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1], delay: heroAnimationDelay ?? 0 }}
                className="w-full md:w-[46%] flex flex-col items-center md:items-start gap-3"
              >
                <div className="card backdrop-blur flex items-center gap-2 px-3 py-1 rounded">
                  <span className="size-2 rounded-full bg-green-500 animate-pulsate [--accent:#22c55e]" />
                  <p className="text-sm leading-snug font-medium text-foreground">{tag}</p>
                </div>

                <h1 className="text-6xl md:text-7xl 2xl:text-8xl font-medium leading-[1.05] tracking-tight text-center md:text-left">
                  <span className="inline pb-[0.1em] -mb-[0.1em] bg-linear-to-r from-foreground to-primary-cta bg-clip-text text-transparent">
                    {title}{" "}
                    <span className="font-bold">{titleHighlight}</span>
                  </span>
                </h1>

                <p className="text-base md:text-lg font-medium leading-snug text-center text-balance md:text-left max-w-[95%]">
                  {description}{" "}
                  <span className="text-foreground/50">{descriptionMuted}</span>
                </p>

                <a
                  href={primaryButton.href}
                  onClick={handlePrimaryClick}
                  className="group flex items-center gap-3 mt-2 text-primary-cta-text rounded-full pl-5 pr-6 py-3 w-fit primary-button transition-all duration-300 font-semibold"
                >
                  {primaryButton.avatarSrc && (
                    <div className="flex items-center">
                      <div className="card p-px rounded-full transition-transform duration-500 ease-out group-hover:-rotate-6">
                        <img
                          src={primaryButton.avatarSrc}
                          className="w-9 h-9 rounded-full object-cover"
                          alt=""
                        />
                      </div>
                      <div className="grid grid-cols-[0fr] group-hover:grid-cols-[1fr] transition-all duration-500 ease-out">
                        <div className="overflow-hidden flex items-center">
                          <span className="text-primary-cta-text text-sm font-medium mx-2 transition-transform duration-500 ease-out -translate-x-3 group-hover:translate-x-0">
                            +
                          </span>
                          <div className="card p-px rounded-full shrink-0 transition-transform duration-500 ease-out -translate-x-5 group-hover:translate-x-0 group-hover:rotate-6">
                            <span className="w-9 h-9 rounded-full flex items-center justify-center">
                              <span className="text-foreground text-xs font-bold">{primaryButton.avatarLabel}</span>
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  <span className="text-base font-semibold whitespace-nowrap">{primaryButton.text}</span>
                </a>
              </motion.div>

              <div className="w-full md:w-[54%] relative h-80 md:h-96 flex items-center justify-center">
                <div className="relative w-full max-w-md aspect-4/3 flex items-center justify-center">
                  {/* Decorative Stack Cards */}
                  <div className="absolute inset-x-4 top-0 h-48 card rounded-2xl border border-foreground/10 bg-background/40 backdrop-blur-xs shadow-lg transform -rotate-6 transition-transform duration-500 hover:rotate-0 flex flex-col p-5 justify-between">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">Landscaping</span>
                      <span className="text-xs text-foreground/50 font-mono">+240% Enquiries</span>
                    </div>
                    <p className="font-bold text-foreground text-lg">Custom Outdoor Living Showcase</p>
                  </div>
                  
                  <div className="absolute inset-x-2 top-6 h-48 card rounded-2xl border border-foreground/10 bg-background/60 backdrop-blur-xs shadow-xl transform rotate-3 transition-transform duration-500 hover:rotate-0 flex flex-col p-5 justify-between">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">Electrical</span>
                      <span className="text-xs text-foreground/50 font-mono">Top 3 Rank</span>
                    </div>
                    <p className="font-bold text-foreground text-lg">High-Conversion Trade Platforms</p>
                  </div>

                  <div className="relative w-full h-48 card rounded-2xl border border-foreground/15 bg-background shadow-2xl flex flex-col p-6 justify-between transform transition-transform duration-500 hover:scale-[1.02]">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-foreground/10 text-foreground">Car Detailing</span>
                      </div>
                      <span className="text-xs font-semibold text-amber-500">★ 5.0 Rating</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground text-xl">Interactive Trade Showcases</h3>
                      <p className="text-sm text-foreground/60 mt-1">Built for local growth and maximum customer trust.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <div id="work" data-section="work">
        <section aria-label="Work section" className="py-20">
          <div className="flex flex-col gap-12 w-content-width mx-auto">
            <div className="flex flex-col items-center gap-2">
              <div className="px-3 py-1 mb-1 text-sm card rounded w-fit">
                <p>{sectionTag}</p>
              </div>

              <TextAnimation
                text={sectionTitle}
                variant={textAnimation}
                gradientText={true}
                tag="h2"
                className="md:max-w-8/10 text-4xl md:text-6xl 2xl:text-7xl leading-[1.15] font-semibold text-center text-balance"
              />

              <TextAnimation
                text={sectionDescription}
                variant={textAnimation}
                gradientText={false}
                tag="p"
                className="md:max-w-7/10 text-lg md:text-xl leading-snug text-center text-balance"
              />
            </div>

            <ClippedRowStack items={stackItems} />

            {secondaryButton && (
              <div className="flex justify-center pt-4">
                <a
                  href={secondaryButton.href}
                  onClick={handleSecondaryClick}
                  className="group flex items-center gap-2 px-6 py-3 text-base font-medium rounded-full secondary-button text-secondary-cta-text transition-all duration-300"
                >
                  <span>{secondaryButton.text}</span>
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

export default HeroWorkScrollStack;