import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Field, ImageUpload, TabHeader, inputClass } from './ui';
import { Plus, Trash2, Edit3, X, Loader2 } from 'lucide-react';

const DEFAULT_IMAGES = {
  playschool: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=600&q=80',
  academy: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=600&q=80'
};

// Must match the filter pills in AcademySection
const ACADEMY_GROUPS = [
  { id: 'primary', label: 'Class 1st to 5th' },
  { id: 'middle', label: 'Class 6th to 8th' },
  { id: 'secondary', label: 'Class 9th & 10th (Boards)' },
  { id: 'senior', label: 'Class 11th & 12th' }
];

const EMPTY_COURSE = {
  title: '',
  category: 'playschool',
  subCategory: 'primary',
  categoryLabel: 'Play School',
  ageOrClass: 'Age: 2-4 Years',
  timing: '9:00 AM - 12:00 PM',
  description: '',
  features: 'CCTV Monitored, Activity Toys, Safe Environment',
  badge: 'Popular',
  imageUrl: ''
};

const toForm = (c) => ({
  ...Object.fromEntries(Object.keys(EMPTY_COURSE).map(k => [k, c[k] ?? EMPTY_COURSE[k]])),
  features: Array.isArray(c.features) ? c.features.join(', ') : (c.features || '')
});

const groupLabel = (id) => ACADEMY_GROUPS.find(g => g.id === id)?.label || 'Academy';

