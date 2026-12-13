'use client';

import { motion } from 'framer-motion';
import {
  Gift,
  Wallet,
  KeyRound,
  Zap,
  Send,
  CheckCircle2,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import Link from 'next/link';
import { getGiftCardById } from '@/data/giftCards';
import GiftCardVisual from './GiftCardVisual';

// =========================================
// 1. BENTO GRID: CÓMO FUNCIONA
// =========================================

function BentoSteps() {
  return (
    <section id="como-funciona" className="relative w-full py-24 sm:py-32 px-4 max-w-[95%] mx-auto z-10 scroll-mt-20">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Header */}
      <div className="text-center md:text-left mb-16 md:mb-24 relative z-10">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/10 bg-white/[0.04] text-xs font-semibold uppercase tracking-[0.2em] text-zinc-300 mb-5"
        >
          <Sparkles size={13} /> 100% Digital · Sin esperas
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white mb-6"
        >
          ¿Cómo Funciona?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-zinc-400 text-lg md:text-xl leading-relaxed max-w-2xl"
        >
          Obtén saldo oficial para tus juegos, apps y plataformas favoritas en minutos. Sin tarjetas internacionales, sin envíos físicos y con soporte directo.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 relative z-10">
        {/* Step 1: Big Horizontal Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="md:col-span-2 bg-zinc-900/30 backdrop-blur-xl rounded-[2.5rem] p-8 sm:p-12 relative overflow-hidden border border-white/[0.05] group hover:border-cyan-500/30 hover:shadow-[0_0_40px_rgba(6,182,212,0.1)] transition-all duration-500"
        >
          <Gift className="absolute -right-12 -bottom-12 text-cyan-500/[0.05] w-72 h-72 group-hover:scale-105 group-hover:text-cyan-500/[0.08] transition-all duration-700 pointer-events-none" />
          <div className="relative z-10">
            <span className="inline-block px-4 py-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 text-cyan-400 text-xs font-bold uppercase tracking-widest mb-6 shadow-[0_0_15px_rgba(6,182,212,0.15)]">
              Paso 01
            </span>
            <h3 className="text-3xl sm:text-4xl font-semibold text-white mb-4">
              Elige tu Tarjeta y Monto
            </h3>
            <p className="text-zinc-400 text-base sm:text-lg max-w-md leading-relaxed">
              Explora nuestro catálogo digital de PlayStation, Xbox, Steam, Netflix, Apple, Amazon y más. Selecciona el valor exacto en dólares y agrégala a tu bolsa.
            </p>
          </div>
        </motion.div>

        {/* Step 2: Vertical Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="md:col-span-1 bg-zinc-900/30 backdrop-blur-xl rounded-[2.5rem] p-8 sm:p-12 relative overflow-hidden border border-white/[0.05] group hover:border-indigo-500/30 hover:shadow-[0_0_40px_rgba(99,102,241,0.1)] transition-all duration-500"
        >
          <Wallet className="absolute -right-8 -bottom-8 text-indigo-500/[0.05] w-56 h-56 group-hover:scale-105 group-hover:text-indigo-500/[0.08] transition-all duration-700 pointer-events-none" />
          <div className="relative z-10">
            <span className="inline-block px-4 py-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 text-indigo-400 text-xs font-bold uppercase tracking-widest mb-6 shadow-[0_0_15px_rgba(99,102,241,0.15)]">
              Paso 02
            </span>
            <h3 className="text-3xl font-semibold text-white mb-4">Paga Fácilmente</h3>
            <p className="text-zinc-400 text-base sm:text-lg leading-relaxed">
              Cancela con Pago Móvil, Transferencia Bancaria, Zelle o Binance Pay / USDT. Verificamos tu comprobante al instante.
            </p>
          </div>
        </motion.div>

        {/* Step 3: Full Width Bottom Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="md:col-span-3 bg-zinc-900/30 backdrop-blur-xl rounded-[2.5rem] p-8 sm:p-12 md:p-16 relative overflow-hidden border border-white/[0.05] group hover:border-violet-500/30 hover:shadow-[0_0_40px_rgba(139,92,246,0.1)] transition-all duration-500 flex flex-col md:flex-row items-center justify-between gap-8"
        >
          <KeyRound className="absolute -left-12 -top-12 text-violet-500/[0.05] w-96 h-96 group-hover:scale-105 group-hover:text-violet-500/[0.08] transition-all duration-700 pointer-events-none" />

          <div className="relative z-10 w-full md:w-3/5">
            <span className="inline-block px-4 py-2 rounded-full border border-violet-500/20 bg-violet-500/10 text-violet-400 text-xs font-bold uppercase tracking-widest mb-6 shadow-[0_0_15px_rgba(139,92,246,0.15)]">
              Paso 03
            </span>
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-white mb-4 tracking-tight">
              Recibe y Canjea al Instante
            </h3>
            <p className="text-zinc-400 text-base sm:text-lg leading-relaxed max-w-xl">
              Te enviamos el código PIN 100% original a tu correo y WhatsApp listo para canjear en tu cuenta, o directo al destinatario si es un regalo.
            </p>
          </div>

          <div className="relative z-10 w-full md:w-auto flex justify-end">
            <Link
              href="#modalidades"
              className="group flex items-center justify-center gap-3 bg-violet-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-violet-500 transition-all duration-300 w-full md:w-auto shadow-xl shadow-violet-500/20"
            >
              Formas de Entrega
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// =========================================
// 2. FULL-BLEED SECTIONS: MODALIDADES DIGITALES
// =========================================

function CinematicModalities() {
  const psCard = getGiftCardById('playstation-store')!;
  const appleCard = getGiftCardById('apple')!;

  return (
    <div id="modalidades" className="w-full flex flex-col scroll-mt-20">
      {/* Modality 1: Uso Personal / Recarga Directa */}
      <section className="relative w-full min-h-[70vh] flex items-center justify-center overflow-hidden border-t border-white/[0.04]">
        {/* Ambient Digital Backdrop */}
        <div className="absolute inset-0 z-0">
          <div
            className="absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.5) 1px, transparent 0)',
              backgroundSize: '32px 32px',
            }}
          />
          <div className="absolute -left-24 top-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-cyan-500/15 blur-[140px]" />
          <div className="absolute right-0 bottom-0 w-[460px] h-[460px] rounded-full bg-blue-600/15 blur-[150px]" />
          <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
        </div>

        {/* Content */}
        <div className="relative z-10 w-full max-w-[95%] mx-auto px-4 py-24 flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="w-full lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3 mb-8">
                <Zap className="text-cyan-400" size={24} />
                <span className="text-cyan-400 text-xs sm:text-sm font-bold uppercase tracking-[0.25em]">
                  Para Ti
                </span>
                <div className="h-px w-12 bg-cyan-500/30" />
              </div>

              <h2 className="text-5xl sm:text-6xl font-semibold text-white mb-6 tracking-tighter leading-[1.05]">
                Recarga Directa
                <br />
                en Minutos
              </h2>

              <p className="text-zinc-300 text-lg sm:text-xl mb-10 max-w-lg leading-relaxed font-light">
                Compra para tu propia cuenta y recibe el código digital por WhatsApp y correo electrónico apenas confirmemos tu pago. Incluye instrucciones claras para canjearlo de inmediato.
              </p>

              <ul className="space-y-4 mb-8">
                {[
                  'Entrega inmediata por WhatsApp y correo electrónico',
                  'Códigos PIN 100% originales y verificados',
                  'Guía paso a paso para activar tu saldo sin complicaciones',
                ].map((feature) => (
                  <li key={feature} className="flex items-center gap-4">
                    <div className="w-6 h-6 rounded-full bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center shrink-0 shadow-[0_0_10px_rgba(6,182,212,0.15)]">
                      <CheckCircle2 size={14} className="text-cyan-400" />
                    </div>
                    <span className="text-zinc-200 font-medium text-base">{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Visual Preview */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            viewport={{ once: true }}
            className="w-full max-w-md lg:w-5/12"
          >
            <div className="relative p-6 sm:p-8 rounded-3xl bg-zinc-900/50 border border-white/10 backdrop-blur-xl shadow-2xl">
              <div className="mb-5">
                <GiftCardVisual card={psCard} amount={50} size="md" />
              </div>
              <div className="flex items-center justify-between p-3.5 rounded-2xl bg-black/60 border border-white/[0.08]">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-semibold">
                    Código PIN listo
                  </p>
                  <p className="font-mono text-sm sm:text-base text-emerald-400 tracking-widest mt-0.5">
                    XXXX - XXXX - 9F4K
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
                  Entregado
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Modality 2: Modo Regalo */}
      <section className="relative w-full min-h-[70vh] flex items-center justify-center overflow-hidden border-t border-white/[0.04]">
        {/* Ambient Digital Backdrop */}
        <div className="absolute inset-0 z-0">
          <div
            className="absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.5) 1px, transparent 0)',
              backgroundSize: '32px 32px',
            }}
          />
          <div className="absolute -right-24 top-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-violet-500/15 blur-[140px]" />
          <div className="absolute left-0 bottom-0 w-[460px] h-[460px] rounded-full bg-pink-600/10 blur-[150px]" />
          <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
        </div>

        {/* Content */}
        <div className="relative z-10 w-full max-w-[95%] mx-auto px-4 py-24 flex flex-col lg:flex-row-reverse items-center justify-between gap-12">
          <div className="w-full lg:w-1/2 lg:pl-12">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3 mb-8">
                <Send className="text-violet-400" size={24} />
                <span className="text-violet-400 text-xs sm:text-sm font-bold uppercase tracking-[0.25em]">
                  Modo Regalo
                </span>
                <div className="h-px w-12 bg-violet-500/30" />
              </div>

              <h2 className="text-5xl sm:text-6xl font-semibold text-white mb-6 tracking-tighter leading-[1.05]">
                Envía un Regalo
                <br />
                con Dedicatoria
              </h2>

              <p className="text-zinc-300 text-lg sm:text-xl mb-10 max-w-lg leading-relaxed font-light">
                Sorprende a quien quieras esté donde esté. Activa la opción «Para regalar» en cualquier tarjeta, escribe un mensaje especial y nosotros la enviamos directamente a su correo.
              </p>

              <ul className="space-y-4 mb-8">
                {[
                  'Tarjeta digital con tu nombre y dedicatoria personalizada',
                  'Envío directo al correo electrónico de la persona especial',
                  'El regalo perfecto de último minuto, sin fronteras ni envíos',
                ].map((feature) => (
                  <li key={feature} className="flex items-center gap-4">
                    <div className="w-6 h-6 rounded-full bg-violet-500/10 border border-violet-500/20 flex items-center justify-center shrink-0 shadow-[0_0_10px_rgba(139,92,246,0.15)]">
                      <CheckCircle2 size={14} className="text-violet-400" />
                    </div>
                    <span className="text-zinc-200 font-medium text-base">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="/catalogo"
                className="inline-flex items-center gap-2 text-sm font-semibold text-violet-300 hover:text-white transition-colors group"
              >
                Elegir una tarjeta para regalar
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </div>

          {/* Gift Card + Dedication Preview */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            viewport={{ once: true }}
            className="w-full max-w-md lg:w-5/12"
          >
            <div className="relative p-6 sm:p-8 rounded-3xl bg-zinc-900/50 border border-white/10 backdrop-blur-xl shadow-2xl">
              <div className="mb-5">
                <GiftCardVisual card={appleCard} amount={50} size="md" />
              </div>
              <div className="p-4 rounded-2xl bg-black/60 border border-white/[0.08] space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-violet-300 font-semibold flex items-center gap-1.5">
                    <Gift size={13} /> Para: Sofía
                  </span>
                  <span className="text-zinc-500">Entrega digital</span>
                </div>
                <p className="text-xs sm:text-sm text-zinc-300 italic leading-relaxed">
                  “¡Feliz cumpleaños! Disfruta tus apps, música o juegos favoritos.”
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

// =========================================
// 3. MAIN WRAPPER COMPONENT
// =========================================

export default function HowItWorks() {
  return (
    <div className="w-full bg-black">
      <BentoSteps />
      <CinematicModalities />
    </div>
  );
}
