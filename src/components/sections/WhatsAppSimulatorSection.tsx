"use client";

import { ArrowUpRight, MessageCircle } from "lucide-react";
import { useState } from "react";
import { ALL_SERVICES, BUSINESS, getWhatsAppUrl } from "@/data/business";
import { cn } from "@/lib/utils";

const URGENCY_OPTIONS = [
  { id: "agendar", label: "Agendar revisão / orçamento" },
  { id: "recente", label: "Problema recente no carro" },
  { id: "socorro", label: "Emergência / Bateria / Guincho" },
];

export function WhatsAppSimulatorSection() {
  const [selectedService, setSelectedService] = useState<string>(
    ALL_SERVICES[0].name
  );
  const [selectedUrgency, setSelectedUrgency] = useState<string>(
    URGENCY_OPTIONS[0].label
  );
  const [vehicleModel, setVehicleModel] = useState<string>("");

  const builtMessage = [
    "Olá, Thomas! Gostaria de falar com a oficina.",
    `• Sistema/Serviço: ${selectedService}`,
    `• Situação: ${selectedUrgency}`,
    vehicleModel.trim() ? `• Veículo: ${vehicleModel.trim()}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappUrl = getWhatsAppUrl(builtMessage);

  return (
    <section
      id="orcamento"
      className="border-t border-[#D4D6DC] bg-white py-16 sm:py-24 text-[#111318]"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-[#D4D6DC] bg-[#F2F2F4] p-6 sm:p-10">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111318]">
              Monte sua mensagem para o WhatsApp em 3 cliques
            </h2>
            <p className="text-sm sm:text-base text-[#4B505C]">
              Selecione o que seu carro precisa e envie direto para o{" "}
              <span className="font-semibold text-[#111318]">
                {BUSINESS.phoneDisplay}
              </span>
              .
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-5">
              {/* Passo 1 */}
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#111318] font-semibold">
                  1. Qual sistema precisa de atenção?
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {ALL_SERVICES.map((srv) => {
                    const active = selectedService === srv.name;
                    return (
                      <button
                        key={srv.id}
                        type="button"
                        onClick={() => setSelectedService(srv.name)}
                        aria-pressed={active}
                        className={cn(
                          "rounded-md px-3 py-2 text-xs sm:text-sm font-medium border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111318]",
                          active
                            ? "bg-[#111318] text-white border-[#111318]"
                            : "bg-white text-[#111318] border-[#D4D6DC] hover:border-[#111318]"
                        )}
                      >
                        {srv.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Passo 2 */}
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#111318] font-semibold">
                  2. Como está a situação?
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {URGENCY_OPTIONS.map((opt) => {
                    const active = selectedUrgency === opt.label;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSelectedUrgency(opt.label)}
                        aria-pressed={active}
                        className={cn(
                          "rounded-md px-3 py-2 text-xs sm:text-sm font-medium border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111318]",
                          active
                            ? "bg-[#B91C1C] text-white border-[#B91C1C]"
                            : "bg-white text-[#111318] border-[#D4D6DC] hover:border-[#111318]"
                        )}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Passo 3 */}
              <div>
                <label
                  htmlFor="vehicle-model-input"
                  className="block font-mono text-xs uppercase tracking-wider text-[#111318] font-semibold"
                >
                  3. Modelo e ano do veículo (opcional)
                </label>
                <input
                  id="vehicle-model-input"
                  type="text"
                  value={vehicleModel}
                  onChange={(e) => setVehicleModel(e.target.value)}
                  placeholder="Ex.: Gol 1.6 2018 / Onix 2020"
                  className="mt-2 w-full rounded-md border border-[#D4D6DC] bg-white px-4 py-2.5 text-sm text-[#111318] placeholder:text-[#4B505C] focus:border-[#111318] focus:outline-none focus:ring-2 focus:ring-[#111318]/20"
                />
              </div>
            </div>

            {/* Prévia da Mensagem (sem card aninhado) */}
            <div className="lg:col-span-5 flex flex-col justify-between border-t pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6 border-[#D4D6DC]">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#4B505C]">
                  <MessageCircle className="h-4 w-4 text-[#B91C1C]" aria-hidden="true" />
                  <span>Prévia da mensagem</span>
                </div>
                <pre className="mt-3 whitespace-pre-wrap rounded-md bg-white p-4 font-sans text-sm text-[#111318] leading-relaxed border border-[#D4D6DC]">
                  {builtMessage}
                </pre>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#B91C1C] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#991B1B] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B91C1C] focus-visible:ring-offset-2"
              >
                <span>Enviar no WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
