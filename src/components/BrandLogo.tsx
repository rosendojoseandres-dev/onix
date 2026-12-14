import React from 'react';
import { renderIconicSquareLogo } from './logos/IconicBrandLogos';
import { isWideBrandEmblem, renderStylizedBrandEmblem } from './logos/StylizedBrandEmblems';

interface BrandLogoProps {
  cardId: string;
  brandName?: string;
  isLightCard?: boolean;
  className?: string;
}

export function isWideBrandLogo(cardId: string): boolean {
  return cardId === 'uber' || isWideBrandEmblem(cardId);
}

/**
 * Official brand logos and custom brand emblems rendered as crisp inline SVGs.
 */
export default function BrandLogo({
  cardId,
  brandName = '',
  isLightCard = false,
  className = '',
}: BrandLogoProps) {
  const square = renderIconicSquareLogo(cardId, className);
  if (square) return square;

  const stylized = renderStylizedBrandEmblem(cardId, className);
  if (stylized) return stylized;

  if (!brandName) return null;

  return (
    <svg viewBox="0 0 140 54" fill="none" className={className} aria-hidden="true">
      <text
        x="70"
        y="32"
        textAnchor="middle"
        fill={isLightCard ? '#111827' : '#FFFFFF'}
        fontSize={brandName.length > 12 ? '13' : '17'}
        fontWeight="700"
        letterSpacing="0.8"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
      >
        {brandName}
      </text>
    </svg>
  );
}
