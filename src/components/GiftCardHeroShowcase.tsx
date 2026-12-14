'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { ChevronRight, Gamepad2, ShoppingBag } from 'lucide-react';
import Link from 'next/link';
import {
  MAX_DISCOUNT_PERCENT,
  formatPrice,
  getDiscountPercent,
  getGiftCardById,
  getUnitPrice,
  roundCurrency,
  type GiftCard,
} from '@/data/giftCards';
import { useCart } from '@/store/cart-context';
import GiftCardVisual from './GiftCardVisual';

// =========================================
// 1. CONFIGURATION & DATA TYPES
// =========================================

type ShowcaseId = 'psn' | 'xbox';

interface ShowcaseItem {
  id: ShowcaseId;
  title: string;
  description: string;
  card: GiftCard;
  colors: {
    barBg: string;
    badge: string;
    tileBorder: string;
    ringAccent: string;
  };
  footerNote: string;
}

const EASE_LUXURY: [number, number, number, number] = [0.16, 1, 0.3, 1];
const EASE_EXIT: [number, number, number, number] = [0.32, 0, 0.67, 0];

const SHOWCASE_DATA: Record<ShowcaseId, ShowcaseItem> = {
  psn: {
    id: 'psn',
    title: 'PlayStation Store',
    description:
      'Recarga tu monedero PSN al instante. Compra estrenos de PS5 y PS4, monedas virtuales o activa tu suscripción a PlayStation Plus sin tarjeta de crédito.',
    card: getGiftCardById('playstation-store')!,
    colors: {
      barBg: 'bg-[#1d7ff2]',
      badge: 'bg-[#1d7ff2]/15 text-[#7cc0ff] border-[#1d7ff2]/30',
      tileBorder: 'border-[#1d7ff2]/70',
      ringAccent: 'border-l-[#1d7ff2]/50',
    },
    footerNote: 'Compatible con consolas PS5 y PS4',
  },
  xbox: {
    id: 'xbox',
    title: 'Xbox Gift Card',
    description:
      'Saldo oficial para Microsoft Store: descarga juegos completos, complementos, monedas virtuales y activa Xbox Game Pass en Xbox Series X|S, Xbox One y PC.',
    card: getGiftCardById('xbox')!,
    colors: {
      barBg: 'bg-[#22c55e]',
      badge: 'bg-[#22c55e]/15 text-[#7ef0a6] border-[#22c55e]/30',
      tileBorder: 'border-[#22c55e]/70',
      ringAccent: 'border-r-[#22c55e]/50',
    },
    footerNote: 'Compatible con Xbox Series X|S, One y Windows',
  },
};

// =========================================
// 2. OVERLAPPING GPU-ONLY TRANSITION VARIANTS
// =========================================

const cardVariants: Variants = {
  enter: (isLeft: boolean) => ({
    opacity: 0,
    scale: 0.9,
    y: 10,
    rotate: isLeft ? -6 : 6,
    zIndex: 10,
  }),
  center: (isLeft: boolean) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    rotate: isLeft ? -2 : 2,
    zIndex: 10,
    transition: {
      duration: 0.75,
      delay: 0.08,
      ease: EASE_LUXURY,
    },
  }),
  exit: {
    opacity: 0,
    scale: 0.92,
    y: -8,
    rotate: 0,
    zIndex: 0,
    transition: {
      duration: 0.42,
      ease: EASE_EXIT,
    },
  },
};

const copyVariants: Variants = {
  enter: {
    opacity: 0,
    y: 10,
  },
  center: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.62,
      delay: 0.1,
      ease: EASE_LUXURY,
    },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: {
      duration: 0.3,
      ease: EASE_EXIT,
    },
  },
};

// =========================================
// 3. SUB-COMPONENTS
// =========================================

