'use client';

import { motion } from 'framer-motion';
import { Printer, Home, CheckCircle, Zap, Gift, Mail, MessageCircle } from 'lucide-react';
import Link from 'next/link';
import { useCart, type CartItem } from '@/store/cart-context';
import { useCheckout, getPaymentMethodLabel, getCountryLabel } from '@/store/checkout-context';
import { formatPrice, getCategoryLabel } from '@/data/giftCards';
import GiftCardVisual from '@/components/GiftCardVisual';

// =========================================
// MAIN PAGE
// =========================================

export default function ConfirmacionPage() {
  const { items, totalPrice, clearCart } = useCart();
  const { data, resetCheckout } = useCheckout();

  const subtotal = totalPrice;
  const total = subtotal;

  const today =
    data.orderDate ||
    new Date().toLocaleDateString('es-CO', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });

  const handlePrint = () => {
    window.print();
  };

  const handleGoHome = () => {
    clearCart();
    resetCheckout();
  };

  return (
    <>
      {/* ── PRINT STYLES ── */}
      <style>{`
        @media print {
          body { background: #fff !important; color: #111 !important; }
          .no-print { display: none !important; }
          .print-page {
            background: #fff !important;
            color: #111 !important;
            box-shadow: none !important;
            border: none !important;
            max-width: 100% !important;
            margin: 0 !important;
            padding: 32px !important;
            border-radius: 0 !important;
          }
          .print-label { color: #888 !important; }
          .print-divider { border-color: #e5e7eb !important; }
          .print-text-dark { color: #111 !important; }
          .print-text-muted { color: #555 !important; }
          .print-badge { background: #f3f4f6 !important; color: #374151 !important; }
          .print-row-alt { background: #f9fafb !important; }
          .print-total-row { border-top: 2px solid #111 !important; }
        }
      `}</style>

      {/* ── SCREEN: Animated Success Banner ── */}
      <main className="min-h-screen bg-zinc-950 text-white flex flex-col relative">
        {/* Ambient glow */}
        <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-emerald-500/[0.04] blur-[120px] pointer-events-none no-print" />

        {/* Top bar */}
        <div className="border-b border-white/[0.06] px-4 sm:px-8 py-4 flex items-center justify-between shrink-0 no-print">
          <Link href="/" onClick={handleGoHome} className="flex items-center gap-3">
            <span className="text-xl font-light tracking-[0.15em] text-[#f4f4f4]">ONIX</span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-zinc-500">Gift Cards</span>
          </Link>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs text-zinc-500">Orden digital registrada</span>
          </div>
        </div>

        {/* Success message */}
        <div className="px-4 py-10 text-center no-print">
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.1 }}
            className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto mb-4"
          >
            <CheckCircle size={32} className="text-emerald-400" />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-2xl sm:text-3xl font-semibold text-[#f4f4f4] mb-2"
          >
            ¡Orden Confirmada!
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28 }}
            className="text-zinc-400 text-sm max-w-md mx-auto leading-relaxed"
          >
            Te contactaremos al WhatsApp{' '}
            <span className="text-white font-medium">{data.whatsapp || 'registrado'}</span> para
            verificar tu pago y enviarte tus códigos digitales de inmediato a{' '}
            <span className="text-white font-medium">{data.email || 'tu correo'}</span>.
          </motion.p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-center gap-3 px-4 mb-8 no-print flex-wrap">
          <motion.button
            onClick={handlePrint}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-black font-semibold text-sm hover:bg-zinc-100 transition-colors shadow-lg"
          >
            <Printer size={16} />
            Imprimir / Guardar PDF
          </motion.button>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.42 }}
          >
            <Link
              href="/"
              onClick={handleGoHome}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.06] border border-white/[0.08] text-zinc-300 font-semibold text-sm hover:text-white hover:bg-white/[0.1] transition-all"
            >
              <Home size={16} />
              Volver al inicio
            </Link>
          </motion.div>
        </div>

        {/* ── INVOICE DOCUMENT ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mx-auto w-full px-4 pb-24"
        >
          <Invoice
            orderNumber={data.orderNumber}
            orderDate={today}
            customer={{
              name: data.fullName,
              email: data.email,
              whatsapp: data.whatsapp,
              country: getCountryLabel(data.country),
            }}
            paymentMethod={getPaymentMethodLabel(data.paymentMethod)}
            items={items}
            subtotal={subtotal}
            total={total}
          />
        </motion.div>
      </main>
    </>
  );
}

// =========================================
// INVOICE COMPONENT
// =========================================

interface InvoiceProps {
  orderNumber: string;
  orderDate: string;
  customer: {
    name: string;
    email: string;
    whatsapp: string;
    country: string;
  };
  paymentMethod: string;
  items: CartItem[];
  subtotal: number;
  total: number;
}

function Invoice({ orderNumber, orderDate, customer, paymentMethod, items, subtotal, total }: InvoiceProps) {
  return (
    <div
      className="print-page bg-zinc-900/60 border border-white/[0.07] rounded-3xl overflow-hidden backdrop-blur-sm"
      style={{ fontFamily: 'var(--font-outfit), ui-sans-serif, system-ui, sans-serif' }}
    >
      {/* Invoice Header */}
      <div className="px-8 py-8 border-b border-white/[0.06] print-divider flex items-start justify-between gap-4">
        <div>
          <p className="text-2xl font-light tracking-[0.18em] text-[#f4f4f4] print-text-dark mb-1">
            ONIX
          </p>
          <p className="text-xs text-zinc-500 print-text-muted">
            Tarjetas de Regalo Digitales · Entrega Instantánea
          </p>
        </div>
        <div className="text-right">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold mb-2 print-badge">
            <Zap size={11} />
            COMPROBANTE DIGITAL
          </div>
          <p className="text-xs text-zinc-500 print-text-muted">N° Orden</p>
          <p className="text-sm font-bold text-white print-text-dark tracking-wide">
            {orderNumber || '—'}
          </p>
          <p className="text-xs text-zinc-500 print-text-muted mt-1">{orderDate}</p>
        </div>
      </div>

      {/* Buyer & Digital Delivery */}
      <div className="px-8 py-6 border-b border-white/[0.06] print-divider grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-zinc-600 print-label mb-3">
            Comprador
          </p>
          <p className="text-sm font-semibold text-[#f4f4f4] print-text-dark mb-0.5">
            {customer.name || '—'}
          </p>
          {customer.country && (
            <p className="text-xs text-zinc-400 print-text-muted">{customer.country}</p>
          )}
          <p className="text-xs text-zinc-500 print-text-muted mt-2">
            Método de pago:{' '}
            <span className="text-zinc-300 print-text-dark font-medium">{paymentMethod}</span>
          </p>
        </div>
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-zinc-600 print-label mb-3">
            Entrega Digital
          </p>
          <div className="space-y-1.5">
            <p className="flex items-center gap-2 text-xs text-zinc-300 print-text-dark">
              <Mail size={13} className="text-zinc-500 shrink-0" />
              <span className="truncate">{customer.email || '—'}</span>
            </p>
            {customer.whatsapp && (
              <p className="flex items-center gap-2 text-xs text-zinc-300 print-text-dark">
                <MessageCircle size={13} className="text-zinc-500 shrink-0" />
                <span>{customer.whatsapp}</span>
              </p>
            )}
            <p className="text-[11px] text-emerald-400 print-text-muted pt-1">
              Envío de código PIN al verificar el pago
            </p>
          </div>
        </div>
      </div>

      {/* Items Table */}
      <div className="px-8 py-6">
        {/* Table Header */}
        <div className="grid grid-cols-[1fr_auto_auto_auto] gap-4 pb-3 border-b border-white/[0.06] print-divider">
          {['Tarjeta', 'Monto', 'Cant.', 'Subtotal'].map((h) => (
            <p
              key={h}
              className="text-[10px] font-semibold uppercase tracking-[0.15em] text-zinc-600 print-label last:text-right"
            >
              {h}
            </p>
          ))}
        </div>

        {/* Items */}
        {items.length > 0 ? (
          items.map((item, i) => (
            <div
              key={item.lineId}
              className={`grid grid-cols-[1fr_auto_auto_auto] gap-4 py-4 border-b border-white/[0.04] print-divider items-center ${
                i % 2 === 1 ? 'print-row-alt' : ''
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-16 shrink-0 no-print">
                  <GiftCardVisual card={item.card} amount={item.amount} size="xs" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-[#f4f4f4] print-text-dark truncate">
                    {item.card.name} ({formatPrice(item.amount)})
                  </p>
                  <p className="text-[11px] text-zinc-500 print-text-muted">
                    {getCategoryLabel(item.card.category)} · Región {item.card.region}
                  </p>
                  {item.recipient && (
                    <p className="flex items-center gap-1 text-[11px] text-violet-300 print-text-muted mt-0.5 truncate">
                      <Gift size={11} className="shrink-0" />
                      Regalo para {item.recipient.name} ({item.recipient.email})
                    </p>
                  )}
                </div>
              </div>
              <p className="text-sm text-zinc-300 print-text-muted text-right tabular-nums">
                {formatPrice(item.unitPrice)}
              </p>
              <p className="text-sm text-zinc-300 print-text-muted text-center tabular-nums">
                {item.quantity}
              </p>
              <p className="text-sm font-semibold text-white print-text-dark text-right tabular-nums">
                {formatPrice(item.unitPrice * item.quantity)}
              </p>
            </div>
          ))
        ) : (
          <div className="py-10 text-center text-zinc-500 text-sm">
            Sin tarjetas registradas.
          </div>
        )}

        {/* Totals */}
        <div className="pt-5 space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-zinc-500 print-text-muted">Subtotal</span>
            <span className="text-zinc-300 print-text-muted tabular-nums">{formatPrice(subtotal)}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-zinc-500 print-text-muted">Entrega digital</span>
            <span className="text-emerald-400 print-text-muted text-xs font-medium">
              Gratis · Correo & WhatsApp
            </span>
          </div>
          <div className="h-px bg-white/[0.08] print-divider my-2" />
          <div className="flex items-center justify-between print-total-row pt-1">
            <span className="text-base font-semibold text-[#f4f4f4] print-text-dark">Total</span>
            <span className="text-2xl font-bold text-white print-text-dark tracking-tight tabular-nums">
              {formatPrice(total)}
            </span>
          </div>
        </div>
      </div>

      {/* Footer Note */}
      <div className="px-8 py-6 border-t border-white/[0.06] print-divider bg-white/[0.02]">
        <p className="text-xs text-zinc-500 print-text-muted text-center leading-relaxed">
          Gracias por tu compra en ONIX · Tus códigos digitales son 100% originales ·
          contacto@onixtienda.com
        </p>
      </div>
    </div>
  );
}
