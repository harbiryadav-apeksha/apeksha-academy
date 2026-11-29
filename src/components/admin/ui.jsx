import { useState, useEffect } from 'react';
import { compressImage } from '../../utils/image';
import { Loader2, Upload } from 'lucide-react';

export const inputClass =
  'w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500';

export function Field({ label, hint, children, className = '' }) {
  return (
    <label className={`block ${className}`}>
      <span className="block text-xs font-bold text-slate-700 mb-1">{label}</span>
      {children}
      {hint && <span className="block text-[11px] text-slate-400 mt-1">{hint}</span>}
    </label>
  );
}

export function TabHeader({ title, subtitle, action }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div>
        <h3 className="text-xl font-extrabold text-slate-900">{title}</h3>
        {subtitle && <p className="text-xs sm:text-sm text-slate-500">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

// File picker that compresses the image before handing back a data URL
export function ImageUpload({ label, onChange, options, hint }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setError('');
    setBusy(true);
    try {
      onChange(await compressImage(file, options));
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <span className="block text-xs font-bold text-slate-700 mb-1">{label}</span>
      <label className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-semibold cursor-pointer">
        {busy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
        <span>{busy ? 'Processing...' : 'Choose Photo'}</span>
        <input type="file" accept="image/*" onChange={handleFile} className="sr-only" disabled={busy} />
      </label>
      {hint && <span className="block text-[11px] text-slate-400 mt-1">{hint}</span>}
      {error && <p className="text-xs text-rose-600 font-semibold mt-1">{error}</p>}
    </div>
  );
}

const HEX = /^#[0-9a-fA-F]{6}$/;

// Colour picker + text box. The text box only applies the colour once it is a full #RRGGBB value.
export function HexColorField({ label, value, onChange }) {
  const [text, setText] = useState(value);
  useEffect(() => setText(value), [value]);

  return (
    <div>
      <span className="block text-xs font-semibold text-slate-700 mb-1">{label}</span>
      <div className="flex items-center gap-2">
        <input
          type="color"
          value={HEX.test(value) ? value : '#000000'}
          onChange={(e) => onChange(e.target.value)}
          className="w-10 h-10 rounded-lg cursor-pointer border border-slate-300 p-0.5"
          aria-label={label}
        />
        <input
          type="text"
          value={text}
          maxLength={7}
          onChange={(e) => {
            const v = e.target.value.startsWith('#') ? e.target.value : '#' + e.target.value;
            setText(v);
            if (HEX.test(v)) onChange(v);
          }}
          onBlur={() => !HEX.test(text) && setText(value)}
          className={`w-28 px-2.5 py-1.5 text-xs font-mono rounded border ${HEX.test(text) ? 'border-slate-200' : 'border-rose-300'}`}
        />
      </div>
    </div>
  );
}