function AmbientCardAura({ isLeft }: { isLeft: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute left-1/2 top-[38%] md:top-1/2 -translate-x-1/2 -translate-y-1/2 w-[240vw] h-[1850px] sm:w-[175vw] sm:h-[1700px] max-w-[2000px] -z-10 will-change-transform transition-transform duration-[1050ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isLeft ? 'md:-translate-x-[68%]' : 'md:-translate-x-[32%]'
      }`}
    >
      <div
        className={`absolute inset-0 transition-opacity duration-1000 ease-out will-change-[opacity] ${
          isLeft ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          background:
            'radial-gradient(ellipse 50% 50% at 50% 48%, rgba(0, 112, 209, 0.34) 0%, rgba(0, 85, 185, 0.14) 42%, rgba(0, 0, 0, 0) 76%)',
        }}
      />
      <div
        className={`absolute inset-0 transition-opacity duration-1000 ease-out will-change-[opacity] ${
          !isLeft ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          background:
            'radial-gradient(ellipse 50% 50% at 50% 48%, rgba(22, 163, 74, 0.32) 0%, rgba(16, 124, 16, 0.13) 42%, rgba(0, 0, 0, 0) 76%)',
        }}
      />
    </div>
  );
}

function CardSpotlightVisual({ activeSide, isLeft }: { activeSide: ShowcaseId; isLeft: boolean }) {
  const data = SHOWCASE_DATA[activeSide];

  return (
    <div className="relative group shrink-0">
      {/* Subtle slow orbit ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 38, repeat: Infinity, ease: 'linear' }}
        className={`pointer-events-none absolute inset-[-11%] rounded-full border border-dashed border-white/[0.08] transition-colors duration-1000 ${data.colors.ringAccent} will-change-transform`}
      />

      {/* Circular stage */}
      <div className="relative h-72 w-72 sm:h-80 sm:w-80 lg:h-[430px] lg:w-[430px] rounded-full border border-white/[0.08] flex items-center justify-center bg-black/25 p-6 sm:p-8 lg:p-10">
        <motion.div
          animate={{ y: [-4, 4, -4] }}
          transition={{ repeat: Infinity, duration: 7, ease: 'easeInOut' }}
          className="relative z-10 w-full grid grid-cols-1 place-items-center will-change-transform"
        >
          <AnimatePresence initial={false} custom={isLeft}>
            <motion.div
              key={data.id}
              custom={isLeft}
              variants={cardVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="col-start-1 row-start-1 w-full will-change-transform"
            >
              <Link href={`/catalogo/${data.card.id}`} aria-label={data.title} className="block">
                <GiftCardVisual card={data.card} size="md" shine />
              </Link>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}

function CardSpotlightPricing({
  data,
  isLeft,
  selectedAmount,
  onSelectAmount,
}: {
  data: ShowcaseItem;
  isLeft: boolean;
  selectedAmount: number;
  onSelectAmount: (amount: number) => void;
}) {
  const { addItem } = useCart();

  const selectedUnitPrice = getUnitPrice(selectedAmount);
  const selectedSavings = roundCurrency(Math.max(0, selectedAmount - selectedUnitPrice));

  return (
    <div className="flex flex-col w-full max-w-lg">
      {/* Overlapping Title + Description: left-aligned when card is on left, right-aligned when card is on right */}
      <div className="grid grid-cols-1 w-full mb-6">
        <AnimatePresence initial={false}>
          <motion.div
            key={data.id}
            variants={copyVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className={`col-start-1 row-start-1 flex flex-col will-change-transform ${
              isLeft ? 'items-start text-left' : 'md:items-end md:text-right items-start text-left'
            }`}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight mb-3 text-[#f4f4f4]">
              {data.title}
            </h2>
            <p className="text-zinc-400 leading-relaxed text-sm sm:text-base max-w-md">
              {data.description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Clean Sales-Focused Pricing & Discount Box */}
      <div className="w-full bg-zinc-950/80 p-4 sm:p-6 rounded-2xl border border-white/[0.08] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)]">
        <div className="flex items-center justify-between gap-2 mb-3.5">
          <span className="text-xs sm:text-sm font-medium text-zinc-300">
            Precios con descuento
          </span>
          <span
            className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border transition-colors duration-700 tabular-nums ${data.colors.badge}`}
          >
            Hasta {MAX_DISCOUNT_PERCENT}% dto.
          </span>
        </div>

        {/* 4 Denomination Pricing Tiles ($10, $20, $50, $100) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2" role="radiogroup" aria-label="Montos con descuento">
          {data.card.denominations.map((value) => {
            const pct = getDiscountPercent(value);
            const discounted = getUnitPrice(value);
            const isSelected = selectedAmount === value;

            return (
              <button
                key={value}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => onSelectAmount(value)}
                className={`relative flex flex-col items-start p-2.5 sm:p-3 rounded-xl border text-left transition-all duration-200 cursor-pointer overflow-hidden ${
                  isSelected
                    ? `bg-white/[0.08] ${data.colors.tileBorder} shadow-md`
                    : 'bg-black/35 border-white/[0.06] hover:border-white/20 hover:bg-white/[0.04]'
                }`}
              >
                <div className="w-full flex items-center justify-between gap-1 mb-1.5">
                  <span className="text-[11px] font-medium text-zinc-500 line-through tabular-nums">
                    {formatPrice(value)}
                  </span>
                  {pct > 0 && (
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-emerald-500/15 text-emerald-400 tabular-nums leading-none">
                      -{pct}%
                    </span>
                  )}
                </div>

                <span className="text-base sm:text-lg font-bold text-white tabular-nums leading-none">
                  {formatPrice(discounted)}
                </span>
                <span className="text-[10px] text-zinc-400 mt-1 leading-none tabular-nums">
                  Saldo {formatPrice(value)}
                </span>

                {/* Brand-colored bar highlight on active denomination (PSN blue / Xbox green) */}
                <span
                  className={`absolute inset-x-0 bottom-0 h-[2.5px] transition-all duration-500 ${data.colors.barBg} ${
                    isSelected ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Direct 1-click Add to Bag + Savings summary */}
        <div className="mt-4 pt-3.5 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => addItem({ card: data.card, amount: selectedAmount, quantity: 1 })}
              className="h-9 px-4 rounded-full bg-white hover:bg-zinc-200 active:scale-[0.97] text-black text-xs font-semibold inline-flex items-center gap-1.5 shadow-md transition-all duration-200 cursor-pointer"
            >
              <ShoppingBag size={13} />
              <span>Agregar · {formatPrice(selectedUnitPrice)}</span>
            </button>

            <Link
              href={`/catalogo/${data.card.id}`}
              className="inline-flex items-center gap-1 text-xs font-medium text-zinc-400 hover:text-white transition-colors group"
            >
              <span>Ver detalles</span>
              <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform duration-200" />
            </Link>
          </div>

          {selectedSavings > 0 && (
            <span className="text-xs font-semibold text-emerald-400 tabular-nums">
              Ahorras {formatPrice(selectedSavings)}
            </span>
          )}
        </div>
      </div>

      {/* Smooth crossfading compatibility footer */}
      <div className="mt-4 grid grid-cols-1 w-full">
        <AnimatePresence initial={false}>
          <motion.div
            key={data.id}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.38, ease: EASE_LUXURY }}
            className={`col-start-1 row-start-1 flex items-center gap-2 text-zinc-500 ${
              isLeft ? 'flex-row' : 'md:flex-row-reverse flex-row'
            }`}
          >
            <Gamepad2 size={15} />
            <span className="text-xs sm:text-sm font-medium">{data.footerNote}</span>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

// =========================================
// 4. MAIN COMPONENT
// =========================================

export default function GiftCardHeroShowcase({ children }: { children?: React.ReactNode }) {
  const [activeSide, setActiveSide] = useState<ShowcaseId>('psn');
  const [selectedAmount, setSelectedAmount] = useState<number>(20);
  const isInteractingRef = useRef(false);

  useEffect(() => {
    const interval = setInterval(() => {
      if (isInteractingRef.current) return;
      setActiveSide((prev) => (prev === 'psn' ? 'xbox' : 'psn'));
    }, 9000);
    return () => clearInterval(interval);
  }, []);

  const currentData = SHOWCASE_DATA[activeSide];
  const isLeft = activeSide === 'psn';

  return (
    <section className="relative w-full bg-transparent text-zinc-100 flex flex-col items-center justify-center">
      <div className="relative z-10 w-full px-4 sm:px-6 pt-28 sm:pt-36 pb-20 sm:pb-28 lg:pb-36 flex flex-col items-center justify-center max-w-7xl mx-auto">
        {children && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE_LUXURY }}
            className="w-full mb-14 sm:mb-20 md:mb-28"
          >
            {children}
          </motion.div>
        )}

        {/*
          Symmetric 2-column grid on desktop (`md:grid-cols-2`).
          PlayStation (`isLeft = true`): Card sits on the LEFT, Pricing/Details sit on the RIGHT.
          Xbox (`isLeft = false`): Card glides across to the RIGHT (`translateX(100% + gap)`),
          while Pricing/Details glide across to the LEFT (`translateX(-100% - gap)`) on the GPU compositor.
        */}
        <div className="relative grid grid-cols-1 md:grid-cols-2 items-center [--hero-gap:2.5rem] md:[--hero-gap:3rem] lg:[--hero-gap:5rem] xl:[--hero-gap:7rem] gap-[var(--hero-gap)] w-full">
          <AmbientCardAura isLeft={isLeft} />

          <div
            className={`relative z-20 flex justify-center will-change-transform transition-transform duration-[950ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isLeft ? 'md:translate-x-0' : 'md:translate-x-[calc(100%+var(--hero-gap))]'
            }`}
          >
            <CardSpotlightVisual activeSide={activeSide} isLeft={isLeft} />
          </div>

          <div
            onMouseEnter={() => {
              isInteractingRef.current = true;
            }}
            onMouseLeave={() => {
              isInteractingRef.current = false;
            }}
            className={`relative z-10 flex justify-center w-full will-change-transform transition-transform duration-[950ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isLeft ? 'md:translate-x-0' : 'md:-translate-x-[calc(100%+var(--hero-gap))]'
            }`}
          >
            <CardSpotlightPricing
              data={currentData}
              isLeft={isLeft}
              selectedAmount={selectedAmount}
              onSelectAmount={setSelectedAmount}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
