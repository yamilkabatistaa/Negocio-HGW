import React from 'react';
import { Home, ArrowLeft, Search } from 'lucide-react';

interface NotFoundPageProps {
  onNavigate: (path: string) => void;
}

export function NotFoundPage({ onNavigate }: NotFoundPageProps) {
  return (
    <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-6">
      <div className="w-20 h-20 rounded-3xl bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto text-3xl font-black font-display shadow-inner">
        404
      </div>

      <h1 className="text-3xl font-bold font-display text-slate-900">
        Página No Encontrada
      </h1>

      <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
        La ruta que has solicitado no existe o ha sido movida dentro del catálogo de HGW Latinoamérica.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
        <button
          onClick={() => onNavigate('/')}
          className="px-6 py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs sm:text-sm rounded-xl shadow transition flex items-center gap-2"
        >
          <Home className="w-4 h-4" />
          <span>Volver al Inicio</span>
        </button>

        <button
          onClick={() => onNavigate('/productos')}
          className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs sm:text-sm rounded-xl transition flex items-center gap-2"
        >
          <Search className="w-4 h-4" />
          <span>Explorar Productos</span>
        </button>
      </div>
    </div>
  );
}
