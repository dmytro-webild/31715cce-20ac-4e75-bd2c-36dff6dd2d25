"use client";

import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useButtonClick } from "@/hooks/useButtonClick";
import { cls } from "@/lib/utils";

interface ButtonExpandProps {
  text: string;
  variant?: "primary" | "secondary";
  href?: string;
  onClick?: () => void;
  animate?: boolean;
  animationDelay?: number;
  className?: string;
}

const ButtonExpand = ({ text, variant = "primary", href = "#", onClick, animate = true, animationDelay = 0, className = "" }: ButtonExpandProps) => {
  const handleClick = useButtonClick(href, onClick);

  const button = (
    <a
      href={href}
      onClick={handleClick}
      className={cls(
        "group relative inline-flex items-center justify-between gap-4 min-w-0 w-fit max-w-full h-11 pl-6 pr-1.5 text-sm font-medium rounded-full overflow-hidden cursor-pointer transition-all duration-300 shadow-sm",
        variant === "primary"
          ? "primary-button text-primary-cta-text"
          : "secondary-button text-secondary-cta-text border border-foreground/10",
        className
      )}
    >
      <span className={cls(
        "relative z-10 flex-1 truncate transition-colors duration-500 ease-out",
        variant === "primary" ? "group-hover:text-secondary-cta-text" : "group-hover:text-primary-cta-text"
      )}>
        {text}
      </span>
      <div className={cls(
        "relative z-10 flex items-center justify-center size-8 rounded-full shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-45",
        variant === "primary" ? "bg-secondary-cta text-secondary-cta-text" : "bg-primary-cta text-primary-cta-text"
      )}>
        <ArrowUpRight className="size-4" strokeWidth={2} />
      </div>
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none rounded-full">
        <div
          className={cls(
            "absolute right-1 top-1/2 -translate-y-1/2 size-8 rounded-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[15]",
            variant === "primary" ? "bg-secondary-cta" : "bg-primary-cta"
          )}
        />
      </div>
    </a>
  );

  if (!animate) return button;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: animationDelay, ease: "easeOut" }}
      className="inline-block"
    >
      {button}
    </motion.div>
  );
};

export default ButtonExpand;
