import React, { useState } from 'react';
import { VideoItem } from '../types';
import { Play, ExternalLink, Clock, Tag } from 'lucide-react';

interface VideoCardProps {
  key?: React.Key;
  video: VideoItem;
  onPlay: (video: VideoItem) => void;
}

export function VideoCard({ video, onPlay }: VideoCardProps) {
  const [thumbError, setThumbError] = useState(false);
  
  // Extract clean youtube ID if not explicit
  const youtubeId = video.youtubeId || (video.youtubeUrl.includes('v=') ? video.youtubeUrl.split('v=')[1]?.split('&')[0] : video.youtubeUrl.split('/').pop()?.split('?')[0]);
  const thumbnailUrl = youtubeId ? `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg` : '';

  const getCategoryLabel = (cat: string) => {
    switch (cat) {
      case 'sistema': return 'Tutorial del Sistema';
      case 'bonos': return 'Plan de Compensación y Bonos';
      case 'productos': return 'Capacitación de Producto';
      default: return 'Video Educativo';
    }
  };

  return (
    <div
      id={`video-card-${video.id}`}
      className="group flex flex-col bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden hover:border-emerald-500/50"
    >
      {/* Thumbnail / Video Preview */}
      <div
        onClick={() => onPlay(video)}
        className="relative aspect-video w-full bg-slate-900 cursor-pointer overflow-hidden flex items-center justify-center"
      >
        {!thumbError && thumbnailUrl ? (
          <img
            src={thumbnailUrl}
            alt={video.title}
            loading="lazy"
            onError={() => setThumbError(true)}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 to-emerald-950 text-white p-4 text-center">
            <span className="text-xs font-bold text-emerald-300 mb-1">{getCategoryLabel(video.category)}</span>
            <span className="text-xs line-clamp-2 text-slate-200">{video.title}</span>
          </div>
        )}

        {/* Play Button Overlay */}
        <div className="absolute inset-0 bg-slate-950/30 group-hover:bg-slate-950/10 transition-colors flex items-center justify-center">
          <div className="w-14 h-14 rounded-full bg-emerald-600/90 group-hover:bg-emerald-500 text-white flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300 pl-1">
            <Play className="w-6 h-6 fill-white" />
          </div>
        </div>

        {/* Duration Badge */}
        {video.duration && (
          <div className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-md bg-slate-950/80 text-white text-[11px] font-mono flex items-center gap-1">
            <Clock className="w-3 h-3 text-slate-300" />
            <span>{video.duration}</span>
          </div>
        )}

        {/* Category Chip */}
        <div className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-slate-900/80 backdrop-blur-sm text-emerald-300 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
          <Tag className="w-2.5 h-2.5" />
          {video.category}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col p-5">
        <h3
          onClick={() => onPlay(video)}
          className="font-bold text-slate-900 text-sm sm:text-base leading-snug hover:text-emerald-700 cursor-pointer transition line-clamp-2 mb-2 font-display"
        >
          {video.title}
        </h3>

        <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed mb-4 flex-1">
          {video.description}
        </p>

        <div className="flex items-center justify-between pt-3 border-t border-slate-100 mt-auto">
          <button
            onClick={() => onPlay(video)}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:text-emerald-900 transition"
          >
            <Play className="w-3.5 h-3.5 fill-emerald-700" />
            <span>Reproducir Video</span>
          </button>

          <a
            href={video.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-slate-700 p-1.5 rounded-lg hover:bg-slate-100 transition"
            title="Abrir en YouTube"
          >
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
