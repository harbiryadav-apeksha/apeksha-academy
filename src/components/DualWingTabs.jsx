import { useApp } from '../context/AppContext';
import { Sparkles, Baby, GraduationCap, LayoutGrid } from 'lucide-react';

const TABS = [
  { id: 'all', label: 'View All Offerings', icon: LayoutGrid, count: 'Play School + Coaching' },
  { id: 'playschool', label: 'Play School Wing', icon: Baby, count: 'Ages 2 to 5.5 Yrs' },
  { id: 'academy', label: 'Academy & Coaching Wing', icon: GraduationCap, count: 'Classes 1st to 12th' }
];

// Clicking a wing filters the page and scrolls to that wing. "View All" scrolls to the first wing.
export default function DualWingTabs({ activeTab, navigateTo }) {
  const { theme } = useApp();

  return (
    <section className="bg-slate-100/90 py-6 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white text-slate-800 shadow-sm border border-slate-200">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            Two Wings, One Trusted Campus
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
            Choose What You Are Looking For
          </h2>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-3xl mx-auto">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => navigateTo(tab.id === 'all' ? 'playschool' : tab.id, tab.id)}
                aria-pressed={isSelected}
                className={`w-full sm:w-auto flex-1 flex items-center gap-3 px-5 py-3.5 rounded-2xl font-bold transition-all duration-200 cursor-pointer text-left border ${
                  isSelected
                    ? 'bg-white shadow-md scale-[1.02]'
                    : 'bg-white/60 hover:bg-white text-slate-600 border-slate-200/80'
                }`}
                style={isSelected ? { borderColor: theme.primary } : undefined}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                    isSelected ? 'text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                  style={isSelected ? { backgroundColor: theme.primary } : undefined}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-extrabold text-slate-900">{tab.label}</div>
                  <div className="text-xs text-slate-500 font-medium">{tab.count}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
