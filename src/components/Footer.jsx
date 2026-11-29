import { useApp } from '../context/AppContext';
import { buildTelLink, buildWhatsAppLink, formatWhatsAppDisplay } from '../utils/links';
import { Phone, MessageCircle, Mail, MapPin, Heart, Lock, Clock } from 'lucide-react';

const PLAY_SCHOOL_LINKS = [
  'Playgroup (Age 2-3)',
  'Nursery Wing (Age 3-4)',
  'LKG & UKG (School Ready)',
  'Daycare & Activity Classes'
];

const ACADEMY_LINKS = [
  'Class 1st to 5th Foundation',
  'Class 6th to 8th Middle Wing',
  'Class 9th & 10th Board Exam Prep',
  'Class 11th & 12th (Science/Commerce)'
];

export default function Footer({ navigateTo }) {
  const { siteConfig, setIsAdminModalOpen, faculty } = useApp();

  const linkClass = 'text-left hover:text-white transition-colors cursor-pointer';
  const hasFaculty = faculty.some(f => f.active !== false && f.name);

  return (
    // Extra bottom padding on phones so the floating WhatsApp button does not cover the last line
    <footer className="bg-slate-950 text-white pt-16 pb-24 sm:pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">

          {/* Brand & Logo */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={siteConfig.logoUrl || '/logo-icon.svg'}
                alt=""
                loading="lazy"
                className={`w-12 h-12 object-contain ${siteConfig.logoUrl ? 'rounded-xl bg-white p-1' : ''}`}
              />
              <div>
                <span className="font-extrabold text-xl tracking-tight text-white">
                  {siteConfig.schoolName}
                </span>
                <p className="text-xs text-amber-400 font-semibold">
                  Play School & 1st-12th Coaching
                </p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Empowering little minds with playful curiosity and preparing senior students for school and board exam success.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-2">
              <span className="text-xs px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-slate-300">
                Safe & Caring Campus
              </span>
              {hasFaculty ? (
                <button
                  onClick={() => navigateTo('faculty')}
                  className="text-xs px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-slate-300 hover:text-white cursor-pointer"
                >
                  Meet Our Teachers
                </button>
              ) : (
                <span className="text-xs px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-slate-300">
                  Verified Faculty
                </span>
              )}
            </div>
          </div>

          {/* Play School Wing */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-amber-400 mb-4">
              🧸 Play School Programs
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-400">
              {PLAY_SCHOOL_LINKS.map((label) => (
                <li key={label}>
                  <button onClick={() => navigateTo('playschool', 'playschool')} className={linkClass}>
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Academy Wing */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-blue-400 mb-4">
              🎓 Academy & Coaching
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-400">
              {ACADEMY_LINKS.map((label) => (
                <li key={label}>
                  <button onClick={() => navigateTo('academy', 'academy')} className={linkClass}>
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Location */}
          <div className="space-y-3 text-xs sm:text-sm text-slate-400">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Contact & Visit
            </h4>

            {siteConfig.address && (
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${siteConfig.schoolName}, ${siteConfig.address}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 hover:text-white"
              >
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{siteConfig.address}</span>
              </a>
            )}

            {siteConfig.phone && (
              <a href={buildTelLink(siteConfig.phone)} className="flex items-center gap-2.5 hover:text-white">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{siteConfig.phone}</span>
              </a>
            )}

            {siteConfig.whatsapp && (
              <a
                href={buildWhatsAppLink(siteConfig.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-white"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>WhatsApp: {formatWhatsAppDisplay(siteConfig.whatsapp)}</span>
              </a>
            )}

            {siteConfig.email && (
              <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-2.5 hover:text-white break-all">
                <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                <span>{siteConfig.email}</span>
              </a>
            )}

            {siteConfig.openingHours && (
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-blue-400 shrink-0" />
                <span>{siteConfig.openingHours}</span>
              </div>
            )}

            <div className="pt-2">
              <button
                onClick={() => setIsAdminModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-amber-400 border border-slate-800 text-xs font-semibold transition-all cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Teacher Admin Login</span>
              </button>
            </div>
          </div>

        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} {siteConfig.schoolName}. All Rights Reserved.
          </div>
          <div className="flex items-center gap-2">
            <span>Built with care for teachers and students</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
          </div>
        </div>

      </div>
    </footer>
  );
}
