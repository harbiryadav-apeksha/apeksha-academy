import { useApp } from '../../context/AppContext';
import { TabHeader } from './ui';
import { Download, RotateCcw, Cloud, CloudOff } from 'lucide-react';

export default function BackupTab() {
  const { exportData, resetToDefaults, isFirebaseConnected } = useApp();

  return (
    <div className="space-y-6 animate-fadeIn">
      <TabHeader
        title="Backup & Cloud Status"
        subtitle="Download a copy of your website data and check the cloud connection."
      />

      <div
        className={`p-5 rounded-2xl border flex items-start gap-3 ${isFirebaseConnected ? 'bg-emerald-50 border-emerald-200' : 'bg-amber-50 border-amber-200'}`}
      >
        {isFirebaseConnected
          ? <Cloud className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
          : <CloudOff className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />}
        <div className="text-xs leading-relaxed">
          <h4 className={`font-bold text-sm ${isFirebaseConnected ? 'text-emerald-900' : 'text-amber-900'}`}>
            {isFirebaseConnected ? 'Connected to Google Firebase Cloud' : 'Cloud not reachable right now'}
          </h4>
          <p className={isFirebaseConnected ? 'text-emerald-800' : 'text-amber-800'}>
            {isFirebaseConnected
              ? 'Har change (colors, banners, courses, enquiries) turant cloud par save hota hai aur sabhi visitors ko live dikhta hai.'
              : 'Internet check karein. Changes is device par dikhenge aur connection aate hi cloud par sync ho jayenge.'}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
          <h4 className="font-bold text-sm text-slate-900 flex items-center gap-2">
            <Download className="w-4 h-4 text-blue-600" />
            Download Website Data Backup
          </h4>
          <p className="text-xs text-slate-500">
            Export banners, courses, theme colors, and parent enquiries into a JSON file on your computer.
          </p>
          <button
            onClick={exportData}
            className="py-2.5 px-4 rounded-xl font-bold text-xs text-white bg-blue-600 hover:bg-blue-700 cursor-pointer flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            Download Backup (.json)
          </button>
        </div>

        <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
          <h4 className="font-bold text-sm text-slate-900 flex items-center gap-2">
            <RotateCcw className="w-4 h-4 text-amber-600" />
            Reset Theme Colors to Default
          </h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            Revert website colors to the default royal blue & gold palette.{' '}
            <span className="font-bold text-emerald-700">Courses, banners and enquiries are not touched.</span>
          </p>
          <button
            onClick={resetToDefaults}
            className="py-2.5 px-4 rounded-xl font-bold text-xs text-slate-800 bg-amber-100 hover:bg-amber-200 border border-amber-300 cursor-pointer flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            Reset Theme Colors Only
          </button>
        </div>
      </div>
    </div>
  );
}
