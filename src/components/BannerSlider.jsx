import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { buildTelLink } from '../utils/links';
import { ChevronLeft, ChevronRight, Sparkles, ArrowRight, PhoneCall } from 'lucide-react';

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=1600&q=80';

export default function BannerSlider({ navigateTo }) {
  const { banners, theme, siteConfig } = useApp();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const activeBanners = banners.filter(b => b.active !== false);
  const count = activeBanners.length;

  // Keep the index valid if the teacher hides or deletes banners
  useEffect(() => {
    if (currentIndex >= count && count > 0) setCurrentIndex(0);
  }, [count, currentIndex]);

  // Auto-advance every 6 seconds (paused while the visitor hovers or focuses the slider)
  useEffect(() => {
    if (count <= 1 || isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % count);
    }, 6000);
    return () => clearInterval(interval);
  }, [count, isPaused]);

  if (count === 0) return null;

  const current = activeBanners[currentIndex] || activeBanners[0];

  const handlePrev = () => setCurrentIndex((prev) => (prev === 0 ? count - 1 : prev - 1));
  const handleNext = () => setCurrentIndex((prev) => (prev + 1) % count);

  // In-page links (#academy etc.) go through navigateTo so hidden wings are shown first
  // and the sticky navbar does not cover the section heading.
  const handleLinkClick = (e, href) => {
    if (href && href.startsWith('#')) {
      e.preventDefault();
      navigateTo(href.slice(1));
    }
  };

  const resolveHref = (href, fallback) => {
    if (!href) return fallback;
    if (href.startsWith('tel:')) return buildTelLink(siteConfig.phone || href.slice(4));
    return href;
  };

  const isExternal = (href) => /^https?:\/\//.test(href);

  const primaryHref = resolveHref(current.ctaLink, '#admission-form');
  const secondaryHref = resolveHref(current.secondaryCtaLink, '#admission-form');

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Highlights"
      className="relative overflow-hidden bg-slate-900 text-white flex flex-col"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      {/* Background image with gradient overlay */}
      <div className="absolute inset-0 z-0">
        <img
          key={current.id}
          src={current.imageUrl || FALLBACK_IMAGE}
          alt=""
          fetchpriority="high"
          className="w-full h-full object-cover object-center scale-105 animate-fadeIn"
          onError={(e) => { if (e.currentTarget.src !== FALLBACK_IMAGE) e.currentTarget.src = FALLBACK_IMAGE; }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/90 to-slate-900/60"></div>
        <div
          className="absolute inset-0 opacity-20 mix-blend-color-dodge"
          style={{ background: `radial-gradient(circle at 30% 50%, ${theme.primary}, transparent 70%)` }}
        ></div>
      </div>

      <div className="relative z-10 flex-1 flex items-center min-h-[480px] sm:min-h-[520px]">
        <div key={current.id} className="max-w-7xl mx-auto px-6 sm:px-16 lg:px-20 py-14 sm:py-20 w-full animate-fadeIn">
          <div className="max-w-2xl lg:max-w-3xl space-y-6">

            {current.badge && (
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold bg-white/10 backdrop-blur-md border border-white/20 text-white shadow-sm">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>{current.badge}</span>
              </div>
            )}

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
              {current.title}
            </h1>

            {current.subtitle && (
              <p className="text-base sm:text-lg lg:text-xl text-slate-300 font-normal leading-relaxed">
                {current.subtitle}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              {current.ctaText && (
                <a
                  href={primaryHref}
                  onClick={(e) => handleLinkClick(e, primaryHref)}
                  {...(isExternal(primaryHref) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="px-6 py-3.5 rounded-xl font-bold text-sm sm:text-base text-slate-950 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5 flex items-center gap-2"
                  style={{ backgroundColor: theme.secondary }}
                >
                  <span>{current.ctaText}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              )}

              {current.secondaryCtaText && (
                <a
                  href={secondaryHref}
                  onClick={(e) => handleLinkClick(e, secondaryHref)}
                  {...(isExternal(secondaryHref) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-white bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 transition-all flex items-center gap-2"
                >
                  <span>{current.secondaryCtaText}</span>
                </a>
              )}

              {siteConfig.phone && (
                <a
                  href={buildTelLink(siteConfig.phone)}
                  className="px-4 py-3.5 rounded-xl text-white/80 hover:text-white hover:bg-white/5 transition-colors flex items-center gap-2 text-sm font-medium"
                >
                  <PhoneCall className="w-4 h-4 text-emerald-400" />
                  <span>Direct Talk: {siteConfig.phone}</span>
                </a>
              )}
            </div>

            {/* Wing quick jumps */}
            <div className="pt-6 border-t border-white/10 flex flex-wrap items-center gap-3 sm:gap-4 text-xs sm:text-sm text-slate-300">
              <span className="font-semibold text-white">Quick Jump:</span>
              <button
                onClick={() => navigateTo('playschool', 'playschool')}
                className="px-3 py-1.5 rounded-lg bg-pink-500/20 text-pink-300 border border-pink-500/30 hover:bg-pink-500/30 transition-colors cursor-pointer"
              >
                🧸 Play School (Nursery/KG)
              </button>
              <button
                onClick={() => navigateTo('academy', 'academy')}
                className="px-3 py-1.5 rounded-lg bg-blue-500/20 text-blue-300 border border-blue-500/30 hover:bg-blue-500/30 transition-colors cursor-pointer"
              >
                🎓 Academy (Class 1st to 12th)
              </button>
            </div>

          </div>
        </div>

        {/* Slider controls */}
        {count > 1 && (
          <>
            <button
              onClick={handlePrev}
              className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/40 hover:bg-black/70 backdrop-blur-sm text-white items-center justify-center transition-all border border-white/10 cursor-pointer"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={handleNext}
              className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/40 hover:bg-black/70 backdrop-blur-sm text-white items-center justify-center transition-all border border-white/10 cursor-pointer"
              aria-label="Next slide"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
              {activeBanners.map((b, idx) => (
                <button
                  key={b.id || idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`transition-all rounded-full h-2.5 cursor-pointer ${currentIndex === idx ? 'w-8 bg-amber-400' : 'w-2.5 bg-white/40 hover:bg-white/70'}`}
                  aria-label={`Go to slide ${idx + 1}`}
                  aria-current={currentIndex === idx ? 'true' : undefined}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Statistics strip (2x2 grid on phones, single row on larger screens) */}
      {siteConfig.stats?.length > 0 && (
        <div className="relative z-10 bg-slate-950/80 backdrop-blur-md border-t border-white/10 py-3">
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 gap-y-2 md:flex md:items-center md:justify-around text-center text-xs sm:text-sm">
            {siteConfig.stats.map((st, i) => (
              <div key={i} className="flex flex-col md:flex-row items-center justify-center gap-0.5 md:gap-2">
                <span className="font-extrabold text-base text-amber-400">{st.value}</span>
                <span className="text-slate-400">{st.label}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
