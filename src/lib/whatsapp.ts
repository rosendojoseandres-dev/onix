import { formatPrice, getDiscountPercent, roundCurrency, type GiftCard } from '@/data/giftCards';

export const WHATSAPP_NUMBER = '584147206284';
export const WHATSAPP_DISPLAY = '+58 414 720 6284';
export const INSTAGRAM_URL = 'https://www.instagram.com/onixbuys?gwpx=MTNiY3p5ejY0bmxxYQ==';
export const INSTAGRAM_HANDLE = '@onixbuys';
export const CONTACT_EMAIL = 'onixlacontacto@gmail.com';

export function buildWhatsAppChatUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export interface WhatsAppOrderLine {
  card: GiftCard;
  amount: number;
  unitPrice: number;
  quantity: number;
}

export function buildWhatsAppOrderUrl(items: WhatsAppOrderLine[], totalPrice: number): string {
  const lines = items.map((item) => {
    const subtotal = formatPrice(roundCurrency(item.unitPrice * item.quantity));
    const discount = getDiscountPercent(item.amount);
    const discountNote = discount > 0 ? ` (-${discount}% dto.)` : '';
    return `• ${item.quantity}x ${item.card.name} — Tarjeta de ${formatPrice(item.amount)} USD${discountNote} · Región: ${item.card.region} — Pagas: ${subtotal} USD`;
  });

  const totalFaceValue = roundCurrency(
    items.reduce((sum, item) => sum + item.amount * item.quantity, 0)
  );
  const totalSavings = roundCurrency(Math.max(0, totalFaceValue - totalPrice));

  const totalsBlock =
    totalSavings > 0
      ? [
          `Valor en tarjetas: ${formatPrice(totalFaceValue)} USD`,
          `Descuento aplicado: -${formatPrice(totalSavings)} USD`,
          `Total a pagar: ${formatPrice(totalPrice)} USD`,
        ]
      : [`Total a pagar: ${formatPrice(totalPrice)} USD`];

  const message = [
    'Hola ONIX, quiero realizar el siguiente pedido de tarjetas de regalo:',
    '',
    ...lines,
    '',
    ...totalsBlock,
    '',
    'Quedo atento para finalizar la compra y realizar el pago.',
  ].join('\n');

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