export default function CoursesTab() {
  const { courses, addCourse, updateCourse, deleteCourse } = useApp();
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_COURSE);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const set = (key) => (e) => setForm(prev => ({ ...prev, [key]: e.target.value }));

  const setCategory = (category) => {
    setForm(prev => ({
      ...prev,
      category,
      categoryLabel: category === 'playschool' ? 'Play School' : groupLabel(prev.subCategory),
      ...(category === 'academy' && prev.ageOrClass.startsWith('Age') ? { ageOrClass: groupLabel(prev.subCategory), timing: '4:00 PM - 6:30 PM' } : {})
    }));
  };

  const setSubCategory = (subCategory) => {
    setForm(prev => ({ ...prev, subCategory, categoryLabel: groupLabel(subCategory) }));
  };

  const openNew = () => {
    setForm(EMPTY_COURSE);
    setEditingId('new');
    setError('');
  };

  const openEdit = (c) => {
    setForm(toForm(c));
    setEditingId(c.id);
    setError('');
  };

  const close = () => {
    setEditingId(null);
    setForm(EMPTY_COURSE);
  };

  const handleSave = async () => {
    if (!form.title.trim()) {
      setError('Please enter the course title.');
      return;
    }
    setSaving(true);
    const payload = {
      ...form,
      title: form.title.trim(),
      imageUrl: form.imageUrl || DEFAULT_IMAGES[form.category]
    };
    if (payload.category === 'playschool') delete payload.subCategory;
    const ok = editingId === 'new' ? await addCourse(payload) : await updateCourse(editingId, payload);
    setSaving(false);
    if (ok) close();
  };

  const handleDelete = (c) => {
    if (window.confirm(`Delete "${c.title}"? This cannot be undone. Tip: use "Disable" to hide it temporarily.`)) {
      deleteCourse(c.id);
      if (editingId === c.id) close();
    }
  };

  const grouped = [
    { id: 'playschool', label: '🧸 Play School', items: courses.filter(c => c.category === 'playschool') },
    { id: 'academy', label: '🎓 Academy (Class 1st-12th)', items: courses.filter(c => c.category === 'academy') }
  ];

  return (
    <div className="space-y-6 animate-fadeIn">
      <TabHeader
        title="Courses & Batches Manager"
        subtitle="Manage classes for Play School and Academy (1st to 12th)."
        action={
          <button
            onClick={editingId ? close : openNew}
            className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-sm flex items-center gap-1.5 cursor-pointer self-start"
          >
            {editingId ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            <span>{editingId ? 'Cancel' : 'Add New Course / Batch'}</span>
          </button>
        }
      />

      {editingId && (
        <div className="p-6 rounded-2xl bg-slate-50 border border-blue-200 space-y-4 animate-fadeIn">
          <h4 className="font-bold text-sm text-blue-900">
            {editingId === 'new' ? 'New Course / Program Details' : 'Edit Course / Program'}
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <Field label="Wing *">
              <select value={form.category} onChange={(e) => setCategory(e.target.value)} className={inputClass}>
                <option value="playschool">🧸 Play School (Age 2-5)</option>
                <option value="academy">🎓 Academy (Class 1st to 12th)</option>
              </select>
            </Field>

            {form.category === 'academy' && (
              <Field label="Class Group *" hint="Decides which filter tab shows this batch">
                <select value={form.subCategory} onChange={(e) => setSubCategory(e.target.value)} className={inputClass}>
                  {ACADEMY_GROUPS.map(g => <option key={g.id} value={g.id}>{g.label}</option>)}
                </select>
              </Field>
            )}

            <Field label="Course / Class Title *">
              <input type="text" maxLength={100} placeholder="e.g. Nursery Wing or Class 10th Board Target" value={form.title} onChange={set('title')} className={inputClass} />
            </Field>

            <Field label="Target Age / Class">
              <input type="text" maxLength={80} placeholder="e.g. Age: 3-4 Yrs or Class 9th & 10th" value={form.ageOrClass} onChange={set('ageOrClass')} className={inputClass} />
            </Field>

            <Field label="Timings">
              <input type="text" maxLength={60} placeholder="e.g. 4:00 PM - 6:30 PM" value={form.timing} onChange={set('timing')} className={inputClass} />
            </Field>

            <Field label="Badge">
              <input type="text" maxLength={40} placeholder="e.g. Most Popular" value={form.badge} onChange={set('badge')} className={inputClass} />
            </Field>
          </div>

          <Field label="Description">
            <textarea rows={2} maxLength={400} placeholder="Brief description about the learning methodology and support provided." value={form.description} onChange={set('description')} className={inputClass} />
          </Field>

          <Field label="Key Features (comma separated)">
            <input type="text" placeholder="e.g. Daily Worksheets, Weekly Tests, Small Batches" value={form.features} onChange={set('features')} className={inputClass} />
          </Field>

          <div className="flex items-start gap-3">
            <ImageUpload
              label="Course Photo"
              options={{ maxSize: 900, quality: 0.8 }}
              onChange={(url) => setForm(prev => ({ ...prev, imageUrl: url }))}
            />
            {form.imageUrl && (
              <img src={form.imageUrl} alt="Course preview" className="w-20 h-16 rounded-lg object-cover border border-slate-200" />
            )}
          </div>

          {error && <p className="text-xs font-semibold text-rose-600">{error}</p>}

          <button
            onClick={handleSave}
            disabled={saving}
            className="py-2.5 px-6 rounded-xl font-bold text-xs text-white bg-emerald-600 hover:bg-emerald-700 cursor-pointer disabled:opacity-60 flex items-center gap-2"
          >
            {saving && <Loader2 className="w-4 h-4 animate-spin" />}
            {editingId === 'new' ? 'Publish Program Live' : 'Save Changes'}
          </button>
        </div>
      )}

      {grouped.map(group => (
        <div key={group.id} className="space-y-3">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
            {group.label} ({group.items.length})
          </h4>
          {group.items.length === 0 && (
            <p className="p-4 text-center text-xs text-slate-400 bg-slate-50 rounded-xl">No courses in this wing yet.</p>
          )}
          {group.items.map((c) => {
            const isActive = c.active !== false;
            return (
              <div
                key={c.id}
                className="p-4 rounded-2xl border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-50 hover:bg-white transition-colors"
              >
                <div className="flex items-center gap-4 w-full sm:w-auto min-w-0">
                  <img
                    src={c.imageUrl || DEFAULT_IMAGES[c.category] || DEFAULT_IMAGES.academy}
                    alt=""
                    loading="lazy"
                    className={`w-16 h-16 rounded-xl object-cover flex-shrink-0 ${isActive ? '' : 'grayscale opacity-60'}`}
                  />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      {c.category === 'academy' && (
                        <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-blue-100 text-blue-700">
                          {groupLabel(c.subCategory)}
                        </span>
                      )}
                      <span className="text-xs font-semibold text-slate-500">{c.ageOrClass}</span>
                    </div>
                    <h4 className="font-bold text-sm text-slate-900 mt-1 truncate">{c.title}</h4>
                    <p className="text-xs text-slate-500">Timings: {c.timing}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center flex-shrink-0">
                  <button
                    onClick={() => updateCourse(c.id, { active: !isActive })}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${isActive ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'}`}
                    title={isActive ? 'Click to hide from website' : 'Click to show on website'}
                  >
                    {isActive ? 'Active' : 'Disabled'}
                  </button>
                  <button onClick={() => openEdit(c)} className="p-2 rounded-lg text-blue-600 hover:bg-blue-50 cursor-pointer" title="Edit Course" aria-label={`Edit ${c.title}`}>
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button onClick={() => handleDelete(c)} className="p-2 rounded-lg text-rose-600 hover:bg-rose-50 cursor-pointer" title="Delete Course" aria-label={`Delete ${c.title}`}>
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
