import React from 'react';
import { CATEGORIES, PRODUCTS } from '../data/products';
import { Sparkles, ArrowRight, Tag, CheckCircle2 } from 'lucide-react';

interface CategoriesPageProps {
  onNavigate: (path: string) => void;
}

export function CategoriesPage({ onNavigate }: CategoriesPageProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6 space-y-2">
        <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
          Líneas de Cuidado Integral
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 font-display">
          Categorías de Productos HGW
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 max-w-3xl leading-relaxed">
          Explora nuestras líneas de nutrición celular, cafés funcionales enriquecidos con Ganoderma y Arándanos, infusiones botánicas, cosmética regenerativa y artículos terapéuticos de turmalina.
        </p>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {CATEGORIES.map((category) => {
          const categoryProducts = PRODUCTS.filter(
            (p) => p.categorySlug === category.slug || p.category === category.name
          );

          return (
            <div
              key={category.id}
              onClick={() => onNavigate(`/productos?cat=${category.slug}`)}
              className="group bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden hover:border-emerald-500/40 cursor-pointer flex flex-col justify-between"
            >
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold font-mono">
                    {categoryProducts.length} Productos
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-slate-900 font-display group-hover:text-emerald-700 transition">
                    {category.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                    {category.description}
                  </p>
                </div>

                {/* Sample items preview */}
                <div className="pt-3 border-t border-slate-100 space-y-1.5">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                    Productos Destacados:
                  </span>
                  <ul className="space-y-1 text-xs text-slate-600">
                    {categoryProducts.slice(0, 3).map((item) => (
                      <li key={item.id} className="truncate flex items-center gap-1.5">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />
                        <span className="truncate">{item.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-emerald-800 group-hover:bg-emerald-50 transition">
                <span>Ver Productos de esta Línea</span>
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
