import React from 'react';
import { APP_CONFIG } from '../data/config';
import {
  ShieldCheck,
  Play,
  UserCheck,
  ExternalLink,
  CheckCircle2,
  Truck,
  Building2,
  MessageCircle,
  HelpCircle,
  ArrowRight,
  Sparkles,
  AlertCircle,
  Clock,
  Layers,
} from 'lucide-react';

interface HowToBuyPageProps {
  onNavigate: (path: string) => void;
  onOpenTutorial: () => void;
}

export function HowToBuyPage({ onNavigate, onOpenTutorial }: HowToBuyPageProps) {
  const steps = [
    {
      number: 1,
      title: 'Descubre y Elige tus Productos',
      description:
        'Explora nuestro catálogo con más de 48 productos certificados a base de Arándanos, Turmalina y Ganoderma. Conoce los ingredientes, precios públicos y puntaje BV.',
      action: 'Explorar Catálogo',
      onAction: () => onNavigate('/productos'),
    },
    {
      number: 2,
      title: 'Mira el Video Tutorial de Registro',
      description:
        'Aprende en menos de 2 minutos cómo completar el formulario oficial de HGW, seleccionar tu país y activar tu usuario.',
      action: 'Ver Video Tutorial',
      onAction: () => onOpenTutorial(),
    },
    {
      number: 3,
      title: 'Crea tu Cuenta con Código de Sponsor Autorizado',
      description:
        'Ingresa al portal de registro oficial y verifica que el campo de patrocinador contenga el código "Yamilka507" para recibir asesoría personalizada y acceso a la Academia Digital HGW.',
      action: 'Abrir Registro Oficial',
      externalUrl: APP_CONFIG.officialRegistrationUrl,
    },
    {
      number: 4,
      title: 'Ingresa a la Oficina Virtual HGW (Backoffice)',
      description:
        'Inicia sesión con tu código de usuario y contraseña generados. Selecciona tu tipo de membresía (Prejunior, Junior, Senior o Master) o compra como cliente preferente.',
      action: 'Oficina Virtual HGW',
      externalUrl: APP_CONFIG.officialVirtualOfficeUrl,
    },
    {
      number: 5,
      title: 'Selecciona tus Productos con Descuento y Método de Entrega',
      description:
        'Añade los productos que deseas a precio de socio (30% a 60% de descuento). Elige si deseas envío a domicilio (Servientrega en Panamá o courier local en tu país) o retiro presencial en la oficina oficial.',
      action: 'Conocer Métodos de Envío',
      onAction: () => onNavigate('/contacto'),
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-900 rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-950/80 border border-emerald-400/30 rounded-full text-xs font-semibold text-emerald-300">
            <ShieldCheck className="w-3.5 h-3.5" />
            Flujo Seguro y Transparente Sin Intermediarios
          </div>

          <h1 className="text-3xl sm:text-5xl font-black font-display leading-tight">
            Guía Paso a Paso: Cómo Comprar en HGW con hasta 60% de Descuento
          </h1>

          <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed">
            En cumplimiento de las políticas oficiales de Health Green World, <strong>no cobramos dinero en esta página web</strong>. Te guiamos para que crees tu cuenta oficial de distribuidor o cliente y compres con total seguridad directamente en la Oficina Virtual de HGW.
          </p>
        </div>
      </div>

      {/* Embedded Featured Registration Tutorial */}
      <section className="bg-slate-900 text-white rounded-3xl p-6 sm:p-10 shadow-2xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
              <Play className="w-3.5 h-3.5 fill-emerald-400" />
              Tutorial Oficial en Video
            </span>
            <h2 className="text-xl sm:text-2xl font-bold font-display mt-1">
              Cómo Registrarse y Crear Cuenta en HGW (2 Minutos)
            </h2>
          </div>

          <div className="flex items-center gap-2 text-xs bg-slate-800 px-3 py-1.5 rounded-xl border border-slate-700">
            <UserCheck className="w-4 h-4 text-emerald-400" />
            <span>Código de Patrocinador: <strong>{APP_CONFIG.sponsorCode}</strong></span>
          </div>
        </div>

        {/* Video Player */}
        <div className="relative aspect-video w-full max-w-4xl mx-auto rounded-2xl overflow-hidden bg-black shadow-2xl border border-slate-800">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${APP_CONFIG.featuredRegistrationVideoId}?rel=0`}
            title="Video Tutorial Cómo Registrarse en HGW"
            className="w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        {/* Action under video */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <a
            href={APP_CONFIG.officialRegistrationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black rounded-xl shadow-lg transition transform active:scale-95 text-sm sm:text-base"
          >
            <span>Ir al Formulario Oficial de Registro HGW</span>
            <ExternalLink className="w-4 h-4" />
          </a>

          <a
            href={APP_CONFIG.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl border border-slate-700 transition text-sm"
          >
            <MessageCircle className="w-4 h-4 text-emerald-400" />
            <span>Asistencia por WhatsApp (+507 6778-8375)</span>
          </a>
        </div>
      </section>

      {/* 5-Step Visual Flow */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
            Metodología Oficial
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-display">
            Los 5 Pasos del Proceso de Compra
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Sigue esta secuencia para asegurar tu código con descuento y recibir tus productos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step) => (
            <div
              key={step.number}
              className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-emerald-100 text-emerald-900 font-black text-base font-display">
                    0{step.number}
                  </span>
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                </div>

                <h3 className="text-lg font-bold text-slate-900 font-display">
                  {step.title}
                </h3>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-100">
                {step.externalUrl ? (
                  <a
                    href={step.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs shadow-sm transition"
                  >
                    <span>{step.action}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <button
                    onClick={step.onAction}
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs transition"
                  >
                    <span>{step.action}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Shipping & Delivery Options Breakdown */}
      <section className="bg-slate-50 rounded-3xl p-8 sm:p-12 border border-slate-200 space-y-8">
        <div className="max-w-2xl space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
            Logística y Entrega
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-display">
            Métodos de Envío y Retiro de Productos
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Al realizar tu orden en la Oficina Virtual, puedes elegir la modalidad que más te convenga.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Option A: Home Delivery */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
              <Truck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 font-display">
              Opción A: Envío a Domicilio a Nivel Nacional
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              En Panamá, los envíos se realizan por <strong>Servientrega</strong> directo a tu residencia o local comercial. El costo de despacho se calcula automáticamente según el peso total del pedido. En otros países hispanohablantes operan las empresas de courier autorizadas por la corporación.
            </p>
          </div>

          {/* Option B: Local Office Pickup */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-3">
            <div className="w-12 h-12 rounded-xl bg-teal-100 text-teal-800 flex items-center justify-center">
              <Building2 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 font-display">
              Opción B: Retiro Presencial en Oficina Oficial HGW
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Puedes seleccionar retiro directo en la sede corporativa de HGW en tu país (sin costo de envío). Simplemente presentas tu número de orden y documento de identidad una vez confirmada la compra en la Oficina Virtual.
            </p>
          </div>
        </div>
      </section>

      {/* Advisory Callout */}
      <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-emerald-950">
        <div className="space-y-1 text-center sm:text-left">
          <h4 className="font-bold text-base text-emerald-950">¿Necesitas ayuda durante el registro?</h4>
          <p className="text-xs text-emerald-800">
            Nuestra asesora Yamilka Batista te acompaña paso a paso en videollamada o por chat de WhatsApp.
          </p>
        </div>

        <a
          href={APP_CONFIG.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs sm:text-sm rounded-xl shadow transition shrink-0 flex items-center gap-2"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Contactar por WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
