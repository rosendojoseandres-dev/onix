'use client';

import { useState, useCallback } from 'react';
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
  shortLabel: string;
  title: string;
  description: string;
  card: GiftCard;
  colors: {
    dotBg: string;
    barBg: string;
    badge: string;
    tileBorder: string;
    ringAccent: string;
  };
  footerNote: string;
}

const EASE_LUXURY: [number, number, number, number] = [0.16, 1, 0.3, 1];
const EASE_EXIT: [number, number, number, number] = [0.32, 0, 0.67, 0];

const SHOWCASE_ORDER: ShowcaseId[] = ['psn', 'xbox'];

const SHOWCASE_DATA: Record<ShowcaseId, ShowcaseItem> = {
  psn: {
    id: 'psn',
    shortLabel: 'PlayStation',
    title: 'PlayStation Store',
    description:
      'Recarga tu monedero PSN al instante. Compra estrenos de PS5 y PS4, monedas virtuales o activa tu suscripción a PlayStation Plus sin tarjeta de crédito.',
    card: getGiftCardById('playstation-store')!,
    colors: {
      dotBg: 'bg-[#1d7ff2]',
      barBg: 'bg-[#1d7ff2]',
      badge: 'bg-[#1d7ff2]/15 text-[#7cc0ff] border-[#1d7ff2]/30',
      tileBorder: 'border-[#1d7ff2]/70',
      ringAccent: 'border-l-[#1d7ff2]/50',
    },
    footerNote: 'Compatible con consolas PS5 y PS4',
  },
  xbox: {
    id: 'xbox',
    shortLabel: 'Xbox',
    title: 'Xbox Gift Card',
    description:
      'Saldo oficial para Microsoft Store: descarga juegos completos, complementos, monedas virtuales y activa Xbox Game Pass en Xbox Series X|S, Xbox One y PC.',
    card: getGiftCardById('xbox')!,
    colors: {
      dotBg: 'bg-[#22c55e]',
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

const cardTransitionVariants: Variants = {
  enter: (dir: number) => ({
    opacity: 0,
    scale: 0.91,
    x: dir * 24,
    y: 12,
    rotate: dir * 2.5,
    zIndex: 10,
  }),
  center: {
    opacity: 1,
    scale: 1,
    x: 0,
    y: 0,
    rotate: -1.5,
    zIndex: 10,
    transition: {
      duration: 0.7,
      ease: EASE_LUXURY,
    },
  },
  exit: (dir: number) => ({
    opacity: 0,
    scale: 0.92,
    x: dir * -24,
    y: -10,
    rotate: dir * -2,
    zIndex: 0,
    transition: {
      duration: 0.48,
      ease: EASE_EXIT,
    },
  }),
};

const copyTransitionVariants: Variants = {
  enter: (dir: number) => ({
    opacity: 0,
    y: 10,
    x: dir * 8,
  }),
  center: {
    opacity: 1,
    y: 0,
    x: 0,
    transition: {
      duration: 0.55,
      ease: EASE_LUXURY,
    },
  },
  exit: (dir: number) => ({
    opacity: 0,
    y: -8,
    x: dir * -8,
    transition: {
      duration: 0.32,
      ease: EASE_EXIT,
    },
  }),
};

// =========================================
// 3. SUB-COMPONENTS
// =========================================

function CardSpotlightVisual({
  activeSide,
  direction,
  onSelectSide,
}: {
  activeSide: ShowcaseId;
  direction: number;
  onSelectSide: (id: ShowcaseId) => void;
}) {
  const data = SHOWCASE_DATA[activeSide];

  return (
    <div className="relative flex flex-col items-center shrink-0">
      <div className="relative group">
        {/*
          Dual pre-mounted radial auras originating behind the card.
          Pure CSS opacity transition (zero DOM mount/unmount, zero filter:blur)
          for a silky 1000ms blend between PlayStation Blue and Xbox Green.
        */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[240vw] h-[1850px] sm:w-[165vw] sm:h-[1650px] max-w-[1900px] -z-10 transition-opacity duration-1000 ease-out will-change-[opacity] ${
            activeSide === 'psn' ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            background:
              'radial-gradient(ellipse 52% 50% at 50% 48%, rgba(0, 112, 209, 0.34) 0%, rgba(0, 85, 185, 0.14) 42%, rgba(0, 0, 0, 0) 76%)',
          }}
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[240vw] h-[1850px] sm:w-[165vw] sm:h-[1650px] max-w-[1900px] -z-10 transition-opacity duration-1000 ease-out will-change-[opacity] ${
            activeSide === 'xbox' ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            background:
              'radial-gradient(ellipse 52% 50% at 50% 48%, rgba(22, 163, 74, 0.32) 0%, rgba(16, 124, 16, 0.13) 42%, rgba(0, 0, 0, 0) 76%)',
          }}
        />

        {/* Subtle slow orbit ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 38, repeat: Infinity, ease: 'linear' }}
          className={`pointer-events-none absolute inset-[-11%] rounded-full border border-dashed border-white/[0.08] transition-colors duration-1000 ${data.colors.ringAccent} will-change-transform`}
        />

        {/* Circular stage with overlapping 3D card cross-glide */}
        <div className="relative h-72 w-72 sm:h-96 sm:w-96 md:h-[430px] md:w-[430px] rounded-full border border-white/[0.08] flex items-center justify-center bg-black/25 p-6 sm:p-10">
          <motion.div
            animate={{ y: [-4, 4, -4] }}
            transition={{ repeat: Infinity, duration: 7, ease: 'easeInOut' }}
            className="relative z-10 w-full grid grid-cols-1 place-items-center will-change-transform"
          >
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={data.id}
                custom={direction}
                variants={cardTransitionVariants}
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

      {/* Interactive platform switcher pills */}
      <div
        role="tablist"
        aria-label="Plataforma destacada"
        className="mt-6 inline-flex items-center gap-1 p-1 rounded-full bg-zinc-900/75 border border-white/[0.08]"
      >
        {SHOWCASE_ORDER.map((id) => {
          const item = SHOWCASE_DATA[id];
          const active = activeSide === id;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onSelectSide(id)}
              className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors duration-200 flex items-center gap-2 cursor-pointer ${
                active ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="hero-platform-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  className="absolute inset-0 rounded-full bg-white/[0.1] border border-white/15"
                />
              )}
              <span className={`relative z-10 w-1.5 h-1.5 rounded-full ${item.colors.dotBg}`} />
              <span className="relative z-10">{item.shortLabel}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function CardSpotlightPricing({
  data,
  direction,
  selectedAmount,
  onSelectAmount,
  isPaused,
  cycleKey,
  onCycleComplete,
}: {
  data: ShowcaseItem;
  direction: number;
  selectedAmount: number;
  onSelectAmount: (amount: number) => void;
  isPaused: boolean;
  cycleKey: number;
  onCycleComplete: () => void;
}) {
  const { addItem } = useCart();

  const selectedUnitPrice = getUnitPrice(selectedAmount);
  const selectedSavings = roundCurrency(Math.max(0, selectedAmount - selectedUnitPrice));

  return (
    <div className="flex flex-col items-start text-left w-full">
      {/* Overlapping Title + Description grid so the pricing box below never shifts height */}
      <div className="grid grid-cols-1 w-full mb-6">
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={data.id}
            custom={direction}
            variants={copyTransitionVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="col-start-1 row-start-1 will-change-transform"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight mb-3 text-[#f4f4f4]">
              {data.title}
            </h2>
            <p className="text-zinc-400 leading-relaxed text-sm sm:text-base max-w-md">
              {data.description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Sales-Focused Pricing & Discount Box */}
      <div className="w-full bg-zinc-900/65 backdrop-blur-md p-4 sm:p-6 rounded-2xl border border-white/[0.08] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)]">
        <div className="flex items-center justify-between gap-2 mb-3.5">
          <span className="text-xs sm:text-sm font-medium text-zinc-300">
            Elige tu monto con descuento
          </span>
          <span
            className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border transition-colors duration-500 tabular-nums ${data.colors.badge}`}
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

                {/* Brand-colored bar highlight on active denomination */}
                <span
                  className={`absolute inset-x-0 bottom-0 h-[2.5px] transition-all duration-300 ${data.colors.barBg} ${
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

        {/* Brand-colored auto-cycle bar (PSN Blue / Xbox Green), pauses on hover */}
        <div className="mt-4 h-1 w-full bg-white/[0.07] rounded-full overflow-hidden">
          <div
            key={`${data.id}-${cycleKey}`}
            onAnimationEnd={onCycleComplete}
            style={{ animationPlayState: isPaused ? 'paused' : 'running' }}
            className={`h-full w-full origin-left rounded-full animate-onix-progress transition-colors duration-500 ${data.colors.barBg}`}
          />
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
            transition={{ duration: 0.35, ease: EASE_LUXURY }}
            className="col-start-1 row-start-1 flex items-center gap-2 text-zinc-500"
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
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [cycleKey, setCycleKey] = useState<number>(0);

  const direction = activeSide === 'xbox' ? 1 : -1;

  const selectSide = useCallback((nextSide: ShowcaseId) => {
    setActiveSide((prev) => {
      if (prev === nextSide) return prev;
      return nextSide;
    });
    setCycleKey((k) => k + 1);
  }, []);

  const handleCycleComplete = useCallback(() => {
    setActiveSide((prev) => (prev === 'psn' ? 'xbox' : 'psn'));
    setCycleKey((k) => k + 1);
  }, []);

  const currentData = SHOWCASE_DATA[activeSide];

  return (
    <section className="relative w-full bg-transparent text-zinc-100 flex flex-col items-center justify-center">
      <div className="relative z-10 w-full px-4 sm:px-6 pt-28 sm:pt-36 pb-20 sm:pb-28 lg:pb-36 flex flex-col items-center justify-center max-w-7xl mx-auto">
        {children && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE_LUXURY }}
            className="w-full mb-14 sm:mb-20 md:mb-24"
          >
            {children}
          </motion.div>
        )}

        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="flex flex-col md:flex-row items-center justify-center gap-10 sm:gap-12 md:gap-16 lg:gap-24 w-full"
        >
          <CardSpotlightVisual
            activeSide={activeSide}
            direction={direction}
            onSelectSide={selectSide}
          />

          <div className="w-full max-w-lg">
            <CardSpotlightPricing
              data={currentData}
              direction={direction}
              selectedAmount={selectedAmount}
              onSelectAmount={setSelectedAmount}
              isPaused={isPaused}
              cycleKey={cycleKey}
              onCycleComplete={handleCycleComplete}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
