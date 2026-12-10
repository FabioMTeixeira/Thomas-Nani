"use client";

import { Accessibility, Clock, ExternalLink, MapPin, Phone } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { BUSINESS, getWhatsAppUrl } from "@/data/business";

export function FinalCtaSection() {
  const whatsappHref = getWhatsAppUrl(
    "Olá, Thomas! Gostaria de agendar um atendimento ou solicitar um orçamento."
  );

  return (
    <section
      id="contato"
      className="bg-[#0B0C0F] text-[#F8F9FA] py-16 sm:py-24 border-t border-[#262932]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Esquerda — Chamada Direta */}
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider text-[#FACC15]">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Aberto de Segunda a Sábado · 08h às 18h</span>
            </span>

            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Precisa de diagnóstico confiável em Caçapava?
            </h2>

            <p className="text-base text-[#D1D5DB] leading-relaxed max-w-xl">
              Fale direto com a oficina pelo WhatsApp ou telefone. Atendemos
              manutenções programadas, revisão completa e emergências — inclusive
              aos sábados até as 18h.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <MagneticButton href={whatsappHref} variant="motorsport" external>
                Chamar no WhatsApp
              </MagneticButton>

              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
              >
                <Phone className="h-4 w-4 text-[#FACC15]" aria-hidden="true" />
                <span>Ligar {BUSINESS.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Direita — Cartão de Endereço & Horários */}
          <div className="lg:col-span-6 rounded-xl border border-[#262932] bg-[#14161B] p-6 sm:p-8 space-y-6">
            <div className="flex items-start gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FACC15] text-[#0B0C0F]">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#A1A7B3]">
                  Endereço da Oficina
                </p>
                <p className="mt-1 font-display text-base sm:text-lg font-semibold text-white">
                  {BUSINESS.address}
                </p>
                <p className="mt-1 font-mono text-xs text-[#A1A7B3]">
                  Plus Code: {BUSINESS.plusCode}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#262932]">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#A1A7B3] mb-2">
                  Horário de Funcionamento
                </p>
                <ul className="space-y-1.5 text-sm">
                  {BUSINESS.hoursDetail.map((row) => (
                    <li
                      key={row.day}
                      className="flex items-center justify-between text-[#E5E7EB]"
                    >
                      <span>{row.day}</span>
                      <span className="font-mono text-xs text-[#FACC15]">
                        {row.hours}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2">
                <p className="font-mono text-xs uppercase tracking-wider text-[#A1A7B3] mb-2">
                  Acessibilidade
                </p>
                <div className="flex items-start gap-2 text-xs text-[#D1D5DB] leading-relaxed">
                  <Accessibility
                    className="h-4 w-4 shrink-0 text-[#FACC15] mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    Entrada e estacionamento com acessibilidade para pessoas em
                    cadeira de rodas.
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#0B0C0F] px-4 py-3 text-sm font-semibold text-white transition-colors hover:border-[#FACC15] hover:text-[#FACC15] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
              >
                <span>Abrir rotas no Google Maps</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
