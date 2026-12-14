'use client';

import { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ShoppingBag, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import {
  CATEGORIES,
  searchGiftCards,
  getCategoryLabel,
  type GiftCard,
  type GiftCardCategory,
} from '@/data/giftCards';
import { useCart } from '@/store/cart-context';
import GiftCardVisual from './GiftCardVisual';

const EASE_SMOOTH: [number, number, number, number] = [0.22, 1, 0.36, 1];

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.2, ease: EASE_SMOOTH } },
  exit: { opacity: 0, transition: { duration: 0.16, ease: EASE_SMOOTH } },
};

const panelVariants = {
  hidden: { y: -12, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.24, ease: EASE_SMOOTH },
  },
  exit: {
    y: -8,
    opacity: 0,
    transition: { duration: 0.16, ease: EASE_SMOOTH },
  },
};

function CategoryChip({
  category,
  isActive,
  onClick,
}: {
  category: { id: GiftCardCategory | 'all'; label: string };
  isActive: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors duration-150 shrink-0 ${
        isActive
          ? 'bg-white/10 border-white/20 text-white'
          : 'bg-transparent border-white/[0.06] text-zinc-500 hover:text-zinc-300 hover:border-white/[0.12]'
      }`}
    >
      {category.label}
    </button>
  );
}

function GiftCardResult({
  card,
  onSelectCard,
  onClose,
}: {
  card: GiftCard;
  onSelectCard: (card: GiftCard) => void;
  onClose: () => void;
}) {
  return (
    <div className="group relative flex items-center gap-4 p-3 sm:p-4 rounded-2xl bg-zinc-900/75 border border-white/[0.05] hover:border-white/[0.12] hover:bg-zinc-900 transition-colors duration-150">
      <Link href={`/catalogo/${card.id}`} onClick={onClose} className="flex flex-1 min-w-0 items-center gap-4">
        <div className="w-24 sm:w-28 shrink-0 transition-transform duration-200 ease-out md:group-hover:scale-[1.03]">
          <GiftCardVisual card={card} size="xs" />
        </div>

        <div className="flex-1 min-w-0">
          <h4 className="text-sm sm:text-base font-semibold text-[#f4f4f4] leading-snug pb-0.5 truncate">{card.name}</h4>
          <p className="text-xs text-zinc-500 mt-0.5">
            {getCategoryLabel(card.category)} · {card.region}
            {!card.inStock && <span className="ml-2 text-red-400">· Agotado</span>}
          </p>
        </div>
      </Link>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onSelectCard(card);
        }}
        disabled={!card.inStock}
        className="h-8 sm:h-9 px-3.5 rounded-full bg-white text-black hover:bg-zinc-200 flex items-center justify-center gap-1.5 shrink-0 text-xs font-semibold active:scale-[0.97] transition-all duration-150 disabled:bg-white/[0.05] disabled:text-zinc-500 disabled:cursor-not-allowed"
        aria-label={`Elegir monto de ${card.name}`}
      >
        <ShoppingBag size={13} />
        {card.inStock ? 'Agregar' : 'Agotado'}
      </button>
    </div>
  );
}

function EmptyState({ query }: { query: string }) {
  return (
    <div className="text-center py-12 sm:py-16">
      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-zinc-900/70 border border-white/[0.06] flex items-center justify-center">
        <Search size={24} className="text-zinc-600" />
      </div>
      <p className="text-zinc-400 text-sm mb-1">
        No encontramos resultados para
      </p>
      <p className="text-white font-semibold">&ldquo;{query}&rdquo;</p>
      <p className="text-zinc-600 text-xs mt-3">
        Intenta con otros términos o explora nuestras categorías
      </p>
    </div>
  );
}

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<GiftCardCategory | 'all'>('all');
  const inputRef = useRef<HTMLInputElement>(null);
  const { openAmountPicker } = useCart();

  const handleClose = useCallback(() => {
    setQuery('');
    setActiveCategory('all');
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => inputRef.current?.focus(), 80);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) handleClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, handleClose]);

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

  const results = useMemo(() => {
    const cat = activeCategory === 'all' ? undefined : activeCategory;
    return searchGiftCards(query, cat);
  }, [query, activeCategory]);

  const MAX_VISIBLE_RESULTS = 24;
  const visibleResults = useMemo(() => results.slice(0, MAX_VISIBLE_RESULTS), [results]);
  const catalogHref = activeCategory === 'all' ? '/catalogo' : `/catalogo?categoria=${activeCategory}`;

  const hasQuery = query.trim().length > 0;
  const allCategories = [
    { id: 'all' as const, label: 'Todas' },
    ...CATEGORIES.map((c) => ({ id: c.id, label: c.label })),
  ];

  const handleSelectCard = (card: GiftCard) => {
    handleClose();
    openAmountPicker(card);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={handleClose}
            className="fixed inset-0 z-[80] bg-black/80 backdrop-blur-sm"
          />

          <motion.div
            variants={panelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-x-0 top-0 z-[90] max-h-[100dvh] overflow-y-auto will-change-transform"
          >
            <div className="w-full max-w-3xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10 pb-10">
              <div className="flex justify-end mb-4">
                <button
                  type="button"
                  onClick={handleClose}
                  className="w-9 h-9 rounded-full bg-zinc-900 border border-white/[0.08] flex items-center justify-center text-zinc-400 hover:text-white hover:border-white/20 transition-colors"
                  aria-label="Cerrar búsqueda"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="relative mb-5">
                <Search
                  size={20}
                  className="absolute left-5 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none"
                />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Buscar tarjetas: PlayStation, Netflix, Amazon..."
                  className="w-full pl-14 pr-10 py-4 sm:py-5 rounded-2xl bg-zinc-900 border border-white/[0.08] focus:border-white/20 text-white text-base sm:text-lg placeholder:text-zinc-600 outline-none transition-colors duration-200 shadow-lg"
                  id="search-input"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 transition-colors"
                    aria-label="Limpiar búsqueda"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>

              <div className="flex gap-2 mb-6 overflow-x-auto pb-2 scrollbar-hide">
                {allCategories.map((cat) => (
                  <CategoryChip
                    key={cat.id}
                    category={cat}
                    isActive={activeCategory === cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                  />
                ))}
              </div>

              <div className="space-y-2 sm:space-y-3">
                {results.length > 0 ? (
                  <>
                    <p className="text-xs text-zinc-500 mb-3 px-1 tabular-nums">
                      {results.length > visibleResults.length
                        ? `Mostrando ${visibleResults.length} de ${results.length} resultados`
                        : `${results.length} ${results.length === 1 ? 'resultado' : 'resultados'}`}
                      {hasQuery && <> para &ldquo;{query}&rdquo;</>}
                    </p>
                    {visibleResults.map((card) => (
                      <GiftCardResult
                        key={card.id}
                        card={card}
                        onSelectCard={handleSelectCard}
                        onClose={handleClose}
                      />
                    ))}
                    {results.length > visibleResults.length && (
                      <div className="pt-3 flex justify-center">
                        <Link
                          href={catalogHref}
                          onClick={handleClose}
                          className="inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-white/[0.06] border border-white/10 text-xs font-semibold text-zinc-200 hover:bg-white/[0.12] hover:text-white transition-colors"
                        >
                          Explorar las {results.length} tarjetas en el catálogo
                          <ArrowRight size={13} />
                        </Link>
                      </div>
                    )}
                  </>
                ) : hasQuery ? (
                  <EmptyState query={query} />
                ) : (
                  <div className="text-center py-10">
                    <p className="text-zinc-500 text-sm">
                      Escribe para buscar entre nuestras tarjetas de regalo
                    </p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
