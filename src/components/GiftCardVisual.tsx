'use client';

import { formatPrice, type GiftCard } from '@/data/giftCards';

type VisualSize = 'xs' | 'sm' | 'card' | 'md' | 'lg';

interface GiftCardVisualProps {
  card: GiftCard;
  /** Amount shown on the card. If omitted, shows the currency only. */
  amount?: number;
  size?: VisualSize;
  className?: string;
  /** Adds the moving shine effect on hover (requires a `group` parent). */
  shine?: boolean;
  /** Hides the top-right ONIX mark when an external badge sits in that corner. */
  hideCornerMark?: boolean;
}

const SIZE_STYLES: Record<
  VisualSize,
  { radius: string; pad: string; wordmark: string; amount: string; label: string; onix: string; chip: string }
> = {
  xs: {
    radius: 'rounded-lg',
    pad: 'p-1.5',
    wordmark: 'text-[8px]',
    amount: 'text-[9px]',
    label: 'hidden',
    onix: 'hidden',
    chip: 'hidden',
  },
  sm: {
    radius: 'rounded-xl',
    pad: 'p-3',
    wordmark: 'text-sm',
    amount: 'text-base',
    label: 'text-[7px]',
    onix: 'text-[7px]',
    chip: 'w-5 h-4',
  },
  card: {
    radius: 'rounded-xl sm:rounded-2xl',
    pad: 'p-2.5 sm:p-5',
    wordmark: 'text-xs sm:text-xl',
    amount: 'text-sm sm:text-2xl',
    label: 'text-[6.5px] sm:text-[9px]',
    onix: 'text-[6.5px] sm:text-[9px]',
    chip: 'w-4 h-3 sm:w-7 sm:h-5',
  },
  md: {
    radius: 'rounded-2xl',
    pad: 'p-4 sm:p-5',
    wordmark: 'text-lg sm:text-xl',
    amount: 'text-xl sm:text-2xl',
    label: 'text-[8px] sm:text-[9px]',
    onix: 'text-[8px] sm:text-[9px]',
    chip: 'w-7 h-5',
  },
  lg: {
    radius: 'rounded-3xl',
    pad: 'p-6 sm:p-8',
    wordmark: 'text-2xl sm:text-4xl',
    amount: 'text-3xl sm:text-5xl',
    label: 'text-[10px] sm:text-xs',
    onix: 'text-[10px] sm:text-xs',
    chip: 'w-9 h-7 sm:w-11 sm:h-8',
  },
};

export default function GiftCardVisual({
  card,
  amount,
  size = 'md',
  className = '',
  shine = false,
  hideCornerMark = false,
}: GiftCardVisualProps) {
  const s = SIZE_STYLES[size];
  const { from, to, accent } = card.theme;

  return (
    <div
      className={`relative w-full aspect-[1.586/1] overflow-hidden ${s.radius} border border-white/15 shadow-[0_18px_36px_-15px_rgba(0,0,0,0.7)] ${className}`}
      style={{ background: `linear-gradient(135deg, ${from} 0%, ${to} 100%)` }}
    >
      {/* Zero-cost radial accent glow (replaces GPU-heavy filter:blur-3xl across 50+ cards) */}
      <div
        className="absolute inset-0 opacity-45 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 88% 14%, ${accent} 0%, transparent 62%)`,
        }}
      />

      {/* Decorative concentric rings */}
      <svg
        className="absolute -bottom-1/2 -left-1/4 w-[90%] h-[150%] opacity-[0.12] pointer-events-none"
        viewBox="0 0 200 200"
        fill="none"
        aria-hidden="true"
      >
        {[30, 50, 70, 90].map((r) => (
          <circle key={r} cx="100" cy="100" r={r} stroke="white" strokeWidth="0.8" />
        ))}
      </svg>

      {/* Fine grain / sheen */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.18] via-transparent to-black/30 pointer-events-none" />

      {/* Hover shine */}
      {shine && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 -left-full h-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-[400%]" />
        </div>
      )}

      {/* Content */}
      <div className={`relative z-10 h-full flex flex-col justify-between ${s.pad}`}>
        <div className="flex items-start justify-between gap-2">
          <span
            className={`${s.wordmark} font-bold text-white leading-none [text-shadow:0_1px_2px_rgba(0,0,0,0.3)] ${
              card.wordmarkUppercase ? 'uppercase tracking-[0.12em]' : 'tracking-tight'
            }`}
          >
            {card.wordmark}
          </span>
          {!hideCornerMark && (
            <span className={`${s.onix} font-light tracking-[0.3em] text-white/70 leading-none`}>ONIX</span>
          )}
        </div>

        {/* Chip */}
        <div
          className={`${s.chip} rounded-[4px] border border-white/30 bg-gradient-to-br from-white/40 to-white/5`}
          aria-hidden="true"
        />

        <div className="flex items-end justify-between gap-2">
          <div className={`${s.label} tracking-wide text-white/75 font-medium leading-tight`}>
            Tarjeta de regalo
            <br />
            <span className="text-white/55 font-normal">Digital · {card.region}</span>
          </div>
          <span className={`${s.amount} font-bold text-white leading-none tabular-nums [text-shadow:0_1px_3px_rgba(0,0,0,0.35)]`}>
            {amount !== undefined ? formatPrice(amount) : card.currency}
          </span>
        </div>
      </div>
    </div>
  );
}
