'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { GIFT_CARDS } from '@/data/giftCards';
import ProductCard from './ProductCard';

export default function FeaturedProductsGrid() {
  const featuredCards = GIFT_CARDS.filter((card) => card.inStock).slice(0, 8);

  return (
    <section className="w-full py-16 sm:py-20 bg-transparent relative z-10">
      <div className="max-w-[95%] mx-auto px-2.5 sm:px-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white tracking-tight"
          >
            Tarjetas destacadas
          </motion.h2>

          <Link
            href="/catalogo"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-400 hover:text-white transition-colors duration-200 group"
          >
            Ver todas las tarjetas
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6 lg:gap-8">
          {featuredCards.map((card) => (
            <ProductCard key={card.id} card={card} />
          ))}
        </div>
      </div>
    </section>
  );
}
