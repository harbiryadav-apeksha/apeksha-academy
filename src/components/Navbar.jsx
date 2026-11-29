import { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { buildTelLink, buildWhatsAppLink } from '../utils/links';
import {
  Baby,
  BookOpen,
  Phone,
  MessageCircle,
  Menu,
  X,
  ShieldCheck,
  ChevronRight,
  SlidersHorizontal,
  GraduationCap,
  ClipboardList,
  Users
} from 'lucide-react';

// `label` is kept short for the desktop bar; the mobile menu has room for `fullLabel`.
const ALL_NAV_ITEMS = [
  { id: 'all', label: 'Home', target: 'top', icon: GraduationCap },
  { id: 'playschool', label: 'Play School', target: 'playschool', icon: Baby },
  { id: 'academy', label: 'Academy', fullLabel: 'Academy (Class 1st-12th)', target: 'academy', icon: BookOpen },
  { id: 'faculty', label: 'Our Team', fullLabel: 'Director & Teachers', target: 'faculty', icon: Users },
  { id: 'facilities', label: 'Facilities', target: 'facilities', icon: ShieldCheck },
  { id: 'admission-form', label: 'Admission', fullLabel: 'Admission Form', target: 'admission-form', icon: ClipboardList }
];

// Checked bottom to top: the first section whose top has passed under the navbar wins.
const SPY_SECTIONS = ['admission-form', 'facilities', 'faculty', 'academy', 'playschool'];

// The navbar keeps one fixed font so its width never changes when the teacher switches the site font.
const NAV_FONT = { fontFamily: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif" };

const WHATSAPP_TEXT = 'Hello Apeksha Academy, I want to enquire about admissions.';

export default function Navbar({ navigateTo, setActiveTab }) {
  const { siteConfig, theme, setIsAdminModalOpen, faculty } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('all');
  const headerRef = useRef(null);

  // Hide "Our Team" when no profile is live (the section itself is hidden then)
  const hasFaculty = faculty.some(f => f.active !== false && f.name);
  const navItems = hasFaculty ? ALL_NAV_ITEMS : ALL_NAV_ITEMS.filter(i => i.id !== 'faculty');

  // Scroll spy: highlight the section currently under the navbar
  useEffect(() => {
    let frame = null;
    const update = () => {
      frame = null;
      if (window.scrollY < 240) {
        setActiveSection('all');
        return;
      }
      for (const id of SPY_SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) {
          setActiveSection(id);
          return;
        }
      }
      setActiveSection('all');
    };
    const onScroll = () => {
      if (frame === null) frame = window.requestAnimationFrame(update);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, []);

  // Close the mobile menu on Escape, on a tap outside the header,
  // or when the screen becomes wide enough for the desktop nav
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKey = (e) => e.key === 'Escape' && setMobileMenuOpen(false);
    const onResize = () => window.innerWidth >= 1280 && setMobileMenuOpen(false);
    const onPointerDown = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (item) => {
    setMobileMenuOpen(false);
    setActiveSection(item.id);
    if (item.id === 'all') {
      setActiveTab('all');
      navigateTo('top');
      return;
    }
    navigateTo(item.target);
  };

  const openAdmin = () => {
    setMobileMenuOpen(false);
    setIsAdminModalOpen(true);
  };

  const logoSrc = siteConfig.logoUrl || '/logo-icon.svg';

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-30 glass-nav shadow-xs border-b border-slate-200/80 h-20"
      style={NAV_FONT}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex items-center justify-between gap-3 h-full">

          {/* Logo & School Name */}
          <a
            href="#top"
            onClick={(e) => { e.preventDefault(); handleNavClick(navItems[0]); }}
            className="flex items-center gap-2.5 sm:gap-3 select-none min-w-0"
            aria-label={`${siteConfig.schoolName} home`}
          >
            <img
              src={logoSrc}
              alt=""
              className={`w-11 h-11 sm:w-13 sm:h-13 object-contain shrink-0 ${siteConfig.logoUrl ? 'rounded-xl border border-slate-200 shadow-xs bg-white' : ''}`}
            />
            <div className="flex flex-col justify-center min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg sm:text-2xl tracking-tight text-slate-900 truncate">
                  {siteConfig.schoolName}
                </span>
                <span
                  className="hidden 2xl:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider shrink-0"
                  style={{ backgroundColor: theme.secondaryLight, color: theme.secondary }}
                >
                  ESTD. 2018
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-slate-500 font-medium truncate max-w-[180px] sm:max-w-xs">
                {siteConfig.tagline}
              </p>
            </div>
          </a>

          {/* Desktop navigation (xl and up, so it never collides with the action buttons) */}
          <nav
            aria-label="Main"
            className="hidden xl:flex items-center gap-1 bg-slate-100/90 p-1 rounded-full border border-slate-200/80 shadow-inner h-11 shrink-0"
          >
            {navItems.map((item) => {
              const Icon = item.icon;
              const isCurrent = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item)}
                  aria-current={isCurrent ? 'true' : undefined}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer border transition-colors duration-150 whitespace-nowrap ${
                    isCurrent
                      ? 'bg-white shadow-xs border-slate-200'
                      : 'border-transparent text-slate-600 hover:text-slate-900 hover:bg-white/50'
                  }`}
                  style={isCurrent ? { color: theme.primary } : undefined}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right side actions */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={buildWhatsAppLink(siteConfig.whatsapp, WHATSAPP_TEXT)}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex h-10 px-4 rounded-xl text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 shadow-xs items-center justify-center gap-1.5 whitespace-nowrap transition-colors"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>WhatsApp</span>
            </a>

            <a
              href={buildTelLink(siteConfig.phone)}
              className="hidden sm:flex h-10 px-4 rounded-xl text-sm font-bold text-white shadow-xs items-center justify-center gap-1.5 whitespace-nowrap transition-opacity hover:opacity-90"
              style={{ backgroundColor: theme.primary }}
            >
              <Phone className="w-4 h-4 shrink-0" />
              <span>Call Now</span>
            </a>

            <button
              onClick={openAdmin}
              className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors border border-slate-200 flex items-center justify-center cursor-pointer"
              title="Teacher Admin Panel"
              aria-label="Open teacher admin panel"
            >
              <SlidersHorizontal className="w-4 h-4" />
            </button>

            <button
              onClick={() => setMobileMenuOpen((open) => !open)}
              className="xl:hidden w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 flex items-center justify-center cursor-pointer"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile / tablet menu */}
      {mobileMenuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="xl:hidden absolute inset-x-0 top-full border-t border-slate-200 bg-white px-4 pt-3 pb-5 shadow-xl animate-fadeIn max-h-[calc(100vh-5rem)] overflow-y-auto"
        >
          <div className="max-w-7xl mx-auto space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isCurrent = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item)}
                  aria-current={isCurrent ? 'true' : undefined}
                  className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-semibold transition-colors text-left cursor-pointer ${
                    isCurrent ? 'bg-brand-primary-light font-bold' : 'text-slate-700 hover:bg-slate-100'
                  }`}
                  style={isCurrent ? { color: theme.primary } : undefined}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4" />
                    <span>{item.fullLabel || item.label}</span>
                  </span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </button>
              );
            })}

            <div className="pt-3 border-t border-slate-100 flex items-center gap-2 sm:hidden">
              <a
                href={buildWhatsAppLink(siteConfig.whatsapp, WHATSAPP_TEXT)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold text-white bg-emerald-600"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
              <a
                href={buildTelLink(siteConfig.phone)}
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold text-white"
                style={{ backgroundColor: theme.primary }}
              >
                <Phone className="w-4 h-4" />
                Call Now
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
