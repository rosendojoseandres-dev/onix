'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { GIFT_CARDS, formatPrice, getMinDenomination } from '@/data/giftCards';
import GiftCardVisual from './GiftCardVisual';

export default function ProductMarquee() {
  return (
    <section className="relative w-full py-12 md:py-20 bg-black overflow-hidden flex flex-col justify-center">
      {/* Subtle top/bottom fading gradients */}
      <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-black to-transparent z-10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black to-transparent z-10 pointer-events-none" />

      {/* Subtle side fading gradients */}
      <div className="absolute top-0 bottom-0 left-0 w-24 md:w-32 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
      <div className="absolute top-0 bottom-0 right-0 w-24 md:w-32 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

      <div className="flex overflow-hidden flex-nowrap group">
        {[0, 1].map((loopIdx) => (
          <motion.div
            key={loopIdx}
            animate={{ x: ['0%', '-100%'] }}
            transition={{ repeat: Infinity, ease: 'linear', duration: 45 }}
            className="flex w-max gap-4 md:gap-6 pr-4 md:pr-6 will-change-transform"
            aria-hidden={loopIdx === 1 ? 'true' : undefined}
          >
            {GIFT_CARDS.map((card, index) => (
              <Link
                href={`/catalogo/${card.id}`}
                key={`marquee-${loopIdx}-${card.id}-${index}`}
                className="group/card relative flex items-center justify-between bg-zinc-900/40 backdrop-blur-xl border border-white/5 rounded-2xl md:rounded-3xl p-4 md:p-6 w-[300px] md:w-[400px] hover:border-white/20 transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,255,255,0.05)] overflow-hidden shrink-0"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <div className="flex-1 flex flex-col items-start pr-4 relative z-10 min-w-0">
                  <span className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full bg-white text-black mb-3 shadow-sm group-hover/card:bg-zinc-200 transition-colors">
                    {card.isNew ? 'Nuevo' : card.isPopular ? 'Popular' : 'Digital'}
                  </span>

                  <h3 className="text-base md:text-lg font-semibold text-white mb-1 leading-tight truncate w-full">
                    {card.name}
                  </h3>

                  <p className="text-xs text-zinc-500 mb-1">{card.region}</p>

                  <p className="text-base md:text-lg font-bold text-emerald-400 tabular-nums">
                    Desde {formatPrice(getMinDenomination(card))}
                  </p>
                </div>

                <div className="w-28 md:w-36 shrink-0 transition-transform duration-500 group-hover/card:-rotate-2 group-hover/card:scale-105">
                  <GiftCardVisual card={card} size="xs" />
                </div>
              </Link>
            ))}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
