'use client';

import { createContext, useContext, useEffect, useRef, useCallback } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { CartProvider } from '@/store/cart-context';
import AmountSelectorModal from '@/components/AmountSelectorModal';

interface NavigationContextValue {
  goBack: (fallbackHref?: string) => void;
}

const NavigationContext = createContext<NavigationContextValue | null>(null);

export function useAppNavigation(): NavigationContextValue {
  const router = useRouter();
  const ctx = useContext(NavigationContext);

  const fallbackGoBack = useCallback(
    (fallbackHref = '/catalogo') => {
      if (typeof window !== 'undefined' && window.history.length > 1) {
        router.back();
      } else {
        router.push(fallbackHref);
      }
    },
    [router]
  );

  return ctx ?? { goBack: fallbackGoBack };
}

export default function Providers({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const depthRef = useRef(0);
  const isPopStateRef = useRef(false);
  const prevPathRef = useRef(pathname);

  useEffect(() => {
    const onPopState = () => {
      isPopStateRef.current = true;
      depthRef.current = Math.max(0, depthRef.current - 1);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (prevPathRef.current !== pathname) {
      prevPathRef.current = pathname;
      if (isPopStateRef.current) {
        isPopStateRef.current = false;
      } else {
        depthRef.current += 1;
      }
    }
  }, [pathname]);

  const goBack = useCallback(
    (fallbackHref = '/catalogo') => {
      if (depthRef.current > 0) {
        router.back();
        return;
      }

      const hasSameOriginReferrer =
        typeof document !== 'undefined' &&
        Boolean(document.referrer) &&
        document.referrer.startsWith(window.location.origin);

      if (hasSameOriginReferrer && window.history.length > 1) {
        router.back();
        return;
      }

      router.push(fallbackHref);
    },
    [router]
  );

  return (
    <NavigationContext.Provider value={{ goBack }}>
      <CartProvider>
        {children}
        <AmountSelectorModal />
      </CartProvider>
    </NavigationContext.Provider>
  );
}
