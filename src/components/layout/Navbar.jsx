import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, ChevronDown, ArrowRight, Compass } from 'lucide-react'
import Logo from '../ui/Logo.jsx'
import { subscribePublishedServices } from '../../firebase/services.js'
import { useFeature } from '../../context/SiteContext.jsx'

const CORE_SERVICES = [
  { slug: 'lead-generation', name: 'Lead Generation', desc: 'Sourced & verified contacts' },
  { slug: 'demand-generation', name: 'Demand Generation', desc: 'Full-funnel demand engine' },
  { slug: 'appointment-generation', name: 'Appointment Generation', desc: 'Booked meetings on your calendar' },
  { slug: 'bant', name: 'BANT-Qualified Leads', desc: 'Phone-verified, sales-ready' },
  { slug: 'mql', name: 'MQL Programs', desc: 'Marketing-qualified leads' },
  { slug: 'sql', name: 'SQL Programs', desc: 'Sales-qualified leads' },
  { slug: 'content-syndication', name: 'Content Syndication', desc: 'Reach buyers via trade pubs' },
]

const NAV = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services', hasMenu: true },
  { to: '/about', label: 'About' },
  { to: '/brochure', label: 'Brochure' },
  { to: '/case-studies', label: 'Case Studies', featureKey: 'showCaseStudies' },
  { to: '/resources', label: 'Resources', featureKey: 'showResources' },
  { to: '/pay-for-performance', label: 'Performance', featureKey: 'showPayForPerformance' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [menu, setMenu] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [custom, setCustom] = useState([])
  const closeTimer = useRef()

  const showCases = useFeature('showCaseStudies')
  const showResources = useFeature('showResources')
  const showPerformance = useFeature('showPayForPerformance')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setOpen(false); setMenu(false) }, [pathname])

  // Prevent background scrolling when mobile drawer is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const unsubscribe = subscribePublishedServices((rows) => {
      setCustom(rows || [])
    })
    return () => {
      unsubscribe()
    }
  }, [])

  const visible = NAV.filter((n) => {
    if (n.featureKey === 'showPayForPerformance') return showPerformance
    if (n.featureKey === 'showCaseStudies') return showCases
    if (n.featureKey === 'showResources') return showResources
    return true
  })

  function openMenu() {
    clearTimeout(closeTimer.current)
    setMenu(true)
  }
  function scheduleClose() {
    closeTimer.current = setTimeout(() => setMenu(false), 150)
  }

  return (
    <>
      <header className={`sticky top-0 z-50 bg-white/95 backdrop-blur-md transition-all duration-200 ${scrolled ? 'shadow-sm border-b border-slate-50/50' : 'border-none'}`}>
        <div className="w-full px-5 lg:px-10">
          <div className="flex items-center justify-between h-16">
            <Logo />

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {visible.map((item) =>
                item.hasMenu ? (
                  <div
                    key={item.to}
                    className="relative"
                    onMouseEnter={openMenu}
                    onMouseLeave={scheduleClose}
                  >
                    <Link
                      to={item.to}
                      className="flex items-center gap-1.5 px-3.5 py-1.5 text-[14px] font-medium text-slate-700 hover:text-slate-800 rounded-lg hover:bg-slate-100 transition-colors"
                    >
                      {item.label}
                      <ChevronDown size={14} className={`transition-transform duration-200 ${menu ? 'rotate-180' : ''}`} />
                    </Link>
                  </div>
                ) : (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `px-3.5 py-1.5 text-[14px] font-medium rounded-lg transition-colors ${isActive ? 'text-slate-800 bg-slate-100/90 font-semibold' : 'text-slate-700 hover:text-slate-800 hover:bg-slate-100'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                )
              )}
            </nav>

            <div className="hidden lg:flex items-center gap-3">
              {/* <Link to="/contact" className="text-sm font-medium text-slate-700 hover:text-slate-800 px-3 py-1.5 transition-colors">
                Contact sales
              </Link> */}
              <Link to="/contact" className="btn-dark px-5 py-2 text-sm font-medium rounded-lg shadow-sm hover:shadow transition-all">
                Book a meeting
              </Link>
            </div>

            <button
              type="button"
              className="lg:hidden p-2.5 -mr-2 text-slate-800 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
              onClick={() => setOpen(true)}
              aria-label="Open navigation menu"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>


        {/* Services dropdown */}
        {menu && (
          <div
            onMouseEnter={openMenu}
            onMouseLeave={scheduleClose}
            className="hidden lg:block absolute inset-x-0 top-full pt-1 z-50 px-4 sm:px-6"
          >
            <div className="max-w-[1500px] mx-auto rounded-3xl bg-white backdrop-blur-md border border-slate-200/90 shadow-xl overflow-hidden">
              <div className="grid grid-cols-12">
                {/* Left Main Panel: Core Services */}
                <div className="col-span-8 p-7 sm:p-8">
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-xs font-bold uppercase tracking-wider text-brand-700">
                      Core Services
                    </span>
                    <Link
                      to="/services"
                      className="text-xs font-semibold text-slate-600 hover:text-brand-700 inline-flex items-center gap-1 transition-colors"
                    >
                      All services <ArrowRight size={12} />
                    </Link>
                  </div>

                  <div className="grid grid-cols-2 gap-x-5 gap-y-2">
                    {CORE_SERVICES.map((s) => {
                      const ServiceIcon = s.Icon || Compass
                      return (
                        <Link
                          key={s.slug}
                          to={`/services/${s.slug}`}
                          className="group flex items-start gap-3.5 p-3 rounded-2xl hover:bg-brand-50/60 transition-colors"
                        >
                          <span className="mt-0.5 w-8 h-8 rounded-lg bg-brand-900 text-white flex items-center justify-center shrink-0 shadow-2xs group-hover:bg-brand-800 transition-colors">
                            <ServiceIcon size={15} />
                          </span>
                          <div>
                            <p className="text-sm font-semibold text-slate-950 group-hover:text-brand-700 transition-colors">
                              {s.name}
                            </p>
                            <p className="mt-0.5 text-xs text-slate-600 leading-relaxed">
                              {s.desc}
                            </p>
                          </div>
                        </Link>
                      )
                    })}
                  </div>
                </div>

                {/* Right Side Panel: Custom Solutions */}
                <div className="col-span-4 border-l border-slate-200/80 bg-slate-50/70 p-7 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="rounded-2xl bg-brand-950 text-white p-5 mb-5">
                      <div className="flex items-center gap-2.5 mb-2">
                        <span className="w-7 h-7 rounded-lg bg-brand-800 text-white flex items-center justify-center shrink-0">
                          <Compass size={14} />
                        </span>
                        <span className="eyebrow text-brand-300">Custom Solutions</span>
                      </div>

                      {custom.length > 0 ? (
                        <ul className="mt-3 space-y-2">
                          {custom.slice(0, 5).map((c) => (
                            <li key={c.id}>
                              <Link
                                to={`/solutions/${c.slug}`}
                                className="group flex items-center justify-between text-sm text-brand-50 hover:text-white transition-colors"
                              >
                                <span>{c.title}</span>
                                <ArrowRight
                                  size={13}
                                  className="text-brand-400 opacity-75 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all"
                                />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="mt-2.5 text-xs text-brand-100/85 leading-relaxed">
                          Tailored programs built for your specific ICP, vertical, or growth stage.
                        </p>
                      )}
                    </div>
                  </div>

                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-between w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-sm font-semibold text-slate-950 hover:border-brand-500/60 hover:text-brand-700 transition-colors"
                  >
                    <span>Get a custom proposal</span>
                    <ArrowRight size={14} className="text-brand-700" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Mobile drawer rendered via portal to escape header containing block */}
      {open && typeof document !== 'undefined' && createPortal(
        <div className="lg:hidden fixed inset-0 z-[9999] bg-white overflow-y-auto animate-fade-up">
          <div className="container-app py-4 pb-20 min-h-screen flex flex-col">
            <div className="flex items-center justify-between h-16 border-b border-slate-100">
              <Logo />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-2.5 -mr-2 text-slate-700 hover:text-slate-800 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
                aria-label="Close menu"
              >
                <X size={24} />
              </button>
            </div>

            <div className="py-6 space-y-1.5">
              {visible.map((n) => (
                <Link
                  key={n.to}
                  to={n.to}
                  onClick={() => setOpen(false)}
                  className="block px-4 py-3 text-base font-semibold text-slate-800 hover:bg-slate-50 hover:brand-text rounded-xl transition-colors"
                >
                  {n.label}
                </Link>
              ))}
            </div>

            <div className="border-t border-slate-100 pt-6">
              <span className="eyebrow px-4">Services</span>
              <ul className="mt-3 space-y-1">
                {CORE_SERVICES.map((s) => (
                  <li key={s.slug}>
                    <Link
                      to={`/services/${s.slug}`}
                      onClick={() => setOpen(false)}
                      className="block px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:brand-text rounded-xl transition-colors"
                    >
                      {s.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-8 mt-auto">
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="btn-dark btn-lg w-full rounded-lg shadow-md flex items-center justify-center gap-2 font-medium"
              >
                Book a meeting <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  )
}
