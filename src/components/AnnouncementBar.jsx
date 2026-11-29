import { useApp } from '../context/AppContext';
import { buildTelLink } from '../utils/links';
import { Phone, Clock, Lock, Volume2 } from 'lucide-react';

export default function AnnouncementBar() {
  const { siteConfig, setIsAdminModalOpen, isAdminLoggedIn } = useApp();

  const showNotice = siteConfig.showAnnouncement !== false && Boolean(siteConfig.announcementText?.trim());

  return (
    <div className="bg-slate-900 text-white text-xs sm:text-sm py-2 px-4 border-b border-slate-800 relative z-40">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">

        {/* Left: scrolling notice */}
        <div className="flex items-center gap-2 overflow-hidden min-w-0 flex-1">
          {showNotice && (
            <>
              <span className="flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-semibold bg-amber-500 text-slate-950 flex-shrink-0">
                <Volume2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Notice</span>
              </span>
              <div className="relative overflow-hidden flex-1 min-w-0" aria-live="off">
                {/* Two copies of the text make the loop seamless */}
                <div className="marquee-track flex w-max animate-marquee whitespace-nowrap text-slate-200">
                  <span className="pr-16">{siteConfig.announcementText}</span>
                  <span className="pr-16" aria-hidden="true">{siteConfig.announcementText}</span>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Right: contact & admin */}
        <div className="flex items-center gap-4 text-xs flex-shrink-0">
          {siteConfig.phone && (
            <a
              href={buildTelLink(siteConfig.phone)}
              className="flex items-center gap-1 text-slate-300 hover:text-amber-400 transition-colors"
              aria-label={`Call ${siteConfig.phone}`}
            >
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden md:inline">{siteConfig.phone}</span>
            </a>
          )}

          {siteConfig.openingHours && (
            <span className="hidden lg:flex items-center gap-1 text-slate-400">
              <Clock className="w-3.5 h-3.5 text-blue-400" />
              <span>{siteConfig.openingHours}</span>
            </span>
          )}

          <button
            onClick={() => setIsAdminModalOpen(true)}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-700 hover:border-amber-400/50 transition-all text-xs font-medium cursor-pointer"
            title="Teacher Admin Panel"
          >
            <Lock className="w-3 h-3 text-amber-400" />
            <span className="hidden sm:inline">{isAdminLoggedIn ? 'Admin Panel' : 'Teacher Login'}</span>
            <span className="sm:hidden">{isAdminLoggedIn ? 'Admin' : 'Login'}</span>
          </button>
        </div>

      </div>
    </div>
  );
}
