import { Link } from 'react-router-dom'
import logo1 from '../../assets/logo_icon.png'
import logo2 from '../../assets/logo_text.png'

export default function Logo({ className = '', variant = 'dark' }) {
  const isLight = variant === 'light'
  const textColor = isLight ? '#FFFFFF' : '#0F172A'

  return (
    <Link
      to="/"
      aria-label="Demandive B2B Home"
      className={`inline-flex items-center gap-2.5 transition-opacity hover:opacity-95 group ${className}`}
    >
      <img src={logo1} alt="Logo Icon" className='h-10 w-auto' />
      <img src={logo2} alt="Logo Text" className='h-10 w-auto' />
    </Link>
  )
}










// import { Link } from 'react-router-dom'

// /**
//  * Demandive B2B Logo Component
//  * Precision vector SVG rendering with light and dark mode support.
//  * Colors:
//  * - Logo Green: #5DA704
//  * - Emerald Green: #059669
//  * - Deep Green: #176B2C
//  */
// export default function Logo({ className = '', variant = 'dark' }) {
//   const isLight = variant === 'light'
//   const textColor = isLight ? '#FFFFFF' : '#0F172A'

//   return (
//     <Link
//       to="/"
//       aria-label="Demandive B2B Home"
//       className={`inline-flex items-center gap-2.5 transition-opacity hover:opacity-95 group ${className}`}
//     >
//       {/* Demandive Emblem Icon */}
//       <div className="relative flex items-center justify-center shrink-0">
//         <svg
//           viewBox="0 0 40 40"
//           className="w-9 h-9 sm:w-10 sm:h-10 transition-transform duration-200 group-hover:scale-105"
//           fill="none"
//           xmlns="http://www.w3.org/2000/svg"
//         >
//           {/* Outer Rounded Container / Glow */}
//           <rect width="40" height="40" rx="10" fill={isLight ? 'rgba(255,255,255,0.08)' : '#F0FDF4'} />
//           <rect x="0.5" y="0.5" width="39" height="39" rx="9.5" stroke={isLight ? 'rgba(255,255,255,0.15)' : '#DCFCE7'} />

//           {/* Dynamic Faceted "D" Brand Mark */}
//           {/* Left Vertical Spine in Emerald Green */}
//           <path
//             d="M11 9.5C11 8.67157 11.6716 8 12.5 8H16C17.1046 8 18 8.89543 18 10V30C18 31.1046 17.1046 32 16 32H12.5C11.6716 32 11 31.3284 11 30.5V9.5Z"
//             fill="#059669"
//           />

//           {/* Upper Dynamic Curve in Logo Green #5DA704 */}
//           <path
//             d="M18 8H22C26.9706 8 31 12.0294 31 17C31 18.2 30.76 19.35 30.33 20.4L23.5 17L18 19V8Z"
//             fill="#5DA704"
//           />

//           {/* Lower Dynamic Growth Wedge in Deep Green #176B2C */}
//           <path
//             d="M18 21L23.5 17L30.33 20.4C29.6 22.18 28.34 23.71 26.73 24.78L22 28H18V21Z"
//             fill="#176B2C"
//           />

//           {/* Base Anchor in Emerald #059669 */}
//           <path
//             d="M18 28H22C24.5 28 26.5 29.5 26.5 32H18V28Z"
//             fill="#059669"
//             opacity="0.9"
//           />

//           {/* Ascending Chevron / Forward Growth Accent */}
//           <path
//             d="M23.5 17L28 14.5L25 20.5L23.5 17Z"
//             fill="#BBF7D0"
//             opacity="0.95"
//           />
//         </svg>
//       </div>

//       {/* Wordmark Typography */}
//       <div className="flex items-baseline gap-1.5 select-none">
//         <span
//           className="font-semibold text-[19px] sm:text-[21px] tracking-tight transition-colors"
//           style={{ color: textColor, letterSpacing: '-0.03em' }}
//         >
//           Demandive
//         </span>
//         <span
//           className="inline-flex items-center px-1.5 py-0.5 rounded text-[11px] sm:text-[12px] font-extrabold uppercase tracking-wider shadow-xs"
//           style={{
//             backgroundColor: isLight ? '#059669' : '#DCFCE7',
//             color: isLight ? '#FFFFFF' : '#14532D',
//             border: isLight ? '1px solid rgba(255,255,255,0.25)' : '1px solid #BBF7D0',
//           }}
//         >
//           B2B
//         </span>
//       </div>
//     </Link>
//   )
// }
