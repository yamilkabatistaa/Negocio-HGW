import React, { useState } from 'react';
import { X, ExternalLink, Play, CheckCircle2, ShieldCheck, UserCheck, MessageCircle, AlertCircle } from 'lucide-react';
import { APP_CONFIG } from '../data/config';

interface RegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  productName?: string;
}

export function RegistrationModal({ isOpen, onClose, productName }: RegistrationModalProps) {
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-slate-950/85 backdrop-blur-md overflow-y-auto animate-fade-in">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-emerald-100 overflow-hidden my-auto max-h-[94vh] flex flex-col">
        {/* Header - Fixed in modal container */}
        <div className="bg-gradient-to-r from-emerald-800 via-emerald-700 to-teal-800 text-white p-4 sm:p-6 relative shrink-0">
          <button
            onClick={onClose}
            className="absolute top-3 right-3 sm:top-4 sm:right-4 p-2 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition active:scale-95"
            aria-label="Cerrar ventana"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-emerald-900/60 border border-emerald-400/30 rounded-full text-[11px] sm:text-xs font-semibold tracking-wide text-emerald-200 mb-1.5">
            <ShieldCheck className="w-3.5 h-3.5" />
            Flujo Oficial de Compra y Registro HGW
          </div>
          
          <h2 className="text-lg sm:text-2xl font-bold font-display pr-8 leading-tight">
            {productName ? `Cómo Adquirir "${productName}"` : 'Aprende Cómo Registrarte y Comprar en HGW'}
          </h2>
          <p className="text-emerald-100 text-xs sm:text-sm mt-1">
            Sigue este tutorial oficial para crear tu cuenta de socio con 30% a 60% de descuento.
          </p>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-4 sm:p-6 space-y-4 sm:space-y-5 overflow-y-auto flex-1">
          {/* Step 1: Watch Video */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="flex items-center justify-center w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold shrink-0">
                1
              </span>
              <h3 className="font-bold text-slate-900 text-xs sm:text-base">
                Paso 1: Mira el Video Tutorial de Registro
              </h3>
            </div>
            
            <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-slate-900 shadow-md border border-slate-200">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${APP_CONFIG.featuredRegistrationVideoId}?autoplay=1&rel=0`}
                title="Tutorial Oficial de Registro HGW"
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                onLoad={() => setIsVideoLoaded(true)}
              />
            </div>
          </div>

          {/* Step 2: Sponsor Verification */}
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 sm:p-4">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="flex items-center justify-center w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-emerald-200 text-emerald-900 text-xs font-bold shrink-0">
                2
              </span>
              <h3 className="font-bold text-emerald-950 text-xs sm:text-base">
                Paso 2: Código de Patrocinador Autorizado
              </h3>
            </div>
            
            <p className="text-xs text-emerald-800 mb-2.5">
              Para recibir asesoría y acceso a la <strong>Academia Digital HGW</strong>, comprueba el patrocinador:
            </p>
            
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 p-2.5 sm:p-3 bg-white rounded-lg border border-emerald-300">
              <div className="flex items-center gap-2">
                <UserCheck className="w-5 h-5 text-emerald-700 shrink-0" />
                <div>
                  <span className="text-[11px] text-slate-500 block">Patrocinadora Oficial:</span>
                  <span className="font-bold text-slate-900 text-xs sm:text-sm">{APP_CONFIG.sponsorName}</span>
                </div>
              </div>
              <div className="bg-emerald-800 text-white font-mono font-bold text-xs sm:text-sm px-3 py-1.5 rounded-md shadow-inner text-center">
                Código: {APP_CONFIG.sponsorCode}
              </div>
            </div>
          </div>

          {/* Step 3: Registration Actions */}
          <div className="space-y-2.5 pt-1">
            <a
              href={APP_CONFIG.officialRegistrationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3 sm:py-3.5 px-4 sm:px-6 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition transform active:scale-98 text-center text-xs sm:text-base"
            >
              <span>Ir al Formulario Oficial de Registro en HGW</span>
              <ExternalLink className="w-4 h-4 shrink-0" />
            </a>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] sm:text-xs text-slate-500 pt-1">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Registro directo en el portal oficial HGW</span>
              </div>
              <a
                href={APP_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-emerald-700 hover:text-emerald-900 font-semibold underline"
              >
                <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                ¿Dudas? Chatear por WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Modal Footer Note */}
        <div className="bg-slate-50 border-t border-slate-100 p-3 sm:p-4 text-center shrink-0">
          <p className="text-[11px] sm:text-xs text-slate-500 flex items-center justify-center gap-1">
            <AlertCircle className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            Ingresa a tu Oficina Virtual para comprar con descuento y elegir despacho por Servientrega o retiro en oficina.
          </p>
        </div>
      </div>
    </div>
  );
}
