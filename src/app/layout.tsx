import type { Metadata } from "next";
import { Azeret_Mono, Onest, Unbounded } from "next/font/google";
import localFont from "next/font/local";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { BUSINESS } from "@/data/business";
import "./globals.css";

const onest = Onest({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-onest",
  display: "swap",
});

const unbounded = Unbounded({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-unbounded",
  display: "swap",
});

const azeretMono = Azeret_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-azeret-mono",
  display: "swap",
});

const petricorCaligrafia = localFont({
  src: "../../public/fonts/PetricorCaligrafia.woff2",
  variable: "--font-petricor-caligrafia",
  weight: "100 600",
  display: "swap",
});

const petricor = localFont({
  src: "../../public/fonts/Petricor.woff2",
  variable: "--font-petricor",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Thomas Nani - Auto Mecânica em Geral | Caçapava - SP",
  description:
    "Auto mecânica em Caçapava - SP (R. Maranhão, 236 · Parque Res. Alvorada). Motor, injeção eletrônica, câmbio, embreagem, suspensão, freios e elétrica. Seg a Sáb 08h–18h · Nota 4,7 ★ no Google.",
  keywords: [
    "Thomas Nani Auto Mecânica",
    "oficina mecânica Caçapava",
    "mecânica em geral Parque Res. Alvorada",
    "injeção eletrônica Caçapava",
    "suspensão freios embreagem Caçapava",
    "mecânica aberta sábado Caçapava",
  ],
  openGraph: {
    title: "Thomas Nani - Auto Mecânica em Geral | Caçapava - SP",
    description:
      "Nota 4,7 ★ com 95 avaliações no Google. Diagnóstico honesto na mecânica e elétrica, sem trocas desnecessárias. Aberto de segunda a sábado, 08h às 18h.",
    locale: "pt_BR",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  name: BUSINESS.name,
  telephone: "+55-12-99124-3775",
  address: {
    "@type": "PostalAddress",
    streetAddress: "R. Maranhão, 236 - Parque Res. Alvorada",
    addressLocality: "Caçapava",
    addressRegion: "SP",
    postalCode: "12289-366",
    addressCountry: "BR",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "08:00",
      closes: "18:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.7",
    reviewCount: "95",
  },
  sameAs: [BUSINESS.mapsUrl],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${onest.variable} ${unbounded.variable} ${azeretMono.variable} ${petricorCaligrafia.variable} ${petricor.variable}`}
    >
      <body className="min-h-screen bg-background text-foreground antialiased overflow-x-clip">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
