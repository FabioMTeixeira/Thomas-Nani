"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { PROCESS_STEPS } from "@/data/business";

export function ProcessTimelineSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 45%"],
  });

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section
      id="processo"
      ref={containerRef}
      className="py-16 sm:py-24 bg-[#F2F2F4] text-[#111318]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3">
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#111318]">
            Da chegada do carro à entrega segura
          </h2>
          <p className="text-base text-[#4B505C] leading-relaxed">
            Processo enxuto e direto, elogiado por moradores de Caçapava e até
            por motoristas em viagem que precisaram de socorro rápido.
          </p>
        </div>

        {/* Barra de progresso vinculada ao scroll */}
        <div className="mt-10 hidden lg:block">
          <div className="h-1 w-full rounded-full bg-[#D4D6DC] overflow-hidden">
            <motion.div
              className="h-full origin-left bg-[#B91C1C]"
              style={shouldReduceMotion ? { scaleX: 1 } : { scaleX }}
            />
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="rounded-lg border border-[#D4D6DC] bg-white p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm font-bold text-[#B91C1C]">
                    ETAPA {item.step}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-[#111318]" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-[#111318]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#4B505C] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
