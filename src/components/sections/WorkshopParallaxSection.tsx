"use client";

import { CheckCircle2, Accessibility, Users } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import Floating, { FloatingElement } from "@/components/fancy/image/parallax-floating";

const WORKSHOP_HIGHLIGHTS = [
  {
    icon: CheckCircle2,
    title: "Equipamento de ponta & bancada organizada",
    description:
      "Elevador hidráulico, scanner eletrônico e painel completo de ferramentas para agilizar o diagnóstico e evitar retrabalhos.",
  },
  {
    icon: Users,
    title: "Thomas e equipe atenciosa",
    description:
      "Atendimento próximo com o proprietário e dois colaboradores reconhecidos nas avaliações pelo cuidado e bom humor.",
  },
  {
    icon: Accessibility,
    title: "Entrada e estacionamento acessíveis",
    description:
      "Estrutura na R. Maranhão, 236 com acesso e estacionamento adaptados para pessoas em cadeira de rodas.",
  },
];

export function WorkshopParallaxSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="oficina"
      className="relative overflow-hidden border-y border-[#D4D6DC] bg-white py-16 sm:py-24 text-[#111318]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Coluna Editorial + Compromisso Caligráfico */}
          <div className="lg:col-span-5 space-y-6">
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#111318]">
              Transparência da bancada ao elevador
            </h2>

            <p className="text-base text-[#4B505C] leading-relaxed">
              Quem entra na oficina percebe rápido: ferramental organizado, peças
              e filtros de procedência e explicação honesta do que o veículo
              realmente precisa.
            </p>

            <div className="space-y-4 pt-2">
              {WORKSHOP_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-3.5 rounded-lg border border-[#E4E5E9] bg-[#F2F2F4]/60 p-4"
                  >
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#111318] text-white">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-[#111318]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#4B505C] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Assinatura em PetricorCaligrafia */}
            <div className="rounded-lg border border-[#D4D6DC] bg-[#F2F2F4] px-5 py-4">
              <p className="font-caligrafia text-2xl sm:text-[1.75rem] leading-snug text-[#111318]">
                Diagnóstico honesto, sem trocas desnecessárias
              </p>
              <p className="mt-1 font-mono text-xs uppercase tracking-wider text-[#4B505C]">
                Thomas Nani · Auto Mecânica em Geral
              </p>
            </div>
          </div>

          {/* Coluna Direita — Parallax Floating (Desktop) + Grid Limpo (Mobile) */}
          <div className="lg:col-span-7">
            {/* Desktop Parallax Floating */}
            <div className="hidden md:block">
              <Floating
                sensitivity={shouldReduceMotion ? 0 : 0.75}
                easingFactor={0.07}
                className="relative h-[540px] w-full rounded-xl border border-[#D4D6DC] bg-[#F2F2F4] overflow-hidden"
              >
                <FloatingElement depth={0.6} className="top-[4%] left-[4%] w-[46%]">
                  <motion.div
                    initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="overflow-hidden rounded-lg border border-[#D4D6DC] bg-white shadow-md"
                  >
                    <div className="relative aspect-[4/3] w-full">
                      <Image
                        src="/images/bancada-ferramentas.jpg"
                        alt="Bancada metálica vermelha e painel organizador de chaves na oficina"
                        fill
                        sizes="(max-width: 1024px) 50vw, 35vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="px-3 py-2 flex items-center justify-between text-xs">
                      <span className="font-mono text-[#111318] font-medium">
                        Bancada &amp; Ferramental
                      </span>
                      <span className="font-handwriting text-[#4B505C]">
                        Organização diária
                      </span>
                    </div>
                  </motion.div>
                </FloatingElement>

                <FloatingElement depth={1.2} className="top-[5%] right-[4%] w-[45%]">
                  <motion.div
                    initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="overflow-hidden rounded-lg border border-[#D4D6DC] bg-white shadow-md"
                  >
                    <div className="relative aspect-[4/3] w-full">
                      <Image
                        src="/images/diagnostico-injecao.jpg"
                        alt="Leitura de injeção eletrônica com scanner automotivo OBD-II"
                        fill
                        sizes="(max-width: 1024px) 45vw, 30vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="px-3 py-2 flex items-center justify-between text-xs">
                      <span className="font-mono text-[#111318] font-medium">
                        Scanner &amp; Injeção
                      </span>
                      <span className="font-handwriting text-[#4B505C]">
                        Leitura precisa
                      </span>
                    </div>
                  </motion.div>
                </FloatingElement>

                <FloatingElement depth={1.7} className="bottom-[4%] left-[27%] w-[46%]">
                  <motion.div
                    initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="overflow-hidden rounded-lg border border-[#D4D6DC] bg-white shadow-lg"
                  >
                    <div className="relative aspect-[4/3] w-full">
                      <Image
                        src="/images/suspensao-freios.jpg"
                        alt="Conjunto de freio a disco e suspensão inspecionado no elevador"
                        fill
                        sizes="(max-width: 1024px) 48vw, 32vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="px-3 py-2 flex items-center justify-between text-xs">
                      <span className="font-mono text-[#111318] font-medium">
                        Freios &amp; Suspensão
                      </span>
                      <span className="font-handwriting text-[#4B505C]">
                        Inspeção no elevador
                      </span>
                    </div>
                  </motion.div>
                </FloatingElement>
              </Floating>
            </div>

            {/* Mobile Grid Limpo (sem sobreposição) */}
            <div className="grid grid-cols-1 gap-4 md:hidden">
              {[
                {
                  src: "/images/bancada-ferramentas.jpg",
                  alt: "Bancada metálica vermelha e painel organizador de chaves na oficina",
                  label: "Bancada & Ferramental",
                },
                {
                  src: "/images/diagnostico-injecao.jpg",
                  alt: "Leitura de injeção eletrônica com scanner automotivo OBD-II",
                  label: "Scanner & Injeção",
                },
                {
                  src: "/images/suspensao-freios.jpg",
                  alt: "Conjunto de freio a disco e suspensão inspecionado no elevador",
                  label: "Freios & Suspensão",
                },
              ].map((photo) => (
                <div
                  key={photo.src}
                  className="overflow-hidden rounded-lg border border-[#D4D6DC] bg-white"
                >
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="px-3 py-2 font-mono text-xs font-medium text-[#111318]">
                    {photo.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
