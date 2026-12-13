import Link from 'next/link';
import { ArrowRight, Zap } from 'lucide-react';
import Navbar from '@/components/Navbar';
import GiftCardHeroShowcase from '@/components/GiftCardHeroShowcase';
import GamingShowcase from '@/components/GamingShowcase';
import ProductMarquee from '@/components/ProductMarquee';
import HowItWorks from '@/components/HowItWorks';
import Footer from '@/components/Footer';
import ScrollBackground from '@/components/ScrollBackground';
import EntertainmentShowcase from '@/components/EntertainmentShowcase';
import ProductGrid from '@/components/ProductGrid';
import FeaturedProductsGrid from '@/components/FeaturedProductsGrid';

export default function Home() {
  return (
    <>
      <ScrollBackground />

      <main className="min-h-screen overflow-x-hidden relative">
        <Navbar />

        {/* Flagship digital gift card showcase */}
        <GiftCardHeroShowcase>
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/10 bg-white/[0.04] text-xs font-semibold uppercase tracking-[0.2em] text-zinc-300 mb-6">
              <Zap size={13} className="text-emerald-400 fill-emerald-400" />
              Códigos 100% digitales · Entrega instantánea
            </div>
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-semibold tracking-tight mb-5 text-[#f4f4f4] leading-[1.08]">
              Saldo Global.
              <br />
              Código al Instante.
            </h1>
            <p className="text-zinc-400 text-sm sm:text-base md:text-lg leading-relaxed max-w-xl mx-auto mb-8">
              Tarjetas de regalo digitales de PlayStation, Xbox, Steam, Apple, Netflix, Amazon y más. Paga en tu moneda y recibe tu PIN original por correo y WhatsApp.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/catalogo"
                className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-black font-semibold text-sm hover:bg-zinc-200 transition-all shadow-lg"
              >
                Explorar Tarjetas
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/#como-funciona"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/[0.05] border border-white/10 text-zinc-200 font-semibold text-sm hover:bg-white/[0.1] hover:text-white transition-all"
              >
                Cómo Funciona
              </Link>
            </div>
          </div>
        </GiftCardHeroShowcase>

        {/* Featured Gift Cards with inline amount selector + Add to Bag */}
        <FeaturedProductsGrid />

        {/* Infinite scrolling gift cards */}
        <ProductMarquee />

        {/* Gaming spotlight */}
        <GamingShowcase />

        {/* Streaming & Apps spotlight */}
        <EntertainmentShowcase />

        {/* How It Works — Digital Delivery & Gift Mode */}
        <HowItWorks />

        {/* Complete platform index before Footer */}
        <ProductGrid />

        {/* Footer */}
        <Footer />
      </main>
    </>
  );
}
