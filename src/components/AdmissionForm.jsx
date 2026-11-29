import { useState, useEffect, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { buildTelLink, buildWhatsAppLink, formatWhatsAppDisplay, isValidIndianMobile } from '../utils/links';
import { Send, MessageCircle, CheckCircle2, Phone, MapPin, Sparkles, AlertCircle, Loader2 } from 'lucide-react';

// Used only if the teacher has not published any courses yet
const FALLBACK_OPTIONS = {
  playschool: [
    'Playgroup (Age 2-3)',
    'Nursery Wing (Age 3-4)',
    'LKG / UKG (Kindergarten)',
    'Daycare & Hobby Club'
  ],
  academy: [
    'Class 1st to 5th (Primary)',
    'Class 6th to 8th (Middle)',
    'Class 9th & 10th (Boards Special)',
    'Class 11th - 12th (Science PCM/PCB)',
    'Class 11th - 12th (Commerce/Arts)'
  ]
};
const NOT_SURE = 'Not sure yet - need guidance';

const emptyForm = (grade) => ({ parentName: '', childName: '', phone: '', grade, message: '' });

const inputClass =
  'w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary bg-white';

export default function AdmissionForm({ enquiryCourse }) {
  const { siteConfig, addLead, theme, courses } = useApp();

  // Options follow the courses the teacher has published, so a "Book Demo" click always matches an option
  const options = useMemo(() => {
    const active = courses.filter(c => c.active !== false && c.title);
    const play = active.filter(c => c.category === 'playschool').map(c => c.title);
    const academy = active.filter(c => c.category === 'academy').map(c => c.title);
    return {
      playschool: play.length ? play : FALLBACK_OPTIONS.playschool,
      academy: academy.length ? academy : FALLBACK_OPTIONS.academy
    };
  }, [courses]);

  const allOptions = useMemo(() => [...options.playschool, ...options.academy, NOT_SURE], [options]);
  const defaultGrade = options.playschool[0] || NOT_SURE;

  const [formData, setFormData] = useState(() => emptyForm(defaultGrade));
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | done | error
  const [honeypot, setHoneypot] = useState('');

  // Pre-select the course when a parent clicks "Apply" / "Book Free Demo" on a card
  useEffect(() => {
    if (!enquiryCourse?.title) return;
    setFormData(prev => ({ ...prev, grade: enquiryCourse.title }));
    setStatus(s => (s === 'done' ? 'idle' : s));
  }, [enquiryCourse]);

  // If the selected option disappears (teacher renamed a course), fall back to a valid one
  useEffect(() => {
    if (!allOptions.includes(formData.grade) && formData.grade !== enquiryCourse?.title) {
      setFormData(prev => ({ ...prev, grade: defaultGrade }));
    }
  }, [allOptions, defaultGrade, formData.grade, enquiryCourse]);

  const update = (field) => (e) => {
    setFormData(prev => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (formData.parentName.trim().length < 2) next.parentName = 'Please enter the parent / guardian name.';
    if (!isValidIndianMobile(formData.phone)) next.phone = 'Please enter a valid 10-digit mobile number.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'submitting') return;
    if (!validate()) return;

    // Bots fill hidden fields; silently pretend success
    if (honeypot) {
      setStatus('done');
      return;
    }

    setStatus('submitting');
    try {
      await addLead({
        parentName: formData.parentName.trim(),
        childName: formData.childName.trim(),
        phone: formData.phone.trim(),
        grade: formData.grade,
        message: formData.message.trim()
      });
      setStatus('done');
    } catch (err) {
      console.error('Lead submit failed:', err);
      setStatus('error');
    }
  };

  const whatsappMessage = [
    'Hello Apeksha Academy!',
    '*New Admission Enquiry:*',
    `- *Parent Name:* ${formData.parentName || 'N/A'}`,
    `- *Child Name:* ${formData.childName || 'N/A'}`,
    `- *Class / Wing:* ${formData.grade}`,
    `- *Phone:* ${formData.phone || 'N/A'}`,
    `- *Note:* ${formData.message || 'I want to schedule a visit.'}`
  ].join('\n');

  const handleWhatsAppDirect = () => {
    window.open(buildWhatsAppLink(siteConfig.whatsapp, whatsappMessage), '_blank', 'noopener,noreferrer');
  };

  const resetForm = () => {
    setStatus('idle');
    setErrors({});
    setFormData(emptyForm(defaultGrade));
  };

  const gradeIsCustom = !allOptions.includes(formData.grade);

  return (
    <section id="admission-form" className="py-16 sm:py-24 bg-gradient-to-b from-white to-slate-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left info column */}
          <div className="lg:col-span-5 space-y-6">
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold"
              style={{ backgroundColor: theme.primaryLight, color: theme.primary }}
            >
              <Sparkles className="w-3.5 h-3.5" />
              {siteConfig.admissionBadge || 'Admissions Open 2026-27'}
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              {siteConfig.admissionHeading || 'Give Your Child the Best Start & Strongest Academic Edge'}
            </h2>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              {siteConfig.admissionSubheading || 'Fill out this quick form. Our head teacher will call you within 2 hours to explain the admission process, batch timings, and fee details.'}
            </p>

            <div className="space-y-4 pt-4 border-t border-slate-200">
              <a href={buildTelLink(siteConfig.phone)} className="flex items-center gap-3 text-slate-700 text-sm group">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 font-semibold">Direct Call</div>
                  <div className="font-bold text-slate-900 group-hover:underline">{siteConfig.phone}</div>
                </div>
              </a>

              <a
                href={buildWhatsAppLink(siteConfig.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-slate-700 text-sm group"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 font-semibold">WhatsApp Desk</div>
                  <div className="font-bold text-slate-900 group-hover:underline">{formatWhatsAppDisplay(siteConfig.whatsapp)}</div>
                </div>
              </a>

              <div className="flex items-center gap-3 text-slate-700 text-sm">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 font-semibold">Campus Address</div>
                  <div className="font-bold text-slate-900">{siteConfig.address}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right form card */}
          <div className="lg:col-span-7">
            <div className="bg-white p-6 sm:p-10 rounded-3xl border border-slate-200 shadow-xl relative overflow-hidden">

              {status === 'done' ? (
                <div className="py-12 text-center space-y-4 animate-fadeIn" role="status">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-extrabold text-slate-900">
                    Thank You, {formData.parentName || 'Parent'}!
                  </h3>
                  <p className="text-slate-600 text-sm max-w-md mx-auto">
                    Your enquiry for <b>{formData.childName || 'your child'}</b> in <b>{formData.grade}</b> has been received. Our team will contact you shortly on <b>{formData.phone}</b>.
                  </p>

                  <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <button
                      onClick={handleWhatsAppDirect}
                      className="px-6 py-3 rounded-xl font-bold text-sm text-white bg-emerald-600 hover:bg-emerald-700 shadow-md flex items-center gap-2 cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Chat with Teacher on WhatsApp Now
                    </button>
                    <button
                      onClick={resetForm}
                      className="px-5 py-3 rounded-xl font-semibold text-xs text-slate-600 hover:bg-slate-100 cursor-pointer"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div className="border-b border-slate-100 pb-4 mb-4">
                    <h3 className="text-xl font-extrabold text-slate-900">
                      Admission / Demo Class Booking Form
                    </h3>
                    <p className="text-xs text-slate-500">
                      Zero admission fees for early registrations • Free 2-day demo class
                    </p>
                  </div>

                  {/* Hidden from humans; catches spam bots */}
                  <input
                    type="text"
                    name="website"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    aria-hidden="true"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="af-parent" className="block text-xs font-bold text-slate-700 mb-1">
                        Parent / Guardian Name *
                      </label>
                      <input
                        id="af-parent"
                        type="text"
                        autoComplete="name"
                        maxLength={80}
                        value={formData.parentName}
                        onChange={update('parentName')}
                        placeholder="e.g. Rajesh Kumar"
                        aria-invalid={Boolean(errors.parentName)}
                        className={`${inputClass} ${errors.parentName ? 'border-rose-400' : 'border-slate-200'}`}
                      />
                      {errors.parentName && <p className="mt-1 text-xs font-semibold text-rose-600">{errors.parentName}</p>}
                    </div>

                    <div>
                      <label htmlFor="af-child" className="block text-xs font-bold text-slate-700 mb-1">
                        Child / Student Name
                      </label>
                      <input
                        id="af-child"
                        type="text"
                        maxLength={80}
                        value={formData.childName}
                        onChange={update('childName')}
                        placeholder="e.g. Aarav Kumar"
                        className={`${inputClass} border-slate-200`}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="af-phone" className="block text-xs font-bold text-slate-700 mb-1">
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        id="af-phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        maxLength={16}
                        value={formData.phone}
                        onChange={update('phone')}
                        placeholder="98765 43210"
                        aria-invalid={Boolean(errors.phone)}
                        className={`${inputClass} ${errors.phone ? 'border-rose-400' : 'border-slate-200'}`}
                      />
                      {errors.phone && <p className="mt-1 text-xs font-semibold text-rose-600">{errors.phone}</p>}
                    </div>

                    <div>
                      <label htmlFor="af-grade" className="block text-xs font-bold text-slate-700 mb-1">
                        Select Wing & Grade / Class *
                      </label>
                      <select
                        id="af-grade"
                        value={formData.grade}
                        onChange={update('grade')}
                        className={`${inputClass} border-slate-200`}
                      >
                        {gradeIsCustom && <option value={formData.grade}>{formData.grade}</option>}
                        <optgroup label="🧸 Play School">
                          {options.playschool.map(opt => <option key={`p-${opt}`} value={opt}>{opt}</option>)}
                        </optgroup>
                        <optgroup label="🎓 Academy (Class 1st-12th)">
                          {options.academy.map(opt => <option key={`a-${opt}`} value={opt}>{opt}</option>)}
                        </optgroup>
                        <option value={NOT_SURE}>{NOT_SURE}</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="af-message" className="block text-xs font-bold text-slate-700 mb-1">
                      Any questions or special requests? (Optional)
                    </label>
                    <textarea
                      id="af-message"
                      rows={3}
                      maxLength={500}
                      value={formData.message}
                      onChange={update('message')}
                      placeholder="e.g. Need transport route information, fee details, or preferred evening batch."
                      className={`${inputClass} border-slate-200`}
                    ></textarea>
                  </div>

                  {status === 'error' && (
                    <div className="flex items-start gap-2 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold" role="alert">
                      <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                      <span>Could not send the form right now (check your internet). Please try again, or tap "Chat on WhatsApp" to send the same details directly.</span>
                    </div>
                  )}

                  <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="w-full sm:flex-1 py-3.5 px-6 rounded-xl font-bold text-sm text-white shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 disabled:cursor-wait"
                      style={{ backgroundColor: theme.primary }}
                    >
                      {status === 'submitting' ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                      <span>{status === 'submitting' ? 'Sending...' : 'Submit Admission Request'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleWhatsAppDirect}
                      className="w-full sm:w-auto py-3.5 px-5 rounded-xl font-bold text-sm text-white bg-emerald-600 hover:bg-emerald-700 shadow-md flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Chat on WhatsApp</span>
                    </button>
                  </div>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
