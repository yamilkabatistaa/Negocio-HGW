import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { RegistrationModal } from './components/RegistrationModal';
import { VideoPlayerModal } from './components/VideoPlayerModal';
import { SeoHead } from './components/SeoHead';
import { VideoItem } from './types';

// Page components
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CategoriesPage } from './pages/CategoriesPage';
import { HowToBuyPage } from './pages/HowToBuyPage';
import { RegistrationPage } from './pages/RegistrationPage';
import { VideosPage } from './pages/VideosPage';
import { BonusesPage } from './pages/BonusesPage';
import { SystemPage } from './pages/SystemPage';
import { AboutPage } from './pages/AboutPage';
import { SciencePage } from './pages/SciencePage';
import { FaqPage } from './pages/FaqPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';

// Helper to extract clean route path from current window location
function getInitialRoute(): string {
  if (typeof window === 'undefined') return '/';

  // 1. Check for query parameter redirect (e.g. ?p=/productos or ?path=/productos)
  const urlParams = new URLSearchParams(window.location.search);
  const redirectParam = urlParams.get('p') || urlParams.get('path');
  if (redirectParam) {
    return redirectParam.startsWith('/') ? redirectParam : `/${redirectParam}`;
  }

  // 2. Check for hash route (e.g. #/productos or #productos)
  if (window.location.hash) {
    const rawHash = window.location.hash.replace(/^#\/?/, '/');
    if (rawHash && rawHash !== '/') {
      return rawHash.startsWith('/') ? rawHash : `/${rawHash}`;
    }
  }

  // 3. Standard pathname
  const pathname = window.location.pathname;
  if (pathname && pathname !== '' && pathname !== '/index.html') {
    return pathname;
  }

  // 4. Session recovery fallback if available
  try {
    const saved = sessionStorage.getItem('hgw_active_route');
    if (saved && saved !== '/' && saved !== '/index.html') {
      return saved;
    }
  } catch {
    // Ignore storage restrictions
  }

  return '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(getInitialRoute);
  const [tutorialModalOpen, setTutorialModalOpen] = useState<boolean>(false);
  const [selectedProductName, setSelectedProductName] = useState<string | undefined>(undefined);
  const [playingVideo, setPlayingVideo] = useState<VideoItem | null>(null);

  // Sync state with browser navigation history & hash changes
  useEffect(() => {
    const handleLocationChange = () => {
      const route = getInitialRoute();
      setCurrentPath(route);
    };

    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);
    
    // Also save current path to session storage
    try {
      if (currentPath && currentPath !== '/index.html') {
        sessionStorage.setItem('hgw_active_route', currentPath);
      }
    } catch {
      // Ignore storage restrictions
    }

    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, [currentPath]);

  const navigate = (path: string) => {
    const cleanPath = path.startsWith('/') ? path : `/${path}`;
    if (cleanPath !== currentPath) {
      try {
        window.history.pushState({}, '', cleanPath);
        sessionStorage.setItem('hgw_active_route', cleanPath);
      } catch {
        // Fallback for strict iframe environments
        window.location.hash = cleanPath;
      }
      setCurrentPath(cleanPath);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenTutorial = (productName?: string) => {
    setSelectedProductName(productName);
    setTutorialModalOpen(true);
  };

  const handleCloseTutorial = () => {
    setTutorialModalOpen(false);
    setSelectedProductName(undefined);
  };

  const handlePlayVideo = (video: VideoItem) => {
    setPlayingVideo(video);
  };

  const handleCloseVideo = () => {
    setPlayingVideo(null);
  };

  // Route Dispatcher
  const renderCurrentPage = () => {
    // 1. Home
    if (currentPath === '/' || currentPath === '') {
      return (
        <>
          <SeoHead
            title="HGW Latinoamérica e Hispanoamérica | Catálogo de Productos y Sistema Educativo"
            description="Plataforma de orientación educativa y catálogo de productos Health Green World (HGW) con Arándanos de Canadá, Ganoderma Lucidum y Turmalina. Aprende cómo comprar con hasta 60% de descuento."
            canonicalPath="/"
          />
          <HomePage
            onNavigate={navigate}
            onOpenTutorial={handleOpenTutorial}
            onPlayVideo={handlePlayVideo}
          />
        </>
      );
    }

    // 2. Product Detail: /productos/:slug
    if (currentPath.startsWith('/productos/')) {
      const slug = currentPath.replace('/productos/', '').split('?')[0];
      return (
        <>
          <SeoHead
            title={`Ficha Técnica | HGW Latinoamérica`}
            description="Revisa ingredientes, beneficios para la salud, modo de uso, precio público y precio socio con descuento."
            canonicalPath={currentPath}
          />
          <ProductDetailPage
            slug={slug}
            onNavigate={navigate}
            onOpenTutorial={handleOpenTutorial}
            onPlayVideo={handlePlayVideo}
          />
        </>
      );
    }

    // 3. Products Catalog: /productos
    if (currentPath === '/productos') {
      const urlParams = new URLSearchParams(window.location.search);
      const catParam = urlParams.get('cat') || undefined;

      return (
        <>
          <SeoHead
            title="Catálogo Completo de Productos de Nutrición y Bienestar | HGW Latinoamérica"
            description="Explora 48 productos certificados: Café con Arándanos, Termo Waterson de Turmalina, Ganoderma Lucidum, Colágeno y más. Descubre cómo comprar con 30% a 60% de descuento."
            canonicalPath="/productos"
          />
          <ProductsPage
            onNavigate={navigate}
            onOpenTutorial={handleOpenTutorial}
            initialCategory={catParam}
          />
        </>
      );
    }

    // 4. Categories: /categorias
    if (currentPath === '/categorias') {
      return (
        <>
          <SeoHead
            title="Líneas y Categorías de Productos | HGW Latinoamérica"
            description="Nutrición celular, cafés funcionales, tés botánicos, cosmética regenerativa y artículos terapéuticos de turmalina."
            canonicalPath="/categorias"
          />
          <CategoriesPage onNavigate={navigate} />
        </>
      );
    }

    // 5. How to buy: /como-comprar
    if (currentPath === '/como-comprar') {
      return (
        <>
          <SeoHead
            title="Paso a Paso: Cómo Comprar en HGW | Guía Oficial y Video Tutorial"
            description="Aprende cómo registrarte de forma segura con sponsor oficial Yamilka507, acceder a la Oficina Virtual HGW y recibir tus productos a domicilio por Servientrega o retiro en oficina."
            canonicalPath="/como-comprar"
          />
          <HowToBuyPage onNavigate={navigate} onOpenTutorial={handleOpenTutorial} />
        </>
      );
    }

    // 6. Registration: /registro
    if (currentPath === '/registro') {
      return (
        <>
          <SeoHead
            title="Registro Oficial de Distribuidores y Clientes | HGW Latinoamérica"
            description="Crea tu cuenta oficial en Health Green World con código de patrocinador Yamilka507 y accede a las membresías Prejunior, Junior, Senior y Master."
            canonicalPath="/registro"
          />
          <RegistrationPage onNavigate={navigate} onOpenTutorial={handleOpenTutorial} />
        </>
      );
    }

    // 7. Videos: /videos
    if (currentPath === '/videos') {
      return (
        <>
          <SeoHead
            title="Centro de Videos Educativos y Academia Digital | HGW Latinoamérica"
            description="Tutoriales del sistema, manejo del Backoffice, cálculo matemático de los 8 bonos y capacitaciones de productos HGW."
            canonicalPath="/videos"
          />
          <VideosPage onPlayVideo={handlePlayVideo} />
        </>
      );
    }

    // 8. Bonuses & Compensation Plan: /bonos
    if (currentPath === '/bonos') {
      return (
        <>
          <SeoHead
            title="Los 8 Bonos del Plan de Ganancia Mutua y Membresías | HGW Latinoamérica"
            description="Conoce el Plan de Ganancia Mutua de HGW: Venta Directa (30%-60%), Inicio Rápido, Bono de Desarrollo, Bono de Equipo (50/50), Recompras, Bono Élite y Carrera de Rangos."
            canonicalPath="/bonos"
          />
          <BonusesPage onNavigate={navigate} onOpenTutorial={handleOpenTutorial} />
        </>
      );
    }

    // 9. System & Backoffice: /sistema
    if (currentPath === '/sistema') {
      return (
        <>
          <SeoHead
            title="Sistema Operativo, Oficina Virtual y Academia HGW | HGW Latinoamérica"
            description="Guía completa para el manejo del Backoffice HGW, validación de documentos fiscales y acceso a la Academia Digital Online."
            canonicalPath="/sistema"
          />
          <SystemPage onPlayVideo={handlePlayVideo} onNavigate={navigate} />
        </>
      );
    }

    // 10. About HGW: /sobre-hgw
    if (currentPath === '/sobre-hgw') {
      return (
        <>
          <SeoHead
            title="Sobre Health Green World (HGW) | Dra. Deming Li, Peter Li y Certificaciones"
            description="Conoce la trayectoria de más de 31 años de Green World Group en más de 69 países, liderazgo científico, membresía en Asociaciones de Venta Directa y sellos de calidad."
            canonicalPath="/sobre-hgw"
          />
          <AboutPage onNavigate={navigate} onOpenTutorial={handleOpenTutorial} />
        </>
      );
    }

    // 11. Science & R&D: /ciencia
    if (currentPath === '/ciencia') {
      return (
        <>
          <SeoHead
            title="La Ciencia de los Arándanos, Turmalina y Ganoderma | HGW Latinoamérica"
            description="Dossier científico con investigaciones clínicas, mecanismos de acción, perfiles nutricionales y bibliografía médica sobre los principios activos de HGW."
            canonicalPath="/ciencia"
          />
          <SciencePage onNavigate={navigate} />
        </>
      );
    }

    // 12. FAQs: /preguntas-frecuentes
    if (currentPath === '/preguntas-frecuentes') {
      return (
        <>
          <SeoHead
            title="Preguntas Frecuentes (FAQ) | HGW Latinoamérica"
            description="Respuestas claras sobre el proceso de compra sin intermediarios, registro oficial, envíos por Servientrega, membresías y bonos de HGW."
            canonicalPath="/preguntas-frecuentes"
          />
          <FaqPage onNavigate={navigate} onOpenTutorial={handleOpenTutorial} />
        </>
      );
    }

    // 13. Contact: /contacto
    if (currentPath === '/contacto') {
      return (
        <>
          <SeoHead
            title="Contacto y Asesoría Personalizada | Yamilka Batista HGW Panamá"
            description="Comunícate por WhatsApp con Yamilka Batista (Código Yamilka507) para recibir asesoría sobre productos, envíos o afiliación como distribuidor independiente."
            canonicalPath="/contacto"
          />
          <ContactPage />
        </>
      );
    }

    // 14. 404 Not Found
    return (
      <>
        <SeoHead title="Página No Encontrada | HGW Latinoamérica" />
        <NotFoundPage onNavigate={navigate} />
      </>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans selection:bg-emerald-200 selection:text-emerald-950">
      {/* Navigation Header */}
      <Navbar
        currentPath={currentPath}
        onNavigate={navigate}
        onOpenTutorial={handleOpenTutorial}
      />

      {/* Main Page Body */}
      <main className="flex-1">
        {renderCurrentPage()}
      </main>

      {/* Global Footer */}
      <Footer
        onNavigate={navigate}
        onOpenTutorial={() => handleOpenTutorial()}
      />

      {/* Modal: Official Registration & Purchase Tutorial */}
      <RegistrationModal
        isOpen={tutorialModalOpen}
        onClose={handleCloseTutorial}
        productName={selectedProductName}
      />

      {/* Modal: Video Player */}
      <VideoPlayerModal
        video={playingVideo}
        onClose={handleCloseVideo}
      />
    </div>
  );
}
