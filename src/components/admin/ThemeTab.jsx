import { useApp } from '../../context/AppContext';
import { THEME_PRESETS } from '../../data/defaultData';
import { HexColorField } from './ui';
import { Check, Sparkles } from 'lucide-react';

export default function ThemeTab() {
  const { theme, setThemePreset, setCustomColors } = useApp();

  return (
    <div className="space-y-8 animate-fadeIn">
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          1-Click Theme Switcher
        </div>
        <h3 className="text-xl font-extrabold text-slate-900">
          Website Color Themes (Click to Change Instantly)
        </h3>
        <p className="text-xs sm:text-sm text-slate-500">
          Agar koi color pasand na aaye, bas ek bar click karein aur poori website ka look turant badal jayega!
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {THEME_PRESETS.map((preset) => {
          const isSelected = theme.id === preset.id;
          return (
            <button
              type="button"
              key={preset.id}
              onClick={() => setThemePreset(preset.id)}
              aria-pressed={isSelected}
              className={`p-4 rounded-2xl border-2 transition-all cursor-pointer relative group flex flex-col justify-between text-left ${isSelected
                ? 'border-blue-600 bg-blue-50/40 shadow-md ring-2 ring-blue-600/20'
                : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }`}
            >
              <div className="w-full">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-bold text-sm text-slate-900 group-hover:text-blue-600">
                    {preset.name}
                  </span>
                  {isSelected && (
                    <span className="flex items-center gap-1 text-[11px] font-bold text-blue-600 bg-blue-100 px-2 py-0.5 rounded-full flex-shrink-0">
                      <Check className="w-3 h-3" /> Selected
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2 mb-2">
                  {[
                    { c: preset.primary, l: 'P', dark: false },
                    { c: preset.secondary, l: 'S', dark: true }
                  ].map(s => (
                    <span
                      key={s.l}
                      className={`w-7 h-7 rounded-full shadow-xs border border-black/10 flex items-center justify-center text-[9px] font-bold ${s.dark ? 'text-slate-950' : 'text-white'}`}
                      style={{ backgroundColor: s.c }}
                    >
                      {s.l}
                    </span>
                  ))}
                  <span className="text-xs text-slate-500 font-medium ml-2" style={{ fontFamily: preset.font }}>
                    Font: {preset.font}
                  </span>
                </div>
              </div>

              <span className="text-[11px] font-semibold text-slate-400 mt-2 block">
                {preset.badge}
              </span>
            </button>
          );
        })}
      </div>

      <div className="pt-6 border-t border-slate-200">
        <h4 className="text-sm font-bold text-slate-900 mb-1">
          Ya Apna Custom Favorite Color Chunein:
        </h4>
        <p className="text-xs text-slate-500 mb-4">
          Tip: Dark colors choose karein taaki buttons par white text saaf dikhe.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <HexColorField
            label="Primary (Buttons / Header)"
            value={theme.primary}
            onChange={(v) => setCustomColors({ primary: v })}
          />
          <HexColorField
            label="Secondary (Gold Highlight)"
            value={theme.secondary}
            onChange={(v) => setCustomColors({ secondary: v })}
          />
          <div>
            <span className="block text-xs font-semibold text-slate-700 mb-1">Font Style</span>
            <select
              value={theme.font || 'Plus Jakarta Sans'}
              onChange={(e) => setCustomColors({ font: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white font-medium"
            >
              <option value="Plus Jakarta Sans">Plus Jakarta Sans (Modern)</option>
              <option value="Fredoka">Fredoka (Playful)</option>
              <option value="Outfit">Outfit (Academic)</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
