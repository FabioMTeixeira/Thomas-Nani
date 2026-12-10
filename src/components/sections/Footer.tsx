import { BUSINESS } from "@/data/business";

export function Footer() {
  return (
    <footer className="bg-[#0B0C0F] text-[#A1A7B3] border-t border-[#262932] py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-xs">
        <div>
          <p className="font-display font-semibold text-white">
            {BUSINESS.name}
          </p>
          <p className="mt-1">
            {BUSINESS.address} · {BUSINESS.phoneDisplay}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <a href="#servicos" className="hover:text-white transition-colors">
            Serviços
          </a>
          <a href="#oficina" className="hover:text-white transition-colors">
            Oficina
          </a>
          <a href="#avaliacoes" className="hover:text-white transition-colors">
            Avaliações
          </a>
          <a
            href={BUSINESS.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#FACC15] transition-colors"
          >
            Google Maps
          </a>
        </div>
      </div>
    </footer>
  );
}
