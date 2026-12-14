'use client';

import { Suspense } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FileText,
  Globe,
  KeyRound,
  Lock,
  Mail,
  MessageCircle,
  ShieldCheck,
  ShoppingBag,
  UserCheck,
  type LucideIcon,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollBackground from '@/components/ScrollBackground';
import { useAppNavigation } from '@/app/providers';
import { useCart } from '@/store/cart-context';
import {
  CONTACT_EMAIL,
  WHATSAPP_DISPLAY,
  buildWhatsAppChatUrl,
} from '@/lib/whatsapp';

type LegalTab = 'terminos' | 'privacidad';

interface LegalClause {
  id: string;
  number: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

interface HighlightItem {
  icon: LucideIcon;
  title: string;
  detail: string;
}

const TERMS_HIGHLIGHTS: HighlightItem[] = [
  {
    icon: KeyRound,
    title: 'Códigos originales',
    detail: 'PIN digitales verificados en montos de $10, $20, $50 y $100 USD.',
  },
  {
    icon: Globe,
    title: 'Región especificada',
    detail: 'Cada tarjeta indica su región exacta de canje antes de confirmar el pago.',
  },
  {
    icon: ShieldCheck,
    title: 'Entrega definitiva',
    detail: 'Por ser códigos digitales de uso inmediato, las órdenes entregadas son finales.',
  },
];

const PRIVACY_HIGHLIGHTS: HighlightItem[] = [
  {
    icon: UserCheck,
    title: 'Sin cuentas obligatorias',
    detail: 'Compras directo por WhatsApp sin crear usuarios ni contraseñas en la web.',
  },
  {
    icon: Lock,
    title: 'Sin datos bancarios en web',
    detail: 'Nunca solicitamos números de tarjetas de crédito, claves ni códigos CVV.',
  },
  {
    icon: MessageCircle,
    title: 'Uso exclusivo del pedido',
    detail: 'Tus datos de contacto se emplean únicamente para entregar tu código y asistirte.',
  },
];

const TERMS_CLAUSES: LegalClause[] = [
  {
    id: 'naturaleza-servicio',
    number: '01',
    title: 'Naturaleza del servicio y marcas exhibidas',
    paragraphs: [
      'ONIX es una tienda digital especializada en la comercialización y entrega electrónica de tarjetas de regalo y códigos PIN prepagados en denominaciones estándar de $10, $20, $50 y $100 USD.',
      'ONIX opera como distribuidor independiente de productos digitales obtenidos a través de canales autorizados. Los nombres comerciales, logotipos y emblemas de las plataformas mostradas en el catálogo pertenecen a sus respectivos propietarios y se utilizan únicamente con fines identificativos del producto a canjear.',
    ],
  },
  {
    id: 'proceso-compra',
    number: '02',
    title: 'Proceso de pedido y atención vía WhatsApp',
    paragraphs: [
      'Para brindar una atención ágil y personalizada, ONIX no utiliza pasarelas automatizadas ni formularios extensos en el sitio web. El cliente selecciona sus tarjetas y montos, los agrega a su bolsa, acepta estas condiciones y pulsa «Pagar vía WhatsApp».',
      'La orden se envía automáticamente a nuestro único canal oficial de ventas en WhatsApp (+58 414 720 6284), donde un asesor confirma la disponibilidad inmediata, el importe exacto a cancelar y los datos para efectuar el pago.',
    ],
  },
  {
    id: 'precios-pagos',
    number: '03',
    title: 'Precios, descuentos y métodos de pago',
    paragraphs: [
      'Todos los valores nominales y precios con descuento publicados en el sitio están expresados en dólares estadounidenses (USD). Los descuentos promocionales vigentes se calculan de forma automática según la denominación elegida antes de enviar el pedido.',
    ],
    bullets: [
      'Medios de pago aceptados: Pago Móvil, transferencia bancaria nacional, Zelle y Binance Pay / USDT.',
      'Para pagos en moneda local, el monto equivalente se calcula a la tasa informada por el asesor al momento de confirmar el pedido.',
      'La cotización enviada en el chat mantiene su vigencia durante el lapso indicado por el asesor para garantizar el precio acordado.',
    ],
  },
  {
    id: 'entrega-digital',
    number: '04',
    title: 'Entrega digital de códigos PIN',
    paragraphs: [
      'Una vez recibido y verificado el comprobante de pago en nuestras cuentas oficiales, procedemos al envío inmediato del código PIN digital por el mismo chat de WhatsApp o, si el cliente lo solicita, por correo electrónico.',
      'El tiempo habitual de entrega es de pocos minutos dentro de nuestro horario de atención en vivo (lunes a sábado de 8:00 a. m. a 8:00 p. m., hora de Venezuela). Los pedidos recibidos fuera de ese horario se procesan de forma prioritaria al iniciar la siguiente jornada.',
    ],
  },
  {
    id: 'compatibilidad-regional',
    number: '05',
    title: 'Región de la cuenta y responsabilidad de canje',
    paragraphs: [
      'Cada tarjeta de regalo del catálogo indica de forma visible la región para la cual es válida (por ejemplo, Estados Unidos o Global). Las plataformas digitales restringen el canje de códigos a cuentas configuradas en esa misma región.',
      'Es responsabilidad del comprador asegurarse de que la región de su cuenta coincida con la tarjeta seleccionada antes de realizar el pago. Si tienes dudas sobre cómo revisar la región de tu cuenta, nuestro equipo te asesora sin costo antes de concretar la compra.',
    ],
  },
  {
    id: 'politica-reembolsos',
    number: '06',
    title: 'Política de ventas finales y no devolución',
    paragraphs: [
      'Debido a la naturaleza digital, única e irrevocable de los códigos PIN prepagados, todas las ventas son definitivas una vez que el código ha sido enviado al cliente.',
      'No se admiten devoluciones, cambios por otra marca o región, ni reembolsos posteriores a la entrega del código, incluso si el comprador adquirió por error una región distinta a la de su cuenta.',
    ],
  },
  {
    id: 'garantia-soporte',
    number: '07',
    title: 'Garantía de validez y soporte postventa',
    paragraphs: [
      'ONIX respalda la autenticidad y operatividad de cada código entregado. En el caso excepcional de que un código presente un inconveniente técnico al momento del canje, el cliente deberá reportarlo dentro de las primeras 24 horas posteriores a la recepción.',
      'Para gestionar la revisión con el proveedor oficial, nuestro equipo podrá solicitar capturas completas de pantalla donde se aprecie la región de la cuenta, el código ingresado y el mensaje mostrado por la plataforma. De comprobarse un defecto de origen, ONIX realizará la reposición del código sin costo adicional.',
    ],
  },
  {
    id: 'prevencion-fraude',
    number: '08',
    title: 'Uso legítimo y prevención de fraude',
    paragraphs: [
      'El cliente declara que los fondos utilizados para el pago provienen de cuentas propias o debidamente autorizadas y que adquiere las tarjetas para uso personal o regalo legítimo.',
      'ONIX se reserva el derecho de solicitar recaudos adicionales de verificación del titular del pago, pausar la entrega hasta confirmar la acreditación efectiva en cuenta o rechazar operaciones que presenten inconsistencias.',
    ],
  },
];

const PRIVACY_CLAUSES: LegalClause[] = [
  {
    id: 'minima-recopilacion',
    number: '01',
    title: 'Principio de mínima recopilación de datos',
    paragraphs: [
      'En ONIX diseñamos nuestra experiencia de compra para respetar tu privacidad desde el primer clic. No exigimos crear cuentas de usuario, registrar contraseñas ni completar formularios de facturación invasivos dentro del sitio web.',
    ],
  },
  {
    id: 'datos-recibidos',
    number: '02',
    title: 'Información que recibimos al atenderte',
    paragraphs: [
      'Únicamente tratamos la información básica que decides compartir de manera directa cuando inicias una conversación o concretas un pedido con nosotros:',
    ],
    bullets: [
      'Datos de contacto en mensajería: tu número telefónico y nombre visible de perfil al escribirnos por WhatsApp.',
      'Correo electrónico: solo cuando nos escribes por esa vía, solicitas recibir allí tu código digital o te unes voluntariamente a nuestro boletín.',
      'Comprobante de pago: número de referencia, banco o plataforma emisora, fecha e importe necesarios para conciliar y validar tu transacción.',
    ],
  },
  {
    id: 'seguridad-financiera',
    number: '03',
    title: 'Protección financiera',
    paragraphs: [
      'ONIX no solicita, procesa ni almacena en su sitio web números completos de tarjetas de crédito o débito, fechas de vencimiento, códigos de seguridad (CVV) ni credenciales de banca en línea. Todos los pagos se realizan directamente desde la aplicación bancaria o billetera oficial del propio cliente.',
    ],
  },
  {
    id: 'finalidad-uso',
    number: '04',
    title: 'Finalidad del uso de la información',
    paragraphs: [
      'Los datos suministrados se utilizan de manera estricta para las siguientes finalidades operativas:',
    ],
    bullets: [
      'Confirmar tu pedido, verificar la acreditación del pago y entregar los códigos PIN adquiridos.',
      'Brindarte acompañamiento técnico sobre la región de tu cuenta o el proceso de canje.',
      'Mantener el respaldo contable interno de las operaciones realizadas.',
      'Enviarte novedades sobre nuevas tarjetas o descuentos únicamente si te suscribiste al boletín.',
    ],
  },
  {
    id: 'almacenamiento-navegador',
    number: '05',
    title: 'Funcionamiento local en tu navegador',
    paragraphs: [
      'Nuestra interfaz mantiene el estado de tu bolsa de compras de forma temporal en tu propio dispositivo durante tu sesión de navegación para que puedas explorar distintas tarjetas sin perder tu selección. No vendemos perfiles de navegación ni utilizamos rastreadores publicitarios de terceros para comercializar tu actividad.',
    ],
  },
  {
    id: 'terceros-confidencialidad',
    number: '06',
    title: 'Confidencialidad y plataformas de comunicación',
    paragraphs: [
      'ONIX no vende, alquila ni cede tu información personal a terceros. La comunicación directa para cerrar el pedido se efectúa mediante WhatsApp (servicio operado por Meta Platforms, Inc.), el cual cuenta con cifrado de extremo a extremo y se rige adicionalmente por sus propias políticas de privacidad.',
    ],
  },
  {
    id: 'derechos-contacto',
    number: '07',
    title: 'Tus derechos y canales de contacto',
    paragraphs: [
      'Como usuario puedes solicitar en cualquier momento la actualización o eliminación de tus datos de contacto de nuestros registros de atención, así como cancelar tu suscripción al boletín informativo.',
      `Para ejercer cualquiera de estos derechos o realizar consultas sobre privacidad, escríbenos a ${CONTACT_EMAIL} o a nuestro WhatsApp oficial ${WHATSAPP_DISPLAY}.`,
    ],
  },
];

function LegalContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const { goBack } = useAppNavigation();
  const { totalItems, acceptedTerms, setAcceptedTerms, openCart } = useCart();

