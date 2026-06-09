const STATS = [
  { value: '12,000+', label: 'Inspections completed' },
  { value: '98%',     label: 'Report accuracy rate' },
  { value: '4×',      label: 'Faster than paper forms' },
  { value: '500+',    label: 'Sites under management' },
]

export default function Stats() {
  return (
    <section className="bg-brand-600 py-14">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {STATS.map((s) => (
            <div key={s.label}>
              <div className="text-4xl font-extrabold text-white mb-1">{s.value}</div>
              <div className="text-brand-200 text-sm font-medium">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
