import React, { useState } from 'react';
import { Product } from '../types';
import { Sparkles, Eye, ShieldCheck, Tag, ArrowRight } from 'lucide-react';
import { getProductImageUrl } from '../data/driveImages';

interface ProductCardProps {
  key?: React.Key;
  product: Product;
  onNavigate: (path: string) => void;
  onOpenTutorial: (productName: string) => void;
}

export function ProductCard({ product, onNavigate, onOpenTutorial }: ProductCardProps) {
  const [imageError, setImageError] = useState(false);
  const resolvedImageUrl = getProductImageUrl(product.slug, product.imageUrl);

  return (
    <div
      id={`product-card-${product.id}`}
      className="group flex flex-col bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden hover:border-emerald-500/40 relative"
    >
      {/* Badges Bar */}
      <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between pointer-events-none">
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wide bg-emerald-800/90 text-emerald-100 backdrop-blur-md shadow-sm">
          <Tag className="w-3 h-3 text-emerald-300" />
          {product.category}
        </span>
        {product.tag && (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-400 text-amber-950 shadow-sm">
            <Sparkles className="w-3 h-3" />
            {product.tag}
          </span>
        )}
      </div>

      {/* Product Image Area */}
      <div
        onClick={() => onNavigate(`/productos/${product.slug}`)}
        className="relative w-full pt-[80%] bg-gradient-to-br from-slate-50 to-emerald-50/40 cursor-pointer overflow-hidden flex items-center justify-center"
      >
        {!imageError && resolvedImageUrl ? (
          <img
            src={resolvedImageUrl}
            alt={product.name}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => {
              if (resolvedImageUrl !== product.imageUrl && product.imageUrl) {
                // Try original fallback
                (document.getElementById(`img-${product.id}`) as HTMLImageElement)?.setAttribute('src', product.imageUrl);
              } else {
                setImageError(true);
              }
            }}
            id={`img-${product.id}`}
            className="absolute inset-0 w-full h-full object-contain p-6 group-hover:scale-108 transition-transform duration-500"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-emerald-800">
            <div className="w-16 h-16 rounded-2xl bg-emerald-100/80 flex items-center justify-center mb-2 shadow-inner">
              <Sparkles className="w-8 h-8 text-emerald-600" />
            </div>
            <span className="text-xs font-bold text-slate-700">{product.name}</span>
            <span className="text-[10px] text-emerald-600 font-medium mt-1">{product.rawMaterial}</span>
          </div>
        )}

        {/* Hover Quick View Overlay */}
        <div className="absolute inset-0 bg-emerald-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 text-emerald-900 text-xs font-bold shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform">
            <Eye className="w-3.5 h-3.5" />
            Ver Detalles
          </span>
        </div>
      </div>

      {/* Card Content */}
      <div className="flex-1 flex flex-col p-5">
        {/* Raw Material Sub-badge */}
        <div className="text-[11px] font-semibold text-emerald-700 uppercase tracking-wider mb-1">
          {product.rawMaterial}
        </div>

        {/* Product Name */}
        <h3
          onClick={() => onNavigate(`/productos/${product.slug}`)}
          className="font-bold text-slate-900 text-base leading-snug hover:text-emerald-700 cursor-pointer transition line-clamp-2 min-h-[2.5rem] mb-2 font-display"
        >
          {product.name}
        </h3>

        {/* Short Description */}
        <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed mb-4 flex-1">
          {product.shortDescription}
        </p>

        {/* Price & BV Grid */}
        <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 mb-4 space-y-1.5">
          <div className="flex items-baseline justify-between">
            <span className="text-xs text-slate-500">Precio Público:</span>
            <span className="text-sm font-semibold text-slate-700">
              ${product.publicPrice.toFixed(2)} USD
            </span>
          </div>
          
          <div className="flex items-baseline justify-between pt-1 border-t border-slate-200/60">
            <div className="flex items-center gap-1">
              <span className="text-xs font-bold text-emerald-800">Precio Socio:</span>
              <span className="text-[10px] px-1.5 py-0.2 bg-emerald-100 text-emerald-800 font-bold rounded">
                -30% a -60%
              </span>
            </div>
            <span className="text-base font-extrabold text-emerald-700">
              ${product.memberPrice.toFixed(2)} USD
            </span>
          </div>

          <div className="flex items-center justify-between text-[11px] text-slate-500 pt-0.5">
            <span>Puntaje de Negocio:</span>
            <span className="font-mono font-bold text-emerald-800 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
              {product.bv.toFixed(2)} BV
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2 mt-auto">
          <button
            onClick={() => onNavigate(`/productos/${product.slug}`)}
            className="flex items-center justify-center gap-1 py-2 px-3 rounded-xl border border-slate-300 hover:border-emerald-600 text-slate-700 hover:text-emerald-800 font-semibold text-xs transition bg-white hover:bg-emerald-50/50"
          >
            <span>Ficha Técnica</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={() => onOpenTutorial(product.name)}
            className="flex items-center justify-center gap-1 py-2 px-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs shadow-sm hover:shadow transition active:scale-95 text-center"
          >
            <span>CÓMO COMPRAR</span>
          </button>
        </div>
      </div>
    </div>
  );
}
