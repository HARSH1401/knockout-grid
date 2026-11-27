import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AccordionGallery, { AccordionGalleryItem } from '../components/reactbits/AccordionGallery';
import SpotlightCard from '../components/reactbits/SpotlightCard';
import { sportsService } from '../services/sportsService';
import { IFixture, INewsArticle } from '../types/sports';
import { useSports } from '../context/SportsContext';
import { Trophy, Flame, ArrowRight, Sparkles, Globe2, Radio, Activity, ShieldCheck, Zap, Gauge, Calendar } from 'lucide-react';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { setSelectedMatch, setSelectedNews } = useSports();
  const [liveFixtures, setLiveFixtures] = useState<IFixture[]>([]);
  const [featuredNews, setFeaturedNews] = useState<INewsArticle[]>([]);

  useEffect(() => {
    const load = async () => {
      const live = await sportsService.getAllLiveFixtures();
      const news = await sportsService.getNews();
      setLiveFixtures(live);
      setFeaturedNews(news.slice(0, 3));
    };
    load();
  }, []);

  const accordionItems: AccordionGalleryItem[] = [
    {
      id: 'football',
      image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1200&q=80',
      label: 'Football Arena',
      subtitle: 'Premier League • UEFA Champions League • La Liga',
      badge: '45+ Leagues',
      liveCount: 1,
      accentColor: '#10B981',
      link: '/sport/football'
    },
    {
      id: 'basketball',
      image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1200&q=80',
      label: 'Basketball Arena',
      subtitle: 'NBA Franchises • EuroLeague • FIBA World Tour',
      badge: '30 Franchises',
      liveCount: 1,
      accentColor: '#F97316',
      link: '/sport/basketball'
    },
    {
      id: 'formula1',
      image: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1200&q=80',
      label: 'Formula 1 Paddock',
      subtitle: 'FIA World Championship • 24 Global Grands Prix',
      badge: '350+ km/h',
      liveCount: 1,
      accentColor: '#EF4444',
      link: '/sport/formula1'
    },
    {
      id: 'cricket',
      image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=1200&q=80',
      label: 'Cricket Pavilion',
      subtitle: 'TATA IPL • ICC T20 World Cup • The Ashes Series',
      badge: 'T20 & Tests',
      liveCount: 1,
      accentColor: '#3B82F6',
      link: '/sport/cricket'
    },
    {
      id: 'combat',
      image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=1200&q=80',
      label: 'Combat Octagon & Ring',
      subtitle: 'UFC PPV • ONE Championship • WBC Championship Belts',
      badge: 'Undisputed',
      liveCount: 1,
      accentColor: '#E11D48',
      link: '/sport/combat'
    }
  ];

  return (
    <div className="space-y-16 pb-12 animate-fadeIn">
      {/* Hero Header & Telemetry Mission */}
      <div className="text-center space-y-5 max-w-4xl lg:max-w-5xl mx-auto pt-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-arena-900/90 border border-white/10 text-xs font-semibold text-slate-300 backdrop-blur-md shadow-lg shadow-black/40">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500" />
          </span>
          <span className="font-mono uppercase tracking-wider text-[11px] text-rose-300 font-bold">Real-time telemetry</span>
          <span className="text-slate-500">•</span>
          <span className="text-slate-300">5 Global Sports Broadcast Streams</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight font-display text-balance">
          Broadcasting live match telemetry &amp; <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 via-rose-400 to-amber-400">championship data</span>
        </h1>

        <p className="text-sm sm:text-base text-slate-400 leading-relaxed font-normal max-w-3xl mx-auto">
          Explore interactive live box scores, standings tables, driver &amp; fighter analytics, and breaking coverage across top-tier international competitions.
        </p>

        {/* Telemetry Metric Pills Strip */}
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-arena-900/80 border border-white/[0.08] text-xs text-slate-300 font-medium">
            <Radio className="w-3.5 h-3.5 text-rose-400" />
            <span>Sub-Second Telemetry Sync</span>
          </div>
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-arena-900/80 border border-white/[0.08] text-xs text-slate-300 font-medium">
            <Trophy className="w-3.5 h-3.5 text-amber-400" />
            <span>Official League Tables</span>
          </div>
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-arena-900/80 border border-white/[0.08] text-xs text-slate-300 font-medium">
            <Gauge className="w-3.5 h-3.5 text-emerald-400" />
            <span>F1 &amp; Combat Live Feeds</span>
          </div>
        </div>
      </div>

      {/* ReactBits 3D Interactive Accordion Gallery */}
      <section className="relative px-1 sm:px-0 w-full">
        <AccordionGallery
          items={accordionItems}
          defaultIndex={0}
          height={520}
          expandRatio={0.48}
          gap={12}
          radius={24}
          trigger="hover"
          tilt={8}
          parallax={0.6}
          className="shadow-2xl ring-1 ring-white/10 w-full"
          onSelect={(item) => navigate(item.link || `/sport/${item.id}`)}
        />
      </section>

      {/* Live Action Telemetry Feed */}
      {liveFixtures.length > 0 && (
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-rose-500/15 text-rose-400 flex items-center justify-center border border-rose-500/30 shadow-inner">
                <Flame className="w-4 h-4 fill-rose-500 animate-pulse" />
              </div>
              <div>
                <h2 className="text-lg font-black text-white font-display tracking-tight">
                  In-Play Match Telemetry
                </h2>
                <p className="text-xs text-slate-400">
                  Live scores, telemetry deltas, and in-game match progression
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold bg-rose-500 text-white shadow-lg shadow-rose-500/25">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                {liveFixtures.length} MATCHES LIVE
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-5">
            {liveFixtures.map((fixture) => (
              <SpotlightCard
                key={fixture.id}
                spotlightColor="rgba(244, 63, 94, 0.18)"
                className="p-5 flex flex-col justify-between cursor-pointer hover:scale-[1.01] active:scale-[0.99] transition-all border-rose-500/25 bg-arena-900/90 shadow-xl"
                onClick={() => setSelectedMatch(fixture)}
              >
                <div>
                  {/* Tournament & Date / In-Play Badges */}
                  <div className="flex items-center justify-between text-xs mb-3 gap-2">
                    <span className="font-bold text-slate-300 uppercase tracking-wider text-[11px] truncate pr-1">
                      {fixture.tournamentName}
                    </span>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <div className="flex items-center gap-1 text-[11px] text-slate-400 font-mono tabular-nums bg-white/5 px-2 py-0.5 rounded-md border border-white/5">
                        <Calendar className="w-3 h-3 text-rose-400" />
                        <span>{fixture.date}</span>
                      </div>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-rose-500 text-white animate-pulse">
                        {fixture.liveStatusText || 'LIVE'}
                      </span>
                    </div>
                  </div>

                  {/* Opponents & Score Hub */}
                  <div className="flex items-center justify-between my-4 gap-2">
                    <div className="flex items-center gap-2.5 min-w-0 flex-1">
                      <img
                        src={fixture.homeTeam.logo}
                        alt={fixture.homeTeam.name}
                        className="w-10 h-10 rounded-xl object-cover ring-1 ring-white/10 flex-shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-white leading-tight truncate">
                          {fixture.homeTeam.name}
                        </p>
                        <span className="text-[10px] text-slate-400 font-mono">{fixture.homeTeam.code}</span>
                      </div>
                    </div>

                    <div className="text-lg font-black font-mono text-white px-3 py-1 bg-arena-950/90 rounded-xl border border-white/10 tabular-nums shadow-inner flex-shrink-0">
                      {fixture.score.home !== undefined
                        ? `${fixture.score.home} - ${fixture.score.away}`
                        : fixture.score.f1Details
                        ? `L${fixture.score.f1Details.lap}`
                        : 'VS'}
                    </div>

                    <div className="flex items-center gap-2.5 text-right min-w-0 flex-1 justify-end">
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-white leading-tight truncate">
                          {fixture.awayTeam.name}
                        </p>
                        <span className="text-[10px] text-slate-400 font-mono">{fixture.awayTeam.code}</span>
                      </div>
                      <img
                        src={fixture.awayTeam.logo}
                        alt={fixture.awayTeam.name}
                        className="w-10 h-10 rounded-xl object-cover ring-1 ring-white/10 flex-shrink-0"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between text-xs text-slate-400">
                  <span className="truncate pr-2">{fixture.venue}</span>
                  <span className="font-bold text-rose-400 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform flex-shrink-0">
                    Match Room <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </section>
      )}

      {/* Featured Breaking News Grid */}
      {featuredNews.length > 0 && (
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center border border-amber-500/30 shadow-inner">
                <Globe2 className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-lg font-black text-white font-display tracking-tight">
                  Paddock &amp; Pitch Dispatches
                </h2>
                <p className="text-xs text-slate-400">
                  Breaking sports analysis, tactical reviews and tournament dispatches
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
            {featuredNews.map((article) => (
              <SpotlightCard
                key={article.id}
                spotlightColor="rgba(255, 255, 255, 0.14)"
                className="flex flex-col justify-between overflow-hidden cursor-pointer hover:scale-[1.01] active:scale-[0.99] transition-all bg-arena-900/80 shadow-xl"
                onClick={() => setSelectedNews(article)}
              >
                <div>
                  <div className="relative aspect-video w-full overflow-hidden rounded-xl mb-4 bg-arena-950">
                    <img
                      src={article.imageUrl}
                      alt={article.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-arena-950 via-transparent to-transparent opacity-80" />
                    <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-arena-950/90 text-white border border-white/15 backdrop-blur-md shadow-md">
                      {article.sport}
                    </span>
                  </div>

                  <h3 className="text-sm sm:text-base font-extrabold text-white font-display leading-snug line-clamp-2 mb-2 hover:text-rose-400 transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                    {article.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between text-xs text-slate-400 mt-4">
                  <div className="flex items-center gap-2 truncate">
                    <img
                      src={article.authorAvatar}
                      alt={article.author}
                      className="w-5 h-5 rounded-full object-cover ring-1 ring-white/10"
                    />
                    <span className="truncate font-medium text-slate-300">{article.author}</span>
                  </div>
                  <span className="font-bold text-white flex items-center gap-1 hover:text-rose-400 transition-colors flex-shrink-0">
                    Read <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
