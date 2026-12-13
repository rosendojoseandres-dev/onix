'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import {
  Clock,
  ShieldCheck,
  ChevronRight,
  Globe,
  Gamepad2,
  Layers,
  type LucideIcon,
} from 'lucide-react';
import Link from 'next/link';
import { getGiftCardById, type GiftCard } from '@/data/giftCards';
import GiftCardVisual from './GiftCardVisual';

// =========================================
// 1. CONFIGURATION & DATA TYPES
// =========================================

type ShowcaseId = 'psn' | 'xbox';

interface FeatureMetric {
  label: string;
  displayValue: string;
  progress: number;
  icon: LucideIcon;
}

interface ShowcaseItem {
  id: ShowcaseId;
  title: string;
  description: string;
  card: GiftCard;
  amount: number;
  colors: {
    gradient: string;
    bar: string;
    ring: string;
  };
  footerNote: string;
  features: FeatureMetric[];
}

const SHOWCASE_DATA: Record<ShowcaseId, ShowcaseItem> = {
  psn: {
    id: 'psn',
    title: 'PlayStation Store',
    description:
      'Recarga tu monedero PSN al instante. Compra estrenos de PS5 y PS4, monedas virtuales o activa tu suscripción a PlayStation Plus sin tarjeta de crédito.',
    card: getGiftCardById('playstation-store')!,
    amount: 50,
    colors: {
      gradient: 'from-[#0070D1]/85 to-[#00205B]',
      bar: 'left-0 bg-[#1d7ff2] shadow-[0_0_12px_rgba(29,127,242,0.6)]',
      ring: 'border-l-[#1d7ff2]/55',
    },
    footerNote: 'Denominaciones de $10 a $100 USD',
    features: [
      { label: 'Velocidad de entrega', displayValue: 'Inmediata', progress: 98, icon: Clock },
      { label: 'Código PIN original', displayValue: '100% oficial', progress: 100, icon: ShieldCheck },
    ],
  },
  xbox: {
    id: 'xbox',
    title: 'Xbox Gift Card',
    description:
      'Saldo oficial para Microsoft Store: descarga juegos completos, complementos, monedas virtuales y activa Xbox Game Pass en Xbox Series X|S, Xbox One y PC.',
    card: getGiftCardById('xbox')!,
    amount: 50,
    colors: {
      gradient: 'from-[#107C10]/85 to-[#052B05]',
      bar: 'right-0 bg-[#22c55e] shadow-[0_0_12px_rgba(34,197,94,0.55)]',
      ring: 'border-r-[#22c55e]/55',
    },
    footerNote: 'Compatible con Xbox Series X|S, One y Windows',
    features: [
      { label: 'Región verificada', displayValue: 'EE. UU. (USD)', progress: 100, icon: Globe },
      { label: 'Plataformas', displayValue: 'Consola y PC', progress: 96, icon: Layers },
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

function BackgroundGradient({ isLeft }: { isLeft: boolean }) {
  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
      {/* PSN blue full-height ambient backdrop (reaches top: 0 on mobile & desktop) */}
      <motion.div
        initial={false}
        animate={{ opacity: isLeft ? 1 : 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0"
        style={{
          background: [
            'radial-gradient(ellipse 140% 55% at 30% 0%, rgba(0, 112, 209, 0.28) 0%, rgba(0, 70, 160, 0.11) 52%, transparent 85%)',
            'radial-gradient(ellipse 105% 60% at 0% 48%, rgba(0, 112, 209, 0.22) 0%, transparent 75%)',
          ].join(', '),
        }}
      />

      {/* Xbox green full-height ambient backdrop (reaches top: 0 on mobile & desktop) */}
      <motion.div
        initial={false}
        animate={{ opacity: isLeft ? 0 : 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0"
        style={{
          background: [
            'radial-gradient(ellipse 140% 55% at 70% 0%, rgba(22, 163, 74, 0.26) 0%, rgba(16, 124, 16, 0.11) 52%, transparent 85%)',
            'radial-gradient(ellipse 105% 60% at 100% 48%, rgba(22, 163, 74, 0.22) 0%, transparent 75%)',
          ].join(', '),
        }}
      />

      {/* Bottom fade into the next black section */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black to-transparent" />
    </div>
  );
}

function CardSpotlightVisual({ data, isLeft }: { data: ShowcaseItem; isLeft: boolean }) {
  return (
    <motion.div layout="position" className="relative group shrink-0">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
        className={`absolute inset-[-14%] rounded-full border border-dashed border-white/10 ${data.colors.ring}`}
      />
      <motion.div
        animate={{ scale: [1, 1.06, 1] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className={`absolute inset-4 rounded-full bg-gradient-to-br ${data.colors.gradient} blur-3xl opacity-40`}
      />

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

      <motion.div
        variants={itemVariants}
        className="w-full space-y-6 bg-zinc-900/40 p-6 rounded-2xl border border-white/5 backdrop-blur-sm"
      >
        {data.features.map((feature, idx) => (
          <div key={feature.label}>
            <div className={`flex items-center justify-between mb-3 text-sm ${flexDirClass}`}>
              <div className="flex items-center gap-2 text-zinc-200">
                <feature.icon size={16} className="text-zinc-400" /> <span>{feature.label}</span>
              </div>
              <span className="font-mono text-xs text-zinc-400">{feature.displayValue}</span>
            </div>
            <div className="relative h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${feature.progress}%` }}
                transition={{ duration: 1, delay: 0.3 + idx * 0.15 }}
                className={`absolute top-0 bottom-0 rounded-full ${data.colors.bar}`}
              />
            </div>
          </div>
        ))}

        <div className={`pt-3 flex ${isLeft ? 'justify-start' : 'justify-end'}`}>
          <Link
            href={`/catalogo/${data.card.id}`}
            className="flex items-center gap-1.5 text-sm font-medium text-zinc-300 hover:text-white transition-colors group"
          >
            Elegir denominación
            <ChevronRight size={15} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </motion.div>

      <motion.div
        variants={itemVariants}
        className={`mt-6 flex items-center gap-2.5 text-zinc-500 ${flexDirClass}`}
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
    <div className="relative min-h-screen w-full bg-transparent text-zinc-100 flex flex-col items-center justify-center">
      <BackgroundGradient isLeft={isLeft} />

      <div className="relative z-10 w-full px-4 sm:px-6 pt-32 sm:pt-40 pb-24 sm:pb-36 lg:pb-48 flex flex-col items-center justify-center max-w-7xl mx-auto min-h-screen">
        {children && <div className="w-full mb-16 sm:mb-24 md:mb-32">{children}</div>}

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
