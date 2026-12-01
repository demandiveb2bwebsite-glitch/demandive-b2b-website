import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin, Linkedin, Twitter } from 'lucide-react'
import { useSite } from '../../context/SiteContext.jsx'
import Logo from '../ui/Logo.jsx'

export default function Footer() {
  const { settings } = useSite()
  const contact = settings?.contact || {}
  const year = new Date().getFullYear()

  return (
    <footer
      className="text-slate-200 border-t-[5px] lg:border-t-[7px] border-slate-100 rounded-t-[30px] lg:rounded-t-[50px]"
      style={{
        background:
          'linear-gradient(180deg, #feffffff 0%, #b7c4d3ff 42%, #505d71ff 72%, #1c263eff 100%)',
      }}
    >
      <div className="container-app py-14 md:py-16">
        <div className="grid grid-cols-12 gap-8">
          {/* Brand column */}
          <div className="col-span-12 md:col-span-4">
            <Logo variant="dark" />
            <p className="mt-4 text-sm text-slate-700 leading-relaxed max-w-xs">
              A specialized B2B appointment generation partner helping software, fintech and enterprise teams reach key decision-makers and book qualified sales meetings.
            </p>
            <div className="mt-5 flex gap-2.5">
              <a
                href="https://www.linkedin.com/company/demandive-b2b/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 inline-flex items-center justify-center rounded-full bg-white/90 hover:bg-white text-slate-900 border border-slate-300/80 shadow-2xs transition-colors"
              >
                <Linkedin size={16} />
              </a>
              <a
                href="#"
                aria-label="Twitter"
                className="w-10 h-10 inline-flex items-center justify-center rounded-full bg-white/90 hover:bg-white text-slate-900 border border-slate-300/80 shadow-2xs transition-colors"
              >
                <Twitter size={16} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div className="col-span-6 md:col-span-2">
            <h3 className="text-sm font-bold text-slate-950">Services</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-700 font-medium">
              <li>
                <Link to="/services/appointment-generation" className="hover:text-brand-700 transition-colors">
                  Appointment Generation
                </Link>
              </li>
              <li>
                <Link to="/services/lead-generation" className="hover:text-brand-700 transition-colors">
                  Lead Generation
                </Link>
              </li>
              <li>
                <Link to="/services/demand-generation" className="hover:text-brand-700 transition-colors">
                  Demand Generation
                </Link>
              </li>
              <li>
                <Link to="/services/bant" className="hover:text-brand-700 transition-colors">
                  BANT Leads
                </Link>
              </li>
              <li>
                <Link to="/services/content-syndication" className="hover:text-brand-700 transition-colors">
                  Content Syndication
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-brand-700 transition-colors">
                  All services
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="col-span-6 md:col-span-2">
            <h3 className="text-sm font-bold text-slate-950">Company</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-700 font-medium">
              {settings?.features?.showPayForPerformance && (
                <li>
                  <Link to="/pay-for-performance" className="hover:text-brand-700 transition-colors">
                    Pay for Performance
                  </Link>
                </li>
              )}
              <li>
                <Link to="/about" className="hover:text-brand-700 transition-colors">
                  About us
                </Link>
              </li>
              <li>
                <Link to="/brochure" className="hover:text-brand-700 transition-colors">
                  Brochure
                </Link>
              </li>
              <li>
                <Link to="/case-studies" className="hover:text-brand-700 transition-colors">
                  Case studies
                </Link>
              </li>
              <li>
                <Link to="/resources" className="hover:text-brand-700 transition-colors">
                  Resources
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-brand-700 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-12 md:col-span-4">
            <h3 className="text-sm font-bold text-slate-950">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-700 font-medium">
              {contact.email && (
                <li className="flex items-start gap-2.5">
                  <Mail size={15} className="mt-0.5 text-brand-700 shrink-0" />
                  <a href={`mailto:${contact.email}`} className="hover:text-brand-700 break-all transition-colors">
                    {contact.email}
                  </a>
                </li>
              )}
              {contact.phone && (
                <li className="flex items-start gap-2.5">
                  <Phone size={15} className="mt-0.5 text-brand-700 shrink-0" />
                  <a href={`tel:${contact.phone}`} className="hover:text-brand-700 transition-colors">
                    {contact.phone}
                  </a>
                </li>
              )}
              {contact.address && (
                <li className="flex items-start gap-2.5">
                  <MapPin size={15} className="mt-0.5 text-brand-700 shrink-0" />
                  <span className="break-words">{contact.address}</span>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Bottom row */}
        <div className="mt-12 pt-6 border-t border-white/20 md:border-slate-400/80 flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-xs text-slate-100 md:text-slate-700/90 font-medium">
          <div>
            © {year} Demandive B2B Private Limited. All rights reserved.
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Link to="/privacy-policy" className="hover:text-white md:hover:text-slate-950 transition-colors">
              Privacy Policy
            </Link>
            <span>·</span>
            <Link to="/terms-and-conditions" className="hover:text-white md:hover:text-slate-950 transition-colors">
              Terms of Service
            </Link>
            <span>·</span>
            <Link to="/cookie-policy" className="hover:text-white md:hover:text-slate-950 transition-colors">
              Cookie Policy
            </Link>
          </div>
        </div>

        {/* Giant watermark wordmark */}
        <div className="mt-10 md:mt-14 select-none overflow-hidden text-center pointer-events-none">
          <span className="flex items-center justify-center text-[9.8vw] font-black uppercase tracking-tighter leading-none bg-gradient-to-b from-slate-200/45 to-white/10 md:from-slate-700/75 md:to-slate-950/35 bg-clip-text text-transparent">
            DEMANDIVE
            <span className="mr-2 lg:mr-0 ml-2 h-6 lg:h-[110px] w-1 bg-gradient-to-b from-slate-200/45 to-white/10 md:from-slate-700/75 md:to-slate-950/35 inline-block" />
            B2B
          </span>
        </div>
      </div>
    </footer>
  )
}




// import { Link } from 'react-router-dom'
// import { Mail, Phone, MapPin, Linkedin, Twitter } from 'lucide-react'
// import { useSite } from '../../context/SiteContext.jsx'
// import Logo from '../ui/Logo.jsx'

// export default function Footer() {
//   const { settings } = useSite()
//   const contact = settings?.contact || {}
//   const year = new Date().getFullYear()

//   return (
//     <footer className="bg-slate-900 text-slate-300">
//       <div className="container-app py-14 md:py-16">
//         <div className="grid grid-cols-12 gap-8">
//           {/* Brand column */}
//           <div className="col-span-12 md:col-span-4">
//             <Logo variant="light" />
//             <p className="mt-4 text-sm text-slate-400 leading-relaxed max-w-xs">
//               A specialized B2B appointment generation partner helping software, fintech and enterprise teams reach key decision-makers and book qualified sales meetings.
//             </p>
//             <div className="mt-5 flex gap-2">
//               <a href="https://www.linkedin.com/company/demandive-b2b/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-10 h-10 inline-flex items-center justify-center rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors">
//                 <Linkedin size={16} />
//               </a>
//               <a href="#" aria-label="Twitter" className="w-10 h-10 inline-flex items-center justify-center rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors">
//                 <Twitter size={16} />
//               </a>
//             </div>
//           </div>

//           {/* Services */}
//           <div className="col-span-6 md:col-span-2">
//             <h3 className="text-sm font-semibold text-white">Services</h3>
//             <ul className="mt-4 space-y-2.5 text-sm">
//               <li><Link to="/services/appointment-generation" className="hover:text-white">Appointment Generation</Link></li>
//               <li><Link to="/services/lead-generation" className="hover:text-white">Lead Generation</Link></li>
//               <li><Link to="/services/demand-generation" className="hover:text-white">Demand Generation</Link></li>
//               <li><Link to="/services/bant" className="hover:text-white">BANT Leads</Link></li>
//               <li><Link to="/services/content-syndication" className="hover:text-white">Content Syndication</Link></li>
//               <li><Link to="/services" className="hover:text-white">All services</Link></li>
//             </ul>
//           </div>

//           {/* Company */}
//           <div className="col-span-6 md:col-span-2">
//             <h3 className="text-sm font-semibold text-white">Company</h3>
//             <ul className="mt-4 space-y-2.5 text-sm">
//               <li><Link to="/about" className="hover:text-white">About us</Link></li>
//               <li><Link to="/brochure" className="hover:text-white">Brochure</Link></li>
//               <li><Link to="/case-studies" className="hover:text-white">Case studies</Link></li>
//               <li><Link to="/resources" className="hover:text-white">Resources</Link></li>
//               <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
//             </ul>
//           </div>

//           {/* Contact */}
//           <div className="col-span-12 md:col-span-4">
//             <h3 className="text-sm font-semibold text-white">Contact</h3>
//             <ul className="mt-4 space-y-3 text-sm">
//               {contact.email && (
//                 <li className="flex items-start gap-2.5">
//                   <Mail size={14} className="mt-0.5 text-slate-500 shrink-0" />
//                   <a href={`mailto:${contact.email}`} className="hover:text-white break-all">{contact.email}</a>
//                 </li>
//               )}
//               {contact.phone && (
//                 <li className="flex items-start gap-2.5">
//                   <Phone size={14} className="mt-0.5 text-slate-500 shrink-0" />
//                   <a href={`tel:${contact.phone}`} className="hover:text-white">{contact.phone}</a>
//                 </li>
//               )}
//               {contact.address && (
//                 <li className="flex items-start gap-2.5">
//                   <MapPin size={14} className="mt-0.5 text-slate-500 shrink-0" />
//                   <span>{contact.address}</span>
//                 </li>
//               )}
//             </ul>
//           </div>
//         </div>

//         {/* Bottom row */}
//         <div className="mt-10 pt-6 border-t border-slate-800 flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-xs text-slate-500">
//           <div>
//             © {year} Demandive B2B Private Limited. All rights reserved.
//           </div>
//           <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
//             <Link to="/privacy-policy" className="hover:text-slate-300 transition-colors">Privacy Policy</Link>
//             <span>·</span>
//             <Link to="/terms-and-conditions" className="hover:text-slate-300 transition-colors">Terms of Service</Link>
//             <span>·</span>
//             <Link to="/cookie-policy" className="hover:text-slate-300 transition-colors">Cookie Policy</Link>
//           </div>
//         </div>
//         {/* Giant Nebius-style watermark wordmark */}
//         <div className="mt-14 select-none overflow-hidden text-center pointer-events-none">
//           <span className="text-[13vw] font-black uppercase tracking-tighter leading-none bg-gradient-to-b from-slate-800/80 to-slate-900/10 bg-clip-text text-transparent block">
//             DEMANDIVE
//           </span>
//         </div>
//       </div>
//     </footer>
//   )
// }
