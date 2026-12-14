'use client';

import { CartProvider } from '@/store/cart-context';
import AmountSelectorModal from '@/components/AmountSelectorModal';

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <CartProvider>
      {children}
      <AmountSelectorModal />
    </CartProvider>
  );
}
