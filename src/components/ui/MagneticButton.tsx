"use client";

import { ArrowRight } from "lucide-react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useRef } from "react";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: "motorsport" | "elevador" | "carbon" | "ghost-light";
  className?: string;
  external?: boolean;
  ariaLabel?: string;
}

export function MagneticButton({
  href,
  children,
  variant = "motorsport",
  className,
  external = false,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.5 });

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (shouldReduceMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    x.set(offsetX * 0.18);
    y.set(offsetY * 0.22);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const styles = {
    motorsport:
      "bg-[#FACC15] text-[#0B0C0F] hover:bg-[#FDE047] shadow-[0_0_0_1px_rgba(250,204,21,0.35)]",
    elevador:
      "bg-[#B91C1C] text-white hover:bg-[#991B1B] shadow-[0_0_0_1px_rgba(185,28,28,0.25)]",
    carbon:
      "bg-[#111318] text-[#FAFAFA] hover:bg-[#1F232D] shadow-[0_0_0_1px_rgba(17,19,24,0.2)]",
    "ghost-light":
      "bg-white/10 text-[#F8F9FA] border border-white/20 hover:bg-white/16 backdrop-blur-sm",
  };

  const dotStyles = {
    motorsport: "bg-[#0B0C0F] text-[#FACC15]",
    elevador: "bg-white text-[#B91C1C]",
    carbon: "bg-[#FACC15] text-[#0B0C0F]",
    "ghost-light": "bg-[#FACC15] text-[#0B0C0F]",
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      aria-label={ariaLabel}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={shouldReduceMotion ? undefined : { x: springX, y: springY }}
      className={cn(
        "group inline-flex items-center justify-center gap-3 rounded-full px-6 py-3.5 text-sm font-semibold tracking-tight transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0C0F]",
        styles[variant],
        className
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "relative flex h-6 w-6 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-110",
          dotStyles[variant]
        )}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-current transition-opacity duration-200 group-hover:opacity-0" />
        <ArrowRight className="absolute h-3.5 w-3.5 opacity-0 -translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0" />
      </span>
      <span>{children}</span>
    </motion.a>
  );
}
