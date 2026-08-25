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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto animate-fade-in">
      <div className="relative w-full max-w-4xl bg-slate-900 text-white rounded-2xl shadow-2xl overflow-hidden border border-slate-800 my-8">
        {/* Header */}
        <div className="flex items-center justify-between p-4 bg-slate-950/90 border-b border-slate-800">
          <div className="flex items-center gap-2 max-w-[80%]">
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-900/80 text-emerald-300 text-xs font-bold uppercase tracking-wider">
              {video.category}
            </span>
            <h3 className="font-bold text-sm sm:text-base text-slate-100 truncate">
              {video.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-full transition"
            aria-label="Cerrar video"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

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
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
              <p className="text-slate-300 mb-4">El enlace del video está disponible directamente en YouTube:</p>
              <a
                href={video.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl flex items-center gap-2"
              >
                <span>Ver en YouTube</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          )}
        </div>

        {/* Video Description Footer */}
        <div className="p-5 bg-slate-900 border-t border-slate-800 space-y-2">
          <h4 className="font-bold text-base text-white">{video.title}</h4>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {video.description}
          </p>
          <div className="pt-2 flex items-center justify-between">
            <span className="text-xs text-emerald-400">
              Material Educativo Autorizado • HGW Latinoamérica
            </span>
            <a
              href={video.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-slate-400 hover:text-slate-200 flex items-center gap-1"
            >
              <span>Abrir en ventana externa</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
