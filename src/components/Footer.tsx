'use client';

import { motion } from 'framer-motion';
import { Globe, Mail, MessageCircle, Phone } from 'lucide-react';
import Link from 'next/link';
import type { ComponentType } from 'react';
import {
  CONTACT_EMAIL,
  INSTAGRAM_URL,
  WHATSAPP_DISPLAY,
  buildWhatsAppChatUrl,
} from '@/lib/whatsapp';

const InstagramIcon = ({ size }: { size: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const WHATSAPP_FOOTER_URL = buildWhatsAppChatUrl(
  'Hola ONIX, quiero consultar sobre sus tarjetas de regalo digitales.'
);

export default function Footer() {
  return (
    <footer className="relative bg-zinc-950 border-t border-white/[0.06] overflow-hidden">
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[260px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at top, rgba(255,255,255,0.035) 0%, transparent 70%)' }}
      />

      <div className="relative z-10 max-w-[95%] mx-auto px-4 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="flex flex-col">
            <Link href="/" className="inline-block mb-3">
              <span className="text-2xl sm:text-3xl font-light tracking-[0.15em] text-[#f4f4f4]">ONIX</span>
            </Link>
            <p className="text-zinc-400 text-sm leading-relaxed max-w-xs mb-6">
              Tu tienda de tarjetas de regalo y códigos digitales originales. Entrega inmediata por correo electrónico y WhatsApp.
            </p>
            <div className="flex items-center gap-3">
              <SocialLink href={INSTAGRAM_URL} icon={InstagramIcon} ariaLabel="Instagram de ONIX" external />
              <SocialLink href={WHATSAPP_FOOTER_URL} icon={MessageCircle} ariaLabel="WhatsApp de ONIX" external />
              <SocialLink href={`mailto:${CONTACT_EMAIL}`} icon={Mail} ariaLabel="Correo de ONIX" />
            </div>
          </div>

          {/* Links Column */}
          <div>
            <h4 className="text-white font-semibold mb-6">Explorar</h4>
            <ul className="space-y-4">
              <FooterLink href="/catalogo">Catálogo completo</FooterLink>
              <FooterLink href="/catalogo?categoria=gaming">Gaming y consolas</FooterLink>
              <FooterLink href="/catalogo?categoria=streaming">Cine y streaming</FooterLink>
              <FooterLink href="/catalogo?categoria=tiendas">Moda y tiendas</FooterLink>
              <FooterLink href="/acerca">Acerca de ONIX</FooterLink>
              <FooterLink href="/contacto">Contacto</FooterLink>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="text-white font-semibold mb-6">Atención digital</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-zinc-400 text-sm">
                <Globe size={18} className="text-zinc-400 shrink-0 mt-0.5" />
                <span>
                  Entrega digital inmediata
                  <br />
                  Venezuela y el mundo
                </span>
              </li>
              <li className="flex items-center gap-3 text-zinc-400 text-sm">
                <Phone size={18} className="text-zinc-400 shrink-0" />
                <a
                  href={WHATSAPP_FOOTER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {WHATSAPP_DISPLAY}
                </a>
              </li>
              <li className="flex items-center gap-3 text-zinc-400 text-sm">
                <Mail size={18} className="text-zinc-400 shrink-0" />
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="hover:text-white transition-colors"
                >
                  {CONTACT_EMAIL}
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div>
            <h4 className="text-white font-semibold mb-6">Boletín</h4>
            <p className="text-zinc-400 text-sm mb-4">
              Suscríbete para enterarte de nuevas tarjetas de regalo y promociones exclusivas.
            </p>
            <form className="flex" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Tu correo"
                className="w-full bg-zinc-900/50 border border-white/[0.06] rounded-l-xl px-3.5 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-white/30 transition-colors"
              />
              <button
                type="submit"
                className="bg-white hover:bg-zinc-200 text-black px-3.5 py-2 rounded-r-xl text-xs sm:text-sm font-semibold transition-colors shrink-0"
              >
                Unirse
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 sm:mt-20 pt-8 border-t border-white/[0.06] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-zinc-500 text-xs text-center md:text-left">
            &copy; {new Date().getFullYear()} ONIX · Tarjetas de regalo digitales. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-6 text-xs text-zinc-500">
            <Link href="/legal?seccion=terminos" className="hover:text-zinc-300 transition-colors">
              Términos de servicio
            </Link>
            <Link href="/legal?seccion=privacidad" className="hover:text-zinc-300 transition-colors">
              Política de privacidad
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({
  href,
  icon: Icon,
  ariaLabel,
  external = false,
}: {
  href: string;
  icon: ComponentType<{ size: number }>;
  ariaLabel: string;
  external?: boolean;
}) {
  return (
    <motion.a
      whileHover={{ scale: 1.1, y: -2 }}
      whileTap={{ scale: 0.9 }}
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      aria-label={ariaLabel}
      className="w-9 h-9 rounded-full bg-white/[0.03] border border-white/[0.06] flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/[0.08] hover:border-white/[0.15] transition-colors"
    >
      <Icon size={16} />
    </motion.a>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="text-sm text-zinc-400 hover:text-white hover:translate-x-1 inline-block transition-all duration-300">
        {children}
      </Link>
    </li>
  );
}
