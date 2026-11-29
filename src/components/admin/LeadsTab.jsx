import { useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { buildTelLink, buildWhatsAppLink } from '../../utils/links';
import { TabHeader } from './ui';
import { MessageCircle, Phone, Trash2, Download, Search } from 'lucide-react';

const STATUSES = ['New', 'Contacted', 'Visited', 'Enrolled', 'Not Interested'];

const STATUS_STYLES = {
  New: 'bg-amber-100 text-amber-800 border-amber-200',
  Contacted: 'bg-blue-100 text-blue-800 border-blue-200',
  Visited: 'bg-violet-100 text-violet-800 border-violet-200',
  Enrolled: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  'Not Interested': 'bg-slate-100 text-slate-600 border-slate-200'
};

const csvCell = (value) => {
  let v = String(value ?? '');
  // Stop spreadsheet apps from running formulas typed into the public form
  if (/^[=+\-@]/.test(v)) v = "'" + v;
  return `"${v.replace(/"/g, '""')}"`;
};

export default function LeadsTab() {
  const { leads, deleteLead, updateLeadStatus, siteConfig } = useApp();
  const [statusFilter, setStatusFilter] = useState('All');
  const [query, setQuery] = useState('');

  const counts = useMemo(() => {
    const c = { All: leads.length };
    STATUSES.forEach(s => { c[s] = leads.filter(l => (l.status || 'New') === s).length; });
    return c;
  }, [leads]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return leads.filter(l => {
      if (statusFilter !== 'All' && (l.status || 'New') !== statusFilter) return false;
      if (!q) return true;
      return [l.parentName, l.childName, l.phone, l.grade, l.message].some(v => String(v || '').toLowerCase().includes(q));
    });
  }, [leads, statusFilter, query]);

  const exportCsv = () => {
    const header = ['Date', 'Parent Name', 'Child Name', 'Phone', 'Class / Wing', 'Status', 'Message'];
    const rows = visible.map(l => [l.date, l.parentName, l.childName, l.phone, l.grade, l.status || 'New', l.message]);
    const csv = [header, ...rows].map(r => r.map(csvCell).join(',')).join('\r\n');
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `admission-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDelete = (lead) => {
    if (window.confirm(`Delete the enquiry from ${lead.parentName || 'this parent'}? This cannot be undone.`)) {
      deleteLead(lead.id);
    }
  };

  const school = siteConfig.schoolName || 'Apeksha Academy';

  return (
    <div className="space-y-5 animate-fadeIn">
      <TabHeader
        title="Admission Inquiries & Parent Leads"
        subtitle="Jab koi parent form bharega, unka number aur details yahan real-time dikhegi."
        action={
          leads.length > 0 && (
            <button
              onClick={exportCsv}
              className="px-4 py-2 rounded-xl text-xs font-bold text-slate-800 bg-slate-100 hover:bg-slate-200 border border-slate-200 flex items-center gap-1.5 cursor-pointer self-start"
            >
              <Download className="w-4 h-4" />
              Download Excel (CSV)
            </button>
          )
        }
      />

      {leads.length === 0 ? (
        <div className="p-8 text-center text-slate-400 bg-slate-50 rounded-2xl text-sm">
          No enquiries yet. When parents submit the admission form, they will appear here.
        </div>
      ) : (
        <>
          <div className="flex flex-col lg:flex-row lg:items-center gap-3">
            <div className="flex flex-wrap gap-1.5">
              {['All', ...STATUSES].map(s => (
                <button
                  key={s}
                  onClick={() => setStatusFilter(s)}
                  aria-pressed={statusFilter === s}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${statusFilter === s ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                >
                  {s} ({counts[s]})
                </button>
              ))}
            </div>
            <label className="relative lg:ml-auto">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search name, phone, class"
                className="pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs w-full lg:w-64"
              />
            </label>
          </div>

          <div className="overflow-x-auto border border-slate-200 rounded-2xl">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="bg-slate-100 text-slate-900 font-bold border-b border-slate-200">
                <tr>
                  <th className="p-3.5">Date</th>
                  <th className="p-3.5">Parent & Child</th>
                  <th className="p-3.5">Class / Wing</th>
                  <th className="p-3.5">Contact</th>
                  <th className="p-3.5">Message</th>
                  <th className="p-3.5">Status</th>
                  <th className="p-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {visible.map((lead) => {
                  const status = lead.status || 'New';
                  return (
                    <tr key={lead.id} className="hover:bg-slate-50 align-top">
                      <td className="p-3.5 text-slate-500 whitespace-nowrap">{lead.date}</td>
                      <td className="p-3.5">
                        <div className="font-bold text-slate-900">{lead.parentName}</div>
                        <div className="text-[11px] text-slate-500">Child: {lead.childName || 'N/A'}</div>
                      </td>
                      <td className="p-3.5 font-semibold text-blue-700">{lead.grade}</td>
                      <td className="p-3.5 font-mono whitespace-nowrap">{lead.phone}</td>
                      <td className="p-3.5 max-w-xs text-slate-600 whitespace-pre-line break-words">{lead.message || '—'}</td>
                      <td className="p-3.5">
                        <select
                          value={status}
                          onChange={(e) => updateLeadStatus(lead.id, e.target.value)}
                          className={`px-2 py-1 rounded-lg border text-[11px] font-bold cursor-pointer ${STATUS_STYLES[status] || STATUS_STYLES.New}`}
                          aria-label={`Status for ${lead.parentName}`}
                        >
                          {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </td>
                      <td className="p-3.5 text-right whitespace-nowrap">
                        <div className="flex items-center justify-end gap-2">
                          <a
                            href={buildWhatsAppLink(lead.phone, `Hello ${lead.parentName || ''}, this is ${school} regarding your admission enquiry for ${lead.grade || 'your child'}.`)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 rounded-lg bg-emerald-100 text-emerald-700 hover:bg-emerald-200"
                            title="WhatsApp Parent"
                          >
                            <MessageCircle className="w-4 h-4" />
                          </a>
                          <a
                            href={buildTelLink(lead.phone)}
                            className="p-1.5 rounded-lg bg-blue-100 text-blue-700 hover:bg-blue-200"
                            title="Call Parent"
                          >
                            <Phone className="w-4 h-4" />
                          </a>
                          <button
                            onClick={() => handleDelete(lead)}
                            className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50 cursor-pointer"
                            title="Delete Enquiry"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
                {visible.length === 0 && (
                  <tr>
                    <td colSpan={7} className="p-6 text-center text-slate-400">No enquiries match this filter.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
