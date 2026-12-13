"use client";

import ButtonExpand from "@/components/ui/ButtonExpand";

interface ButtonProps {
  text: string;
  variant?: "primary" | "secondary";
  href?: string;
  onClick?: () => void;
  animate?: boolean;
  animationDelay?: number;
  className?: string;
}

const Button = (props: ButtonProps) => {
  return <ButtonExpand {...props} />;
};

export default Button;
