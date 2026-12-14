import type { Metadata, Viewport } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import Providers from "./providers";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#000000",
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "ONIX",
  applicationName: "ONIX",
  description:
    "Compra tarjetas de regalo digitales de PlayStation, Xbox, Steam, Apple, Netflix, Amazon y más. Códigos originales con entrega inmediata por correo y WhatsApp.",
  appleWebApp: {
    title: "ONIX",
    statusBarStyle: "black-translucent",
  },
  icons: {
    icon: [
      { url: "/brand/onix-icon-v2-32.png", sizes: "32x32", type: "image/png" },
      { url: "/brand/onix-icon-v2-64.png", sizes: "64x64", type: "image/png" },
      { url: "/brand/onix-icon-v2-192.png", sizes: "192x192", type: "image/png" },
      { url: "/brand/onix-icon-v2-512.png", sizes: "512x512", type: "image/png" },
      { url: "/brand/onix-icon-v2.svg", type: "image/svg+xml" },
    ],
    shortcut: ["/brand/onix-icon-v2-64.png"],
    apple: [
      { url: "/brand/onix-apple-icon-v2.png", sizes: "180x180", type: "image/png" },
    ],
  },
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
      <body className="min-h-full flex flex-col bg-black text-white selection:bg-zinc-800 overflow-x-clip">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

