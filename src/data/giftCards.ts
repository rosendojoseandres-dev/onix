import {
  Gamepad2,
  Tv,
  ShoppingCart,
  Sparkles,
  LayoutGrid,
  type LucideIcon,
} from 'lucide-react';

// =========================================
// TYPES
// =========================================

export type GiftCardCategory = 'gaming' | 'streaming' | 'tiendas' | 'apps';

export interface GiftCardTheme {
  /** Gradient start (hex) */
  from: string;
  /** Gradient end (hex) */
  to: string;
  /** Brand accent used for glows and highlights (hex) */
  accent: string;
}

export interface GiftCard {
  id: string;
  brand: string;
  /** Wordmark shown on the card artwork */
  wordmark: string;
  /** Uppercase wordmark with wide tracking (e.g. STEAM, NETFLIX) */
  wordmarkUppercase?: boolean;
  name: string;
  category: GiftCardCategory;
  /** Region where the code can be redeemed */
  region: string;
  currency: 'USD';
  /** Available face values in USD */
  denominations: number[];
  description: string;
  redeemSteps: string[];
  tags: string[];
  theme: GiftCardTheme;
  isPopular?: boolean;
  isNew?: boolean;
  inStock: boolean;
}

export interface CategoryInfo {
  id: GiftCardCategory;
  label: string;
  description: string;
  icon: LucideIcon;
}

// =========================================
// PRICING
// =========================================

/**
 * Service fee applied over the face value of the card.
 * 0 = the customer pays exactly the card value.
 * Change this single value to apply a margin to the whole catalog.
 */
export const SERVICE_FEE_RATE = 0;

export function getUnitPrice(amount: number): number {
  return Math.round(amount * (1 + SERVICE_FEE_RATE) * 100) / 100;
}

// =========================================
// CATEGORIES
// =========================================

export const CATEGORIES: CategoryInfo[] = [
  { id: 'gaming', label: 'Gaming', description: 'PlayStation, Xbox, Steam y más', icon: Gamepad2 },
  { id: 'streaming', label: 'Streaming', description: 'Series, películas y música', icon: Tv },
  { id: 'tiendas', label: 'Tiendas', description: 'Compras y servicios', icon: ShoppingCart },
  { id: 'apps', label: 'Apps', description: 'App Store y Google Play', icon: Sparkles },
];

export const ALL_CATEGORIES_ICON = LayoutGrid;

// =========================================
// CATALOG
// =========================================

const DEFAULT_REDEEM_STEPS = (platform: string, where: string): string[] => [
  `Recibe tu código digital por correo electrónico y WhatsApp.`,
  `Inicia sesión en tu cuenta de ${platform}.`,
  `Ve a ${where} e ingresa el código.`,
  `El saldo se acredita al instante en tu cuenta.`,
];

