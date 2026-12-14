import {
  Gamepad2,
  Tv,
  ShoppingCart,
  UtensilsCrossed,
  Plane,
  Sparkles,
  LayoutGrid,
  type LucideIcon,
} from 'lucide-react';
import {
  STANDARD_DENOMINATIONS,
  defaultRedeemSteps,
  type GiftCard,
  type GiftCardCategory,
  type GiftCardTheme,
} from './catalogTypes';
import { CATALOG_BRANDS_A_TO_L } from './catalogBrandsAtoL';
import { CATALOG_BRANDS_M_TO_Z } from './catalogBrandsMtoZ';

export type { GiftCard, GiftCardCategory, GiftCardTheme };
export { STANDARD_DENOMINATIONS };

export interface CategoryInfo {
  id: GiftCardCategory;
  label: string;
  description: string;
  icon: LucideIcon;
}

// =========================================
// STANDARD DENOMINATIONS & PRICING
// =========================================

/** Discount percentage applied to each gift card denomination (in USD). */
export const DENOMINATION_DISCOUNT_PERCENT: Record<number, number> = {
  10: 8,
  20: 10,
  50: 10,
  100: 15,
};

export const MAX_DISCOUNT_PERCENT = Math.max(...Object.values(DENOMINATION_DISCOUNT_PERCENT));

export function roundCurrency(value: number): number {
  return Math.round(value * 100) / 100;
}

export function getDiscountPercent(amount: number): number {
  return DENOMINATION_DISCOUNT_PERCENT[amount] ?? 0;
}

export function getUnitPrice(amount: number): number {
  const discountPercent = getDiscountPercent(amount);
  return roundCurrency(amount * (1 - discountPercent / 100));
}

// =========================================
// CATEGORIES
// =========================================

export const CATEGORIES: CategoryInfo[] = [
  { id: 'gaming', label: 'Gaming', description: 'PlayStation, Xbox, Steam, Discord y más', icon: Gamepad2 },
  { id: 'streaming', label: 'Cine y streaming', description: 'Netflix, Spotify, AMC, Cinemark y más', icon: Tv },
  { id: 'tiendas', label: 'Moda y tiendas', description: 'Amazon, Adidas, Sephora, IKEA y más', icon: ShoppingCart },
  { id: 'restaurantes', label: 'Restaurantes', description: 'Starbucks, Domino’s, Chipotle, KFC y más', icon: UtensilsCrossed },
  { id: 'viajes', label: 'Viajes y experiencias', description: 'Airbnb, Southwest, Hotels.com, Lyft y más', icon: Plane },
  { id: 'apps', label: 'Apps y delivery', description: 'Apple, Google Play, ChatGPT, DoorDash y más', icon: Sparkles },
];

export const ALL_CATEGORIES_ICON = LayoutGrid;

// =========================================
// CORE FLAGSHIP CATALOG + 211 NEW BRANDS
// =========================================

