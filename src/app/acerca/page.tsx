'use client';

import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Clock,
  Wallet,
  KeyRound,
  MessageCircle,
  Globe,
  ArrowRight,
} from 'lucide-react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollBackground from '@/components/ScrollBackground';
import GiftCardVisual from '@/components/GiftCardVisual';
import { getGiftCardById } from '@/data/giftCards';
import { WHATSAPP_NUMBER } from '@/lib/whatsapp';

const METRICS = [
  { value: '12+', label: 'Plataformas oficiales disponibles' },
  { value: '$10–$100', label: 'Denominaciones listas para canjear' },
  { value: '< 5 min', label: 'Tiempo promedio de entrega digital' },
  { value: '0', label: 'Formularios largos o registros' },
];

const PAYMENT_PILLS = ['Pago Móvil', 'Transferencia bancaria', 'Zelle', 'Binance Pay / USDT'];

const STEPS = [
  {
    number: '01',
    title: 'Elige tu tarjeta y monto',
    description:
      'Explora el catálogo, selecciona la denominación exacta en dólares que necesitas y agrégala a tu bolsa.',
  },
  {
    number: '02',
    title: 'Envía tu pedido con un clic',
    description:
      'Pulsa el botón de WhatsApp: tu selección y el total a pagar se envían listos sin llenar formularios.',
  },
  {
    number: '03',
    title: 'Paga y recibe tu código',
    description:
      'Te confirmamos los datos de pago al instante y, al verificarlo, recibes tu PIN original listo para canjear.',
  },
];

