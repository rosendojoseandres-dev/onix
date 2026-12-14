'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Menu, Search, X, ChevronDown, LayoutGrid, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useCart } from '@/store/cart-context';
import { CATEGORIES, GIFT_CARDS } from '@/data/giftCards';
import SearchOverlay from './SearchOverlay';
import CartDrawer from './CartDrawer';

const NAV_LINKS = [
  { href: '/', label: 'Inicio' },
  { href: '/catalogo', label: 'Tarjetas', hasMenu: true },
  { href: '/acerca', label: 'Acerca de' },
  { href: '/contacto', label: 'Contacto' },
];

const EASE_SMOOTH: [number, number, number, number] = [0.22, 1, 0.36, 1];

const menuOverlay = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.24, ease: EASE_SMOOTH } },
  exit: { opacity: 0, transition: { duration: 0.2, ease: EASE_SMOOTH } },
};

const menuPanel = {
  hidden: { x: '-100%' },
  visible: {
    x: 0,
    transition: { duration: 0.3, ease: EASE_SMOOTH },
  },
  exit: {
    x: '-100%',
    transition: { duration: 0.24, ease: EASE_SMOOTH },
  },
};

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCardsMenuOpen, setIsCardsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { totalItems, isOpen: isCartOpen, openCart, closeCart } = useCart();

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 24;
      setIsScrolled((prev) => (prev === next ? prev : next));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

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
      <nav
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 sm:px-6 md:px-12 transition-[background-color,padding,border-color] duration-300 ease-out border-b ${
          isScrolled
            ? 'py-3 sm:py-4 bg-black/75 backdrop-blur-lg border-white/[0.06]'
            : 'py-4 sm:py-6 bg-transparent border-transparent'
        }`}
      >
        <div className="flex items-center gap-3 sm:gap-4">
          <button
            className="md:hidden text-white/75 hover:text-white transition-colors"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Abrir menú"
          >
            <Menu size={24} />
          </button>
          <Link href="/" className="flex items-center">
            <span className="text-xl sm:text-2xl font-light tracking-[0.15em] text-[#f4f4f4]">ONIX</span>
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
                      className={`transition-transform duration-200 ${isCardsMenuOpen ? 'rotate-180' : ''}`}
                    />
                  </span>
                </NavLink>

                <AnimatePresence>
                  {isCardsMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={{ duration: 0.18, ease: EASE_SMOOTH }}
                      className="absolute top-full left-1/2 -translate-x-1/2 pt-4"
                    >
                      <div className="w-[480px] p-2 rounded-2xl bg-zinc-950/95 backdrop-blur-xl border border-white/[0.08] shadow-2xl">
                        <div className="grid grid-cols-2 gap-1">
                          {CATEGORIES.map((cat) => (
                            <Link
                              key={cat.id}
                              href={`/catalogo?categoria=${cat.id}`}
                              onClick={() => setIsCardsMenuOpen(false)}
                              className="flex items-start gap-3 p-3 rounded-xl hover:bg-white/[0.05] transition-colors duration-150 group"
                            >
                              <div className="w-9 h-9 rounded-xl bg-white/[0.05] border border-white/[0.06] flex items-center justify-center text-zinc-300 group-hover:bg-white group-hover:text-black transition-colors duration-150 shrink-0">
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
                          className="mt-1 flex items-center justify-between px-3 py-3 rounded-xl bg-white/[0.03] border border-white/[0.05] text-sm text-zinc-300 hover:text-white hover:bg-white/[0.06] transition-colors duration-150 group"
                        >
                          <span className="inline-flex items-center gap-2">
                            <LayoutGrid size={14} className="text-zinc-400 group-hover:text-white transition-colors" />
                            Ver las {GIFT_CARDS.length} tarjetas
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
            className="text-white/75 hover:text-white transition-colors"
            aria-label="Buscar"
            onClick={() => setIsSearchOpen(true)}
          >
            <Search size={20} />
          </button>
          <button
            className="relative text-white/75 hover:text-white transition-colors"
            aria-label="Bolsa"
            onClick={openCart}
          >
            <ShoppingBag size={20} />
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={totalItems}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.16, ease: EASE_SMOOTH }}
                className={`absolute -top-1.5 -right-1.5 text-[10px] w-[18px] h-[18px] flex items-center justify-center rounded-full font-bold tabular-nums ${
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
      </nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              variants={menuOverlay}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 z-[60] bg-black/65 md:hidden"
            />

            <motion.div
              variants={menuPanel}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed top-0 left-0 bottom-0 z-[70] w-full sm:w-[360px] bg-zinc-950 border-r border-white/[0.07] flex flex-col md:hidden will-change-transform"
            >
              <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-white/[0.06] shrink-0">
                <span className="text-xl font-light tracking-[0.15em] text-[#f4f4f4]">ONIX</span>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-9 h-9 rounded-full bg-white/[0.04] border border-white/[0.06] flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/[0.08] transition-colors"
                  aria-label="Cerrar menú"
                >
                  <X size={16} />
                </button>
              </div>

              <nav className="flex-1 px-4 sm:px-5 py-4 overflow-y-auto">
                <ul className="space-y-1">
                  {NAV_LINKS.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={handleLinkClick}
                        className="flex items-center gap-3 py-2.5 px-3.5 rounded-xl text-sm font-medium text-zinc-300 hover:text-white hover:bg-white/[0.05] transition-colors duration-150"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 pt-4 border-t border-white/[0.06]">
                  <div className="grid grid-cols-2 gap-2">
                    {CATEGORIES.map((cat) => (
                      <Link
                        key={cat.id}
                        href={`/catalogo?categoria=${cat.id}`}
                        onClick={handleLinkClick}
                        className="flex items-center gap-2 p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.05] text-xs sm:text-sm font-medium text-zinc-300 hover:text-white hover:bg-white/[0.06] transition-colors duration-150"
                      >
                        <cat.icon size={15} />
                        {cat.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </nav>

              <div className="shrink-0 border-t border-white/[0.06] px-5 sm:px-6 py-5">
                <p className="text-xs text-zinc-600 text-center">
                  © {new Date().getFullYear()} ONIX · Tarjetas de regalo digitales
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      <CartDrawer isOpen={isCartOpen} onClose={closeCart} />
    </>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="text-sm font-medium text-zinc-400 hover:text-white transition-colors duration-200 relative group"
    >
      {children}
      <span className="absolute -bottom-1 left-0 w-0 h-px bg-white/80 transition-all duration-200 group-hover:w-full" />
    </Link>
  );
}
