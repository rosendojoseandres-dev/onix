'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { ChevronRight, Gamepad2 } from 'lucide-react';
import Link from 'next/link';
import {
  MAX_DISCOUNT_PERCENT,
  STANDARD_DENOMINATIONS,
  formatPrice,
  getDiscountPercent,
  getGiftCardById,
  getUnitPrice,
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
    auraRgba: string;
    auraSoftRgba: string;
    bar: string;
    ring: string;
  };
  footerNote: string;
}

const EASE_SMOOTH: [number, number, number, number] = [0.22, 1, 0.36, 1];

const SHOWCASE_DATA: Record<ShowcaseId, ShowcaseItem> = {
  psn: {
    id: 'psn',
    title: 'PlayStation Store',
    description:
      'Recarga tu monedero PSN al instante. Compra estrenos de PS5 y PS4, monedas virtuales o activa tu suscripción a PlayStation Plus sin tarjeta de crédito.',
    card: getGiftCardById('playstation-store')!,
    colors: {
      auraRgba: 'rgba(0, 112, 209, 0.34)',
      auraSoftRgba: 'rgba(0, 85, 185, 0.14)',
      bar: 'bg-[#1d7ff2]',
      ring: 'border-l-[#1d7ff2]/45',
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
      auraRgba: 'rgba(22, 163, 74, 0.32)',
      auraSoftRgba: 'rgba(16, 124, 16, 0.13)',
      bar: 'bg-[#22c55e]',
      ring: 'border-r-[#22c55e]/45',
    },
    footerNote: 'Compatible con Xbox Series X|S, One y Windows',
  },
};

// =========================================
// 2. GPU-ONLY ANIMATION VARIANTS (NO BLUR / NO LAYOUT THRASH)
// =========================================

const detailsVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: EASE_SMOOTH, staggerChildren: 0.06 },
  },
  exit: {
    opacity: 0,
    y: -6,
    transition: { duration: 0.22, ease: EASE_SMOOTH },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: EASE_SMOOTH },
  },
};

const cardVariants = (isLeft: boolean): Variants => ({
  initial: {
    opacity: 0,
    scale: 0.96,
    y: 8,
    rotate: isLeft ? -2 : 2,
  },
  animate: {
    opacity: 1,
    scale: 1,
    y: 0,
    rotate: isLeft ? -2 : 2,
    transition: { duration: 0.5, ease: EASE_SMOOTH },
  },
  exit: {
    opacity: 0,
    scale: 0.96,
    y: -6,
    transition: { duration: 0.24, ease: EASE_SMOOTH },
  },
});

// =========================================
// 3. SUB-COMPONENTS
// =========================================

