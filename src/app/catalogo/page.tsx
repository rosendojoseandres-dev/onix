'use client';

import { Suspense, useState, useMemo } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { Search, ChevronDown, Clock, ShieldCheck, MessageCircle } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollBackground from '@/components/ScrollBackground';
import ProductCard from '@/components/ProductCard';
import {
  GIFT_CARDS,
  CATEGORIES,
  ALL_CATEGORIES_ICON,
  isGiftCardCategory,
  searchGiftCards,
  type GiftCardCategory,
} from '@/data/giftCards';

type CategoryFilter = GiftCardCategory | 'all';

const PAGE_SIZE = 36;

const SORT_OPTIONS = [
  { label: 'Destacadas', value: 'featured' },
  { label: 'Más populares', value: 'popular' },
  { label: 'Nombre: A – Z', value: 'name' },
];

const TRUST_ITEMS = [
  { icon: Clock, label: 'Entrega inmediata' },
  { icon: ShieldCheck, label: 'Códigos originales' },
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
  const [showInStockOnly, setShowInStockOnly] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const selectCategory = (cat: CategoryFilter) => {
    setVisibleCount(PAGE_SIZE);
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

    if (showInStockOnly) {
      result = result.filter((card) => card.inStock);
    }

    if (sortBy === 'popular') {
      result = [...result].sort((a, b) => Number(!!b.isPopular) - Number(!!a.isPopular));
    } else if (sortBy === 'name') {
      result = [...result].sort((a, b) => a.name.localeCompare(b.name, 'es'));
    } else {
      result = [...result].sort((a, b) => Number(b.inStock) - Number(a.inStock));
    }

    return result;
  }, [activeCategory, searchQuery, sortBy, showInStockOnly]);

  const visibleCards = useMemo(() => filteredCards.slice(0, visibleCount), [filteredCards, visibleCount]);
  const hasMoreCards = visibleCount < filteredCards.length;

  const resetFilters = () => {
    setSearchQuery('');
    setShowInStockOnly(false);
    setSortBy('featured');
    setVisibleCount(PAGE_SIZE);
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
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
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
                <item.icon size={16} className="text-zinc-400" />
                {item.label}
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Categories */}
      <section className="pb-6 px-4 max-w-[95%] mx-auto w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="flex gap-2 sm:gap-3 overflow-x-auto scrollbar-hide pb-2 -mx-1 px-1"
        >
          {allCategories.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => selectCategory(cat.id)}
                className={`shrink-0 inline-flex items-center gap-1.5 pl-3 pr-2.5 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 ${
                  active
                    ? 'bg-white text-black font-semibold'
                    : 'bg-zinc-900/50 text-zinc-400 border border-white/5 hover:bg-zinc-800 hover:text-white'
                }`}
              >
                <cat.icon size={14} />
                {cat.label}
                <span
                  className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full tabular-nums ${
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
      <section className="flex-1 px-2.5 sm:px-4 pb-24 max-w-[95%] mx-auto w-full relative z-10">
        {/* Toolbar */}
        <div className="mb-8 z-20 flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between bg-zinc-900/75 border border-white/[0.06] p-4 rounded-2xl">
          <div className="relative w-full lg:max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
            <input
              type="text"
              placeholder="Buscar: PlayStation, Amazon, Sephora, Starbucks..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              className="w-full bg-black/50 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-white/30 transition-colors"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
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
                onChange={(e) => {
                  setShowInStockOnly(e.target.checked);
                  setVisibleCount(PAGE_SIZE);
                }}
              />
            </label>

            {/* Sort */}
            <div className="relative min-w-[200px] flex-1 sm:flex-none">
              <select
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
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

        <p className="text-xs text-zinc-500 mb-4 px-1 tabular-nums">
          {filteredCards.length > visibleCards.length
            ? `Mostrando ${visibleCards.length} de ${filteredCards.length} tarjetas`
            : `${filteredCards.length} ${filteredCards.length === 1 ? 'tarjeta' : 'tarjetas'}`}
        </p>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6 lg:gap-8">
          {visibleCards.map((card) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProductCard card={card} disableEntranceAnimation />
            </motion.div>
          ))}

          {filteredCards.length === 0 && (
            <div className="col-span-full py-20 text-center">
              <p className="text-zinc-500 text-base sm:text-lg mb-4">No encontramos tarjetas con esos filtros.</p>
              <button
                onClick={resetFilters}
                className="h-9 px-4 bg-white text-black rounded-full text-xs sm:text-sm font-semibold hover:bg-zinc-200 transition-colors"
              >
                Limpiar filtros
              </button>
            </div>
          )}
        </div>

        {hasMoreCards && (
          <div className="mt-10 sm:mt-12 flex flex-col items-center gap-3">
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
              className="h-10 px-6 rounded-full bg-white text-black text-xs sm:text-sm font-semibold hover:bg-zinc-200 active:scale-[0.98] transition-all shadow-md cursor-pointer"
            >
              Mostrar más tarjetas ({filteredCards.length - visibleCards.length} restantes)
            </button>
          </div>
        )}
      </section>
    </>
  );
}

export default function CatalogPage() {
  return (
    <>
      <ScrollBackground />

      <main className="min-h-screen flex flex-col relative overflow-x-clip">
        <Navbar />
        <Suspense fallback={<div className="flex-1 min-h-screen" />}>
          <CatalogContent />
        </Suspense>
        <Footer />
      </main>
    </>
  );
}