const CORE_FLAGSHIP_CARDS: GiftCard[] = [
  {
    id: 'playstation-store',
    brand: 'PlayStation',
    name: 'PlayStation Store',
    category: 'gaming',
    region: 'Estados Unidos',
    currency: 'USD',
    denominations: STANDARD_DENOMINATIONS,
    description:
      'Saldo para PlayStation Store: compra juegos, expansiones, monedas virtuales y suscripciones de PlayStation Plus en PS5 y PS4.',
    redeemSteps: defaultRedeemSteps(
      'PlayStation Network',
      'Configuración › Usuarios y cuentas › Cuenta › Monedero › Canjear código'
    ),
    tags: ['psn', 'ps5', 'ps4', 'sony', 'playstation plus', 'juegos', 'consola'],
    theme: { from: '#0070D1', to: '#00205B', accent: '#5AB0FF' },
    isPopular: true,
    inStock: true,
  },
  {
    id: 'xbox',
    brand: 'Xbox',
    name: 'Xbox Gift Card',
    category: 'gaming',
    region: 'Estados Unidos',
    currency: 'USD',
    denominations: STANDARD_DENOMINATIONS,
    description:
      'Saldo para Microsoft Store: juegos, contenido descargable, Game Pass y apps para Xbox Series X|S, Xbox One y Windows.',
    redeemSteps: defaultRedeemSteps('Microsoft', 'redeem.microsoft.com o Tienda › Canjear'),
    tags: ['microsoft', 'game pass', 'series x', 'series s', 'juegos', 'consola'],
    theme: { from: '#107C10', to: '#052B05', accent: '#7FE07F' },
    isPopular: true,
    inStock: true,
  },
  {
    id: 'steam',
    brand: 'Steam',
    name: 'Steam Wallet',
    category: 'gaming',
    region: 'Global (USD)',
    currency: 'USD',
    denominations: STANDARD_DENOMINATIONS,
    description:
      'Fondos para tu cartera de Steam. Compra juegos de PC, objetos dentro del juego, software y hardware en la tienda de Valve.',
    redeemSteps: defaultRedeemSteps('Steam', 'Tu cuenta › Añadir fondos › Canjear código de cartera'),
    tags: ['valve', 'pc', 'juegos', 'wallet', 'cartera', 'counter strike', 'dota'],
    theme: { from: '#2A475E', to: '#0B141E', accent: '#66C0F4' },
    isPopular: true,
    inStock: false,
  },
  {
    id: 'nintendo-eshop',
    brand: 'Nintendo',
    name: 'Nintendo eShop',
    category: 'gaming',
    region: 'Estados Unidos',
    currency: 'USD',
    denominations: STANDARD_DENOMINATIONS,
    description:
      'Saldo para Nintendo eShop: descarga juegos completos, DLC y Nintendo Switch Online para tu Nintendo Switch.',
    redeemSteps: defaultRedeemSteps('Nintendo', 'Nintendo eShop › Ingresar código'),
    tags: ['switch', 'mario', 'zelda', 'juegos', 'consola', 'eshop'],
    theme: { from: '#E60012', to: '#6E0008', accent: '#FF7A84' },
    inStock: true,
  },
  {
    id: 'roblox',
    brand: 'Roblox',
    name: 'Roblox Gift Card',
    category: 'gaming',
    region: 'Global (USD)',
    currency: 'USD',
    denominations: STANDARD_DENOMINATIONS,
    description:
      'Obtén Robux o una suscripción Roblox Premium. Incluye un objeto virtual exclusivo al canjear la tarjeta.',
    redeemSteps: defaultRedeemSteps('Roblox', 'roblox.com/redeem'),
    tags: ['robux', 'premium', 'juegos', 'niños'],
    theme: { from: '#32363F', to: '#0E0F12', accent: '#9CA3AF' },
    isNew: true,
    inStock: true,
  },
  {
    id: 'razer-gold',
    brand: 'Razer Gold',
    name: 'Razer Gold PIN',
    category: 'gaming',
    region: 'Global (USD)',
    currency: 'USD',
    denominations: STANDARD_DENOMINATIONS,
    description:
      'Créditos universales para recargar más de 4.000 juegos: Free Fire, PUBG Mobile, Valorant, Mobile Legends y muchos más.',
    redeemSteps: defaultRedeemSteps('Razer Gold', 'gold.razer.com › Recargar › Razer Gold PIN'),
    tags: ['free fire', 'pubg', 'valorant', 'mobile legends', 'diamantes', 'juegos'],
    theme: { from: '#161C16', to: '#050605', accent: '#44D62C' },
    isNew: true,
    inStock: false,
  },
  {
    id: 'netflix',
    brand: 'Netflix',
    name: 'Netflix Gift Card',
    category: 'streaming',
    region: 'Estados Unidos',
    currency: 'USD',
    denominations: STANDARD_DENOMINATIONS,
    description:
      'Paga tu membresía de Netflix sin tarjeta de crédito. Series, películas y documentales ilimitados.',
    redeemSteps: defaultRedeemSteps('Netflix', 'netflix.com/redeem'),
    tags: ['series', 'películas', 'streaming', 'membresía', 'suscripción'],
    theme: { from: '#1F080A', to: '#08080A', accent: '#E50914' },
    isPopular: true,
    inStock: true,
  },
  {
    id: 'spotify',
    brand: 'Spotify',
    name: 'Spotify Premium',
    category: 'streaming',
    region: 'Estados Unidos',
    currency: 'USD',
    denominations: STANDARD_DENOMINATIONS,
    description:
      'Música sin anuncios, descargas para escuchar sin conexión y saltos ilimitados con Spotify Premium.',
    redeemSteps: defaultRedeemSteps('Spotify', 'spotify.com/redeem'),
    tags: ['música', 'podcast', 'premium', 'streaming', 'suscripción'],
    theme: { from: '#1DB954', to: '#0A3618', accent: '#7CFFA9' },
    inStock: true,
  },
  {
    id: 'amazon',
    brand: 'Amazon',
    name: 'Amazon.com Gift Card',
    category: 'tiendas',
    region: 'Estados Unidos',
    currency: 'USD',
    denominations: STANDARD_DENOMINATIONS,
    description:
      'Saldo para comprar millones de productos en Amazon.com: tecnología, hogar, moda, libros y mucho más.',
    redeemSteps: defaultRedeemSteps(
      'Amazon.com',
      'Cuenta › Tarjetas de regalo › Canjear una tarjeta de regalo'
    ),
    tags: ['compras', 'tienda', 'kindle', 'prime', 'online'],
    theme: { from: '#FF9900', to: '#9A3F00', accent: '#FFD07A' },
    isPopular: true,
    inStock: false,
  },
  {
    id: 'apple',
    brand: 'Apple',
    name: 'Apple Gift Card',
    category: 'apps',
    region: 'Estados Unidos',
    currency: 'USD',
    denominations: STANDARD_DENOMINATIONS,
    description:
      'Úsala en App Store, Apple Music, iCloud+, Apple TV+, Apple Arcade y más. Un solo saldo para todo el ecosistema Apple.',
    redeemSteps: defaultRedeemSteps(
      'tu Apple ID',
      'App Store › tu foto de perfil › Canjear tarjeta o código'
    ),
    tags: ['app store', 'itunes', 'icloud', 'apple music', 'iphone', 'ipad', 'mac'],
    theme: { from: '#7B2FF7', to: '#F1076A', accent: '#FFB2D9' },
    isPopular: true,
    inStock: false,
  },
  {
    id: 'google-play',
    brand: 'Google Play',
    name: 'Google Play Gift Card',
    category: 'apps',
    region: 'Estados Unidos',
    currency: 'USD',
    denominations: STANDARD_DENOMINATIONS,
    description:
      'Saldo para apps, juegos, películas y libros en Google Play. Perfecta para usuarios de Android.',
    redeemSteps: defaultRedeemSteps(
      'Google',
      'Play Store › Perfil › Pagos y suscripciones › Canjear código'
    ),
    tags: ['android', 'apps', 'juegos', 'play store', 'google'],
    theme: { from: '#FFFFFF', to: '#F1F5F9', accent: '#4285F4', isLight: true },
    isPopular: true,
    inStock: true,
  },
  {
    id: 'uber',
    brand: 'Uber',
    name: 'Uber & Uber Eats',
    category: 'viajes',
    region: 'Estados Unidos',
    currency: 'USD',
    denominations: STANDARD_DENOMINATIONS,
    description:
      'Saldo para viajes en Uber y pedidos en Uber Eats. Ideal para regalar a quien vive o viaja a EE. UU.',
    redeemSteps: defaultRedeemSteps('Uber', 'Billetera › Agregar método de pago › Tarjeta de regalo'),
    tags: ['viajes', 'comida', 'delivery', 'eats', 'transporte'],
    theme: { from: '#242428', to: '#070709', accent: '#FFFFFF' },
    inStock: true,
  },
];

