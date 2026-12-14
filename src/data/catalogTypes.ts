export type GiftCardCategory =
  | 'gaming'
  | 'streaming'
  | 'tiendas'
  | 'restaurantes'
  | 'viajes'
  | 'apps';

export interface GiftCardTheme {
  /** Gradient start (hex) */
  from: string;
  /** Gradient end (hex) */
  to: string;
  /** Brand accent used for glows and highlights (hex) */
  accent: string;
  /** Uses dark typography and clean porcelain sheen for white/light cards */
  isLight?: boolean;
}

export interface GiftCard {
  id: string;
  brand: string;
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

export const STANDARD_DENOMINATIONS = [10, 20, 50, 100];

export function defaultRedeemSteps(platform: string, where: string): string[] {
  return [
    'Recibe tu código digital por WhatsApp o correo electrónico.',
    `Inicia sesión o abre tu cuenta en ${platform}.`,
    `Ve a ${where} e ingresa el código de tu tarjeta.`,
    'El saldo queda disponible al instante para usar en tu compra.',
  ];
}

export interface CompactCardSpec {
  id: string;
  brand: string;
  name?: string;
  category: GiftCardCategory;
  region?: string;
  description: string;
  where?: string;
  tags: string[];
  theme: GiftCardTheme;
  isPopular?: boolean;
  isNew?: boolean;
}

export function buildCard(spec: CompactCardSpec): GiftCard {
  return {
    id: spec.id,
    brand: spec.brand,
    name: spec.name ?? `${spec.brand} Gift Card`,
    category: spec.category,
    region: spec.region ?? 'Estados Unidos',
    currency: 'USD',
    denominations: STANDARD_DENOMINATIONS,
    description: spec.description,
    redeemSteps: defaultRedeemSteps(
      spec.brand,
      spec.where ?? 'la sección de pago o Tarjetas de regalo al finalizar tu pedido'
    ),
    tags: spec.tags,
    theme: spec.theme,
    isPopular: spec.isPopular,
    isNew: spec.isNew,
    inStock: true,
  };
}
