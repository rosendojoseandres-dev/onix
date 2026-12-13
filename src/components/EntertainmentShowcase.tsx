'use client';

import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Gift, Zap } from 'lucide-react';
import Link from 'next/link';
import { getGiftCardById } from '@/data/giftCards';
import GiftCardVisual from './GiftCardVisual';

export default function EntertainmentShowcase() {
  const netflixCard = getGiftCardById('netflix')!;
  const amazonCard = getGiftCardById('amazon')!;

  return (
    <section className="relative w-full min-h-[70vh] md:min-h-[85vh] flex items-center justify-center overflow-hidden">
      {/* Immersive Ambient Backdrop */}
      <div className="absolute inset-0 z-0 bg-black overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.18, 0.32, 0.18] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/4 -left-20 w-[38rem] h-[38rem] bg-amber-500/20 rounded-full blur-[140px] pointer-events-none"
        />
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.14, 0.28, 0.14] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute bottom-0 right-0 w-[36rem] h-[36rem] bg-rose-600/20 rounded-full blur-[140px] pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-24 flex flex-col md:flex-row items-center gap-12">
        {/* Floating Text Content */}
        <div className="w-full md:w-1/2 md:pr-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-8">
              <span className="text-amber-400/90 text-xs sm:text-sm font-bold uppercase tracking-[0.25em] drop-shadow-[0_0_8px_rgba(245,158,11,0.3)]">
                Streaming & Compras
              </span>
              <div className="h-px w-16 bg-amber-500/30" />
            </div>

            <h2 className="text-5xl sm:text-6xl lg:text-7xl font-semibold text-white mb-6 tracking-tighter leading-[1.05]">
              Todo lo que
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-500 drop-shadow-[0_0_15px_rgba(245,158,11,0.15)]">
                Quieren Ver y Oír
              </span>
            </h2>

            <p className="text-zinc-300 text-lg sm:text-xl mb-10 max-w-lg leading-relaxed font-light">
              Mantén activas tus suscripciones de Netflix y Spotify, o regala saldo en Amazon.com, Apple y Google Play sin depender de bancos internacionales.
            </p>

            <div className="grid grid-cols-2 gap-3 max-w-md mb-10">
              <div className="-rotate-2 hover:rotate-0 transition-transform duration-300">
                <GiftCardVisual card={netflixCard} amount={25} size="sm" />
              </div>
              <div className="rotate-2 hover:rotate-0 transition-transform duration-300">
                <GiftCardVisual card={amazonCard} amount={50} size="sm" />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-8">
              <Link
                href="/catalogo"
                className="group flex items-center justify-center gap-3 bg-amber-500 text-black px-8 py-4 rounded-full font-bold hover:bg-amber-400 transition-all duration-300 shadow-[0_0_20px_rgba(245,158,11,0.25)] hover:shadow-[0_0_30px_rgba(245,158,11,0.45)]"
              >
                Ver Todas las Tarjetas
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>

              <div className="flex flex-col">
                <span className="text-sm text-zinc-500 tracking-wider">Sin recargos ocultos</span>
                <span className="text-3xl font-bold text-white">$10 – $200</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Floating Specs on Desktop */}
        <div className="hidden md:flex w-1/2 flex-col gap-6 items-end justify-center">
          {[
            { icon: ShieldCheck, label: 'Garantía ONIX', value: 'Códigos Verificados', offset: '' },
            { icon: Gift, label: 'Para Regalar', value: 'Envío con Dedicatoria', offset: '-translate-x-8' },
            { icon: Zap, label: 'Disponibilidad', value: 'Sin Envío Físico', offset: '' },
          ].map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 + idx * 0.18 }}
              viewport={{ once: true }}
              className={`flex items-center gap-4 bg-zinc-950/50 backdrop-blur-xl border border-white/10 px-6 py-5 rounded-2xl w-80 ${item.offset} shadow-[0_0_25px_rgba(255,255,255,0.04)] hover:border-white/30 transition-colors`}
            >
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                <item.icon className="text-white" size={22} />
              </div>
              <div>
                <p className="text-xs text-zinc-400 uppercase tracking-wider font-bold mb-0.5">{item.label}</p>
                <p className="text-white font-medium">{item.value}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
