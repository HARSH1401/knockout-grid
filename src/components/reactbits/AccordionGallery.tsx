import React, { useRef, useEffect, useState, useCallback, CSSProperties, KeyboardEvent, MouseEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';
import { ArrowUpRight, Flame, Trophy } from 'lucide-react';
import './AccordionGallery.css';

export interface AccordionGalleryItem {
  id: string;
  image: string;
  label: string;
  subtitle?: string;
  badge?: string;
  liveCount?: number;
  accentColor?: string;
  link?: string;
  alt?: string;
}

export interface AccordionGalleryProps {
  items: AccordionGalleryItem[];
  defaultIndex?: number;
  accentColor?: string;
  overlayColor?: string;
  textColor?: string;
  height?: number;
  gap?: number;
  radius?: number;
  expandRatio?: number;
  orientation?: 'horizontal' | 'vertical';
  duration?: number;
  ease?: string;
  parallax?: number;
  tilt?: number;
  stagger?: number;
  trigger?: 'hover' | 'click';
  showLabels?: boolean;
  grayscale?: boolean;
  className?: string;
  onSelect?: (item: AccordionGalleryItem, index: number) => void;
}

const AccordionGallery: React.FC<AccordionGalleryProps> = ({
  items,
  defaultIndex = 0,
  accentColor = '#ef4444',
  overlayColor = '#04060a',
  textColor = '#ffffff',
  height = 540,
  gap = 14,
  radius = 20,
  expandRatio = 0.46,
  orientation = 'horizontal',
  duration = 0.65,
  ease = 'power3.out',
  parallax = 0.5,
  tilt = 6,
  stagger = 0.05,
  trigger = 'hover',
  showLabels = true,
  grayscale = true,
  className = '',
  onSelect
}) => {
  const navigate = useNavigate();
  const rootRef = useRef<HTMLDivElement>(null);
  const panelRefs = useRef<(HTMLElement | null)[]>([]);
  const mediaRefs = useRef<(HTMLElement | null)[]>([]);
  const barRefs = useRef<(HTMLElement | null)[]>([]);
  const textRefs = useRef<(HTMLElement | null)[]>([]);
  const subRefs = useRef<(HTMLElement | null)[]>([]);
  const ctaRefs = useRef<(HTMLElement | null)[]>([]);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const firstRunRef = useRef(true);
  const mediaSizeRef = useRef(380);

  const vertical = orientation === 'vertical';
  const count = items.length;
  const [active, setActive] = useState(Math.min(Math.max(defaultIndex, 0), count - 1));

  const prefersReduced =
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false;

  const applyLayout = useCallback(
    (animate: boolean) => {
      const panels = panelRefs.current;
      if (!panels.length) return;

      const r = Math.min(Math.max(expandRatio, 0.2), 0.9);
      const grow = count > 1 ? (r * (count - 1)) / (1 - r) : 1;
      const mediaSize = mediaSizeRef.current;

      tlRef.current?.kill();
      const dur = animate && !prefersReduced ? duration : 0;
      const tl = gsap.timeline();

      panels.forEach((panel, i) => {
        if (!panel) return;
        const isActive = i === active;
        const media = mediaRefs.current[i];
        const bar = barRefs.current[i];
        const text = textRefs.current[i];
        const sub = subRefs.current[i];
        const cta = ctaRefs.current[i];

        const rot = isActive ? 0 : i < active ? tilt : -tilt;
        const rotProp = vertical ? { rotateX: -rot } : { rotateY: rot };

        tl.to(panel, { flexGrow: isActive ? grow : 1, ...rotProp, duration: dur, ease }, 0);

        if (media) {
          const drift = Math.max(-1.5, Math.min(1.5, active - i));
          const shift = drift * parallax * mediaSize * 0.06;
          const gray = grayscale ? (isActive ? 0 : 0.8) : 0;
          tl.to(
            media,
            {
              xPercent: -50,
              yPercent: -50,
              x: vertical ? 0 : isActive ? 0 : shift,
              y: vertical ? (isActive ? 0 : shift) : 0,
              '--ag-gray': gray,
              '--ag-dim': isActive ? 0.2 : 0.6,
              duration: dur,
              ease
            },
            0
          );
        }

        if (showLabels) {
          const textElements = [bar, text, sub, cta].filter(Boolean);
          if (isActive) {
            tl.to(textElements, { opacity: 1, x: 0, duration: dur, ease, stagger: prefersReduced ? 0 : stagger }, 0);
          } else {
            tl.to(textElements, { opacity: 0, x: -14, duration: dur * 0.5, ease }, 0);
          }
        }
      });

      tlRef.current = tl;
    },
    [
      active,
      count,
      expandRatio,
      duration,
      ease,
      vertical,
      tilt,
      parallax,
      grayscale,
      showLabels,
      stagger,
      prefersReduced
    ]
  );

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const measure = () => {
      const rect = el.getBoundingClientRect();
      const total = vertical ? rect.height : rect.width;
      const usable = Math.max(total - gap * (count - 1), 120);
      const size = Math.max(160, usable * Math.min(Math.max(expandRatio, 0.2), 0.9) * 1.25);
      mediaSizeRef.current = size;
      el.style.setProperty('--ag-media-size', `${size}px`);
      applyLayout(!firstRunRef.current);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [applyLayout, gap, count, expandRatio, vertical]);

  useEffect(() => {
    applyLayout(!firstRunRef.current);
    firstRunRef.current = false;
  }, [applyLayout]);

  useEffect(() => () => {
    tlRef.current?.kill();
  }, []);

  const handleEnter = (i: number) => {
    if (trigger === 'hover') setActive(i);
  };

  const handleClick = (item: AccordionGalleryItem, i: number, e: MouseEvent) => {
    if (i !== active) {
      e.preventDefault();
      setActive(i);
    } else {
      if (onSelect) {
        onSelect(item, i);
      } else if (item.link) {
        navigate(item.link);
      }
    }
  };

  const handleKeyDown = (i: number, e: KeyboardEvent) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((i + 1) % count);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((i - 1 + count) % count);
    } else if (e.key === 'Enter') {
      const item = items[i];
      if (item.link) navigate(item.link);
    }
  };

  const activeAccent = items[active]?.accentColor || accentColor;

  const rootStyle = {
    '--ag-accent': activeAccent,
    '--ag-overlay': overlayColor,
    '--ag-text': textColor,
    '--ag-gap': `${gap}px` || '12px',
    '--ag-radius': `${radius}px` || '20px',
    height: vertical ? `${Math.round(height * 1.6)}px` : `${height}px`
  } as CSSProperties;

  return (
    <div
      ref={rootRef}
      className={`accordion-gallery${vertical ? ' accordion-gallery--vertical' : ''}${className ? ` ${className}` : ''}`}
      style={rootStyle}
      role="list"
      aria-label="Sports Accordion Gallery"
    >
      {items.map((item, i) => {
        const isActive = i === active;
        const currentAccent = item.accentColor || accentColor;
        
        return (
          <div
            key={item.id || i}
            ref={(el: HTMLElement | null) => {
              panelRefs.current[i] = el;
            }}
            className={`ag-panel group${isActive ? ' ag-panel--active' : ''}`}
            style={{ 
              borderRadius: `${radius}px`,
              '--ag-accent': currentAccent 
            } as CSSProperties}
            onClick={e => handleClick(item, i, e)}
            onMouseEnter={() => handleEnter(i)}
            onFocus={() => setActive(i)}
            onKeyDown={e => handleKeyDown(i, e)}
            role="listitem"
            tabIndex={0}
            aria-current={isActive ? 'true' : undefined}
            aria-label={item.label}
          >
            <div className="ag-panel__frame">
              <div
                className="ag-panel__media"
                ref={(el: HTMLElement | null) => {
                  mediaRefs.current[i] = el;
                }}
              >
                <img src={item.image} alt={item.alt || item.label || ''} draggable={false} />
              </div>
              <div className="ag-panel__overlay" aria-hidden="true" />
            </div>

            <div className="ag-panel__content">
              <div className="ag-panel__top">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider backdrop-blur-md bg-arena-950/70 border border-white/10 text-white flex items-center gap-1.5 shadow-lg">
                    <Trophy className="w-3 h-3 text-amber-400" />
                    {item.badge || 'PRO LEAGUE'}
                  </span>
                  
                  {item.liveCount && item.liveCount > 0 ? (
                    <span className="px-2 py-1 rounded-full text-xs font-bold bg-rose-500/90 text-white flex items-center gap-1 animate-pulse shadow-md shadow-rose-500/20">
                      <Flame className="w-3 h-3 fill-white" />
                      {item.liveCount} LIVE
                    </span>
                  ) : null}
                </div>

                <div 
                  ref={(el: HTMLElement | null) => {
                    ctaRefs.current[i] = el;
                  }}
                  className="ag-panel__cta w-9 h-9 rounded-full bg-white/10 group-hover:bg-white text-white group-hover:text-black flex items-center justify-center transition-all duration-300 backdrop-blur-md"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>

              {showLabels && (
                <div className="ag-panel__label" aria-hidden="true">
                  <div
                    className="ag-panel__bar"
                    ref={(el: HTMLElement | null) => {
                      barRefs.current[i] = el;
                    }}
                    style={{ backgroundColor: currentAccent }}
                  />
                  <div
                    className="ag-panel__text"
                    ref={(el: HTMLElement | null) => {
                      textRefs.current[i] = el;
                    }}
                  >
                    {item.label}
                  </div>
                  {item.subtitle && (
                    <div
                      className="ag-panel__subtitle"
                      ref={(el: HTMLElement | null) => {
                        subRefs.current[i] = el;
                      }}
                    >
                      {item.subtitle}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default AccordionGallery;
