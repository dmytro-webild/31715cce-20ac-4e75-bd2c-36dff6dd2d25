import { useState } from "react";
import type { LucideIcon } from "lucide-react";
import NudgeHeader from "@/components/kit/NudgeHeader";
import NudgeFrame from "@/components/kit/NudgeFrame";
import Media from "@/components/kit/Media";
import { sendContactEmail } from "@/lib/api/email";
import { useButtonClick } from "@/hooks/useButtonClick";
import { resolveIcon } from "@/utils/resolve-icon";

type InputField = {
  name: string;
  type: string;
  placeholder: string;
  required?: boolean;
};

type TextareaField = {
  name: string;
  placeholder: string;
  rows?: number;
  required?: boolean;
};

type CtaLink = {
  icon: string | LucideIcon;
  label: string;
  href?: string;
  onClick?: () => void;
};

type ContactSplitFormParallaxProps = {
  tag: string;
  title: string;
  description: string;
  inputs: InputField[];
  textarea?: TextareaField;
  buttonText: string;
  onSubmit?: (data: Record<string, string>) => void;
  ctaLinks?: CtaLink[];
  textAnimation?: "slide-up" | "fade-blur" | "fade";
  imageSrc?: string;
  videoSrc?: string;
};

const CtaLinkButton = ({ icon, label, href, onClick }: CtaLink) => {
  const Icon = resolveIcon(icon);
  const handleClick = useButtonClick(href, onClick);

  return (
    <a
      href={href}
      onClick={handleClick}
      className="flex items-center justify-center gap-2 h-9 px-3.5 text-xs font-[family-name:var(--font-label)] uppercase font-bold rounded-full bg-background/90 text-foreground border border-foreground shadow-sm hover:bg-secondary hover:text-secondary-foreground transition-all duration-200"
    >
      <Icon className="size-4" />
      <span>{label}</span>
    </a>
  );
};

const ContactSplitFormParallax = ({
  tag,
  title,
  description,
  inputs,
  textarea,
  buttonText,
  onSubmit,
  imageSrc,
  videoSrc,
  ctaLinks,
}: ContactSplitFormParallaxProps) => {
  const [formData, setFormData] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    inputs.forEach((input) => {
      initial[input.name] = "";
    });
    if (textarea) {
      initial[textarea.name] = "";
    }
    return initial;
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    try {
      await sendContactEmail({ formData });
      onSubmit?.(formData);
      const reset: Record<string, string> = {};
      inputs.forEach((input) => {
        reset[input.name] = "";
      });
      if (textarea) {
        reset[textarea.name] = "";
      }
      setFormData(reset);
      setIsSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to send. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section aria-label="Contact section" className="relative py-[var(--section-space)] border-t border-border" id="contact" data-section="contact">
      <div className="mx-auto w-[var(--container)] grid grid-cols-1 lg:grid-cols-2 gap-12 lg:items-stretch">
        
        {/* Left Form Column */}
        <div className="flex flex-col">
          <NudgeHeader
            note={tag}
            title={title}
            description={description}
            align="left"
          />

          <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-5">
            {inputs.map((input) => (
              <label key={input.name} className="flex flex-col gap-1.5">
                <span className="font-[family-name:var(--font-label)] text-xs font-bold uppercase tracking-wider text-foreground">
                  {input.placeholder}
                </span>
                <input
                  type={input.type}
                  placeholder={input.placeholder}
                  value={formData[input.name] || ""}
                  onChange={(e) => setFormData({ ...formData, [input.name]: e.target.value })}
                  required={input.required}
                  aria-label={input.placeholder}
                  className="w-full px-4 py-3 text-sm font-medium bg-card text-foreground rounded-none border-2 border-foreground outline-none focus:ring-2 focus:ring-secondary transition-all"
                />
              </label>
            ))}

            {textarea && (
              <label className="flex flex-col gap-1.5">
                <span className="font-[family-name:var(--font-label)] text-xs font-bold uppercase tracking-wider text-foreground">
                  {textarea.placeholder}
                </span>
                <textarea
                  placeholder={textarea.placeholder}
                  value={formData[textarea.name] || ""}
                  onChange={(e) => setFormData({ ...formData, [textarea.name]: e.target.value })}
                  required={textarea.required}
                  rows={textarea.rows || 5}
                  aria-label={textarea.placeholder}
                  className="w-full px-4 py-3 text-sm font-medium bg-card text-foreground rounded-none border-2 border-foreground outline-none focus:ring-2 focus:ring-secondary transition-all resize-none"
                />
              </label>
            )}

            <div className="pt-2">
              <button
                type="submit"
                disabled={isLoading}
                className="btn-primary group gap-3 text-base px-8 py-3.5 w-full sm:w-auto"
              >
                <span className="btn-label font-bold">
                  {isLoading ? "SENDING..." : isSent ? "MESSAGE SENT!" : buttonText}
                </span>
              </button>
            </div>

            {error && (
              <p className="text-xs font-[family-name:var(--font-label)] text-destructive mt-1">
                {error}
              </p>
            )}
          </form>
        </div>

        {/* Right Framed Window Column */}
        <div className="flex flex-col justify-between gap-6">
          <NudgeFrame tone="foreground" delay={0.2} className="relative min-h-[22rem] lg:min-h-[28rem] h-full w-full rounded-[var(--radius-card)] overflow-hidden border-2 border-foreground bg-muted shadow-xl">
            {(imageSrc || videoSrc) ? (
              <Media
                src={imageSrc || videoSrc || ""}
                alt="Contact workspace"
                className="absolute inset-0 size-full object-cover"
              />
            ) : (
              <div className="absolute inset-0 bg-deep flex items-center justify-center text-deep-foreground font-[family-name:var(--font-heading)] text-3xl uppercase">
                Evlo Digital
              </div>
            )}

            {/* Chip Tag */}
            <div className="absolute top-4 right-4 px-3 py-1 bg-deep text-deep-foreground font-[family-name:var(--font-label)] text-xs uppercase font-bold border border-foreground shadow-sm">
              MELBOURNE STUDIO
            </div>

            {/* Floating CTA Links */}
            {ctaLinks && ctaLinks.length > 0 && (
              <div className="absolute bottom-4 inset-x-4 flex flex-wrap items-center justify-center gap-2 p-2 bg-background/40 backdrop-blur-md rounded-[var(--radius)] border border-foreground/20">
                {ctaLinks.map((link, idx) => (
                  <CtaLinkButton key={idx} {...link} />
                ))}
              </div>
            )}
          </NudgeFrame>

          {/* Sticky Note Caption */}
          <div className="self-end mr-4 bg-muted px-4 py-2 font-[family-name:var(--font-script,var(--font-heading))] text-xl -rotate-2 border border-foreground shadow-sm">
            Fast 24-hour Melbourne turnarounds
          </div>
        </div>

      </div>
    </section>
  );
};

export default ContactSplitFormParallax;
