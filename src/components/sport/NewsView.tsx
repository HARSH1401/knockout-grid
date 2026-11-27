import React from 'react';
import { INewsArticle, SportType } from '../../types/sports';
import SpotlightCard from '../reactbits/SpotlightCard';
import { useSports } from '../../context/SportsContext';
import { Clock, Flame, ArrowRight, X, Sparkles, BookOpen } from 'lucide-react';

interface NewsViewProps {
  news: INewsArticle[];
  sport: SportType;
  accentColor: string;
}

export const NewsView: React.FC<NewsViewProps> = ({ news, sport, accentColor }) => {
  const { selectedNews, setSelectedNews } = useSports();

  return (
    <div className="space-y-6">
      {/* Editorial Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
        {news.map((article) => (
          <SpotlightCard
            key={article.id}
            spotlightColor="rgba(255, 255, 255, 0.12)"
            className="flex flex-col justify-between overflow-hidden cursor-pointer hover:scale-[1.01] active:scale-[0.99] transition-all bg-arena-900/80 shadow-xl"
            onClick={() => setSelectedNews(article)}
          >
            <div>
              {/* Image & Badges */}
              <div className="relative aspect-video w-full overflow-hidden rounded-xl mb-4 bg-arena-950">
                <img
                  src={article.imageUrl}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-arena-950 via-transparent to-transparent opacity-80" />

                {article.isBreaking && (
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase bg-rose-500 text-white flex items-center gap-1 shadow-lg animate-pulse">
                    <Flame className="w-3 h-3 fill-white" />
                    BREAKING
                  </div>
                )}
              </div>

              {/* Title & Summary */}
              <h3 className="text-sm sm:text-base font-extrabold text-white font-display leading-snug line-clamp-2 mb-2 hover:text-rose-400 transition-colors">
                {article.title}
              </h3>
              <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed mb-4">
                {article.summary}
              </p>
            </div>

            {/* Author & Meta */}
            <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between text-xs text-slate-400">
              <div className="flex items-center gap-2 min-w-0 pr-2">
                <img
                  src={article.authorAvatar}
                  alt={article.author}
                  className="w-6 h-6 rounded-full object-cover ring-1 ring-white/10 flex-shrink-0"
                />
                <span className="truncate font-semibold text-slate-300">
                  {article.author}
                </span>
              </div>

              <div className="flex items-center gap-1 text-[11px] tabular-nums flex-shrink-0">
                <Clock className="w-3 h-3 text-slate-500" />
                <span>{article.readTime}</span>
              </div>
            </div>
          </SpotlightCard>
        ))}
      </div>

      {/* Full Article Reader Modal */}
      {selectedNews && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-arena-950/85 backdrop-blur-md animate-fadeIn"
          onClick={() => setSelectedNews(null)}
        >
          <div 
            className="relative w-full max-w-3xl bg-arena-900 border border-white/15 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Image Header */}
            <div className="relative h-64 sm:h-80 bg-arena-950 overflow-hidden flex-shrink-0">
              <img
                src={selectedNews.imageUrl}
                alt={selectedNews.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-arena-900 via-arena-900/50 to-transparent" />

              <button
                onClick={() => setSelectedNews(null)}
                className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-arena-950/80 hover:bg-white text-slate-300 hover:text-arena-950 border border-white/10 transition-all active:scale-95 shadow-xl"
                aria-label="Close article"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute bottom-6 left-6 right-6 space-y-2">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-rose-500 text-white shadow-md">
                    {selectedNews.sport}
                  </span>
                  <span className="text-xs text-slate-300 font-medium tabular-nums">
                    {selectedNews.publishedAt} • {selectedNews.readTime}
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-white font-display leading-tight">
                  {selectedNews.title}
                </h2>
              </div>
            </div>

            {/* Article Content */}
            <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
              <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-arena-950/80 border border-white/[0.08]">
                <img
                  src={selectedNews.authorAvatar}
                  alt={selectedNews.author}
                  className="w-10 h-10 rounded-full object-cover ring-1 ring-white/15"
                />
                <div>
                  <h4 className="text-xs font-bold text-white">{selectedNews.author}</h4>
                  <p className="text-[11px] text-slate-400">{selectedNews.authorRole}</p>
                </div>
              </div>

              <div className="text-sm text-slate-200 leading-relaxed space-y-4 font-normal">
                <p className="font-semibold text-base text-white border-l-2 border-rose-500 pl-3.5 py-0.5">
                  {selectedNews.summary}
                </p>
                <p className="text-slate-300 leading-relaxed">{selectedNews.content}</p>
              </div>

              {/* Tags */}
              <div className="pt-4 border-t border-white/[0.08] flex flex-wrap gap-2">
                {selectedNews.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 rounded-full text-xs font-semibold bg-arena-950 text-slate-400 border border-white/5"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