export const GIFT_CARDS: GiftCard[] = [
  ...CORE_FLAGSHIP_CARDS,
  ...CATALOG_BRANDS_A_TO_L,
  ...CATALOG_BRANDS_M_TO_Z,
];

const CARD_BY_ID = new Map<string, GiftCard>(GIFT_CARDS.map((card) => [card.id, card]));

/** Curated top brands showcased in the homepage marquee and platform index. */
export const SHOWCASE_HIGHLIGHT_IDS: string[] = [
  'playstation-store',
  'xbox',
  'nintendo-eshop',
  'netflix',
  'spotify',
  'google-play',
  'target',
  'best-buy',
  'uber-eats',
  'lego',
  'airbnb',
  'openai-chatgpt',
  'discord',
  'starbucks',
  'doordash',
  'sephora',
  'steam',
  'amazon',
  'apple',
  'razer-gold',
];

export const SHOWCASE_HIGHLIGHT_CARDS: GiftCard[] = SHOWCASE_HIGHLIGHT_IDS.map((id) => CARD_BY_ID.get(id)).filter(
  (c): c is GiftCard => Boolean(c)
);

// =========================================
// HELPERS
// =========================================

export function getGiftCardById(id: string): GiftCard | undefined {
  return CARD_BY_ID.get(id);
}

export function getCategoryInfo(id: GiftCardCategory): CategoryInfo | undefined {
  return CATEGORIES.find((c) => c.id === id);
}

export function getCategoryLabel(id: GiftCardCategory): string {
  return getCategoryInfo(id)?.label ?? id;
}

export function getMinDenomination(card: GiftCard): number {
  return Math.min(...card.denominations);
}

export function isGiftCardCategory(value: string | null | undefined): value is GiftCardCategory {
  return !!value && CATEGORIES.some((c) => c.id === value);
}

export function searchGiftCards(query: string, category?: GiftCardCategory): GiftCard[] {
  const normalizedQuery = query.toLowerCase().trim();

  return GIFT_CARDS.filter((card) => {
    if (category && card.category !== category) return false;
    if (!normalizedQuery) return true;

    const haystack = [
      card.name,
      card.brand,
      card.description,
      getCategoryLabel(card.category),
      card.region,
      ...card.tags,
    ]
      .join(' ')
      .toLowerCase();

    return normalizedQuery.split(/\s+/).every((word) => haystack.includes(word));
  });
}

export function formatPrice(price: number): string {
  const rounded = roundCurrency(price);
  const hasCents = Math.round(rounded * 100) % 100 !== 0;
  return `$${rounded.toLocaleString('en-US', {
    minimumFractionDigits: hasCents ? 2 : 0,
    maximumFractionDigits: 2,
  })}`;
}
