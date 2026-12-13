import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import Providers from "./providers";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ONIX | Tarjetas de regalo digitales",
  description:
    "Compra tarjetas de regalo digitales de PlayStation, Xbox, Steam, Apple, Netflix, Amazon y más. Códigos 100% originales con entrega instantánea por correo y WhatsApp.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${outfit.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-black text-white selection:bg-zinc-800 overflow-x-hidden">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

