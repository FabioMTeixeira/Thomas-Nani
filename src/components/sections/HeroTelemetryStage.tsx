"use client";

import { ArrowUpRight, Gauge, Wrench } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import Image from "next/image";
import { useRef, useState } from "react";
import { getWhatsAppUrl, TELEMETRY_SYSTEMS } from "@/data/business";
import { cn } from "@/lib/utils";

export function HeroTelemetryStage() {
  const [activeId, setActiveId] = useState<string>(TELEMETRY_SYSTEMS[0].id);
  const stageRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const rotateX = useSpring(
    useTransform(mouseY, [0, 1], [4.5, -4.5]),
    { stiffness: 160, damping: 24 }
  );
  const rotateY = useSpring(
    useTransform(mouseX, [0, 1], [-5, 5]),
    { stiffness: 160, damping: 24 }
  );

  const activeSystem =
    TELEMETRY_SYSTEMS.find((s) => s.id === activeId) ?? TELEMETRY_SYSTEMS[0];

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || e.pointerType === "touch" || !stageRef.current) {
      return;
    }
    const rect = stageRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handlePointerLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <div className="relative" style={{ perspective: 1100 }}>
      <motion.div
        ref={stageRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={shouldReduceMotion ? undefined : { rotateX, rotateY }}
        className="relative rounded-xl border border-[#262932] bg-[#14161B]/95 p-4 sm:p-5 shadow-2xl backdrop-blur-md"
      >
        {/* Barra superior de telemetria */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#262932]">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#A1A7B3]">
            <Gauge className="h-3.5 w-3.5 text-[#FACC15]" aria-hidden="true" />
            <span>Inspeção Interativa · 6 Sistemas</span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0B0C0F] px-2.5 py-1 font-mono text-xs text-[#FACC15] border border-[#262932]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FACC15]" aria-hidden="true" />
            {activeSystem.code}
          </span>
        </div>

        {/* Visor central: foto real da oficina + silhueta técnica vetorial com hotspots */}
        <div className="relative mt-4 aspect-[16/10] w-full overflow-hidden rounded-lg border border-[#262932] bg-[#0B0C0F]">
          <Image
            src="/images/hero-oficina-elevador.jpg"
            alt="Interior da oficina Thomas Nani com elevador hidráulico vermelho e carro em atendimento"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-[#0B0C0F]/95 via-[#0B0C0F]/70 to-[#0B0C0F]/45" />

          {/* Silhueta vetorial de veículo + circuito animado */}
          <svg
            viewBox="0 0 400 220"
            className="absolute inset-0 h-full w-full pointer-events-none"
            fill="none"
            aria-hidden="true"
          >
            {/* Linha de base / elevador */}
            <motion.line
              x1="36"
              y1="168"
              x2="364"
              y2="168"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1.5"
              initial={shouldReduceMotion ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
            />
            {/* Silhueta do carro */}
            <motion.path
              d="M52 142 L66 112 L116 102 L162 72 L254 72 L308 104 L348 114 L354 142 L322 142 M268 142 H134 M80 142 H52"
              stroke="rgba(255,255,255,0.72)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={shouldReduceMotion ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            />
            {/* Rodas */}
            <circle cx="106" cy="142" r="22" stroke="rgba(255,255,255,0.55)" strokeWidth="2" />
            <circle cx="106" cy="142" r="9" stroke="#FACC15" strokeWidth="1.5" />
            <circle cx="296" cy="142" r="22" stroke="rgba(255,255,255,0.55)" strokeWidth="2" />
            <circle cx="296" cy="142" r="9" stroke="#FACC15" strokeWidth="1.5" />
            {/* Linha de pulso conectando ao hotspot ativo */}
            <motion.line
              key={activeSystem.id}
              x1="200"
              y1="26"
              x2={activeSystem.hotspot.x * 4}
              y2={activeSystem.hotspot.y * 2.2}
              stroke="#FACC15"
              strokeWidth="1.2"
              strokeDasharray="4 4"
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 0.7 }}
              transition={{ duration: 0.3 }}
            />
          </svg>

          {/* 6 Hotspots interativos clicáveis */}
          {TELEMETRY_SYSTEMS.map((sys) => {
            const isActive = sys.id === activeSystem.id;
            return (
              <button
                key={sys.id}
                type="button"
                onClick={() => setActiveId(sys.id)}
                style={{ left: `${sys.hotspot.x}%`, top: `${sys.hotspot.y}%` }}
                aria-label={`Inspecionar sistema ${sys.name}`}
                aria-pressed={isActive}
                className={cn(
                  "absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]",
                  isActive
                    ? "h-8 w-8 bg-[#FACC15] text-[#0B0C0F] shadow-[0_0_0_6px_rgba(250,204,21,0.22)] z-10 scale-110"
                    : "h-7 w-7 bg-[#14161B]/90 text-white border border-white/40 hover:border-[#FACC15] hover:scale-110"
                )}
              >
                <span className="font-mono text-xs font-bold">
                  {sys.code.split("-")[1]}
                </span>
              </button>
            );
          })}

          {/* Legenda canto inferior do visor */}
          <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-xs font-mono text-[#D1D5DB] pointer-events-none">
            <span>Oficina R. Maranhão, 236</span>
            <span className="text-[#FACC15]">Clique nos pontos 01–06</span>
          </div>
        </div>

        {/* Seletor em pílulas com layoutId */}
        <div
          className="mt-3 grid grid-cols-3 sm:grid-cols-6 gap-1.5"
          role="tablist"
          aria-label="Sistemas do veículo"
        >
          {TELEMETRY_SYSTEMS.map((sys) => {
            const isActive = sys.id === activeSystem.id;
            return (
              <button
                key={sys.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(sys.id)}
                className={cn(
                  "relative rounded-md px-2 py-2 text-xs font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]",
                  isActive
                    ? "text-[#0B0C0F] font-semibold"
                    : "text-[#D1D5DB] hover:text-white bg-[#0B0C0F]/60 border border-[#262932]"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="hero-telemetry-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-md bg-[#FACC15]"
                  />
                )}
                <span className="relative z-10 truncate block">{sys.shortLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Leitura do sistema selecionado (sem card aninhado) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSystem.id}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="mt-4 pt-4 border-t border-[#262932]"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1 max-w-md">
                <div className="flex items-center gap-2">
                  <Wrench className="h-4 w-4 text-[#FACC15]" aria-hidden="true" />
                  <h2 className="font-display text-base font-semibold text-white">
                    {activeSystem.name}
                  </h2>
                </div>
                <p className="text-sm text-[#D1D5DB] leading-relaxed">
                  {activeSystem.summary}
                </p>
              </div>

              <a
                href={getWhatsAppUrl(activeSystem.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#FACC15]/40 bg-[#FACC15]/10 px-3.5 py-2 text-xs font-semibold text-[#FACC15] transition-colors hover:bg-[#FACC15] hover:text-[#0B0C0F] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
              >
                <span>Orçar {activeSystem.shortLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-3 pt-3 border-t border-[#262932]/60 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {activeSystem.symptoms.map((symptom) => (
                  <span
                    key={symptom}
                    className="rounded bg-[#0B0C0F] px-2.5 py-1 font-mono text-xs text-[#D1D5DB] border border-[#262932]"
                  >
                    {symptom}
                  </span>
                ))}
              </div>
              <p className="font-handwriting text-sm text-[#FACC15]/90">
                {activeSystem.handwritingNote}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