export const GIFT_CARDS: GiftCard[] = [
  {
    id: 'playstation-store',
    brand: 'PlayStation',
    wordmark: 'PlayStation',
    name: 'PlayStation Store',
    category: 'gaming',
    region: 'Estados Unidos',
    currency: 'USD',
    denominations: [10, 25, 50, 75, 100],
    description:
      'Saldo para PlayStation Store: compra juegos, expansiones, monedas virtuales y suscripciones de PlayStation Plus en PS5 y PS4.',
    redeemSteps: DEFAULT_REDEEM_STEPS('PlayStation Network', 'Configuración › Usuarios y cuentas › Cuenta › Monedero › Canjear código'),
    tags: ['psn', 'ps5', 'ps4', 'sony', 'playstation plus', 'juegos', 'consola'],
    theme: { from: '#0070D1', to: '#00205B', accent: '#5AB0FF' },
    isPopular: true,
    inStock: true,
  },
  {
    id: 'xbox',
    brand: 'Xbox',
    wordmark: 'XBOX',
    wordmarkUppercase: true,
    name: 'Xbox Gift Card',
    category: 'gaming',
    region: 'Estados Unidos',
    currency: 'USD',
    denominations: [10, 15, 25, 50, 100],
    description:
      'Saldo para Microsoft Store: juegos, contenido descargable, Game Pass y apps para Xbox Series X|S, Xbox One y Windows.',
    redeemSteps: DEFAULT_REDEEM_STEPS('Microsoft', 'redeem.microsoft.com o Tienda › Canjear'),
    tags: ['microsoft', 'game pass', 'series x', 'series s', 'juegos', 'consola'],
    theme: { from: '#107C10', to: '#052B05', accent: '#7FE07F' },
    isPopular: true,
    inStock: true,
  },
  {
    id: 'steam',
    brand: 'Steam',
    wordmark: 'STEAM',
    wordmarkUppercase: true,
    name: 'Steam Wallet',
    category: 'gaming',
    region: 'Global (USD)',
    currency: 'USD',
    denominations: [5, 10, 20, 50, 100],
    description:
      'Fondos para tu cartera de Steam. Compra juegos de PC, objetos dentro del juego, software y hardware en la tienda de Valve.',
    redeemSteps: DEFAULT_REDEEM_STEPS('Steam', 'Tu cuenta › Añadir fondos › Canjear código de cartera'),
    tags: ['valve', 'pc', 'juegos', 'wallet', 'cartera', 'counter strike', 'dota'],
    theme: { from: '#2A475E', to: '#0B141E', accent: '#66C0F4' },
    isPopular: true,
    inStock: true,
  },
  {
    id: 'nintendo-eshop',
    brand: 'Nintendo',
    wordmark: 'Nintendo eShop',
    name: 'Nintendo eShop',
    category: 'gaming',
    region: 'Estados Unidos',
    currency: 'USD',
    denominations: [10, 20, 35, 50],
    description:
      'Saldo para Nintendo eShop: descarga juegos completos, DLC y Nintendo Switch Online para tu Nintendo Switch.',
    redeemSteps: DEFAULT_REDEEM_STEPS('Nintendo', 'Nintendo eShop › Ingresar código'),
    tags: ['switch', 'mario', 'zelda', 'juegos', 'consola', 'eshop'],
    theme: { from: '#E60012', to: '#5C0007', accent: '#FF7A84' },
    inStock: true,
  },
  {
    id: 'roblox',
    brand: 'Roblox',
    wordmark: 'ROBLOX',
    wordmarkUppercase: true,
    name: 'Roblox Gift Card',
    category: 'gaming',
    region: 'Global (USD)',
    currency: 'USD',
    denominations: [10, 25, 50],
    description:
      'Obtén Robux o una suscripción Roblox Premium. Incluye un objeto virtual exclusivo al canjear la tarjeta.',
    redeemSteps: DEFAULT_REDEEM_STEPS('Roblox', 'roblox.com/redeem'),
    tags: ['robux', 'premium', 'juegos', 'niños'],
    theme: { from: '#3B3F46', to: '#0E0F11', accent: '#E2231A' },
    isNew: true,
    inStock: true,
  },
  {
    id: 'razer-gold',
    brand: 'Razer Gold',
    wordmark: 'Razer Gold',
    name: 'Razer Gold PIN',
    category: 'gaming',
    region: 'Global (USD)',
    currency: 'USD',
    denominations: [5, 10, 20, 50, 100],
    description:
      'Créditos universales para recargar más de 4.000 juegos: Free Fire, PUBG Mobile, Valorant, Mobile Legends y muchos más.',
    redeemSteps: DEFAULT_REDEEM_STEPS('Razer Gold', 'gold.razer.com › Recargar › Razer Gold PIN'),
    tags: ['free fire', 'pubg', 'valorant', 'mobile legends', 'diamantes', 'juegos'],
    theme: { from: '#1A1A1A', to: '#000000', accent: '#44D62C' },
    isNew: true,
    inStock: true,
  },
  {
    id: 'netflix',
    brand: 'Netflix',
    wordmark: 'NETFLIX',
    wordmarkUppercase: true,
    name: 'Netflix Gift Card',
    category: 'streaming',
    region: 'Estados Unidos',
    currency: 'USD',
    denominations: [25, 50, 100],
    description:
      'Paga tu membresía de Netflix sin tarjeta de crédito. Series, películas y documentales ilimitados.',
    redeemSteps: DEFAULT_REDEEM_STEPS('Netflix', 'netflix.com/redeem'),
    tags: ['series', 'películas', 'streaming', 'membresía', 'suscripción'],
    theme: { from: '#B20710', to: '#141414', accent: '#E50914' },
    isPopular: true,
    inStock: true,
  },
  {
    id: 'spotify',
    brand: 'Spotify',
    wordmark: 'Spotify',
    name: 'Spotify Premium',
    category: 'streaming',
    region: 'Estados Unidos',
    currency: 'USD',
    denominations: [10, 30, 60],
    description:
      'Música sin anuncios, descargas para escuchar sin conexión y saltos ilimitados con Spotify Premium.',
    redeemSteps: DEFAULT_REDEEM_STEPS('Spotify', 'spotify.com/redeem'),
    tags: ['música', 'podcast', 'premium', 'streaming', 'suscripción'],
    theme: { from: '#1DB954', to: '#0B3D1C', accent: '#7CFFA9' },
    inStock: true,
  },
  {
    id: 'amazon',
    brand: 'Amazon',
    wordmark: 'amazon',
    name: 'Amazon.com Gift Card',
    category: 'tiendas',
    region: 'Estados Unidos',
    currency: 'USD',
    denominations: [10, 25, 50, 100, 200],
    description:
      'Saldo para comprar millones de productos en Amazon.com: tecnología, hogar, moda, libros y mucho más.',
    redeemSteps: DEFAULT_REDEEM_STEPS('Amazon.com', 'Cuenta › Tarjetas de regalo › Canjear una tarjeta de regalo'),
    tags: ['compras', 'tienda', 'kindle', 'prime', 'online'],
    theme: { from: '#232F3E', to: '#0B1017', accent: '#FF9900' },
    isPopular: true,
    inStock: true,
  },
  {
    id: 'uber',
    brand: 'Uber',
    wordmark: 'Uber',
    name: 'Uber & Uber Eats',
    category: 'tiendas',
    region: 'Estados Unidos',
    currency: 'USD',
    denominations: [25, 50, 100],
    description:
      'Saldo para viajes en Uber y pedidos en Uber Eats. Ideal para regalar a quien vive o viaja a EE. UU.',
    redeemSteps: DEFAULT_REDEEM_STEPS('Uber', 'Billetera › Agregar método de pago › Tarjeta de regalo'),
    tags: ['viajes', 'comida', 'delivery', 'eats', 'transporte'],
    theme: { from: '#2B2B2B', to: '#000000', accent: '#FFFFFF' },
    inStock: false,
  },
  {
    id: 'apple',
    brand: 'Apple',
    wordmark: 'Apple Gift Card',
    name: 'Apple Gift Card',
    category: 'apps',
    region: 'Estados Unidos',
    currency: 'USD',
    denominations: [10, 25, 50, 100],
    description:
      'Úsala en App Store, Apple Music, iCloud+, Apple TV+, Apple Arcade y más. Un solo saldo para todo el ecosistema Apple.',
    redeemSteps: DEFAULT_REDEEM_STEPS('tu Apple ID', 'App Store › tu foto de perfil › Canjear tarjeta o código'),
    tags: ['app store', 'itunes', 'icloud', 'apple music', 'iphone', 'ipad', 'mac'],
    theme: { from: '#7B2FF7', to: '#F1076A', accent: '#FFB2D9' },
    isPopular: true,
    inStock: true,
  },
  {
    id: 'google-play',
    brand: 'Google Play',
    wordmark: 'Google Play',
    name: 'Google Play Gift Card',
    category: 'apps',
    region: 'Estados Unidos',
    currency: 'USD',
    denominations: [10, 15, 25, 50, 100],
    description:
      'Saldo para apps, juegos, películas y libros en Google Play. Perfecta para usuarios de Android.',
    redeemSteps: DEFAULT_REDEEM_STEPS('Google', 'Play Store › Perfil › Pagos y suscripciones › Canjear código'),
    tags: ['android', 'apps', 'juegos', 'play store', 'google'],
    theme: { from: '#01875F', to: '#0B2F5B', accent: '#4FC3F7' },
    inStock: true,
  },
];

// =========================================
// HELPERS
// =========================================

export function getGiftCardById(id: string): GiftCard | undefined {
  return GIFT_CARDS.find((card) => card.id === id);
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
  const hasCents = Math.round(price * 100) % 100 !== 0;
  return `$${price.toLocaleString('en-US', {
    minimumFractionDigits: hasCents ? 2 : 0,
    maximumFractionDigits: 2,
  })}`;
}
