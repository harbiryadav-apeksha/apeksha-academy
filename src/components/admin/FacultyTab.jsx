import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Field, ImageUpload, TabHeader, inputClass } from './ui';
import { Plus, Trash2, Edit3, X, Loader2, Star } from 'lucide-react';

const EMPTY_MEMBER = {
  name: '',
  role: '',
  qualification: '',
  experience: '',
  bio: '',
  photoUrl: '',
  featured: false
};

const toForm = (m) => Object.fromEntries(Object.keys(EMPTY_MEMBER).map(k => [k, m[k] ?? EMPTY_MEMBER[k]]));

const initials = (name) =>
  String(name || '?').trim().split(/\s+/).slice(0, 2).map(w => w[0]?.toUpperCase() || '').join('') || '?';

function Thumb({ member, className }) {
  return member.photoUrl ? (
    <img src={member.photoUrl} alt="" loading="lazy" className={`${className} object-cover object-top`} />
  ) : (
    <div className={`${className} bg-blue-50 text-blue-700 font-extrabold flex items-center justify-center`}>
      {initials(member.name)}
    </div>
  );
}

export default function FacultyTab() {
  const { faculty, addFaculty, updateFaculty, deleteFaculty } = useApp();
  const [editingId, setEditingId] = useState(null); // null = closed, 'new' = adding, otherwise profile id
  const [form, setForm] = useState(EMPTY_MEMBER);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const set = (key) => (e) => setForm(prev => ({ ...prev, [key]: e.target.value }));

  const openNew = (featured = false) => {
    setForm({ ...EMPTY_MEMBER, featured, role: featured ? 'Founder & Director' : '' });
    setEditingId('new');
    setError('');
  };

  const openEdit = (m) => {
    setForm(toForm(m));
    setEditingId(m.id);
    setError('');
  };

  const close = () => {
    setEditingId(null);
    setForm(EMPTY_MEMBER);
  };

  const handleSave = async () => {
    if (!form.name.trim()) {
      setError('Please enter the name.');
      return;
    }
    if (!form.role.trim()) {
      setError('Please enter the designation (e.g. Director, Maths Teacher).');
      return;
    }
    setSaving(true);
    const payload = {
      ...form,
      name: form.name.trim(),
      role: form.role.trim(),
      qualification: form.qualification.trim(),
      experience: form.experience.trim(),
      bio: form.bio.trim()
    };
    const ok = editingId === 'new' ? await addFaculty(payload) : await updateFaculty(editingId, payload);
    setSaving(false);
    if (ok) close();
  };

  const handleDelete = (m) => {
    if (window.confirm(`Delete the profile of "${m.name}"? This cannot be undone. Tip: use "Hidden" to hide it temporarily.`)) {
      deleteFaculty(m.id);
      if (editingId === m.id) close();
    }
  };

  const placeholderCount = faculty.filter(f => /^(Director|Teacher) Name$/.test(f.name || '')).length;

  return (
    <div className="space-y-6 animate-fadeIn">
      <TabHeader
        title="Director & Teachers"
        subtitle="Director ka photo aur message, aur sabhi teachers ka photo, qualification aur parichay yahan se badlein."
        action={
          <button
            onClick={editingId ? close : () => openNew(false)}
            className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-sm flex items-center gap-1.5 cursor-pointer self-start"
          >
            {editingId ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            <span>{editingId ? 'Cancel' : 'Add Teacher'}</span>
          </button>
        }
      />

      {placeholderCount > 0 && !editingId && (
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900 leading-relaxed">
          <b>{placeholderCount} sample profile</b> abhi website par dikh rahe hain ("Director Name" / "Teacher Name").
          Har profile ke aage <b>Edit</b> dabakar asli naam, photo aur details daalein, ya zaroorat na ho to <b>Delete</b> karein.
        </div>
      )}

      {editingId && (
        <div className="p-6 rounded-2xl bg-slate-50 border border-blue-200 space-y-4 animate-fadeIn">
          <h4 className="font-bold text-sm text-blue-900">
            {editingId === 'new' ? 'New Profile' : 'Edit Profile'}
          </h4>

          <div className="flex flex-col sm:flex-row gap-5">
            <div className="flex flex-col items-center gap-2 flex-shrink-0">
              <Thumb member={form} className="w-28 h-32 rounded-2xl border border-slate-200 text-3xl" />
              <ImageUpload
                label=""
                hint="Clear face photo, portrait (khada) style best hai."
                options={{ maxSize: 700, quality: 0.82 }}
                onChange={(url) => setForm(prev => ({ ...prev, photoUrl: url }))}
              />
              {form.photoUrl && (
                <button
                  onClick={() => setForm(prev => ({ ...prev, photoUrl: '' }))}
                  className="text-xs text-rose-600 hover:underline font-semibold cursor-pointer"
                >
                  Remove photo
                </button>
              )}
            </div>

            <div className="flex-1 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="Full Name *">
                  <input type="text" maxLength={80} placeholder="e.g. Mrs. Apeksha Sharma" value={form.name} onChange={set('name')} className={inputClass} />
                </Field>
                <Field label="Designation *">
                  <input type="text" maxLength={80} placeholder="e.g. Director / Maths Teacher" value={form.role} onChange={set('role')} className={inputClass} />
                </Field>
                <Field label="Qualification">
                  <input type="text" maxLength={80} placeholder="e.g. M.Sc., B.Ed." value={form.qualification} onChange={set('qualification')} className={inputClass} />
                </Field>
                <Field label="Experience">
                  <input type="text" maxLength={60} placeholder="e.g. 10+ Years" value={form.experience} onChange={set('experience')} className={inputClass} />
                </Field>
              </div>

              <Field
                label={form.featured ? 'Director\'s Message' : 'About (short introduction)'}
                hint={`${form.bio.length}/800`}
              >
                <textarea
                  rows={form.featured ? 5 : 3}
                  maxLength={800}
                  placeholder={form.featured
                    ? 'Parents ke liye aapka sandesh, school ka vision aur aapka anubhav.'
                    : 'e.g. Teaches Maths for Class 9th-10th with regular tests and doubt sessions.'}
                  value={form.bio}
                  onChange={set('bio')}
                  className={inputClass}
                />
              </Field>

              <label className="flex items-start gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) => setForm(prev => ({ ...prev, featured: e.target.checked }))}
                  className="w-4 h-4 mt-0.5 accent-blue-600"
                />
                <span>
                  Show as Director / Principal
                  <span className="block font-normal text-slate-500">Bada card banega jismein photo ke saath unka message dikhega.</span>
                </span>
              </label>
            </div>
          </div>

          {error && <p className="text-xs font-semibold text-rose-600">{error}</p>}

          <button
            onClick={handleSave}
            disabled={saving}
            className="py-2.5 px-6 rounded-xl font-bold text-xs text-white bg-emerald-600 hover:bg-emerald-700 cursor-pointer disabled:opacity-60 flex items-center gap-2"
          >
            {saving && <Loader2 className="w-4 h-4 animate-spin" />}
            {editingId === 'new' ? 'Publish Profile' : 'Save Changes'}
          </button>
        </div>
      )}

      {faculty.length === 0 && !editingId && (
        <div className="p-8 text-center text-slate-500 bg-slate-50 rounded-2xl text-sm space-y-3">
          <p>No profiles yet. The "Our Team" section is hidden on the website until you add one.</p>
          <button
            onClick={() => openNew(true)}
            className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 cursor-pointer"
          >
            Add Director Profile
          </button>
        </div>
      )}

      <div className="space-y-3">
        {faculty.map((m) => {
          const isLive = m.active !== false;
          return (
            <div
              key={m.id}
              className="p-4 rounded-2xl border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-50 hover:bg-white transition-colors"
            >
              <div className="flex items-center gap-4 w-full sm:w-auto min-w-0">
                <Thumb member={m} className={`w-14 h-16 rounded-xl flex-shrink-0 text-lg ${isLive ? '' : 'grayscale opacity-60'}`} />
                <div className="min-w-0">
                  {m.featured && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-amber-100 text-amber-800">
                      <Star className="w-3 h-3" /> Director Card
                    </span>
                  )}
                  <h4 className="font-bold text-sm text-slate-900 mt-0.5 truncate">{m.name}</h4>
                  <p className="text-xs text-slate-500 truncate">
                    {[m.role, m.qualification, m.experience].filter(Boolean).join(' • ')}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 self-end sm:self-center flex-shrink-0">
                <button
                  onClick={() => updateFaculty(m.id, { active: !isLive })}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${isLive ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'}`}
                  title={isLive ? 'Click to hide from website' : 'Click to show on website'}
                >
                  {isLive ? 'Live' : 'Hidden'}
                </button>
                <button onClick={() => openEdit(m)} className="p-2 rounded-lg text-blue-600 hover:bg-blue-50 cursor-pointer" title="Edit Profile" aria-label={`Edit ${m.name}`}>
                  <Edit3 className="w-4 h-4" />
                </button>
                <button onClick={() => handleDelete(m)} className="p-2 rounded-lg text-rose-600 hover:bg-rose-50 cursor-pointer" title="Delete Profile" aria-label={`Delete ${m.name}`}>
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