function CardSpotlightVisual({ data, isLeft }: { data: ShowcaseItem; isLeft: boolean }) {
  return (
    <div className="relative group shrink-0">
      {/*
        Unclipped ambient aura originating directly from behind the card.
        Uses pure radial-gradient (zero CSS filter:blur GPU cost) and extends freely
        upward (past the hero title & navbar) and downward (bleeding into the section below).
      */}
      <AnimatePresence mode="sync">
        <motion.div
          key={`aura-${data.id}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: EASE_SMOOTH }}
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[240vw] h-[1850px] sm:w-[165vw] sm:h-[1650px] max-w-[1900px] -z-10 will-change-[opacity]"
          style={{
            background: `radial-gradient(ellipse 52% 50% at 50% 48%, ${data.colors.auraRgba} 0%, ${data.colors.auraSoftRgba} 42%, rgba(0, 0, 0, 0) 76%)`,
          }}
        />
      </AnimatePresence>

      {/* Subtle slow orbit ring (GPU transform: rotate only) */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
        className={`pointer-events-none absolute inset-[-12%] rounded-full border border-dashed border-white/[0.08] ${data.colors.ring} will-change-transform`}
      />

      {/* Circular stage */}
      <div className="relative h-72 w-72 sm:h-96 sm:w-96 md:h-[440px] md:w-[440px] rounded-full border border-white/[0.08] flex items-center justify-center bg-black/25 p-6 sm:p-10">
        <motion.div
          animate={{ y: [-4, 4, -4] }}
          transition={{ repeat: Infinity, duration: 7, ease: 'easeInOut' }}
          className="relative z-10 w-full flex items-center justify-center will-change-transform"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={data.id}
              variants={cardVariants(isLeft)}
              initial="initial"
              animate="animate"
              exit="exit"
              className="w-full will-change-transform"
            >
              <GiftCardVisual card={data.card} size="md" shine />
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}

function CardSpotlightDetails({ data, isLeft }: { data: ShowcaseItem; isLeft: boolean }) {
  const { addItem } = useCart();
  const alignClass = isLeft ? 'items-start text-left' : 'items-end text-right';
  const flexDirClass = isLeft ? 'flex-row' : 'flex-row-reverse';

  return (
    <motion.div
      variants={detailsVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className={`flex flex-col ${alignClass}`}
    >
      <motion.h2
        variants={itemVariants}
        className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight mb-3 text-[#f4f4f4]"
      >
        {data.title}
      </motion.h2>

      <motion.p
        variants={itemVariants}
        className={`text-zinc-400 mb-7 max-w-sm leading-relaxed text-sm sm:text-base ${isLeft ? 'mr-auto' : 'ml-auto'}`}
      >
        {data.description}
      </motion.p>

      <motion.div
        variants={itemVariants}
        className="relative w-full text-left space-y-4 bg-zinc-900/60 p-4 sm:p-5 rounded-2xl border border-white/[0.08] overflow-hidden"
      >
        {/* Subtle brand-colored top accent bar */}
        <div className={`absolute top-0 inset-x-0 h-[2px] ${data.colors.bar} opacity-80`} />

        <div className="flex items-center justify-between gap-2 pt-0.5">
          <span className="text-xs sm:text-sm font-medium text-zinc-200">
            Montos disponibles
          </span>
          <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 tabular-nums">
            Hasta {MAX_DISCOUNT_PERCENT}% dto.
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {STANDARD_DENOMINATIONS.map((value) => {
            const pct = getDiscountPercent(value);
            const discounted = getUnitPrice(value);
            return (
              <button
                key={value}
                type="button"
                onClick={() => addItem({ card: data.card, amount: value, quantity: 1 })}
                aria-label={`Agregar ${data.card.name} de ${formatPrice(value)} por ${formatPrice(discounted)}`}
                className="group/tile flex flex-col items-center justify-center py-2.5 px-2 rounded-xl bg-white/[0.035] hover:bg-white/[0.09] border border-white/[0.08] hover:border-white/25 active:scale-[0.97] transition-all duration-150 cursor-pointer"
              >
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 leading-none mb-1.5 tabular-nums">
                  -{pct}%
                </span>
                <span className="text-base font-bold text-white leading-none tabular-nums">
                  {formatPrice(value)}
                </span>
                <span className="text-[11px] text-zinc-400 group-hover/tile:text-zinc-200 mt-1 leading-none tabular-nums transition-colors">
                  {formatPrice(discounted)}
                </span>
              </button>
            );
          })}
        </div>

        <div className="pt-1 flex items-center justify-between gap-2 border-t border-white/[0.06]">
          <span className="text-[11px] text-zinc-500">Toca un monto para agregar</span>
          <Link
            href={`/catalogo/${data.card.id}`}
            className="inline-flex items-center gap-1 text-xs sm:text-sm font-medium text-zinc-300 hover:text-white transition-colors group"
          >
            Ver tarjeta
            <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform duration-200" />
          </Link>
        </div>
      </motion.div>

      <motion.div
        variants={itemVariants}
        className={`mt-5 flex items-center gap-2.5 text-zinc-500 ${flexDirClass}`}
      >
        <Gamepad2 size={16} />
        <span className="text-sm font-medium">{data.footerNote}</span>
      </motion.div>
    </motion.div>
  );
}

// =========================================
// 4. MAIN COMPONENT
// =========================================

export default function GiftCardHeroShowcase({ children }: { children?: React.ReactNode }) {
  const [activeSide, setActiveSide] = useState<ShowcaseId>('psn');

  useEffect(() => {
    const interval = setInterval(() => {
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
            transition={{ duration: 0.5, ease: EASE_SMOOTH }}
            className="w-full mb-14 sm:mb-20 md:mb-28"
          >
            {children}
          </motion.div>
        )}

        <div
          className={`flex flex-col md:flex-row items-center justify-center gap-10 sm:gap-14 md:gap-20 lg:gap-36 w-full ${
            isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
          }`}
        >
          <CardSpotlightVisual data={currentData} isLeft={isLeft} />

          <div className="w-full max-w-md">
            <AnimatePresence mode="wait" initial={false}>
              <CardSpotlightDetails key={activeSide} data={currentData} isLeft={isLeft} />
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
