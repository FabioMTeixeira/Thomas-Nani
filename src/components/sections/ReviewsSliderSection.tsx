"use client";

import { ChevronLeft, ChevronRight, ExternalLink, Quote, Star } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import {
  BUSINESS,
  GOOGLE_HIGHLIGHT_SNIPPETS,
  REAL_REVIEWS,
} from "@/data/business";
import { cn } from "@/lib/utils";

export function ReviewsSliderSection() {
  const [index, setIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const currentReview = REAL_REVIEWS[index];

  const handlePrev = () => {
    setIndex((prev) => (prev === 0 ? REAL_REVIEWS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setIndex((prev) => (prev === REAL_REVIEWS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="avaliacoes"
      className="py-16 sm:py-24 bg-[#F2F2F4] text-[#111318] border-t border-[#D4D6DC]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Esquerda Fixa — Placar Real 4,7 ★ + Distribuição + Tópicos */}
          <div className="lg:col-span-5 space-y-6 rounded-xl border border-[#D4D6DC] bg-white p-6 sm:p-8">
            <span className="inline-block font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#B91C1C]">
              Reputação Verificada · Google Maps
            </span>

            <div className="flex items-end gap-4">
              <span className="font-display text-5xl sm:text-6xl font-bold tracking-tight text-[#111318]">
                {BUSINESS.rating.averageLabel}
              </span>
              <div className="pb-1.5 space-y-1">
                <div className="flex items-center gap-1" aria-label="Nota 4,7 de 5 estrelas">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      className={cn(
                        "h-4 w-4",
                        s <= 5 ? "fill-[#B91C1C] text-[#B91C1C]" : "text-[#D4D6DC]"
                      )}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="text-sm text-[#4B505C]">
                  Baseado em{" "}
                  <strong className="text-[#111318]">
                    {BUSINESS.rating.total} avaliações
                  </strong>
                </p>
              </div>
            </div>

            {/* Distribuição Real */}
            <div className="space-y-2 pt-2 border-t border-[#E4E5E9]">
              {BUSINESS.rating.distribution.map((row) => {
                const percent = Math.round(
                  (row.count / BUSINESS.rating.total) * 100
                );
                return (
                  <div key={row.stars} className="flex items-center gap-3 text-xs">
                    <span className="w-8 font-mono text-[#111318]">
                      {row.stars} ★
                    </span>
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#E4E5E9]">
                      <div
                        className="h-full rounded-full bg-[#111318]"
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                    <span className="w-7 text-right font-mono text-[#4B505C]">
                      {row.count}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Tópicos Reais */}
            <div className="pt-2">
              <p className="font-mono text-xs uppercase tracking-wider text-[#4B505C] mb-2.5">
                Mais citados pelos clientes
              </p>
              <div className="flex flex-wrap gap-1.5">
                {BUSINESS.rating.topics.map((topic) => (
                  <span
                    key={topic.label}
                    className="rounded-full border border-[#D4D6DC] bg-[#F2F2F4] px-3 py-1 text-xs font-medium text-[#111318]"
                  >
                    {topic.label} ({topic.count})
                  </span>
                ))}
              </div>
            </div>

            <a
              href={BUSINESS.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#B91C1C] hover:underline cursor-pointer"
            >
              <span>Ver todas as avaliações no Google Maps</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {/* Direita — Slider Editorial Interativo */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111318]">
                  O que os clientes relatam
                </h2>
                <p className="mt-1 text-sm text-[#4B505C]">
                  Depoimentos reais públicos do perfil no Google Maps.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Avaliação anterior"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4D6DC] bg-white text-[#111318] transition-colors hover:bg-[#111318] hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111318]"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Próxima avaliação"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4D6DC] bg-white text-[#111318] transition-colors hover:bg-[#111318] hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111318]"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Card do Depoimento */}
            <div className="relative min-h-[260px] rounded-xl border border-[#D4D6DC] bg-white p-6 sm:p-8 flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentReview.author}
                  initial={shouldReduceMotion ? false : { opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, x: -12 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-5"
                >
                  <div className="flex items-center justify-between">
                    <Quote className="h-7 w-7 text-[#B91C1C]/40" aria-hidden="true" />
                    <div className="flex items-center gap-1" aria-label="5 de 5 estrelas">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          className="h-4 w-4 fill-[#B91C1C] text-[#B91C1C]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                  </div>

                  <blockquote className="text-base sm:text-lg text-[#111318] leading-relaxed">
                    “{currentReview.text}”
                  </blockquote>

                  <div className="pt-4 border-t border-[#E4E5E9] flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="font-display text-sm font-bold text-[#111318]">
                        {currentReview.author}
                      </p>
                      <p className="text-xs text-[#4B505C]">
                        {[currentReview.badge, currentReview.relativeDate]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                    </div>
                    {currentReview.extra && (
                      <span className="rounded-md bg-[#F2F2F4] px-2.5 py-1 font-mono text-xs text-[#111318] border border-[#D4D6DC]">
                        {currentReview.extra}
                      </span>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Indicadores */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2" role="tablist" aria-label="Selecionar avaliação">
                {REAL_REVIEWS.map((rev, idx) => (
                  <button
                    key={rev.author}
                    type="button"
                    role="tab"
                    aria-selected={idx === index}
                    aria-label={`Ver avaliação de ${rev.author}`}
                    onClick={() => setIndex(idx)}
                    className={cn(
                      "h-2.5 rounded-full transition-all cursor-pointer",
                      idx === index
                        ? "w-8 bg-[#111318]"
                        : "w-2.5 bg-[#D4D6DC] hover:bg-[#4B505C]"
                    )}
                  />
                ))}
              </div>
              <span className="font-mono text-xs text-[#4B505C]">
                0{index + 1} / 0{REAL_REVIEWS.length}
              </span>
            </div>

            {/* 2 Trechos Oficiais em Destaque da Ficha */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {GOOGLE_HIGHLIGHT_SNIPPETS.map((snippet) => (
                <div
                  key={snippet}
                  className="rounded-lg border border-[#D4D6DC] bg-white/70 px-4 py-3 text-xs text-[#4B505C]"
                >
                  <span className="font-mono text-xs uppercase tracking-wider text-[#B91C1C] block mb-1">
                    Destaque do Google Maps
                  </span>
                  <p className="text-[#111318] font-medium">“{snippet}”</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
