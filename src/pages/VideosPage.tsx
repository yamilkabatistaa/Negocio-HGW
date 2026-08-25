import React, { useState, useMemo } from 'react';
import { VideoItem } from '../types';
import { VIDEOS } from '../data/videos';
import { VideoCard } from '../components/VideoCard';
import { Search, Play, GraduationCap, Sparkles, ExternalLink, Filter, X } from 'lucide-react';
import { APP_CONFIG } from '../data/config';

interface VideosPageProps {
  onPlayVideo: (video: VideoItem) => void;
}

export function VideosPage({ onPlayVideo }: VideosPageProps) {
  const [activeCategory, setActiveCategory] = useState<string>('todos');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredVideos = useMemo(() => {
    return VIDEOS.filter((v) => {
      const matchesCat = activeCategory === 'todos' || v.category === activeCategory;
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !query ||
        v.title.toLowerCase().includes(query) ||
        v.description.toLowerCase().includes(query);

      return matchesCat && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6 space-y-3">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
            Academia Multimedia HGW
          </span>
          <span className="text-xs text-slate-400">•</span>
          <span className="text-xs text-slate-500 font-medium">
            20+ Videos de Capacitación y Sistema
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 font-display">
          Centro de Videos Educativos y Tutoriales del Sistema
        </h1>

        <p className="text-xs sm:text-sm text-slate-600 max-w-3xl leading-relaxed">
          Accede a todos los tutoriales sobre el registro oficial, manejo de la Oficina Virtual, detalle matemático de los 8 bonos y capacitaciones especializadas de productos a base de Arándanos, Turmalina y Ganoderma.
        </p>
      </div>

      {/* Academia Digital Callout Card */}
      <div className="bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-950 text-white rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center shrink-0 border border-emerald-400/30">
            <GraduationCap className="w-7 h-7" />
          </div>
          <div className="space-y-1">
            <h3 className="text-lg font-bold font-display text-white">
              Academia Digital HGW Online (24/7)
            </h3>
            <p className="text-xs text-emerald-200/80 max-w-xl leading-relaxed">
              Plataforma oficial de formación continua para distribuidores independientes con módulos de liderazgo, prospección digital y duplicación de equipos.
            </p>
          </div>
        </div>

        <a
          href={APP_CONFIG.virtualAcademyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs sm:text-sm rounded-xl shadow-md transition shrink-0 flex items-center gap-2"
        >
          <span>Ingresar a academiahgw.online</span>
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Category Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
          {[
            { id: 'todos', label: 'Todos los Videos' },
            { id: 'sistema', label: 'Sistema y Oficina Virtual' },
            { id: 'bonos', label: 'Plan de Bonos y Compensación' },
            { id: 'productos', label: 'Capacitación de Productos' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveCategory(tab.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
                activeCategory === tab.id
                  ? 'bg-emerald-800 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar tutorial..."
            className="w-full pl-10 pr-9 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Videos Grid */}
      {filteredVideos.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVideos.map((video) => (
            <VideoCard key={video.id} video={video} onPlay={onPlayVideo} />
          ))}
        </div>
      ) : (
        <div className="bg-slate-50 rounded-2xl p-12 text-center border border-dashed border-slate-300 space-y-3 max-w-md mx-auto">
          <Play className="w-8 h-8 text-slate-400 mx-auto" />
          <h3 className="text-sm font-bold text-slate-800">
            No se encontraron videos con ese filtro
          </h3>
          <button
            onClick={() => {
              setActiveCategory('todos');
              setSearchQuery('');
            }}
            className="text-xs text-emerald-700 font-bold underline"
          >
            Ver todos los videos
          </button>
        </div>
      )}
    </div>
  );
}
