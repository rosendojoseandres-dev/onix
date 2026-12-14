'use client';

import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Gift, CreditCard, Mail } from 'lucide-react';
import Link from 'next/link';
import { getGiftCardById, type GiftCard } from '@/data/giftCards';
import GiftCardVisual from './GiftCardVisual';

const HIGHLIGHTS = [
  { icon: CreditCard, title: 'Sin tarjeta internacional', detail: 'Paga en moneda local' },
  { icon: Gift, title: 'Ideal para regalar', detail: 'Compártelo al instante' },
  { icon: ShieldCheck, title: 'Códigos verificados', detail: 'Saldo oficial y seguro' },
  { icon: Mail, title: 'Entrega digital', detail: 'Por correo y WhatsApp' },
];

const FEATURED_LIFESTYLE_IDS = [
  'netflix',
  'spotify',
  'google-play',
  'target',
  'best-buy',
  'uber-eats',
  'airbnb',
  'starbucks',
];

export default function EntertainmentShowcase() {
  const netflixCard = getGiftCardById('netflix')!;
  const spotifyCard = getGiftCardById('spotify')!;
  const amazonCard = getGiftCardById('amazon')!;
  const entertainmentBrands = FEATURED_LIFESTYLE_IDS.map((id) => getGiftCardById(id)).filter(
    (c): c is GiftCard => Boolean(c)
  );

  return (
    <section className="relative w-full py-16 sm:py-24 px-4 bg-transparent">
      <div className="max-w-[95%] mx-auto">
        <div className="relative rounded-[2rem] sm:rounded-[2.5rem] bg-zinc-950/85 border border-white/[0.07] p-6 sm:p-10 lg:p-14 overflow-hidden">
          {/* Smooth radial gradients without GPU-heavy filter:blur */}
          <div
            className="absolute -top-36 right-0 w-[38rem] h-[38rem] pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(168,85,247,0.1) 0%, transparent 68%)' }}
          />
          <div
            className="absolute -bottom-36 -left-24 w-[34rem] h-[34rem] pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(244,63,94,0.08) 0%, transparent 68%)' }}
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Editorial Copy & Bento Highlights */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true, margin: '-40px' }}
              className="lg:col-span-5 flex flex-col order-2 lg:order-1"
            >
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#f4f4f4] tracking-tight leading-[1.05] mb-5">
                Todo lo que
                <br />
                <span className="text-zinc-500">quieren ver y oír.</span>
              </h2>

              <p className="text-zinc-400 text-base sm:text-lg leading-relaxed mb-8">
                Mantén activas tus suscripciones de Netflix y Spotify, o regala saldo en Amazon.com, Apple y Google Play sin depender de bancos internacionales.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {HIGHLIGHTS.map((item) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-3 p-4 rounded-2xl bg-white/[0.025] border border-white/[0.06] hover:border-white/[0.14] transition-colors duration-200"
                  >
                    <div className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/[0.07] flex items-center justify-center shrink-0">
                      <item.icon size={16} className="text-zinc-300" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[#f4f4f4] leading-snug">{item.title}</p>
                      <p className="text-xs text-zinc-500 mt-0.5">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-5">
                <Link
                  href="/catalogo"
                  className="group inline-flex items-center justify-center gap-2 bg-white text-black px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold hover:bg-zinc-200 active:scale-[0.98] transition-all duration-200 shadow-md"
                >
                  Ver todas las tarjetas
                  <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform duration-200" />
                </Link>

                <div>
                  <p className="text-xs text-emerald-400/90 font-medium">Hasta 15% de descuento</p>
                  <p className="text-sm sm:text-base font-semibold text-white tabular-nums">$10 · $20 · $50 · $100</p>
                </div>
              </div>
            </motion.div>

            {/* Right: 3D Layered Card Stage */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true, margin: '-40px' }}
              className="lg:col-span-7 order-1 lg:order-2"
            >
              <div className="relative rounded-3xl bg-gradient-to-b from-white/[0.04] to-black/40 border border-white/[0.07] p-6 sm:p-10 overflow-hidden">
                <div
                  className="absolute inset-0 opacity-[0.06] pointer-events-none"
                  style={{
                    backgroundImage: 'radial-gradient(rgba(255,255,255,0.7) 1px, transparent 1px)',
                    backgroundSize: '24px 24px',
                  }}
                />

                <div className="relative py-6 sm:py-10 flex items-center justify-center">
                  <div className="hidden sm:block w-[46%] -mr-16 -rotate-6 translate-y-4 opacity-85 hover:opacity-100 hover:-translate-y-1 hover:z-30 transition-[transform,opacity] duration-300 ease-out">
                    <Link href={`/catalogo/${spotifyCard.id}`} aria-label={spotifyCard.name}>
                      <GiftCardVisual card={spotifyCard} size="sm" shine />
                    </Link>
                  </div>

                  <div className="relative z-20 w-full max-w-[340px] sm:w-[56%] shadow-[0_28px_70px_rgba(0,0,0,0.8)] rounded-2xl hover:-translate-y-1.5 transition-transform duration-300 ease-out">
                    <Link href={`/catalogo/${netflixCard.id}`} aria-label={netflixCard.name}>
                      <GiftCardVisual card={netflixCard} size="md" shine />
                    </Link>
                  </div>

                  <div className="hidden sm:block w-[46%] -ml-16 rotate-6 translate-y-4 opacity-85 hover:opacity-100 hover:-translate-y-1 hover:z-30 transition-[transform,opacity] duration-300 ease-out">
                    <Link href={`/catalogo/${amazonCard.id}`} aria-label={amazonCard.name}>
                      <GiftCardVisual card={amazonCard} size="sm" shine />
                    </Link>
                  </div>
                </div>

                <div className="relative z-10 pt-4 border-t border-white/[0.06] flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
                  {entertainmentBrands.map((brand) => (
                    <Link
                      key={brand.id}
                      href={`/catalogo/${brand.id}`}
                      className="px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.07] text-[11px] sm:text-xs font-medium text-zinc-400 hover:text-white hover:bg-white/[0.08] hover:border-white/20 transition-colors duration-200"
                    >
                      {brand.brand}
                    </Link>
                  ))}
                  <Link
                    href="/catalogo"
                    className="px-3 py-1 rounded-full bg-white/[0.06] border border-white/15 text-[11px] sm:text-xs font-medium text-zinc-200 hover:text-white hover:bg-white/[0.12] transition-colors duration-200"
                  >
                    Ver las 220+ marcas &rarr;
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
