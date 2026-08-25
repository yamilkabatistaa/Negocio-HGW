import React, { useState } from 'react';
import { APP_CONFIG } from '../data/config';
import {
  Phone,
  Mail,
  MessageCircle,
  UserCheck,
  Globe,
  MapPin,
  Send,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    country: 'Panamá',
    email: '',
    phone: '',
    subject: 'Quiero Comprar Productos',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-teal-950 rounded-3xl p-8 sm:p-12 text-white shadow-xl space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/20 border border-emerald-400/30 rounded-full text-xs font-semibold text-emerald-300">
          <Phone className="w-3.5 h-3.5" />
          Atención al Cliente y Nuevos Socios
        </div>

        <h1 className="text-3xl sm:text-5xl font-black font-display leading-tight">
          Contacto y Asesoría Personalizada HGW
        </h1>

        <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
          ¿Tienes dudas sobre cómo afiliarte, adquirir tus productos con descuento o activar tus bonos en tu país? Estamos para apoyarte de forma cercana y profesional.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Column: Contact Cards & Info */}
        <div className="lg:col-span-5 space-y-6">
          {/* Main Sponsor Card */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-md space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-800 font-bold text-xl font-display shadow-inner">
                YB
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                  Distribuidora Autorizada
                </span>
                <h3 className="text-xl font-bold text-slate-900 font-display">
                  {APP_CONFIG.sponsorName}
                </h3>
                <span className="text-xs text-slate-500 block">{APP_CONFIG.sponsorRole}</span>
              </div>
            </div>

            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex items-center justify-between text-xs">
              <span className="text-emerald-900 font-semibold">Código de Patrocinador:</span>
              <span className="font-mono font-bold bg-emerald-800 text-white px-2.5 py-1 rounded-lg text-sm">
                {APP_CONFIG.sponsorCode}
              </span>
            </div>

            {/* Direct Contact Links */}
            <div className="space-y-3 text-xs sm:text-sm text-slate-700">
              <a
                href={APP_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold transition shadow-sm"
              >
                <MessageCircle className="w-5 h-5 shrink-0" />
                <div>
                  <span className="text-[10px] text-emerald-200 block font-normal">WhatsApp Directo:</span>
                  <span>{APP_CONFIG.contactPhone}</span>
                </div>
              </a>

              <a
                href={`mailto:${APP_CONFIG.contactEmail}`}
                className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 hover:bg-slate-100 border border-slate-200 transition"
              >
                <Mail className="w-5 h-5 text-emerald-700 shrink-0" />
                <div>
                  <span className="text-[10px] text-slate-400 block">Correo Electrónico:</span>
                  <span className="font-medium text-slate-900">{APP_CONFIG.contactEmail}</span>
                </div>
              </a>

              <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-200">
                <MapPin className="w-5 h-5 text-teal-700 shrink-0" />
                <div>
                  <span className="text-[10px] text-slate-400 block">Ubicación y Despachos:</span>
                  <span className="font-medium text-slate-900">
                    {APP_CONFIG.countryOfOrigin} (Envíos a todo el país y Latam)
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Registration Button */}
          <div className="bg-slate-900 text-white rounded-3xl p-6 space-y-3 shadow-lg">
            <h4 className="font-bold text-sm text-white font-display">¿Listo para crear tu código de socio?</h4>
            <p className="text-xs text-slate-300">
              Accede directamente al portal oficial de registro con el código Yamilka507.
            </p>
            <a
              href={APP_CONFIG.officialRegistrationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-xl transition text-center flex items-center justify-center gap-2"
            >
              <span>Ir al Registro Oficial HGW</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Right Column: Advisory Form */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-md">
          <div className="border-b border-slate-200 pb-6 mb-6 space-y-1">
            <h2 className="text-2xl font-bold font-display text-slate-900">
              Envíanos un Mensaje de Consulta
            </h2>
            <p className="text-xs text-slate-500">
              Completa tus datos y nos pondremos en contacto contigo a la brevedad.
            </p>
          </div>

          {isSubmitted ? (
            <div className="bg-emerald-50 border border-emerald-300 rounded-2xl p-8 text-center space-y-4 animate-fade-in">
              <div className="w-14 h-14 bg-emerald-100 text-emerald-800 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-emerald-950 font-display">
                ¡Mensaje Recibido con Éxito!
              </h3>
              <p className="text-xs sm:text-sm text-emerald-800 max-w-md mx-auto">
                Gracias <strong>{formData.name}</strong>. Yamilka Batista revisará tu consulta y te responderá por WhatsApp ({formData.phone || formData.email}) para orientarte en tu proceso de compra o afiliación.
              </p>
              <button
                onClick={() => {
                  setIsSubmitted(false);
                  setFormData({
                    name: '',
                    country: 'Panamá',
                    email: '',
                    phone: '',
                    subject: 'Quiero Comprar Productos',
                    message: '',
                  });
                }}
                className="px-6 py-2.5 bg-emerald-700 text-white font-bold text-xs rounded-xl"
              >
                Enviar Otro Mensaje
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Nombre Completo *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Ej. María Pérez"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    País de Residencia *
                  </label>
                  <select
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    {APP_CONFIG.availableCountries.map((c) => (
                      <option key={c.name} value={c.name}>
                        {c.flag} {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Correo Electrónico *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="tu@correo.com"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Teléfono / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+507 6000-0000"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Motivo de Consulta *
                </label>
                <select
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="Quiero Comprar Productos">Quiero Comprar Productos</option>
                  <option value="Quiero Afiliarme como Distribuidor (Prejunior a Master)">
                    Quiero Afiliarme como Distribuidor (Prejunior a Master)
                  </option>
                  <option value="Consulta sobre Envíos por Servientrega o Retiro">
                    Consulta sobre Envíos por Servientrega o Retiro
                  </option>
                  <option value="Asesoría sobre el Plan de Ganancia Mutua">
                    Asesoría sobre el Plan de Ganancia Mutua
                  </option>
                  <option value="Otro motivo">Otro motivo</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Mensaje o Pregunta
                </label>
                <textarea
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Escribe aquí los productos que te interesan o tus dudas sobre el registro..."
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-6 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl shadow-md transition flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Enviar Solicitud de Asesoría</span>
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Official Physical Offices Section */}
      <div className="space-y-6 pt-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full text-xs font-bold uppercase tracking-wider">
            <MapPin className="w-3.5 h-3.5" />
            Presencia Corporativa Internacional
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold font-display text-slate-900">
            Direcciones y Oficinas Oficiales HGW
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Sedes físicas autorizadas para registro de socios, atención presencial y retiro directo de pedidos en Latinoamérica.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {APP_CONFIG.offices.map((office) => (
            <div
              key={office.country}
              className={`bg-white rounded-2xl p-6 border transition shadow-sm hover:shadow-md flex flex-col justify-between ${
                office.isHeadquarter ? 'border-emerald-500 ring-2 ring-emerald-500/20' : 'border-slate-200'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{office.flag}</span>
                    <span className="font-bold text-slate-900 text-base">{office.country}</span>
                  </div>
                  {office.isHeadquarter && (
                    <span className="px-2 py-0.5 bg-emerald-600 text-white text-[10px] font-bold rounded-md uppercase">
                      Sede Central
                    </span>
                  )}
                </div>

                <div>
                  <h4 className="font-bold text-xs text-slate-800">{office.name}</h4>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    <strong>Dirección:</strong> {office.address}
                  </p>
                </div>

                <div className="text-[11px] text-slate-500 space-y-1 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                  <p>
                    <strong>Horario:</strong> {office.hours}
                  </p>
                  <p>
                    <strong>Entrega:</strong> {office.delivery}
                  </p>
                </div>
              </div>

              <div className="pt-4 mt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-slate-500">{office.city}</span>
                <a
                  href={APP_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-700 hover:text-emerald-900 font-bold flex items-center gap-1"
                >
                  <span>Coordinar Retiro</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
