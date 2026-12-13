'use client';

import { motion } from 'framer-motion';
import {
  Globe,
  ShieldCheck,
  Clock,
  Users,
  Gift,
  KeyRound,
  Headphones,
  Wallet,
  ArrowRight,
  Briefcase,
  MessageCircle,
  MessageSquare,
  Rocket,
} from 'lucide-react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollBackground from '@/components/ScrollBackground';

// =========================================
// DATA
// =========================================

const STATS = [
  { value: '12+', label: 'Plataformas globales', icon: Globe },
  { value: '+1.500', label: 'Códigos entregados', icon: Users },
  { value: '<5 min', label: 'Entrega promedio', icon: Clock },
  { value: '100%', label: 'PINes originales', icon: ShieldCheck },
];

const VALUES = [
  {
    icon: KeyRound,
    title: 'Códigos 100% oficiales',
    description:
      'Cada tarjeta proviene de distribuidores autorizados. Garantizamos que tu código PIN sea auténtico y esté listo para canjear.',
  },
  {
    icon: Clock,
    title: 'Entrega inmediata',
    description:
      'Olvídate de esperar envíos físicos. Apenas verificamos tu pago, recibes tu código digital en tu correo y WhatsApp.',
  },
  {
    icon: Wallet,
    title: 'Pagos sin fronteras',
    description:
      'Aceptamos Pago Móvil, transferencia bancaria, Zelle y Binance Pay / USDT para que compres sin necesitar tarjeta internacional.',
  },
  {
    icon: Headphones,
    title: 'Soporte en cada canje',
    description:
      'Te acompañamos paso a paso si tienes dudas sobre la región de tu cuenta o sobre cómo redimir tu saldo.',
  },
];

const TEAM = [
  {
    name: 'Andrés Rosendo',
    role: 'Fundador y CEO',
    icon: Briefcase,
    bio: 'Impulsó la transformación digital de ONIX para acercar el entretenimiento, los videojuegos y las apps globales a toda Latinoamérica.',
  },
  {
    name: 'Operaciones digitales',
    role: 'Verificación y entrega',
    icon: KeyRound,
    bio: 'Supervisamos la validación de pagos y el despacho inmediato de códigos digitales para que nunca pierdas tiempo.',
  },
  {
    name: 'Soporte al cliente',
    role: 'Atención 7/7',
    icon: MessageCircle,
    bio: 'Disponibles por WhatsApp y correo electrónico para ayudarte a elegir la región correcta y canjear tus tarjetas.',
  },
];

const HOW_WE_WORK = [
  {
    step: '01',
    title: 'Eliges tarjeta y monto',
    description: 'Selecciona la plataforma y la denominación en dólares, para ti o con dedicatoria de regalo.',
  },
  {
    step: '02',
    title: 'Pagas en tu método favorito',
    description: 'Pago Móvil, transferencia bancaria, Zelle o Binance Pay / USDT con total transparencia.',
  },
  {
    step: '03',
    title: 'Verificamos al instante',
    description: 'Confirmamos tu comprobante por WhatsApp en cuestión de minutos dentro del horario de atención.',
  },
  {
    step: '04',
    title: 'Recibes y canjeas tu PIN',
    description: 'El código llega a tu correo y WhatsApp (o al correo de quien recibe tu regalo) listo para usar.',
  },
];

// =========================================
// MAIN PAGE
// =========================================

