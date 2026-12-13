'use client';

import { Suspense, useState, useMemo } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ChevronDown, Zap, ShieldCheck, MessageCircle, Gift } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollBackground from '@/components/ScrollBackground';
import ProductCard from '@/components/ProductCard';
import {
  GIFT_CARDS,
  CATEGORIES,
  ALL_CATEGORIES_ICON,
  isGiftCardCategory,
  getMinDenomination,
  searchGiftCards,
  type GiftCardCategory,
} from '@/data/giftCards';

type CategoryFilter = GiftCardCategory | 'all';

const SORT_OPTIONS = [
  { label: 'Destacadas', value: 'featured' },
  { label: 'Más populares', value: 'popular' },
  { label: 'Nombre: A – Z', value: 'name' },
  { label: 'Monto mínimo: menor a mayor', value: 'min_asc' },
];

const AMOUNT_FILTERS = [
  { label: 'Cualquier monto', value: 'any', min: 0, max: Infinity },
  { label: 'Hasta $25', value: 'low', min: 0, max: 25 },
  { label: '$25 – $50', value: 'mid', min: 25, max: 50 },
  { label: '$50 o más', value: 'high', min: 50, max: Infinity },
];

const TRUST_ITEMS = [
  { icon: Zap, label: 'Entrega instantánea' },
  { icon: ShieldCheck, label: 'Códigos 100% originales' },
  { icon: MessageCircle, label: 'Soporte por WhatsApp' },
];

function CatalogContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  // The active category lives in the URL (/catalogo?categoria=gaming) so the navbar can deep-link to it
  const paramCategory = searchParams.get('categoria');
  const activeCategory: CategoryFilter = isGiftCardCategory(paramCategory) ? paramCategory : 'all';

  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [amountFilter, setAmountFilter] = useState('any');
  const [showInStockOnly, setShowInStockOnly] = useState(false);

  const selectCategory = (cat: CategoryFilter) => {
    const url = cat === 'all' ? pathname : `${pathname}?categoria=${cat}`;
    router.replace(url, { scroll: false });
  };

  const countByCategory = useMemo(() => {
    const counts: Record<string, number> = { all: GIFT_CARDS.length };
    CATEGORIES.forEach((c) => {
      counts[c.id] = GIFT_CARDS.filter((g) => g.category === c.id).length;
    });
    return counts;
  }, []);

  const filteredCards = useMemo(() => {
    let result = searchGiftCards(searchQuery, activeCategory === 'all' ? undefined : activeCategory);

    const range = AMOUNT_FILTERS.find((f) => f.value === amountFilter) ?? AMOUNT_FILTERS[0];
    if (range.value !== 'any') {
      result = result.filter((card) => card.denominations.some((d) => d >= range.min && d <= range.max));
    }

    if (showInStockOnly) {
      result = result.filter((card) => card.inStock);
    }

    if (sortBy === 'popular') {
      result = [...result].sort((a, b) => Number(!!b.isPopular) - Number(!!a.isPopular));
    } else if (sortBy === 'name') {
      result = [...result].sort((a, b) => a.name.localeCompare(b.name, 'es'));
    } else if (sortBy === 'min_asc') {
      result = [...result].sort((a, b) => getMinDenomination(a) - getMinDenomination(b));
    } else {
      // Featured: in-stock first, keep catalog order
      result = [...result].sort((a, b) => Number(b.inStock) - Number(a.inStock));
    }

    return result;
  }, [activeCategory, searchQuery, sortBy, amountFilter, showInStockOnly]);

  const resetFilters = () => {
    setSearchQuery('');
    setShowInStockOnly(false);
    setSortBy('featured');
    setAmountFilter('any');
    selectCategory('all');
  };

  const allCategories = [
    { id: 'all' as const, label: 'Todas', icon: ALL_CATEGORIES_ICON },
    ...CATEGORIES.map((c) => ({ id: c.id, label: c.label, icon: c.icon })),
  ];

  return (
    <>
      {/* Hero Header */}
      <section className="pt-32 pb-8 sm:pt-40 sm:pb-12 px-4 max-w-[95%] mx-auto w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.04] text-xs font-semibold uppercase tracking-[0.2em] text-zinc-300 mb-6">
            <Gift size={13} /> Tarjetas de regalo digitales
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-[#f4f4f4] mb-5 leading-[1.05]">
            Regala lo que quieran.
            <br />
            <span className="text-zinc-500">Recíbelo al instante.</span>
          </h1>
          <p className="text-zinc-400 text-base sm:text-lg leading-relaxed max-w-xl">
            Saldo para juegos, streaming, apps y compras. Elige la tarjeta, el monto y recibe tu código digital por
            correo y WhatsApp.
          </p>

          <div className="flex flex-wrap gap-x-6 gap-y-3 mt-8">
            {TRUST_ITEMS.map((item) => (
              <div key={item.label} className="flex items-center gap-2 text-sm text-zinc-400">
                <item.icon size={16} className="text-white" />
                {item.label}
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Categories */}
      <section className="pb-6 px-4 max-w-[95%] mx-auto w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex gap-2 sm:gap-3 overflow-x-auto scrollbar-hide pb-2 -mx-1 px-1"
        >
          {allCategories.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => selectCategory(cat.id)}
                className={`shrink-0 inline-flex items-center gap-2 pl-4 pr-3 py-2.5 rounded-full text-sm sm:text-base font-semibold transition-all duration-300 ${
                  active
                    ? 'bg-white text-black'
                    : 'bg-zinc-900/50 text-zinc-400 border border-white/5 hover:bg-zinc-800 hover:text-white'
                }`}
              >
                <cat.icon size={16} />
                {cat.label}
                <span
                  className={`text-[11px] font-bold px-1.5 py-0.5 rounded-full tabular-nums ${
                    active ? 'bg-black/10 text-black' : 'bg-white/5 text-zinc-500'
                  }`}
                >
                  {countByCategory[cat.id]}
                </span>
              </button>
            );
          })}
        </motion.div>
      </section>

      {/* Filters and Grid */}
      <section className="flex-1 px-4 pb-24 max-w-[95%] mx-auto w-full relative z-10">
        {/* Toolbar */}
        <div className="mb-8 z-20 flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between bg-zinc-900/40 border border-white/[0.05] p-4 rounded-2xl backdrop-blur-md">
          <div className="relative w-full lg:max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
            <input
              type="text"
              placeholder="Buscar: PlayStation, Netflix, Free Fire..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-black/50 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-white/30 transition-colors"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            {/* Amount filter */}
            <div className="flex gap-1 bg-black/40 border border-white/10 rounded-xl p-1 overflow-x-auto scrollbar-hide">
              {AMOUNT_FILTERS.map((f) => (
                <button
                  key={f.value}
                  onClick={() => setAmountFilter(f.value)}
                  className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    amountFilter === f.value ? 'bg-white text-black' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {/* In stock */}
            <label className="flex items-center gap-2 cursor-pointer group">
              <div
                className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${
                  showInStockOnly ? 'bg-white border-white' : 'border-white/20 group-hover:border-white/40'
                }`}
              >
                {showInStockOnly && <div className="w-2.5 h-2.5 bg-black rounded-sm" />}
              </div>
              <span className="text-sm text-zinc-400 group-hover:text-zinc-300 transition-colors select-none">
                Solo disponibles
              </span>
              <input
                type="checkbox"
                className="hidden"
                checked={showInStockOnly}
                onChange={(e) => setShowInStockOnly(e.target.checked)}
              />
            </label>

            {/* Sort */}
            <div className="relative min-w-[200px] flex-1 sm:flex-none">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none w-full bg-black/50 border border-white/10 rounded-xl py-2 pl-4 pr-10 text-sm text-white focus:outline-none focus:border-white/30 transition-colors cursor-pointer"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value} className="bg-zinc-900 text-white">
                    {opt.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none"
                size={16}
              />
            </div>
          </div>
        </div>

        <p className="text-xs text-zinc-600 mb-4 px-1">
          {filteredCards.length} {filteredCards.length === 1 ? 'tarjeta' : 'tarjetas'}
        </p>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredCards.map((card) => (
              <motion.div
                key={card.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
              >
                <ProductCard card={card} disableEntranceAnimation />
              </motion.div>
            ))}
          </AnimatePresence>

          {filteredCards.length === 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="col-span-full py-20 text-center">
              <p className="text-zinc-500 text-lg mb-4">No encontramos tarjetas con esos filtros.</p>
              <button
                onClick={resetFilters}
                className="px-6 py-2 bg-white text-black rounded-xl font-medium hover:bg-zinc-200 transition-colors"
              >
                Limpiar filtros
              </button>
            </motion.div>
          )}
        </motion.div>
      </section>
    </>
  );
}

export default function CatalogPage() {
  return (
    <>
      <ScrollBackground />

      <main className="min-h-screen flex flex-col relative overflow-x-hidden">
        <Navbar />
        <Suspense fallback={<div className="flex-1 min-h-screen" />}>
          <CatalogContent />
        </Suspense>
        <Footer />
      </main>
    </>
  );
}
