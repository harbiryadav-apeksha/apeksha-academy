import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Users, Quote, GraduationCap, Briefcase } from 'lucide-react';

const initials = (name) =>
  String(name || '?').trim().split(/\s+/).slice(0, 2).map(w => w[0]?.toUpperCase() || '').join('') || '?';

// Shows the photo, or the person's initials on a soft theme colour when no photo is uploaded
function Avatar({ member, theme, className, textClass }) {
  if (member.photoUrl) {
    return (
      <img
        src={member.photoUrl}
        alt={member.name}
        loading="lazy"
        decoding="async"
        className={`${className} object-cover object-top`}
      />
    );
  }
  return (
    <div
      className={`${className} flex items-center justify-center font-extrabold`}
      style={{ backgroundColor: theme.primaryLight, color: theme.primary }}
      role="img"
      aria-label={member.name}
    >
      <span className={textClass}>{initials(member.name)}</span>
    </div>
  );
}

function Credentials({ member, light }) {
  if (!member.qualification && !member.experience) return null;
  const chip = light
    ? 'bg-white/10 text-white border-white/20'
    : 'bg-slate-50 text-slate-700 border-slate-200';
  return (
    <div className="flex flex-wrap gap-2">
      {member.qualification && (
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-semibold ${chip}`}>
          <GraduationCap className="w-3.5 h-3.5 flex-shrink-0" />
          {member.qualification}
        </span>
      )}
      {member.experience && (
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-semibold ${chip}`}>
          <Briefcase className="w-3.5 h-3.5 flex-shrink-0" />
          {member.experience}
        </span>
      )}
    </div>
  );
}

function TeacherCard({ member, theme }) {
  const [expanded, setExpanded] = useState(false);
  const longBio = (member.bio || '').length > 160;

  return (
    <article className="group bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col hover:-translate-y-1">
      <Avatar member={member} theme={theme} className="w-full aspect-[4/3]" textClass="text-5xl" />
      <div className="p-5 flex-1 flex flex-col gap-3">
        <div>
          <h3 className="font-extrabold text-lg text-slate-900 leading-snug">{member.name}</h3>
          {member.role && (
            <p className="text-sm font-bold" style={{ color: theme.primary }}>{member.role}</p>
          )}
        </div>
        <Credentials member={member} />
        {member.bio && (
          <div className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            <p className={expanded ? '' : 'line-clamp-4'}>{member.bio}</p>
            {longBio && (
              <button
                onClick={() => setExpanded(e => !e)}
                className="mt-1 text-xs font-bold cursor-pointer hover:underline"
                style={{ color: theme.primary }}
                aria-expanded={expanded}
              >
                {expanded ? 'Show less' : 'Read more'}
              </button>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export default function FacultySection() {
  const { faculty, theme, siteConfig } = useApp();

  const active = faculty.filter(f => f.active !== false && f.name);
  if (active.length === 0) return null;

  const leaders = active.filter(f => f.featured);
  const teachers = active.filter(f => !f.featured);
  const gridCols = teachers.length >= 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3';

  return (
    <section id="faculty" className="py-16 sm:py-24 bg-gradient-to-b from-slate-50 to-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center max-w-3xl mx-auto mb-12">
          <span
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold mb-3"
            style={{ backgroundColor: theme.primaryLight, color: theme.primary }}
          >
            <Users className="w-3.5 h-3.5" />
            Our Team
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            {siteConfig.facultyHeading || 'Meet Our Director & Teachers'}
          </h2>
          {siteConfig.facultySubheading && (
            <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed">
              {siteConfig.facultySubheading}
            </p>
          )}
        </div>

        {/* Director / principal message cards */}
        <div className="space-y-6">
          {leaders.map((leader) => (
            <article
              key={leader.id}
              className="grid grid-cols-1 md:grid-cols-5 rounded-3xl overflow-hidden bg-slate-900 text-white shadow-xl"
            >
              <Avatar
                member={leader}
                theme={theme}
                className="w-full h-72 md:h-full md:min-h-[340px] md:col-span-2"
                textClass="text-7xl"
              />
              <div className="md:col-span-3 p-6 sm:p-10 flex flex-col justify-center gap-4">
                <div>
                  {leader.role && (
                    <span
                      className="inline-block px-3 py-1 rounded-full text-xs font-extrabold text-slate-950 mb-2"
                      style={{ backgroundColor: theme.secondary }}
                    >
                      {leader.role}
                    </span>
                  )}
                  <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">{leader.name}</h3>
                </div>
                <Credentials member={leader} light />
                {leader.bio && (
                  <blockquote className="relative pl-8 text-sm sm:text-base text-slate-300 leading-relaxed whitespace-pre-line">
                    <Quote className="absolute left-0 top-0 w-6 h-6 text-amber-400" aria-hidden="true" />
                    {leader.bio}
                  </blockquote>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* Teachers */}
        {teachers.length > 0 && (
          <div className={`grid grid-cols-1 sm:grid-cols-2 ${gridCols} gap-6 ${leaders.length ? 'mt-10' : ''}`}>
            {teachers.map((t) => (
              <TeacherCard key={t.id} member={t} theme={theme} />
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
