import React, { useState } from 'react';
import { SCIENCE_TOPICS, ScienceTopic } from '../data/science';
import {
  BookOpen,
  Sparkles,
  Leaf,
  HeartPulse,
  ShieldCheck,
  CheckCircle2,
  ExternalLink,
  ChevronRight,
  ArrowRight,
} from 'lucide-react';

interface SciencePageProps {
  onNavigate: (path: string) => void;
}

export function SciencePage({ onNavigate }: SciencePageProps) {
  const [activeTab, setActiveTab] = useState<string>('arandanos');

  const currentTopic = SCIENCE_TOPICS.find((t) => t.id === activeTab) || SCIENCE_TOPICS[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-indigo-950 rounded-3xl p-8 sm:p-12 text-white shadow-xl space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/20 border border-emerald-400/30 rounded-full text-xs font-semibold text-emerald-300">
          <BookOpen className="w-3.5 h-3.5" />
          Investigación Científica y Principios Activos
        </div>

        <h1 className="text-3xl sm:text-5xl font-black font-display leading-tight">
          La Ciencia Detrás de los Productos HGW
        </h1>

        <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
          Nuestras fórmulas combinan la sabiduría milenaria oriental con la biotecnología moderna. Conoce las investigaciones clínicas, perfiles nutricionales y mecanismos biológicos de los <strong>Arándanos Azules de Canadá</strong>, el <strong>Ganoderma Lucidum</strong> y la <strong>Turmalina Natural</strong>.
        </p>

        {/* Tab Buttons */}
        <div className="flex flex-wrap gap-2 pt-4">
          {SCIENCE_TOPICS.map((topic) => (
            <button
              key={topic.id}
              onClick={() => setActiveTab(topic.id)}
              className={`px-5 py-3 rounded-xl font-bold text-xs sm:text-sm transition flex items-center gap-2 ${
                activeTab === topic.id
                  ? 'bg-emerald-500 text-slate-950 shadow-lg'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              {topic.id === 'arandanos' && <Leaf className="w-4 h-4" />}
              {topic.id === 'ganoderma' && <HeartPulse className="w-4 h-4" />}
              {topic.id === 'turmalina' && <Sparkles className="w-4 h-4" />}
              <span>{topic.title.split('(')[0]}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Dossier Content for Active Topic */}
      <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm space-y-10">
        {/* Topic Title & Latin Name */}
        <div className="border-b border-slate-200 pb-6 space-y-2">
          {currentTopic.latinName && (
            <span className="text-xs font-serif italic text-emerald-700 block">
              {currentTopic.latinName}
            </span>
          )}
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 font-display">
            {currentTopic.title}
          </h2>
          <p className="text-sm sm:text-base text-emerald-800 font-medium">
            {currentTopic.subtitle}
          </p>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-2">
            {currentTopic.summary}
          </p>
        </div>

        {/* Key Mechanisms of Action */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-slate-900 font-display">
            Mecanismos Bioquímicos y Beneficios Comprobados
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {currentTopic.keyPoints.map((point, idx) => (
              <div
                key={idx}
                className="bg-slate-50 rounded-2xl p-5 border border-slate-200/80 space-y-2"
              >
                <div className="flex items-center gap-2 font-bold text-sm text-slate-900">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{point.title}</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed pl-6">
                  {point.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Nutritional Profile if exists */}
        {currentTopic.nutritionalProfile && (
          <div className="space-y-4 pt-4 border-t border-slate-100">
            <h3 className="text-lg font-bold text-slate-900 font-display">
              Perfil Nutricional por 100g (USDA Food Database)
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {currentTopic.nutritionalProfile.map((nut, idx) => (
                <div
                  key={idx}
                  className="bg-emerald-50/60 rounded-xl p-3 border border-emerald-200/60 text-center"
                >
                  <span className="text-[11px] text-emerald-900 block font-medium">
                    {nut.component}
                  </span>
                  <strong className="text-sm font-bold text-emerald-950 font-mono">
                    {nut.amount}
                  </strong>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 5 Action Phases for Ganoderma if exists */}
        {currentTopic.actionPhases && (
          <div className="space-y-4 pt-4 border-t border-slate-100">
            <h3 className="text-lg font-bold text-slate-900 font-display">
              Las 5 Fases Terapéuticas del Ganoderma Lucidum
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {currentTopic.actionPhases.map((phase, idx) => (
                <div
                  key={idx}
                  className="bg-amber-50/80 rounded-2xl p-4 border border-amber-200 text-amber-950 space-y-1.5"
                >
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-800 bg-amber-200/60 px-2 py-0.5 rounded">
                    {phase.period}
                  </span>
                  <h4 className="font-bold text-xs text-slate-900">{phase.phase}</h4>
                  <p className="text-[11px] text-slate-600 leading-tight">{phase.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Chakras & Tourmaline colors if exists */}
        {currentTopic.chakrasAndColors && (
          <div className="space-y-4 pt-4 border-t border-slate-100">
            <h3 className="text-lg font-bold text-slate-900 font-display">
              Variedades de Turmalina, Frecuencias y Centros Energéticos
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {currentTopic.chakrasAndColors.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-slate-50 rounded-2xl p-4 border border-slate-200 space-y-1 text-xs"
                >
                  <strong className="text-slate-900 block font-bold">{item.color}</strong>
                  <span className="text-emerald-700 font-semibold block">{item.chakra}</span>
                  <p className="text-slate-500 text-[11px]">{item.property}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Clinical Highlights & Research */}
        <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 space-y-3 shadow-md">
          <h4 className="font-bold text-base text-emerald-400 font-display">
            Evidencia Clínica y Hallazgos Destacados
          </h4>
          <ul className="space-y-2 text-xs text-slate-300">
            {currentTopic.clinicalHighlights.map((hl, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span>{hl}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Bibliography and References */}
        <div className="space-y-2 pt-4 border-t border-slate-100 text-xs text-slate-500">
          <strong className="text-slate-700 uppercase tracking-wider block font-bold text-[11px]">
            Referencias Bibliográficas y Fuentes Médicas:
          </strong>
          <ul className="space-y-1 list-disc pl-5">
            {currentTopic.bibliography.map((bib, idx) => (
              <li key={idx} className="leading-relaxed">
                {bib}
              </li>
            ))}
          </ul>
        </div>

        {/* Explore Related Products Button */}
        <div className="pt-6 border-t border-slate-200 flex items-center justify-between">
          <span className="text-xs text-slate-600 font-medium">
            Descubre los productos formulados con este principio activo:
          </span>
          <button
            onClick={() => onNavigate('/productos')}
            className="px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl transition flex items-center gap-1.5"
          >
            <span>Ver Productos en el Catálogo</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
