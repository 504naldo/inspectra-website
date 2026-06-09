import { CheckCircle, AlertCircle, Clock, Camera } from 'lucide-react'

const MOCK_INSPECTIONS = [
  { id: 'INS-0091', site: 'Tower A — Floor 12', status: 'complete', findings: 2, date: 'Today, 09:14' },
  { id: 'INS-0090', site: 'Warehouse B — Bay 3', status: 'in-progress', findings: 5, date: 'Today, 08:30' },
  { id: 'INS-0089', site: 'Office Campus — Roof', status: 'review', findings: 1, date: 'Yesterday' },
  { id: 'INS-0088', site: 'Substation C', status: 'complete', findings: 0, date: 'Yesterday' },
]

const STATUS_CONFIG: Record<string, { label: string; color: string; icon: typeof CheckCircle }> = {
  complete:     { label: 'Complete',     color: 'text-emerald-400 bg-emerald-400/10', icon: CheckCircle },
  'in-progress':{ label: 'In Progress',  color: 'text-amber-400 bg-amber-400/10',    icon: Clock },
  review:       { label: 'In Review',    color: 'text-blue-400 bg-blue-400/10',      icon: AlertCircle },
}

export default function MockDashboard() {
  return (
    <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-black/40 bg-slate-900">
      {/* Window chrome */}
      <div className="flex items-center gap-1.5 px-4 py-3 bg-slate-800/80 border-b border-white/10">
        <span className="w-3 h-3 rounded-full bg-red-500/80" />
        <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
        <span className="w-3 h-3 rounded-full bg-green-500/80" />
        <span className="ml-4 text-slate-400 text-xs font-mono">Inspectra — My Inspections</span>
      </div>

      {/* Toolbar */}
      <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-7 w-32 rounded bg-brand-600/30 border border-brand-500/30 flex items-center px-2">
            <span className="text-brand-300 text-xs font-medium">All Sites</span>
          </div>
          <div className="h-7 w-28 rounded bg-slate-800 border border-white/10 flex items-center px-2">
            <span className="text-slate-400 text-xs">This week</span>
          </div>
        </div>
        <div className="h-7 px-3 rounded-lg bg-brand-600 flex items-center gap-1.5 cursor-default">
          <Camera className="w-3 h-3 text-white" />
          <span className="text-white text-xs font-semibold">New Inspection</span>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-3 gap-3 px-4 py-3 border-b border-white/10">
        {[
          { label: 'Completed', value: '24', color: 'text-emerald-400' },
          { label: 'In Progress', value: '3', color: 'text-amber-400' },
          { label: 'Findings', value: '41', color: 'text-red-400' },
        ].map((card) => (
          <div key={card.label} className="rounded-xl bg-slate-800/60 border border-white/10 px-3 py-2.5">
            <div className={`text-xl font-bold ${card.color}`}>{card.value}</div>
            <div className="text-slate-400 text-xs mt-0.5">{card.label}</div>
          </div>
        ))}
      </div>

      {/* Inspection list */}
      <div className="divide-y divide-white/5">
        {MOCK_INSPECTIONS.map((row) => {
          const cfg = STATUS_CONFIG[row.status]
          const Icon = cfg.icon
          return (
            <div
              key={row.id}
              className="flex items-center gap-3 px-4 py-3 hover:bg-white/5 transition-colors cursor-default"
            >
              <div className={`flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-medium ${cfg.color} min-w-[90px]`}>
                <Icon className="w-3 h-3 flex-shrink-0" />
                {cfg.label}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-slate-200 text-xs font-medium truncate">{row.site}</div>
                <div className="text-slate-500 text-xs">{row.id}</div>
              </div>
              <div className="text-right flex-shrink-0">
                <div className="text-slate-300 text-xs">{row.findings} findings</div>
                <div className="text-slate-500 text-xs">{row.date}</div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Bottom status bar */}
      <div className="px-4 py-2 bg-slate-800/60 border-t border-white/10 flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
        <span className="text-slate-400 text-xs">4 inspections this week · Last synced just now</span>
      </div>

      {/* Subtle reflection overlay */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-white/[0.03] to-transparent" />
    </div>
  )
}
