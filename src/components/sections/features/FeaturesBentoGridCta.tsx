import TextAnimation from "@/components/ui/TextAnimation";
import ScrollReveal from "@/components/ui/ScrollReveal";
import ClippedRowStack, { type ClippedRowStackItem } from "@/components/showcase/ClippedRowStack";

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

const FeaturesBentoGridCta = ({
  tag,
  title,
  description,
  features,
  ctaButton,
  textAnimation = "fade",
}: FeaturesBentoGridCtaProps) => {
  const stackItems: ClippedRowStackItem[] = features.map((feature, i) => ({
    label: `0${i + 1}`,
    title: feature.title,
    description: feature.description,
    imageSrc: feature.imageSrc,
    videoSrc: feature.videoSrc,
    linkText: feature.linkText,
    linkHref: feature.linkHref,
  }));

  return (
    <section aria-label="Features section" className="py-20" id="features" data-section="features">
      <div className="flex flex-col gap-12 md:gap-16">
        {/* Section Header */}
        <div className="flex flex-col items-center gap-3 w-content-width mx-auto text-center">
          <div className="px-3 py-1 mb-1 text-sm card rounded w-fit">
            <p>{tag}</p>
          </div>

          <TextAnimation
            text={title}
            variant={textAnimation}
            gradientText={true}
            tag="h2"
            className="md:max-w-8/10 text-4xl md:text-6xl 2xl:text-7xl leading-[1.15] font-semibold text-center text-balance"
          />

          <TextAnimation
            text={description}
            variant={textAnimation}
            gradientText={false}
            tag="p"
            className="md:max-w-7/10 text-lg md:text-xl leading-snug text-center text-balance"
          />

          {ctaButton && (
            <ScrollReveal variant="slide-up" delay={0.2} className="mt-2">
              <a
                href={ctaButton.href}
                className="group flex items-center gap-3 text-primary-cta-text rounded-full pl-3 pr-6 py-3 w-fit primary-button transition-all duration-300"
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

        {/* Clipped Row Stacking Cards */}
        <div className="w-content-width mx-auto">
          <ClippedRowStack items={stackItems} topOffset={100} />
        </div>
      </div>
    </section>
  );
};

export default FeaturesBentoGridCta;