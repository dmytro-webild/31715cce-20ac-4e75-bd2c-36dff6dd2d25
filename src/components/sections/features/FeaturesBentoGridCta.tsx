import { motion, useReducedMotion } from "motion/react";
import NudgeHeader from "@/components/kit/NudgeHeader";
import Media from "@/components/kit/Media";
import { ArrowRight } from "lucide-react";

type FeatureItem = {
  title: string;
  description: string;
  imageSrc?: string;
  videoSrc?: string;
  linkText?: string;
  linkHref?: string;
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
  textAnimation?: "slide-up" | "fade-blur" | "fade";
}

const FOLDERS = [
  "bg-[var(--tint-3)] text-secondary-foreground",
  "bg-secondary text-secondary-foreground",
  "bg-[var(--tint-1)] text-secondary-foreground",
  "bg-accent text-accent-foreground",
];

const FeaturesBentoGridCta = ({
  tag,
  title,
  description,
  features,
  ctaButton,
}: FeaturesBentoGridCtaProps) => {
  const reduce = useReducedMotion();

  return (
    <section aria-label="Features section" className="relative py-[var(--section-space)] border-t border-border" id="features" data-section="features">
      <div className="mx-auto w-[var(--container)] flex flex-col gap-12">
        
        {/* Section Header */}
        <NudgeHeader
          note={tag}
          title={title}
          description={description}
        />

        {ctaButton && (
          <div className="flex justify-center -mt-6">
            <a
              href={ctaButton.href}
              className="btn-primary group gap-3 text-base px-6 py-3.5"
            >
              <span className="btn-label font-bold">{ctaButton.text}</span>
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        )}

        {/* Quadrant Canvas Board for Features */}
        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
          {features.map((feature, idx) => {
            const folderTone = FOLDERS[idx % FOLDERS.length];
            return (
              <motion.div
                key={idx}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex flex-col rounded-[var(--radius-card)] bg-background border-2 border-foreground overflow-hidden shadow-lg"
              >
                {/* Folder Tab Header */}
                <div className="flex items-center justify-between p-4 border-b-2 border-foreground bg-muted/30">
                  <div className="flex items-center gap-2">
                    <span className="font-[family-name:var(--font-label)] text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      FEATURE 0{idx + 1}
                    </span>
                    <span className={`px-2.5 py-0.5 font-[family-name:var(--font-label)] text-xs font-bold uppercase ${folderTone}`}>
                      {feature.title}
                    </span>
                  </div>
                  {feature.linkHref && feature.linkText && (
                    <a href={feature.linkHref} className="btn-link text-xs">
                      {feature.linkText}
                    </a>
                  )}
                </div>

                {/* Media frame if image or video exists */}
                {(feature.imageSrc || feature.videoSrc) && (
                  <div className="relative h-48 md:h-56 bg-muted border-b-2 border-foreground overflow-hidden">
                    <Media
                      src={feature.imageSrc || feature.videoSrc || ""}
                      alt={feature.title}
                      className="size-full object-cover"
                    />
                    <div className="absolute top-2 right-2 px-2 py-0.5 bg-foreground text-background font-[family-name:var(--font-label)] text-[10px] uppercase font-bold">
                      {feature.videoSrc ? "CLIP.MP4" : "FILE.JPG"}
                    </div>
                  </div>
                )}

                {/* Content */}
                <div className="p-6 flex flex-col justify-between flex-1 gap-4">
                  <div>
                    <h3 className="font-[family-name:var(--font-heading)] text-2xl uppercase font-bold text-foreground">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-foreground/80 leading-relaxed font-medium text-sm md:text-base">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default FeaturesBentoGridCta;
