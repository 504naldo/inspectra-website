import { Star } from 'lucide-react'

const TESTIMONIALS = [
  {
    quote:
      'We used to spend half a day per week just formatting inspection reports in Word. With Inspectra, reports come out of the platform perfect, every time. It\'s transformed how our safety team operates.',
    name: 'Marcus T.',
    role: 'HSE Manager',
    company: 'Regional Construction Group',
    initials: 'MT',
    color: 'bg-brand-600',
  },
  {
    quote:
      'Our auditors were impressed — every finding was timestamped, geo-tagged, and linked to a photo. Inspectra made our compliance review straightforward instead of a scramble.',
    name: 'Priya N.',
    role: 'Compliance Lead',
    company: 'Industrial Solutions Ltd.',
    initials: 'PN',
    color: 'bg-purple-600',
  },
  {
    quote:
      'Our field crews work in areas with no signal. Inspectra\'s offline mode means they never lose data — it all syncs the moment they get back on the network.',
    name: 'Carlos R.',
    role: 'Operations Director',
    company: 'Meridian Facilities',
    initials: 'CR',
    color: 'bg-emerald-600',
  },
]

function Stars() {
  return (
    <div className="flex gap-0.5 mb-4">
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
      ))}
    </div>
  )
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="text-brand-600 text-sm font-semibold uppercase tracking-widest mb-3">
            Testimonials
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4">
            Trusted by inspection teams everywhere
          </h2>
          <p className="text-slate-500 text-lg">
            Hear from the people who run their inspections on Inspectra every day.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="rounded-2xl border border-slate-100 p-7 shadow-sm hover:shadow-md transition-shadow"
            >
              <Stars />
              <blockquote className="text-slate-700 text-sm leading-relaxed mb-6">
                "{t.quote}"
              </blockquote>
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full ${t.color} flex items-center justify-center flex-shrink-0`}>
                  <span className="text-white text-sm font-bold">{t.initials}</span>
                </div>
                <div>
                  <div className="text-slate-900 text-sm font-semibold">{t.name}</div>
                  <div className="text-slate-500 text-xs">{t.role} · {t.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
