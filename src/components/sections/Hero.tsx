"use client";

import { Clock, MapPin, ShieldCheck, Star } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import NumberTicker from "@/components/fancy/text/basic-number-ticker";
import Letter3DSwap from "@/components/fancy/text/letter-3d-swap";
import { HeroNeuroShader } from "@/components/sections/HeroNeuroShader";
import { HeroTelemetryStage } from "@/components/sections/HeroTelemetryStage";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { BUSINESS, getWhatsAppUrl } from "@/data/business";

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const mainWhatsappHref = getWhatsAppUrl(
    "Olá, Thomas! Gostaria de agendar uma avaliação para o meu veículo."
  );

  return (
    <section
      id="topo"
      className="relative overflow-hidden bg-[#0B0C0F] text-[#F8F9FA] pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24"
    >
      <HeroNeuroShader />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Bento Esquerdo — Headline Cinética + CTAs + Métricas Reais */}
          <div className="lg:col-span-6 space-y-7">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider text-[#E5E7EB]"
            >
              <MapPin className="h-3.5 w-3.5 text-[#FACC15]" aria-hidden="true" />
              <span>{BUSINESS.neighborhood} · {BUSINESS.city}</span>
            </motion.div>

            <motion.div
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, clipPath: "inset(0 0 100% 0)" }
              }
              animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-2"
            >
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-bold tracking-tight leading-[1.1] text-white">
                Mecânica e elétrica na{" "}
                <span className="inline-block text-[#FACC15]">
                  <Letter3DSwap
                    mainClassName="font-display font-bold text-[#FACC15]"
                    rotateDirection="top"
                    staggerDuration={0.025}
                  >
                    raiz do problema
                  </Letter3DSwap>
                </span>
              </h1>
            </motion.div>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="max-w-xl text-base sm:text-lg text-[#D1D5DB] leading-relaxed"
            >
              Diagnóstico transparente em motor, injeção eletrônica, câmbio,
              embreagem, suspensão, freios e bateria — sem trocas desnecessárias
              e com atendimento completo aos sábados até 18h.
            </motion.p>

            {/* CTAs Principais */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-wrap items-center gap-3.5"
            >
              <MagneticButton
                href={mainWhatsappHref}
                variant="motorsport"
                external
              >
                Agendar no WhatsApp
              </MagneticButton>

              <MagneticButton href="#servicos" variant="ghost-light">
                Explorar Sistemas
              </MagneticButton>
            </motion.div>

            {/* 3 Mini-Tiles Bento com Métricas Reais */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2"
            >
              <div className="rounded-lg border border-[#262932] bg-[#14161B]/90 p-3.5">
                <div className="flex items-center gap-1.5 text-[#FACC15]">
                  <Star className="h-4 w-4 fill-[#FACC15]" aria-hidden="true" />
                  <span className="font-display text-xl font-bold text-white">
                    4,7
                  </span>
                </div>
                <p className="mt-1 font-mono text-xs text-[#A1A7B3]">
                  <NumberTicker
                    from={40}
                    target={BUSINESS.rating.total}
                    transition={{ duration: 1.4, ease: "easeOut" }}
                    className="text-white font-semibold"
                  />{" "}
                  avaliações reais
                </p>
              </div>

              <div className="rounded-lg border border-[#262932] bg-[#14161B]/90 p-3.5">
                <div className="flex items-center gap-1.5 text-[#FACC15]">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                  <span className="font-display text-xl font-bold text-white">
                    Sáb 18h
                  </span>
                </div>
                <p className="mt-1 font-mono text-xs text-[#A1A7B3]">
                  Seg a Sáb · 08:00–18:00
                </p>
              </div>

              <div className="rounded-lg border border-[#262932] bg-[#14161B]/90 p-3.5">
                <div className="flex items-center gap-1.5 text-[#FACC15]">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span className="font-display text-xl font-bold text-white">
                    83x 5★
                  </span>
                </div>
                <p className="mt-1 font-mono text-xs text-[#A1A7B3]">
                  Honestidade &amp; preço justo
                </p>
              </div>
            </motion.div>
          </div>

          {/* Bento Direito — Palco Interativo de Telemetria */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="lg:col-span-6"
          >
            <HeroTelemetryStage />
          </motion.div>
        </div>
      </div>

      {/* Transição limpa para o corpo Concreto Usinado */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
      />
    </section>
  );
}
