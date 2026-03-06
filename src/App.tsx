import { ArrowRight, Box, Truck, Shield, Clock, CheckCircle2, MapPin, Phone, Star, Package, ChevronDown, Menu, X } from "lucide-react";
import React, { useState, useRef, useEffect } from "react";

// --- Types ---
interface ServiceCardProps {
  icon: typeof Box;
  title: string;
  desc: string;
}

// --- Hooks ---
const useInView = (threshold = 0.15) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isVisible };
};

// --- Components ---

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const navLinks = [
    { href: "#servicios", label: "Servicios" },
    { href: "#proceso", label: "Como Funciona" },
    { href: "#testimonios", label: "Opiniones" },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/90 backdrop-blur-md shadow-sm" : "bg-transparent"}`}>
      <div className="flex items-center justify-between px-5 py-4 md:px-8">
        {/* Logo */}
        <div className="flex items-center gap-2 z-50">
          <div className="bg-brand-orange text-white p-1.5 rounded-lg">
            <Box size={22} strokeWidth={2.5} />
          </div>
          <span className="font-display text-2xl tracking-wide">
            VELOZ<span className="text-brand-orange">MOVE</span>
          </span>
        </div>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8 font-medium text-sm">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="hover:text-brand-orange transition-colors">
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <a href="#calculadora" className="hidden md:block bg-brand-dark text-white px-5 py-2.5 rounded-full font-medium text-sm hover:bg-brand-orange transition-colors">
          Cotizar Ahora
        </a>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden z-50 w-10 h-10 flex items-center justify-center rounded-xl transition-colors cursor-pointer"
          aria-label={open ? "Cerrar menu" : "Abrir menu"}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu — "opening box" effect */}
      {open && (
        <div className="fixed inset-0 bg-brand-dark text-white z-40 flex flex-col animate-box-open">
          {/* Tape detail across top */}
          <div className="w-full h-1.5 bg-brand-orange" />

          <div className="flex-1 flex flex-col justify-center px-8 gap-2">
            {navLinks.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`font-display text-5xl tracking-wide py-3 border-b border-white/10 hover:text-brand-orange transition-colors stagger-item animate-stagger-${i + 1}`}
              >
                {link.label.toUpperCase()}
              </a>
            ))}

            <a
              href="#calculadora"
              onClick={() => setOpen(false)}
              className={`mt-8 bg-brand-orange text-white text-center font-bold text-lg py-4 rounded-2xl stagger-item animate-stagger-4`}
            >
              COTIZAR AHORA
            </a>

            <div className={`mt-auto pb-8 flex items-center gap-3 text-sm text-white/50 stagger-item animate-stagger-5`}>
              <Phone size={16} />
              <span>+57 300 123 4567</span>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

