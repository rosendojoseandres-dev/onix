'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, Trash2, ShoppingBag, Gift, MessageCircle, Check } from 'lucide-react';
import Link from 'next/link';
import { useCart, MAX_QUANTITY, type CartItem } from '@/store/cart-context';
import { formatPrice, getCategoryLabel, getDiscountPercent, roundCurrency } from '@/data/giftCards';
import { buildWhatsAppOrderUrl } from '@/lib/whatsapp';
import GiftCardVisual from './GiftCardVisual';

const EASE_SMOOTH: [number, number, number, number] = [0.22, 1, 0.36, 1];

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.24, ease: EASE_SMOOTH } },
  exit: { opacity: 0, transition: { duration: 0.2, ease: EASE_SMOOTH } },
};

const panelVariants = {
  hidden: { x: '100%' },
  visible: {
    x: 0,
    transition: { duration: 0.3, ease: EASE_SMOOTH },
  },
  exit: {
    x: '100%',
    transition: { duration: 0.24, ease: EASE_SMOOTH },
  },
};

function QuantityControl({
  quantity,
  onUpdate,
}: {
  quantity: number;
  onUpdate: (newQuantity: number) => void;
}) {
  return (
    <div className="flex items-center gap-0 rounded-xl bg-zinc-800/60 border border-white/[0.05] overflow-hidden">
      <button
        onClick={() => onUpdate(quantity - 1)}
        className="w-8 h-8 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/[0.06] transition-colors"
        aria-label="Disminuir cantidad"
      >
        <Minus size={14} />
      </button>
      <span className="w-8 h-8 flex items-center justify-center text-sm font-semibold text-white tabular-nums">
        {quantity}
      </span>
      <button
        onClick={() => onUpdate(quantity + 1)}
        disabled={quantity >= MAX_QUANTITY}
        className="w-8 h-8 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/[0.06] transition-colors disabled:opacity-40 disabled:hover:bg-transparent"
        aria-label="Aumentar cantidad"
      >
        <Plus size={14} />
      </button>
    </div>
  );
}

