import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { motion, useInView } from 'framer-motion';
import {
  Leaf,
  Upload,
  Search,
  MessageCircle,
  ShieldCheck,
  ShoppingCart,
  Truck,
  BarChart3,
  MapPin,
  Route,
  Filter,
  Star,
  CheckCircle,
  Sprout,
  Quote,
} from 'lucide-react';
import { testimonials, platformStats, cameroonCities } from '../data/mockData';

/* ─────────────────── easing ─────────────────── */
const easeOut = [0.16, 1, 0.3, 1] as [number, number, number, number];
const easeSpring = [0.34, 1.56, 0.64, 1] as [number, number, number, number];

/* ═══════════════════ HERO ═══════════════════ */
function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        setOffset(window.scrollY * 0.5);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const headlineWords = 'Connectez vos récoltes aux meilleurs acheteurs'.split(' ');

  return (
    <section
      ref={heroRef}
      className="relative min-h-[100dvh] min-h-[700px] flex items-center overflow-hidden"
    >
      {/* Background */}
      <div
        className="absolute inset-0 z-0"
        style={{ transform: `translateY(${offset}px)` }}
      >
        <img
          src="/hero-bg.jpg"
          alt=""
          className="w-full h-[120%] object-cover"
        />
      </div>
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            'linear-gradient(105deg, rgba(26,26,20,0.88) 0%, rgba(26,26,20,0.6) 55%, rgba(26,26,20,0.2) 100%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-24 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-8">
          {/* Left column */}
          <div className="flex-1 max-w-2xl">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4, ease: easeOut }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-radius-full bg-sage/30 backdrop-blur-sm mb-6"
            >
              <Leaf className="w-4 h-4 text-sage" />
              <span className="text-label uppercase text-sage font-semibold tracking-wider">
                Plateforme B2B Agricole #1 au Cameroun
              </span>
            </motion.div>

            {/* Headline word-by-word */}
            <h1 className="font-display font-bold text-white leading-[0.95] tracking-[-0.03em] text-[36px] sm:text-[48px] lg:text-[72px]">
              {headlineWords.map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.6 + i * 0.06,
                    ease: easeOut,
                  }}
                  className="inline-block mr-[0.25em]"
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.2, ease: easeOut }}
              className="mt-6 text-body-lg text-white/80 max-w-[520px] leading-relaxed"
            >
              AgriLink Pro met en relation 1 200+ producteurs agricoles avec des
              distributeurs, grossistes et exportateurs de confiance. Publiez,
              négociez, vendez — tout en un seul endroit.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 1.4, ease: easeOut }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <Link
                to="/register"
                className="inline-flex items-center gap-2 px-8 py-4 bg-leaf text-white font-semibold rounded-radius-md hover:bg-forest transition-all duration-200 hover:shadow-[0_4px_16px_rgba(27,94,32,0.25)] hover:scale-[1.02] active:scale-[0.98]"
              >
                <Sprout className="w-5 h-5" />
                Je suis Producteur
              </Link>
              <Link
                to="/register"
                className="inline-flex items-center gap-2 px-8 py-4 bg-trust text-white font-semibold rounded-radius-md hover:bg-trust-dark transition-all duration-200 hover:shadow-[0_4px_16px_rgba(21,101,192,0.25)] hover:scale-[1.02] active:scale-[0.98]"
              >
                <Truck className="w-5 h-5" />
                Je suis Distributeur
              </Link>
            </motion.div>

            {/* Trust bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 1.6, ease: easeOut }}
              className="mt-10 flex flex-wrap items-center gap-6 sm:gap-8"
            >
              {[
                { value: '1 247', label: 'Producteurs' },
                { value: '856', label: 'Distributeurs' },
                { value: '5 680', label: 'Transactions' },
                { value: '94.7%', label: 'Satisfaction' },
              ].map((stat, i) => (
                <div key={i} className="flex items-center gap-6 sm:gap-8">
                  <div>
                    <div className="font-mono text-xl sm:text-2xl font-medium text-white">
                      {stat.value}
                    </div>
                    <div className="text-body-sm text-white/60">{stat.label}</div>
                  </div>
                  {i < 3 && (
                    <div className="hidden sm:block w-px h-8 bg-white/20" />
                  )}
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right column - Image collage */}
          <div className="hidden lg:block relative w-[420px] h-[480px] shrink-0">
            <motion.div
              initial={{ scale: 0.9, rotate: -6 }}
              animate={{ scale: 1, rotate: -3 }}
              transition={{ duration: 0.8, delay: 0.8, ease: easeSpring }}
              className="absolute top-0 right-0 w-[320px] h-[400px] rounded-radius-xl overflow-hidden shadow-2xl"
            >
              <img
                src="/hero-producer.jpg"
                alt="Producteur camerounais"
                className="w-full h-full object-cover"
              />
            </motion.div>
            <motion.div
              initial={{ scale: 0.9, rotate: 5 }}
              animate={{ scale: 1, rotate: 2 }}
              transition={{ duration: 0.8, delay: 1.0, ease: easeSpring }}
              className="absolute bottom-0 left-0 w-[280px] h-[360px] rounded-radius-xl overflow-hidden shadow-2xl border-4 border-white/20"
            >
              <img
                src="/hero-distributor.jpg"
                alt="Entrepôt Douala"
                className="w-full h-full object-cover"
              />
            </motion.div>
            {/* Floating leaf decorations */}
            <motion.div
              animate={{ y: [-5, 5, -5] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-10 left-10"
            >
              <Leaf className="w-8 h-8 text-sage/60 rotate-[-30deg]" />
            </motion.div>
            <motion.div
              animate={{ y: [5, -5, 5] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute bottom-20 right-10"
            >
              <Leaf className="w-6 h-6 text-leaf/50 rotate-[20deg]" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════ PARTNERS MARQUEE ═══════════════ */
const partners = [
  'MINADER',
  'EU-Cameroon Trade',
  'SODEPA',
  'OHADA',
  'GICAM',
  'FAO',
  'CEMAC',
  'AFDB',
];

function PartnersSection() {
  const doubled = [...partners, ...partners];

  return (
    <section className="bg-gray-50 py-8 overflow-hidden">
      <p className="text-label uppercase text-gray-500 text-center mb-6 tracking-wider">
        Ils nous font confiance
      </p>
      <div className="relative">
        {/* Edge masks */}
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-gray-50 to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-gray-50 to-transparent z-10" />
        {/* Marquee track */}
        <div className="flex animate-marquee">
          {doubled.map((name, i) => (
            <div
              key={i}
              className="flex-shrink-0 px-10 sm:px-14"
            >
              <span className="font-display font-semibold text-lg sm:text-xl text-gray-300 hover:text-gray-500 transition-colors duration-300 whitespace-nowrap">
                {name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════ HOW IT WORKS ═══════════════ */
const steps = [
  {
    icon: Upload,
    title: 'Publiez votre stock',
    description:
      'Enregistrez vos produits disponibles avec photos, quantités, prix et conditions de livraison. Votre catalogue est visible instantanément.',
  },
  {
    icon: Search,
    title: 'Trouvez des fournisseurs',
    description:
      'Recherchez par produit, localisation, prix ou certification. Filtrez par Reliability Score et capacité de production.',
  },
  {
    icon: MessageCircle,
    title: 'Négociez en direct',
    description:
      'Chat temps réel avec partage de documents. Négociez prix, quantités et délais directement avec le producteur.',
  },
  {
    icon: ShieldCheck,
    title: 'Commandez et payez',
    description:
      'Paiement sécurisé avec escrow. Mobile Money (MTN MoMo, Orange Money) ou carte bancaire. Livraison suivie en temps réel.',
  },
];

function HowItWorksSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="bg-white py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div ref={ref} className="max-w-[1200px] mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: easeOut }}
          className="text-center mb-16"
        >
          <h2 className="font-display font-bold text-[28px] sm:text-[32px] lg:text-[40px] text-gray-900 tracking-[-0.02em]">
            Comment fonctionne AgriLink Pro
          </h2>
          <p className="mt-3 text-body-lg text-gray-500">
            De la récolte à la vente en 4 étapes simples
          </p>
        </motion.div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15, ease: easeOut }}
              className="relative text-center"
            >
              {/* Connector line */}
              {i < steps.length - 1 && (
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={isInView ? { scaleX: 1 } : {}}
                  transition={{ duration: 0.6, delay: i * 0.15 + 0.3, ease: easeOut }}
                  className="hidden lg:block absolute top-6 left-[60%] w-[80%] h-px border-t border-dashed border-sage origin-left"
                />
              )}

              {/* Step number */}
              <motion.div
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ duration: 0.4, delay: i * 0.15 + 0.2, ease: easeSpring }}
                className="w-12 h-12 mx-auto rounded-full bg-leaf flex items-center justify-center"
              >
                <span className="text-white font-semibold text-heading-md">
                  {i + 1}
                </span>
              </motion.div>

              {/* Icon */}
              <div className="mt-6 flex justify-center">
                <step.icon className="w-12 h-12 text-leaf" />
              </div>

              <h3 className="mt-6 text-heading-md font-semibold text-gray-900">
                {step.title}
              </h3>
              <p className="mt-2 text-body-md text-gray-500 leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════ FEATURES ═══════════════ */
const features = [
  {
    image: '/feature-marketplace.jpg',
    icon: ShoppingCart,
    title: 'Marketplace intelligent',
    description:
      'Catalogue de 3 400+ produits avec recherche avancée, filtres par localisation, certification et notation. Grille produit avec comparaison rapide.',
  },
  {
    image: '/feature-logistics.jpg',
    icon: Truck,
    title: 'Logistique simplifiée',
    description:
      'Suivi de commande en temps réel, de la négociation à la livraison. Workflow complet : Devis → Confirmation → Paiement → Expédition → Livraison.',
  },
  {
    image: '/feature-secure.jpg',
    icon: ShieldCheck,
    title: 'Paiements sécurisés',
    description:
      "Système d'escrow avec fonds bloqués jusqu'à confirmation de livraison. Mobile Money, Orange Money et carte bancaire acceptés.",
  },
  {
    image: '/feature-analytics.jpg',
    icon: BarChart3,
    title: 'Analytics & Insights',
    description:
      'Tableaux de bord complets avec graphiques Recharts. Suivez votre chiffre d\'affaires, vos produits les plus demandés et vos distributeurs actifs.',
  },
];

function FeaturesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="bg-cream py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div ref={ref} className="max-w-[1200px] mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: easeOut }}
          className="text-center mb-16"
        >
          <h2 className="font-display font-bold text-[28px] sm:text-[32px] lg:text-[40px] text-gray-900 tracking-[-0.02em]">
            Tout ce dont vous avez besoin
          </h2>
          <p className="mt-3 text-body-lg text-gray-500">
            Une suite complète d&apos;outils pour gérer votre activité agricole B2B
          </p>
        </motion.div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 60 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.2, ease: easeOut }}
              className="group bg-white rounded-radius-xl shadow-card overflow-hidden hover:shadow-card-hover hover:-translate-y-1 transition-all duration-200"
              style={{ transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)' }}
            >
              {/* Image */}
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={feat.image}
                  alt={feat.title}
                  className="w-full h-full object-cover transition-transform duration-[10s] ease-linear group-hover:scale-105"
                />
                {/* Icon badge */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{ duration: 0.3, delay: i * 0.2 + 0.5, ease: easeSpring }}
                  className="absolute -bottom-7 left-1/2 -translate-x-1/2 w-14 h-14 rounded-full bg-mint flex items-center justify-center shadow-md"
                >
                  <feat.icon className="w-6 h-6 text-leaf" />
                </motion.div>
              </div>

              {/* Content */}
              <div className="px-6 sm:px-10 pt-10 pb-8">
                <h3 className="text-heading-lg font-semibold text-gray-900">
                  {feat.title}
                </h3>
                <p className="mt-3 text-body-md text-gray-500 leading-relaxed">
                  {feat.description}
                </p>
                <a
                  href="#"
                  className="inline-block mt-4 text-body-sm font-semibold text-leaf hover:underline"
                >
                  En savoir plus →
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════ STATS COUNTER ═══════════════ */
function AnimatedCounter({
  value,
  suffix,
  prefix,
  decimals,
  inView,
  delay,
}: {
  value: number;
  suffix: string;
  prefix: string;
  decimals: number;
  inView: boolean;
  delay: number;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const timeout = setTimeout(() => {
      const duration = 2000;
      const start = performance.now();
      const tick = (now: number) => {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        // easeOutCubic
        const eased = 1 - Math.pow(1 - progress, 3);
        setCount(eased * value);
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, delay);
    return () => clearTimeout(timeout);
  }, [inView, value, delay]);

  const formatted = decimals > 0 ? count.toFixed(decimals) : Math.floor(count).toLocaleString('fr-FR');

  return (
    <span>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

function StatsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="bg-forest py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div ref={ref} className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0">
          {platformStats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1, ease: easeOut }}
              className={`text-center relative ${
                (i + 1) % 4 !== 0 ? 'lg:border-r lg:border-white/20' : ''
              }`}
            >
              <div className="font-display font-bold text-[28px] sm:text-[36px] lg:text-[40px] text-white tracking-[-0.02em]">
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  prefix={stat.prefix}
                  decimals={stat.decimals}
                  inView={isInView}
                  delay={i * 100}
                />
              </div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.3, delay: 2 + i * 0.1 }}
                className="mt-2 text-body-sm text-white/70"
              >
                {stat.label}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════ TESTIMONIALS ═══════════════ */
function TestimonialsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="bg-white py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div ref={ref} className="max-w-[1200px] mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: easeOut }}
          className="text-center mb-16"
        >
          <h2 className="font-display font-bold text-[28px] sm:text-[32px] lg:text-[40px] text-gray-900 tracking-[-0.02em]">
            Ils utilisent AgriLink Pro
          </h2>
          <p className="mt-3 text-body-lg text-gray-500">
            Des producteurs et distributeurs qui transforment leur business
          </p>
        </motion.div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15, ease: easeOut }}
              className="bg-cream rounded-radius-xl p-8 hover:-translate-y-1.5 hover:shadow-card-hover transition-all duration-200"
              style={{ transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)' }}
            >
              {/* Quote icon */}
              <Quote className="w-8 h-8 text-sage mb-4" />

              {/* Quote text */}
              <p className="text-body-md text-gray-700 italic leading-relaxed min-h-[100px]">
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Divider */}
              <div className="my-5 h-px bg-gray-100" />

              {/* Author */}
              <div className="flex items-center gap-3">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="text-heading-md font-semibold text-gray-900 truncate">
                    {t.name}
                  </h4>
                  <p className="text-body-sm text-gray-500">
                    {t.role}, {t.location}
                  </p>
                </div>
              </div>

              {/* Rating */}
              <div className="mt-3 flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star
                    key={j}
                    className="w-4 h-4 text-amber fill-amber"
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════ MAP PREVIEW ═══════════════ */
function MapPreviewSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="bg-cream py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div ref={ref} className="max-w-[1200px] mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left column */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, ease: easeOut }}
            className="flex-1 max-w-xl"
          >
            <h2 className="font-display font-bold text-[28px] sm:text-[32px] lg:text-[40px] text-gray-900 tracking-[-0.02em] leading-tight">
              Trouvez des producteurs près de chez vous
            </h2>
            <p className="mt-4 text-body-lg text-gray-500 leading-relaxed">
              Carte interactive couvrant 14 villes du Cameroun. Filtrez par
              produit, localisation, certification et capacité de production.
            </p>

            <div className="mt-8 space-y-4">
              {[
                { icon: MapPin, text: 'Géolocalisation GPS précise' },
                { icon: Route, text: 'Calcul de distance et frais de transport' },
                { icon: Filter, text: 'Filtres avancés par filière' },
                { icon: Star, text: 'Notation et avis vérifiés' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-mint flex items-center justify-center shrink-0">
                    <item.icon className="w-5 h-5 text-leaf" />
                  </div>
                  <span className="text-body-md text-gray-700">{item.text}</span>
                </div>
              ))}
            </div>

            <Link
              to="/marketplace"
              className="inline-flex items-center gap-2 mt-8 px-6 py-3 bg-leaf text-white font-semibold rounded-radius-md hover:bg-forest transition-all duration-200 hover:shadow-[0_4px_16px_rgba(27,94,32,0.25)] hover:scale-[1.02] active:scale-[0.98]"
            >
              <MapPin className="w-5 h-5" />
              Explorer la carte
            </Link>
          </motion.div>

          {/* Right column - Map */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2, ease: easeOut }}
            className="flex-1 relative"
          >
            <div className="relative rounded-radius-xl overflow-hidden shadow-[0_8px_40px_rgba(0,0,0,0.12)]">
              <img
                src="/map-cameroon.jpg"
                alt="Carte du Cameroun"
                className="w-full h-auto"
              />
              {/* City markers */}
              {cameroonCities.map((city, i) => (
                <motion.div
                  key={city.name}
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{ duration: 0.3, delay: 0.5 + i * 0.1, ease: easeSpring }}
                  className="absolute group"
                  style={{ left: `${city.x}%`, top: `${city.y}%` }}
                >
                  <div className="relative">
                    <div className="w-4 h-4 bg-leaf rounded-full animate-pulse-dot" />
                    {/* Tooltip */}
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 bg-white rounded-radius-md shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none">
                      <p className="text-body-sm font-semibold text-gray-900">
                        {city.name}
                      </p>
                      <p className="text-mono-sm text-gray-500">
                        {city.producers} producteurs
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════ PRICING ═══════════════ */
function PricingSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const features = [
    'Inscription gratuite',
    'Publication illimitée de produits',
    'Messagerie et négociation incluses',
    'Paiement sécurisé avec escrow',
    'Support client dédié',
    'Export PDF factures et rapports',
  ];

  return (
    <section id="pricing" className="bg-white py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div ref={ref} className="max-w-[1000px] mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: easeOut }}
          className="text-center mb-12"
        >
          <h2 className="font-display font-bold text-[28px] sm:text-[32px] lg:text-[40px] text-gray-900 tracking-[-0.02em]">
            Commission transparente
          </h2>
          <p className="mt-3 text-body-lg text-gray-500">
            Pas d&apos;abonnement. Vous ne payez que lorsque vous vendez.
          </p>
        </motion.div>

        {/* Pricing Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.5, ease: easeSpring }}
          className="max-w-[500px] mx-auto bg-white rounded-radius-xl shadow-[0_4px_24px_rgba(0,0,0,0.08)] p-10 sm:p-12"
        >
          {/* Commission display */}
          <div className="text-center">
            <div className="font-display font-bold text-[48px] sm:text-[56px] text-leaf leading-none tracking-[-0.025em]">
              3–5%
            </div>
            <p className="mt-2 text-body-md text-gray-500">
              de commission par transaction
            </p>
          </div>

          <div className="my-8 h-px bg-gray-100" />

          {/* Feature list */}
          <div className="space-y-4">
            {features.map((feat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.2, delay: 0.3 + i * 0.08, ease: easeSpring }}
                className="flex items-center gap-3"
              >
                <CheckCircle className="w-5 h-5 text-leaf shrink-0" />
                <span className="text-body-md text-gray-700">{feat}</span>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <Link
            to="/register"
            className="block w-full text-center mt-8 px-6 py-4 bg-leaf text-white font-semibold rounded-radius-md hover:bg-forest transition-all duration-200 hover:shadow-[0_4px_16px_rgba(27,94,32,0.25)] hover:scale-[1.02] active:scale-[0.98]"
          >
            Commencer gratuitement
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════ HOME PAGE ═══════════════════ */
export default function Home() {
  return (
    <>
      <HeroSection />
      <PartnersSection />
      <HowItWorksSection />
      <FeaturesSection />
      <StatsSection />
      <TestimonialsSection />
      <MapPreviewSection />
      <PricingSection />
    </>
  );
}
