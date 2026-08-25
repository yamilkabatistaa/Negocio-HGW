import React from 'react';
import { VideoItem } from '../types';
import { X, ExternalLink, Tag } from 'lucide-react';

interface VideoPlayerModalProps {
  video: VideoItem | null;
  onClose: () => void;
}

export function VideoPlayerModal({ video, onClose }: VideoPlayerModalProps) {
  if (!video) return null;

  const youtubeId = video.youtubeId || (video.youtubeUrl.includes('v=') ? video.youtubeUrl.split('v=')[1]?.split('&')[0] : video.youtubeUrl.split('/').pop()?.split('?')[0]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-slate-950/85 backdrop-blur-md overflow-y-auto animate-fade-in">
      <div className="relative w-full max-w-4xl bg-slate-900 text-white rounded-2xl shadow-2xl overflow-hidden border border-slate-800 my-auto max-h-[94vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-3 sm:p-4 bg-slate-950/90 border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-2 max-w-[80%]">
            <span className="px-2 sm:px-2.5 py-0.5 rounded-full bg-emerald-900/80 text-emerald-300 text-[10px] sm:text-xs font-bold uppercase tracking-wider">
              {video.category}
            </span>
            <h3 className="font-bold text-xs sm:text-base text-slate-100 truncate">
              {video.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 sm:p-2 text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-full transition active:scale-95"
            aria-label="Cerrar video"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>

        {/* Scrollable Container */}
        <div className="overflow-y-auto flex-1">
          {/* Video Frame */}
          <div className="relative aspect-video w-full bg-black">
            {youtubeId ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
                title={video.title}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-4 sm:p-6 text-center">
                <p className="text-slate-300 mb-3 text-xs sm:text-sm">El enlace del video está disponible directamente en YouTube:</p>
                <a
                  href={video.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 sm:px-6 py-2.5 sm:py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl flex items-center gap-2 text-xs sm:text-sm"
                >
                  <span>Ver en YouTube</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            )}
          </div>

          {/* Video Description Footer */}
          <div className="p-3.5 sm:p-5 bg-slate-900 border-t border-slate-800 space-y-1.5 sm:space-y-2">
            <h4 className="font-bold text-sm sm:text-base text-white">{video.title}</h4>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {video.description}
            </p>
            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span className="text-[11px] sm:text-xs text-emerald-400">
                Material Educativo Oficial • HGW Latinoamérica
              </span>
              <a
                href={video.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-slate-400 hover:text-slate-200 flex items-center gap-1"
              >
                <span>Abrir en YouTube</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
