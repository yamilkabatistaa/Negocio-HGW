import React, { useState, useMemo } from 'react';
import { Product } from '../types';
import { PRODUCTS, CATEGORIES, RAW_MATERIALS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { Search, Filter, SlidersHorizontal, Sparkles, X } from 'lucide-react';

interface ProductsPageProps {
  onNavigate: (path: string) => void;
  onOpenTutorial: (productName?: string) => void;
  initialCategory?: string;
}

export function ProductsPage({ onNavigate, onOpenTutorial, initialCategory }: ProductsPageProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory || 'todos');
  const [selectedRawMaterial, setSelectedRawMaterial] = useState<string>('todos');
  const [sortBy, setSortBy] = useState<string>('destacados');

  // Filtered and sorted products
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      // Search match
      const query = searchTerm.toLowerCase().trim();
      const matchesSearch =
        !query ||
        p.name.toLowerCase().includes(query) ||
        p.shortDescription.toLowerCase().includes(query) ||
        p.rawMaterial.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        p.ingredients.some((ing) => ing.toLowerCase().includes(query));

      // Category match
      const matchesCategory =
        selectedCategory === 'todos' ||
        p.categorySlug === selectedCategory ||
        p.category.toLowerCase().includes(selectedCategory.toLowerCase());

      // Raw material match
      const matchesRaw =
        selectedRawMaterial === 'todos' ||
        p.rawMaterial.toLowerCase().includes(selectedRawMaterial.toLowerCase());

      return matchesSearch && matchesCategory && matchesRaw;
    }).sort((a, b) => {
      if (sortBy === 'destacados') return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      if (sortBy === 'precio-menor') return a.publicPrice - b.publicPrice;
      if (sortBy === 'precio-mayor') return b.publicPrice - a.publicPrice;
      if (sortBy === 'bv-mayor') return b.bv - a.bv;
      if (sortBy === 'nombre') return a.name.localeCompare(b.name);
      return 0;
    });
  }, [searchTerm, selectedCategory, selectedRawMaterial, sortBy]);

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('todos');
    setSelectedRawMaterial('todos');
    setSortBy('destacados');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Page Header */}
      <div className="border-b border-slate-200 pb-6 space-y-2">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
            Catálogo Oficial HGW
          </span>
          <span className="text-xs text-slate-400">•</span>
          <span className="text-xs text-slate-500 font-medium">
            48 Productos Certificados
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 font-display">
          Catálogo Digital de Productos de Bienestar
        </h1>

        <p className="text-xs sm:text-sm text-slate-600 max-w-3xl leading-relaxed">
          Explora la gama completa de alimentos funcionales, tés botánicos, cafés saludables, suplementos y artículos terapéuticos de turmalina. Haz clic en <strong>"CÓMO COMPRAR"</strong> en cualquier producto para aprender a registrarte y adquirirlo con hasta un <strong>60% de descuento</strong>.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Search Box */}
          <div className="md:col-span-6 relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar por producto, ingrediente o beneficio..."
              className="w-full pl-10 pr-9 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Raw Material Select */}
          <div className="md:col-span-3">
            <select
              value={selectedRawMaterial}
              onChange={(e) => setSelectedRawMaterial(e.target.value)}
              aria-label="Filtrar por principio activo"
              className="w-full py-2.5 px-3 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-700 font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="todos">Todos los Principios Activos</option>
              {RAW_MATERIALS.map((mat) => (
                <option key={mat} value={mat}>
                  {mat}
                </option>
              ))}
            </select>
          </div>

          {/* Sorting Select */}
          <div className="md:col-span-3">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Ordenar productos"
              className="w-full py-2.5 px-3 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-700 font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="destacados">Ordenar: Destacados Primero</option>
              <option value="precio-menor">Precio: Menor a Mayor</option>
              <option value="precio-mayor">Precio: Mayor a Menor</option>
              <option value="bv-mayor">Volumen: Mayor Puntaje BV</option>
              <option value="nombre">Nombre: Alfabético A-Z</option>
            </select>
          </div>
        </div>

        {/* Category Filter Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 pt-1 scrollbar-thin">
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id || selectedCategory === cat.slug;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition ${
                  isSelected
                    ? 'bg-emerald-800 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between text-xs text-slate-500">
        <span>
          Mostrando <strong>{filteredProducts.length}</strong> productos
        </span>
        {(searchTerm || selectedCategory !== 'todos' || selectedRawMaterial !== 'todos') && (
          <button
            onClick={resetFilters}
            className="text-emerald-700 hover:text-emerald-900 font-semibold underline flex items-center gap-1"
          >
            <X className="w-3.5 h-3.5" />
            <span>Restablecer Filtros</span>
          </button>
        )}
      </div>

      {/* Products Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((prod) => (
            <ProductCard
              key={prod.id}
              product={prod}
              onNavigate={onNavigate}
              onOpenTutorial={onOpenTutorial}
            />
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="bg-slate-50 rounded-2xl p-12 text-center border border-dashed border-slate-300 space-y-4 max-w-lg mx-auto">
          <div className="w-14 h-14 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center mx-auto">
            <Search className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-slate-800">
            No se encontraron productos con los criterios seleccionados
          </h3>
          <p className="text-xs text-slate-500">
            Intenta buscar con otros términos o limpia los filtros para ver todo el catálogo disponible.
          </p>
          <button
            onClick={resetFilters}
            className="px-5 py-2.5 bg-emerald-700 text-white font-bold rounded-xl text-xs shadow hover:bg-emerald-800 transition"
          >
            Ver Todos los Productos
          </button>
        </div>
      )}
    </div>
  );
}
