import React from 'react';
import { APP_CONFIG } from '../data/config';
import { MEMBERSHIP_PLANS } from '../data/bonuses';
import {
  UserCheck,
  ShieldCheck,
  ExternalLink,
  CheckCircle2,
  Play,
  ArrowRight,
  Sparkles,
  HelpCircle,
  FileText,
  Mail,
  Lock,
  MessageCircle,
} from 'lucide-react';

interface RegistrationPageProps {
  onNavigate: (path: string) => void;
  onOpenTutorial: () => void;
}

export function RegistrationPage({ onNavigate, onOpenTutorial }: RegistrationPageProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-900 rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-950/80 border border-emerald-400/30 rounded-full text-xs font-semibold text-emerald-300">
            <UserCheck className="w-3.5 h-3.5" />
            Portal Oficial de Afiliación HGW
          </div>

          <h1 className="text-3xl sm:text-5xl font-black font-display leading-tight">
            Registro Oficial de Distribuidores y Clientes Preferentes
          </h1>

          <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed">
            Forma parte de la familia internacional de Health Green World. Al registrarte con nuestro código autorizado, obtienes acceso a la <strong>Oficina Virtual HGW</strong>, descuentos de hasta el <strong>60%</strong> y formación continua en la <strong>Academia Digital HGW</strong>.
          </p>
        </div>
      </div>

      {/* Sponsor Verification Box */}
      <div className="bg-emerald-50 border-2 border-emerald-400/50 rounded-3xl p-6 sm:p-8 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-8 space-y-2">
            <div className="flex items-center gap-2 text-emerald-900 font-bold text-sm">
              <ShieldCheck className="w-5 h-5 text-emerald-700" />
              <span>Verificación de Patrocinador Autorizado (Sponsor Oficial)</span>
            </div>
            <p className="text-xs sm:text-sm text-emerald-800 leading-relaxed">
              Para garantizar tu correcta vinculación a nuestro equipo de liderazgo y recibir capacitación personalizada, comprueba que el formulario de registro muestre el siguiente código:
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <div className="bg-white px-4 py-2 rounded-xl border border-emerald-300 shadow-xs">
                <span className="text-[11px] text-slate-500 block">Patrocinadora:</span>
                <strong className="text-sm text-slate-900">{APP_CONFIG.sponsorName}</strong>
              </div>
              <div className="bg-emerald-800 text-white px-4 py-2 rounded-xl font-mono font-bold text-sm shadow-md">
                Código: {APP_CONFIG.sponsorCode}
              </div>
            </div>
          </div>

          <div className="md:col-span-4 flex flex-col gap-2">
            <a
              href={APP_CONFIG.officialRegistrationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4 px-6 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm rounded-xl shadow-lg hover:shadow-xl transition transform active:scale-95 text-center flex items-center justify-center gap-2"
            >
              <span>Abrir Formulario Oficial</span>
              <ExternalLink className="w-4 h-4" />
            </a>

            <button
              onClick={() => onOpenTutorial()}
              className="w-full py-2.5 px-4 bg-white border border-emerald-300 text-emerald-900 font-bold text-xs rounded-xl hover:bg-emerald-100/50 transition text-center flex items-center justify-center gap-1.5"
            >
              <Play className="w-3.5 h-3.5 fill-emerald-900" />
              <span>Ver Tutorial de Registro en Video</span>
            </button>
          </div>
        </div>
      </div>

      {/* Registration Requirements & Steps */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Requirements */}
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              Antes de Comenzar
            </span>
            <h2 className="text-2xl font-bold font-display text-slate-900">
              ¿Qué necesitas para registrarte?
            </h2>
          </div>

          <ul className="space-y-3.5 text-xs sm:text-sm text-slate-600">
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <strong className="text-slate-800 block">1. Datos Personales Básicos</strong>
                <span>Nombre completo, documento de identidad oficial (cédula, pasaporte o DNI según tu país) y fecha de nacimiento.</span>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <strong className="text-slate-800 block">2. Correo Electrónico y Teléfono</strong>
                <span>Una dirección de email activa donde recibirás tus credenciales de acceso y número de teléfono (con WhatsApp) para confirmación de órdenes.</span>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <strong className="text-slate-800 block">3. Dirección de Entrega Física</strong>
                <span>Tu dirección completa para el despacho de pedidos a domicilio a través de Servientrega u operador postal autorizado.</span>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <strong className="text-slate-800 block">4. Selección de Paquete de Membresía</strong>
                <span>Elegir si te activas con paquete Prejunior (50 BV), Junior (100 BV), Senior (300 BV) o Master (600 BV).</span>
              </div>
            </li>
          </ul>
        </div>

        {/* After Registration Checklist */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 shadow-xl space-y-6">
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              Siguientes Pasos
            </span>
            <h2 className="text-2xl font-bold font-display text-white">
              ¿Qué hacer después de crear tu cuenta?
            </h2>
          </div>

          <div className="space-y-4">
            <div className="flex items-start gap-3 p-3.5 bg-slate-800/80 rounded-2xl border border-slate-700">
              <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-emerald-500 text-slate-950 font-bold text-xs shrink-0">
                1
              </span>
              <div>
                <h4 className="text-sm font-bold text-emerald-300">Guarda tu Código de Usuario</h4>
                <p className="text-xs text-slate-300 mt-0.5">El sistema te asignará un ID numérico de socio. Anota este código y tu contraseña.</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3.5 bg-slate-800/80 rounded-2xl border border-slate-700">
              <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-emerald-500 text-slate-950 font-bold text-xs shrink-0">
                2
              </span>
              <div>
                <h4 className="text-sm font-bold text-emerald-300">Ingresa a la Oficina Virtual HGW</h4>
                <p className="text-xs text-slate-300 mt-0.5">Accede con tu usuario a healthgreenworld.com y completa tu primera orden de activación.</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3.5 bg-slate-800/80 rounded-2xl border border-slate-700">
              <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-emerald-500 text-slate-950 font-bold text-xs shrink-0">
                3
              </span>
              <div>
                <h4 className="text-sm font-bold text-emerald-300">Contáctanos para tu Bienvenida</h4>
                <p className="text-xs text-slate-300 mt-0.5">Escribe a Yamilka Batista por WhatsApp para recibir tus enlaces a las capacitaciones en vivo y Academia Online.</p>
              </div>
            </div>
          </div>

          <a
            href={APP_CONFIG.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 px-4 bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs rounded-xl transition text-center flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Notificar mi Registro a Yamilka (+507 6778-8375)</span>
          </a>
        </div>
      </div>

      {/* 4 Membership Plans Grid Recap */}
      <div className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
            Opciones de Inicio
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-display">
            Membresías Disponibles para Tu Activación
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Escoge la inversión que mejor se adapte a tus metas comerciales.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {MEMBERSHIP_PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-6 border flex flex-col justify-between ${
                plan.highlighted
                  ? 'bg-slate-900 text-white border-emerald-500 shadow-xl'
                  : 'bg-white text-slate-900 border-slate-200'
              }`}
            >
              <div className="space-y-3">
                <h3 className="text-lg font-bold font-display">{plan.name}</h3>
                <div className="text-2xl font-black font-mono text-emerald-400">{plan.bv} BV</div>
                <p className="text-xs text-slate-400">Inversión aprox: {plan.approxCostUSD}</p>

                <div className="text-xs space-y-1.5 pt-3 border-t border-slate-200/40">
                  <div className="flex justify-between">
                    <span>Descuento Recompra:</span>
                    <strong>{plan.repurchaseDiscount}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Bono Equipo:</span>
                    <strong className="text-amber-400">{plan.teamBonusPercent}%</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Tope Diario:</span>
                    <strong>${plan.dailyCapUSD} USD</strong>
                  </div>
                </div>
              </div>

              <a
                href={APP_CONFIG.officialRegistrationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs mt-6 text-center shadow"
              >
                Registrarme en {plan.name}
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
