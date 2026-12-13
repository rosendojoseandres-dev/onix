'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import {
  Zap,
  ShieldCheck,
  ChevronRight,
  Globe,
  Gift,
  Gamepad2,
  Sparkles,
  type LucideIcon,
} from 'lucide-react';
import Link from 'next/link';
import { getGiftCardById, type GiftCard } from '@/data/giftCards';
import GiftCardVisual from './GiftCardVisual';

// =========================================
// 1. CONFIGURATION & DATA TYPES
// =========================================

type ShowcaseId = 'gaming' | 'apps';

interface FeatureMetric {
  label: string;
  displayValue: string;
  progress: number;
  icon: LucideIcon;
}

interface ShowcaseItem {
  id: ShowcaseId;
  badge: string;
  switcherLabel: string;
  title: string;
  description: string;
  card: GiftCard;
  amount: number;
  colors: {
    gradient: string;
    bar: string;
    ring: string;
    radial: string;
  };
  footerNote: string;
  features: FeatureMetric[];
}

const SHOWCASE_DATA: Record<ShowcaseId, ShowcaseItem> = {
  gaming: {
    id: 'gaming',
    badge: 'Gaming & Consolas',
    switcherLabel: 'PlayStation',
    title: 'PlayStation Store',
    description:
      'Recarga tu monedero PSN al instante. Compra estrenos de PS5 y PS4, monedas virtuales o activa tu suscripción a PlayStation Plus sin tarjeta de crédito.',
    card: getGiftCardById('playstation-store')!,
    amount: 50,
    colors: {
      gradient: 'from-blue-600 to-indigo-900',
      bar: 'left-0 bg-blue-500',
      ring: 'border-l-blue-500/50',
      radial: 'radial-gradient(circle at 0% 50%, rgba(59, 130, 246, 0.16), transparent 55%)',
    },
    footerNote: 'Denominaciones de $10 a $100 USD',
    features: [
      { label: 'Velocidad de entrega', displayValue: 'Inmediata', progress: 98, icon: Zap },
      { label: 'Código PIN original', displayValue: '100% Oficial', progress: 100, icon: ShieldCheck },
    ],
  },
  apps: {
    id: 'apps',
    badge: 'Apps & Entretenimiento',
    switcherLabel: 'Apple',
    title: 'Apple Gift Card',
    description:
      'Un solo código para todo el universo Apple: App Store, Apple Music, iCloud+, Apple TV+ y tus juegos favoritos en iPhone, iPad y Mac.',
    card: getGiftCardById('apple')!,
    amount: 50,
    colors: {
      gradient: 'from-fuchsia-600 to-violet-900',
      bar: 'right-0 bg-fuchsia-500',
      ring: 'border-r-fuchsia-500/50',
      radial: 'radial-gradient(circle at 100% 50%, rgba(217, 70, 239, 0.16), transparent 55%)',
    },
    footerNote: 'Disponible para ti o para regalar',
    features: [
      { label: 'Región verificada', displayValue: 'EE. UU. (USD)', progress: 100, icon: Globe },
      { label: 'Modo regalo digital', displayValue: 'Con dedicatoria', progress: 95, icon: Gift },
    ],
  },
};

// =========================================
// 2. ANIMATION VARIANTS
// =========================================

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.08 },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.2 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20, filter: 'blur(10px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { type: 'spring', stiffness: 110, damping: 20 },
  },
  exit: { opacity: 0, y: -10, filter: 'blur(5px)' },
};

const cardVariants = (isLeft: boolean): Variants => ({
  initial: {
    opacity: 0,
    scale: 0.85,
    filter: 'blur(14px)',
    rotate: isLeft ? -10 : 10,
    x: isLeft ? -50 : 50,
  },
  animate: {
    opacity: 1,
    scale: 1,
    filter: 'blur(0px)',
    rotate: isLeft ? -3 : 3,
    x: 0,
    transition: { type: 'spring', stiffness: 220, damping: 22 },
  },
  exit: {
    opacity: 0,
    scale: 0.8,
    filter: 'blur(16px)',
    transition: { duration: 0.22 },
  },
});

// =========================================
// 3. SUB-COMPONENTS
// =========================================

