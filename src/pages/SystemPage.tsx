import React from 'react';
import { APP_CONFIG } from '../data/config';
import { VIDEOS } from '../data/videos';
import { VideoItem } from '../types';
import { VideoCard } from '../components/VideoCard';
import {
  Layers,
  GraduationCap,
  ExternalLink,
  FileCheck,
  Share2,
  Lock,
  Globe,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';

interface SystemPageProps {
  onPlayVideo: (video: VideoItem) => void;
  onNavigate: (path: string) => void;
}

export function SystemPage({ onPlayVideo, onNavigate }: SystemPageProps) {
  const systemVideos = VIDEOS.filter((v) => v.category === 'sistema');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-teal-950 rounded-3xl p-8 sm:p-12 text-white shadow-xl space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/20 border border-emerald-400/30 rounded-full text-xs font-semibold text-emerald-300">
          <Layers className="w-3.5 h-3.5" />
          Herramientas y Gestión Operativa
        </div>

        <h1 className="text-3xl sm:text-5xl font-black font-display leading-tight">
          Sistema Operativo, Oficina Virtual y Academia Digital
        </h1>

        <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
          Aprende a dominar tu Oficina Virtual (Backoffice), validar tus documentos de identidad según las normativas de tu país, activar tu enlace de tienda personalizada y capacitarte en la Academia Digital HGW.
        </p>

        <div className="flex flex-wrap gap-4 pt-2">
          <a
            href={APP_CONFIG.officialVirtualOfficeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs sm:text-sm rounded-xl transition shadow flex items-center gap-2"
          >
            <span>Ingresar a la Oficina Virtual HGW</span>
            <ExternalLink className="w-4 h-4" />
          </a>

          <a
            href={APP_CONFIG.virtualAcademyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm rounded-xl transition border border-white/20 flex items-center gap-2"
          >
            <span>Academia Digital Online</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* 3 Core System Pillars Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Pillar 1: Backoffice */}
        <div className="bg-white rounded-3xl p-7 border border-slate-200 shadow-sm space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
            <Lock className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 font-display">
            1. Oficina Virtual (Backoffice)
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Plataforma central donde controlas tus pedidos, puntos BV acumulados, comisiones semanales, billetera virtual y el avance de rango de tus afiliados.
          </p>
          <ul className="space-y-1.5 text-xs text-slate-700 pt-2 border-t border-slate-100">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>Gestión de pedidos y recompras</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>Árbol genealógico y red mutua</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>Descarga de comprobantes de pago</span>
            </li>
          </ul>
        </div>

        {/* Pillar 2: Document Verification */}
        <div className="bg-white rounded-3xl p-7 border border-slate-200 shadow-sm space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-teal-100 text-teal-800 flex items-center justify-center">
            <FileCheck className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 font-display">
            2. Carga y Validación de Documentos
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Requisito legal para habilitar el cobro de comisiones bancarias en tu cuenta de ahorros o corriente local.
          </p>
          <ul className="space-y-1.5 text-xs text-slate-700 pt-2 border-t border-slate-100">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 shrink-0" />
              <span>Colombia: RUT actualizado y Cédula</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 shrink-0" />
              <span>Panamá: Cédula / Pasaporte y Certificación Bancaria</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 shrink-0" />
              <span>Rep. Dominicana, Perú, México, etc.</span>
            </li>
          </ul>
        </div>

        {/* Pillar 3: Personal Online Store Link */}
        <div className="bg-white rounded-3xl p-7 border border-slate-200 shadow-sm space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center">
            <Share2 className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 font-display">
            3. Tu Enlace de Tienda y Registro
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Cada socio dispone de un link único para compartir productos con prospectos y afiliar nuevos miembros automáticamente.
          </p>
          <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200 font-mono text-[11px] text-slate-700 break-all">
            healthgreenworld.com/?userName=TU_CODIGO
          </div>
          <p className="text-[11px] text-slate-500">
            Las compras realizadas a través de tu enlace te acreditan las comisiones de venta al público y BV correspondientes.
          </p>
        </div>
      </div>

      {/* System Video Tutorials Section */}
      <section className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-5">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              Guías en Video
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-display">
              Tutoriales Paso a Paso del Sistema
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Aprende a navegar el Backoffice, subir documentos y optimizar tus recompras mensuales.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {systemVideos.map((vid) => (
            <VideoCard key={vid.id} video={vid} onPlay={onPlayVideo} />
          ))}
        </div>
      </section>
    </div>
  );
}