  const rawSection = searchParams.get('seccion');
  const activeTab: LegalTab = rawSection === 'privacidad' ? 'privacidad' : 'terminos';

  const selectTab = (tab: LegalTab) => {
    router.replace(`${pathname}?seccion=${tab}`, { scroll: false });
  };

  const clauses = activeTab === 'terminos' ? TERMS_CLAUSES : PRIVACY_CLAUSES;
  const highlights = activeTab === 'terminos' ? TERMS_HIGHLIGHTS : PRIVACY_HIGHLIGHTS;

  const scrollToClause = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleAcceptAndOpenBag = () => {
    setAcceptedTerms(true);
    openCart();
  };

  const whatsappLegalUrl = buildWhatsAppChatUrl(
    'Hola ONIX, tengo una consulta sobre sus términos de servicio y política de privacidad.'
  );

  return (
    <>
      {/* Hero */}
      <section className="relative pt-24 pb-8 sm:pt-36 sm:pb-12 px-4 max-w-[95%] mx-auto w-full z-10">
        <button
          type="button"
          onClick={() => goBack('/')}
          className="inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-white transition-colors mb-6 group cursor-pointer"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          <span>Volver</span>
        </button>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8"
        >
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-semibold tracking-tight text-[#f4f4f4] leading-[1.04] mb-5">
              Marco legal,
              <br />
              <span className="text-zinc-500">claro y transparente.</span>
            </h1>
            <p className="text-zinc-400 text-base sm:text-lg leading-relaxed max-w-2xl">
              Conoce las condiciones de compra, entrega digital y uso de nuestras tarjetas de regalo, así como el cuidado que damos a tu información en cada pedido.
            </p>
          </div>

          {/* Segmented Tab Switcher */}
          <div className="flex flex-col sm:items-end gap-2.5 shrink-0">
            <div
              role="tablist"
              aria-label="Secciones legales"
              className="inline-flex p-1.5 rounded-full bg-zinc-950/90 border border-white/[0.08] self-start sm:self-auto"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'terminos'}
                onClick={() => selectTab('terminos')}
                className={`inline-flex items-center gap-2 h-9 px-4 sm:px-5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  activeTab === 'terminos'
                    ? 'bg-white text-black shadow-sm'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <FileText size={14} />
                Términos de servicio
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'privacidad'}
                onClick={() => selectTab('privacidad')}
                className={`inline-flex items-center gap-2 h-9 px-4 sm:px-5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  activeTab === 'privacidad'
                    ? 'bg-white text-black shadow-sm'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Lock size={14} />
                Política de privacidad
              </button>
            </div>
            <span className="text-xs text-zinc-500 px-1">
              Última actualización: diciembre de 2026
            </span>
          </div>
        </motion.div>
      </section>

      {/* Top 3 Bento Highlights */}
      <section className="px-4 pb-6 max-w-[95%] mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {highlights.map((item, idx) => (
            <motion.div
              key={`${activeTab}-${item.title}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-[1.75rem] bg-zinc-950/85 border border-white/[0.07] p-5 sm:p-6 flex items-start gap-4"
            >
              <div className="w-10 h-10 rounded-2xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center shrink-0">
                <item.icon size={18} className="text-zinc-200" />
              </div>
              <div className="min-w-0">
                <h2 className="text-sm sm:text-base font-semibold text-[#f4f4f4] mb-1 leading-snug">
                  {item.title}
                </h2>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">{item.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Main Content Split: Sticky Index + Clauses */}
      <section className="flex-1 px-4 pt-2 pb-28 max-w-[95%] mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Sticky Sidebar (4 cols) */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
            {/* Contextual Bag Card when customer has items in cart */}
            {totalItems > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-[1.75rem] bg-zinc-950/90 border border-emerald-500/25 p-5 sm:p-6 relative overflow-hidden"
              >
                <div
                  className="absolute -top-20 -right-20 w-48 h-48 pointer-events-none"
                  style={{ background: 'radial-gradient(circle, rgba(16,185,129,0.12) 0%, transparent 70%)' }}
                />
                <div className="relative z-10">
                  <div className="flex items-center gap-2 text-xs font-medium text-emerald-400 mb-2">
                    <ShoppingBag size={14} />
                    <span>
                      Tu bolsa tiene {totalItems} {totalItems === 1 ? 'tarjeta' : 'tarjetas'}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed mb-4">
                    {acceptedTerms
                      ? 'Ya aceptaste nuestras condiciones. Puedes abrir tu bolsa para continuar con tu pedido.'
                      : 'Si estás de acuerdo con los términos y la política de privacidad, acéptalos aquí para continuar con tu compra.'}
                  </p>
                  <button
                    type="button"
                    onClick={handleAcceptAndOpenBag}
                    className="w-full h-10 px-4 rounded-full bg-white text-black text-xs sm:text-sm font-semibold hover:bg-zinc-200 active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer"
                  >
                    <CheckCircle2 size={15} />
                    <span>{acceptedTerms ? 'Abrir mi bolsa' : 'Aceptar y volver a la bolsa'}</span>
                  </button>
                </div>
              </motion.div>
            )}

            {/* Table of Contents */}
            <div className="hidden lg:block rounded-[1.75rem] bg-zinc-950/85 border border-white/[0.07] p-6">
              <h3 className="text-sm font-semibold text-[#f4f4f4] mb-4">
                {activeTab === 'terminos' ? 'Contenido de términos' : 'Contenido de privacidad'}
              </h3>
              <ul className="space-y-1.5">
                {clauses.map((clause) => (
                  <li key={clause.id}>
                    <button
                      type="button"
                      onClick={() => scrollToClause(clause.id)}
                      className="w-full text-left py-1.5 px-2.5 rounded-xl text-xs text-zinc-400 hover:text-white hover:bg-white/[0.04] transition-colors flex items-start gap-2.5 cursor-pointer"
                    >
                      <span className="text-[11px] font-semibold text-zinc-500 tabular-nums pt-0.5 shrink-0">
                        {clause.number}
                      </span>
                      <span className="leading-snug">{clause.title}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Direct Legal Contact Card */}
            <div className="rounded-[1.75rem] bg-zinc-950/85 border border-white/[0.07] p-5 sm:p-6">
              <h3 className="text-sm font-semibold text-[#f4f4f4] mb-1.5">
                ¿Tienes alguna consulta?
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed mb-4">
                Si necesitas aclarar cualquier punto antes de realizar tu compra, nuestro equipo te atiende de inmediato.
              </p>
              <div className="flex flex-wrap gap-2">
                <a
                  href={whatsappLegalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full bg-white/[0.05] border border-white/10 text-xs font-medium text-zinc-200 hover:bg-white/[0.1] hover:text-white transition-colors"
                >
                  <MessageCircle size={13} />
                  WhatsApp
                </a>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full bg-white/[0.05] border border-white/10 text-xs font-medium text-zinc-200 hover:bg-white/[0.1] hover:text-white transition-colors"
                >
                  <Mail size={13} />
                  Correo
                </a>
              </div>
            </div>
          </div>

          {/* Right Document Panel (8 cols) */}
          <div className="lg:col-span-8">
            <div className="relative rounded-[2rem] sm:rounded-[2.5rem] bg-zinc-950/85 border border-white/[0.07] p-6 sm:p-10 lg:p-12 overflow-hidden">
              <div
                className="absolute -top-36 right-0 w-[34rem] h-[34rem] pointer-events-none"
                style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.04) 0%, transparent 68%)' }}
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10"
                >
                  <div className="pb-6 sm:pb-8 mb-6 sm:mb-8 border-b border-white/[0.06]">
                    <h2 className="text-2xl sm:text-3xl font-semibold text-[#f4f4f4] tracking-tight mb-2">
                      {activeTab === 'terminos' ? 'Términos de servicio' : 'Política de privacidad'}
                    </h2>
                    <p className="text-sm text-zinc-400 leading-relaxed">
                      {activeTab === 'terminos'
                        ? 'Al marcar la casilla de aceptación en tu bolsa de compras y enviar tu pedido, confirmas haber leído y aceptado las siguientes condiciones.'
                        : 'Detalle transparente sobre cómo protegemos tu privacidad y qué información mínima utilizamos para procesar y entregar tus tarjetas digitales.'}
                    </p>
                  </div>

                  <div className="space-y-8 sm:space-y-10">
                    {clauses.map((clause) => (
                      <article
                        key={clause.id}
                        id={clause.id}
                        className="scroll-mt-28 pb-8 sm:pb-10 border-b border-white/[0.05] last:border-b-0 last:pb-0"
                      >
                        <div className="flex items-start gap-3.5 sm:gap-4 mb-3">
                          <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-white/[0.04] border border-white/[0.08] text-xs font-semibold text-zinc-200 tabular-nums shrink-0 mt-0.5">
                            {clause.number}
                          </span>
                          <h3 className="text-lg sm:text-xl font-semibold text-[#f4f4f4] leading-snug pt-0.5">
                            {clause.title}
                          </h3>
                        </div>

                        <div className="sm:pl-12 space-y-3">
                          {clause.paragraphs.map((paragraph, pIdx) => (
                            <p
                              key={pIdx}
                              className="text-sm sm:text-[15px] text-zinc-400 leading-relaxed"
                            >
                              {paragraph}
                            </p>
                          ))}

                          {clause.bullets && (
                            <ul className="space-y-2 pt-1">
                              {clause.bullets.map((bullet, bIdx) => (
                                <li
                                  key={bIdx}
                                  className="flex items-start gap-2.5 text-sm text-zinc-300 leading-relaxed"
                                >
                                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-500 mt-2 shrink-0" />
                                  <span>{bullet}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </article>
                    ))}
                  </div>

                  {/* Document Footer Switcher */}
                  <div className="mt-10 pt-6 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-4">
                    <p className="text-xs text-zinc-500">
                      ONIX · Tarjetas de regalo digitales
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        selectTab(activeTab === 'terminos' ? 'privacidad' : 'terminos');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="group inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-white/[0.05] border border-white/10 text-xs sm:text-sm font-semibold text-zinc-200 hover:bg-white/[0.1] hover:text-white transition-all cursor-pointer"
                    >
                      <span>
                        {activeTab === 'terminos'
                          ? 'Leer Política de privacidad'
                          : 'Leer Términos de servicio'}
                      </span>
                      <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default function LegalPage() {
  return (
    <>
      <ScrollBackground />
      <main className="min-h-screen flex flex-col relative overflow-x-clip">
        <Navbar />
        <Suspense fallback={<div className="flex-1 min-h-screen" />}>
          <LegalContent />
        </Suspense>
        <Footer />
      </main>
    </>
  );
}
