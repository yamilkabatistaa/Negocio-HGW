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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm overflow-y-auto animate-fade-in">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-emerald-100 overflow-hidden my-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-800 via-emerald-700 to-teal-800 text-white p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition"
            aria-label="Cerrar ventana"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-900/60 border border-emerald-400/30 rounded-full text-xs font-semibold tracking-wide text-emerald-200 mb-2">
            <ShieldCheck className="w-3.5 h-3.5" />
            Flujo Oficial de Compra y Registro HGW
          </div>
          
          <h2 className="text-xl sm:text-2xl font-bold font-display">
            {productName ? `Cómo Adquirir "${productName}"` : 'Aprende Cómo Registrarte y Comprar en HGW'}
          </h2>
          <p className="text-emerald-100 text-sm mt-1">
            Sigue este breve tutorial de 2 minutos para crear tu cuenta oficial y comprar con 30% a 60% de descuento.
          </p>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5">
          {/* Step 1: Watch Video */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                1
              </span>
              <h3 className="font-bold text-slate-900 text-sm sm:text-base">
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
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-emerald-200 text-emerald-900 text-xs font-bold">
                2
              </span>
              <h3 className="font-bold text-emerald-950 text-sm sm:text-base">
                Paso 2: Código de Patrocinador Autorizado
              </h3>
            </div>
            
            <p className="text-xs text-emerald-800 mb-3">
              Para garantizar que recibas asesoría directa y acceso a la <strong>Academia Digital HGW</strong>, verifica que el campo de patrocinador contenga:
            </p>
            
            <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-white rounded-lg border border-emerald-300">
              <div className="flex items-center gap-2.5">
                <UserCheck className="w-5 h-5 text-emerald-700" />
                <div>
                  <span className="text-xs text-slate-500 block">Patrocinadora Oficial:</span>
                  <span className="font-bold text-slate-900 text-sm">{APP_CONFIG.sponsorName}</span>
                </div>
              </div>
              <div className="bg-emerald-800 text-white font-mono font-bold text-sm px-3 py-1.5 rounded-md shadow-inner">
                Código: {APP_CONFIG.sponsorCode}
              </div>
            </div>
          </div>

          {/* Step 3: Registration Actions */}
          <div className="space-y-3 pt-2">
            <a
              href={APP_CONFIG.officialRegistrationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3.5 px-6 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition transform active:scale-95 text-center text-sm sm:text-base"
            >
              <span>Ir al Formulario Oficial de Registro en HGW</span>
              <ExternalLink className="w-4 h-4" />
            </a>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500 pt-1">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Registro directo en plataforma oficial de HGW</span>
              </div>
              <a
                href={APP_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-emerald-700 hover:text-emerald-900 font-semibold underline"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                ¿Dudas? Chatear con Yamilka por WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Modal Footer Note */}
        <div className="bg-slate-50 border-t border-slate-100 p-4 text-center">
          <p className="text-[11px] text-slate-500 flex items-center justify-center gap-1">
            <AlertCircle className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            Una vez registrado, ingresarás a tu Oficina Virtual para seleccionar tus productos con descuento y elegir envío a domicilio o retiro.
          </p>
        </div>
      </div>
    </div>
  );
}
