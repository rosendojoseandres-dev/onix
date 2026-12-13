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

      <main className="min-h-screen overflow-x-hidden relative">
        <Navbar />

        {/* Hub principal sin textos superiores ni botones */}
        <GiftCardHeroShowcase>
          <div className="text-center">
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-semibold tracking-tight mb-5 text-[#f4f4f4] leading-[1.08]">
              Saldo global.
              <br />
              Código al instante.
            </h1>
            <p className="text-zinc-400 text-sm sm:text-base md:text-lg leading-relaxed max-w-xl mx-auto">
              Tarjetas de regalo digitales de PlayStation, Xbox, Steam, Apple, Netflix, Amazon y más. Paga en tu moneda y recibe tu PIN original por correo y WhatsApp.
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
