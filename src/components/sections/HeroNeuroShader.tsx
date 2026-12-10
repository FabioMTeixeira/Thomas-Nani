"use client";

import { NeuroNoise } from "@paper-design/shaders-react";
import { useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

export function HeroNeuroShader() {
  const [mounted, setMounted] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_75%_30%,rgba(185,28,28,0.18),transparent_52%),radial-gradient(circle_at_20%_70%,rgba(250,204,21,0.08),transparent_45%)]"
      />
    );
  }

  return (
    <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
      <NeuroNoise
        colorFront="#FACC15"
        colorMid="#B91C1C"
        colorBack="#0B0C0F"
        brightness={0.14}
        contrast={0.42}
        speed={shouldReduceMotion ? 0 : 0.35}
        scale={1.15}
        style={{ width: "100%", height: "100%", opacity: 0.42 }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B0C0F]/70 via-[#0B0C0F]/55 to-[#0B0C0F]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_35%,rgba(11,12,15,0.2),#0B0C0F_85%)]" />
    </div>
  );
}
