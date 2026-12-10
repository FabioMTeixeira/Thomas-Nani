"use client";

import { Menu, MessageCircle, X } from "lucide-react";
import { useState } from "react";
import { BUSINESS, getWhatsAppUrl } from "@/data/business";

const NAV_LINKS = [
  { label: "Serviços", href: "#servicos" },
  { label: "Oficina", href: "#oficina" },
  { label: "Avaliações", href: "#avaliacoes" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const whatsappHref = getWhatsAppUrl(
    "Olá, Thomas! Vi a página da oficina e gostaria de agendar uma avaliação."
  );

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-white/10 bg-[#0B0C0F]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Emblema esportivo inspirado na fachada real */}
        <a
          href="#topo"
          className="group flex items-center gap-3 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] rounded-md px-1 py-1"
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-md border border-white/15 bg-[#14161B] transition-colors group-hover:border-[#FACC15]/60"
          >
            <svg
              viewBox="0 0 40 20"
              className="h-4 w-7 text-white"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M3 13.5H7.5L13 7.5H25.5L32.5 11.5L37 12.5V14.5H33.5M27 14.5H13.5"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="10.5" cy="14.5" r="2.2" stroke="#FACC15" strokeWidth="1.8" />
              <circle cx="30" cy="14.5" r="2.2" stroke="#FACC15" strokeWidth="1.8" />
            </svg>
          </span>
          <div className="flex flex-col leading-none min-w-0">
            <span className="font-display text-sm font-bold tracking-wider text-white whitespace-nowrap">
              THOMAS <span className="text-[#FACC15]">NANI</span>
            </span>
            <span className="hidden sm:block font-mono text-xs tracking-[0.1em] text-[#A1A7B3] uppercase mt-0.5 whitespace-nowrap">
              Auto Mecânica em Geral
            </span>
          </div>
        </a>

        {/* Navegação Desktop */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Navegação principal">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-xs text-[#E5E7EB]">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#FACC15]" />
            SEG–SÁB · 08H–18H
          </span>

          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#D1D5DB] transition-colors hover:text-[#FACC15] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] rounded px-1 py-0.5"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* CTA + Mobile Toggle */}
        <div className="flex items-center gap-2">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#FACC15] px-4 py-2 text-xs sm:text-sm font-semibold text-[#0B0C0F] transition-colors hover:bg-[#FDE047] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0C0F]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-md border border-white/15 bg-[#14161B] text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
            aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#0B0C0F] px-4 py-4 space-y-3">
          <div className="flex items-center justify-between font-mono text-xs text-[#A1A7B3] pb-2 border-b border-white/10">
            <span>{BUSINESS.hoursSummary}</span>
            <span>{BUSINESS.city}</span>
          </div>
          <nav className="flex flex-col gap-2" aria-label="Menu móvel">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2.5 text-sm font-medium text-[#F8F9FA] hover:bg-white/5 cursor-pointer"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
