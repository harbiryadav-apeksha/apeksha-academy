import { useApp } from '../context/AppContext';
import { buildWhatsAppLink } from '../utils/links';
import { Baby, Clock, CheckCircle2, HeartHandshake, ShieldCheck, Sparkles, MessageCircle } from 'lucide-react';

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=600&q=80';

export default function PlaySchoolSection({ onSelectCourseForEnquiry }) {
  const { siteConfig, courses, theme } = useApp();

  const playSchoolCourses = courses.filter(c => c.category === 'playschool' && c.active !== false);
  const gridCols = playSchoolCourses.length >= 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3';

  return (
    <section id="playschool" className="py-16 sm:py-24 bg-gradient-to-b from-amber-50/50 via-white to-pink-50/30 relative overflow-hidden">

      {/* Decorative Playful Blobs */}
      <div className="absolute top-10 left-0 w-72 h-72 rounded-full bg-amber-200/40 blur-3xl -z-10 pointer-events-none"></div>
      <div className="absolute bottom-10 right-0 w-80 h-80 rounded-full bg-pink-200/40 blur-3xl -z-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-pink-100 text-pink-700 border border-pink-200 mb-3">
            <Baby className="w-4 h-4 text-pink-600" />
            <span>Pre-Primary & Early Learning Wing (Age 2 - 5.5 Years)</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            {siteConfig.playSchoolHeading || 'Apeksha Little Stars Play School'}
          </h2>

          <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed">
            {siteConfig.playSchoolSubheading || 'Where curiosity blooms into confident smiles. Activity-based curriculum, loving teachers, and a secure environment.'}
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-slate-600">
            <span className="flex items-center gap-1 bg-white px-3 py-1 rounded-full border border-slate-200 shadow-xs">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              100% CCTV Monitored
            </span>
            <span className="flex items-center gap-1 bg-white px-3 py-1 rounded-full border border-slate-200 shadow-xs">
              <HeartHandshake className="w-3.5 h-3.5 text-pink-600" />
              1:8 Teacher-Child Ratio
            </span>
            <span className="flex items-center gap-1 bg-white px-3 py-1 rounded-full border border-slate-200 shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              Montessori Play Kits
            </span>
          </div>
        </div>

        {playSchoolCourses.length === 0 && (
          <div className="max-w-xl mx-auto text-center p-8 rounded-3xl bg-white border border-dashed border-slate-300 text-slate-600 text-sm">
            New play school programs are being updated. Please call or WhatsApp us for current batches and timings.
          </div>
        )}

        {/* Play School Cards Grid */}
        <div className={`grid grid-cols-1 md:grid-cols-2 ${gridCols} gap-6`}>
          {playSchoolCourses.map((course) => (
            <div
              key={course.id}
              className="group bg-white rounded-3xl overflow-hidden border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col hover:-translate-y-1.5"
            >
              {/* Image & Badge */}
              <div className="relative h-48 overflow-hidden bg-slate-100">
                <img
                  src={course.imageUrl || FALLBACK_IMAGE}
                  alt={course.title}
                  loading="lazy"
                  decoding="async"
                  onError={(e) => { if (e.currentTarget.src !== FALLBACK_IMAGE) e.currentTarget.src = FALLBACK_IMAGE; }}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent"></div>

                {course.badge && (
                  <span
                    className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-extrabold shadow-sm text-slate-900"
                    style={{ backgroundColor: theme.secondary }}
                  >
                    {course.badge}
                  </span>
                )}

                <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between text-white text-xs font-semibold">
                  <span className="bg-black/50 backdrop-blur-xs px-2 py-0.5 rounded">
                    {course.ageOrClass}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-extrabold text-lg text-slate-900 group-hover:text-brand-primary transition-colors">
                    {course.title}
                  </h3>

                  <div className="mt-2 flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                    <Clock className="w-3.5 h-3.5 text-brand-primary" />
                    <span>Timings: {course.timing}</span>
                  </div>

                  <p className="mt-3 text-xs sm:text-sm text-slate-600 line-clamp-3">
                    {course.description}
                  </p>

                  {/* Features List */}
                  {course.features && course.features.length > 0 && (
                    <ul className="mt-4 space-y-1.5 text-xs text-slate-700">
                      {course.features.slice(0, 4).map((f, i) => (
                        <li key={i} className="flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                          <span className="line-clamp-1">{f}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Card Action */}
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2">
                  <button
                    onClick={() => onSelectCourseForEnquiry(course.title)}
                    className="flex-1 py-2.5 px-3 rounded-xl text-xs font-bold text-white transition-all text-center shadow-xs cursor-pointer"
                    style={{ backgroundColor: theme.primary }}
                  >
                    Apply for Admission
                  </button>
                  <a
                    href={buildWhatsAppLink(siteConfig.whatsapp, `Hi teacher, I want information about ${course.title}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 transition-colors"
                    title="WhatsApp Enquiry"
                    aria-label={`WhatsApp enquiry about ${course.title}`}
                  >
                    <MessageCircle className="w-4 h-4" />
                  </a>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
