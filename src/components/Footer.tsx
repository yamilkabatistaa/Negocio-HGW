import React from 'react';
import {
  Sparkles,
  ShieldCheck,
  Award,
  Globe,
  Mail,
  Phone,
  MessageCircle,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  UserCheck,
} from 'lucide-react';
import { APP_CONFIG } from '../data/config';

interface FooterProps {
  onNavigate: (path: string) => void;
  onOpenTutorial: () => void;
}

export function Footer({ onNavigate, onOpenTutorial }: FooterProps) {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-10">
          {/* Col 1 & 2: Brand & Purpose */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center text-white shadow-md">
                <Sparkles className="w-5 h-5 text-emerald-200" />
              </div>
              <div>
                <span className="text-xl font-bold font-display text-white">
                  HGW Latinoamérica e Hispanoamérica
                </span>
                <span className="block text-xs text-emerald-400 font-medium">
                  Health Green World • Mundo Verde Saludable
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Plataforma digital independiente de orientación educativa, catálogo informativo de productos de nutrición y bienestar, y guía de afiliación para distribuidores y clientes en toda Latinoamérica e Hispanoamérica.
            </p>

            {/* Sponsor Card */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <UserCheck className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs font-bold text-white">Distribuidora Independiente:</span>
                </div>
                <span className="text-xs font-mono font-bold text-emerald-300 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800">
                  Cód: {APP_CONFIG.sponsorCode}
                </span>
              </div>
              <p className="text-xs text-slate-300">
                <strong>{APP_CONFIG.sponsorName}</strong> — {APP_CONFIG.sponsorRole}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-slate-400">
                <a
                  href={`mailto:${APP_CONFIG.contactEmail}`}
                  className="hover:text-emerald-400 flex items-center gap-1 transition"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>{APP_CONFIG.contactEmail}</span>
                </a>
                <a
                  href={APP_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-400 flex items-center gap-1 text-emerald-400 font-medium transition"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>{APP_CONFIG.contactPhone}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Col 3: Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              Explorar Catálogo
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <button
                  onClick={() => onNavigate('/productos')}
                  className="hover:text-emerald-400 transition"
                >
                  Todos los Productos (48+)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/categorias')}
                  className="hover:text-emerald-400 transition"
                >
                  Categorías de Bienestar
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/productos/blueberry-coffee')}
                  className="hover:text-emerald-400 transition"
                >
                  Café con Arándanos (Bestseller)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/productos/tourmaline-thermo-waterson')}
                  className="hover:text-emerald-400 transition"
                >
                  Termo Waterson de Turmalina
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/productos/ganoderma-soluble-coffee')}
                  className="hover:text-emerald-400 transition"
                >
                  Café con Ganoderma Lucidum
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/ciencia')}
                  className="hover:text-emerald-400 transition"
                >
                  Investigación y Principios Activos
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Guide & Education */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              Sistema y Tutoriales
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <button
                  onClick={() => onNavigate('/como-comprar')}
                  className="hover:text-emerald-400 transition font-semibold text-white"
                >
                  Paso a Paso: Cómo Comprar
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/registro')}
                  className="hover:text-emerald-400 transition"
                >
                  Registro Oficial de Socios
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/bonos')}
                  className="hover:text-emerald-400 transition"
                >
                  Los 8 Bonos del Plan HGW
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/videos')}
                  className="hover:text-emerald-400 transition"
                >
                  Centro de Videos Educativos
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/sistema')}
                  className="hover:text-emerald-400 transition"
                >
                  Oficina Virtual y Herramientas
                </button>
              </li>
              <li>
                <a
                  href={APP_CONFIG.virtualAcademyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-400 transition flex items-center gap-1"
                >
                  <span>Academia Digital HGW 24/7</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>

          {/* Col 5: Company & Support */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              Compañía y Contacto
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <button
                  onClick={() => onNavigate('/sobre-hgw')}
                  className="hover:text-emerald-400 transition"
                >
                  Sobre Green World Group
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/sobre-hgw')}
                  className="hover:text-emerald-400 transition"
                >
                  Dra. Deming Li & Peter Li
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/preguntas-frecuentes')}
                  className="hover:text-emerald-400 transition"
                >
                  Preguntas Frecuentes (FAQ)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/contacto')}
                  className="hover:text-emerald-400 transition"
                >
                  Contacto Directo en Panamá
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenTutorial()}
                  className="px-3 py-1.5 bg-emerald-700 hover:bg-emerald-600 text-white font-bold rounded-lg text-xs transition mt-2 w-full text-center"
                >
                  Elegir Membresía / Comprar
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Supported Countries Strip */}
        <div className="pt-6 border-t border-slate-800">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <Globe className="w-4 h-4 text-emerald-400" />
              <span className="font-semibold text-slate-200">Presencia en Latinoamérica e Internacional:</span>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300">
              {APP_CONFIG.availableCountries.map((c) => (
                <span
                  key={c.name}
                  className="inline-flex items-center gap-1 px-2 py-0.5 bg-slate-900 border border-slate-800 rounded-md"
                >
                  <span>{c.flag}</span>
                  <span>{c.name}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Quality Certifications Strip */}
        <div className="pt-4 pb-2 border-t border-slate-800">
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400 text-center">
            {APP_CONFIG.certifications.map((cert) => (
              <div key={cert.name} className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span className="font-medium text-slate-300">{cert.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Legal Disclaimers Box */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4 text-xs text-slate-400 leading-relaxed">
          <div className="flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <strong className="text-slate-200 block mb-1">
                Aviso de Distribuidor Independiente y Términos de Uso:
              </strong>
              <p>{APP_CONFIG.disclaimers.independentDistributor}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-slate-800/80">
            <div>
              <strong className="text-slate-300 block mb-1">Aviso Informativo de Productos:</strong>
              <p>{APP_CONFIG.disclaimers.medicalDisclaimer}</p>
            </div>
            <div>
              <strong className="text-slate-300 block mb-1">Transparencia de Bonos y Compensación:</strong>
              <p>{APP_CONFIG.disclaimers.incomeDisclaimer}</p>
            </div>
          </div>
        </div>

        {/* Copyright & Technical Signature */}
        <div className="pt-4 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} HGW Latinoamérica e Hispanoamérica. Administrado por Distribuidor Independiente Autorizado (Código Yamilka507).</p>
          <div className="flex items-center gap-4">
            <button onClick={() => onNavigate('/sobre-hgw')} className="hover:text-slate-300 transition">
              Políticas Corporativas
            </button>
            <span>•</span>
            <button onClick={() => onNavigate('/contacto')} className="hover:text-slate-300 transition">
              Soporte al Distribuidor
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
