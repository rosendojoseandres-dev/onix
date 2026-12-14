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
          <div className="relative text-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 -top-6 -translate-x-1/2 w-[340px] sm:w-[540px] h-[140px] sm:h-[220px]"
              style={{
                background: 'radial-gradient(ellipse, rgba(16, 185, 129, 0.16) 0%, transparent 70%)',
              }}
            />
            <h1 className="relative text-[25px] sm:text-5xl md:text-6xl font-semibold tracking-tight mb-5 text-[#f4f4f4] leading-[1.3] sm:leading-[1.2]">
              Hasta{' '}
              <span
                className="inline-flex items-center whitespace-nowrap align-baseline px-3.5 sm:px-6 pt-0.5 pb-1 sm:pt-1 sm:pb-2 ml-1 rounded-full font-semibold text-[#6EE7B7]"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(16, 185, 129, 0.22) 0%, rgba(5, 150, 105, 0.10) 100%)',
                  border: '1.5px solid rgba(52, 211, 153, 0.48)',
                  boxShadow: '0 0 42px -6px rgba(16, 185, 129, 0.45)',
                }}
              >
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
