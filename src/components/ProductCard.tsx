'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Flame, Globe } from 'lucide-react';
import Link from 'next/link';
import { useCart } from '@/store/cart-context';
import { formatPrice, getCategoryLabel, getUnitPrice, type GiftCard } from '@/data/giftCards';
import GiftCardVisual from './GiftCardVisual';
import AddToBagButton from './AddToBagButton';

interface ProductCardProps {
  card: GiftCard;
  disableEntranceAnimation?: boolean;
}

const MAX_VISIBLE_AMOUNTS = 4;

export default function ProductCard({ card, disableEntranceAnimation = false }: ProductCardProps) {
  const { addItem } = useCart();
  const [amount, setAmount] = useState(card.denominations[Math.min(1, card.denominations.length - 1)]);

  const visibleAmounts = card.denominations.slice(0, MAX_VISIBLE_AMOUNTS);
  const hiddenCount = card.denominations.length - visibleAmounts.length;

  return (
    <motion.div
      initial={disableEntranceAnimation ? false : { opacity: 0, y: 10 }}
      whileInView={disableEntranceAnimation ? undefined : { opacity: 1, y: 0 }}
      viewport={disableEntranceAnimation ? undefined : { once: true, margin: '-30px' }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col h-full bg-zinc-900/65 border border-white/[0.08] rounded-xl sm:rounded-2xl overflow-hidden hover:border-white/20 md:hover:-translate-y-1 transition-[transform,border-color] duration-300 ease-out"
    >
      {/* Subtle brand glow on hover (pure radial-gradient, zero filter:blur GPU cost) */}
      <div
        className="absolute -top-12 left-1/2 -translate-x-1/2 w-full h-44 opacity-0 group-hover:opacity-25 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at center, ${card.theme.accent} 0%, transparent 70%)`,
        }}
      />

      <Link href={`/catalogo/${card.id}`} className="relative flex flex-col">
        {/* Card artwork */}
        <div className="relative p-2.5 pb-0 sm:p-4 sm:pb-0">
          <div className="transition-transform duration-300 ease-out md:group-hover:scale-[1.015]">
            <GiftCardVisual
              card={card}
              amount={amount}
              size="card"
              shine
              hideCornerMark={Boolean(card.isNew || card.isPopular)}
            />
          </div>

          {/* Badges — positioned top-right so the brand wordmark on top-left is never covered */}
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
        <div className="px-3 pt-3 sm:px-5 sm:pt-5 flex flex-col">
          <h3 className="text-sm sm:text-lg font-medium text-[#f4f4f4] line-clamp-1">{card.name}</h3>
          <p className="flex items-center gap-1 text-[10px] sm:text-xs text-zinc-500 mt-0.5 sm:mt-1 min-w-0">
            <Globe size={11} className="shrink-0" />
            <span className="truncate">{getCategoryLabel(card.category)} · {card.region}</span>
          </p>
        </div>
      </Link>

      {/* Amount selector */}
      <div className="px-3 pt-2.5 sm:px-5 sm:pt-4">
        <div className="flex flex-wrap gap-1 sm:gap-1.5" role="radiogroup" aria-label="Monto de la tarjeta">
          {visibleAmounts.map((value) => {
            const active = value === amount;
            return (
              <button
                key={value}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setAmount(value)}
                disabled={!card.inStock}
                className={`relative z-10 px-2 py-1 sm:min-w-[48px] sm:px-2.5 sm:py-1.5 rounded-md sm:rounded-lg text-[11px] sm:text-xs font-semibold tabular-nums border transition-colors duration-150 disabled:opacity-40 disabled:cursor-not-allowed ${
                  active
                    ? 'bg-white text-black border-white'
                    : 'bg-white/[0.03] text-zinc-400 border-white/10 hover:border-white/30 hover:text-white'
                }`}
              >
                {formatPrice(value)}
              </button>
            );
          })}
          {hiddenCount > 0 && (
            <Link
              href={`/catalogo/${card.id}`}
              className="relative z-10 px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-md sm:rounded-lg text-[11px] sm:text-xs font-semibold text-zinc-500 border border-dashed border-white/10 hover:text-white hover:border-white/30 transition-colors duration-150"
            >
              +{hiddenCount}
            </Link>
          )}
        </div>
      </div>

      {/* Price + Add to bag */}
      <div className="px-3 pb-3 pt-3 sm:px-5 sm:pb-5 sm:pt-4 mt-auto flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-3">
        <div className="flex items-baseline justify-between sm:block">
          <p className="text-[11px] sm:text-xs text-zinc-500 sm:mb-0.5">Pagas</p>
          <p className="text-base sm:text-xl font-bold text-white tabular-nums">{formatPrice(getUnitPrice(amount))}</p>
        </div>
        <AddToBagButton
          disabled={!card.inStock}
          onAdd={() => addItem({ card, amount })}
          label="Agregar"
          className="w-full sm:w-auto"
        />
      </div>
    </motion.div>
  );
}
