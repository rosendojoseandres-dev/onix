'use client';

import { motion } from 'framer-motion';
import { ArrowRight, KeyRound, Clock, Gamepad2, Wallet } from 'lucide-react';
import Link from 'next/link';
import { GIFT_CARDS, getGiftCardById } from '@/data/giftCards';
import GiftCardVisual from './GiftCardVisual';

const HIGHLIGHTS = [
  { icon: KeyRound, title: 'PIN oficial', detail: 'Códigos verificados' },
  { icon: Clock, title: 'Entrega inmediata', detail: 'En pocos minutos' },
  { icon: Gamepad2, title: 'Consola, PC y móvil', detail: 'Juegos, DLC y pases' },
  { icon: Wallet, title: 'Pagos en tu moneda', detail: 'Transferencia, Zelle y USDT' },
];

export default function GamingShowcase() {
  const psCard = getGiftCardById('playstation-store')!;
  const steamCard = getGiftCardById('steam')!;
  const xboxCard = getGiftCardById('xbox')!;
  const gamingBrands = GIFT_CARDS.filter((c) => c.category === 'gaming').slice(0, 8);

  return (
    <section className="relative w-full py-16 sm:py-24 px-4 bg-transparent">
      <div className="max-w-[95%] mx-auto">
        <div className="relative rounded-[2rem] sm:rounded-[2.5rem] bg-zinc-950/85 border border-white/[0.07] p-6 sm:p-10 lg:p-14 overflow-hidden">
          {/* Smooth radial gradients without GPU-heavy filter:blur */}
          <div
            className="absolute -top-36 -left-32 w-[38rem] h-[38rem] pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.12) 0%, transparent 68%)' }}
          />
          <div
            className="absolute -bottom-36 right-0 w-[34rem] h-[34rem] pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.05) 0%, transparent 68%)' }}
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: 3D Layered Card Stage */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true, margin: '-40px' }}
              className="lg:col-span-7"
            >
              <div className="relative rounded-3xl bg-gradient-to-b from-white/[0.04] to-black/40 border border-white/[0.07] p-6 sm:p-10 overflow-hidden">
                <div
                  className="absolute inset-0 opacity-[0.06] pointer-events-none"
                  style={{
                    backgroundImage: 'radial-gradient(rgba(255,255,255,0.7) 1px, transparent 1px)',
                    backgroundSize: '24px 24px',
                  }}
                />

                {/* Layered 3-card fan */}
                <div className="relative py-6 sm:py-10 flex items-center justify-center">
                  <div className="hidden sm:block w-[46%] -mr-16 -rotate-6 translate-y-4 opacity-85 hover:opacity-100 hover:-translate-y-1 hover:z-30 transition-[transform,opacity] duration-300 ease-out">
                    <Link href={`/catalogo/${steamCard.id}`} aria-label={steamCard.name}>
                      <GiftCardVisual card={steamCard} size="sm" shine />
                    </Link>
                  </div>

                  <div className="relative z-20 w-full max-w-[340px] sm:w-[56%] shadow-[0_28px_70px_rgba(0,0,0,0.8)] rounded-2xl hover:-translate-y-1.5 transition-transform duration-300 ease-out">
                    <Link href={`/catalogo/${psCard.id}`} aria-label={psCard.name}>
                      <GiftCardVisual card={psCard} size="md" shine />
                    </Link>
                  </div>

                  <div className="hidden sm:block w-[46%] -ml-16 rotate-6 translate-y-4 opacity-85 hover:opacity-100 hover:-translate-y-1 hover:z-30 transition-[transform,opacity] duration-300 ease-out">
                    <Link href={`/catalogo/${xboxCard.id}`} aria-label={xboxCard.name}>
                      <GiftCardVisual card={xboxCard} size="sm" shine />
                    </Link>
                  </div>
                </div>

                {/* Quick platform pills */}
                <div className="relative z-10 pt-4 border-t border-white/[0.06] flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
                  {gamingBrands.map((brand) => (
                    <Link
                      key={brand.id}
                      href={`/catalogo/${brand.id}`}
                      className="px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.07] text-[11px] sm:text-xs font-medium text-zinc-400 hover:text-white hover:bg-white/[0.08] hover:border-white/20 transition-colors duration-200"
                    >
                      {brand.brand}
                    </Link>
                  ))}
                  <Link
                    href="/catalogo?categoria=gaming"
                    className="px-3 py-1 rounded-full bg-white/[0.06] border border-white/15 text-[11px] sm:text-xs font-medium text-zinc-200 hover:text-white hover:bg-white/[0.12] transition-colors duration-200"
                  >
                    Ver más &rarr;
                  </Link>
                </div>
              </div>
            </motion.div>

            {/* Right: Editorial Copy & Bento Highlights */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true, margin: '-40px' }}
              className="lg:col-span-5 flex flex-col"
            >
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#f4f4f4] tracking-tight leading-[1.05] mb-5">
                Juega sin
                <br />
                <span className="text-zinc-500">fronteras.</span>
              </h2>

              <p className="text-zinc-400 text-base sm:text-lg leading-relaxed mb-8">
                Recarga PlayStation, Xbox, Steam, Nintendo, Roblox y Razer Gold en minutos. Estrenos, monedas virtuales y suscripciones listos para canjear en tu cuenta.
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
                  href="/catalogo?categoria=gaming"
                  className="group inline-flex items-center justify-center gap-2 bg-white text-black px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold hover:bg-zinc-200 active:scale-[0.98] transition-all duration-200 shadow-md"
                >
                  Explorar gaming
                  <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform duration-200" />
                </Link>

                <div>
                  <p className="text-xs text-emerald-400/90 font-medium">Hasta 15% de descuento</p>
                  <p className="text-sm sm:text-base font-semibold text-white tabular-nums">$10 · $20 · $50 · $100</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
