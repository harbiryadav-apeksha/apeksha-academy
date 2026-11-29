import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Field, ImageUpload, TabHeader, inputClass } from './ui';
import { Plus, Trash2, Edit3, X, Loader2 } from 'lucide-react';

const DEFAULT_IMAGE = 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80';

const LINK_OPTIONS = [
  { value: '#admission-form', label: 'Admission Form' },
  { value: '#playschool', label: 'Play School Section' },
  { value: '#academy', label: 'Academy Section' },
  { value: '#facilities', label: 'Facilities Section' },
  { value: 'tel:', label: 'Call School Phone' }
];

const EMPTY_BANNER = {
  title: '',
  subtitle: '',
  badge: '🌟 New Announcement',
  ctaText: 'Enquire Now',
  ctaLink: '#admission-form',
  secondaryCtaText: '',
  secondaryCtaLink: '#playschool',
  imageUrl: '',
  category: 'playschool'
};

const pickFields = (b) => Object.fromEntries(Object.keys(EMPTY_BANNER).map(k => [k, b[k] ?? EMPTY_BANNER[k]]));

// Older banners may store "tel:+91..." links; show them as the "Call" option
const normalizeLink = (link) => (link?.startsWith('tel:') ? 'tel:' : link);

export default function BannersTab() {
  const { banners, addBanner, updateBanner, deleteBanner } = useApp();
  const [editingId, setEditingId] = useState(null); // null = closed, 'new' = adding, otherwise banner id
  const [form, setForm] = useState(EMPTY_BANNER);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const set = (key) => (e) => setForm(prev => ({ ...prev, [key]: e.target.value }));

  const openNew = () => {
    setForm(EMPTY_BANNER);
    setEditingId('new');
    setError('');
  };

  const openEdit = (b) => {
    const fields = pickFields(b);
    setForm({ ...fields, ctaLink: normalizeLink(fields.ctaLink), secondaryCtaLink: normalizeLink(fields.secondaryCtaLink) });
    setEditingId(b.id);
    setError('');
  };

  const close = () => {
    setEditingId(null);
    setForm(EMPTY_BANNER);
  };

  const handleSave = async () => {
    if (!form.title.trim()) {
      setError('Please provide a banner title.');
      return;
    }
    setSaving(true);
    const payload = { ...form, title: form.title.trim(), imageUrl: form.imageUrl || DEFAULT_IMAGE };
    const ok = editingId === 'new' ? await addBanner(payload) : await updateBanner(editingId, payload);
    setSaving(false);
    if (ok) close();
  };

  const handleDelete = (b) => {
    if (window.confirm(`Delete banner "${b.title}"? This cannot be undone.`)) {
      deleteBanner(b.id);
      if (editingId === b.id) close();
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <TabHeader
        title="Top Slider Banners Manager"
        subtitle="Add promotional banners for admissions, festival greetings, or new batches."
        action={
          <button
            onClick={editingId ? close : openNew}
            className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-sm flex items-center gap-1.5 cursor-pointer self-start"
          >
            {editingId ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            <span>{editingId ? 'Cancel' : 'Add New Banner'}</span>
          </button>
        }
      />

      {editingId && (
        <div className="p-6 rounded-2xl bg-slate-50 border border-blue-200 space-y-4 animate-fadeIn">
          <h4 className="font-bold text-sm text-blue-900">
            {editingId === 'new' ? 'Create New Banner Slide' : 'Edit Banner Slide'}
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Banner Heading / Title *">
              <input type="text" maxLength={120} placeholder="e.g. Admissions Open for Nursery & 10th Boards" value={form.title} onChange={set('title')} className={inputClass} />
            </Field>
            <Field label="Top Badge">
              <input type="text" maxLength={60} placeholder="e.g. 🌟 Limited Seats Available" value={form.badge} onChange={set('badge')} className={inputClass} />
            </Field>
          </div>

          <Field label="Subtitle / Description">
            <textarea rows={2} maxLength={300} placeholder="e.g. Enroll today to get free demo classes." value={form.subtitle} onChange={set('subtitle')} className={inputClass} />
          </Field>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Field label="Main Button Text">
              <input type="text" maxLength={40} value={form.ctaText} onChange={set('ctaText')} className={inputClass} />
            </Field>
            <Field label="Main Button Opens">
              <select value={form.ctaLink} onChange={set('ctaLink')} className={inputClass}>
                {LINK_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </Field>
            <Field label="Second Button Text" hint="Leave empty to hide">
              <input type="text" maxLength={40} value={form.secondaryCtaText} onChange={set('secondaryCtaText')} className={inputClass} />
            </Field>
            <Field label="Second Button Opens">
              <select value={form.secondaryCtaLink} onChange={set('secondaryCtaLink')} className={inputClass}>
                {LINK_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </Field>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
            <Field label="Target Wing">
              <select value={form.category} onChange={set('category')} className={inputClass}>
                <option value="playschool">Play School Wing</option>
                <option value="academy">Academy Wing (1st-12th)</option>
              </select>
            </Field>
            <div className="flex items-start gap-3">
              <ImageUpload
                label="Banner Photo"
                hint="Wide landscape photo works best."
                options={{ maxSize: 1600, quality: 0.78 }}
                onChange={(url) => setForm(prev => ({ ...prev, imageUrl: url }))}
              />
              {form.imageUrl && (
                <img src={form.imageUrl} alt="Banner preview" className="w-24 h-16 rounded-lg object-cover border border-slate-200" />
              )}
            </div>
          </div>

          {error && <p className="text-xs font-semibold text-rose-600">{error}</p>}

          <button
            onClick={handleSave}
            disabled={saving}
            className="py-2.5 px-6 rounded-xl font-bold text-xs text-white bg-emerald-600 hover:bg-emerald-700 cursor-pointer disabled:opacity-60 flex items-center gap-2"
          >
            {saving && <Loader2 className="w-4 h-4 animate-spin" />}
            {editingId === 'new' ? 'Publish Banner Now' : 'Save Changes'}
          </button>
        </div>
      )}

      {banners.length === 0 && (
        <div className="p-8 text-center text-slate-400 bg-slate-50 rounded-2xl text-sm">
          No banners yet. The top slider is hidden until you add one.
        </div>
      )}

      <div className="space-y-3">
        {banners.map((b) => {
          const isLive = b.active !== false;
          return (
            <div
              key={b.id}
              className="p-4 rounded-2xl border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-50 hover:bg-white transition-colors"
            >
              <div className="flex items-center gap-4 w-full sm:w-auto min-w-0">
                <img
                  src={b.imageUrl || DEFAULT_IMAGE}
                  alt=""
                  loading="lazy"
                  className={`w-20 h-14 rounded-xl object-cover flex-shrink-0 ${isLive ? '' : 'grayscale opacity-60'}`}
                />
                <div className="min-w-0">
                  <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-blue-100 text-blue-700">
                    {b.category === 'academy' ? '🎓 Academy' : '🧸 Play School'}
                  </span>
                  <h4 className="font-bold text-sm text-slate-900 mt-0.5 truncate">{b.title}</h4>
                  <p className="text-xs text-slate-500 line-clamp-1">{b.subtitle}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 self-end sm:self-center flex-shrink-0">
                <button
                  onClick={() => updateBanner(b.id, { active: !isLive })}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${isLive ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'}`}
                  title={isLive ? 'Click to hide from website' : 'Click to show on website'}
                >
                  {isLive ? 'Live' : 'Hidden'}
                </button>
                <button onClick={() => openEdit(b)} className="p-2 rounded-lg text-blue-600 hover:bg-blue-50 cursor-pointer" title="Edit Banner" aria-label={`Edit ${b.title}`}>
                  <Edit3 className="w-4 h-4" />
                </button>
                <button onClick={() => handleDelete(b)} className="p-2 rounded-lg text-rose-600 hover:bg-rose-50 cursor-pointer" title="Delete Banner" aria-label={`Delete ${b.title}`}>
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
