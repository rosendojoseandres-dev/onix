import { formatPrice, type GiftCard } from '@/data/giftCards';

export const WHATSAPP_NUMBER = '573001234567';

export interface WhatsAppOrderLine {
  card: GiftCard;
  amount: number;
  unitPrice: number;
  quantity: number;
}

export function buildWhatsAppOrderUrl(items: WhatsAppOrderLine[], totalPrice: number): string {
  const lines = items.map((item) => {
    const subtotal = formatPrice(item.unitPrice * item.quantity);
    return `• ${item.quantity}x ${item.card.name} — Monto: ${formatPrice(item.amount)} USD (Región: ${item.card.region}) — ${subtotal}`;
  });

  const message = [
    'Hola ONIX, quiero realizar el siguiente pedido de tarjetas de regalo:',
    '',
    ...lines,
    '',
    `Total a pagar: ${formatPrice(totalPrice)} USD`,
    '',
    'Quedo atento para finalizar la compra y realizar el pago.',
  ].join('\n');

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
