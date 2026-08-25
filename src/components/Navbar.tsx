import React, { useState } from 'react';
import {
  Menu,
  X,
  Sparkles,
  ShoppingBag,
  Video,
  Award,
  HelpCircle,
  Phone,
  Layers,
  BookOpen,
  Info,
  ChevronDown,
  ShieldCheck,
  UserCheck,
  Globe,
  ExternalLink,
  MessageCircle,
} from 'lucide-react';
import { APP_CONFIG } from '../data/config';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  onOpenTutorial: (productName?: string) => void;
}

export function Navbar({ currentPath, onNavigate, onOpenTutorial }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const navLinks = [
    { name: 'Inicio', path: '/' },
    { name: 'Productos', path: '/productos' },
    { name: 'Categorías', path: '/categorias' },
    { name: 'Cómo Comprar', path: '/como-comprar' },
    { name: 'Videos Educativos', path: '/videos' },
    { name: 'Bonos y Plan', path: '/bonos' },
    { name: 'Sistema', path: '/sistema' },
  ];

  const moreLinks = [
    { name: 'Sobre HGW Corporativo', path: '/sobre-hgw', icon: Info },
    { name: 'Ciencia e Ingredientes', path: '/ciencia', icon: BookOpen },
    { name: 'Registro de Afiliados', path: '/registro', icon: UserCheck },
    { name: 'Preguntas Frecuentes', path: '/preguntas-frecuentes', icon: HelpCircle },
    { name: 'Contacto y Asesoría', path: '/contacto', icon: Phone },
  ];

  const handleLinkClick = (path: string) => {
    onNavigate(path);
    setIsMobileMenuOpen(false);
    setIsDropdownOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      {/* Top Notification / Sponsor Info Bar */}
      <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-900 text-emerald-100 text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-300"></span>
            </span>
            <span className="font-medium">
              Plataforma Educativa e Informativa • <strong>HGW Latinoamérica e Hispanoamérica</strong>
            </span>
          </div>

          <div className="flex items-center gap-4 text-[11px]">
            <div className="hidden sm:flex items-center gap-1.5 bg-emerald-950/60 px-2.5 py-0.5 rounded-full border border-emerald-500/30">
              <UserCheck className="w-3.5 h-3.5 text-emerald-300" />
              <span>Patrocinador: <strong>{APP_CONFIG.sponsorName}</strong> ({APP_CONFIG.sponsorCode})</span>
            </div>

            <a
              href={APP_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-emerald-200 hover:text-white transition font-medium"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
              <span>WhatsApp: +507 6778-8375</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          {/* Brand Logo */}
          <div
            onClick={() => handleLinkClick('/')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-800 flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform duration-300">
              <Sparkles className="w-5 h-5 text-emerald-200" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-black text-xl tracking-tight text-slate-900 font-display">
                  HGW
                </span>
                <span className="px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 rounded">
                  Latam
                </span>
              </div>
              <p className="text-[11px] font-medium text-slate-500 hidden sm:block -mt-0.5">
                Health Green World • Bienestar y Ganancia Mutua
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            {navLinks.map((link) => {
              const isActive = currentPath === link.path || (link.path !== '/' && currentPath.startsWith(link.path));
              return (
                <button
                  key={link.path}
                  onClick={() => handleLinkClick(link.path)}
                  className={`px-3 py-2 rounded-xl text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-emerald-50 text-emerald-800 shadow-xs'
                      : 'text-slate-600 hover:text-emerald-700 hover:bg-slate-50'
                  }`}
                >
                  {link.name}
                </button>
              );
            })}

            {/* "Más" Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center gap-1 px-3 py-2 rounded-xl text-sm font-semibold text-slate-600 hover:text-emerald-700 hover:bg-slate-50 transition-colors"
              >
                <span>Más Secciones</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {isDropdownOpen && (
                <div
                  onMouseLeave={() => setIsDropdownOpen(false)}
                  className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 z-50 animate-fade-in"
                >
                  {moreLinks.map((item) => (
                    <button
                      key={item.path}
                      onClick={() => handleLinkClick(item.path)}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-xs sm:text-sm font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-800 transition text-left"
                    >
                      <item.icon className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{item.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* CTA Actions */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={() => onOpenTutorial()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800 text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition transform active:scale-95"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Cómo Comprar / Registrarse</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => onOpenTutorial()}
              className="p-2 rounded-xl bg-emerald-600 text-white text-xs font-bold sm:hidden"
              title="Cómo comprar"
            >
              Comprar
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2.5 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition"
              aria-label="Abrir menú"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 shadow-xl px-4 pt-3 pb-6 space-y-2 animate-fade-in max-h-[85vh] overflow-y-auto">
          {/* Sponsor Tag */}
          <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl mb-3 flex items-center justify-between text-xs text-emerald-900">
            <span>Sponsor: <strong>{APP_CONFIG.sponsorName}</strong></span>
            <span className="font-mono font-bold bg-emerald-800 text-white px-2 py-0.5 rounded text-[11px]">
              {APP_CONFIG.sponsorCode}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-1">
            {navLinks.map((link) => {
              const isActive = currentPath === link.path;
              return (
                <button
                  key={link.path}
                  onClick={() => handleLinkClick(link.path)}
                  className={`w-full flex items-center justify-between p-3 rounded-xl text-sm font-semibold text-left transition ${
                    isActive ? 'bg-emerald-600 text-white' : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span>{link.name}</span>
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t border-slate-100">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-3 mb-2 block">
              Más Información y Guías
            </span>
            <div className="grid grid-cols-1 gap-1">
              {moreLinks.map((item) => (
                <button
                  key={item.path}
                  onClick={() => handleLinkClick(item.path)}
                  className="w-full flex items-center gap-3 p-3 rounded-xl text-sm font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-800 text-left transition"
                >
                  <item.icon className="w-4 h-4 text-emerald-600" />
                  <span>{item.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="pt-4 space-y-2">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenTutorial();
              }}
              className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow text-center flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Ver Tutorial de Compra y Registro</span>
            </button>

            <a
              href={APP_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-4 rounded-xl border border-emerald-300 text-emerald-800 font-bold text-sm text-center flex items-center justify-center gap-2 hover:bg-emerald-50"
            >
              <MessageCircle className="w-4 h-4 text-emerald-600" />
              <span>Consultar por WhatsApp (+507 6778-8375)</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
