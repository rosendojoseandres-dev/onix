'use client';

import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Gift, CreditCard, Mail } from 'lucide-react';
import Link from 'next/link';
import { GIFT_CARDS, getGiftCardById } from '@/data/giftCards';
import GiftCardVisual from './GiftCardVisual';

const HIGHLIGHTS = [
  { icon: CreditCard, title: 'Sin tarjeta internacional', detail: 'Paga en moneda local' },
  { icon: Gift, title: 'Opción para regalar', detail: 'Envío con dedicatoria' },
  { icon: ShieldCheck, title: 'Códigos verificados', detail: 'Saldo 100% original' },
  { icon: Mail, title: 'Entrega digital', detail: 'Por correo y WhatsApp' },
];

export default function EntertainmentShowcase() {
  const netflixCard = getGiftCardById('netflix')!;
  const spotifyCard = getGiftCardById('spotify')!;
  const amazonCard = getGiftCardById('amazon')!;
  const entertainmentBrands = GIFT_CARDS.filter((c) => c.category !== 'gaming' && c.inStock);

  return (
    <section className="relative w-full py-16 sm:py-24 px-4">
      <div className="max-w-[95%] mx-auto">
        <div className="relative rounded-[2rem] sm:rounded-[2.5rem] bg-zinc-950/80 border border-white/[0.07] p-6 sm:p-10 lg:p-14 overflow-hidden backdrop-blur-2xl">
          {/* Subtle integrated ambient light */}
          <div
            className="absolute -top-40 right-0 w-[34rem] h-[34rem] rounded-full blur-[150px] opacity-20 pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(168,85,247,0.35) 0%, transparent 70%)' }}
          />
          <div
            className="absolute -bottom-40 -left-24 w-[30rem] h-[30rem] rounded-full blur-[150px] opacity-15 pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(244,63,94,0.28) 0%, transparent 70%)' }}
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Editorial Copy & Bento Highlights */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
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
                    className="flex items-start gap-3 p-4 rounded-2xl bg-white/[0.025] border border-white/[0.06] hover:border-white/[0.14] transition-colors"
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

              <div className="flex flex-wrap items-center gap-6">
                <Link
                  href="/catalogo"
                  className="group inline-flex items-center justify-center gap-2.5 bg-white text-black px-7 py-3.5 rounded-full text-sm font-semibold hover:bg-zinc-200 transition-all shadow-lg"
                >
                  Ver todas las tarjetas
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Link>

                <div>
                  <p className="text-xs text-zinc-500">Sin recargos ocultos</p>
                  <p className="text-lg font-semibold text-white tabular-nums">$10 – $200 USD</p>
                </div>
              </div>
            </motion.div>

            {/* Right: 3D Layered Card Stage */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
              className="lg:col-span-7 order-1 lg:order-2"
            >
              <div className="relative rounded-3xl bg-gradient-to-b from-white/[0.04] to-black/40 border border-white/[0.07] p-6 sm:p-10 overflow-hidden">
                {/* Fine dot grid */}
                <div
                  className="absolute inset-0 opacity-[0.06] pointer-events-none"
                  style={{
                    backgroundImage: 'radial-gradient(rgba(255,255,255,0.7) 1px, transparent 1px)',
                    backgroundSize: '24px 24px',
                  }}
                />

                {/* Layered 3-card fan */}
                <div className="relative py-6 sm:py-10 flex items-center justify-center">
                  {/* Back left card */}
                  <motion.div
                    whileHover={{ y: -8, rotate: -6 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                    className="hidden sm:block w-[46%] -mr-16 -rotate-6 translate-y-4 opacity-85 hover:opacity-100 hover:z-30 transition-opacity"
                  >
                    <Link href={`/catalogo/${spotifyCard.id}`} aria-label={spotifyCard.name}>
                      <GiftCardVisual card={spotifyCard} amount={30} size="sm" shine />
                    </Link>
                  </motion.div>

                  {/* Center hero card */}
                  <motion.div
                    whileHover={{ y: -8, scale: 1.02 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                    className="relative z-20 w-full max-w-[340px] sm:w-[56%] shadow-[0_30px_80px_rgba(0,0,0,0.85)] rounded-2xl"
                  >
                    <Link href={`/catalogo/${netflixCard.id}`} aria-label={netflixCard.name}>
                      <GiftCardVisual card={netflixCard} amount={50} size="md" shine />
                    </Link>
                  </motion.div>

                  {/* Back right card */}
                  <motion.div
                    whileHover={{ y: -8, rotate: 6 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                    className="hidden sm:block w-[46%] -ml-16 rotate-6 translate-y-4 opacity-85 hover:opacity-100 hover:z-30 transition-opacity"
                  >
                    <Link href={`/catalogo/${amazonCard.id}`} aria-label={amazonCard.name}>
                      <GiftCardVisual card={amazonCard} amount={100} size="sm" shine />
                    </Link>
                  </motion.div>
                </div>

                {/* Quick platform pills */}
                <div className="relative z-10 pt-4 border-t border-white/[0.06] flex flex-wrap items-center justify-center gap-2">
                  {entertainmentBrands.map((brand) => (
                    <Link
                      key={brand.id}
                      href={`/catalogo/${brand.id}`}
                      className="px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.07] text-xs font-medium text-zinc-400 hover:text-white hover:bg-white/[0.08] hover:border-white/20 transition-all"
                    >
                      {brand.brand}
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
