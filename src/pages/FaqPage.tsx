import React, { useState, useMemo } from 'react';
import { FAQS } from '../data/faqs';
import { APP_CONFIG } from '../data/config';
import {
  HelpCircle,
  ChevronDown,
  Search,
  MessageCircle,
  CheckCircle2,
  Tag,
  X,
  ShieldCheck,
} from 'lucide-react';

interface FaqPageProps {
  onNavigate: (path: string) => void;
  onOpenTutorial: () => void;
}

export function FaqPage({ onNavigate, onOpenTutorial }: FaqPageProps) {
  const [activeCategory, setActiveCategory] = useState<string>('todas');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [openIndex, setOpenIndex] = useState<number | null>(0); // First one open by default

  const filteredFaqs = useMemo(() => {
    return FAQS.filter((faq) => {
      const matchesCat = activeCategory === 'todas' || faq.category === activeCategory;
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !query ||
        faq.question.toLowerCase().includes(query) ||
        faq.answer.toLowerCase().includes(query);

      return matchesCat && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const toggleAccordion = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5">
          <HelpCircle className="w-3.5 h-3.5" />
          Centro de Ayuda y Respuestas
        </span>

        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 font-display">
          Preguntas Frecuentes (FAQ)
        </h1>

        <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
          Resolvemos tus dudas sobre el registro oficial, métodos de envío en Panamá y Latinoamérica, membresías, cálculo de bonos y características de los productos HGW.
        </p>
      </div>

      {/* Search and Category Filters */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar por pregunta, término o palabra clave..."
            className="w-full pl-10 pr-9 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: 'todas', label: 'Todas' },
            { id: 'compra', label: 'Proceso de Compra y Envíos' },
            { id: 'registro', label: 'Registro y Sponsor' },
            { id: 'membresias', label: 'Membresías y BV' },
            { id: 'bonos', label: 'Bonos y Ganancias' },
            { id: 'productos', label: 'Productos e Ingredientes' },
            { id: 'sistema', label: 'Oficina Virtual y Academia' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveCategory(tab.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                activeCategory === tab.id
                  ? 'bg-emerald-800 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* FAQs List */}
      <div className="space-y-4">
        {filteredFaqs.length > 0 ? (
          filteredFaqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs transition"
              >
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="w-full p-5 text-left font-bold text-sm sm:text-base text-slate-900 flex items-center justify-between gap-4 hover:text-emerald-700 transition"
                >
                  <span className="font-display">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-emerald-600' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })
        ) : (
          <div className="bg-slate-50 rounded-2xl p-12 text-center border border-dashed border-slate-300 space-y-2">
            <p className="text-sm font-bold text-slate-700">
              No se encontraron preguntas que coincidan con tu búsqueda.
            </p>
            <button
              onClick={() => {
                setActiveCategory('todas');
                setSearchQuery('');
              }}
              className="text-xs text-emerald-700 font-bold underline"
            >
              Ver todas las preguntas
            </button>
          </div>
        )}
      </div>

      {/* Direct Contact Banner */}
      <div className="bg-gradient-to-r from-emerald-900 to-teal-900 rounded-3xl p-8 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
        <div className="space-y-1 text-center sm:text-left">
          <h3 className="text-lg font-bold font-display">¿Tu duda no aparece en el listado?</h3>
          <p className="text-xs text-emerald-200/90 max-w-md">
            Chatea directamente con nuestra distribuidora <strong>{APP_CONFIG.sponsorName}</strong> en Panamá para recibir orientación inmediata.
          </p>
        </div>

        <a
          href={APP_CONFIG.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs sm:text-sm rounded-xl shadow transition shrink-0 flex items-center gap-2"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Consultar por WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
