import { useApp } from '../context/AppContext';
import { ShieldCheck, Sparkles, Users, FileCheck, Bus, GraduationCap } from 'lucide-react';

const ICON_MAP = {
  ShieldCheck,
  Sparkles,
  Users,
  FileCheck,
  Bus,
  GraduationCap
};

export default function FacilitiesSection({ navigateTo }) {
  const { facilities, theme } = useApp();

  return (
    <section id="facilities" className="py-16 sm:py-24 bg-slate-50 border-t border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold mb-3"
            style={{ backgroundColor: theme.secondaryLight, color: theme.secondary }}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            Safety, Comfort & Academic Rigor
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            World-Class Facilities for Your Child
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600">
            From safe, monitored playtime for toddlers to calm, focused study spaces for Class 10th & 12th board aspirants.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {facilities.map((fac) => {
            const Icon = ICON_MAP[fac.icon] || ShieldCheck;
            return (
              <div
                key={fac.id}
                className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition-shadow group flex items-start gap-4"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110"
                  style={{ backgroundColor: theme.primaryLight, color: theme.primary }}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-extrabold text-base text-slate-900 group-hover:text-brand-primary transition-colors">
                    {fac.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {fac.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Assurance Banner */}
        <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h3 className="text-lg sm:text-xl font-bold text-slate-900">
              Want to visit our campus before making a decision?
            </h3>
            <p className="text-sm text-slate-600">
              Parents are warmly invited for a live campus tour & interactive session with our head faculty.
            </p>
          </div>
          <a
            href="#admission-form"
            onClick={(e) => { e.preventDefault(); navigateTo('admission-form'); }}
            className="px-6 py-3 rounded-xl font-bold text-sm text-white shadow-md hover:shadow-lg transition-all flex-shrink-0"
            style={{ backgroundColor: theme.primary }}
          >
            Schedule a Free Campus Visit
          </a>
        </div>

      </div>
    </section>
  );
}
