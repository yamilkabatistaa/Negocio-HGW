import React, { useState } from 'react';
import { Product, VideoItem } from '../types';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import {
  ChevronLeft,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Tag,
  Clock,
  Package,
  AlertCircle,
  HelpCircle,
  Play,
  ArrowRight,
  ExternalLink,
  MessageCircle,
} from 'lucide-react';
import { APP_CONFIG } from '../data/config';
import { getProductImageUrl } from '../data/driveImages';

interface ProductDetailPageProps {
  slug: string;
  onNavigate: (path: string) => void;
  onOpenTutorial: (productName?: string) => void;
  onPlayVideo: (video: VideoItem) => void;
}

export function ProductDetailPage({
  slug,
  onNavigate,
  onOpenTutorial,
  onPlayVideo,
}: ProductDetailPageProps) {
  const [imageError, setImageError] = useState(false);

  const product = PRODUCTS.find((p) => p.slug === slug) || PRODUCTS[0];
  const resolvedImageUrl = getProductImageUrl(product.slug, product.imageUrl);

  const relatedProducts = PRODUCTS.filter(
    (p) => p.categorySlug === product.categorySlug && p.slug !== product.slug
  ).slice(0, 4);

  // Check if product has an associated video
  const videoId = product.videoUrl
    ? product.videoUrl.includes('v=')
      ? product.videoUrl.split('v=')[1]?.split('&')[0]
      : product.videoUrl.split('/').pop()?.split('?')[0]
    : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      {/* Breadcrumb Navigation */}
      <nav className="flex items-center gap-2 text-xs text-slate-500">
        <button onClick={() => onNavigate('/')} className="hover:text-emerald-700 transition">
          Inicio
        </button>
        <span>/</span>
        <button onClick={() => onNavigate('/productos')} className="hover:text-emerald-700 transition">
          Productos
        </button>
        <span>/</span>
        <button
          onClick={() => onNavigate(`/productos?cat=${product.categorySlug}`)}
          className="hover:text-emerald-700 transition"
        >
          {product.category}
        </button>
        <span>/</span>
        <span className="text-slate-900 font-semibold truncate max-w-xs">{product.name}</span>
      </nav>

      {/* Main Product Dossier Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Column: Image & Media */}
        <div className="lg:col-span-5 space-y-6">
          <div className="relative aspect-square w-full bg-gradient-to-br from-slate-50 to-emerald-50/50 rounded-3xl border border-slate-200 p-8 flex items-center justify-center overflow-hidden shadow-sm">
            {!imageError && resolvedImageUrl ? (
              <img
                src={resolvedImageUrl}
                alt={product.name}
                referrerPolicy="no-referrer"
                onError={() => {
                  if (resolvedImageUrl !== product.imageUrl && product.imageUrl) {
                    (document.getElementById(`detail-img-${product.id}`) as HTMLImageElement)?.setAttribute('src', product.imageUrl);
                  } else {
                    setImageError(true);
                  }
                }}
                id={`detail-img-${product.id}`}
                className="w-full h-full object-contain hover:scale-105 transition-transform duration-500"
              />
            ) : (
              <div className="flex flex-col items-center justify-center text-center p-8">
                <div className="w-20 h-20 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-700 mb-3 shadow-inner">
                  <Sparkles className="w-10 h-10" />
                </div>
                <h3 className="text-base font-bold text-slate-800">{product.name}</h3>
                <span className="text-xs text-emerald-700 font-semibold mt-1">
                  {product.rawMaterial}
                </span>
              </div>
            )}

            {product.tag && (
              <span className="absolute top-4 left-4 px-3 py-1 bg-amber-400 text-amber-950 font-bold text-xs uppercase tracking-wider rounded-full shadow">
                {product.tag}
              </span>
            )}
          </div>

          {/* Video Demonstration preview if available */}
          {videoId && (
            <div className="bg-slate-900 rounded-2xl p-5 text-white space-y-3 shadow-md">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                  <Play className="w-3.5 h-3.5 fill-emerald-400" />
                  Video Demostración Oficial
                </span>
                <span className="text-[11px] text-slate-400">YouTube</span>
              </div>
              
              <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-black">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0`}
                  title={`Video ${product.name}`}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          )}

          {/* Authentic Guarantee Box */}
          <div className="bg-emerald-50/80 border border-emerald-200 rounded-2xl p-4 space-y-2 text-xs text-emerald-950">
            <div className="flex items-center gap-2 font-bold text-emerald-900">
              <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>Garantía de Calidad y Registro Oficial</span>
            </div>
            <p className="text-emerald-800 leading-relaxed">
              Para garantizar frescura y acceder a precios de socio (30% al 60% de descuento), tu compra se realiza directamente en la <strong>Oficina Virtual HGW</strong> con el código de patrocinador <strong>{APP_CONFIG.sponsorCode}</strong>.
            </p>
          </div>
        </div>

        {/* Right Column: Information & Specs */}
        <div className="lg:col-span-7 space-y-6">
          {/* Header Info */}
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 flex items-center gap-1">
                <Tag className="w-3 h-3" />
                {product.category}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
                Principio Activo: <strong>{product.rawMaterial}</strong>
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 font-display">
              {product.name}
            </h1>

            <p className="text-xs sm:text-sm text-slate-500 mt-2 leading-relaxed">
              {product.shortDescription}
            </p>
          </div>

          {/* Pricing & Business Volume Card */}
          <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-xl space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pb-4 border-b border-slate-800">
              <div>
                <span className="text-[11px] text-slate-400 uppercase tracking-wider block">
                  Precio Público:
                </span>
                <span className="text-lg font-bold text-slate-200">
                  ${product.publicPrice.toFixed(2)} USD
                </span>
              </div>

              <div>
                <span className="text-[11px] text-emerald-400 uppercase tracking-wider block font-bold">
                  Precio Socio (30%-60%):
                </span>
                <span className="text-2xl font-black text-emerald-400 font-display">
                  ${product.memberPrice.toFixed(2)} USD
                </span>
              </div>

              <div>
                <span className="text-[11px] text-amber-400 uppercase tracking-wider block font-bold">
                  Puntaje BV:
                </span>
                <span className="text-xl font-bold font-mono text-amber-300">
                  {product.bv.toFixed(2)} BV
                </span>
              </div>
            </div>

            {/* Primary Action Button */}
            <div className="space-y-2 pt-1">
              <button
                onClick={() => onOpenTutorial(product.name)}
                className="w-full py-4 px-6 bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-400 hover:from-emerald-400 hover:to-teal-300 text-slate-950 font-black text-base rounded-xl shadow-lg hover:shadow-xl transition transform active:scale-95 text-center flex items-center justify-center gap-2"
              >
                <span>CÓMO COMPRAR ESTE PRODUCTO</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <p className="text-center text-[11px] text-slate-400">
                Al hacer clic, verás el tutorial de 2 minutos para crear tu cuenta y acceder a tu Oficina Virtual.
              </p>
            </div>
          </div>

          {/* Description */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-3">
            <h3 className="font-bold text-base text-slate-900 font-display">
              Descripción Detallada
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {product.fullDescription}
            </p>
          </div>

          {/* Advantages & Benefits Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Ventajas */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200 space-y-3">
              <h4 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-600" />
                <span>Ventajas Principales</span>
              </h4>
              <ul className="space-y-2 text-xs text-slate-600">
                {product.advantages.map((adv, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{adv}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Beneficios */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200 space-y-3">
              <h4 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Beneficios de Bienestar</span>
              </h4>
              <ul className="space-y-2 text-xs text-slate-600">
                {product.benefits.map((ben, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 shrink-0 mt-0.5" />
                    <span>{ben}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Ingredients & Use Instructions */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-4">
            <div>
              <h4 className="font-bold text-sm text-slate-900 mb-2">Ingredientes y Componentes:</h4>
              <div className="flex flex-wrap gap-1.5">
                {product.ingredients.map((ing, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 bg-slate-100 text-slate-700 rounded-lg text-xs font-medium"
                  >
                    {ing}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100">
              <h4 className="font-bold text-sm text-slate-900 mb-1">Modo de Uso Sugerido:</h4>
              <p className="text-xs text-slate-600 leading-relaxed">{product.howToUse}</p>
            </div>

            {product.precautions && (
              <div className="pt-3 border-t border-slate-100 flex items-start gap-2 text-xs text-amber-800 bg-amber-50/70 p-3 rounded-xl">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
                <div>
                  <strong className="block font-semibold">Precauciones:</strong>
                  <span>{product.precautions}</span>
                </div>
              </div>
            )}

            {/* Presentation and Shelf Life */}
            <div className="grid grid-cols-2 gap-4 pt-3 border-t border-slate-100 text-xs text-slate-500">
              <div className="flex items-center gap-2">
                <Package className="w-4 h-4 text-slate-400" />
                <span>Presentación: <strong>{product.presentation}</strong></span>
              </div>
              {product.shelfLife && (
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-slate-400" />
                  <span>Vida Útil: <strong>{product.shelfLife}</strong></span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <div className="pt-12 border-t border-slate-200 space-y-6">
          <h3 className="text-xl font-bold text-slate-900 font-display">
            Otros Productos en la Categoría "{product.category}"
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onNavigate={onNavigate}
                onOpenTutorial={onOpenTutorial}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
