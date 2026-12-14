'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, ShoppingBag, Globe } from 'lucide-react';
import { useCart, MAX_QUANTITY } from '@/store/cart-context';
import {
  STANDARD_DENOMINATIONS,
  formatPrice,
  getCategoryLabel,
  getDiscountPercent,
  getUnitPrice,
  roundCurrency,
  type GiftCard,
} from '@/data/giftCards';
import GiftCardVisual from './GiftCardVisual';

const EASE_SMOOTH: [number, number, number, number] = [0.22, 1, 0.36, 1];

function PickerDialogContent({
  card,
  onClose,
  onConfirm,
}: {
  card: GiftCard;
  onClose: () => void;
  onConfirm: (amount: number, quantity: number) => void;
}) {
  const amounts = card.denominations.length > 0 ? card.denominations : STANDARD_DENOMINATIONS;
  const [selectedAmount, setSelectedAmount] = useState<number>(amounts[0]);
  const [quantity, setQuantity] = useState<number>(1);

  const discountPercent = getDiscountPercent(selectedAmount);
  const unitPrice = getUnitPrice(selectedAmount);
  const faceValueTotal = roundCurrency(selectedAmount * quantity);
  const total = roundCurrency(unitPrice * quantity);
  const savings = roundCurrency(Math.max(0, faceValueTotal - total));

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, y: 6 }}
      transition={{ duration: 0.22, ease: EASE_SMOOTH }}
      onClick={(e) => e.stopPropagation()}
      role="dialog"
      aria-modal="true"
      aria-labelledby="amount-modal-title"
      className="relative w-full max-w-md rounded-3xl bg-zinc-950 border border-white/10 p-5 sm:p-7 shadow-[0_30px_90px_rgba(0,0,0,0.85)] overflow-hidden will-change-transform"
    >
      {/* Subtle top brand glow */}
      <div
        className="absolute -top-20 left-1/2 -translate-x-1/2 w-80 h-40 opacity-25 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at center, ${card.theme.accent} 0%, transparent 70%)`,
        }}
      />

      {/* Header */}
      <div className="relative z-10 flex items-center gap-4 pb-5 border-b border-white/[0.07]">
        <div className="w-24 sm:w-28 shrink-0">
          <GiftCardVisual card={card} size="xs" />
        </div>

        <div className="flex-1 min-w-0 pr-2">
          <h3 id="amount-modal-title" className="text-base sm:text-lg font-semibold text-[#f4f4f4] truncate">
            {card.name}
          </h3>
          <p className="flex items-center gap-1.5 text-xs text-zinc-400 mt-1 truncate">
            <Globe size={12} className="shrink-0 text-zinc-500" />
            <span>{getCategoryLabel(card.category)} · {card.region}</span>
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar ventana"
          className="w-9 h-9 rounded-full bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/[0.1] transition-colors shrink-0 self-start"
        >
          <X size={17} />
        </button>
      </div>

      {/* Denomination grid: 10, 20, 50, 100 */}
      <div className="relative z-10 pt-4">
        <p className="text-xs font-medium text-zinc-400 mb-2">Elige el monto de la tarjeta</p>

        <div className="grid grid-cols-4 gap-2 pt-2" role="radiogroup" aria-label="Monto en USD">
          {amounts.map((value) => {
            const active = selectedAmount === value;
            const pct = getDiscountPercent(value);
            const discounted = getUnitPrice(value);
            return (
              <button
                key={value}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setSelectedAmount(value)}
                className={`relative py-2 px-1.5 rounded-xl border text-center transition-all duration-150 cursor-pointer ${
                  active
                    ? 'bg-white text-black border-white shadow-sm'
                    : 'bg-white/[0.03] text-zinc-200 border-white/[0.08] hover:border-white/25 hover:bg-white/[0.06]'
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

      {/* Units stepper */}
      <div className="relative z-10 mt-5 pt-4 border-t border-white/[0.06] flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-zinc-200">Unidades</p>
          <p className="text-xs text-zinc-500">Códigos digitales individuales</p>
        </div>

        <div className="flex items-center rounded-xl bg-zinc-900 border border-white/[0.08] overflow-hidden">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            disabled={quantity <= 1}
            aria-label="Disminuir unidades"
            className="w-9 h-9 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/[0.06] disabled:opacity-35 disabled:hover:bg-transparent transition-colors"
          >
            <Minus size={15} />
          </button>
          <span className="w-9 text-center text-sm font-semibold text-white tabular-nums">{quantity}</span>
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.min(MAX_QUANTITY, q + 1))}
            disabled={quantity >= MAX_QUANTITY}
            aria-label="Aumentar unidades"
            className="w-9 h-9 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/[0.06] disabled:opacity-35 disabled:hover:bg-transparent transition-colors"
          >
            <Plus size={15} />
          </button>
        </div>
      </div>

      {/* Savings summary */}
      {savings > 0 && (
        <div className="relative z-10 mt-4 px-3.5 py-2.5 rounded-xl bg-emerald-500/[0.07] border border-emerald-500/20 flex items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-zinc-400">Saldo:</span>
            <span className="text-zinc-500 line-through tabular-nums">{formatPrice(faceValueTotal)}</span>
            <span className="text-emerald-400 font-semibold tabular-nums">
              Ahorras {formatPrice(savings)} (-{discountPercent}%)
            </span>
          </div>
          <span className="text-white font-bold tabular-nums shrink-0">{formatPrice(total)}</span>
        </div>
      )}

      {/* Confirm CTA */}
      <button
        type="button"
        onClick={() => onConfirm(selectedAmount, quantity)}
        className="relative z-10 mt-4 w-full h-10 sm:h-11 rounded-xl bg-white hover:bg-zinc-200 active:scale-[0.99] text-black font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition-all duration-200"
      >
        <ShoppingBag size={16} />
        <span>Agregar a la bolsa · {formatPrice(total)}</span>
      </button>
    </motion.div>
  );
}

export default function AmountSelectorModal() {
  const { pickerCard, closeAmountPicker, addItem } = useCart();

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && pickerCard) closeAmountPicker();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [pickerCard, closeAmountPicker]);

  useEffect(() => {
    if (pickerCard) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [pickerCard]);

  return (
    <AnimatePresence>
      {pickerCard && (
        <motion.div
          key="amount-picker-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: EASE_SMOOTH }}
          onClick={closeAmountPicker}
          className="fixed inset-0 z-[95] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <PickerDialogContent
            key={pickerCard.id}
            card={pickerCard}
            onClose={closeAmountPicker}
            onConfirm={(amount, quantity) => addItem({ card: pickerCard, amount, quantity })}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
