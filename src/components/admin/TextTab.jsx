import { useApp } from '../../context/AppContext';
import { INITIAL_DATA } from '../../data/defaultData';
import { Field, ImageUpload, TabHeader, inputClass } from './ui';
import { Image as ImageIcon } from 'lucide-react';

export default function TextTab() {
  const { siteConfig, updateSiteConfig, updateLogo } = useApp();

  const text = (key, fallback = '') => ({
    value: siteConfig[key] ?? fallback,
    onChange: (e) => updateSiteConfig({ [key]: e.target.value })
  });

  const stats = siteConfig.stats?.length ? siteConfig.stats : INITIAL_DATA.siteConfig.stats;
  const updateStat = (index, field, value) => {
    const next = stats.map((s, i) => (i === index ? { ...s, [field]: value } : s));
    updateSiteConfig({ stats: next });
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <TabHeader
        title="Logo & School Text Customizer"
        subtitle="Change school name, tagline, logo, notice, contact details and section headings. Changes save automatically."
      />

      {/* Logo */}
      <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
        <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
          <ImageIcon className="w-4 h-4 text-blue-600" />
          School Logo
        </h4>
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="w-24 h-24 rounded-2xl bg-white border border-slate-200 p-2 flex items-center justify-center overflow-hidden shadow-sm flex-shrink-0">
            <img src={siteConfig.logoUrl || '/logo-icon.svg'} alt="Current logo" className="w-full h-full object-contain" />
          </div>
          <div className="space-y-2 flex-1">
            <ImageUpload
              label="Upload Logo from Computer / Phone"
              hint="Square PNG with transparent background looks best."
              options={{ maxSize: 320, type: 'image/png' }}
              onChange={updateLogo}
            />
            {siteConfig.logoUrl && (
              <button onClick={() => updateLogo('')} className="text-xs text-rose-600 hover:underline font-semibold cursor-pointer">
                Reset to Default Emblem
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="School / Academy Name">
          <input type="text" maxLength={60} {...text('schoolName')} className={`${inputClass} font-semibold`} />
        </Field>
        <Field label="Main Tagline">
          <input type="text" maxLength={120} {...text('tagline')} className={inputClass} />
        </Field>
      </div>

      {/* Notice */}
      <div className="p-4 rounded-2xl border border-slate-200 space-y-3">
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-bold text-slate-700">Top Notice Bar (scrolling text)</span>
          <label className="flex items-center gap-2 text-xs font-semibold text-slate-600 cursor-pointer">
            <input
              type="checkbox"
              checked={siteConfig.showAnnouncement !== false}
              onChange={(e) => updateSiteConfig({ showAnnouncement: e.target.checked })}
              className="w-4 h-4 accent-blue-600"
            />
            Show notice
          </label>
        </div>
        <input type="text" maxLength={300} {...text('announcementText')} className={inputClass} />
      </div>

      {/* Contact */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Phone Call Number">
          <input type="tel" {...text('phone')} className={inputClass} />
        </Field>
        <Field label="WhatsApp Number" hint="With country code, e.g. 919876543210">
          <input type="tel" {...text('whatsapp')} className={inputClass} />
        </Field>
        <Field label="Email Address">
          <input type="email" {...text('email')} className={inputClass} />
        </Field>
        <Field label="Opening Hours">
          <input type="text" {...text('openingHours')} className={inputClass} />
        </Field>
      </div>

      <Field label="School Address">
        <input type="text" {...text('address')} className={inputClass} />
      </Field>

      {/* Stats */}
      <div className="pt-4 border-t border-slate-200">
        <h4 className="text-sm font-bold text-slate-900 mb-3">Banner Statistics Strip</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {stats.map((st, i) => (
            <div key={i} className="flex gap-2">
              <input
                type="text"
                value={st.value}
                onChange={(e) => updateStat(i, 'value', e.target.value)}
                className={`${inputClass} w-24 flex-shrink-0 font-bold`}
                aria-label={`Statistic ${i + 1} value`}
              />
              <input
                type="text"
                value={st.label}
                onChange={(e) => updateStat(i, 'label', e.target.value)}
                className={inputClass}
                aria-label={`Statistic ${i + 1} label`}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Section headings */}
      <div className="pt-4 border-t border-slate-200 space-y-3">
        <h4 className="text-sm font-bold text-slate-900">Section Headings</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Play School Heading">
            <input type="text" {...text('playSchoolHeading')} className={inputClass} />
          </Field>
          <Field label="Academy Heading">
            <input type="text" {...text('academyHeading')} className={inputClass} />
          </Field>
          <Field label="Play School Description">
            <textarea rows={2} {...text('playSchoolSubheading')} className={inputClass} />
          </Field>
          <Field label="Academy Description">
            <textarea rows={2} {...text('academySubheading')} className={inputClass} />
          </Field>
          <Field label="Director & Teachers Heading">
            <input type="text" {...text('facultyHeading')} className={inputClass} />
          </Field>
          <Field label="Director & Teachers Description">
            <textarea rows={2} {...text('facultySubheading')} className={inputClass} />
          </Field>
        </div>
      </div>

      <div className="pt-4 border-t border-slate-200 space-y-3">
        <h4 className="text-sm font-bold text-slate-900">Admission Form Section</h4>
        <Field label="Badge (e.g. Admissions Open 2026-27)">
          <input type="text" {...text('admissionBadge', 'Admissions Open 2026-27')} className={inputClass} />
        </Field>
        <Field label="Main Heading">
          <input type="text" {...text('admissionHeading', 'Give Your Child the Best Start & Strongest Academic Edge')} className={inputClass} />
        </Field>
        <Field label="Description">
          <textarea
            rows={2}
            {...text('admissionSubheading', 'Fill out this quick form. Our head teacher will call you within 2 hours to explain the admission process, batch timings, and fee details.')}
            className={inputClass}
          />
        </Field>
      </div>
    </div>
  );
}
