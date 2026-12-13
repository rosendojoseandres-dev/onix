'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { GIFT_CARDS, formatPrice, getCategoryLabel } from '@/data/giftCards';
import GiftCardVisual from './GiftCardVisual';

export default function ProductGrid() {
  return (
    <section className="w-full py-20 sm:py-24 bg-black relative z-10">
      <div className="max-w-[95%] mx-auto px-2.5 sm:px-4">
        <div className="flex items-center justify-between gap-4 mb-10 sm:mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl sm:text-4xl font-semibold text-white tracking-tight"
          >
            Todas las plataformas
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="shrink-0"
          >
            <Link href="/catalogo" className="text-sm font-semibold text-zinc-400 hover:text-white transition-colors">
              Ir al catálogo &rarr;
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
          {GIFT_CARDS.map((card, index) => {
            const min = Math.min(...card.denominations);
            const max = Math.max(...card.denominations);
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.04 }}
              >
                <Link
                  href={`/catalogo/${card.id}`}
                  className="group flex flex-col sm:flex-row sm:items-center p-3 sm:p-4 bg-zinc-900/40 backdrop-blur-xl border border-white/5 rounded-xl sm:rounded-2xl hover:bg-zinc-800/50 hover:border-white/20 transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,255,255,0.05)] h-full"
                >
                  <div className="w-full sm:w-24 shrink-0 transition-transform duration-500 group-hover:sm:-rotate-2 group-hover:scale-[1.02] sm:group-hover:scale-105">
                    <GiftCardVisual card={card} size="xs" />
                  </div>

                  <div className="mt-2.5 sm:mt-0 sm:ml-4 flex flex-col justify-center flex-1 min-w-0">
                    <h3 className="text-xs sm:text-base font-medium text-zinc-200 leading-tight mb-0.5 group-hover:text-white transition-colors truncate">
                      {card.name}
                    </h3>
                    <span className="text-[10px] sm:text-xs text-zinc-500 mb-1 truncate">
                      {getCategoryLabel(card.category)} · {card.region}
                    </span>
                    <p className="text-xs sm:text-sm font-semibold text-white tabular-nums">
                      {formatPrice(min)} – {formatPrice(max)}
                    </p>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
