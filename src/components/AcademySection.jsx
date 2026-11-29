import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { buildWhatsAppLink } from '../utils/links';
import { BookOpen, Clock, CheckCircle, ArrowRight, MessageCircle } from 'lucide-react';

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=600&q=80';

export default function AcademySection({ onSelectCourseForEnquiry }) {
  const { siteConfig, courses, theme } = useApp();
  const [selectedSubTab, setSelectedSubTab] = useState('all');

  const academyCourses = courses.filter(c => c.category === 'academy' && c.active !== false);

  const subTabs = [
    { id: 'all', label: 'All Classes (1st to 12th)' },
    { id: 'primary', label: 'Class 1st – 5th' },
    { id: 'middle', label: 'Class 6th – 8th' },
    { id: 'secondary', label: 'Class 9th & 10th (Boards)' },
    { id: 'senior', label: 'Class 11th & 12th' }
  ];

  const filteredCourses = selectedSubTab === 'all'
    ? academyCourses
    : academyCourses.filter(c => c.subCategory === selectedSubTab);

  return (
    <section id="academy" className="py-16 sm:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-blue-100 text-blue-800 border border-blue-200 mb-3">
            <BookOpen className="w-4 h-4 text-blue-700" />
            <span>Academic Coaching Wing (Class 1st to 12th)</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            {siteConfig.academyHeading || 'Apeksha Academy - Class 1st to 12th Coaching'}
          </h2>

          <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed">
            {siteConfig.academySubheading || 'Personalised concept building, NCERT line-by-line coverage, regular weekly test series, and board exam toppers mentorship.'}
          </p>

          {/* Sub-Filter Pills */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {subTabs.map(st => (
              <button
                key={st.id}
                onClick={() => setSelectedSubTab(st.id)}
                aria-pressed={selectedSubTab === st.id}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${selectedSubTab === st.id
                  ? 'text-white shadow-md'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                style={selectedSubTab === st.id ? { backgroundColor: theme.primary } : {}}
              >
                {st.label}
              </button>
            ))}
          </div>
        </div>

        {filteredCourses.length === 0 && (
          <div className="max-w-xl mx-auto text-center p-8 rounded-3xl bg-slate-50 border border-dashed border-slate-300 text-slate-600 text-sm space-y-3">
            <p>Batches for this class group will be announced soon. Contact us to reserve a seat in the next batch.</p>
            <a
              href={buildWhatsAppLink(siteConfig.whatsapp, 'Hello Apeksha Academy, please share upcoming batch details.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700"
            >
              <MessageCircle className="w-4 h-4" />
              Ask on WhatsApp
            </a>
          </div>
        )}

        {/* Academy Batches Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              className="group bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden hover:-translate-y-1"
            >
              <div>
                {/* Top Banner inside card */}
                <div className="relative h-44 overflow-hidden bg-slate-900">
                  <img
                    src={course.imageUrl || FALLBACK_IMAGE}
                    alt={course.title}
                    loading="lazy"
                    decoding="async"
                    onError={(e) => { if (e.currentTarget.src !== FALLBACK_IMAGE) e.currentTarget.src = FALLBACK_IMAGE; }}
                    className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>

                  {course.badge && (
                    <span
                      className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-extrabold shadow-sm text-slate-900"
                      style={{ backgroundColor: theme.secondary }}
                    >
                      {course.badge}
                    </span>
                  )}

                  <div className="absolute bottom-3 left-4 right-4">
                    <span className="text-amber-400 text-xs font-bold tracking-wide uppercase">
                      {course.categoryLabel || 'Academy Batch'}
                    </span>
                    <h3 className="font-extrabold text-lg text-white leading-snug">
                      {course.title}
                    </h3>
                  </div>
                </div>

                {/* Details */}
                <div className="p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold py-2 px-3 bg-slate-50 rounded-xl border border-slate-100">
                    <span className="text-slate-800">Target: {course.ageOrClass}</span>
                    <span className="flex items-center gap-1 text-brand-primary">
                      <Clock className="w-3.5 h-3.5" />
                      {course.timing}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {course.description}
                  </p>

                  {/* Highlights */}
                  {course.features && course.features.length > 0 && (
                    <div className="space-y-2 pt-2">
                      <div className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                        Key Features:
                      </div>
                      <ul className="space-y-1.5 text-xs text-slate-700">
                        {course.features.map((f, i) => (
                          <li key={i} className="flex items-center gap-2">
                            <CheckCircle className="w-3.5 h-3.5 text-brand-primary flex-shrink-0" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-6 pt-0">
                <div className="pt-4 border-t border-slate-100 flex items-center gap-2.5">
                  <button
                    onClick={() => onSelectCourseForEnquiry(course.title)}
                    className="flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold text-white transition-all text-center shadow-md hover:shadow-lg cursor-pointer flex items-center justify-center gap-2"
                    style={{ backgroundColor: theme.primary }}
                  >
                    <span>Book Free Demo Class</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <a
                    href={buildWhatsAppLink(siteConfig.whatsapp, `Hello Apeksha Academy, I am interested in joining ${course.title}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 transition-colors"
                    title="Chat on WhatsApp"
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
