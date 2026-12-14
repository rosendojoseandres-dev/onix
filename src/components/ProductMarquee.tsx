'use client';

import Link from 'next/link';
import { SHOWCASE_HIGHLIGHT_CARDS, getCategoryLabel } from '@/data/giftCards';
import GiftCardVisual from './GiftCardVisual';

export default function ProductMarquee() {
  return (
    <section className="relative w-full py-12 md:py-16 bg-transparent overflow-hidden flex flex-col justify-center">
      <div className="flex overflow-hidden flex-nowrap group [mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)]">
        {[0, 1].map((loopIdx) => (
          <div
            key={loopIdx}
            className="flex w-max gap-4 md:gap-6 pr-4 md:pr-6 animate-onix-marquee group-hover:[animation-play-state:paused]"
            aria-hidden={loopIdx === 1 ? 'true' : undefined}
          >
            {SHOWCASE_HIGHLIGHT_CARDS.map((card, index) => (
              <Link
                href={`/catalogo/${card.id}`}
                key={`marquee-${loopIdx}-${card.id}-${index}`}
                className="group/card relative flex items-center justify-between bg-zinc-900/75 border border-white/[0.06] rounded-2xl md:rounded-3xl p-4 md:p-6 w-[280px] md:w-[380px] hover:border-white/20 transition-colors duration-300 overflow-hidden shrink-0"
              >
                <div className="flex-1 flex flex-col items-start pr-4 relative z-10 min-w-0">
                  <h3 className="text-base md:text-xl font-semibold tracking-tight text-white mb-0.5 pb-0.5 leading-snug truncate w-full">
                    {card.name}
                  </h3>

                  <p className="text-xs text-zinc-500 mb-3">{card.region}</p>

                  <p className="text-xs md:text-sm font-medium text-zinc-300">
                    {getCategoryLabel(card.category)} · {card.inStock ? 'Digital' : <span className="text-red-400">Agotado</span>}
                  </p>
                </div>

                <div className="w-28 md:w-36 shrink-0 transition-transform duration-300 ease-out group-hover/card:-rotate-1 group-hover/card:scale-[1.03]">
                  <GiftCardVisual card={card} size="xs" />
                </div>
              </Link>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
