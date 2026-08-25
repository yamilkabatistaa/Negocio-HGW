import { useEffect } from 'react';

interface SeoProps {
  title?: string;
  description?: string;
  canonicalPath?: string;
}

export function SeoHead({
  title = 'HGW Latinoamérica e Hispanoamérica | Catálogo de Productos y Sistema Educativo',
  description = 'Descubre los productos de bienestar de Health Green World (HGW) con Arándanos de Canadá, Ganoderma Lucidum y Turmalina. Aprende cómo comprar con 30% a 60% de descuento y conoce el Plan de Ganancia Mutua.',
  canonicalPath = '/',
}: SeoProps) {
  useEffect(() => {
    // Update document title
    const fullTitle = title.includes('HGW') ? title : `${title} | HGW Latinoamérica`;
    document.title = fullTitle;

    // Update meta description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', description);

    // Update Open Graph tags
    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', fullTitle);

    let ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', description);

    // Update canonical link
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', window.location.origin + canonicalPath);
  }, [title, description, canonicalPath]);

  return null;
}
