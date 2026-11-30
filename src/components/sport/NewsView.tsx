import React from 'react';
import { INewsArticle, SportType } from '../../types/sports';
import { useSports } from '../../context/useSports';
import { SafeImage } from '../common/SafeImage';
import { RACING_SERIES } from '../../services/apiConfig';
import { Clock, Newspaper } from 'lucide-react';

interface NewsViewProps {
  news: INewsArticle[];
  sport: SportType;
  accentColor: string;
  selectedLeague?: string;
  onLeagueChange?: (slug: string) => void;
}

export const NewsView: React.FC<NewsViewProps> = ({
  news,
  sport,
  accentColor: _accentColor,
  selectedLeague = 'all',
  onLeagueChange,
}) => {
  const { setSelectedNews } = useSports();
  const isRacing = sport === 'racing';

  return (
    <div className="space-y-4">
      {isRacing && onLeagueChange && (
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
          <button
            type="button"
            onClick={() => onLeagueChange('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap border transition-colors ${
              selectedLeague === 'all'
                ? 'bg-white text-zinc-950 border-white font-semibold'
                : 'bg-arena-900 text-arena-400 hover:text-white border-white/[0.08]'
            }`}
          >
            All Racing
          </button>
          {RACING_SERIES.map((series) => (
            <button
              key={series.slug}
              type="button"
              onClick={() => onLeagueChange(series.slug)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap border transition-colors flex items-center gap-1.5 ${
                selectedLeague === series.slug
                  ? 'bg-white text-zinc-950 border-white font-semibold'
                  : 'bg-arena-900 text-arena-400 hover:text-white border-white/[0.08]'
              }`}
            >
              <span>{series.flag}</span>
              <span>{series.shortName}</span>
            </button>
          ))}
        </div>
      )}

      {news.length === 0 ? (
        <div className="py-14 text-center bg-arena-900 rounded-xl border border-white/[0.08] p-6 space-y-2">
          <Newspaper className="w-6 h-6 mx-auto text-arena-500" />
          <h3 className="text-sm font-semibold text-white">No news dispatches available</h3>
          <p className="text-xs text-arena-400">
            Try switching to another racing series or refreshing the live feed.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {news.map((article) => (
            <article
              key={article.id}
              onClick={() => setSelectedNews(article)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedNews(article);
                }
              }}
              className="broadcast-card rounded-xl p-4 flex flex-col justify-between overflow-hidden cursor-pointer group"
            >
              <div>
                <div className="relative aspect-video w-full overflow-hidden rounded-lg mb-3 bg-arena-950 border border-white/[0.06]">
                  <SafeImage
                    src={article.imageUrl}
                    alt={article.title}
                    variant="banner"
                    fallbackText={article.sport.toUpperCase()}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                  {article.isBreaking && (
                    <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-arena-950/90 text-white border border-white/15">
                      Latest
                    </span>
                  )}
                </div>

                <h3 className="text-sm font-semibold text-white leading-snug line-clamp-2 mb-1.5 group-hover:text-zinc-200 transition-colors">
                  {article.title}
                </h3>
                <p className="text-xs text-arena-400 line-clamp-3 leading-relaxed mb-4">
                  {article.summary}
                </p>
              </div>

              <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between text-[11px] text-arena-500">
                <span className="truncate font-medium text-arena-300 pr-2">{article.author}</span>
                <div className="flex items-center gap-1 tabular-nums flex-shrink-0 font-mono">
                  <Clock className="w-3 h-3" />
                  <span>{article.publishedAt}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
