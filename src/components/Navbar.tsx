'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Menu, Search, X, ChevronDown, Zap, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useCart } from '@/store/cart-context';
import { CATEGORIES } from '@/data/giftCards';
import SearchOverlay from './SearchOverlay';
import CartDrawer from './CartDrawer';

const NAV_LINKS = [
  { href: '/', label: 'Inicio' },
  { href: '/catalogo', label: 'Tarjetas', hasMenu: true },
  { href: '/#como-funciona', label: 'Cómo funciona' },
  { href: '/acerca', label: 'Acerca de' },
  { href: '/contacto', label: 'Contacto' },
];

const menuOverlay = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3 } },
  exit: { opacity: 0, transition: { duration: 0.2, delay: 0.05 } },
};

// Slides in from the LEFT — mirrors CartDrawer which slides from right
const menuPanel = {
  hidden: { x: '-100%' },
  visible: {
    x: 0,
    transition: { type: 'spring' as const, damping: 28, stiffness: 300 },
  },
  exit: {
    x: '-100%',
    transition: { duration: 0.25, ease: [0.4, 0, 1, 1] as const },
  },
};

const menuLinkVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: 0.08 + i * 0.06, duration: 0.4, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  }),
  exit: { opacity: 0, x: -20, transition: { duration: 0.15 } },
};

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCardsMenuOpen, setIsCardsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const { totalItems } = useCart();
  const prevTotalItemsRef = useRef(totalItems);

  useEffect(() => {
    if (totalItems > prevTotalItemsRef.current) {
      setShowToast(true);
      const timer = setTimeout(() => {
        setShowToast(false);
      }, 2000);
      prevTotalItemsRef.current = totalItems;
      return () => clearTimeout(timer);
    }
    prevTotalItemsRef.current = totalItems;
  }, [totalItems]);

  // Glass background once the user scrolls
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  // Escape key + body scroll lock — same behaviour as CartDrawer
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMobileMenuOpen) setIsMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isMobileMenuOpen]);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isMobileMenuOpen]);

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 sm:px-6 md:px-12 transition-[background-color,padding,border-color] duration-500 border-b ${
          isScrolled
            ? 'py-3 sm:py-4 bg-black/60 backdrop-blur-xl border-white/[0.06]'
            : 'py-4 sm:py-6 bg-transparent border-transparent'
        }`}
      >
        <div className="flex items-center gap-3 sm:gap-4">
          <button
            className="md:hidden text-white/70 hover:text-white transition-colors"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Abrir menú"
          >
            <Menu size={24} />
          </button>
          <Link href="/" className="flex items-center gap-3">
            <span className="text-xl sm:text-2xl font-light tracking-[0.15em] text-[#f4f4f4]">ONIX</span>
            <span className="hidden sm:inline-block h-4 w-px bg-white/15" />
            <span className="hidden sm:inline text-[10px] font-semibold uppercase tracking-[0.25em] text-zinc-500">
              Gift Cards
            </span>
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-6 lg:gap-8 absolute left-1/2 -translate-x-1/2">
          {NAV_LINKS.map((link) =>
            link.hasMenu ? (
              <div
                key={link.href}
                className="relative"
                onMouseEnter={() => setIsCardsMenuOpen(true)}
                onMouseLeave={() => setIsCardsMenuOpen(false)}
              >
                <NavLink href={link.href}>
                  <span className="inline-flex items-center gap-1">
                    {link.label}
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-300 ${isCardsMenuOpen ? 'rotate-180' : ''}`}
                    />
                  </span>
                </NavLink>

                <AnimatePresence>
                  {isCardsMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, filter: 'blur(6px)' }}
                      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                      exit={{ opacity: 0, y: 6, filter: 'blur(4px)' }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-1/2 -translate-x-1/2 pt-4"
                    >
                      <div className="w-[420px] p-2 rounded-2xl bg-zinc-950/95 backdrop-blur-xl border border-white/[0.08] shadow-2xl">
                        <div className="grid grid-cols-2 gap-1">
                          {CATEGORIES.map((cat) => (
                            <Link
                              key={cat.id}
                              href={`/catalogo?categoria=${cat.id}`}
                              onClick={() => setIsCardsMenuOpen(false)}
                              className="flex items-start gap-3 p-3 rounded-xl hover:bg-white/[0.05] transition-colors group"
                            >
                              <div className="w-9 h-9 rounded-xl bg-white/[0.05] border border-white/[0.06] flex items-center justify-center text-zinc-300 group-hover:bg-white group-hover:text-black transition-colors shrink-0">
                                <cat.icon size={16} />
                              </div>
                              <div>
                                <p className="text-sm font-semibold text-white">{cat.label}</p>
                                <p className="text-xs text-zinc-500 leading-snug">{cat.description}</p>
                              </div>
                            </Link>
                          ))}
                        </div>
                        <Link
                          href="/catalogo"
                          onClick={() => setIsCardsMenuOpen(false)}
                          className="mt-1 flex items-center justify-between px-3 py-3 rounded-xl bg-white/[0.03] border border-white/[0.05] text-sm text-zinc-300 hover:text-white hover:bg-white/[0.06] transition-colors"
                        >
                          <span className="inline-flex items-center gap-2">
                            <Zap size={14} className="text-emerald-400 fill-emerald-400" />
                            Ver todas las tarjetas
                          </span>
                          <ArrowRight size={14} />
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <NavLink key={link.href} href={link.href}>
                {link.label}
              </NavLink>
            )
          )}
        </div>

        <div className="flex items-center gap-3 sm:gap-4 relative">
          <button
            className="text-white/70 hover:text-white transition-colors"
            aria-label="Buscar"
            onClick={() => setIsSearchOpen(true)}
          >
            <Search size={20} />
          </button>
          <button
            className="relative text-white/70 hover:text-white transition-colors"
            aria-label="Bolsa"
            onClick={() => setIsCartOpen(true)}
          >
            <ShoppingBag size={20} />
            <AnimatePresence mode="wait">
              <motion.span
                key={totalItems}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ type: 'spring' as const, stiffness: 500, damping: 20 }}
                className={`absolute -top-1.5 -right-1.5 text-[10px] w-[18px] h-[18px] flex items-center justify-center rounded-full font-bold ${
                  totalItems > 0
                    ? 'bg-white text-black'
                    : 'bg-zinc-700 text-zinc-400'
                }`}
              >
                {totalItems}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </motion.nav>

      {/* Global Fixed Toast Notification */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -10, scale: 0.95, filter: 'blur(4px)' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed top-6 right-4 sm:top-8 sm:right-8 px-3 py-2 bg-white rounded-xl shadow-2xl flex items-center gap-2 w-max z-[100] pointer-events-none"
          >
            <div className="w-6 h-6 rounded-full bg-black text-white flex items-center justify-center shrink-0">
              <ShoppingBag size={12} />
            </div>
            <span className="text-xs sm:text-sm font-medium text-black pr-1">Tarjeta añadida a la bolsa</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Overlay */}
            <motion.div
              variants={menuOverlay}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm md:hidden"
            />

            {/* Panel — slides from LEFT, mirrors CartDrawer style */}
            <motion.div
              variants={menuPanel}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed top-0 left-0 bottom-0 z-[70] w-full sm:w-[380px] bg-zinc-950/95 backdrop-blur-xl border-r border-white/[0.06] flex flex-col md:hidden"
            >
              {/* Header — logo left, close button right */}
              <div className="flex items-center justify-between px-5 sm:px-6 py-5 border-b border-white/[0.06] shrink-0">
                <div className="flex items-center gap-3">
                  <span className="text-xl font-light tracking-[0.15em] text-[#f4f4f4]">ONIX</span>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-zinc-500">Gift Cards</span>
                </div>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-10 h-10 rounded-full bg-white/[0.04] border border-white/[0.06] flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/[0.08] transition-all"
                  aria-label="Cerrar menú"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Nav links */}
              <nav className="flex-1 px-4 sm:px-5 py-4 overflow-y-auto">
                <ul className="space-y-1">
                  {NAV_LINKS.map((link, i) => (
                    <motion.li
                      key={link.href}
                      variants={menuLinkVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      custom={i}
                    >
                      <Link
                        href={link.href}
                        onClick={handleLinkClick}
                        className="flex items-center gap-3 py-4 px-4 rounded-xl text-base font-medium text-zinc-300 hover:text-white hover:bg-white/[0.06] transition-all duration-200 border border-transparent hover:border-white/[0.06]"
                      >
                        {link.label}
                      </Link>
                    </motion.li>
                  ))}
                </ul>

                {/* Category shortcuts */}
                <motion.div
                  variants={menuLinkVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  custom={NAV_LINKS.length}
                  className="mt-6"
                >
                  <p className="px-4 mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-600">
                    Categorías
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {CATEGORIES.map((cat) => (
                      <Link
                        key={cat.id}
                        href={`/catalogo?categoria=${cat.id}`}
                        onClick={handleLinkClick}
                        className="flex items-center gap-2.5 p-3 rounded-xl bg-white/[0.03] border border-white/[0.05] text-sm font-medium text-zinc-300 hover:text-white hover:bg-white/[0.06] transition-colors"
                      >
                        <cat.icon size={16} />
                        {cat.label}
                      </Link>
                    ))}
                  </div>
                </motion.div>
              </nav>

              {/* Bottom section */}
              <div className="shrink-0 border-t border-white/[0.06] px-5 sm:px-6 py-5">
                <p className="text-xs text-zinc-600 text-center">
                  © {new Date().getFullYear()} ONIX · Tarjetas de regalo digitales
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Search Overlay */}
      <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />

      {/* Cart Drawer */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="text-sm font-medium text-zinc-400 hover:text-white transition-colors relative group"
    >
      {children}
      <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full" />
    </Link>
  );
}
