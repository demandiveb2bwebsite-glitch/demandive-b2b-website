import { useState } from 'react'
import { CheckCircle2, AlertCircle, Mail, Phone, MapPin, Send, Clock, ShieldCheck, Calendar } from 'lucide-react'
import { submitContactForm } from '../firebase/services.js'
import { useSite, useFeature } from '../context/SiteContext.jsx'
import subpage_hero_image from '../assets/subpage-card-bg.png'

const INTERESTS = [
  'Lead Generation',
  'Demand Generation',
  'Appointment Generation',
  'BANT / MQL / SQL',
  'Content Syndication',
  'Custom / Multi-service',
  'Just exploring',
]

const CONTACT_HIGHLIGHTS = [
  {
    Icon: Clock,
    title: '1 Business Day Response',
    desc: 'Every submission is reviewed by a senior team member and replied to within 24 hours.',
  },
  {
    Icon: ShieldCheck,
    title: 'No Junior Handoffs',
    desc: 'You speak directly with the pipeline specialists who design and execute the outbound engine.',
  },
  {
    Icon: Calendar,
    title: 'Zero-Pressure Working Session',
    desc: '30-minute diagnostic into your current motion, TAM accounts, and conversion feasibility.',
  },
]

export default function Contact() {
  const { settings } = useSite()
  const formEnabled = useFeature('enableContactForm')
  const contact = settings?.contact || {}

  const [form, setForm] = useState({
    name: '', email: '', company: '', phone: '', interest: '', message: '',
  })
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')

  function update(key, value) {
    setForm((f) => ({ ...f, [key]: value }))
  }

  async function submit(e) {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) {
      setError('Name, email and a short message are required.')
      setStatus('error')
      return
    }
    setStatus('submitting')
    setError('')
    try {
      await submitContactForm({
        ...form,
        source: 'website',
        userAgent: navigator.userAgent,
      })
      setStatus('success')
      setForm({ name: '', email: '', company: '', phone: '', interest: '', message: '' })
    } catch (err) {
      console.error(err)
      setError('Something went wrong. Please email us directly.')
      setStatus('error')
    }
  }

  return (
    <>
      {/* HEADER — Image 2 Card Design */}
      <section className="pt-0 pb-8 bg-white">
        <div className="container-app max-w-[1500px]">
          {/* Main Hero Card */}
          <div className="subpage-hero-card relative overflow-hidden rounded-[24px] sm:rounded-[32px] bg-emerald-950/80 text-white p-6 sm:p-10 md:p-14 shadow-nebius-hover">
            {/* 1. Background Image Layer */}
            <img
              src={subpage_hero_image}
              alt=""
              className="absolute inset-0 h-full w-full object-cover opacity-55 pointer-events-none"
            />

            {/* 2. Emerald Gradient Overlay */}
            <div className="subpage-hero-overlay absolute inset-0 bg-gradient-to-r from-emerald-950/90 via-emerald-900/80 to-emerald-900/45 pointer-events-none" />

            {/* Ambient Emerald Glows */}
            <div className="absolute -right-16 -top-16 w-80 h-80 rounded-full brand-bg opacity-35 blur-3xl pointer-events-none" />
            <div className="absolute -left-16 -bottom-16 w-80 h-80 rounded-full bg-emerald-400 opacity-20 blur-3xl pointer-events-none" />

            {/* 3. Foreground Content */}
            <div className="relative z-10 max-w-6xl">
              {/* Pill badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-emerald-950 via-emerald-900/80 to-transparent text-emerald-200 shadow-md mb-6 animate-fade-up pointer-events-auto backdrop-blur-md">
                Open for new engagements
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-white tracking-tight text-balance leading-[1.12]">
                Let's talk about your pipeline.
              </h1>
              <p className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed max-w-4xl">
                Fill out the form and we'll write back within one working day with a few questions and, if there's a fit, a calendar link for a 30-minute working session.
              </p>
            </div>
          </div>

          {/* Under-hero 3-column highlights (Image 2 style) */}
          <div className="px-5 sm:px-6 lg:px-10 max-w-7xl mx-auto mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-3 gap-4 pb-6 border-b border-slate-100">
            {CONTACT_HIGHLIGHTS.map(({ Icon, title, desc }, idx) => (
              <div key={idx} className="flex flex-col items-start">
                <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center mb-4">
                  <Icon size={20} />
                </div>
                <h3 className="text-base md:text-lg font-semibold text-slate-800 tracking-tight">
                  {title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FORM + SIDEBAR */}
      <section className="section bg-white pt-6">
        <div className="container-app">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Form */}
            <div className="lg:col-span-7">
              <div className="card p-7 sm:p-9 md:p-10 rounded-[28px] border border-slate-200/90 shadow-sm bg-white">
                {!formEnabled ? (
                  <div className="text-center py-8">
                    <AlertCircle size={32} className="text-amber-500 mx-auto" />
                    <h3 className="mt-4 text-lg font-semibold text-slate-800">Form temporarily disabled</h3>
                    <p className="mt-2 text-sm text-slate-600">Please reach out via the contact details on the right.</p>
                  </div>
                ) : status === 'success' ? (
                  <div className="text-center py-10">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full brand-tint-bg mb-4">
                      <CheckCircle2 size={32} className="brand-text" />
                    </div>
                    <h3 className="text-2xl font-semibold text-slate-800">Thanks — we'll be in touch</h3>
                    <p className="mt-3 text-slate-600 max-w-md mx-auto leading-relaxed text-sm md:text-base">
                      A real human will read your note and reply within one working day with clarifying questions or a calendar link.
                    </p>
                    <button onClick={() => setStatus('idle')} className="btn-secondary mt-7 rounded-xl font-medium px-6 py-2.5">
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={submit} className="space-y-6">
                    <div>
                      <h2 className="text-2xl font-semibold text-slate-800 tracking-tight">Start the conversation</h2>
                      <p className="mt-1 text-sm text-slate-500">Tell us a bit about your target accounts and current sales motion.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="name" className="label">Full name *</label>
                        <input id="name" required value={form.name} onChange={(e) => update('name', e.target.value)} className="input" placeholder="Jane Doe" />
                      </div>
                      <div>
                        <label htmlFor="email" className="label">Work email *</label>
                        <input id="email" type="email" required value={form.email} onChange={(e) => update('email', e.target.value)} className="input" placeholder="jane@company.com" />
                      </div>
                      <div>
                        <label htmlFor="company" className="label">Company</label>
                        <input id="company" value={form.company} onChange={(e) => update('company', e.target.value)} className="input" placeholder="Company Inc." />
                      </div>
                      <div>
                        <label htmlFor="phone" className="label">Phone</label>
                        <input id="phone" value={form.phone} onChange={(e) => update('phone', e.target.value)} className="input" placeholder="+91 ..." />
                      </div>
                    </div>

                    <div>
                      <label className="label">What are you interested in?</label>
                      <div className="flex flex-wrap gap-2 mt-1">
                        {INTERESTS.map((i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => update('interest', i)}
                            className={`text-xs sm:text-sm px-3.5 py-1.5 rounded-full border transition-all ${form.interest === i
                              ? 'brand-bg text-white border-transparent shadow-sm font-semibold'
                              : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50 font-medium'
                              }`}
                          >
                            {i}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="message" className="label">A short note *</label>
                      <textarea
                        id="message" required rows={4} value={form.message}
                        onChange={(e) => update('message', e.target.value)}
                        className="input resize-y"
                        placeholder="What are you trying to fix? What's worked and what hasn't?"
                      />
                    </div>

                    {status === 'error' && error && (
                      <div className="flex items-start gap-2 text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl p-3.5">
                        <AlertCircle size={16} className="mt-0.5 shrink-0" />
                        {error}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="btn-dark btn-lg w-full rounded-xl font-medium disabled:opacity-60 shadow-md"
                    >
                      {status === 'submitting' ? 'Sending…' : <>Send message <Send size={15} /></>}
                    </button>

                    <p className="text-xs text-slate-500 text-center">
                      By submitting, you agree to be contacted about your inquiry. We'll never share your details.
                    </p>
                  </form>
                )}
              </div>
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-5 space-y-5">
              <div className="card p-7 rounded-[28px] border border-slate-200/90 shadow-sm bg-white">
                <h3 className="text-base font-semibold text-slate-800 tracking-tight">Get in touch directly</h3>
                <ul className="mt-5 space-y-5">
                  {contact.email && (
                    <li className="flex items-start gap-3.5">
                      <span className="icon-badge !w-10 !h-10 rounded-xl shrink-0">
                        <Mail size={16} />
                      </span>
                      <div>
                        <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Email</div>
                        <a href={`mailto:${contact.email}`} className="text-sm font-semibold text-slate-800 hover:brand-text break-all transition-colors">{contact.email}</a>
                      </div>
                    </li>
                  )}
                  {contact.phone && (
                    <li className="flex items-start gap-3.5">
                      <span className="icon-badge !w-10 !h-10 rounded-xl shrink-0">
                        <Phone size={16} />
                      </span>
                      <div>
                        <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Phone</div>
                        <a href={`tel:${contact.phone}`} className="text-sm font-semibold text-slate-800 hover:brand-text transition-colors">{contact.phone}</a>
                      </div>
                    </li>
                  )}
                  {contact.address && (
                    <li className="flex items-start gap-3.5">
                      <span className="icon-badge !w-10 !h-10 rounded-xl shrink-0">
                        <MapPin size={16} />
                      </span>
                      <div>
                        <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Office</div>
                        <address className="not-italic text-sm font-medium text-slate-800 leading-snug">{contact.address}</address>
                      </div>
                    </li>
                  )}
                </ul>
              </div>

              <div className="card p-7 rounded-[28px] brand-tint-bg border-brand-200/80 shadow-sm">
                <h3 className="text-base font-semibold text-slate-800 tracking-tight">Prefer to skip the form?</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Book a 30-minute consultation directly with our senior pipeline team.
                </p>
                <a href={contact.email ? `mailto:${contact.email}` : '#'} className="btn-dark mt-5 w-full rounded-xl font-medium justify-center">
                  Email us directly <Mail size={14} />
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  )
}