export default function AcercaDePage() {
  return (
    <>
      <ScrollBackground />
      <main className="min-h-screen flex flex-col relative overflow-x-hidden">
        <Navbar />

        {/* ── HERO ── */}
        <section className="relative pt-32 pb-16 sm:pt-40 sm:pb-24 px-4 text-center overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-white/[0.03] blur-[120px] pointer-events-none rounded-full" />

          <div className="relative max-w-[95%] mx-auto">
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="text-5xl sm:text-6xl md:text-7xl font-light tracking-tight text-[#f4f4f4] mb-6"
            >
              La nueva era{' '}
              <span className="font-semibold bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
                digital de ONIX
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="text-zinc-400 text-lg sm:text-xl leading-relaxed max-w-2xl mx-auto"
            >
              Conectamos a jugadores, creadores y amantes del entretenimiento con saldo oficial de las mejores plataformas del mundo: rápido, seguro y 100% digital.
            </motion.p>
          </div>
        </section>

        {/* ── STATS ── */}
        <section className="px-4 pb-24 max-w-[95%] mx-auto w-full">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="bg-zinc-900/40 border border-white/[0.06] rounded-2xl p-6 text-center hover:border-white/[0.12] transition-colors duration-300"
              >
                <stat.icon size={20} className="text-zinc-500 mx-auto mb-3" />
                <p className="text-3xl font-bold text-white mb-1">{stat.value}</p>
                <p className="text-xs text-zinc-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── STORY ── */}
        <section className="px-4 pb-28 max-w-[95%] mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-light text-[#f4f4f4] mb-6 leading-snug">
                Recargar y regalar saldo digital{' '}
                <span className="font-semibold">tenía que ser así de simple</span>
              </h2>
              <div className="space-y-4 text-zinc-400 text-sm sm:text-base leading-relaxed">
                <p>
                  Comprar un juego en estreno, pagar una suscripción de streaming o enviar un regalo especial a distancia solía requerir tarjetas internacionales, comisiones confusas o intermediarios poco confiables.
                </p>
                <p>
                  Por eso evolucionamos ONIX hacia un ecosistema 100% digital especializado en tarjetas de regalo oficiales: PlayStation, Xbox, Steam, Nintendo, Apple, Google Play, Netflix, Spotify, Amazon y más.
                </p>
                <p>
                  Hoy puedes elegir el monto exacto que necesitas, pagar con métodos locales en Venezuela, Colombia o desde cualquier país, y recibir tu código en minutos.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: ShieldCheck, label: 'PINes verificados', sub: '100% originales' },
                { icon: Clock, label: 'Cero esperas', sub: 'Sin envíos físicos' },
                { icon: Gift, label: 'Modo regalo', sub: 'Dedicatoria por correo' },
                { icon: Wallet, label: 'Pago flexible', sub: 'Bs, COP, USD y USDT' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="bg-zinc-900/50 border border-white/[0.06] rounded-2xl p-5 hover:border-white/[0.12] transition-colors duration-300"
                >
                  <item.icon size={28} className="text-zinc-400" />
                  <p className="text-sm font-semibold text-[#f4f4f4] mt-3 mb-0.5">{item.label}</p>
                  <p className="text-xs text-zinc-500">{item.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── VALUES ── */}
        <section className="px-4 pb-28 max-w-[95%] mx-auto w-full">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-light text-[#f4f4f4]">Nuestros pilares</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {VALUES.map((val) => (
              <div
                key={val.title}
                className="group bg-zinc-900/40 border border-white/[0.06] rounded-2xl p-6 hover:border-white/[0.14] hover:bg-zinc-900/60 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.06] flex items-center justify-center mb-4 group-hover:bg-white/[0.08] transition-colors">
                  <val.icon size={18} className="text-zinc-400" />
                </div>
                <h3 className="text-base font-semibold text-[#f4f4f4] mb-2">{val.title}</h3>
                <p className="text-sm text-zinc-500 leading-relaxed">{val.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── HOW WE WORK ── */}
        <section className="px-4 pb-28 max-w-[95%] mx-auto w-full">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-light text-[#f4f4f4]">Así funciona tu compra</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {HOW_WE_WORK.map((item) => (
              <div
                key={item.step}
                className="relative bg-zinc-900/40 border border-white/[0.06] rounded-2xl p-6 hover:border-white/[0.12] transition-colors duration-300"
              >
                <span className="text-5xl font-bold text-white/[0.04] leading-none block mb-4 select-none">
                  {item.step}
                </span>
                <h3 className="text-sm font-semibold text-[#f4f4f4] mb-2">{item.title}</h3>
                <p className="text-xs text-zinc-500 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── TEAM ── */}
        <section className="px-4 pb-28 max-w-[95%] mx-auto w-full">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-light text-[#f4f4f4]">El equipo ONIX</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {TEAM.map((member) => (
              <div
                key={member.name}
                className="bg-zinc-900/40 border border-white/[0.06] rounded-2xl p-6 text-center hover:border-white/[0.12] hover:bg-zinc-900/60 transition-all duration-300"
              >
                <div className="w-16 h-16 rounded-full bg-white/[0.04] border border-white/[0.06] flex items-center justify-center mx-auto mb-4 text-zinc-400">
                  <member.icon size={24} />
                </div>
                <p className="text-base font-semibold text-[#f4f4f4] mb-0.5">{member.name}</p>
                <p className="text-[11px] font-medium uppercase tracking-widest text-zinc-600 mb-3">
                  {member.role}
                </p>
                <p className="text-xs text-zinc-500 leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── DIGITAL COVERAGE ── */}
        <section className="px-4 pb-28 max-w-[95%] mx-auto w-full">
          <div className="bg-zinc-900/40 border border-white/[0.06] rounded-3xl p-8 sm:p-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-3xl font-light text-[#f4f4f4] mb-4">
                  Cobertura digital sin fronteras
                </h2>
                <div className="space-y-4">
                  {[
                    { icon: Wallet, title: 'Venezuela y Colombia', detail: 'Pagos en moneda local con Pago Móvil y transferencia' },
                    { icon: Globe, title: 'Internacional', detail: 'Pagos con Zelle o Binance Pay / USDT y entrega global por correo' },
                  ].map((loc) => (
                    <div key={loc.title} className="flex items-start gap-3">
                      <loc.icon size={20} className="text-zinc-400 mt-0.5 shrink-0" />
                      <div>
                        <p className="text-sm font-semibold text-[#f4f4f4]">{loc.title}</p>
                        <p className="text-xs text-zinc-500">{loc.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <a
                  href="https://wa.me/573001234567?text=Hola%2C%20quiero%20informaci%C3%B3n%20sobre%20las%20tarjetas%20de%20regalo%20digitales"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <motion.div
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="rounded-3xl p-6 border border-emerald-500/20 bg-emerald-500/[0.05] hover:bg-emerald-500/[0.08] hover:border-emerald-500/30 transition-all duration-300 cursor-pointer"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 rounded-xl bg-emerald-500/20 flex items-center justify-center">
                        <MessageSquare size={16} className="text-emerald-400" />
                      </div>
                      <span className="text-sm font-semibold text-emerald-400">
                        Escríbenos por WhatsApp
                      </span>
                    </div>
                    <p className="text-xs text-zinc-500">
                      ¿Dudas con la región de tu cuenta? Te asesoramos al instante antes de comprar.
                    </p>
                  </motion.div>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="px-4 pb-32 max-w-[95%] mx-auto w-full text-center">
          <div className="relative bg-zinc-900/60 border border-white/[0.08] rounded-3xl p-10 sm:p-14 overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[150px] bg-white/[0.04] blur-[80px] pointer-events-none rounded-full" />
            <div className="relative">
              <div className="mx-auto w-16 h-16 rounded-full bg-white/[0.04] border border-white/[0.06] flex items-center justify-center mb-6 text-zinc-400">
                <Rocket size={32} />
              </div>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#f4f4f4] mb-3">
                ¿Listo para recargar o regalar?
              </h2>
              <p className="text-zinc-400 text-sm sm:text-base mb-8 max-w-md mx-auto">
                Explora todas nuestras tarjetas digitales y recibe tu código en minutos.
              </p>
              <div className="flex items-center justify-center gap-3 flex-wrap">
                <Link href="/catalogo">
                  <motion.span
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-black font-semibold text-sm hover:bg-zinc-100 transition-colors shadow-lg cursor-pointer"
                  >
                    Ver tarjetas
                    <ArrowRight size={16} />
                  </motion.span>
                </Link>
                <Link href="/contacto">
                  <motion.span
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/[0.06] border border-white/[0.1] text-zinc-300 font-semibold text-sm hover:text-white hover:bg-white/[0.1] transition-all cursor-pointer"
                  >
                    Contáctanos
                  </motion.span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
}