function CartItemRow({
  item,
  onUpdateQuantity,
  onRemove,
}: {
  item: CartItem;
  onUpdateQuantity: (lineId: string, quantity: number) => void;
  onRemove: (lineId: string) => void;
}) {
  const discountPercent = getDiscountPercent(item.amount);
  const lineTotal = roundCurrency(item.unitPrice * item.quantity);
  const faceTotal = roundCurrency(item.amount * item.quantity);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.2, ease: EASE_SMOOTH }}
      className="flex gap-3 sm:gap-4 p-3 sm:p-4 rounded-2xl bg-zinc-900/55 border border-white/[0.05] hover:border-white/[0.1] transition-colors duration-200"
    >
      <div className="w-24 sm:w-28 shrink-0 self-start">
        <GiftCardVisual card={item.card} size="xs" />
      </div>

      <div className="flex-1 min-w-0 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-1.5 pr-1">
            <h4 className="text-sm font-semibold text-[#f4f4f4] truncate">
              {item.card.name} · {formatPrice(item.amount)}
            </h4>
            {discountPercent > 0 && (
              <span className="shrink-0 text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 tabular-nums">
                -{discountPercent}%
              </span>
            )}
          </div>
          <p className="text-xs text-zinc-500 mt-0.5">
            {getCategoryLabel(item.card.category)} · {item.card.region}
          </p>
          <div className="flex items-baseline gap-2 mt-1.5 tabular-nums">
            <span className="text-sm font-bold text-white">{formatPrice(lineTotal)}</span>
            {faceTotal > lineTotal && (
              <span className="text-xs text-zinc-500 line-through">{formatPrice(faceTotal)}</span>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between mt-2 sm:mt-3">
          <QuantityControl
            quantity={item.quantity}
            onUpdate={(qty) => onUpdateQuantity(item.lineId, qty)}
          />
          <button
            onClick={() => onRemove(item.lineId)}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-zinc-600 hover:text-red-400 hover:bg-red-500/10 transition-colors duration-150"
            aria-label={`Eliminar ${item.card.name}`}
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

function EmptyCart({ onClose }: { onClose: () => void }) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
      <div className="relative mb-6">
        <div className="w-20 h-20 rounded-full bg-zinc-900/70 border border-white/[0.06] flex items-center justify-center">
          <ShoppingBag size={30} className="text-zinc-500" />
        </div>
      </div>

      <h3 className="text-lg font-semibold text-[#f4f4f4] mb-2">
        Tu bolsa está vacía
      </h3>
      <p className="text-zinc-500 text-sm mb-8 max-w-[220px]">
        Explora nuestras tarjetas de regalo y agrega las que más te gusten
      </p>

      <button
        type="button"
        onClick={onClose}
        className="h-9 px-4 rounded-full bg-white/[0.06] border border-white/[0.08] text-xs font-semibold text-zinc-300 hover:text-white hover:bg-white/[0.1] active:scale-[0.98] transition-all duration-200 flex items-center gap-1.5"
      >
        <Gift size={14} />
        Explorar tarjetas
      </button>
    </div>
  );
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const {
    items,
    totalItems,
    totalPrice,
    totalFaceValue,
    totalSavings,
    acceptedTerms,
    setAcceptedTerms,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();
  const [showTermsAlert, setShowTermsAlert] = useState(false);

  const toggleTerms = () => {
    const next = !acceptedTerms;
    setAcceptedTerms(next);
    if (next) setShowTermsAlert(false);
  };

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const whatsappUrl = buildWhatsAppOrderUrl(items, totalPrice);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={onClose}
            className="fixed inset-0 z-[80] bg-black/65"
          />

          <motion.div
            variants={panelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed top-0 right-0 bottom-0 z-[90] w-full sm:w-[420px] md:w-[460px] bg-zinc-950 border-l border-white/[0.07] flex flex-col will-change-transform"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 sm:px-6 py-5 border-b border-white/[0.06] shrink-0">
              <div className="flex items-center gap-3">
                <h2 className="text-lg font-semibold text-[#f4f4f4]">Tu bolsa</h2>
                {totalItems > 0 && (
                  <span className="text-[11px] font-bold bg-white/10 text-white border border-white/10 px-2.5 py-0.5 rounded-full tabular-nums">
                    {totalItems} {totalItems === 1 ? 'tarjeta' : 'tarjetas'}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                {items.length > 0 && (
                  <button
                    onClick={clearCart}
                    className="text-xs text-zinc-500 hover:text-red-400 transition-colors px-2 py-1"
                  >
                    Vaciar
                  </button>
                )}
                <button
                  onClick={onClose}
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/[0.04] border border-white/[0.06] flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/[0.08] transition-colors"
                  aria-label="Cerrar bolsa"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Items list */}
            {items.length === 0 ? (
              <EmptyCart onClose={onClose} />
            ) : (
              <div className="flex-1 overflow-y-auto px-4 sm:px-5 py-4 space-y-3 scrollbar-thin">
                <AnimatePresence initial={false}>
                  {items.map((item) => (
                    <CartItemRow
                      key={item.lineId}
                      item={item}
                      onUpdateQuantity={updateQuantity}
                      onRemove={removeItem}
                    />
                  ))}
                </AnimatePresence>
              </div>
            )}

            {/* Footer with total, legal acceptance, and WhatsApp CTA */}
            {items.length > 0 && (
              <div className="shrink-0 border-t border-white/[0.06] px-5 sm:px-6 py-4 sm:py-5 space-y-3.5">
                <div className="space-y-1.5">
                  {totalSavings > 0 && (
                    <>
                      <div className="flex items-center justify-between text-xs sm:text-sm">
                        <span className="text-zinc-500">Valor en tarjetas</span>
                        <span className="text-zinc-400 tabular-nums">{formatPrice(totalFaceValue)}</span>
                      </div>
                      <div className="flex items-center justify-between text-xs sm:text-sm">
                        <span className="text-zinc-500">Descuento aplicado</span>
                        <span className="text-emerald-400 font-medium tabular-nums">
                          -{formatPrice(totalSavings)}
                        </span>
                      </div>
                    </>
                  )}
                  <div className="flex items-center justify-between text-xs sm:text-sm">
                    <span className="text-zinc-500">Entrega digital</span>
                    <span className="text-zinc-300 text-xs font-medium">Gratis · Inmediata</span>
                  </div>
                  <div className="h-px bg-white/[0.06] my-1" />
                  <div className="flex items-center justify-between">
                    <span className="text-base font-semibold text-[#f4f4f4]">Total a pagar</span>
                    <span className="text-xl font-bold text-white tabular-nums">
                      {formatPrice(totalPrice)}
                    </span>
                  </div>
                </div>

                {/* Mandatory Terms & Privacy Acceptance */}
                <div
                  className={`rounded-xl border px-3.5 py-2.5 transition-colors duration-200 ${
                    showTermsAlert && !acceptedTerms
                      ? 'bg-amber-500/[0.06] border-amber-400/40'
                      : acceptedTerms
                        ? 'bg-white/[0.04] border-white/15'
                        : 'bg-white/[0.02] border-white/[0.07] hover:border-white/[0.14]'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={acceptedTerms}
                      aria-label="Aceptar términos de servicio y política de privacidad"
                      onClick={toggleTerms}
                      className={`mt-0.5 w-[18px] h-[18px] rounded-[6px] border flex items-center justify-center shrink-0 transition-all duration-150 cursor-pointer ${
                        acceptedTerms
                          ? 'bg-white border-white text-black shadow-sm'
                          : showTermsAlert
                            ? 'border-amber-400/70 bg-black/40 hover:border-amber-300'
                            : 'border-white/25 bg-black/40 hover:border-white/50'
                      }`}
                    >
                      {acceptedTerms && <Check size={12} strokeWidth={3} />}
                    </button>

                    <p
                      onClick={toggleTerms}
                      className="text-[11.5px] sm:text-xs text-zinc-400 leading-relaxed select-none cursor-pointer"
                    >
                      He leído y acepto los{' '}
                      <Link
                        href="/legal?seccion=terminos"
                        onClick={(e) => {
                          e.stopPropagation();
                          onClose();
                        }}
                        className="text-zinc-200 font-medium underline decoration-white/25 underline-offset-2 hover:text-white hover:decoration-white transition-colors"
                      >
                        Términos de servicio
                      </Link>{' '}
                      y la{' '}
                      <Link
                        href="/legal?seccion=privacidad"
                        onClick={(e) => {
                          e.stopPropagation();
                          onClose();
                        }}
                        className="text-zinc-200 font-medium underline decoration-white/25 underline-offset-2 hover:text-white hover:decoration-white transition-colors"
                      >
                        Política de privacidad
                      </Link>
                      .
                    </p>
                  </div>

                  {showTermsAlert && !acceptedTerms && (
                    <p className="text-[11px] text-amber-300/95 font-medium mt-2 pl-7">
                      Marca la casilla para continuar con tu pedido por WhatsApp.
                    </p>
                  )}
                </div>

                {acceptedTerms ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full h-10 sm:h-11 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] active:scale-[0.99] text-black font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition-all duration-200"
                  >
                    <MessageCircle size={16} className="fill-black/10" />
                    Pagar vía WhatsApp
                  </a>
                ) : (
                  <button
                    type="button"
                    aria-disabled="true"
                    onClick={() => setShowTermsAlert(true)}
                    className="w-full h-10 sm:h-11 rounded-xl bg-zinc-900 border border-white/[0.08] text-zinc-500 hover:text-zinc-400 hover:border-white/15 font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all duration-200 cursor-not-allowed"
                  >
                    <MessageCircle size={16} />
                    Pagar vía WhatsApp
                  </button>
                )}

                <p className="text-[11px] text-zinc-500 text-center leading-relaxed">
                  Se abrirá WhatsApp con el detalle de tus tarjetas, descuentos y total para finalizar el pago al instante.
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
