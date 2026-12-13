import { useState, type CSSProperties } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Plus } from "lucide-react";
import ImageOrVideo from "@/components/ui/ImageOrVideo";
import TextAnimation from "@/components/ui/TextAnimation";
import ScrollReveal from "@/components/ui/ScrollReveal";

type FeatureItem = {
  title: string;
  description: string;
  imageSrc?: string;
  videoSrc?: string;
};

interface FeaturesBentoGridCtaProps {
  tag: string;
  title: string;
  description: string;
  features: FeatureItem[];
  ctaButton?: {
    text: string;
    href: string;
    avatarSrc?: string;
    avatarLabel?: string;
  };
  textAnimation: "slide-up" | "fade-blur" | "fade";
}

const FeaturesBentoGridCta = ({
  tag,
  title,
  description,
  features,
  ctaButton,
  textAnimation,
}: FeaturesBentoGridCtaProps) => {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const transition = reduce
    ? { duration: 0 }
    : { type: "spring" as const, duration: 0.4, bounce: 0 };
  const n = features.length;

  return (
    <section aria-label="Features section" className="py-20">
      <div className="flex flex-col gap-8 md:gap-10">
        {/* Section Header */}
        <div className="flex flex-col items-center gap-2 w-content-width mx-auto">
          <div className="px-3 py-1 mb-1 text-sm card rounded w-fit">
            <p>{tag}</p>
          </div>

          <TextAnimation
            text={title}
            variant={textAnimation}
            gradientText={true}
            tag="h2"
            className="md:max-w-8/10 text-6xl 2xl:text-7xl leading-[1.15] font-semibold text-center text-balance"
          />

          <TextAnimation
            text={description}
            variant={textAnimation}
            gradientText={false}
            tag="p"
            className="md:max-w-7/10 text-lg md:text-xl leading-snug text-center text-balance"
          />

          {ctaButton && (
            <ScrollReveal variant="slide-up" delay={0.2}>
              <a
                href={ctaButton.href}
                className="group flex items-center gap-3 mt-2 text-primary-cta-text rounded-full pl-3 pr-6 py-3 w-fit primary-button transition-all duration-300"
              >
                {ctaButton.avatarSrc && (
                  <div className="flex items-center">
                    <div className="card p-px rounded-full transition-transform duration-500 ease-out group-hover:-rotate-6">
                      <img
                        src={ctaButton.avatarSrc}
                        className="w-9 h-9 rounded-full object-cover"
                        alt=""
                      />
                    </div>
                    <div className="grid grid-cols-[0fr] group-hover:grid-cols-[1fr] transition-all duration-500 ease-out">
                      <div className="overflow-hidden flex items-center">
                        <span className="text-primary-cta-text text-sm font-semibold mx-2 transition-transform duration-500 ease-out -translate-x-3 group-hover:translate-x-0">
                          +
                        </span>
                        <div className="card p-px rounded-full shrink-0 transition-transform duration-500 ease-out -translate-x-5 group-hover:translate-x-0 group-hover:rotate-6">
                          <span className="w-9 h-9 rounded-full flex items-center justify-center">
                            <span className="text-foreground text-xs font-bold">
                              {ctaButton.avatarLabel || "You"}
                            </span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                <span className="text-base font-semibold whitespace-nowrap">
                  {ctaButton.text}
                </span>
              </a>
            </ScrollReveal>
          )}
        </div>

        {/* Expanding Cards Container */}
        <ScrollReveal variant="slide-up" className="w-content-width mx-auto">
          {n > 0 && (
            <div
              style={
                {
                  "--open-w": `calc((100cqw - ${n - 1} * 0.75rem - ${n} * 3.5rem) * ${
                    66 / (66 + 17 * (n - 1))
                  })`,
                  "--closed-w": `calc((100cqw - ${n - 1} * 0.75rem - ${n} * 3.5rem) * ${
                    17 / (66 + 17 * (n - 1))
                  })`,
                } as CSSProperties
              }
              className="@container mx-auto flex w-full flex-col gap-4 lg:min-h-[480px] lg:flex-row lg:gap-3"
            >
              {features.map((feature, i) => {
                const open = i === active;
                const indexStr = `0${i + 1}`;

                return (
                  <motion.div
                    key={`${feature.title}-${i}`}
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
                    {/* Top Row: Tag & Expand Indicator */}
                    <div className="flex items-center justify-between gap-3">
                      <span className="px-3 py-1 text-xs font-bold card rounded w-fit text-foreground/75 uppercase tracking-wider shrink-0">
                        {indexStr}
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

                    {/* Content Section */}
                    <div className="flex-1 flex flex-col justify-end pt-6">
                      <motion.div
                        initial={false}
                        animate={{ opacity: open ? 1 : 0.85 }}
                        transition={transition}
                      >
                        <h3 className="font-semibold text-balance text-2xl lg:text-3xl leading-snug tracking-tight">
                          {feature.title}
                        </h3>
                      </motion.div>

                      {/* Animated Expanded Details */}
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
                          <p className="text-base leading-relaxed text-foreground/80 text-balance">
                            {feature.description}
                          </p>

                          {(feature.imageSrc || feature.videoSrc) && (
                            <div className="h-48 rounded-xl overflow-hidden border border-foreground/10 relative">
                              <ImageOrVideo
                                imageSrc={feature.imageSrc}
                                videoSrc={feature.videoSrc}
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
          )}
        </ScrollReveal>
      </div>
    </section>
  );
};

export default FeaturesBentoGridCta;
