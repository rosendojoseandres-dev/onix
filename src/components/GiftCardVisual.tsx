'use client';

import type { GiftCard } from '@/data/giftCards';
import BrandLogo from './BrandLogo';

type VisualSize = 'xs' | 'sm' | 'card' | 'md' | 'lg';

interface GiftCardVisualProps {
  card: GiftCard;
  size?: VisualSize;
  className?: string;
  /** Adds the moving shine effect on hover (requires a `group` parent). */
  shine?: boolean;
  /** Hides the top-right ONIX mark when an external badge sits in that corner. */
  hideCornerMark?: boolean;
}

const SIZE_STYLES: Record<
  VisualSize,
  { radius: string; pad: string; logo: string; brandName: string; label: string; onix: string }
> = {
  xs: {
    radius: 'rounded-lg',
    pad: 'p-1.5',
    logo: 'w-5 h-5',
    brandName: 'hidden',
    label: 'hidden',
    onix: 'hidden',
  },
  sm: {
    radius: 'rounded-xl',
    pad: 'p-3',
    logo: 'w-9 h-9',
    brandName: 'text-xs',
    label: 'text-[7px]',
    onix: 'text-[7px]',
  },
  card: {
    radius: 'rounded-xl sm:rounded-2xl',
    pad: 'p-2.5 sm:p-4',
    logo: 'w-8 h-8 sm:w-14 sm:h-14',
    brandName: 'text-xs sm:text-base',
    label: 'text-[6.5px] sm:text-[9px]',
    onix: 'text-[6.5px] sm:text-[9px]',
  },
  md: {
    radius: 'rounded-2xl',
    pad: 'p-4 sm:p-5',
    logo: 'w-14 h-14 sm:w-16 sm:h-16',
    brandName: 'text-base sm:text-lg',
    label: 'text-[8px] sm:text-[9px]',
    onix: 'text-[8px] sm:text-[9px]',
  },
  lg: {
    radius: 'rounded-3xl',
    pad: 'p-6 sm:p-8',
    logo: 'w-20 h-20 sm:w-28 sm:h-28',
    brandName: 'text-lg sm:text-2xl',
    label: 'text-[10px] sm:text-xs',
    onix: 'text-[10px] sm:text-xs',
  },
};

export default function GiftCardVisual({
  card,
  size = 'md',
  className = '',
  shine = false,
  hideCornerMark = false,
}: GiftCardVisualProps) {
  const s = SIZE_STYLES[size];
  const { from, to, accent, isLight = false } = card.theme;
  const isWideWordmark = card.id === 'uber';

  return (
    <div
      className={`relative w-full aspect-[1.586/1] overflow-hidden ${s.radius} ${
        isLight ? 'border border-black/10 ring-1 ring-white/80' : 'border border-white/15'
      } shadow-[0_18px_36px_-15px_rgba(0,0,0,0.7)] ${className}`}
      style={{ background: `linear-gradient(135deg, ${from} 0%, ${to} 100%)` }}
    >
      {/* Zero-cost radial accent glow */}
      <div
        className={`absolute inset-0 ${isLight ? 'opacity-[0.08]' : 'opacity-40'} pointer-events-none`}
        style={{
          background: `radial-gradient(circle at 50% 45%, ${accent} 0%, transparent 65%)`,
        }}
      />

      {/* Subtle ambient sheen */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${
          isLight
            ? 'from-white/70 via-transparent to-slate-900/[0.06]'
            : 'from-white/[0.14] via-transparent to-black/35'
        } pointer-events-none`}
      />

      {/* Hover shine */}
      {shine && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div
            className={`absolute top-0 -left-full h-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent ${
              isLight ? 'via-white/80' : 'via-white/20'
            } to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-[400%]`}
          />
        </div>
      )}

      {/* Centered Original Brand Logo — independent absolute layer so title size never affects logo size */}
      <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
        <BrandLogo
          cardId={card.id}
          className={`${s.logo} ${isWideWordmark ? 'scale-125' : ''}`}
        />
      </div>

      {/* Perimeter framing (no dollar amount printed on card) */}
      <div className={`relative z-10 h-full flex flex-col justify-between ${s.pad}`}>
        <div className="flex items-start justify-between gap-2">
          <span
            className={`${s.brandName} ${
              isLight ? 'text-zinc-900' : 'text-white/90'
            } font-semibold tracking-tight leading-none truncate max-w-[72%]`}
          >
            {card.brand}
          </span>
          {!hideCornerMark && (
            <span
              className={`${s.onix} ${
                isLight ? 'font-normal text-zinc-500' : 'font-light text-white/65'
              } tracking-[0.3em] leading-none shrink-0`}
            >
              ONIX
            </span>
          )}
        </div>

        <div className="flex items-end justify-between gap-2">
          <span className={`${s.label} ${isLight ? 'text-zinc-600' : 'text-white/65'} font-medium leading-none`}>
            Tarjeta de regalo
          </span>
          <span className={`${s.label} ${isLight ? 'text-zinc-500' : 'text-white/50'} font-normal leading-none`}>
            {card.region}
          </span>
        </div>
      </div>
    </div>
  );
}
