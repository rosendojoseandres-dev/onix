'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Check } from 'lucide-react';

interface AddToBagButtonProps {
  onAdd: () => void;
  disabled?: boolean;
  label?: string;
  /** Text shown while disabled */
  disabledLabel?: string;
  size?: 'sm' | 'lg';
  className?: string;
}

export default function AddToBagButton({
  onAdd,
  disabled = false,
  label = 'Agregar',
  disabledLabel = 'Agotado',
  size = 'sm',
  className = '',
}: AddToBagButtonProps) {
  const [added, setAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (disabled) return;
    onAdd();
    setAdded(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 1400);
  };

  const sizeClass =
    size === 'lg'
      ? 'h-[56px] sm:h-14 px-6 rounded-2xl text-base sm:text-lg gap-2'
      : 'h-9 sm:h-10 px-3 sm:px-4 rounded-full text-xs sm:text-sm gap-1.5';
  const iconSize = size === 'lg' ? 20 : 15;

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={disabled}
      aria-label={disabled ? disabledLabel : label}
      className={`relative z-10 inline-flex items-center justify-center font-semibold overflow-hidden transition-[background-color,color,transform] duration-200 ease-out active:scale-[0.97] disabled:active:scale-100 shadow-lg disabled:cursor-not-allowed ${sizeClass} ${
        disabled
          ? 'bg-white/[0.06] text-zinc-500 border border-white/[0.06] shadow-none'
          : added
            ? 'bg-emerald-400 text-black'
            : 'bg-white text-black hover:bg-zinc-200'
      } ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {disabled ? (
          <motion.span key="out" className="inline-flex items-center gap-1.5">
            <ShoppingBag size={iconSize} />
            {disabledLabel}
          </motion.span>
        ) : added ? (
          <motion.span
            key="added"
            initial={{ y: 6, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -6, opacity: 0 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-1.5"
          >
            <Check size={iconSize} strokeWidth={2.75} />
            Agregado
          </motion.span>
        ) : (
          <motion.span
            key="idle"
            initial={{ y: 6, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -6, opacity: 0 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-1.5"
          >
            <ShoppingBag size={iconSize} />
            {label}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
