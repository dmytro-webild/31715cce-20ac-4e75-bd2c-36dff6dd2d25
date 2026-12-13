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
        "group relative inline-flex items-center justify-between gap-3 min-w-0 w-fit max-w-full h-12 pl-6 pr-1.5 text-sm font-semibold rounded-full overflow-hidden cursor-pointer transition-all duration-300 shadow-sm",
        variant === "primary"
          ? "bg-[#121211] text-white hover:text-[#121211]"
          : "bg-white text-[#121211] border border-[#121211]/15 hover:border-[#FF5A1F] hover:text-white",
        className
      )}
    >
      <span className="relative z-10 flex-1 truncate transition-colors duration-300 ease-out font-medium">
        {text}
      </span>
      <div className={cls(
        "relative z-10 flex items-center justify-center size-9 rounded-full shrink-0 transition-all duration-300 group-hover:scale-105 group-hover:rotate-45",
        variant === "primary"
          ? "bg-[#FF5A1F] text-white group-hover:bg-[#121211] group-hover:text-white"
          : "bg-[#FF5A1F] text-white group-hover:bg-[#121211] group-hover:text-white"
      )}>
        <ArrowUpRight className="size-4 stroke-[2.5]" />
      </div>
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none rounded-full">
        <div
          className={cls(
            "absolute right-1 top-1/2 -translate-y-1/2 size-8 rounded-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[18]",
            "bg-[#FF5A1F]"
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
