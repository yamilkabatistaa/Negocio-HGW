import React from 'react';
import { BONUSES, MEMBERSHIP_PLANS, CAREER_RANKS } from '../data/bonuses';
import { APP_CONFIG } from '../data/config';
import {
  Award,
  TrendingUp,
  ShieldCheck,
  Zap,
  ShoppingBag,
  Users,
  Repeat,
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  HelpCircle,
  Play,
  ArrowRight,
  UserCheck,
} from 'lucide-react';

interface BonusesPageProps {
  onNavigate: (path: string) => void;
  onOpenTutorial: () => void;
}

export function BonusesPage({ onNavigate, onOpenTutorial }: BonusesPageProps) {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShoppingBag': return <ShoppingBag className="w-6 h-6 text-emerald-700" />;
      case 'Zap': return <Zap className="w-6 h-6 text-amber-600" />;
      case 'TrendingUp': return <TrendingUp className="w-6 h-6 text-teal-600" />;
      case 'Users': return <Users className="w-6 h-6 text-indigo-600" />;
      case 'Repeat': return <Repeat className="w-6 h-6 text-purple-600" />;
      case 'Award': return <Award className="w-6 h-6 text-rose-600" />;
      case 'Sparkles': return <Sparkles className="w-6 h-6 text-emerald-600" />;
      default: return <ShieldCheck className="w-6 h-6 text-emerald-700" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 rounded-3xl p-8 sm:p-12 text-white shadow-xl space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/20 border border-emerald-400/30 rounded-full text-xs font-semibold text-emerald-300">
          <Award className="w-3.5 h-3.5" />
          Plan de Compensación Internacional HGW
        </div>

        <h1 className="text-3xl sm:text-5xl font-black font-display leading-tight">
          Los 8 Bonos del Plan de Ganancia Mutua
        </h1>

        <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
          Conoce el modelo de negocio más colaborativo del mercadeo de red. En HGW no compites contra tu línea ascendente: el patrocinador y el afiliado comparten beneficios, fomentando el trabajo en equipo y la duplicación sólida.
        </p>

        <div className="flex flex-wrap gap-4 pt-2">
          <button
            onClick={() => onOpenTutorial()}
            className="px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs sm:text-sm rounded-xl transition shadow"
          >
            Ver Video Tutorial del Plan
          </button>
          <button
            onClick={() => onNavigate('/registro')}
            className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm rounded-xl transition border border-white/20"
          >
            Registrarse con Sponsor Yamilka507
          </button>
        </div>
      </div>

      {/* 1. The 8 Bonuses Grid */}
      <section className="space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
            Estructura de Comisiones
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-display">
            Desglose de los 8 Bonos de Ganancia
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Cada bono recompensa un aspecto diferente del desarrollo comercial y liderazgo.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {BONUSES.map((bonus) => (
            <div
              key={bonus.number}
              className="bg-white rounded-3xl p-7 border border-slate-200 shadow-sm hover:shadow-lg transition space-y-5 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center">
                    {getIcon(bonus.iconName)}
                  </div>
                  <span className="px-3 py-1 bg-emerald-100 text-emerald-900 font-bold text-xs rounded-full font-mono">
                    {bonus.highlight}
                  </span>
                </div>

                <div>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Bono 0{bonus.number}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 font-display mt-0.5">
                    {bonus.name}
                  </h3>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    {bonus.description}
                  </p>
                </div>

                {/* How it works bullets */}
                <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 space-y-2">
                  <strong className="text-[11px] uppercase tracking-wider text-slate-500 block font-bold">
                    ¿Cómo se calcula?
                  </strong>
                  <ul className="space-y-1.5 text-xs text-slate-700">
                    {bonus.howItWorks.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Conditions */}
              <div className="pt-3 border-t border-slate-100 text-[11px] text-slate-500">
                <strong>Requisitos:</strong> {bonus.conditions.join(' ')}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Membership Comparison Table */}
      <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-md space-y-6">
        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
            Comparativa Técnica
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-display">
            Las 4 Membresías de HGW
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Elige el nivel de entrada según tus metas y presupuesto de compra.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-900 text-white">
                <th className="p-4 rounded-tl-xl font-bold">Concepto</th>
                <th className="p-4 font-bold">Prejunior (50 BV)</th>
                <th className="p-4 font-bold">Junior (100 BV)</th>
                <th className="p-4 font-bold">Senior (300 BV)</th>
                <th className="p-4 rounded-tr-xl font-bold bg-emerald-700">Master (600 BV) ⭐</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              <tr className="hover:bg-slate-50">
                <td className="p-4 font-bold text-slate-800">Inversión Aproximada</td>
                <td className="p-4 text-slate-600">$89 - $100 USD</td>
                <td className="p-4 text-slate-600">$180 - $200 USD</td>
                <td className="p-4 text-slate-600">$540 - $600 USD</td>
                <td className="p-4 font-bold text-emerald-800 bg-emerald-50/50">$980 - $1,100 USD</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="p-4 font-bold text-slate-800">Descuento Activación</td>
                <td className="p-4 text-slate-600">30%</td>
                <td className="p-4 text-slate-600">30%</td>
                <td className="p-4 text-slate-600">30%</td>
                <td className="p-4 font-bold text-emerald-800 bg-emerald-50/50">30%</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="p-4 font-bold text-slate-800">Descuento Recompra</td>
                <td className="p-4 text-slate-600">30%</td>
                <td className="p-4 text-slate-600">30%</td>
                <td className="p-4 text-slate-600">30%</td>
                <td className="p-4 font-extrabold text-emerald-700 bg-emerald-50/50 text-sm">60% de Descuento</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="p-4 font-bold text-slate-800">Bono de Desarrollo (USD/BV)</td>
                <td className="p-4 text-slate-600">$0.20 USD</td>
                <td className="p-4 text-slate-600">$0.50 USD</td>
                <td className="p-4 text-slate-600">$1.50 USD</td>
                <td className="p-4 font-bold text-emerald-800 bg-emerald-50/50">$3.00 USD (15x)</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="p-4 font-bold text-slate-800">Bono de Equipo</td>
                <td className="p-4 text-slate-600">5%</td>
                <td className="p-4 text-slate-600">7%</td>
                <td className="p-4 text-slate-600">8%</td>
                <td className="p-4 font-bold text-emerald-800 bg-emerald-50/50">10%</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="p-4 font-bold text-slate-800">Tope Ganancia Diaria</td>
                <td className="p-4 text-slate-600 font-mono">$50 USD/día</td>
                <td className="p-4 text-slate-600 font-mono">$120 USD/día</td>
                <td className="p-4 text-slate-600 font-mono">$360 USD/día</td>
                <td className="p-4 font-extrabold text-emerald-800 bg-emerald-50/50 font-mono text-sm">$720 USD/día</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="p-4 font-bold text-slate-800">Bono Élite</td>
                <td className="p-4 text-slate-400">No aplica</td>
                <td className="p-4 text-slate-400">No aplica</td>
                <td className="p-4 text-slate-600">4% (3 Niveles)</td>
                <td className="p-4 font-bold text-emerald-800 bg-emerald-50/50">4% (6 Niveles)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 3. Career Ranks Progression */}
      <section className="space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
            Crecimiento y Liderazgo
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-display">
            Plan de Carrera y Rangos de Honor
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Avanza de nivel acumulando comisiones y desarrollando nuevos líderes en tu organización.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CAREER_RANKS.map((rank) => (
            <div
              key={rank.rank}
              className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r ${rank.badgeColor}`}>
                    {rank.rank}
                  </span>
                  <span className="font-mono font-bold text-slate-900 text-xs">
                    {rank.accumulatedUSD}
                  </span>
                </div>

                <div className="space-y-2 pt-2">
                  <strong className="text-[11px] uppercase tracking-wider text-slate-400 block">
                    Requisitos de Calificación:
                  </strong>
                  <ul className="space-y-1 text-xs text-slate-600">
                    {rank.requirements.map((req, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 text-xs text-emerald-800 bg-emerald-50/60 p-3 rounded-xl">
                <strong>Beneficios:</strong> {rank.benefits}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Mandatory Income Disclosure Box */}
      <div className="bg-amber-50/90 border border-amber-200 rounded-3xl p-6 sm:p-8 space-y-3 text-xs text-amber-950 leading-relaxed">
        <div className="flex items-center gap-2 font-bold text-amber-900 text-sm">
          <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0" />
          <span>Aviso Legal de Transparencia de Ingresos y Ética Comercial</span>
        </div>
        <p>{APP_CONFIG.disclaimers.incomeDisclaimer}</p>
        <p className="text-[11px] text-amber-800/90">
          En cumplimiento de las leyes de venta directa de Panamá, Colombia (Ley 1700), Bolivia, Ecuador, México y demás países hispanohablantes, las membresías de HGW otorgan el derecho a comercializar productos legítimos y recibir compensaciones basadas estrictamente en transacciones comerciales y consumo efectivo.
        </p>
      </div>
    </div>
  );
}