const Hero = () => {
  const { ref, isVisible } = useInView(0.1);

  return (
    <section ref={ref} className="relative min-h-[100svh] flex items-end md:items-center pt-20 pb-8 md:pb-0 overflow-hidden">
      {/* Background blurs */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
        <div className="absolute top-20 -left-10 w-48 md:w-64 h-48 md:h-64 bg-brand-orange rounded-full blur-3xl" />
        <div className="absolute bottom-20 -right-10 w-64 md:w-96 h-64 md:h-96 bg-blue-500 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-5 md:px-8 relative z-10 grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        <div className={`${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-100 text-brand-orange text-xs font-bold uppercase tracking-wider mb-4 md:mb-6">
            <span className="w-2 h-2 rounded-full bg-brand-orange animate-pulse" />
            Mudanzas sin estres
          </div>

          {/* Heading — mobile-optimized sizing */}
          <h1 className="font-display text-[3.2rem] leading-[0.95] md:text-7xl lg:text-8xl mb-4 md:mb-6 tracking-wide">
            MOVEMOS TU VIDA, <br />
            <span className="text-brand-orange">
              NO SOLO CAJAS.
            </span>
          </h1>

          <p className="text-base md:text-lg text-gray-600 mb-6 md:mb-8 max-w-md leading-relaxed">
            Experiencia premium de mudanza. Embalaje experto, transporte seguro y montaje en tu nuevo hogar.
          </p>

          {/* CTAs — stacked on mobile */}
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href="#calculadora"
              className="group bg-brand-dark text-white px-6 py-4 rounded-2xl font-semibold text-base flex items-center justify-center gap-2 hover:bg-brand-orange transition-all shadow-lg hover:shadow-orange-500/30 active:scale-[0.98]"
            >
              Calcular Presupuesto
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="tel:+573001234567"
              className="px-6 py-4 rounded-2xl font-semibold text-base border-2 border-gray-200 hover:border-brand-orange hover:bg-white transition-all flex items-center justify-center gap-2 active:scale-[0.98]"
            >
              <Phone size={18} />
              Llamar Ahora
            </a>
          </div>

          {/* Trust badges */}
          <div className="mt-8 md:mt-12 flex flex-wrap items-center gap-4 md:gap-6 text-sm font-medium text-gray-500">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={18} className="text-green-500" /> Seguro Incluido
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 size={18} className="text-green-500" /> Sin Costos Ocultos
            </div>
          </div>
        </div>

        {/* Mobile hero image */}
        <div className="lg:hidden relative w-full h-56 sm:h-72 rounded-2xl overflow-hidden shadow-xl mt-2">
          <img
            src="https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&q=80&w=800"
            alt="Cajas de mudanza en habitacion iluminada"
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-cream via-brand-cream/20 to-transparent" />
          {/* Floating rating badge on mobile */}
          <div className="absolute bottom-3 left-3 bg-brand-dark/90 backdrop-blur-sm text-white px-3 py-2 rounded-xl flex items-center gap-2">
            <span className="font-display text-xl text-brand-orange">4.9</span>
            <div className="flex text-brand-orange">
              {[1, 2, 3, 4, 5].map(i => <Star key={i} size={10} fill="currentColor" />)}
            </div>
          </div>
        </div>

        {/* Desktop floating composition */}
        <div className="relative h-[500px] hidden lg:block">
          <div className="absolute top-10 right-10 z-20 animate-float-slow">
            <div className="bg-white p-5 rounded-2xl shadow-2xl border border-gray-100 max-w-xs rotate-3 hover:rotate-0 transition-transform duration-500">
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-green-100 p-2 rounded-full text-green-600">
                  <Shield size={22} />
                </div>
                <div>
                  <h3 className="font-bold text-sm">Garantia Total</h3>
                  <p className="text-xs text-gray-500">Tus objetos asegurados</p>
                </div>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-green-500 w-full" />
              </div>
            </div>
          </div>

          <div className="absolute bottom-20 left-10 z-30 animate-float-delayed">
            <div className="bg-brand-dark text-white p-5 rounded-2xl shadow-2xl max-w-xs -rotate-3 hover:rotate-0 transition-transform duration-500">
              <div className="flex items-center gap-4 mb-2">
                <div className="text-3xl font-display text-brand-orange">4.9</div>
                <div className="flex text-brand-orange">
                  {[1, 2, 3, 4, 5].map(i => <Star key={i} size={14} fill="currentColor" />)}
                </div>
              </div>
              <p className="text-sm text-gray-400">"El mejor servicio de mudanza que he contratado."</p>
              <div className="mt-3 flex items-center gap-2 text-xs font-medium">
                <div className="w-6 h-6 rounded-full bg-gray-600" />
                <span>Maria G.</span>
              </div>
            </div>
          </div>

          <div className="absolute inset-0 flex items-center justify-center">
            <img
              src="https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&q=80&w=1000"
              alt="Cajas de mudanza en habitacion iluminada"
              className="w-full h-full object-cover rounded-3xl shadow-2xl"
              style={{ maskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)' }}
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-cream via-transparent to-transparent rounded-3xl" />
          </div>
        </div>
      </div>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-gray-400 animate-bounce hidden md:block">
        <ChevronDown />
      </div>
    </section>
  );
};

const Marquee = () => {
  const items = Array.from({ length: 6 }, (_, i) => i);
  return (
    <div className="py-4 md:py-6 bg-brand-orange overflow-hidden flex whitespace-nowrap">
      <div className="flex items-center gap-6 md:gap-12 text-white/90 font-display text-2xl md:text-4xl uppercase tracking-wider animate-marquee">
        {items.map((i) => (
          <div key={`a-${i}`} className="flex items-center gap-6 md:gap-12">
            <span>FRAGIL? NO HAY PROBLEMA</span>
            <span className="w-3 h-3 md:w-4 md:h-4 bg-white rounded-full flex-shrink-0" />
          </div>
        ))}
        {/* Duplicate for seamless loop */}
        {items.map((i) => (
          <div key={`b-${i}`} className="flex items-center gap-6 md:gap-12">
            <span>FRAGIL? NO HAY PROBLEMA</span>
            <span className="w-3 h-3 md:w-4 md:h-4 bg-white rounded-full flex-shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
};

const ServiceCard = ({ icon: Icon, title, desc }: ServiceCardProps) => (
  <div className="group p-6 md:p-8 bg-white rounded-2xl md:rounded-3xl border border-gray-100 hover:border-brand-orange hover:shadow-xl transition-all duration-300 active:scale-[0.98] md:hover:-translate-y-1">
    <div className="w-12 h-12 md:w-14 md:h-14 bg-orange-50 rounded-xl md:rounded-2xl flex items-center justify-center text-brand-orange mb-4 md:mb-6 group-hover:scale-110 transition-transform duration-300">
      <Icon size={24} strokeWidth={1.5} />
    </div>
    <h3 className="font-display text-2xl md:text-3xl tracking-wide mb-2 md:mb-3">{title}</h3>
    <p className="text-gray-500 text-sm md:text-base leading-relaxed">{desc}</p>
  </div>
);

const Services = () => {
  const { ref, isVisible } = useInView();

  return (
    <section id="servicios" className="py-16 md:py-24 px-5 md:px-8">
      <div ref={ref} className="container mx-auto">
        <div className={`text-center max-w-2xl mx-auto mb-10 md:mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <h2 className="font-display text-4xl md:text-5xl tracking-wide mb-3 md:mb-4">TODO LO QUE NECESITAS</h2>
          <p className="text-gray-600 text-sm md:text-base">Cada servicio pensado en la seguridad de tus pertenencias y tu tranquilidad.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          <ServiceCard
            icon={Package}
            title="EMBALAJE PREMIUM"
            desc="Materiales de primera calidad para proteger desde tu vajilla mas delicada hasta tus muebles mas pesados."
          />
          <ServiceCard
            icon={Truck}
            title="TRANSPORTE SEGURO"
            desc="Flota moderna con seguimiento GPS en tiempo real. Sabras donde estan tus cosas en todo momento."
          />
          <ServiceCard
            icon={Clock}
            title="SERVICIO EXPRESS"
            desc="Mudanza de ultima hora? Equipos de respuesta rapida para mudanzas urgentes en 24h."
          />
        </div>
      </div>
    </section>
  );
};

interface ProcessStepProps {
  step: string;
  title: string;
  desc: string;
  isLast: boolean;
}

const ProcessStep: React.FC<ProcessStepProps> = ({ step, title, desc, isLast }) => (
  <div className="relative flex gap-4 md:block">
    {/* Mobile: vertical line connector */}
    {!isLast && (
      <div className="absolute left-6 top-14 w-0.5 h-[calc(100%-3rem)] bg-gray-200 md:hidden" />
    )}

    <div className="w-12 h-12 md:w-20 md:h-20 bg-brand-cream rounded-full flex items-center justify-center font-display text-xl md:text-3xl text-brand-orange flex-shrink-0 border-3 border-white shadow-md md:mb-5 md:mx-auto lg:mx-0 relative z-10">
      {step}
    </div>

    <div className="pb-8 md:pb-0">
      <h3 className="font-display text-xl md:text-2xl tracking-wide mb-1 md:mb-2 md:text-center lg:text-left">{title}</h3>
      <p className="text-gray-500 text-sm md:text-base leading-relaxed md:text-center lg:text-left">{desc}</p>
    </div>
  </div>
);

const Process = () => {
  const { ref, isVisible } = useInView();
  const steps = [
    { step: "01", title: "COTIZA", desc: "Usa nuestra calculadora o llamanos para un estimado inicial en minutos." },
    { step: "02", title: "AGENDA", desc: "Elige la fecha que mas te convenga. Trabajamos domingos y festivos." },
    { step: "03", title: "EMPACAMOS", desc: "Nuestro equipo experto protege tus muebles y empaca tus cajas." },
    { step: "04", title: "TRASLADO", desc: "Transporte seguro y ubicacion de muebles en tu nuevo hogar." },
  ];

  return (
    <section id="proceso" className="py-16 md:py-24 px-5 md:px-8 bg-white relative overflow-hidden grain-overlay">
      <div ref={ref} className="container mx-auto relative z-10">
        <div className={`max-w-2xl mb-10 md:mb-20 md:text-center md:mx-auto transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <span className="text-brand-orange font-bold tracking-wider uppercase text-xs md:text-sm">Paso a Paso</span>
          <h2 className="font-display text-4xl md:text-5xl tracking-wide mt-1 mb-3 md:mb-4">TU MUDANZA EN 4 PASOS</h2>
          <p className="text-gray-600 text-sm md:text-base">Proceso optimizado para que sea lo mas fluido posible. Sin estres.</p>
        </div>

        {/* Mobile: vertical timeline | Desktop: horizontal grid */}
        <div className="md:hidden space-y-0">
          {steps.map((item, i) => (
            <ProcessStep key={i} {...item} isLast={i === steps.length - 1} />
          ))}
        </div>

        <div className="hidden md:grid md:grid-cols-4 gap-8 relative">
          {/* Connecting line (desktop) */}
          <div className="absolute top-10 left-0 w-full h-0.5 bg-gray-100 -z-10" />
          {steps.map((item, i) => (
            <ProcessStep key={i} {...item} isLast={i === steps.length - 1} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ReservationButton = () => {
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  const handleClick = () => {
    if (status !== "idle") return;
    setStatus("loading");
    setTimeout(() => setStatus("success"), 1500);
  };

  return (
    <button
      onClick={handleClick}
      disabled={status !== "idle"}
      className={`w-full font-bold text-base md:text-lg py-4 rounded-2xl transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98]
        ${status === "success" ? "bg-green-500 text-white shadow-green-500/20" : "bg-brand-orange text-white hover:bg-orange-600 shadow-orange-500/20"}
      `}
    >
      {status === "idle" && "Reservar esta tarifa"}
      {status === "loading" && (
        <>
          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          Procesando...
        </>
      )}
      {status === "success" && (
        <>
          <CheckCircle2 size={20} />
          Solicitud Enviada!
        </>
      )}
    </button>
  );
};

const Calculator = () => {
  const [rooms, setRooms] = useState(2);
  const [distance, setDistance] = useState(50);
  const { ref, isVisible } = useInView();

  const estimatedPrice = rooms * 350000 + distance * 5000;

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(price);

  return (
    <section id="calculadora" className="py-16 md:py-24 px-5 md:px-8 bg-brand-dark text-white overflow-hidden relative grain-overlay">
      {/* Dot pattern */}
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "24px 24px" }} />

      <div ref={ref} className="container mx-auto relative z-10 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <div className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-wide mb-4 md:mb-6">
            PRESUPUESTO TRANSPARENTE
          </h2>
          <p className="text-gray-400 text-sm md:text-lg mb-6 md:mb-8 leading-relaxed">
            Calculadora rapida para una estimacion inicial en pesos colombianos. El precio final se ajusta tras una videollamada de 5 minutos.
          </p>
          <ul className="space-y-3 md:space-y-4">
            {["Sin depositos ocultos", "Cancelacion gratuita hasta 48h antes", "Seguro a todo riesgo incluido"].map(
              (item, i) => (
                <li key={i} className="flex items-center gap-3 text-sm md:text-base">
                  <div className="bg-brand-orange rounded-full p-1 flex-shrink-0">
                    <CheckCircle2 size={12} className="text-white" />
                  </div>
                  <span className="font-medium">{item}</span>
                </li>
              )
            )}
          </ul>
        </div>

        <div className="bg-white text-brand-dark p-6 md:p-8 rounded-2xl md:rounded-3xl shadow-2xl">
          <div className="space-y-6 md:space-y-8">
            {/* Rooms slider */}
            <div>
              <div className="flex justify-between mb-3 md:mb-4">
                <label className="font-bold text-base md:text-lg">Habitaciones</label>
                <span className="font-mono text-brand-orange font-bold text-lg">{rooms}</span>
              </div>
              <input
                type="range"
                min="1"
                max="6"
                value={rooms}
                onChange={(e) => setRooms(parseInt(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-400 mt-2">
                <span>Estudio</span>
                <span>Casa Grande</span>
              </div>
            </div>

            {/* Distance slider */}
            <div>
              <div className="flex justify-between mb-3 md:mb-4">
                <label className="font-bold text-base md:text-lg">Distancia</label>
                <span className="font-mono text-brand-orange font-bold text-lg">{distance} km</span>
              </div>
              <input
                type="range"
                min="5"
                max="500"
                step="5"
                value={distance}
                onChange={(e) => setDistance(parseInt(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-400 mt-2">
                <span>Local</span>
                <span>Larga distancia</span>
              </div>
            </div>

            {/* Price + CTA */}
            <div className="pt-6 md:pt-8 border-t border-gray-100">
              <div className="flex justify-between items-end mb-4 md:mb-6">
                <span className="text-gray-500 font-medium text-sm md:text-base">Estimacion</span>
                <span className="font-display text-3xl md:text-4xl tracking-tight">
                  {formatPrice(estimatedPrice)}
                </span>
              </div>
              <ReservationButton />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

interface TestimonialCardProps {
  text: string;
  author: string;
  loc: string;
  role: string;
  index: number;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ text, author, loc, role, index }) => (
  <div className="w-[85vw] md:w-auto bg-white p-6 md:p-8 rounded-2xl md:rounded-3xl shadow-sm border border-gray-100 md:hover:-translate-y-2 transition-transform duration-300">
    <div className="flex text-brand-orange mb-4 md:mb-6">
      {[1, 2, 3, 4, 5].map(j => <Star key={j} size={14} fill="currentColor" />)}
    </div>
    <p className="text-gray-600 text-sm md:text-base mb-6 md:mb-8 leading-relaxed">"{text}"</p>
    <div className="flex items-center gap-3 md:gap-4">
      <div className="w-10 h-10 md:w-12 md:h-12 bg-gray-200 rounded-full overflow-hidden flex-shrink-0">
        <img src={`https://i.pravatar.cc/150?u=${index}`} alt={author} className="w-full h-full object-cover" loading="lazy" />
      </div>
      <div>
        <h4 className="font-bold text-sm">{author}</h4>
        <p className="text-xs text-gray-400">{role} &middot; {loc}</p>
      </div>
    </div>
  </div>
);

const Testimonials = () => {
  const { ref, isVisible } = useInView();
  const reviews = [
    {
      text: "Increible servicio! Llegaron puntuales a mi apartamento en Chapinero y en 4 horas ya estaba todo instalado. Super recomendados.",
      author: "Camila Restrepo",
      loc: "Bogota",
      role: "Disenadora Grafica",
    },
    {
      text: "Tenia mucho miedo por mi piano, pero lo trataron con un cuidado impresionante. El equipo de VelozMove son verdaderos profesionales.",
      author: "Andres Jaramillo",
      loc: "Medellin",
      role: "Musico",
    },
    {
      text: "La mejor inversion para mi tranquilidad. Me mude de Cali a Bogota y todo llego intacto. El precio fue justo y sin sorpresas.",
      author: "Valentina Osorio",
      loc: "Cali → Bogota",
      role: "Arquitecta",
    },
  ];

  return (
    <section id="testimonios" className="py-16 md:py-24 px-5 md:px-8 bg-brand-cream">
      <div ref={ref} className="container mx-auto">
        <div className={`flex flex-col md:flex-row justify-between md:items-end mb-8 md:mb-16 gap-4 md:gap-6 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <div className="max-w-xl">
            <h2 className="font-display text-4xl md:text-5xl tracking-wide mb-2 md:mb-4">LO QUE DICEN NUESTROS CLIENTES</h2>
            <p className="text-gray-600 text-sm md:text-base">Mas de 500 familias en Bogota, Medellin y Cali confian en nosotros cada mes.</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex text-brand-orange">
              {[1, 2, 3, 4, 5].map(i => <Star key={i} size={20} fill="currentColor" />)}
            </div>
            <span className="font-bold text-lg ml-1">4.9/5.0</span>
          </div>
        </div>

        {/* Mobile: horizontal scroll | Desktop: grid */}
        <div className="testimonial-scroll md:hidden -mx-5 px-5">
          {reviews.map((review, i) => (
            <TestimonialCard key={i} {...review} index={i} />
          ))}
        </div>

        <div className="hidden md:grid md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <TestimonialCard key={i} {...review} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="bg-white pt-12 md:pt-20 pb-8 md:pb-10 px-5 md:px-8 border-t border-gray-200">
    <div className="container mx-auto">
      {/* Mobile: stacked | Desktop: 4-col grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 mb-10 md:mb-16">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 mb-4 md:mb-6">
            <div className="bg-brand-orange text-white p-1.5 rounded-lg">
              <Box size={22} strokeWidth={2.5} />
            </div>
            <span className="font-display text-2xl tracking-wide">
              VELOZ<span className="text-brand-orange">MOVE</span>
            </span>
          </div>
          <p className="text-gray-500 max-w-sm text-sm md:text-base">
            Reinventando la experiencia de mudanza en Colombia con tecnologia, cuidado y un equipo humano excepcional.
          </p>
        </div>

        <div>
          <h4 className="font-bold mb-4 md:mb-6 text-sm uppercase tracking-wider">Empresa</h4>
          <ul className="space-y-3 md:space-y-4 text-gray-500 text-sm">
            <li><a href="#" className="hover:text-brand-orange transition-colors">Sobre Nosotros</a></li>
            <li><a href="#" className="hover:text-brand-orange transition-colors">Carreras</a></li>
            <li><a href="#" className="hover:text-brand-orange transition-colors">Blog</a></li>
            <li><a href="#" className="hover:text-brand-orange transition-colors">Prensa</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-4 md:mb-6 text-sm uppercase tracking-wider">Contacto</h4>
          <ul className="space-y-3 md:space-y-4 text-gray-500 text-sm">
            <li><a href="tel:+573001234567" className="flex items-center gap-2 hover:text-brand-orange transition-colors"><Phone size={16} /> +57 300 123 4567</a></li>
            <li className="flex items-center gap-2"><MapPin size={16} /> Bogota, Colombia</li>
            <li className="flex items-center gap-2"><div className="w-2 h-2 bg-green-500 rounded-full" /> Disponible 24/7</li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="flex flex-col md:flex-row justify-between items-center text-xs md:text-sm text-gray-400 pt-6 md:pt-8 border-t border-gray-100 gap-3">
        <p>&copy; 2024 VelozMove S.A.S. Todos los derechos reservados.</p>
        <div className="flex gap-4 md:gap-6">
          <a href="#" className="hover:text-brand-orange transition-colors">Privacidad</a>
          <a href="#" className="hover:text-brand-orange transition-colors">Terminos</a>
          <a href="#" className="hover:text-brand-orange transition-colors">Cookies</a>
        </div>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen font-sans">
      <Navbar />
      <Hero />
      <Marquee />
      <Services />
      <Process />
      <Calculator />
      <Testimonials />
      <Footer />
    </div>
  );
}
