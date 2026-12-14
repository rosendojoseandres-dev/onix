import Navbar from '@/components/Navbar';
import GiftCardHeroShowcase from '@/components/GiftCardHeroShowcase';
import GamingShowcase from '@/components/GamingShowcase';
import ProductMarquee from '@/components/ProductMarquee';
import Footer from '@/components/Footer';
import ScrollBackground from '@/components/ScrollBackground';
import EntertainmentShowcase from '@/components/EntertainmentShowcase';
import ProductGrid from '@/components/ProductGrid';
import FeaturedProductsGrid from '@/components/FeaturedProductsGrid';

export default function Home() {
  return (
    <>
      <ScrollBackground />

      <main className="min-h-screen overflow-x-clip relative">
        <Navbar />

        {/* Hub principal sin textos superiores ni botones */}
        <GiftCardHeroShowcase>
          <div className="text-center">
            <h1 className="text-[26px] sm:text-5xl md:text-6xl font-semibold tracking-tight mb-5 text-[#f4f4f4] leading-[1.24] sm:leading-[1.18]">
              Hasta{' '}
              <span className="inline-block whitespace-nowrap align-baseline px-2.5 sm:px-4 py-0.5 sm:py-1 mx-0.5 rounded-xl sm:rounded-2xl bg-gradient-to-r from-emerald-400 via-emerald-300 to-teal-300 text-zinc-950 font-bold -rotate-1 ring-1 ring-inset ring-white/45 shadow-[0_0_38px_-6px_rgba(52,211,153,0.55)]">
                15% de descuento
              </span>
              <br />
              en todo diciembre.
            </h1>
            <p className="text-zinc-400 text-sm sm:text-base md:text-lg leading-relaxed max-w-xl mx-auto">
              Ahorra en tus tarjetas de PlayStation, Xbox, Steam, Netflix, Amazon y más: 8% en las de $10, 10% en las de $20 y $50, y 15% en las de $100. Recibe tu código original al instante por WhatsApp.
            </p>
          </div>
        </GiftCardHeroShowcase>

        {/* Tarjetas destacadas */}
        <FeaturedProductsGrid />

        {/* Carrusel infinito */}
        <ProductMarquee />

        {/* Sección gaming */}
        <GamingShowcase />

        {/* Sección streaming, apps y compras */}
        <EntertainmentShowcase />

        {/* Índice completo de plataformas */}
        <ProductGrid />

        <Footer />
      </main>
    </>
  );
}
