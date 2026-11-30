import React, { useEffect } from 'react';
import { useSports } from '../../context/useSports';
import { SafeImage } from '../common/SafeImage';
import { X, ExternalLink } from 'lucide-react';

export const NewsModal: React.FC = () => {
  const { selectedNews, setSelectedNews } = useSports();

  useEffect(() => {
    if (!selectedNews) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedNews(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedNews, setSelectedNews]);

  if (!selectedNews) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn"
      onClick={() => setSelectedNews(null)}
      role="dialog"
      aria-modal="true"
      aria-label={selectedNews.title}
    >
      <div
        className="relative w-full max-w-2xl bg-arena-900 border border-white/[0.12] rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-56 sm:h-68 bg-arena-950 overflow-hidden flex-shrink-0">
          <SafeImage
            src={selectedNews.imageUrl}
            alt={selectedNews.title}
            variant="banner"
            fallbackText={selectedNews.sport.toUpperCase()}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-arena-900 via-arena-900/55 to-transparent" />

          <button
            type="button"
            onClick={() => setSelectedNews(null)}
            className="absolute top-4 right-4 z-10 p-2 rounded-lg bg-arena-950/90 hover:bg-white text-arena-200 hover:text-zinc-950 border border-white/[0.1] transition-colors"
            aria-label="Close article"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="absolute bottom-5 left-5 right-5 space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold uppercase bg-white text-zinc-950">
                {selectedNews.sport === 'racing' ? 'Racing' : selectedNews.sport}
              </span>
              <span className="text-xs text-arena-300 font-mono tabular-nums">
                {selectedNews.publishedAt}
              </span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-white font-display leading-tight">
              {selectedNews.title}
            </h2>
          </div>
        </div>

        <div className="p-5 sm:p-6 overflow-y-auto space-y-5">
          <div className="flex items-center justify-between gap-3 p-3 rounded-lg bg-arena-950 border border-white/[0.07]">
            <div>
              <h4 className="text-xs font-semibold text-white">{selectedNews.author}</h4>
              <p className="text-[11px] text-arena-400">{selectedNews.authorRole}</p>
            </div>
            {selectedNews.externalUrl && (
              <a
                href={selectedNews.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-zinc-200 text-zinc-950 text-xs font-semibold transition-colors flex-shrink-0"
              >
                <span>Read Full Report</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>

          <div className="text-sm text-arena-200 leading-relaxed space-y-3">
            <p className="font-medium text-white border-l-2 border-white/40 pl-3 py-0.5">
              {selectedNews.summary}
            </p>
            {selectedNews.content && selectedNews.content !== selectedNews.summary && (
              <p className="text-arena-300">{selectedNews.content}</p>
            )}
          </div>

          {selectedNews.tags.length > 0 && (
            <div className="pt-3 border-t border-white/[0.07] flex flex-wrap gap-1.5">
              {selectedNews.tags.map((tag, i) => (
                <span
                  key={i}
                  className="px-2 py-0.5 rounded text-[11px] font-mono bg-arena-950 text-arena-400 border border-white/[0.07]"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
