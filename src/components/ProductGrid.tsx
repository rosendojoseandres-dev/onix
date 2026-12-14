'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { GIFT_CARDS, SHOWCASE_HIGHLIGHT_CARDS, getCategoryLabel } from '@/data/giftCards';
import GiftCardVisual from './GiftCardVisual';

export default function ProductGrid() {
  return (
    <section className="w-full py-20 sm:py-24 bg-transparent relative z-10">
      <div className="max-w-[95%] mx-auto px-2.5 sm:px-4">
        <div className="flex items-center justify-between gap-4 mb-10 sm:mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="text-2xl sm:text-4xl font-semibold text-white tracking-tight"
          >
            Todas las plataformas
          </motion.h2>
          <Link href="/catalogo" className="shrink-0 text-sm font-semibold text-zinc-400 hover:text-white transition-colors duration-200">
            Ver las {GIFT_CARDS.length} tarjetas &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
          {SHOWCASE_HIGHLIGHT_CARDS.map((card, index) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-20px' }}
              transition={{ duration: 0.38, delay: Math.min(index * 0.025, 0.15), ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                href={`/catalogo/${card.id}`}
                className="group flex flex-col sm:flex-row sm:items-center p-3 sm:p-4 bg-zinc-900/60 border border-white/[0.06] rounded-xl sm:rounded-2xl hover:bg-zinc-900/85 hover:border-white/20 transition-colors duration-200 h-full"
              >
                <div className="w-full sm:w-24 shrink-0 transition-transform duration-300 ease-out md:group-hover:scale-[1.03]">
                  <GiftCardVisual card={card} size="xs" />
                </div>

                <div className="mt-2.5 sm:mt-0 sm:ml-4 flex flex-col justify-center flex-1 min-w-0">
                  <h3 className="text-sm sm:text-[17px] font-semibold tracking-tight text-zinc-100 leading-snug pb-0.5 group-hover:text-white transition-colors truncate">
                    {card.name}
                  </h3>
                  <span className="text-[10px] sm:text-xs text-zinc-500 truncate">
                    {getCategoryLabel(card.category)} · {card.region}
                    {!card.inStock && <span className="text-red-400 font-medium"> · Agotado</span>}
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href="/catalogo"
            className="group inline-flex items-center gap-2 h-10 px-5 rounded-full bg-white/[0.05] border border-white/10 text-xs sm:text-sm font-semibold text-zinc-200 hover:bg-white/[0.1] hover:text-white transition-all duration-200"
          >
            Explorar el catálogo completo ({GIFT_CARDS.length} marcas)
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </div>
      </div>
    </section>
  );
}
