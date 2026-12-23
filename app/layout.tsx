// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import "./practice.css";
import { DM_Sans, Lora } from "next/font/google";
import { origin } from "./site";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";

const body = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
});

const heading = Lora({
  subsets: ["latin"],
  weight: "500",
  style: ["normal", "italic"],
  variable: "--font-heading",
});

export const metadata: Metadata = {
  metadataBase: origin,
  title: { default: "Diego Royano · Nutrición digestiva", template: "%s | Diego Royano" },
  description: "Acompañamiento personalizado para mejorar tu salud digestiva. Especialista en colitis ulcerosa, SIBO e intolerancias alimentarias.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className={`${body.variable} ${heading.variable} ${body.className}`}>
        <a className="skip" href="#contenido">Saltar al contenido</a>
        <Header />
        <main id="contenido">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
