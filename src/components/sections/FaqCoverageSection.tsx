"use client";

import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { FAQS } from "@/data/business";
import { cn } from "@/lib/utils";

export function FaqCoverageSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="duvidas" className="py-16 sm:py-24 bg-white text-[#111318] border-t border-[#D4D6DC]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="space-y-3 text-center">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111318]">
            Dúvidas frequentes antes de trazer seu carro
          </h2>
        </div>

        <div className="mt-10 divide-y divide-[#D4D6DC] rounded-xl border border-[#D4D6DC] bg-[#F2F2F4]/40">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={faq.question} className="px-5 sm:px-6">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111318]"
                >
                  <span className="font-display text-sm sm:text-base font-semibold text-[#111318]">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 shrink-0 text-[#4B505C] transition-transform duration-200",
                      isOpen && "rotate-180 text-[#B91C1C]"
                    )}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={shouldReduceMotion ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={shouldReduceMotion ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 text-sm sm:text-base text-[#4B505C] leading-relaxed">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
