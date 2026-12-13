'use client';

import { useState } from 'react';
import { useParams, notFound, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Minus,
  Plus,
  ArrowLeft,
  CheckCircle2,
  XCircle,
  Clock,
  ShieldCheck,
  Mail,
  Gift,
  User,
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
import { useCart, MAX_QUANTITY, type GiftRecipient } from '@/store/cart-context';
import {
  GIFT_CARDS,
  getGiftCardById,
  getCategoryLabel,
  getUnitPrice,
  formatPrice,
} from '@/data/giftCards';

type DeliveryMode = 'self' | 'gift';

const MESSAGE_LIMIT = 150;

const inputClass =
  'w-full bg-black/40 border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-white/25 focus:bg-black/50 transition-all duration-200';

function InfoAccordion({ title, children, defaultOpen = false }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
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
  const router = useRouter();

  const [amount, setAmount] = useState<number>(() =>
    card ? card.denominations[Math.min(1, card.denominations.length - 1)] : 0
  );
  const [quantity, setQuantity] = useState(1);
  const [mode, setMode] = useState<DeliveryMode>('self');
  const [recipient, setRecipient] = useState<GiftRecipient>({ name: '', email: '', message: '' });

  if (!card) {
    notFound();
  }

  const isGiftValid = recipient.name.trim().length > 1 && /\S+@\S+\.\S+/.test(recipient.email);
  const canAdd = card.inStock && (mode === 'self' || isGiftValid);
  const unitPrice = getUnitPrice(amount);
  const related = GIFT_CARDS.filter((g) => g.category === card.category && g.id !== card.id).slice(0, 4);

  const handleAdd = () => {
    if (!canAdd) return;
    addItem({
      card,
      amount,
      quantity,
      recipient:
        mode === 'gift'
          ? { name: recipient.name.trim(), email: recipient.email.trim(), message: recipient.message?.trim() || undefined }
          : undefined,
    });
  };

  const handleBuyNow = () => {
    if (!canAdd) return;
    handleAdd();
    router.push('/checkout');
  };

  return (
    <>
      <ScrollBackground />

      <main className="min-h-screen flex flex-col relative overflow-x-hidden">
        <Navbar />

        <section className="flex-1 pt-32 pb-16 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto w-full relative z-10">
          <Link href="/catalogo" className="inline-flex items-center gap-2 text-zinc-400 hover:text-white transition-colors mb-8 group">
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            <span>Volver a tarjetas</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
            {/* Left: Card artwork */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:sticky lg:top-28 self-start"
            >
              <div className="relative rounded-3xl bg-zinc-900/40 border border-white/10 p-6 sm:p-12 overflow-hidden">
                {/* Brand glow */}
                <div
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2/3 h-2/3 rounded-full blur-[100px] opacity-30 pointer-events-none"
                  style={{ background: card.theme.accent }}
                />
                {/* Rotating ring */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] aspect-square rounded-full border border-dashed border-white/[0.07] pointer-events-none"
                />

                <motion.div
                  animate={{ y: [-6, 6, -6], rotate: [-1.5, 1.5, -1.5] }}
                  transition={{ repeat: Infinity, duration: 7, ease: 'easeInOut' }}
                  className="relative group"
                >
                  <GiftCardVisual card={card} amount={amount} size="lg" shine />
                </motion.div>
              </div>

              <div className="grid grid-cols-3 gap-3 mt-4">
                {[
                  { icon: Clock, label: 'Entrega inmediata' },
                  { icon: ShieldCheck, label: 'Código original' },
                  { icon: Mail, label: 'Correo y WhatsApp' },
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
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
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

              {/* Amount */}
              <div className="mb-8">
                <h3 className="text-sm font-medium text-zinc-400 mb-3">Elige el monto</h3>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 sm:gap-3">
                  {card.denominations.map((value) => (
                    <button
                      key={value}
                      onClick={() => setAmount(value)}
                      disabled={!card.inStock}
                      className={`py-3 rounded-xl text-base font-semibold tabular-nums border transition-all disabled:opacity-40 disabled:cursor-not-allowed ${
                        amount === value
                          ? 'bg-white text-black border-white shadow-lg'
                          : 'bg-zinc-900 text-zinc-300 border-white/10 hover:border-white/30 hover:text-white'
                      }`}
                    >
                      {formatPrice(value)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Delivery mode */}
              <div className="mb-8">
                <h3 className="text-sm font-medium text-zinc-400 mb-3">¿Para quién es?</h3>
                <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-zinc-900 border border-white/10">
                  {[
                    { value: 'self' as const, label: 'Para mí', icon: User },
                    { value: 'gift' as const, label: 'Para regalar', icon: Gift },
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => setMode(opt.value)}
                      className={`relative flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold transition-colors ${
                        mode === opt.value ? 'text-black' : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      {mode === opt.value && (
                        <motion.span
                          layoutId="delivery-mode"
                          className="absolute inset-0 rounded-xl bg-white"
                          transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        />
                      )}
                      <opt.icon size={16} className="relative" />
                      <span className="relative">{opt.label}</span>
                    </button>
                  ))}
                </div>

                <AnimatePresence initial={false} mode="wait">
                  {mode === 'self' ? (
                    <motion.p
                      key="self"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      className="text-xs text-zinc-500 mt-3"
                    >
                      Recibirás el código en el correo y WhatsApp que indiques al pagar.
                    </motion.p>
                  ) : (
                    <motion.div
                      key="gift"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="space-y-3 pt-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <input
                            type="text"
                            placeholder="Nombre de quien recibe *"
                            value={recipient.name}
                            onChange={(e) => setRecipient((r) => ({ ...r, name: e.target.value }))}
                            className={inputClass}
                          />
                          <input
                            type="email"
                            placeholder="Correo de quien recibe *"
                            value={recipient.email}
                            onChange={(e) => setRecipient((r) => ({ ...r, email: e.target.value }))}
                            className={inputClass}
                          />
                        </div>
                        <div className="relative">
                          <textarea
                            rows={3}
                            maxLength={MESSAGE_LIMIT}
                            placeholder="Mensaje personalizado (opcional)"
                            value={recipient.message}
                            onChange={(e) => setRecipient((r) => ({ ...r, message: e.target.value }))}
                            className={`${inputClass} resize-none`}
                          />
                          <span className="absolute bottom-3 right-3 text-[10px] text-zinc-600 tabular-nums">
                            {recipient.message?.length ?? 0}/{MESSAGE_LIMIT}
                          </span>
                        </div>
                        <p className="text-xs text-zinc-500">
                          Enviaremos la tarjeta con tu mensaje directamente a su correo.
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Total */}
              <div className="flex items-end justify-between mb-4">
                <div>
                  <p className="text-xs text-zinc-500 mb-1">Total a pagar</p>
                  <motion.p
                    key={unitPrice * quantity}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-3xl font-bold text-white tabular-nums"
                  >
                    {formatPrice(unitPrice * quantity)}
                  </motion.p>
                </div>
                <p className="text-xs text-zinc-500 text-right">
                  {quantity} × tarjeta de {formatPrice(amount)}
                </p>
              </div>

              {/* Actions */}
              <div className="flex flex-row gap-3 sm:gap-4">
                <div className="flex items-center justify-between bg-zinc-900 border border-white/10 rounded-2xl px-2 w-[110px] sm:w-36 h-[60px] sm:h-14 shrink-0">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    disabled={quantity <= 1 || !card.inStock}
                    className="w-10 h-10 flex items-center justify-center text-zinc-400 hover:text-white disabled:opacity-50 disabled:hover:text-zinc-400 transition-colors"
                    aria-label="Disminuir cantidad"
                  >
                    <Minus size={18} />
                  </button>
                  <span className="text-lg font-medium text-white w-6 text-center tabular-nums">{quantity}</span>
                  <button
                    onClick={() => setQuantity((q) => Math.min(MAX_QUANTITY, q + 1))}
                    disabled={!card.inStock || quantity >= MAX_QUANTITY}
                    className="w-10 h-10 flex items-center justify-center text-zinc-400 hover:text-white disabled:opacity-50 disabled:hover:text-zinc-400 transition-colors"
                    aria-label="Aumentar cantidad"
                  >
                    <Plus size={18} />
                  </button>
                </div>

                <AddToBagButton
                  size="lg"
                  className="flex-1"
                  label="Agregar a la bolsa"
                  disabledLabel={card.inStock ? 'Agregar a la bolsa' : 'Agotado'}
                  disabled={!canAdd}
                  onAdd={handleAdd}
                />
              </div>

              <button
                onClick={handleBuyNow}
                disabled={!canAdd}
                className="mt-3 w-full h-12 rounded-2xl border border-white/15 text-white font-semibold flex items-center justify-center gap-2 hover:bg-white/[0.06] transition-colors disabled:opacity-40 disabled:cursor-not-allowed group"
              >
                Comprar ahora
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>

              {mode === 'gift' && !isGiftValid && card.inStock && (
                <p className="text-xs text-amber-400/80 mt-3">
                  Completa el nombre y correo de quien recibe para continuar.
                </p>
              )}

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
                <InfoAccordion title="Entrega digital">
                  Una vez verificado tu pago, enviamos el código por correo electrónico y WhatsApp. La mayoría de los
                  pedidos se entregan en minutos dentro de nuestro horario de atención. No hay envío físico.
                </InfoAccordion>
                <InfoAccordion title="Condiciones">
                  Esta tarjeta solo puede canjearse en cuentas de la región <strong className="text-zinc-200">{card.region}</strong>.
                  Por tratarse de un producto digital, no se aceptan devoluciones una vez entregado el código. Verifica
                  la región de tu cuenta antes de comprar.
                </InfoAccordion>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Related */}
        {related.length > 0 && (
          <section className="px-4 sm:px-6 md:px-12 pb-24 max-w-7xl mx-auto w-full relative z-10">
            <div className="flex items-end justify-between mb-8">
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
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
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
