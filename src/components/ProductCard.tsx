'use client';

import { motion } from 'framer-motion';
import { Flame, Globe, ShoppingBag } from 'lucide-react';
import Link from 'next/link';
import { useCart } from '@/store/cart-context';
import { MAX_DISCOUNT_PERCENT, getCategoryLabel, type GiftCard } from '@/data/giftCards';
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
          <div className={`transition-transform duration-300 ease-out md:group-hover:scale-[1.015] ${!card.inStock ? 'opacity-80' : ''}`}>
            <GiftCardVisual
              card={card}
              size="card"
              shine={card.inStock}
              hideCornerMark={!card.inStock || Boolean(card.isNew || card.isPopular)}
            />
          </div>

          {/* Badges — top-right */}
          {!card.inStock ? (
            <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 flex">
              <span className="px-2 py-0.5 sm:px-2.5 sm:py-0.5 text-[9px] sm:text-[10px] font-semibold text-red-400 bg-black/85 border border-red-500/35 rounded-full shadow">
                Agotado
              </span>
            </div>
          ) : (
            (card.isNew || card.isPopular) && (
              <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 flex gap-1 sm:gap-1.5">
                {card.isNew && (
                  <span className="px-2 py-0.5 sm:px-2.5 sm:py-0.5 text-[9px] sm:text-[10px] font-semibold text-black bg-white rounded-full shadow">
                    Nuevo
                  </span>
                )}
                {card.isPopular && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 sm:px-2.5 sm:py-0.5 text-[9px] sm:text-[10px] font-medium text-white bg-black/70 border border-white/15 rounded-full">
                    <Flame size={10} /> Popular
                  </span>
                )}
              </div>
            )
          )}
        </div>

        {/* Larger, clearer card title & region */}
        <div className="px-3 pt-3 sm:px-5 sm:pt-4 flex flex-col">
          <h3 className="text-[15px] sm:text-xl font-semibold tracking-tight leading-snug pb-0.5 text-[#f4f4f4] line-clamp-1">
            {card.name}
          </h3>
          <p className="flex items-center gap-1 text-[10px] sm:text-xs text-zinc-500 mt-0.5 sm:mt-1 min-w-0">
            <Globe size={11} className="shrink-0" />
            <span className="truncate">{getCategoryLabel(card.category)} · {card.region}</span>
          </p>
        </div>
      </Link>

      {/* Sleek, compact action footer */}
      <div className="px-3 pb-3 pt-2.5 sm:px-5 sm:pb-4 sm:pt-3.5 mt-auto flex items-center justify-between gap-2">
        <span className={`hidden sm:inline text-xs font-medium ${card.inStock ? 'text-emerald-400/90' : 'text-zinc-500'}`}>
          {card.inStock ? `Hasta ${MAX_DISCOUNT_PERCENT}% dto.` : 'Sin disponibilidad'}
        </span>
        <button
          type="button"
          disabled={!card.inStock}
          onClick={() => {
            if (card.inStock) openAmountPicker(card);
          }}
          aria-label={card.inStock ? `Elegir monto de ${card.name}` : `${card.name} agotado`}
          className={`relative z-10 h-8 sm:h-9 px-3.5 sm:px-4 rounded-full text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-[background-color,color,transform] duration-200 ease-out active:scale-[0.97] disabled:active:scale-100 disabled:cursor-not-allowed ${
            card.inStock
              ? 'bg-white text-black hover:bg-zinc-200 shadow-md'
              : 'bg-white/[0.06] text-zinc-500 border border-white/[0.06]'
          }`}
        >
          <ShoppingBag size={13} className="shrink-0" />
          <span>{card.inStock ? 'Agregar' : 'Agotado'}</span>
        </button>
      </div>
    </motion.div>
  );
}