function BackgroundGradient({ radial }: { radial: string }) {
  return (
    <div className="absolute inset-0 pointer-events-none z-0">
      <motion.div
        animate={{ background: radial }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0"
      />
    </div>
  );
}

function CardSpotlightVisual({ data, isLeft }: { data: ShowcaseItem; isLeft: boolean }) {
  return (
    <motion.div layout="position" className="relative group shrink-0">
      {/* Animated Dashed Orbit Ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
        className={`absolute inset-[-14%] rounded-full border border-dashed border-white/10 ${data.colors.ring}`}
      />
      {/* Pulsing Glow */}
      <motion.div
        animate={{ scale: [1, 1.06, 1] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className={`absolute inset-4 rounded-full bg-gradient-to-br ${data.colors.gradient} blur-3xl opacity-40`}
      />

      {/* Circular Frame */}
      <div className="relative h-72 w-72 sm:h-96 sm:w-96 md:h-[450px] md:w-[450px] rounded-full border border-white/10 shadow-2xl flex items-center justify-center bg-black/30 backdrop-blur-sm p-6 sm:p-10">
        <motion.div
          animate={{ y: [-8, 8, -8] }}
          transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
          className="relative z-10 w-full flex items-center justify-center"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={data.id}
              variants={cardVariants(isLeft)}
              initial="initial"
              animate="animate"
              exit="exit"
              className="w-full drop-shadow-[0_25px_50px_rgba(0,0,0,0.65)]"
            >
              <GiftCardVisual card={data.card} amount={data.amount} size="md" shine />
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.div>
  );
}

function CardSpotlightDetails({ data, isLeft }: { data: ShowcaseItem; isLeft: boolean }) {
  const alignClass = isLeft ? 'items-start text-left' : 'items-end text-right';
  const flexDirClass = isLeft ? 'flex-row' : 'flex-row-reverse';

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className={`flex flex-col ${alignClass}`}
    >
      <motion.span
        variants={itemVariants}
        className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-500 mb-2"
      >
        {data.badge}
      </motion.span>

      <motion.h2
        variants={itemVariants}
        className="text-4xl md:text-5xl font-semibold tracking-tight mb-3 text-[#f4f4f4]"
      >
        {data.title}
      </motion.h2>

      <motion.p
        variants={itemVariants}
        className={`text-zinc-400 mb-8 max-w-sm leading-relaxed ${isLeft ? 'mr-auto' : 'ml-auto'}`}
      >
        {data.description}
      </motion.p>

      {/* Feature Metrics Box */}
      <motion.div
        variants={itemVariants}
        className="w-full space-y-6 bg-zinc-900/40 p-6 rounded-2xl border border-white/5 backdrop-blur-sm"
      >
        {data.features.map((feature, idx) => (
          <div key={feature.label}>
            <div className={`flex items-center justify-between mb-3 text-sm ${flexDirClass}`}>
              <div className="flex items-center gap-2 text-zinc-200">
                <feature.icon size={16} /> <span>{feature.label}</span>
              </div>
              <span className="font-mono text-xs text-zinc-400">{feature.displayValue}</span>
            </div>
            <div className="relative h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${feature.progress}%` }}
                transition={{ duration: 1, delay: 0.3 + idx * 0.15 }}
                className={`absolute top-0 bottom-0 ${data.colors.bar} opacity-85`}
              />
            </div>
          </div>
        ))}

        <div className={`pt-4 flex ${isLeft ? 'justify-start' : 'justify-end'}`}>
          <Link
            href={`/catalogo/${data.card.id}`}
            className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-200 hover:text-white transition-colors group"
          >
            Elegir denominación
            <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </motion.div>

      <motion.div
        variants={itemVariants}
        className={`mt-6 flex items-center gap-2.5 text-zinc-500 ${flexDirClass}`}
      >
        {isLeft ? <Gamepad2 size={16} /> : <Sparkles size={16} />}
        <span className="text-sm font-medium">{data.footerNote}</span>
      </motion.div>
    </motion.div>
  );
}

// =========================================
// 4. MAIN COMPONENT
// =========================================

export default function GiftCardHeroShowcase({ children }: { children?: React.ReactNode }) {
  const [activeSide, setActiveSide] = useState<ShowcaseId>('gaming');

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSide((prev) => (prev === 'gaming' ? 'apps' : 'gaming'));
    }, 9000);
    return () => clearInterval(interval);
  }, []);

  const currentData = SHOWCASE_DATA[activeSide];
  const isLeft = activeSide === 'gaming';

  return (
    <div className="relative min-h-screen w-full bg-transparent text-zinc-100 flex flex-col items-center justify-center">
      <BackgroundGradient radial={currentData.colors.radial} />

      <div className="relative z-10 w-full px-4 sm:px-6 pt-28 sm:pt-36 pb-24 sm:pb-36 lg:pb-48 flex flex-col items-center justify-center max-w-7xl mx-auto min-h-screen">
        {children && <div className="w-full mb-14 sm:mb-20 md:mb-28">{children}</div>}

        {/* Interactive Switcher Pills */}
        <div className="mb-10 sm:mb-14 inline-flex items-center gap-1 p-1 rounded-full bg-zinc-900/60 border border-white/10 backdrop-blur-md">
          {(['gaming', 'apps'] as const).map((id) => {
            const active = activeSide === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveSide(id)}
                className={`relative px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-colors ${
                  active ? 'text-black' : 'text-zinc-400 hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="hero-showcase-pill"
                    className="absolute inset-0 rounded-full bg-white"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative">{SHOWCASE_DATA[id].switcherLabel}</span>
              </button>
            );
          })}
        </div>

        <motion.div
          layout
          transition={{ type: 'spring', bounce: 0, duration: 0.9 }}
          className={`flex flex-col md:flex-row items-center justify-center gap-10 sm:gap-14 md:gap-20 lg:gap-36 w-full ${
            isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
          }`}
        >
          <CardSpotlightVisual data={currentData} isLeft={isLeft} />

          <motion.div layout="position" className="w-full max-w-md">
            <AnimatePresence mode="wait">
              <CardSpotlightDetails key={activeSide} data={currentData} isLeft={isLeft} />
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