export default function AcercaDePage() {
  const psCard = getGiftCardById('playstation-store')!;
  const netflixCard = getGiftCardById('netflix')!;
  const xboxCard = getGiftCardById('xbox')!;

  const whatsappContactUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hola ONIX, quiero conocer más sobre sus tarjetas de regalo digitales.'
  )}`;

  return (
    <>
      <ScrollBackground />
      <main className="min-h-screen flex flex-col relative overflow-x-clip">
        <Navbar />

        {/* Hero */}
        <section className="relative pt-32 pb-12 sm:pt-44 sm:pb-16 px-4">
          <div className="max-w-[95%] mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-3xl"
            >
              <h1 className="text-4xl sm:text-6xl md:text-7xl font-semibold tracking-tight text-[#f4f4f4] leading-[1.04] mb-6">
                Saldo global,
                <br />
                <span className="text-zinc-500">sin barreras bancarias.</span>
              </h1>
              <p className="text-zinc-400 text-base sm:text-lg md:text-xl leading-relaxed max-w-2xl">
                ONIX es tu puente directo al entretenimiento digital. Conectamos a jugadores y usuarios de toda la región con tarjetas de regalo oficiales, pagos locales flexibles y entrega inmediata.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Main Bento Grid */}
        <section className="px-4 pb-20 max-w-[95%] mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Bento 1: Visual Story Showcase (7 cols) */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7 relative rounded-[2rem] bg-zinc-950/85 border border-white/[0.07] p-6 sm:p-10 overflow-hidden flex flex-col justify-between"
            >
              <div
                className="absolute -top-32 -left-24 w-[32rem] h-[32rem] pointer-events-none"
                style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.12) 0%, transparent 68%)' }}
              />

              {/* Layered cards visual stage */}
              <div className="relative rounded-2xl bg-gradient-to-b from-white/[0.04] to-black/40 border border-white/[0.06] p-5 sm:p-8 mb-8 overflow-hidden">
                <div
                  className="absolute inset-0 opacity-[0.05] pointer-events-none"
                  style={{
                    backgroundImage: 'radial-gradient(rgba(255,255,255,0.7) 1px, transparent 1px)',
                    backgroundSize: '22px 22px',
                  }}
                />
                <div className="relative py-3 sm:py-6 flex items-center justify-center">
                  <div className="hidden sm:block w-[42%] -mr-14 -rotate-6 translate-y-3 opacity-85">
                    <GiftCardVisual card={xboxCard} size="sm" />
                  </div>
                  <div className="relative z-20 w-full max-w-[300px] sm:w-[52%] shadow-[0_25px_70px_rgba(0,0,0,0.85)] rounded-2xl">
                    <GiftCardVisual card={psCard} size="md" />
                  </div>
                  <div className="hidden sm:block w-[42%] -ml-14 rotate-6 translate-y-3 opacity-85">
                    <GiftCardVisual card={netflixCard} size="sm" />
                  </div>
                </div>
              </div>

              <div className="relative z-10">
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#f4f4f4] tracking-tight mb-3">
                  Por qué evolucionamos a lo digital
                </h2>
                <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
                  Comprar un estreno en consola, mantener una suscripción de streaming o regalar saldo a distancia no debería exigir tarjetas internacionales ni procesos lentos. Diseñamos una experiencia directa donde eliges tu tarjeta y recibes tu código en minutos.
                </p>
              </div>
            </motion.div>

            {/* Bento 2: Architectural Metrics Panel (5 cols) */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 relative rounded-[2rem] bg-zinc-950/85 border border-white/[0.07] p-6 sm:p-10 overflow-hidden flex flex-col justify-between"
            >
              <div
                className="absolute -bottom-32 -right-24 w-[28rem] h-[28rem] pointer-events-none"
                style={{ background: 'radial-gradient(circle, rgba(168,85,247,0.1) 0%, transparent 68%)' }}
              />

              <div className="mb-8">
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#f4f4f4] tracking-tight mb-2">
                  Respaldo en números
                </h2>
                <p className="text-zinc-500 text-sm">
                  Transparencia, rapidez y códigos oficiales en cada operación.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {METRICS.map((item) => (
                  <div
                    key={item.label}
                    className="p-5 rounded-2xl bg-white/[0.025] border border-white/[0.06] flex flex-col justify-between"
                  >
                    <p className="text-3xl sm:text-4xl font-semibold text-white tracking-tight tabular-nums mb-2">
                      {item.value}
                    </p>
                    <p className="text-xs text-zinc-400 leading-snug">{item.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Bento 3: Local Payments (4 cols) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.05 }}
              className="lg:col-span-4 rounded-[2rem] bg-zinc-950/80 border border-white/[0.07] p-6 sm:p-8 backdrop-blur-2xl flex flex-col justify-between"
            >
              <div>
                <div className="w-11 h-11 rounded-2xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center mb-6">
                  <Wallet size={20} className="text-zinc-200" />
                </div>
                <h3 className="text-xl font-semibold text-[#f4f4f4] mb-2">Pagos en tu moneda</h3>
                <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                  Operamos con medios de pago nacionales e internacionales para que compres cómodamente desde Venezuela o cualquier parte del mundo.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {PAYMENT_PILLS.map((method) => (
                  <span
                    key={method}
                    className="px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.07] text-xs font-medium text-zinc-300"
                  >
                    {method}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Bento 4: Direct WhatsApp Attention (4 cols) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="lg:col-span-4 rounded-[2rem] bg-zinc-950/80 border border-white/[0.07] p-6 sm:p-8 backdrop-blur-2xl flex flex-col justify-between"
            >
              <div>
                <div className="w-11 h-11 rounded-2xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center mb-6">
                  <MessageCircle size={20} className="text-zinc-200" />
                </div>
                <h3 className="text-xl font-semibold text-[#f4f4f4] mb-2">Trato humano y directo</h3>
                <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                  Eliminamos las pasarelas complicadas. Te atendemos directamente en WhatsApp para confirmar tu pedido, ayudarte con la región de tu cuenta y acompañarte en el canje.
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs text-zinc-500">
                <Clock size={14} className="text-zinc-400" />
                <span>Atención de lunes a sábado · Respuesta en minutos</span>
              </div>
            </motion.div>

            {/* Bento 5: Verified Authenticity (4 cols) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.15 }}
              className="lg:col-span-4 rounded-[2rem] bg-zinc-950/80 border border-white/[0.07] p-6 sm:p-8 backdrop-blur-2xl flex flex-col justify-between"
            >
              <div>
                <div className="w-11 h-11 rounded-2xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center mb-6">
                  <KeyRound size={20} className="text-zinc-200" />
                </div>
                <h3 className="text-xl font-semibold text-[#f4f4f4] mb-2">Autenticidad garantizada</h3>
                <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                  Todos nuestros códigos provienen de canales autorizados. Cada tarjeta especifica claramente su región para que canjees tu saldo con total seguridad.
                </p>
              </div>

              <div className="flex items-center gap-4 text-xs text-zinc-500">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck size={14} className="text-zinc-400" /> PIN verificado
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Globe size={14} className="text-zinc-400" /> Regiones claras
                </span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 3-Step Process */}
        <section className="px-4 pb-20 max-w-[95%] mx-auto w-full">
          <div className="mb-10">
            <h2 className="text-3xl sm:text-4xl font-semibold text-[#f4f4f4] tracking-tight">
              Tu compra en tres pasos
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {STEPS.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="rounded-[2rem] bg-zinc-950/80 border border-white/[0.07] p-7 sm:p-8 hover:border-white/[0.14] transition-colors"
              >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] text-sm font-semibold text-white tabular-nums mb-6">
                  {step.number}
                </span>
                <h3 className="text-lg sm:text-xl font-semibold text-[#f4f4f4] mb-2.5">{step.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Closing Banner */}
        <section className="px-4 pb-28 max-w-[95%] mx-auto w-full">
          <div className="relative rounded-[2rem] sm:rounded-[2.5rem] bg-zinc-950/90 border border-white/[0.08] p-8 sm:p-14 overflow-hidden">
            <div
              className="absolute top-0 left-1/2 -translate-x-1/2 w-[560px] h-[240px] pointer-events-none"
              style={{ background: 'radial-gradient(ellipse at top, rgba(255,255,255,0.05) 0%, transparent 70%)' }}
            />

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-xl">
                <h2 className="text-3xl sm:text-4xl font-semibold text-[#f4f4f4] tracking-tight mb-3">
                  ¿Listo para elegir tu tarjeta?
                </h2>
                <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
                  Explora todas las plataformas disponibles o escríbenos por WhatsApp si necesitas asesoría antes de comprar.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 shrink-0">
                <Link
                  href="/catalogo"
                  className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black font-semibold text-xs sm:text-sm hover:bg-zinc-200 transition-all shadow-md"
                >
                  Explorar tarjetas
                  <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <a
                  href={whatsappContactUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.05] border border-white/10 text-zinc-200 font-semibold text-xs sm:text-sm hover:bg-white/[0.1] hover:text-white transition-all"
                >
                  <MessageCircle size={15} />
                  Hablar por WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
}
