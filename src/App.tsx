import {
  ArrowRight, Truck, Shield, Clock, CheckCircle2, MapPin, Phone,
  Star, Package, ChevronDown, Menu, X, Zap, Camera, MessageCircle, Send,
  Code2,
} from "lucide-react";
import React, { useState, useRef, useEffect, useCallback } from "react";

const WSP_NUMBER = "573132534995";
const WSP_LINK = `https://wa.me/${WSP_NUMBER}`;

// --- Types ---
interface ServiceCardProps {
  icon: typeof Truck;
  title: string;
  desc: string;
  accent?: boolean;
}

interface ProcessStepProps {
  step: string;
  title: string;
  desc: string;
  isLast: boolean;
}

interface TestimonialCardProps {
  text: string;
  author: string;
  loc: string;
  role: string;
  index: number;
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

const useCountUp = (target: number, duration = 2000, start = false) => {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return value;
};

// --- Constants ---
const HERO_SLIDES = [
  { src: "/img/hero-camion.jpg", alt: "Camion Mundial de Mudanzas con equipo descargando muebles" },
  { src: "/img/hero-equipo.jpg", alt: "Equipo de Mundial de Mudanzas atendiendo clientes" },
];

const SLIDE_DURATION = 5000;

// --- Components ---

const HeroSlideshow = ({ className }: { className?: string }) => {
  const [active, setActive] = useState(0);
  const [progressKey, setProgressKey] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % HERO_SLIDES.length);
      setProgressKey((prev) => prev + 1);
    }, SLIDE_DURATION);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {HERO_SLIDES.map((slide, i) => (
        <div
          key={i}
          className={`hero-slide ${i === active ? "hero-slide-active" : "hero-slide-inactive"}`}
        >
          <img
            src={slide.src}
            alt={slide.alt}
            className="w-full h-full object-cover"
            style={{ animationPlayState: i === active ? "running" : "paused" }}
            loading={i === 0 ? "eager" : "lazy"}
          />
        </div>
      ))}

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/30 to-navy/10 z-10" />

      {/* Slide indicators + progress bar */}
      <div className="absolute bottom-4 left-4 right-4 z-20 flex items-center gap-2">
        {HERO_SLIDES.map((_, i) => (
          <div key={i} className="flex-1 h-1 rounded-full bg-white/20 overflow-hidden">
            {i === active && (
              <div
                key={progressKey}
                className="h-full bg-gradient-to-r from-sky to-accent rounded-full slide-progress"
              />
            )}
            {i < active && (
              <div className="h-full w-full bg-white/50 rounded-full" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuVisible, setMenuVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      // Trigger enter animation on next frame
      requestAnimationFrame(() => setMenuVisible(true));
    } else {
      document.body.style.overflow = "";
      setMenuVisible(false);
    }
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const navLinks = [
    { href: "#servicios", label: "Servicios" },
    { href: "#proceso", label: "Proceso" },
    { href: "#calculadora", label: "Cotizar" },
    { href: "#testimonios", label: "Opiniones" },
  ];

  return (
    <>
      {/* Nav bar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled && !open ? "bg-navy/95 backdrop-blur-xl shadow-lg shadow-navy/10" : "bg-transparent"}`}>
        <div className="flex items-center justify-between px-5 py-4 md:px-8 max-w-7xl mx-auto">
          <a href="#" className="relative z-10 group">
            <img
              src="/img/logo.png"
              alt="Mundial de Mudanzas"
              className="h-16 md:h-20 w-auto drop-shadow-lg group-hover:scale-105 transition-transform duration-300"
            />
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-4 py-2 rounded-lg text-sm font-medium text-white/70 hover:text-white hover:bg-white/10 transition-all duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <a
            href={`${WSP_LINK}?text=${encodeURIComponent("Hola! Quiero cotizar mi mudanza.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex items-center gap-2 bg-gradient-to-r from-accent to-accent-light text-white px-5 py-2.5 rounded-full font-semibold text-sm hover:shadow-lg hover:shadow-accent/30 transition-all duration-300 hover:scale-105"
          >
            <Zap size={16} />
            Cotiza Gratis
          </a>

          {/* Mobile hamburger */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden relative z-10 w-11 h-11 flex items-center justify-center rounded-xl text-white cursor-pointer"
            aria-label={open ? "Cerrar menu" : "Abrir menu"}
          >
            <div className="relative w-6 h-5 flex flex-col justify-between">
              <span className={`block h-[2px] bg-white rounded-full transition-all duration-300 origin-center ${open ? "rotate-45 translate-y-[9px]" : ""}`} />
              <span className={`block h-[2px] bg-white rounded-full transition-all duration-200 ${open ? "opacity-0 scale-x-0" : ""}`} />
              <span className={`block h-[2px] bg-white rounded-full transition-all duration-300 origin-center ${open ? "-rotate-45 -translate-y-[9px]" : ""}`} />
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile fullscreen menu — OUTSIDE nav to avoid z-index conflicts */}
      {open && (
        <div
          className={`fixed inset-0 z-[45] md:hidden flex flex-col transition-opacity duration-300 ${menuVisible ? "opacity-100" : "opacity-0"}`}
          style={{ background: "linear-gradient(160deg, #0B1120 0%, #0c1a3a 40%, #0f1628 100%)" }}
        >
          {/* Top gradient line */}
          <div className="w-full h-1 bg-gradient-to-r from-sky via-accent to-sky flex-shrink-0" />

          {/* Decorative background elements */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-sky/5 rounded-full blur-[80px]" />
            <div className="absolute -bottom-20 -left-20 w-48 h-48 bg-accent/5 rounded-full blur-[60px]" />
            <div className="absolute inset-0 grid-pattern opacity-10" />
          </div>

          {/* Content area — padded below navbar */}
          <div className="flex-1 flex flex-col justify-center px-8 pt-24 pb-8 relative z-10">
            {/* Nav links */}
            <div className="flex flex-col gap-2">
              {navLinks.map((link, i) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 border-b border-white/[0.06] transition-all duration-500"
                  style={{
                    opacity: menuVisible ? 1 : 0,
                    transform: menuVisible ? "translateX(0)" : "translateX(-30px)",
                    transitionDelay: `${100 + i * 80}ms`,
                  }}
                >
                  <span className="font-display font-800 text-[2.2rem] sm:text-5xl text-white/90 hover:text-sky-light transition-colors">
                    {link.label.toUpperCase()}
                  </span>
                  <span className="block text-xs text-white/25 mt-0.5 font-medium tracking-wider uppercase">
                    {link.href.replace("#", "→ ")}
                  </span>
                </a>
              ))}
            </div>

            {/* CTA */}
            <a
              href={`${WSP_LINK}?text=${encodeURIComponent("Hola! Quiero cotizar mi mudanza.")}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-8 bg-gradient-to-r from-accent to-accent-light text-white text-center font-bold text-lg py-4 rounded-2xl shadow-lg shadow-accent/20 active:scale-[0.97] transition-all duration-500"
              style={{
                opacity: menuVisible ? 1 : 0,
                transform: menuVisible ? "translateY(0)" : "translateY(20px)",
                transitionDelay: "450ms",
              }}
            >
              COTIZAR GRATIS
            </a>

            {/* Phone */}
            <a
              href={`${WSP_LINK}?text=${encodeURIComponent("Hola! Necesito informacion sobre mudanzas.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto flex items-center justify-center gap-3 text-sm text-white/50 transition-all duration-500"
              style={{
                opacity: menuVisible ? 1 : 0,
                transitionDelay: "550ms",
              }}
            >
              <Phone size={15} />
              <span>+57 313 253 4995</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
};

const StatBadge = ({ value, label, suffix = "" }: { value: number; label: string; suffix?: string }) => {
  const { ref, isVisible } = useInView(0.5);
  const count = useCountUp(value, 1800, isVisible);

  return (
    <div ref={ref} className="text-center px-4">
      <div className="font-display font-900 text-3xl md:text-4xl text-white">
        {count}{suffix}
      </div>
      <div className="text-sky-light/70 text-xs md:text-sm font-medium mt-1">{label}</div>
    </div>
  );
};

const TYPEWRITER_TEXT = "MOVEMOS\nTU VIDA\nNO SOLO CAJAS.";
const TYPE_SPEED = 55;
const DELETE_SPEED = 30;
const PAUSE_FULL = 5000;
const PAUSE_EMPTY = 400;

const TypewriterHeading = () => {
  const [charCount, setCharCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const total = TYPEWRITER_TEXT.length;

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && charCount < total) {
      timeout = setTimeout(() => setCharCount((c) => c + 1), TYPE_SPEED);
    } else if (!isDeleting && charCount === total) {
      timeout = setTimeout(() => setIsDeleting(true), PAUSE_FULL);
    } else if (isDeleting && charCount > 0) {
      timeout = setTimeout(() => setCharCount((c) => c - 1), DELETE_SPEED);
    } else if (isDeleting && charCount === 0) {
      timeout = setTimeout(() => setIsDeleting(false), PAUSE_EMPTY);
    }

    return () => clearTimeout(timeout);
  }, [charCount, isDeleting, total]);

  // Split visible text into lines
  const visible = TYPEWRITER_TEXT.slice(0, charCount);
  const lines = visible.split("\n");
  const line1 = lines[0] || "";
  const line2 = lines[1] || "";
  const line3 = lines[2] || "";

  // Cursor position: which line is being typed
  const cursorLine = visible.endsWith("\n") ? lines.length : lines.length - 1;
  const showCursor = true;

  return (
    <h1 className="font-display font-900 text-[2.8rem] leading-[0.92] sm:text-6xl md:text-7xl lg:text-[5.5rem] mb-5 md:mb-6">
      {/* Line 1: MOVEMOS */}
      <span className="text-white">
        {line1}
        {showCursor && cursorLine === 0 && (
          <span className="inline-block w-[3px] md:w-[4px] h-[0.85em] bg-sky ml-1 align-middle" style={{ animation: "blink 0.6s step-end infinite" }} />
        )}
      </span>
      {lines.length > 1 && <br />}

      {/* Line 2: TU VIDA */}
      {lines.length > 1 && (
        <>
          <span className="text-white">{line2.slice(0, 3)}</span>
          {line2.length > 3 && (
            <span className="relative inline-block">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-light via-sky to-accent">
                {line2.slice(3)}
              </span>
              {line2.length === 7 && (
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 12" fill="none">
                  <path d="M2 8 C50 2, 150 2, 198 8" stroke="url(#underline-grad)" strokeWidth="4" strokeLinecap="round" />
                  <defs>
                    <linearGradient id="underline-grad" x1="0" y1="0" x2="200" y2="0">
                      <stop stopColor="#38BDF8" />
                      <stop offset="1" stopColor="#FF6B00" />
                    </linearGradient>
                  </defs>
                </svg>
              )}
            </span>
          )}
          {showCursor && cursorLine === 1 && (
            <span className="inline-block w-[3px] md:w-[4px] h-[0.85em] bg-sky ml-1 align-middle" style={{ animation: "blink 0.6s step-end infinite" }} />
          )}
        </>
      )}
      {lines.length > 2 && <br />}

      {/* Line 3: NO SOLO CAJAS. */}
      {lines.length > 2 && (
        <>
          <span className="text-white/75 text-[0.6em]">
            {line3}
          </span>
          {showCursor && cursorLine === 2 && (
            <span className="inline-block w-[2px] md:w-[3px] h-[0.5em] bg-accent ml-1 align-middle" style={{ animation: "blink 0.6s step-end infinite" }} />
          )}
        </>
      )}
    </h1>
  );
};

const Hero = () => {
  const { ref, isVisible } = useInView(0.1);

  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-navy clip-diagonal">
      {/* Animated background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-72 md:w-[500px] h-72 md:h-[500px] bg-sky/15 rounded-full blur-[100px] animate-float-slow" />
        <div className="absolute bottom-1/4 -right-20 w-64 md:w-[400px] h-64 md:h-[400px] bg-accent/10 rounded-full blur-[100px] animate-float-delayed" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full grid-pattern opacity-40" />
      </div>

      {/* Decorative diagonal lines */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-[10%] w-px h-full bg-gradient-to-b from-transparent via-sky/20 to-transparent" />
        <div className="absolute top-0 right-[30%] w-px h-full bg-gradient-to-b from-transparent via-sky/10 to-transparent hidden md:block" />
      </div>

      <div ref={ref} className="container mx-auto px-5 md:px-8 max-w-7xl relative z-10 flex flex-col justify-center min-h-[100svh] pt-24 pb-20 md:pb-32">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Left content — 7 cols */}
          <div className={`lg:col-span-7 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky/10 border border-sky/20 text-sky-light text-xs font-bold uppercase tracking-wider mb-5 md:mb-6">
              <span className="w-2 h-2 rounded-full bg-sky animate-pulse" />
              #1 en mudanzas Colombia
            </div>

            {/* Giant heading — typewriter effect */}
            <TypewriterHeading />

            <p className="text-base md:text-lg text-white/80 mb-7 md:mb-8 max-w-lg leading-relaxed font-medium">
              Embalaje experto, transporte con GPS en tiempo real y montaje profesional. Tu mudanza premium en Colombia.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={`${WSP_LINK}?text=${encodeURIComponent("Hola! Quiero cotizar mi mudanza.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-gradient-to-r from-accent to-accent-light text-white px-7 py-4 rounded-2xl font-bold text-base flex items-center justify-center gap-2 hover:shadow-xl hover:shadow-accent/25 transition-all duration-300 active:scale-[0.97] hover:scale-[1.02]"
              >
                Cotizar por WhatsApp
                <ArrowRight size={20} className="group-hover:translate-x-1.5 transition-transform duration-300" />
              </a>
              <a
                href={`${WSP_LINK}?text=${encodeURIComponent("Hola! Necesito informacion sobre sus servicios de mudanza.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-4 rounded-2xl font-semibold text-base border-2 border-white/15 text-white/80 hover:border-sky/50 hover:text-white hover:bg-sky/5 transition-all flex items-center justify-center gap-2 active:scale-[0.97]"
              >
                <Phone size={18} />
                Escribenos Ahora
              </a>
            </div>

            {/* Trust row */}
            <div className="mt-8 md:mt-10 flex flex-wrap items-center gap-5 text-sm font-medium text-white/40">
              <div className="flex items-center gap-2">
                <Shield size={16} className="text-sky-light" /> Seguro incluido
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-sky-light" /> Sin costos ocultos
              </div>
              <div className="flex items-center gap-2">
                <Clock size={16} className="text-sky-light" /> Respuesta en 5 min
              </div>
            </div>
          </div>

          {/* Right — hero image + floating cards */}
          <div className={`lg:col-span-5 relative ${isVisible ? "animate-scale-in" : "opacity-0"}`}>
            {/* Mobile slideshow */}
            <div className="lg:hidden relative">
              <HeroSlideshow className="w-full h-64 sm:h-80 rounded-2xl shadow-2xl shadow-sky/10 border border-white/10" />
              {/* Floating badge */}
              <div className="absolute bottom-8 left-3 z-30 bg-navy/80 backdrop-blur-md text-white px-4 py-2.5 rounded-xl flex items-center gap-3 border border-white/10">
                <span className="font-display font-900 text-2xl text-accent">4.9</span>
                <div>
                  <div className="flex text-accent">
                    {[1, 2, 3, 4, 5].map(i => <Star key={i} size={12} fill="currentColor" />)}
                  </div>
                  <span className="text-[10px] text-white/50">+500 mudanzas</span>
                </div>
              </div>
            </div>

            {/* Desktop slideshow */}
            <div className="relative hidden lg:block">
              <HeroSlideshow className="w-full aspect-video rounded-3xl border border-white/10 shadow-2xl" />

              {/* Floating guarantee card */}
              <div className="absolute -top-4 -left-8 z-30 animate-float-slow">
                <div className="bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-2xl shadow-navy/20 border border-white/50 rotate-[-3deg] hover:rotate-0 transition-transform duration-500">
                  <div className="flex items-center gap-3">
                    <div className="bg-sky-50 p-2 rounded-xl text-sky">
                      <Shield size={20} />
                    </div>
                    <div>
                      <h3 className="font-bold text-sm text-navy">Garantia Total</h3>
                      <p className="text-[11px] text-slate">100% asegurado</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating review card */}
              <div className="absolute -bottom-2 -right-6 z-30 animate-float-delayed">
                <div className="bg-navy-light/95 backdrop-blur-md text-white p-4 rounded-2xl shadow-2xl border border-white/10 rotate-[3deg] hover:rotate-0 transition-transform duration-500">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="font-display font-900 text-2xl text-accent">4.9</span>
                    <div className="flex text-accent">
                      {[1, 2, 3, 4, 5].map(i => <Star key={i} size={12} fill="currentColor" />)}
                    </div>
                  </div>
                  <p className="text-xs text-white/60 max-w-[180px]">"El mejor servicio de mudanza en Colombia"</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="mt-12 md:mt-16 pt-8 border-t border-white/10">
          <div className="grid grid-cols-3 gap-4 md:flex md:justify-center md:gap-16">
            <StatBadge value={500} suffix="+" label="Mudanzas exitosas" />
            <StatBadge value={98} suffix="%" label="Clientes satisfechos" />
            <StatBadge value={15} suffix="+" label="Ciudades en Colombia" />
          </div>
        </div>
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-white/30 animate-bounce hidden md:block">
        <ChevronDown size={28} />
      </div>
    </section>
  );
};

const Marquee = () => {
  const items = Array.from({ length: 5 }, (_, i) => i);
  const phrases = ["MUDANZA SEGURA", "EMBALAJE EXPERTO", "TRANSPORTE GPS", "SIN ESTRES", "PRECIO JUSTO"];

  return (
    <div className="py-5 md:py-6 bg-gradient-to-r from-accent via-accent-light to-accent overflow-hidden flex whitespace-nowrap relative -mt-16 md:-mt-24 z-20">
      <div className="flex items-center gap-8 md:gap-14 text-white font-display font-800 text-xl md:text-3xl uppercase tracking-wider animate-marquee">
        {items.map((i) => (
          <div key={`a-${i}`} className="flex items-center gap-8 md:gap-14">
            <span>{phrases[i % phrases.length]}</span>
            <span className="w-2.5 h-2.5 md:w-3 md:h-3 bg-white/60 rounded-full flex-shrink-0" />
          </div>
        ))}
        {items.map((i) => (
          <div key={`b-${i}`} className="flex items-center gap-8 md:gap-14">
            <span>{phrases[i % phrases.length]}</span>
            <span className="w-2.5 h-2.5 md:w-3 md:h-3 bg-white/60 rounded-full flex-shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
};

const ServiceCard: React.FC<ServiceCardProps> = ({ icon: Icon, title, desc, accent }) => (
  <div className={`group relative p-6 md:p-8 rounded-2xl md:rounded-3xl transition-all duration-500 active:scale-[0.98] md:hover:-translate-y-2 overflow-hidden
    ${accent
      ? "bg-gradient-to-br from-navy to-navy-light text-white shadow-2xl shadow-navy/30"
      : "bg-white border border-gray-100 hover:border-sky/30 hover:shadow-xl hover:shadow-sky/10"
    }`}
  >
    {/* Corner accent */}
    <div className={`absolute top-0 right-0 w-24 h-24 rounded-bl-[3rem] ${accent ? "bg-sky/10" : "bg-sky-50"} transition-all duration-500 group-hover:w-32 group-hover:h-32`} />

    <div className={`relative z-10 w-12 h-12 md:w-14 md:h-14 rounded-2xl flex items-center justify-center mb-5 md:mb-6 group-hover:scale-110 transition-transform duration-300
      ${accent ? "bg-sky/20 text-sky-light" : "bg-gradient-to-br from-sky-50 to-sky-100 text-sky"}`}
    >
      <Icon size={24} strokeWidth={1.5} />
    </div>
    <h3 className="relative z-10 font-display font-800 text-xl md:text-2xl mb-2 md:mb-3">{title}</h3>
    <p className={`relative z-10 text-sm md:text-base leading-relaxed ${accent ? "text-white/60" : "text-slate"}`}>{desc}</p>
  </div>
);

const Services = () => {
  const { ref, isVisible } = useInView();

  return (
    <section id="servicios" className="py-20 md:py-32 px-5 md:px-8 relative">
      <div ref={ref} className="container mx-auto max-w-7xl">
        <div className={`max-w-2xl mb-12 md:mb-20 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <span className="text-sky font-bold tracking-wider uppercase text-xs md:text-sm">Nuestros servicios</span>
          <h2 className="font-display font-900 text-4xl md:text-5xl lg:text-6xl mt-2 mb-3 md:mb-4 text-navy">
            Todo lo que necesitas
            <span className="text-sky">.</span>
          </h2>
          <p className="text-slate text-sm md:text-base">Cada servicio pensado en la seguridad de tus pertenencias y tu completa tranquilidad.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          <ServiceCard
            icon={Package}
            title="Embalaje Premium"
            desc="Materiales de primera calidad para proteger desde tu vajilla mas delicada hasta tus muebles mas pesados."
          />
          <ServiceCard
            icon={Truck}
            title="Transporte Seguro"
            desc="Flota moderna con seguimiento GPS en tiempo real. Sabras donde estan tus cosas en todo momento."
            accent
          />
          <ServiceCard
            icon={Clock}
            title="Servicio Express"
            desc="Mudanza de ultima hora? Equipos de respuesta rapida para mudanzas urgentes en menos de 24 horas."
          />
        </div>
      </div>
    </section>
  );
};

const ProcessStep: React.FC<ProcessStepProps> = ({ step, title, desc, isLast }) => (
  <div className="relative flex gap-4 md:flex-col md:items-center lg:items-start">
    {/* Mobile vertical connector */}
    {!isLast && (
      <div className="absolute left-6 top-14 w-0.5 h-[calc(100%-3rem)] bg-gradient-to-b from-sky/30 to-transparent md:hidden" />
    )}

    <div className="w-12 h-12 md:w-20 md:h-20 bg-gradient-to-br from-sky to-sky-dark rounded-2xl md:rounded-3xl flex items-center justify-center font-display font-900 text-lg md:text-2xl text-white flex-shrink-0 shadow-lg shadow-sky/30 md:mb-5 relative z-10">
      {step}
    </div>

    <div className="pb-8 md:pb-0">
      <h3 className="font-display font-800 text-lg md:text-xl mb-1 md:mb-2 md:text-center lg:text-left">{title}</h3>
      <p className="text-slate text-sm leading-relaxed md:text-center lg:text-left">{desc}</p>
    </div>
  </div>
);

const Process = () => {
  const { ref, isVisible } = useInView();
  const steps = [
    { step: "01", title: "Cotiza", desc: "Usa nuestra calculadora o llamanos para un estimado inicial en minutos." },
    { step: "02", title: "Agenda", desc: "Elige la fecha que mas te convenga. Trabajamos domingos y festivos." },
    { step: "03", title: "Empacamos", desc: "Nuestro equipo experto protege tus muebles y empaca todas tus cajas." },
    { step: "04", title: "Traslado", desc: "Transporte seguro y ubicacion de muebles en tu nuevo hogar." },
  ];

  return (
    <section id="proceso" className="py-20 md:py-32 px-5 md:px-8 bg-white relative overflow-hidden grain">
      {/* Decorative circle */}
      <div className="absolute -right-32 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full border border-sky/10 hidden lg:block" />
      <div className="absolute -right-16 top-1/2 -translate-y-1/2 w-64 h-64 rounded-full border border-sky/5 hidden lg:block" />

      <div ref={ref} className="container mx-auto max-w-7xl relative z-10">
        <div className={`max-w-2xl mb-12 md:mb-20 md:text-center md:mx-auto transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <span className="text-accent font-bold tracking-wider uppercase text-xs md:text-sm">Paso a paso</span>
          <h2 className="font-display font-900 text-4xl md:text-5xl mt-2 mb-3 md:mb-4 text-navy">
            Simple como 1, 2, 3, 4<span className="text-accent">.</span>
          </h2>
          <p className="text-slate text-sm md:text-base">Proceso optimizado para que sea lo mas fluido posible.</p>
        </div>

        {/* Mobile vertical / Desktop horizontal */}
        <div className="md:hidden">
          {steps.map((item, i) => (
            <ProcessStep key={i} {...item} isLast={i === steps.length - 1} />
          ))}
        </div>

        <div className="hidden md:grid md:grid-cols-4 gap-8 relative">
          <div className="absolute top-10 left-[10%] w-[80%] h-0.5 bg-gradient-to-r from-sky/20 via-sky/40 to-sky/20 -z-10" />
          {steps.map((item, i) => (
            <ProcessStep key={i} {...item} isLast={i === steps.length - 1} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ReservationButton = ({ rooms, distance, price }: { rooms: number; distance: number; price: string }) => {
  const wspMessage = `Hola! Quiero reservar una mudanza.\n- Habitaciones: ${rooms}\n- Distancia: ${distance} km\n- Presupuesto estimado: ${price}\nMe pueden dar mas detalles?`;

  return (
    <a
      href={`${WSP_LINK}?text=${encodeURIComponent(wspMessage)}`}
      target="_blank"
      rel="noopener noreferrer"
      className="w-full font-bold text-base md:text-lg py-4 rounded-2xl transition-all duration-300 shadow-lg flex items-center justify-center gap-2 active:scale-[0.97] bg-gradient-to-r from-accent to-accent-light text-white hover:shadow-xl hover:shadow-accent/30 hover:scale-[1.01]"
    >
      Reservar por WhatsApp
      <ArrowRight size={20} />
    </a>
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
    <section id="calculadora" className="py-20 md:py-32 px-5 md:px-8 relative overflow-hidden clip-diagonal-reverse" style={{ background: "linear-gradient(135deg, #0B1120 0%, #0c1a3a 50%, #0B1120 100%)" }}>
      {/* Background effects */}
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="absolute top-0 left-1/3 w-96 h-96 bg-sky/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-accent/5 rounded-full blur-[100px]" />

      <div ref={ref} className="container mx-auto max-w-7xl relative z-10 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center pt-8 md:pt-16">
        <div className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <span className="text-sky-light font-bold tracking-wider uppercase text-xs md:text-sm">Calculadora</span>
          <h2 className="font-display font-900 text-3xl md:text-5xl lg:text-6xl text-white mt-2 mb-4 md:mb-6">
            Presupuesto<br />
            transparente<span className="text-accent">.</span>
          </h2>
          <p className="text-white/40 text-sm md:text-lg mb-6 md:mb-8 leading-relaxed max-w-md">
            Calculadora rapida para una estimacion en pesos colombianos. El precio final se ajusta tras una videollamada de 5 minutos.
          </p>
          <ul className="space-y-3 md:space-y-4">
            {[
              { icon: CheckCircle2, text: "Sin depositos ocultos" },
              { icon: Clock, text: "Cancelacion gratuita hasta 48h antes" },
              { icon: Shield, text: "Seguro a todo riesgo incluido" },
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-sm md:text-base text-white/70">
                <div className="bg-sky/20 rounded-lg p-1.5 flex-shrink-0">
                  <item.icon size={14} className="text-sky-light" />
                </div>
                <span className="font-medium">{item.text}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className={`bg-white p-6 md:p-8 rounded-2xl md:rounded-3xl shadow-2xl shadow-navy/50 border border-white/20 transition-all duration-700 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <div className="space-y-6 md:space-y-8">
            <div>
              <div className="flex justify-between mb-3 md:mb-4">
                <label className="font-bold text-base md:text-lg text-navy">Habitaciones</label>
                <span className="font-display font-800 text-sky text-xl">{rooms}</span>
              </div>
              <input
                type="range" min="1" max="6" value={rooms}
                onChange={(e) => setRooms(parseInt(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-slate/60 mt-2">
                <span>Estudio</span>
                <span>Casa Grande</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-3 md:mb-4">
                <label className="font-bold text-base md:text-lg text-navy">Distancia</label>
                <span className="font-display font-800 text-sky text-xl">{distance} km</span>
              </div>
              <input
                type="range" min="5" max="500" step="5" value={distance}
                onChange={(e) => setDistance(parseInt(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-slate/60 mt-2">
                <span>Local</span>
                <span>Larga distancia</span>
              </div>
            </div>

            <div className="pt-6 md:pt-8 border-t border-gray-100">
              <div className="flex justify-between items-end mb-5 md:mb-6">
                <span className="text-slate font-medium text-sm">Estimacion</span>
                <div className="text-right">
                  <span className="font-display font-900 text-3xl md:text-4xl text-navy">
                    {formatPrice(estimatedPrice)}
                  </span>
                  <p className="text-xs text-slate/60 mt-1">IVA incluido</p>
                </div>
              </div>
              <ReservationButton rooms={rooms} distance={distance} price={formatPrice(estimatedPrice)} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const TestimonialCard: React.FC<TestimonialCardProps> = ({ text, author, loc, role, index }) => (
  <div className="w-[85vw] md:w-auto bg-white p-6 md:p-8 rounded-2xl md:rounded-3xl shadow-sm border border-gray-100 md:hover:-translate-y-2 md:hover:shadow-xl md:hover:shadow-sky/5 transition-all duration-300 group">
    <div className="flex text-accent mb-4 md:mb-5">
      {[1, 2, 3, 4, 5].map(j => <Star key={j} size={16} fill="currentColor" />)}
    </div>
    <p className="text-navy/80 text-sm md:text-base mb-6 md:mb-8 leading-relaxed font-medium">"{text}"</p>
    <div className="flex items-center gap-3 md:gap-4">
      <div className="w-11 h-11 md:w-12 md:h-12 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-sky/20 group-hover:ring-sky/40 transition-all">
        <img src={`https://i.pravatar.cc/150?u=${index}`} alt={author} className="w-full h-full object-cover" loading="lazy" />
      </div>
      <div>
        <h4 className="font-bold text-sm text-navy">{author}</h4>
        <p className="text-xs text-slate">{role} &middot; {loc}</p>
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
      text: "Tenia mucho miedo por mi piano, pero lo trataron con un cuidado impresionante. El equipo de Mundial de Mudanza son verdaderos profesionales.",
      author: "Andres Jaramillo",
      loc: "Medellin",
      role: "Musico",
    },
    {
      text: "La mejor inversion para mi tranquilidad. Me mude de Cali a Bogota y todo llego intacto. El precio fue justo y sin sorpresas.",
      author: "Valentina Osorio",
      loc: "Cali a Bogota",
      role: "Arquitecta",
    },
  ];

  return (
    <section id="testimonios" className="py-20 md:py-32 px-5 md:px-8 bg-sky-50/50 relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-sky/5 rounded-full blur-[100px]" />

      <div ref={ref} className="container mx-auto max-w-7xl">
        <div className={`flex flex-col md:flex-row justify-between md:items-end mb-10 md:mb-16 gap-4 md:gap-6 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <div className="max-w-xl">
            <span className="text-sky font-bold tracking-wider uppercase text-xs md:text-sm">Testimonios</span>
            <h2 className="font-display font-900 text-4xl md:text-5xl mt-2 mb-2 md:mb-3 text-navy">
              Lo que dicen<br />nuestros clientes<span className="text-accent">.</span>
            </h2>
            <p className="text-slate text-sm md:text-base">Mas de 500 familias en Colombia confian en nosotros cada mes.</p>
          </div>
          <div className="flex items-center gap-3 bg-white px-5 py-3 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex text-accent">
              {[1, 2, 3, 4, 5].map(i => <Star key={i} size={18} fill="currentColor" />)}
            </div>
            <div className="border-l border-gray-200 pl-3">
              <span className="font-display font-900 text-xl text-navy">4.9</span>
              <span className="text-xs text-slate ml-1">/5.0</span>
            </div>
          </div>
        </div>

        {/* Mobile scroll */}
        <div className="testimonial-scroll md:hidden -mx-5 px-5">
          {reviews.map((review, i) => (
            <TestimonialCard key={i} {...review} index={i} />
          ))}
        </div>

        {/* Desktop grid */}
        <div className="hidden md:grid md:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <TestimonialCard key={i} {...review} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Gallery Data ---
const GALLERY_ITEMS = [
  { src: "/img/embalaje-muebles.jpeg", label: "Embalaje profesional", span: "md:col-span-2 md:row-span-2" },
  { src: "/img/sillas-protegidas.jpeg", label: "Proteccion individual", span: "" },
  { src: "/img/carga-camion.jpeg", label: "Carga asegurada", span: "" },
  { src: "/img/camion-interior.jpeg", label: "Transporte organizado", span: "md:col-span-2" },
  { src: "/img/equipo-trabajo.jpeg", label: "Equipo experto", span: "" },
  { src: "/img/edificio-destino.jpeg", label: "Entrega a domicilio", span: "" },
  { src: "/img/cajas-organizadas.jpeg", label: "Todo protegido", span: "" },
];

const GalleryCard: React.FC<{ src: string; label: string; span: string; index: number }> = ({ src, label, span, index }) => (
  <div className={`gallery-card group relative overflow-hidden rounded-2xl md:rounded-3xl ${span} cursor-pointer`}>
    <div className="w-full h-full min-h-[200px] md:min-h-[240px]">
      <img
        src={src}
        alt={label}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        loading="lazy"
      />
    </div>
    {/* Dark overlay on hover */}
    <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />
    {/* Label */}
    <div className="absolute bottom-0 left-0 right-0 p-4 md:p-5 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
      <span className="inline-block bg-accent/90 backdrop-blur-sm text-white text-xs md:text-sm font-bold px-3 py-1.5 rounded-lg mb-2">
        {label}
      </span>
      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
        <Camera size={14} className="text-white/60" />
        <span className="text-white/60 text-xs">Trabajo real</span>
      </div>
    </div>
    {/* Top-right counter badge */}
    <div className="absolute top-3 right-3 bg-white/20 backdrop-blur-md text-white text-xs font-bold px-2.5 py-1 rounded-full border border-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
      {String(index + 1).padStart(2, "0")}
    </div>
  </div>
);

const Gallery = () => {
  const { ref, isVisible } = useInView(0.1);

  return (
    <section id="galeria" className="py-20 md:py-32 px-5 md:px-8 bg-white relative overflow-hidden grain">
      {/* Decorative elements */}
      <div className="absolute -left-32 top-1/3 w-64 h-64 bg-sky/5 rounded-full blur-[100px]" />
      <div className="absolute -right-32 bottom-1/3 w-64 h-64 bg-accent/5 rounded-full blur-[100px]" />

      <div ref={ref} className="container mx-auto max-w-7xl relative z-10">
        {/* Header */}
        <div className={`flex flex-col md:flex-row justify-between md:items-end mb-10 md:mb-14 gap-4 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <div className="max-w-xl">
            <span className="text-sky font-bold tracking-wider uppercase text-xs md:text-sm">Nuestro trabajo</span>
            <h2 className="font-display font-900 text-4xl md:text-5xl lg:text-6xl mt-2 mb-2 md:mb-3 text-navy">
              Asi cuidamos<br className="hidden md:block" /> tus cosas<span className="text-accent">.</span>
            </h2>
            <p className="text-slate text-sm md:text-base">Fotos reales de nuestros servicios. Sin filtros, sin stock photos — trabajo real.</p>
          </div>
          <div className="flex items-center gap-3 bg-sky-50 px-5 py-3 rounded-2xl border border-sky/10">
            <Camera size={20} className="text-sky" />
            <span className="font-bold text-sm text-navy">{GALLERY_ITEMS.length} fotos reales</span>
          </div>
        </div>

        {/* Mobile: horizontal scroll */}
        <div className="gallery-scroll md:hidden -mx-5 px-5 flex gap-3 overflow-x-auto snap-x snap-mandatory pb-4" style={{ scrollbarWidth: "none" }}>
          {GALLERY_ITEMS.map((item, i) => (
            <div key={i} className="w-[75vw] flex-shrink-0 snap-center h-64 rounded-2xl overflow-hidden relative group">
              <img src={item.src} alt={item.label} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/20 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <span className="bg-accent/90 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-lg">{item.label}</span>
              </div>
              <div className="absolute top-3 right-3 bg-white/20 backdrop-blur-md text-white text-xs font-bold px-2.5 py-1 rounded-full border border-white/20">
                {String(i + 1).padStart(2, "0")}
              </div>
            </div>
          ))}
        </div>

        {/* Desktop: Bento grid */}
        <div className="hidden md:grid md:grid-cols-4 md:grid-rows-3 gap-4 md:h-[700px]">
          {GALLERY_ITEMS.map((item, i) => (
            <GalleryCard key={i} {...item} index={i} />
          ))}
        </div>

        {/* CTA below gallery */}
        <div className={`mt-10 md:mt-14 text-center transition-all duration-700 delay-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <p className="text-slate text-sm md:text-base mb-5">Asi trabajamos. Asi cuidamos lo que mas te importa.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href={`${WSP_LINK}?text=${encodeURIComponent("Hola! Vi su galeria y quiero cotizar mi mudanza.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-accent to-accent-light text-white px-8 py-4 rounded-2xl font-bold text-base hover:shadow-xl hover:shadow-accent/25 transition-all duration-300 hover:scale-[1.02] active:scale-[0.97]"
            >
              Cotiza tu Mudanza
              <ArrowRight size={20} />
            </a>
            <a
              href="#proceso"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-semibold text-base border-2 border-gray-200 text-navy hover:border-sky/50 hover:bg-sky-50 transition-all active:scale-[0.97]"
            >
              Ver como funciona
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="bg-navy pt-16 md:pt-24 pb-8 md:pb-10 px-5 md:px-8 relative overflow-hidden">
    {/* Background */}
    <div className="absolute inset-0 grid-pattern opacity-20" />
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-sky/30 to-transparent" />

    <div className="container mx-auto max-w-7xl relative z-10">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 mb-12 md:mb-16">
        <div className="md:col-span-5">
          <a href="#" className="inline-block mb-5 group">
            <img
              src="/img/logo.png"
              alt="Mundial de Mudanzas"
              className="h-20 md:h-24 w-auto drop-shadow-lg brightness-110 group-hover:scale-105 transition-transform duration-300"
              loading="lazy"
            />
          </a>
          <p className="text-white/70 max-w-sm text-sm leading-relaxed">
            Reinventando la experiencia de mudanza en Colombia con tecnologia, cuidado y un equipo humano excepcional.
          </p>

          {/* Social proof mini */}
          <div className="mt-6 flex items-center gap-4">
            <div className="flex -space-x-2">
              {[0, 1, 2, 3].map(i => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-navy overflow-hidden">
                  <img src={`https://i.pravatar.cc/80?u=footer${i}`} alt="" className="w-full h-full object-cover" loading="lazy" />
                </div>
              ))}
            </div>
            <span className="text-xs text-white/70">+500 clientes felices</span>
          </div>
        </div>

        <div className="md:col-span-2 md:col-start-7">
          <h4 className="font-bold mb-4 md:mb-6 text-xs uppercase tracking-wider text-white/90">Empresa</h4>
          <ul className="space-y-3 text-white/70 text-sm">
            <li><a href="#" className="hover:text-sky-light transition-colors">Sobre Nosotros</a></li>
            <li><a href="#" className="hover:text-sky-light transition-colors">Carreras</a></li>
            <li><a href="#" className="hover:text-sky-light transition-colors">Blog</a></li>
            <li><a href="#" className="hover:text-sky-light transition-colors">Prensa</a></li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <h4 className="font-bold mb-4 md:mb-6 text-xs uppercase tracking-wider text-white/90">Servicios</h4>
          <ul className="space-y-3 text-white/70 text-sm">
            <li><a href="#servicios" className="hover:text-sky-light transition-colors">Embalaje</a></li>
            <li><a href="#servicios" className="hover:text-sky-light transition-colors">Transporte</a></li>
            <li><a href="#servicios" className="hover:text-sky-light transition-colors">Express</a></li>
            <li><a href={`${WSP_LINK}?text=${encodeURIComponent("Hola! Quiero cotizar mi mudanza.")}`} target="_blank" rel="noopener noreferrer" className="hover:text-sky-light transition-colors">Cotizar</a></li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <h4 className="font-bold mb-4 md:mb-6 text-xs uppercase tracking-wider text-white/90">Contacto</h4>
          <ul className="space-y-3 text-white/70 text-sm">
            <li>
              <a href={`${WSP_LINK}?text=${encodeURIComponent("Hola! Necesito informacion sobre mudanzas.")}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-sky-light transition-colors">
                <Phone size={14} /> +57 313 253 4995
              </a>
            </li>
            <li className="flex items-center gap-2">
              <MapPin size={14} /> Bogota, Colombia
            </li>
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              Disponible 24/7
            </li>
          </ul>
        </div>
      </div>

      {/* Legal links */}
      <div className="flex flex-col md:flex-row justify-between items-center text-xs text-white/25 pt-6 md:pt-8 border-t border-white/10 gap-3">
        <p>&copy; {new Date().getFullYear()} Mundial de Mudanza. Todos los derechos reservados.</p>
        <div className="flex gap-4 md:gap-6">
          <a href="#" className="hover:text-white/50 transition-colors">Privacidad</a>
          <a href="#" className="hover:text-white/50 transition-colors">Terminos</a>
          <a href="#" className="hover:text-white/50 transition-colors">Cookies</a>
        </div>
      </div>

      {/* Developer signature */}
      <div className="mt-6 pt-5 border-t border-white/[0.04] flex flex-col items-center gap-3">
        {/* Animated lines + dot */}
        <div className="flex items-center gap-3 w-full max-w-[220px]">
          <div
            className="flex-1 h-px origin-right"
            style={{
              background: "linear-gradient(90deg, transparent, #0EA5E9)",
              animation: "lineExpand 3s ease-in-out infinite",
            }}
          />
          <div
            className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-sky to-accent"
            style={{ animation: "dotPulse 3s ease-in-out infinite" }}
          />
          <div
            className="flex-1 h-px origin-left"
            style={{
              background: "linear-gradient(270deg, transparent, #FF6B00)",
              animation: "lineExpand 3s ease-in-out infinite",
            }}
          />
        </div>

        {/* Text */}
        <div className="flex flex-col items-center gap-1">
          <span className="text-[10px] uppercase tracking-[0.25em] text-white/70 font-semibold">
            Desarrollado por
          </span>
          <span
            className="font-display font-800 text-sm tracking-wide text-transparent bg-clip-text"
            style={{
              backgroundImage: "linear-gradient(90deg, #0EA5E9, #38BDF8, #ffffff, #FF8A33, #FF6B00, #ffffff, #0EA5E9)",
              backgroundSize: "200% auto",
              animation: "signatureShimmer 4s linear infinite",
            }}
          >
            Giuseppe Capurro
          </span>
        </div>

        {/* Bottom accent */}
        <Code2 size={13} className="text-white/10" />
      </div>
    </div>
  </footer>
);

// --- Splash Screen ---
const SPLASH_DURATION = 3500;
const CURTAIN_START = 2900;

const SplashScreen = ({ onComplete }: { onComplete: () => void }) => {
  const [phase, setPhase] = useState<"loading" | "curtain" | "done">("loading");

  useEffect(() => {
    document.body.style.overflow = "hidden";

    const curtainTimer = setTimeout(() => setPhase("curtain"), CURTAIN_START);
    const doneTimer = setTimeout(() => {
      setPhase("done");
      document.body.style.overflow = "";
      onComplete();
    }, SPLASH_DURATION);

    return () => {
      clearTimeout(curtainTimer);
      clearTimeout(doneTimer);
      document.body.style.overflow = "";
    };
  }, [onComplete]);

  if (phase === "done") return null;

  return (
    <div className="fixed inset-0 z-[100]">
      {/* Left curtain */}
      <div
        className={`absolute top-0 left-0 w-1/2 h-full z-[102] ${phase === "curtain" ? "animate-curtain-left" : ""}`}
        style={{ background: "linear-gradient(135deg, #0B1120 0%, #0f1b36 100%)" }}
      />
      {/* Right curtain */}
      <div
        className={`absolute top-0 right-0 w-1/2 h-full z-[102] ${phase === "curtain" ? "animate-curtain-right" : ""}`}
        style={{ background: "linear-gradient(225deg, #0B1120 0%, #0f1b36 100%)" }}
      />

      {/* Center content */}
      <div className={`absolute inset-0 z-[103] flex flex-col items-center justify-center ${phase === "curtain" ? "animate-splash-exit" : ""}`}>
        {/* Background grid */}
        <div className="absolute inset-0 grid-pattern opacity-20" />

        {/* Glow orbs */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 md:w-96 h-64 md:h-96 bg-sky/10 rounded-full blur-[100px] animate-glow-expand opacity-0" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 md:w-72 h-48 md:h-72 bg-accent/8 rounded-full blur-[80px] animate-glow-expand opacity-0" style={{ animationDelay: "0.8s" }} />
        </div>

        {/* Floating particles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 md:w-1.5 md:h-1.5 bg-sky-light/40 rounded-full"
              style={{
                left: `${15 + i * 10}%`,
                bottom: `${10 + (i % 3) * 15}%`,
                animation: `particleFloat ${2 + (i % 3)}s ease-out ${0.8 + i * 0.2}s forwards`,
                opacity: 0,
              }}
            />
          ))}
        </div>

        {/* Logo */}
        <div className="relative animate-logo-reveal opacity-0">
          <div className="absolute inset-[-20px] md:inset-[-30px] rounded-full border border-sky/20 animate-glow-expand opacity-0" />
          <div className="absolute inset-[-40px] md:inset-[-60px] rounded-full border border-sky/10 animate-glow-expand opacity-0" style={{ animationDelay: "0.9s" }} />
          <img
            src="/img/logo.png"
            alt="Mundial de Mudanzas"
            className="w-32 h-32 md:w-44 md:h-44 object-contain drop-shadow-2xl"
          />
        </div>

        {/* Tagline */}
        <p className="animate-text-reveal opacity-0 mt-6 md:mt-8 font-display font-700 text-xs md:text-sm text-white/60 uppercase tracking-[0.25em]">
          Tu mudanza, nuestra pasion
        </p>

        {/* Progress bar */}
        <div className="mt-8 md:mt-10 w-48 md:w-64 relative">
          <div className="h-[3px] bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full origin-left"
              style={{
                background: "linear-gradient(90deg, #0EA5E9, #FF6B00)",
                animation: `progressFill ${CURTAIN_START / 1000}s cubic-bezier(0.4, 0, 0.2, 1) 0.5s forwards`,
                transform: "scaleX(0)",
              }}
            >
              <div
                className="absolute inset-0 w-1/3 h-full bg-gradient-to-r from-transparent via-white/30 to-transparent"
                style={{ animation: "shimmer 1.5s ease-in-out infinite" }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Seam line between curtains */}
      <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-px h-full z-[104] bg-gradient-to-b from-transparent via-sky/30 to-transparent ${phase === "curtain" ? "animate-splash-exit" : ""}`} />
    </div>
  );
};

// --- Chatbot ---

const WorkerAvatar = () => (
  <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
    {/* Head circle */}
    <circle cx="18" cy="18" r="18" fill="#0B1120" />
    {/* Face */}
    <circle cx="18" cy="20" r="10" fill="#D4A574" />
    {/* Hard hat */}
    <path d="M8 16 C8 10, 28 10, 28 16 L26 16 C26 12, 10 12, 10 16 Z" fill="#FF6B00" />
    <rect x="7" y="15" width="22" height="3" rx="1.5" fill="#FF6B00" />
    <rect x="15" y="11" width="6" height="5" rx="1" fill="#E55A00" />
    {/* Eyes */}
    <circle cx="14.5" cy="19.5" r="1.2" fill="#0B1120" />
    <circle cx="21.5" cy="19.5" r="1.2" fill="#0B1120" />
    {/* Smile */}
    <path d="M14.5 23.5 Q18 26, 21.5 23.5" stroke="#0B1120" strokeWidth="1.2" strokeLinecap="round" fill="none" />
    {/* Shirt collar */}
    <path d="M11 28 Q18 32, 25 28 Q26 36, 10 36 Z" fill="#0EA5E9" />
  </svg>
);

const TypingIndicator = () => (
  <div className="flex items-end gap-2.5 mb-3">
    <WorkerAvatar />
    <div className="bg-white/80 backdrop-blur-sm border border-white/50 rounded-2xl rounded-bl-md px-4 py-3 shadow-sm">
      <div className="flex gap-1.5">
        <span className="w-2 h-2 bg-slate/40 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
        <span className="w-2 h-2 bg-slate/40 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
        <span className="w-2 h-2 bg-slate/40 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
      </div>
    </div>
  </div>
);

interface ChatMessage {
  from: "bot" | "user";
  text: string;
  options?: string[];
}

const FAQ_RESPONSES: Record<string, ChatMessage> = {
  inicio: {
    from: "bot",
    text: "Hola! Soy Carlos de Mundial de Mudanzas. En que te puedo ayudar hoy?",
    options: [
      "Cuanto cuesta una mudanza?",
      "Que incluye el servicio?",
      "Hacen mudanzas entre ciudades?",
      "Cuanto tiempo demora?",
      "Mis cosas estan aseguradas?",
      "Como puedo agendar?",
    ],
  },
  "Cuanto cuesta una mudanza?": {
    from: "bot",
    text: "El precio depende del volumen de objetos y la distancia. Una mudanza local en Bogota desde $350.000 COP. Mudanzas entre ciudades desde $1.200.000 COP. Para un presupuesto exacto sin compromiso, escribeme por WhatsApp y te cotizo en menos de 5 minutos!",
    options: ["Que incluye el servicio?", "Mis cosas estan aseguradas?", "Hablar por WhatsApp"],
  },
  "Que incluye el servicio?": {
    from: "bot",
    text: "Nuestro servicio incluye: embalaje con cobijas industriales y plastico stretch, desarme y arme de muebles, carga y descarga profesional, transporte en camion cerrado y seguro contra todo riesgo. Quieres que te cuente mas detalles? Escribeme al WhatsApp!",
    options: ["Cuanto cuesta una mudanza?", "Cuanto tiempo demora?", "Hablar por WhatsApp"],
  },
  "Hacen mudanzas entre ciudades?": {
    from: "bot",
    text: "Si! Cubrimos mas de 15 ciudades en Colombia. Bogota, Medellin, Cali, Barranquilla, Cartagena, Bucaramanga y mas. Mudanzas nacionales con seguimiento GPS. Para rutas especificas y precios, contactame directo por WhatsApp!",
    options: ["Cuanto cuesta una mudanza?", "Cuanto tiempo demora?", "Hablar por WhatsApp"],
  },
  "Cuanto tiempo demora?": {
    from: "bot",
    text: "Una mudanza local toma entre 3 a 6 horas dependiendo del volumen. Mudanzas entre ciudades de 1 a 3 dias segun la distancia. Tambien tenemos servicio Express para urgencias en 24h! Escribeme por WhatsApp y coordinamos la fecha ideal.",
    options: ["Que incluye el servicio?", "Mis cosas estan aseguradas?", "Hablar por WhatsApp"],
  },
  "Mis cosas estan aseguradas?": {
    from: "bot",
    text: "Absolutamente! Todas nuestras mudanzas incluyen seguro contra todo riesgo sin costo adicional. Cada objeto es inventariado y embalado con proteccion profesional. Tu tranquilidad es nuestra prioridad. Quieres saber mas? Hablemos por WhatsApp!",
    options: ["Que incluye el servicio?", "Cuanto cuesta una mudanza?", "Hablar por WhatsApp"],
  },
  "Como puedo agendar?": {
    from: "bot",
    text: "Super facil! Solo necesitas escribirme por WhatsApp con tu direccion de origen, destino y fecha deseada. Te doy cotizacion inmediata y agendamos. Trabajamos de lunes a domingo, incluso festivos. Dale, te espero!",
    options: ["Cuanto cuesta una mudanza?", "Hablar por WhatsApp"],
  },
};

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([FAQ_RESPONSES.inicio]);
  const [isTyping, setIsTyping] = useState(false);
  const [showPulse, setShowPulse] = useState(true);
  const [showBubble, setShowBubble] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // Show notification badge for 12s
  useEffect(() => {
    const timer = setTimeout(() => setShowPulse(false), 12000);
    return () => clearTimeout(timer);
  }, []);

  // Show tooltip bubble after 3s, hide after 10s
  useEffect(() => {
    const show = setTimeout(() => setShowBubble(true), 3000);
    const hide = setTimeout(() => setShowBubble(false), 13000);
    return () => { clearTimeout(show); clearTimeout(hide); };
  }, []);

  const handleOption = (option: string) => {
    if (option === "Hablar por WhatsApp") {
      window.open(`${WSP_LINK}?text=${encodeURIComponent("Hola! Me interesa cotizar una mudanza.")}`, "_blank");
      return;
    }

    const userMsg: ChatMessage = { from: "user", text: option };
    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    // Simulate typing delay
    setTimeout(() => {
      setIsTyping(false);
      const response = FAQ_RESPONSES[option];
      if (response) {
        setMessages((prev) => [...prev, response]);
      }
    }, 1200);
  };

  const handleReset = () => {
    setMessages([FAQ_RESPONSES.inicio]);
  };

  return (
    <>
      {/* Floating chat trigger */}
      <div className="fixed bottom-5 right-5 md:bottom-8 md:right-8 z-[60] flex flex-col items-end gap-3">
        {/* Tooltip bubble — appears after 3s, hides on open or after 8s */}
        {!isOpen && showBubble && (
          <div className="animate-fade-in-up relative mr-1">
            <div className="bg-white rounded-2xl shadow-xl shadow-navy/15 border border-gray-100 px-4 py-3 max-w-[220px]">
              <p className="text-navy text-[13px] font-semibold leading-snug">Necesitas ayuda con tu mudanza? 👋</p>
              <p className="text-slate text-[11px] mt-1">Respondo en segundos</p>
            </div>
            {/* Arrow pointing down-right */}
            <div className="absolute -bottom-2 right-5 w-4 h-4 bg-white border-r border-b border-gray-100 rotate-45" />
          </div>
        )}

        {/* Main button */}
        <button
          onClick={() => { setIsOpen(!isOpen); setShowPulse(false); setShowBubble(false); }}
          className="group relative cursor-pointer"
          aria-label={isOpen ? "Cerrar chat" : "Abrir chat"}
        >
          {/* Outer glow ring */}
          {!isOpen && (
            <span className="absolute inset-[-6px] rounded-full bg-gradient-to-br from-sky/30 to-accent/30 animate-pulse-glow" />
          )}

          {/* Button body */}
          <div className={`relative w-16 h-16 md:w-[72px] md:h-[72px] rounded-full flex items-center justify-center shadow-2xl transition-all duration-500 overflow-hidden
            ${isOpen
              ? "bg-navy-light scale-90"
              : "bg-gradient-to-br from-navy to-navy-light group-hover:scale-110 group-active:scale-95"
            }`}
          >
            {isOpen ? (
              <X size={24} className="text-white" />
            ) : (
              /* Worker avatar as button face */
              <svg width="44" height="44" viewBox="0 0 44 44" fill="none" className="transition-transform duration-300 group-hover:scale-110">
                <circle cx="22" cy="22" r="22" fill="#0B1120" />
                {/* Face */}
                <circle cx="22" cy="24" r="12" fill="#D4A574" />
                {/* Hard hat */}
                <path d="M10 19.5 C10 12, 34 12, 34 19.5 L32 19.5 C32 14, 12 14, 12 19.5 Z" fill="#FF6B00" />
                <rect x="8.5" y="18.5" width="27" height="3.5" rx="1.75" fill="#FF6B00" />
                <rect x="18" y="13" width="8" height="6" rx="1.5" fill="#E55A00" />
                {/* Eyes — friendly */}
                <ellipse cx="17.5" cy="23.5" rx="1.5" ry="1.6" fill="#0B1120" />
                <ellipse cx="26.5" cy="23.5" rx="1.5" ry="1.6" fill="#0B1120" />
                {/* Eye shine */}
                <circle cx="18.2" cy="22.8" r="0.6" fill="white" opacity="0.8" />
                <circle cx="27.2" cy="22.8" r="0.6" fill="white" opacity="0.8" />
                {/* Big smile */}
                <path d="M17 28 Q22 32, 27 28" stroke="#0B1120" strokeWidth="1.5" strokeLinecap="round" fill="none" />
                {/* Shirt */}
                <path d="M13 34 Q22 39, 31 34 Q33 44, 11 44 Z" fill="#0EA5E9" />
              </svg>
            )}
          </div>

          {/* Online dot */}
          {!isOpen && (
            <span className="absolute bottom-0 right-0 w-4 h-4 bg-green-400 rounded-full border-[2.5px] border-white shadow-sm">
              <span className="absolute inset-0 rounded-full bg-green-400 animate-ping opacity-40" />
            </span>
          )}

          {/* Notification badge */}
          {!isOpen && showPulse && (
            <span className="absolute -top-1 -left-1 w-6 h-6 bg-accent rounded-full border-[2.5px] border-white flex items-center justify-center text-[10px] font-bold text-white shadow-lg shadow-accent/30">
              1
            </span>
          )}
        </button>
      </div>

      {/* Chat window */}
      {isOpen && (
        <div className="fixed bottom-[6.5rem] md:bottom-[7.5rem] right-3 md:right-8 z-[59] w-[calc(100vw-1.5rem)] max-w-[380px] animate-scale-in origin-bottom-right">
          {/* Glass container */}
          <div className="rounded-3xl overflow-hidden shadow-2xl shadow-navy/30 border border-white/30 backdrop-blur-xl" style={{ background: "linear-gradient(135deg, rgba(241,245,249,0.95) 0%, rgba(224,242,254,0.9) 100%)" }}>
            {/* Header */}
            <div className="relative bg-gradient-to-r from-navy to-navy-light px-5 py-4 flex items-center gap-3">
              <div className="relative">
                <WorkerAvatar />
                <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-green-400 rounded-full border-2 border-navy" />
              </div>
              <div className="flex-1">
                <h4 className="font-display font-800 text-white text-sm">Carlos - Asesor</h4>
                <p className="text-sky-light/70 text-xs">En linea ahora</p>
              </div>
              <button
                onClick={handleReset}
                className="text-white/40 hover:text-white/80 transition-colors text-xs font-medium px-2 py-1 rounded-lg hover:bg-white/10 cursor-pointer"
              >
                Reiniciar
              </button>
            </div>

            {/* Messages area */}
            <div className="h-[340px] md:h-[380px] overflow-y-auto px-4 py-4 space-y-1 chat-messages">
              {messages.map((msg, i) => (
                <div key={i}>
                  {msg.from === "bot" ? (
                    <div className="flex items-end gap-2.5 mb-3">
                      <WorkerAvatar />
                      <div className="max-w-[75%]">
                        <div className="bg-white/80 backdrop-blur-sm border border-white/50 rounded-2xl rounded-bl-md px-4 py-3 shadow-sm">
                          <p className="text-navy text-[13px] leading-relaxed">{msg.text}</p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="flex justify-end mb-3">
                      <div className="max-w-[75%] bg-gradient-to-r from-sky to-sky-dark text-white rounded-2xl rounded-br-md px-4 py-3 shadow-sm">
                        <p className="text-[13px] leading-relaxed">{msg.text}</p>
                      </div>
                    </div>
                  )}

                  {/* Options buttons (only for last bot message) */}
                  {msg.from === "bot" && msg.options && i === messages.length - 1 && !isTyping && (
                    <div className="ml-11 flex flex-wrap gap-1.5 mb-3 mt-2">
                      {msg.options.map((opt) => (
                        <button
                          key={opt}
                          onClick={() => handleOption(opt)}
                          className={`text-xs font-semibold px-3.5 py-2 rounded-xl border transition-all duration-200 cursor-pointer active:scale-95
                            ${opt === "Hablar por WhatsApp"
                              ? "bg-green-500 text-white border-green-500 hover:bg-green-600 shadow-md shadow-green-500/20"
                              : "bg-white/70 text-navy border-white/50 hover:border-sky/50 hover:bg-sky-50"
                            }`}
                        >
                          {opt === "Hablar por WhatsApp" ? (
                            <span className="flex items-center gap-1.5">
                              <Send size={12} />
                              WhatsApp
                            </span>
                          ) : opt}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {isTyping && <TypingIndicator />}
              <div ref={messagesEndRef} />
            </div>

            {/* Footer — WhatsApp CTA */}
            <div className="px-4 pb-4 pt-2 border-t border-white/30">
              <a
                href={`${WSP_LINK}?text=${encodeURIComponent("Hola! Me interesa cotizar una mudanza.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full bg-green-500 hover:bg-green-600 text-white font-bold text-sm py-3 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-green-500/25 active:scale-[0.97]"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Escribir por WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const handleSplashComplete = useCallback(() => setShowSplash(false), []);

  return (
    <div className="min-h-screen font-sans">
      {showSplash && <SplashScreen onComplete={handleSplashComplete} />}
      <Navbar />
      <Hero />
      <Marquee />
      <Services />
      <Gallery />
      <Process />
      <Testimonials />
      <Calculator />
      <Footer />
      <Chatbot />
    </div>
  );
}
