'use client';

import { motion } from 'framer-motion';
import { Flame, Globe, ShoppingBag } from 'lucide-react';
import Link from 'next/link';
import { useCart } from '@/store/cart-context';
import { getCategoryLabel, type GiftCard } from '@/data/giftCards';
import GiftCardVisual from './GiftCardVisual';

interface ProductCardProps {
  card: GiftCard;
  disableEntranceAnimation?: boolean;
}

export default function ProductCard({ card, disableEntranceAnimation = false }: ProductCardProps) {
  const { openAmountPicker } = useCart();

  return (
    <motion.div
      initial={disableEntranceAnimation ? false : { opacity: 0, y: 10 }}
      whileInView={disableEntranceAnimation ? undefined : { opacity: 1, y: 0 }}
      viewport={disableEntranceAnimation ? undefined : { once: true, margin: '-30px' }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col h-full bg-zinc-900/65 border border-white/[0.08] rounded-xl sm:rounded-2xl overflow-hidden hover:border-white/20 md:hover:-translate-y-1 transition-[transform,border-color] duration-300 ease-out"
    >
      {/* Subtle brand glow on hover */}
      <div
        className="absolute -top-12 left-1/2 -translate-x-1/2 w-full h-44 opacity-0 group-hover:opacity-25 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at center, ${card.theme.accent} 0%, transparent 70%)`,
        }}
      />

      <Link href={`/catalogo/${card.id}`} className="relative flex flex-col">
        {/* Card artwork (centered brand logo, no dollar amount) */}
        <div className="relative p-2.5 pb-0 sm:p-4 sm:pb-0">
          <div className="transition-transform duration-300 ease-out md:group-hover:scale-[1.015]">
            <GiftCardVisual
              card={card}
              size="card"
              shine
              hideCornerMark={Boolean(card.isNew || card.isPopular)}
            />
          </div>

          {/* Badges — top-right */}
          {(card.isNew || card.isPopular) && (
            <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 flex gap-1 sm:gap-1.5">
              {card.isNew && (
                <span className="px-2 py-0.5 sm:px-2.5 sm:py-1 text-[9px] sm:text-[11px] font-semibold text-black bg-white rounded-full shadow">
                  Nuevo
                </span>
              )}
              {card.isPopular && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 sm:px-2.5 sm:py-1 text-[9px] sm:text-[11px] font-medium text-white bg-black/70 border border-white/15 rounded-full">
                  <Flame size={10} /> Popular
                </span>
              )}
            </div>
          )}
        </div>

        {/* Title & region */}
        <div className="px-3 pt-3 sm:px-5 sm:pt-4 flex flex-col">
          <h3 className="text-sm sm:text-lg font-medium text-[#f4f4f4] line-clamp-1">{card.name}</h3>
          <p className="flex items-center gap-1 text-[10px] sm:text-xs text-zinc-500 mt-0.5 sm:mt-1 min-w-0">
            <Globe size={11} className="shrink-0" />
            <span className="truncate">{getCategoryLabel(card.category)} · {card.region}</span>
          </p>
        </div>
      </Link>

      {/* Action button — opens floating amount selector modal */}
      <div className="p-3 pt-3.5 sm:p-5 sm:pt-4 mt-auto">
        <button
          type="button"
          disabled={!card.inStock}
          onClick={() => {
            if (card.inStock) openAmountPicker(card);
          }}
          aria-label={card.inStock ? `Elegir monto de ${card.name}` : `${card.name} agotado`}
          className={`relative z-10 w-full h-9 sm:h-11 px-3 sm:px-4 rounded-full text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 sm:gap-2 transition-[background-color,color,transform] duration-200 ease-out active:scale-[0.98] disabled:active:scale-100 disabled:cursor-not-allowed ${
            card.inStock
              ? 'bg-white text-black hover:bg-zinc-200 shadow-lg'
              : 'bg-white/[0.06] text-zinc-500 border border-white/[0.06]'
          }`}
        >
          <ShoppingBag size={15} className="shrink-0" />
          {card.inStock ? (
            <>
              <span className="sm:hidden">Agregar</span>
              <span className="hidden sm:inline">Agregar a la bolsa</span>
            </>
          ) : (
            <span>Agotado</span>
          )}
        </button>
      </div>
    </motion.div>
  );
}
