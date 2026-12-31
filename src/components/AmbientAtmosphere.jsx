import React, { useMemo } from 'react';

/**
 * Lightweight, GPU-friendly atmospheric overlay tailored per event theme.
 * Keeps every color strictly inside RUSH Events' champagne-gold, burgundy, cream, peach, and rose-gold palette.
 */
export default function AmbientAtmosphere({ mode = 'sparkles', density = 16, className = '' }) {
  const items = useMemo(() => {
    const palette = ['#D4AF37', '#F0D78C', '#FFF3DF', '#B76E79', '#F5D5C1', '#C49A36'];
    return Array.from({ length: density }, (_, idx) => {
      const seed = (idx + 1) * 37.7;
      return {
        id: idx,
        left: `${(seed * 7) % 94 + 3}%`,
        top: `${(seed * 13) % 88 + 4}%`,
        size: 4 + ((idx * 3) % 7),
        dur: `${6 + (idx % 6) * 1.4}s`,
        delay: `${(idx % 5) * -1.3}s`,
        color: palette[idx % palette.length],
        rotate: (idx * 29) % 360,
      };
    });
  }, [density]);

  if (mode === 'confetti') {
    return (
      <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
        {/* Soft champagne & rose-gold floating celebration balloons */}
        <div
          className="animate-balloon absolute -left-8 top-12 h-28 w-22 rounded-full opacity-25 blur-[1px]"
          style={{
            width: '86px',
            height: '104px',
            background: 'radial-gradient(circle at 35% 30%, #FFF3DF 0%, #D4AF37 55%, #9E781E 100%)',
            '--dur': '7.5s',
          }}
        />
        <div
          className="animate-balloon absolute right-8 top-20 rounded-full opacity-25 blur-[1px]"
          style={{
            width: '72px',
            height: '88px',
            background: 'radial-gradient(circle at 35% 30%, #FFF3DF 0%, #B76E79 58%, #650B20 100%)',
            '--dur': '8.8s',
            '--delay': '-2s',
          }}
        />
        <div
          className="animate-balloon absolute bottom-16 right-1/4 rounded-full opacity-20"
          style={{
            width: '54px',
            height: '66px',
            background: 'radial-gradient(circle at 35% 30%, #FFF9F0 0%, #F5D5C1 58%, #C49A36 100%)',
            '--dur': '6.8s',
            '--delay': '-1s',
          }}
        />
        {/* Falling festive confetti ribbons */}
        {items.map((p) => (
          <span
            key={p.id}
            className="animate-confetti absolute top-0 rounded-[2px]"
            style={{
              left: p.left,
              width: `${p.size}px`,
              height: `${p.size * 2.1}px`,
              background: p.color,
              transform: `rotate(${p.rotate}deg)`,
              '--dur': p.dur,
              '--delay': p.delay,
              boxShadow: '0 0 6px rgba(212,175,55,0.4)',
            }}
          />
        ))}
      </div>
    );
  }

  if (mode === 'spotlights') {
    return (
      <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
        <div
          className="animate-spotlight absolute -top-12 left-[14%] h-[115%] w-48"
          style={{
            background:
              'linear-gradient(180deg, rgba(240,215,140,0.34) 0%, rgba(212,175,55,0.08) 55%, transparent 100%)',
            clipPath: 'polygon(38% 0%, 62% 0%, 100% 100%, 0% 100%)',
            '--dur': '8.5s',
          }}
        />
        <div
          className="animate-spotlight absolute -top-12 right-[16%] h-[115%] w-56"
          style={{
            background:
              'linear-gradient(180deg, rgba(212,175,55,0.30) 0%, rgba(183,110,121,0.10) 58%, transparent 100%)',
            clipPath: 'polygon(38% 0%, 62% 0%, 100% 100%, 0% 100%)',
            '--dur': '9.8s',
            '--delay': '-3.5s',
          }}
        />
        {items.slice(0, 12).map((p) => (
          <span
            key={p.id}
            className="animate-particle absolute rounded-full"
            style={{
              left: p.left,
              top: p.top,
              width: `${p.size * 0.8}px`,
              height: `${p.size * 0.8}px`,
              background: '#F0D78C',
              boxShadow: '0 0 12px rgba(212,175,55,0.75)',
              '--dur': p.dur,
              '--delay': p.delay,
            }}
          />
        ))}
      </div>
    );
  }

  if (mode === 'candles') {
    return (
      <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
        {items.slice(0, 8).map((p, idx) => (
          <span
            key={p.id}
            className="animate-candle absolute rounded-full blur-md"
            style={{
              left: `${idx * 12 + 5}%`,
              bottom: `${(idx % 3) * 14 + 6}%`,
              width: `${48 + (idx % 3) * 26}px`,
              height: `${48 + (idx % 3) * 26}px`,
              background:
                idx % 2 === 0
                  ? 'radial-gradient(circle, rgba(212,175,55,0.32) 0%, transparent 70%)'
                  : 'radial-gradient(circle, rgba(245,213,193,0.42) 0%, transparent 70%)',
              '--dur': `${3.2 + (idx % 4) * 0.8}s`,
              '--delay': `${idx * -0.7}s`,
            }}
          />
        ))}
        {items.slice(0, 10).map((p) => (
          <span
            key={`sp-${p.id}`}
            className="animate-particle absolute rounded-full"
            style={{
              left: p.left,
              top: p.top,
              width: `${Math.max(3, p.size * 0.6)}px`,
              height: `${Math.max(3, p.size * 0.6)}px`,
              background: '#C49A36',
              opacity: 0.55,
              '--dur': p.dur,
              '--delay': p.delay,
            }}
          />
        ))}
      </div>
    );
  }

  if (mode === 'laurels') {
    return (
      <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
        <div
          className="absolute inset-x-0 top-0 h-px opacity-50"
          style={{ background: 'linear-gradient(90deg, transparent, #D4AF37, transparent)' }}
        />
        {items.slice(0, 10).map((p) => (
          <svg
            key={p.id}
            viewBox="0 0 24 24"
            fill="currentColor"
            className="animate-particle absolute text-gold-champagne/45"
            style={{
              left: p.left,
              top: p.top,
              width: `${p.size * 1.9}px`,
              height: `${p.size * 1.9}px`,
              '--dur': p.dur,
              '--delay': p.delay,
            }}
          >
            <path d="M12 2L14.2 9.2L22 12L14.2 14.8L12 22L9.8 14.8L2 12L9.8 9.2L12 2Z" />
          </svg>
        ))}
      </div>
    );
  }

  // Default: 'sparkles' (Weddings, Hero) & 'minimal-gold' (Corporate)
  const count = mode === 'minimal-gold' ? Math.min(8, density) : density;
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {items.slice(0, count).map((p, idx) =>
        idx % 3 === 0 ? (
          <svg
            key={p.id}
            viewBox="0 0 24 24"
            fill="currentColor"
            className="animate-particle absolute"
            style={{
              left: p.left,
              top: p.top,
              width: `${p.size * 2.1}px`,
              height: `${p.size * 2.1}px`,
              color: idx % 2 === 0 ? '#F0D78C' : '#D4AF37',
              filter: 'drop-shadow(0 0 6px rgba(212,175,55,0.55))',
              '--dur': p.dur,
              '--delay': p.delay,
            }}
          >
            <path d="M12 1.5L14.3 9.4L22.5 12L14.3 14.6L12 22.5L9.7 14.6L1.5 12L9.7 9.4L12 1.5Z" />
          </svg>
        ) : (
          <span
            key={p.id}
            className="animate-particle absolute rounded-full"
            style={{
              left: p.left,
              top: p.top,
              width: `${p.size * 0.75}px`,
              height: `${p.size * 0.75}px`,
              background: p.color,
              boxShadow: '0 0 10px rgba(212,175,55,0.65)',
              '--dur': p.dur,
              '--delay': p.delay,
            }}
          />
        )
      )}
    </div>
  );
}
