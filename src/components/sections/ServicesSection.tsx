"use client";

import { ArrowUpRight, BatteryCharging, Cog, Disc, Gauge, Settings2, ShieldAlert, Wrench } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { ALL_SERVICES, getWhatsAppUrl } from "@/data/business";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  { id: "todos", label: "Todos (7)" },
  { id: "motor-injecao", label: "Motor & Injeção" },
  { id: "transmissao-rodagem", label: "Transmissão & Rodagem" },
  { id: "eletrica-socorro", label: "Elétrica & Bateria" },
] as const;

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  motor: Cog,
  injecao: Gauge,
  cambio: Settings2,
  embreagem: Wrench,
  suspensao: ShieldAlert,
  freios: Disc,
  "eletrica-bateria": BatteryCharging,
};

export function ServicesSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("todos");
  const shouldReduceMotion = useReducedMotion();

  const filteredServices =
    selectedCategory === "todos"
      ? ALL_SERVICES
      : ALL_SERVICES.filter((s) => s.category === selectedCategory);

  return (
    <section id="servicos" className="py-16 sm:py-24 bg-[#F2F2F4] text-[#111318]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-3">
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#111318]">
              Mecânica geral e elétrica em Caçapava
            </h2>
            <p className="text-base text-[#4B505C] leading-relaxed">
              Dos 6 sistemas principais da fachada ao socorro elétrico e troca de
              bateria: cada diagnóstico é explicado antes da execução.
            </p>
          </div>

          {/* Filtro animado com layoutId */}
          <div
            className="flex flex-wrap lg:flex-nowrap shrink-0 gap-1.5 rounded-lg border border-[#D4D6DC] bg-white p-1.5"
            role="tablist"
            aria-label="Filtrar serviços por categoria"
          >
            {CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={cn(
                    "relative whitespace-nowrap rounded-md px-3 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111318]",
                    isSelected
                      ? "text-white"
                      : "text-[#4B505C] hover:text-[#111318]"
                  )}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="services-category-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-md bg-[#111318]"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Grade de Cards */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((service, index) => {
            const Icon = ICON_MAP[service.id] ?? Wrench;
            return (
              <motion.article
                key={service.id}
                layout={!shouldReduceMotion}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: index * 0.04 }}
                className="group flex flex-col justify-between rounded-lg border border-[#D4D6DC] bg-white p-6 transition-colors duration-200 hover:border-[#111318]/40"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-md bg-[#F2F2F4] text-[#111318] border border-[#D4D6DC] transition-colors group-hover:bg-[#111318] group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs text-[#4B505C]">
                      {service.code}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-bold text-[#111318]">
                    {service.name}
                  </h3>

                  <p className="mt-2 text-sm text-[#4B505C] leading-relaxed">
                    {service.summary}
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-[#E4E5E9] pt-4">
                    {service.symptoms.map((symptom) => (
                      <li
                        key={symptom}
                        className="flex items-center gap-2 text-xs text-[#111318]"
                      >
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-[#B91C1C]"
                        />
                        <span>{symptom}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E4E5E9] flex items-center justify-between">
                  <span className="font-handwriting text-xs text-[#4B505C] pr-2">
                    {service.handwritingNote}
                  </span>
                  <a
                    href={getWhatsAppUrl(service.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#B91C1C] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#991B1B] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B91C1C] focus-visible:ring-offset-2"
                  >
                    <span>Orçar</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
