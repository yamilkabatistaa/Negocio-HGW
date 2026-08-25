import React from 'react';
import { APP_CONFIG } from '../data/config';
import {
  Sparkles,
  Award,
  Globe,
  CheckCircle2,
  ShieldCheck,
  Building2,
  Users,
  GraduationCap,
  HeartHandshake,
  UserCheck,
  ExternalLink,
} from 'lucide-react';

interface AboutPageProps {
  onNavigate: (path: string) => void;
  onOpenTutorial: () => void;
}

export function AboutPage({ onNavigate, onOpenTutorial }: AboutPageProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-teal-950 rounded-3xl p-8 sm:p-12 text-white shadow-xl space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/20 border border-emerald-400/30 rounded-full text-xs font-semibold text-emerald-300">
          <Building2 className="w-3.5 h-3.5" />
          Health Green World • Green World International Group
        </div>

        <h1 className="text-3xl sm:text-5xl font-black font-display leading-tight">
          Más de 31 Años de Liderazgo Científico y Bienestar Global
        </h1>

        <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
          Health Green World (HGW) es la división comercial y de red de Green World Group, corporación transnacional con presencia en más de 69 países dedicada a la investigación botánica, nutrición celular y desarrollo de productos naturales de alta gama.
        </p>
      </div>

      {/* Corporate Facts & Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm text-center space-y-1">
          <div className="text-3xl sm:text-4xl font-black text-emerald-700 font-display">+31 Años</div>
          <div className="text-xs text-slate-500 font-medium">De Trayectoria Global</div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm text-center space-y-1">
          <div className="text-3xl sm:text-4xl font-black text-emerald-700 font-display">+69 Países</div>
          <div className="text-xs text-slate-500 font-medium">Con Presencia Oficial</div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm text-center space-y-1">
          <div className="text-3xl sm:text-4xl font-black text-emerald-700 font-display">6 Sellos</div>
          <div className="text-xs text-slate-500 font-medium">Certificaciones Mundiales</div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm text-center space-y-1">
          <div className="text-3xl sm:text-4xl font-black text-emerald-700 font-display">100%</div>
          <div className="text-xs text-slate-500 font-medium">Ingredientes Naturales</div>
        </div>
      </div>

      {/* Leadership Section */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
            Liderazgo Ejecutivo y Científico
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-display">
            Fundadores y Directores
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Conoce a los científicos y estrategas detrás de la expansión global de Green World.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Dra. Deming Li */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-md space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-800 font-black text-xl font-display shadow-inner">
                DL
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                  Presidente de Green World Group
                </span>
                <h3 className="text-xl font-bold text-slate-900 font-display">
                  Dra. Deming Li
                </h3>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Científica con Doctorado en Biología por la prestigiosa Universidad Cornell y la Universidad de Wisconsin, Estados Unidos. Ha sido investigadora en el Instituto de Michigan y miembro de la junta directiva de la North American Blueberry Association.
            </p>

            <div className="pt-2 border-t border-slate-100 space-y-1 text-xs text-slate-700">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Pionera en biotecnología aplicada a extractos de arándanos.</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Líder de laboratorios con estándares de grado farmacéutico.</span>
              </div>
            </div>
          </div>

          {/* Mr. Peter Li */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-md space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-teal-100 flex items-center justify-center text-teal-800 font-black text-xl font-display shadow-inner">
                PL
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-teal-700">
                  CEO Región Latinoamérica
                </span>
                <h3 className="text-xl font-bold text-slate-900 font-display">
                  Mr. Peter Li
                </h3>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Vicepresidente Global de Green World Group con más de 18 años de experiencia en la industria del Network Marketing. Egresado en Ciencias Políticas y Derecho por la Universidad de Pekín, ha liderado la apertura de operaciones en Panamá, Colombia, México, Bolivia, Ecuador y Perú.
            </p>

            <div className="pt-2 border-t border-slate-100 space-y-1 text-xs text-slate-700">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                <span>Arquitecto de la expansión hispanohablante de HGW.</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                <span>Impulsor del modelo colaborativo de Ganancia Mutua.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quality Certifications & Direct Selling Associations */}
      <section className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 shadow-xl space-y-8">
        <div className="max-w-2xl space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
            Respaldo Institucional
          </span>
          <h2 className="text-2xl sm:text-3xl font-black font-display text-white">
            Certificaciones Mundiales y Asociaciones de Venta Directa
          </h2>
          <p className="text-xs sm:text-sm text-slate-300">
            Todos los procesos de manufactura, envasado y distribución cumplen con los más rigurosos estándares internacionales.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {APP_CONFIG.certifications.map((cert) => (
            <div
              key={cert.name}
              className="bg-slate-800/80 border border-slate-700 rounded-2xl p-4 text-center space-y-2"
            >
              <ShieldCheck className="w-6 h-6 text-emerald-400 mx-auto" />
              <div className="font-bold text-xs text-white">{cert.name}</div>
              <p className="text-[10px] text-slate-400 leading-tight">{cert.description}</p>
            </div>
          ))}
        </div>

        {/* Associations */}
        <div className="pt-6 border-t border-slate-800">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-3">
            Miembros de Asociaciones de Venta Directa en América Latina:
          </span>
          <div className="flex flex-wrap gap-3 text-xs text-slate-300">
            <span className="px-3 py-1.5 bg-slate-800 rounded-xl border border-slate-700">
              🇵🇦 Asociación de Venta Directa de Panamá
            </span>
            <span className="px-3 py-1.5 bg-slate-800 rounded-xl border border-slate-700">
              🇨🇴 ACOVEDI (Asociación Colombiana de Venta Directa)
            </span>
            <span className="px-3 py-1.5 bg-slate-800 rounded-xl border border-slate-700">
              🇧🇴 Asociación de Venta Directa de Bolivia
            </span>
            <span className="px-3 py-1.5 bg-slate-800 rounded-xl border border-slate-700">
              🇪🇨 AEVD (Asociación Ecuatoriana de Venta Directa)
            </span>
            <span className="px-3 py-1.5 bg-slate-800 rounded-xl border border-slate-700">
              🇬🇹 Asociación Guatemalteca de Empresas de Venta Directa
            </span>
          </div>
        </div>
      </section>

      {/* Independent Distributor Notice Box */}
      <div className="bg-emerald-50 border border-emerald-200 rounded-3xl p-8 space-y-3 text-xs text-emerald-950">
        <div className="flex items-center gap-2 font-bold text-emerald-900 text-sm">
          <UserCheck className="w-5 h-5 text-emerald-700" />
          <span>Información de Transparencia e Identidad del Sitio Web</span>
        </div>
        <p className="leading-relaxed">
          Este sitio web es administrado de manera independiente por <strong>{APP_CONFIG.sponsorName}</strong>, Distribuidora Independiente y Networker Digital Autorizada de HGW (Código de Patrocinador: <strong>{APP_CONFIG.sponsorCode}</strong>). No constituye el portal corporativo central de la compañía, sino una plataforma educativa y de apoyo para clientes y socios en Panamá, Latinoamérica e Hispanoamérica.
        </p>
      </div>
    </div>
  );
}
