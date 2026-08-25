import React from 'react';
import { Product, VideoItem } from '../types';
import { PRODUCTS, CATEGORIES } from '../data/products';
import { VIDEOS } from '../data/videos';
import { MEMBERSHIP_PLANS } from '../data/bonuses';
import { APP_CONFIG } from '../data/config';
import { ProductCard } from '../components/ProductCard';
import { VideoCard } from '../components/VideoCard';
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Award,
  Users,
  TrendingUp,
  Play,
  CheckCircle2,
  Coffee,
  HeartPulse,
  Leaf,
  Globe,
  Tag,
  Star,
  ExternalLink,
  MessageCircle,
  HelpCircle,
  Clock,
  UserCheck,
  ShoppingBag,
} from 'lucide-react';

interface HomePageProps {
  onNavigate: (path: string) => void;
  onOpenTutorial: (productName?: string) => void;
  onPlayVideo: (video: VideoItem) => void;
}

export function HomePage({ onNavigate, onOpenTutorial, onPlayVideo }: HomePageProps) {
  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 8);
  const featuredVideo = VIDEOS.find((v) => v.id === 'registro-oficial') || VIDEOS[0];
  const bonusVideos = VIDEOS.filter((v) => v.category === 'bonos').slice(0, 3);

  return (
    <div className="space-y-20 sm:space-y-28 pb-20">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-emerald-950 via-emerald-900 to-slate-950 text-white pt-12 pb-24 sm:pt-16 sm:pb-32">
        {/* Subtle Background Glows */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-teal-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Hero Text */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-800/80 border border-emerald-400/30 text-emerald-200 text-xs font-semibold backdrop-blur-md">
                <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
                <span>Health Green World • Más de 31 Años de Innovación Global</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-3xl sm:text-5xl xl:text-6xl font-black font-display tracking-tight text-white leading-tight">
                Nutrición Celular, Bienestar y el Revolucionario{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-teal-200 to-amber-300">
                  Plan de Ganancia Mutua
                </span>
              </h1>

              {/* Subtitle */}
              <p className="text-base sm:text-lg text-emerald-100/90 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Descubre alimentos funcionales y artículos terapéuticos a base de <strong>Arándanos de Canadá</strong>, <strong>Turmalina Natural</strong> y <strong>Ganoderma Lucidum</strong>. Conoce nuestro catálogo, aprende cómo comprar y accede a descuentos de hasta el <strong>60%</strong>.
              </p>

              {/* Hero CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
                <button
                  onClick={() => onNavigate('/productos')}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm sm:text-base shadow-xl hover:shadow-2xl transition transform active:scale-95"
                >
                  <ShoppingBag className="w-5 h-5" />
                  <span>Explorar Catálogo (48+ Productos)</span>
                </button>

                <button
                  onClick={() => onOpenTutorial()}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-sm sm:text-base backdrop-blur-sm transition"
                >
                  <Play className="w-4 h-4 fill-white" />
                  <span>Ver Video Tutorial de Compra</span>
                </button>
              </div>

              {/* Quick Trust Highlights */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-emerald-800/60 max-w-lg mx-auto lg:mx-0 text-left">
                <div>
                  <div className="text-xl sm:text-2xl font-black text-emerald-300 font-display">30% - 60%</div>
                  <div className="text-[11px] text-emerald-200/80 leading-tight">Descuento exclusivo en recompras</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-black text-emerald-300 font-display">+69 Países</div>
                  <div className="text-[11px] text-emerald-200/80 leading-tight">Presencia y respaldo corporativo</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-black text-emerald-300 font-display">8 Bonos</div>
                  <div className="text-[11px] text-emerald-200/80 leading-tight">Plan de Ganancia Mutua HGW</div>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Card Preview */}
            <div className="lg:col-span-5 relative">
              <div className="bg-gradient-to-br from-white/10 to-white/5 border border-white/15 rounded-3xl p-6 sm:p-8 backdrop-blur-md shadow-2xl space-y-6">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                    Flujo de Adquisición Oficial
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold">
                    Sin Intermediarios
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
                    <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-emerald-500 text-slate-950 font-bold text-xs shrink-0">
                      1
                    </span>
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-white">Explora el Catálogo</h4>
                      <p className="text-[11px] text-emerald-100/70">Revisa ingredientes, fichas técnicas y precios.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
                    <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-emerald-500 text-slate-950 font-bold text-xs shrink-0">
                      2
                    </span>
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-white">Aprende con el Video Tutorial</h4>
                      <p className="text-[11px] text-emerald-100/70">Mira cómo crear tu cuenta en 2 minutos.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
                    <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-emerald-500 text-slate-950 font-bold text-xs shrink-0">
                      3
                    </span>
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-white">Regístrate con Sponsor Yamilka507</h4>
                      <p className="text-[11px] text-emerald-100/70">Accede a asesoría directa y a la Academia HGW.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 rounded-xl bg-emerald-950/60 border border-emerald-500/40">
                    <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-amber-400 text-slate-950 font-bold text-xs shrink-0">
                      4
                    </span>
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-amber-300">Compra en la Oficina Virtual</h4>
                      <p className="text-[11px] text-emerald-100/80">Recibe a domicilio por Servientrega o retira en sede.</p>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => onOpenTutorial()}
                  className="w-full py-3.5 px-4 bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-slate-950 font-bold text-sm rounded-xl shadow-lg transition active:scale-95 text-center flex items-center justify-center gap-2"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Empezar Registro y Compra</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE 3 SCIENTIFIC PILLARS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 sm:-mt-24 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Pillar 1: Arándanos de Canadá */}
          <div
            onClick={() => onNavigate('/ciencia')}
            className="group bg-white rounded-2xl p-7 border border-slate-200/80 shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer hover:border-emerald-500/40"
          >
            <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Leaf className="w-6 h-6" />
            </div>
            <span className="text-[11px] font-bold text-indigo-700 uppercase tracking-wider block mb-1">
              Superalimento Antioxidante
            </span>
            <h3 className="text-lg font-bold text-slate-900 mb-2 font-display">
              Arándanos Azules de Canadá
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed mb-4">
              Ricos en antocianinas con 100% de biodisponibilidad y potencia 50x mayor que la vitamina E. Salud visual, cerebral y cardiovascular.
            </p>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-indigo-700 group-hover:gap-2 transition-all">
              <span>Leer Investigación</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>

          {/* Pillar 2: Turmalina Natural */}
          <div
            onClick={() => onNavigate('/ciencia')}
            className="group bg-white rounded-2xl p-7 border border-slate-200/80 shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer hover:border-emerald-500/40"
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Sparkles className="w-6 h-6" />
            </div>
            <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider block mb-1">
              Piedra Eléctrica & Aniones
            </span>
            <h3 className="text-lg font-bold text-slate-900 mb-2 font-display">
              Turmalina Natural Multifunción
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed mb-4">
              Emisión de más de 2000 iones negativos/cm³, calor infrarrojo lejano para articulaciones, agua alcalina y protección frente a radiación EMF.
            </p>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 group-hover:gap-2 transition-all">
              <span>Descubrir Beneficios</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>

          {/* Pillar 3: Ganoderma Lucidum */}
          <div
            onClick={() => onNavigate('/ciencia')}
            className="group bg-white rounded-2xl p-7 border border-slate-200/80 shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer hover:border-emerald-500/40"
          >
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-800 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <HeartPulse className="w-6 h-6" />
            </div>
            <span className="text-[11px] font-bold text-amber-800 uppercase tracking-wider block mb-1">
              Hongo de la Inmortalidad
            </span>
            <h3 className="text-lg font-bold text-slate-900 mb-2 font-display">
              Ganoderma Lucidum (Reishi)
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed mb-4">
              Más de 200 polisacáridos y triterpenos que modulan el sistema inmunológico, oxigenan los tejidos y desintoxican el organismo.
            </p>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-800 group-hover:gap-2 transition-all">
              <span>Conocer las 5 Fases</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>
      </section>

      {/* 3. FEATURED PRODUCTS CATALOG PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-5">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              Nutrición y Terapia Natural
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-display">
              Productos Destacados HGW
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Fichas técnicas con precios públicos, precios de socio con descuento y volumen de negocio (BV).
            </p>
          </div>

          <button
            onClick={() => onNavigate('/productos')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-50 text-emerald-800 hover:bg-emerald-100 font-bold text-xs sm:text-sm transition self-start sm:self-auto"
          >
            <span>Ver Catálogo Completo (48)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((prod) => (
            <ProductCard
              key={prod.id}
              product={prod}
              onNavigate={onNavigate}
              onOpenTutorial={onOpenTutorial}
            />
          ))}
        </div>
      </section>

      {/* 4. STEP BY STEP PURCHASE & REGISTRATION FUNNEL BANNER */}
      <section className="bg-emerald-900 text-white rounded-3xl max-w-7xl mx-auto px-6 py-12 sm:px-12 sm:py-16 overflow-hidden relative shadow-2xl">
        <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-emerald-800 rounded-full blur-3xl opacity-50 pointer-events-none" />
        
        <div className="relative z-10 max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-950/80 border border-emerald-400/30 rounded-full text-xs font-semibold text-emerald-300">
            <ShieldCheck className="w-3.5 h-3.5" />
            Flujo de Compra Transparente y Seguro
          </div>

          <h2 className="text-2xl sm:text-4xl font-black font-display leading-tight">
            ¿Cómo Comprar Productos HGW sin Errores y con Descuento?
          </h2>

          <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed">
            Para garantizar la autenticidad de tu producto y otorgarte precio de distribuidor (30% a 60% de descuento), no realizamos cobros en esta web. Mira el video tutorial, regístrate con nuestro código oficial de patrocinador y compra directamente en la Oficina Virtual de HGW.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={() => onNavigate('/como-comprar')}
              className="px-6 py-3.5 bg-white text-emerald-950 font-extrabold text-sm rounded-xl shadow-lg hover:bg-emerald-50 transition active:scale-95 flex items-center gap-2"
            >
              <span>Ver Guía Paso a Paso Completa</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => onOpenTutorial()}
              className="px-6 py-3.5 bg-emerald-800 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl border border-emerald-600 transition flex items-center gap-2"
            >
              <Play className="w-4 h-4 fill-white" />
              <span>Reproducir Tutorial de Registro</span>
            </button>
          </div>
        </div>
      </section>

      {/* 5. MEMBERSHIP PACKAGES OVERVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
            Membresías de Distribuidor
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-display">
            Elige tu Paquete de Activación HGW
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Adquiere los productos de tu preferencia y activa tu membresía para disfrutar de descuentos de por vida y comisiones del Plan de Ganancia Mutua.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {MEMBERSHIP_PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 relative border ${
                plan.highlighted
                  ? 'bg-gradient-to-b from-emerald-900 to-slate-900 text-white shadow-2xl border-emerald-500'
                  : 'bg-white text-slate-900 shadow-md border-slate-200 hover:border-emerald-500/40'
              }`}
            >
              {plan.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-amber-400 text-amber-950 font-bold text-[10px] uppercase tracking-wider shadow">
                  Recomendado • Máximo Beneficio
                </span>
              )}

              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-bold font-display">{plan.name}</h3>
                  <div className="text-2xl font-black mt-1 font-mono text-emerald-500">
                    {plan.bv} BV
                  </div>
                  <div className={`text-xs ${plan.highlighted ? 'text-emerald-200' : 'text-slate-500'}`}>
                    Inversión aprox: <strong>{plan.approxCostUSD}</strong>
                  </div>
                </div>

                <div className={`text-xs space-y-2 pt-3 border-t ${plan.highlighted ? 'border-emerald-800' : 'border-slate-100'}`}>
                  <div className="flex items-center justify-between">
                    <span>Descuento Recompra:</span>
                    <strong className={plan.highlighted ? 'text-emerald-300' : 'text-emerald-700'}>
                      {plan.repurchaseDiscount}
                    </strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Bono Desarrollo:</span>
                    <strong>${plan.developmentBonusUSD.toFixed(2)} USD / BV</strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Bono de Equipo:</span>
                    <strong className="text-amber-500">{plan.teamBonusPercent}%</strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Tope Ganancia Diaria:</span>
                    <strong className="font-mono">${plan.dailyCapUSD} USD/día</strong>
                  </div>
                  {plan.eliteBonus && (
                    <div className="flex items-center justify-between text-[11px] text-emerald-400">
                      <span>Bono Élite:</span>
                      <span>{plan.eliteBonus}</span>
                    </div>
                  )}
                </div>

                <p className={`text-xs leading-relaxed ${plan.highlighted ? 'text-slate-300' : 'text-slate-500'}`}>
                  {plan.description}
                </p>
              </div>

              <button
                onClick={() => onOpenTutorial()}
                className={`w-full py-3 px-4 rounded-xl font-bold text-xs sm:text-sm mt-6 transition shadow ${
                  plan.highlighted
                    ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'
                    : 'bg-emerald-700 hover:bg-emerald-800 text-white'
                }`}
              >
                Elegir Membresía {plan.name}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 6. EDUCATIONAL VIDEO CENTER HIGHLIGHT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-5">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              Centro Educativo Multimedia
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-display">
              Capacitación en Bonos y Sistema HGW
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Aprende a cobrar tus bonificaciones, registrar clientes y maximizar tu negocio independiente.
            </p>
          </div>

          <button
            onClick={() => onNavigate('/videos')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs sm:text-sm transition"
          >
            <span>Ver Todos los Videos (20+)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {bonusVideos.map((vid) => (
            <VideoCard key={vid.id} video={vid} onPlay={onPlayVideo} />
          ))}
        </div>
      </section>

      {/* 7. CORPORATE BACKING & FOUNDERS */}
      <section className="bg-slate-50 border-y border-slate-200/80 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              Respaldo Corporativo Internacional
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-display">
              Green World Group & Liderazgo Científico
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Una corporación con presencia global en más de 69 países y más de 31 años de trayectoria en el sector de la salud y el bienestar.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Dra. Deming Li */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col sm:flex-row gap-5 items-center sm:items-start text-center sm:text-left">
              <div className="w-24 h-24 rounded-2xl overflow-hidden bg-emerald-50 border-2 border-emerald-500/20 shrink-0 shadow-sm">
                <img
                  src={APP_CONFIG.leaders.demingLi.imageUrl}
                  alt={APP_CONFIG.leaders.demingLi.name}
                  className="w-full h-full object-cover object-top"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = APP_CONFIG.leaders.demingLi.fallbackUrl || '';
                  }}
                />
              </div>
              <div className="space-y-1">
                <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider">
                  Presidente Global
                </span>
                <h3 className="text-lg font-bold text-slate-900 font-display">
                  {APP_CONFIG.leaders.demingLi.name}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Doctorado en Biología por la Universidad Cornell y la Universidad de Wisconsin, EE.UU. Investigadora del Instituto de Michigan y miembro directivo de la North American Blueberry Association.
                </p>
              </div>
            </div>

            {/* Mr. Peter Li */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col sm:flex-row gap-5 items-center sm:items-start text-center sm:text-left">
              <div className="w-24 h-24 rounded-2xl overflow-hidden bg-teal-50 border-2 border-teal-500/20 shrink-0 shadow-sm">
                <img
                  src={APP_CONFIG.leaders.peterLi.imageUrl}
                  alt={APP_CONFIG.leaders.peterLi.name}
                  className="w-full h-full object-cover object-top"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="space-y-1">
                <span className="text-[11px] font-bold text-teal-700 uppercase tracking-wider">
                  CEO Región Latinoamérica
                </span>
                <h3 className="text-lg font-bold text-slate-900 font-display">
                  {APP_CONFIG.leaders.peterLi.name}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Vicepresidente Global de Green World Group con más de 18 años de experiencia en mercadeo de red y expansión en América Latina. Egresado en Ciencias Políticas y Derecho.
                </p>
              </div>
            </div>
          </div>

          {/* Quick Physical Offices Banner */}
          <div className="mt-12 bg-white rounded-2xl p-6 border border-emerald-200/80 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center md:text-left">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                Presencia Física en Latinoamérica
              </span>
              <h4 className="text-lg font-bold text-slate-900 font-display">
                Sedes y Oficinas Oficiales HGW
              </h4>
              <p className="text-xs text-slate-600 max-w-xl">
                Contamos con sedes en <strong>Panamá (Plaza Edison)</strong>, <strong>Colombia (Bogotá)</strong>, <strong>Perú (Lima)</strong>, <strong>Ecuador (Quito)</strong>, <strong>Bolivia (Santa Cruz)</strong>, <strong>México</strong>, <strong>Rep. Dominicana</strong> y <strong>Guatemala</strong>.
              </p>
            </div>

            <button
              onClick={() => onNavigate('/contacto')}
              className="shrink-0 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow transition"
            >
              Ver Direcciones y Horarios
            </button>
          </div>
        </div>
      </section>

      {/* 8. FAQ QUICK PREVIEW & WHATSAPP ADVISORY */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-display">
          ¿Tienes Preguntas sobre el Registro o los Productos?
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 max-w-xl mx-auto leading-relaxed">
          Nuestra asesora y distribuidora independiente <strong>{APP_CONFIG.sponsorName}</strong> está disponible para guiarte en el proceso de compra, activación de membresía y envío en tu país.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <a
            href={APP_CONFIG.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-7 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl shadow-lg transition active:scale-95 flex items-center gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Chatear por WhatsApp (+507 6778-8375)</span>
          </a>

          <button
            onClick={() => onNavigate('/preguntas-frecuentes')}
            className="px-6 py-3.5 bg-white border border-slate-300 hover:border-emerald-600 text-slate-700 font-bold text-sm rounded-xl transition"
          >
            Ver Preguntas Frecuentes (FAQ)
          </button>
        </div>
      </section>
    </div>
  );
}
