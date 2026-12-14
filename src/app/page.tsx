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
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-semibold tracking-tight mb-5 text-[#f4f4f4] leading-[1.08]">
              Hasta 15% de descuento.
              <br />
              Todo diciembre.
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
