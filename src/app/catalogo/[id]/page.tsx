'use client';

import { useState } from 'react';
import { useParams, notFound } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Minus,
  Plus,
  ArrowLeft,
  CheckCircle2,
  XCircle,
  Clock,
  ShieldCheck,
  MessageCircle,
  ChevronDown,
  Globe,
  ArrowRight,
} from 'lucide-react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollBackground from '@/components/ScrollBackground';
import GiftCardVisual from '@/components/GiftCardVisual';
import ProductCard from '@/components/ProductCard';
import AddToBagButton from '@/components/AddToBagButton';
import { useAppNavigation } from '@/app/providers';
import { useCart, MAX_QUANTITY } from '@/store/cart-context';
import { buildWhatsAppOrderUrl } from '@/lib/whatsapp';
import {
  GIFT_CARDS,
  getGiftCardById,
  getCategoryLabel,
  getDiscountPercent,
  getUnitPrice,
  roundCurrency,
  formatPrice,
} from '@/data/giftCards';

function InfoAccordion({
  title,
  children,
  defaultOpen = false,
}: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-white/[0.06]">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between py-4 text-left text-sm font-semibold text-white"
        aria-expanded={open}
      >
        {title}
        <ChevronDown size={16} className={`text-zinc-500 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="pb-5 text-sm text-zinc-400 leading-relaxed">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function GiftCardDetailPage() {
  const params = useParams<{ id: string }>();
  const card = getGiftCardById(params?.id ?? '');
  const { addItem } = useCart();
  const { goBack } = useAppNavigation();

  const [amount, setAmount] = useState<number>(() => (card ? card.denominations[0] : 10));
  const [quantity, setQuantity] = useState(1);

  if (!card) {
    notFound();
  }

  const discountPercent = getDiscountPercent(amount);
  const unitPrice = getUnitPrice(amount);
  const faceValueTotal = roundCurrency(amount * quantity);
  const totalPrice = roundCurrency(unitPrice * quantity);
  const savings = roundCurrency(Math.max(0, faceValueTotal - totalPrice));
  const related = GIFT_CARDS.filter((g) => g.category === card.category && g.id !== card.id).slice(0, 4);

  const handleAdd = () => {
    if (!card.inStock) return;
    addItem({ card, amount, quantity });
  };

  const directWhatsAppUrl = buildWhatsAppOrderUrl(
    [{ card, amount, unitPrice, quantity }],
    totalPrice
  );

  return (
    <>
      <ScrollBackground />

      <main className="min-h-screen flex flex-col relative overflow-x-clip">
        <Navbar />

        <section className="flex-1 pt-20 sm:pt-24 md:pt-28 pb-16 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto w-full relative z-10">
          <button
            type="button"
            onClick={() => goBack('/catalogo')}
            className="inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-white transition-colors mb-5 sm:mb-6 group cursor-pointer"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            <span>Volver</span>
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
            {/* Left: Card artwork */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="lg:sticky lg:top-28 self-start"
            >
              <div className="relative rounded-3xl bg-zinc-900/50 border border-white/10 p-6 sm:p-12 overflow-hidden">
                <div
                  className="absolute inset-0 opacity-30 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at 50% 50%, ${card.theme.accent} 0%, transparent 65%)`,
                  }}
                />
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] aspect-square rounded-full border border-dashed border-white/[0.07] pointer-events-none will-change-transform"
                />

                <motion.div
                  animate={{ y: [-4, 4, -4] }}
                  transition={{ repeat: Infinity, duration: 7, ease: 'easeInOut' }}
                  className="relative group will-change-transform"
                >
                  <GiftCardVisual card={card} size="lg" shine />
                </motion.div>
              </div>

              <div className="grid grid-cols-3 gap-3 mt-4">
                {[
                  { icon: Clock, label: 'Entrega inmediata' },
                  { icon: ShieldCheck, label: 'Código original' },
                  { icon: MessageCircle, label: 'Atención en WhatsApp' },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-col items-center gap-2 text-center p-3 rounded-2xl bg-zinc-900/40 border border-white/[0.06]"
                  >
                    <item.icon size={18} className="text-zinc-300" />
                    <span className="text-[11px] sm:text-xs text-zinc-400 leading-tight">{item.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right: Details */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col"
            >
              <div className="mb-6">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#f4f4f4] mb-4">{card.name}</h1>

                <div className="flex flex-wrap items-center gap-2.5">
                  <div
                    className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${
                      card.inStock
                        ? 'bg-white/[0.06] text-zinc-200 border-white/15'
                        : 'bg-red-500/10 text-red-400 border-red-500/20'
                    }`}
                  >
                    {card.inStock ? <CheckCircle2 size={14} className="text-zinc-300" /> : <XCircle size={14} />}
                    {card.inStock ? 'Disponible' : 'Agotado'}
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border border-white/10 bg-white/[0.04] text-zinc-300">
                    {getCategoryLabel(card.category)}
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border border-white/10 bg-white/[0.04] text-zinc-300">
                    <Globe size={13} /> Región: {card.region}
                  </div>
                </div>
              </div>

              <p className="text-zinc-400 leading-relaxed">{card.description}</p>

              <div className="h-px w-full bg-white/10 my-8" />

              <div className="w-full">
                {/* Amount */}
                <div className="mb-6">
                  <h3 className="text-xs sm:text-sm font-medium text-zinc-400 mb-2">Elige el monto</h3>
                  <div className="grid grid-cols-4 gap-2 sm:gap-2.5 pt-2 w-full">
                    {card.denominations.map((value) => {
                      const active = amount === value;
                      const pct = getDiscountPercent(value);
                      const discounted = getUnitPrice(value);
                      return (
                        <button
                          key={value}
                          type="button"
                          onClick={() => setAmount(value)}
                          disabled={!card.inStock}
                          className={`relative py-2 px-1.5 rounded-xl text-center border transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                            active
                              ? 'bg-white text-black border-white shadow-sm'
                              : 'bg-zinc-900/90 text-zinc-200 border-white/10 hover:border-white/25 hover:text-white'
                          }`}
                        >
                          {pct > 0 && (
                            <span
                              className={`absolute -top-2 right-1.5 text-[9px] font-bold px-1.5 py-[2px] rounded-full leading-none tabular-nums ${
                                active
                                  ? 'bg-emerald-500 text-black shadow-sm'
                                  : 'bg-zinc-950 text-emerald-400 border border-emerald-500/35'
                              }`}
                            >
                              -{pct}%
                            </span>
                          )}
                          <span className="block text-sm sm:text-[15px] font-bold tabular-nums leading-none">
                            {formatPrice(value)}
                          </span>
                          <span
                            className={`block text-[10px] font-medium mt-1 tabular-nums leading-none ${
                              active ? 'text-zinc-600' : 'text-zinc-400'
                            }`}
                          >
                            {formatPrice(discounted)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Total */}
                <div className="flex flex-wrap items-end justify-between gap-3 mb-4">
                  <div>
                    <p className="text-xs text-zinc-500 mb-1">Total a pagar</p>
                    <div className="flex items-baseline gap-2 flex-wrap">
                      <motion.p
                        key={totalPrice}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-2xl sm:text-3xl font-bold text-white tabular-nums"
                      >
                        {formatPrice(totalPrice)}
                      </motion.p>
                      {savings > 0 && (
                        <>
                          <span className="text-xs sm:text-sm text-zinc-500 line-through tabular-nums">
                            {formatPrice(faceValueTotal)}
                          </span>
                          <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 tabular-nums">
                            Ahorras {formatPrice(savings)} (-{discountPercent}%)
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                  <p className="text-xs text-zinc-500 tabular-nums">
                    {quantity} × tarjeta de {formatPrice(amount)} ({formatPrice(unitPrice)} c/u)
                  </p>
                </div>

                {/* Actions */}
                <div className="flex flex-row gap-2.5">
                  <div className="flex items-center justify-between bg-zinc-900 border border-white/10 rounded-xl px-1.5 w-24 sm:w-28 h-10 shrink-0">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      disabled={quantity <= 1 || !card.inStock}
                      className="w-8 h-8 flex items-center justify-center text-zinc-400 hover:text-white disabled:opacity-50 disabled:hover:text-zinc-400 transition-colors"
                      aria-label="Disminuir cantidad"
                    >
                      <Minus size={15} />
                    </button>
                    <span className="text-sm font-semibold text-white w-6 text-center tabular-nums">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.min(MAX_QUANTITY, q + 1))}
                      disabled={!card.inStock || quantity >= MAX_QUANTITY}
                      className="w-8 h-8 flex items-center justify-center text-zinc-400 hover:text-white disabled:opacity-50 disabled:hover:text-zinc-400 transition-colors"
                      aria-label="Aumentar cantidad"
                    >
                      <Plus size={15} />
                    </button>
                  </div>

                  <AddToBagButton
                    size="lg"
                    className="flex-1 !h-10"
                    label="Agregar a la bolsa"
                    disabled={!card.inStock}
                    onAdd={handleAdd}
                  />
                </div>

                {card.inStock && (
                  <a
                    href={directWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2.5 w-full h-10 rounded-xl bg-[#25D366]/10 border border-[#25D366]/30 text-[#25D366] text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 hover:bg-[#25D366]/20 transition-colors"
                  >
                    <MessageCircle size={15} />
                    Pagar vía WhatsApp
                  </a>
                )}
              </div>

              {/* Info */}
              <div className="mt-10 border-t border-white/[0.06]">
                <InfoAccordion title="Cómo canjear" defaultOpen>
                  <ol className="space-y-3">
                    {card.redeemSteps.map((step, i) => (
                      <li key={i} className="flex gap-3">
                        <span className="w-6 h-6 rounded-full bg-white/[0.06] border border-white/10 text-white text-xs font-bold flex items-center justify-center shrink-0">
                          {i + 1}
                        </span>
                        <span className="pt-0.5">{step}</span>
                      </li>
                    ))}
                  </ol>
                </InfoAccordion>
                <InfoAccordion title="Cómo comprar">
                  Elige el monto que deseas y pulsa «Pagar vía WhatsApp» (o agrega varias tarjetas a tu bolsa y envíalas juntas). Se abrirá un chat con el resumen de tu pedido para atenderte de inmediato, procesar el pago y entregarte tu código PIN digital.
                </InfoAccordion>
                <InfoAccordion title="Condiciones">
                  Esta tarjeta solo puede canjearse en cuentas de la región <strong className="text-zinc-200">{card.region}</strong>.
                  Por tratarse de un producto digital, no se aceptan devoluciones una vez entregado el código. Verifica
                  la región de tu cuenta antes de comprar. Consulta nuestros{' '}
                  <Link
                    href="/legal?seccion=terminos"
                    className="text-zinc-200 underline decoration-white/25 underline-offset-2 hover:text-white transition-colors"
                  >
                    Términos de servicio
                  </Link>{' '}
                  y{' '}
                  <Link
                    href="/legal?seccion=privacidad"
                    className="text-zinc-200 underline decoration-white/25 underline-offset-2 hover:text-white transition-colors"
                  >
                    Política de privacidad
                  </Link>
                  .
                </InfoAccordion>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Related */}
        {related.length > 0 && (
          <section className="px-2.5 sm:px-6 md:px-12 pb-24 max-w-7xl mx-auto w-full relative z-10">
            <div className="flex items-end justify-between mb-8 px-1.5 sm:px-0">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                Más en {getCategoryLabel(card.category)}
              </h2>
              <Link
                href={`/catalogo?categoria=${card.category}`}
                className="text-sm text-zinc-400 hover:text-white transition-colors flex items-center gap-1"
              >
                Ver todas <ArrowRight size={14} />
              </Link>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
              {related.map((g) => (
                <ProductCard key={g.id} card={g} />
              ))}
            </div>
          </section>
        )}

        <Footer />
      </main>
    </>
  );
}
