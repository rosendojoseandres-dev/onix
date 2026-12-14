'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  MessageCircle,
  Clock,
  ArrowUpRight,
  ChevronDown,
  Send,
  CheckCircle2,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollBackground from '@/components/ScrollBackground';
import {
  CONTACT_EMAIL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  WHATSAPP_DISPLAY,
  buildWhatsAppChatUrl,
} from '@/lib/whatsapp';

const InstagramIcon = ({ size }: { size: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const TOPICS = [
  'Compra y métodos de pago',
  'Región de mi cuenta',
  'Ayuda para canjear un código',
  'Otra consulta',
];

const CHANNELS = [
  {
    title: 'WhatsApp directo',
    value: WHATSAPP_DISPLAY,
    detail: 'Pedidos, pagos en tu moneda y entrega inmediata de códigos.',
    href: buildWhatsAppChatUrl('Hola ONIX, tengo una consulta sobre sus tarjetas de regalo.'),
    icon: MessageCircle,
    external: true,
  },
  {
    title: 'Instagram',
    value: INSTAGRAM_HANDLE,
    detail: 'Novedades, promociones y atención por mensaje directo.',
    href: INSTAGRAM_URL,
    icon: InstagramIcon,
    external: true,
  },
  {
    title: 'Correo electrónico',
    value: CONTACT_EMAIL,
    detail: 'Lunes a sábado · 8:00 a. m. – 8:00 p. m. (COT / VET)',
    href: `mailto:${CONTACT_EMAIL}`,
    icon: Mail,
    external: false,
  },
];

const FAQS = [
  {
    question: '¿Cuánto tarda en llegar mi tarjeta de regalo?',
    answer:
      'Una vez confirmado tu pago por WhatsApp, enviamos tu código PIN digital en pocos minutos dentro de nuestro horario de atención.',
  },
  {
    question: '¿Qué métodos de pago aceptan?',
    answer:
      'Aceptamos Pago Móvil, transferencia bancaria en Venezuela y Colombia, Zelle y Binance Pay / USDT.',
  },
  {
    question: '¿Cómo funciona la compra sin checkout?',
    answer:
      'Eliges tus tarjetas y denominaciones en la web, las agregas a tu bolsa y pulsas «Pagar vía WhatsApp». Se abre un chat con el resumen exacto de tu pedido para atenderte al instante sin llenar formularios.',
  },
  {
    question: '¿Cómo sé qué región elegir para mi cuenta?',
    answer:
      'Cada tarjeta indica su región (por ejemplo, Estados Unidos o Global). Si no estás seguro de la región configurada en tu cuenta, escríbenos antes de pagar y te ayudamos a verificarla en segundos.',
  },
  {
    question: '¿Puedo comprar una tarjeta para regalarla a otra persona?',
    answer:
      'Sí. Recibirás el código PIN original listo para compartirlo con quien quieras en cualquier parte del mundo.',
  },
];

const inputClass =
  'w-full bg-white/[0.025] border border-white/[0.08] rounded-2xl px-4 py-3.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-white/25 focus:bg-white/[0.04] transition-all duration-200';

function FaqItem({
  question,
  answer,
  isOpen,
  onToggle,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b border-white/[0.06] last:border-b-0">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full py-5 flex items-center justify-between gap-4 text-left"
      >
        <span className="text-sm sm:text-base font-medium text-[#f4f4f4]">{question}</span>
        <ChevronDown
          size={17}
          className={`text-zinc-500 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-white' : ''}`}
        />
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-sm text-zinc-400 leading-relaxed">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ContactPage() {
  const [topic, setTopic] = useState(TOPICS[0]);
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [sentInline, setSentInline] = useState(false);

  const canSend = name.trim().length > 0 && message.trim().length > 0;

  const buildCustomWhatsAppUrl = () => {
    const lines = [
      `Hola ONIX, soy ${name.trim()}.`,
      `Motivo: ${topic}`,
      contact.trim() ? `Contacto: ${contact.trim()}` : null,
      '',
      message.trim(),
    ].filter((line): line is string => line !== null);

    return buildWhatsAppChatUrl(lines.join('\n'));
  };

  const handleInlineSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSend) return;
    setSentInline(true);
  };

  const resetForm = () => {
    setSentInline(false);
    setName('');
    setContact('');
    setMessage('');
    setTopic(TOPICS[0]);
  };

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
                Atención directa,
                <br />
                <span className="text-zinc-500">en tiempo real.</span>
              </h1>
              <p className="text-zinc-400 text-base sm:text-lg md:text-xl leading-relaxed max-w-2xl">
                Resolvemos tus dudas sobre regiones, métodos de pago o canje de tarjetas en minutos. Elige un canal directo o envíanos tu consulta.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Direct Channel Cards */}
        <section className="px-4 pb-6 max-w-[95%] mx-auto w-full">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {CHANNELS.map((channel, i) => (
              <motion.a
                key={channel.title}
                href={channel.href}
                target={channel.external ? '_blank' : undefined}
                rel={channel.external ? 'noopener noreferrer' : undefined}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="group relative rounded-[2rem] bg-zinc-950/85 border border-white/[0.07] hover:border-white/20 md:hover:-translate-y-0.5 p-6 sm:p-8 transition-[transform,border-color] duration-200 flex flex-col justify-between"
              >
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div className="w-11 h-11 rounded-2xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center group-hover:bg-white group-hover:text-black text-zinc-200 transition-colors">
                    <channel.icon size={19} />
                  </div>
                  <ArrowUpRight
                    size={18}
                    className="text-zinc-600 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                  />
                </div>

                <div>
                  <h2 className="text-base font-medium text-zinc-400 mb-1">{channel.title}</h2>
                  <p className="text-lg sm:text-xl font-semibold text-[#f4f4f4] mb-2">{channel.value}</p>
                  <p className="text-xs text-zinc-500 leading-relaxed">{channel.detail}</p>
                </div>
              </motion.a>
            ))}
          </div>
        </section>

        {/* Main Split Container: Message Composer + FAQ */}
        <section className="flex-1 px-4 pt-2 pb-28 max-w-[95%] mx-auto w-full">
          <div className="relative rounded-[2rem] sm:rounded-[2.5rem] bg-zinc-950/85 border border-white/[0.07] p-6 sm:p-10 lg:p-14 overflow-hidden">
            <div
              className="absolute -top-36 left-1/3 w-[34rem] h-[34rem] pointer-events-none"
              style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.045) 0%, transparent 68%)' }}
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
              {/* Left: Modern Message Composer (7 cols) */}
              <div className="lg:col-span-7">
                <AnimatePresence mode="wait">
                  {sentInline ? (
                    <motion.div
                      key="sent"
                      initial={{ opacity: 0, scale: 0.97 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="h-full min-h-[360px] flex flex-col items-start justify-center py-8"
                    >
                      <div className="w-14 h-14 rounded-2xl bg-white/[0.06] border border-white/15 flex items-center justify-center mb-6">
                        <CheckCircle2 size={26} className="text-white" />
                      </div>
                      <h2 className="text-2xl sm:text-3xl font-semibold text-[#f4f4f4] mb-2">
                        Consulta registrada
                      </h2>
                      <p className="text-zinc-400 text-sm sm:text-base max-w-md leading-relaxed mb-8">
                        Recibimos tu mensaje. Si deseas atención inmediata en este momento, también puedes enviarlo directamente a nuestro chat de WhatsApp.
                      </p>
                      <div className="flex flex-wrap gap-2.5">
                        <a
                          href={buildCustomWhatsAppUrl()}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black text-xs sm:text-sm font-semibold hover:bg-zinc-200 transition-colors"
                        >
                          <MessageCircle size={15} />
                          Abrir en WhatsApp
                        </a>
                        <button
                          type="button"
                          onClick={resetForm}
                          className="px-5 py-2.5 rounded-full bg-white/[0.05] border border-white/10 text-xs sm:text-sm font-medium text-zinc-300 hover:text-white hover:bg-white/[0.09] transition-colors"
                        >
                          Escribir otro mensaje
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      onSubmit={handleInlineSubmit}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-6"
                    >
                      <div>
                        <h2 className="text-2xl sm:text-3xl font-semibold text-[#f4f4f4] tracking-tight mb-2">
                          Envíanos tu consulta
                        </h2>
                        <p className="text-sm text-zinc-500">
                          Selecciona el motivo y continúa por WhatsApp para respuesta inmediata o déjanos tu mensaje.
                        </p>
                      </div>

                      {/* Topic Pills */}
                      <div>
                        <label className="text-xs font-medium text-zinc-400 block mb-2.5">
                          ¿Sobre qué necesitas ayuda?
                        </label>
                        <div className="flex flex-wrap gap-2">
                          {TOPICS.map((item) => {
                            const active = topic === item;
                            return (
                                <button
                                key={item}
                                type="button"
                                onClick={() => setTopic(item)}
                                className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                                  active
                                    ? 'bg-white text-black border-white'
                                    : 'bg-white/[0.03] text-zinc-400 border-white/[0.08] hover:text-white hover:border-white/20'
                                }`}
                              >
                                {item}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label htmlFor="name" className="text-xs font-medium text-zinc-400 block">
                            Tu nombre *
                          </label>
                          <input
                            id="name"
                            type="text"
                            required
                            placeholder="Ej. Andrés"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className={inputClass}
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label htmlFor="contact" className="text-xs font-medium text-zinc-400 block">
                            Correo o WhatsApp (opcional)
                          </label>
                          <input
                            id="contact"
                            type="text"
                            placeholder="correo@ejemplo.com o +58..."
                            value={contact}
                            onChange={(e) => setContact(e.target.value)}
                            className={inputClass}
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="message" className="text-xs font-medium text-zinc-400 block">
                          Mensaje *
                        </label>
                        <textarea
                          id="message"
                          required
                          rows={4}
                          placeholder="Cuéntanos qué tarjeta buscas o en qué podemos ayudarte..."
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          className={`${inputClass} resize-none`}
                        />
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
                        <a
                          href={canSend ? buildCustomWhatsAppUrl() : undefined}
                          target={canSend ? '_blank' : undefined}
                          rel={canSend ? 'noopener noreferrer' : undefined}
                          aria-disabled={!canSend}
                          onClick={(e) => {
                            if (!canSend) e.preventDefault();
                          }}
                          className={`inline-flex items-center justify-center gap-2 h-10 px-5 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                            canSend
                              ? 'bg-white text-black hover:bg-zinc-200 shadow-md cursor-pointer'
                              : 'bg-white/10 text-zinc-500 cursor-not-allowed'
                          }`}
                        >
                          <MessageCircle size={15} />
                          Continuar en WhatsApp
                        </a>

                        <button
                          type="submit"
                          disabled={!canSend}
                          className={`inline-flex items-center justify-center gap-2 h-10 px-5 rounded-full text-xs sm:text-sm font-semibold border transition-all ${
                            canSend
                              ? 'bg-white/[0.04] border-white/15 text-zinc-200 hover:bg-white/[0.09] hover:text-white'
                              : 'bg-transparent border-white/[0.06] text-zinc-600 cursor-not-allowed'
                          }`}
                        >
                          <Send size={14} />
                          Dejar mensaje aquí
                        </button>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>

              {/* Right: Frequently Asked Questions (5 cols) */}
              <div className="lg:col-span-5 lg:border-l lg:border-white/[0.06] lg:pl-12 flex flex-col justify-between">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-semibold text-[#f4f4f4] tracking-tight mb-2">
                    Preguntas frecuentes
                  </h2>
                  <p className="text-sm text-zinc-500 mb-6">
                    Respuestas rápidas a las dudas más comunes antes de pedir.
                  </p>

                  <div>
                    {FAQS.map((faq, idx) => (
                      <FaqItem
                        key={faq.question}
                        question={faq.question}
                        answer={faq.answer}
                        isOpen={openFaq === idx}
                        onToggle={() => setOpenFaq((prev) => (prev === idx ? null : idx))}
                      />
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-white/[0.06] flex items-center gap-2.5 text-xs text-zinc-500">
                  <Clock size={15} className="text-zinc-400 shrink-0" />
                  <span>Horario de atención en vivo: lunes a sábado de 8:00 a. m. a 8:00 p. m.</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
}
