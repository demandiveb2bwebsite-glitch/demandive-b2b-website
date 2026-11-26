export default function Marquee() {
    const tickerItems = [
        '$2.4M pipeline generated this quarter',
        '142 qualified meetings booked',
        '328 BANT leads sourced',
        '34% SQL conversion rate',
        'Rated 4.9 by 40+ B2B teams',
    ]

    const marqueeItems = [...tickerItems, ...tickerItems]

    // Splits the first word (used as the logo badge) from the rest of the phrase
    const splitFirstWord = (str) => {
        const trimmed = str.trim()
        const spaceIdx = trimmed.indexOf(' ')
        if (spaceIdx === -1) return { logoWord: trimmed, rest: '' }
        return {
            logoWord: trimmed.slice(0, spaceIdx),
            rest: trimmed.slice(spaceIdx + 1),
        }
    }

    return (
        <>
            {/* Signature Marquee Ticker */}
            <div className="relative border-y border-slate-200/80 bg-white py-6 overflow-hidden group">
                {/* Soft left & right edge fades matching the reference */}
                <div className="absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-white via-white/80 to-transparent z-10 pointer-events-none" />
                <div className="absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-white via-white/80 to-transparent z-10 pointer-events-none" />

                <div className="hero-marquee flex items-center whitespace-nowrap group-hover:[animation-play-state:paused]">
                    {marqueeItems.map((item, i) => {
                        const { logoWord, rest } = splitFirstWord(item)

                        return (
                            <div
                                key={i}
                                className="flex items-center gap-3 px-8 sm:px-11 select-none"
                            >
                                {/* First word styled as a bold icon/logo badge */}
                                <span className="inline-flex items-center justify-center rounded-lg bg-slate-950 px-2.5 py-1 text-sm sm:text-base font-semibold tracking-tight text-white shadow-xs">
                                    {logoWord}
                                </span>

                                {/* Remaining text styled like a clean brand wordmark */}
                                <span className="text-base sm:text-lg font-semibold tracking-tight text-slate-800">
                                    {rest}
                                </span>
                            </div>
                        )
                    })}
                </div>
            </div>

            <style>{`
        .hero-marquee {
          width: max-content;
          animation: hero-marquee-scroll 42s linear infinite;
        }

        @keyframes hero-marquee-scroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-marquee {
            animation: none;
            justify-content: center;
            flex-wrap: wrap;
          }
        }
      `}</style>
        </>
    )
}






// export default function Marquee() {
//     const tickerItems = [
//         '$2.4M pipeline generated this quarter',
//         '142 qualified meetings booked',
//         '328 BANT leads sourced',
//         '34% SQL conversion rate',
//         'Rated 4.9 by 40+ B2B teams',
//     ]

//     const marqueeItems = [...tickerItems, ...tickerItems]
//     return (
//         <>
//             {/* Signature Marquee Ticker */}
//             <div className="relative border-y border-slate-200/90 bg-slate-50/80 py-3.5 overflow-hidden">
//                 <div className="hero-marquee flex whitespace-nowrap">
//                     {marqueeItems.map((item, i) => (
//                         <span
//                             key={i}
//                             className="flex items-center text-xs font-semibold text-slate-700 px-6 uppercase tracking-wider"
//                         >
//                             <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 mr-5" />
//                             {item}
//                         </span>
//                     ))}
//                 </div>
//             </div>

//             <style>{`
//         .hero-marquee {
//           width: max-content;
//           animation: hero-marquee-scroll 32s linear infinite;
//         }

//         @keyframes hero-marquee-scroll {
//           from {
//             transform: translateX(0);
//           }
//           to {
//             transform: translateX(-50%);
//           }
//         }

//         @media (prefers-reduced-motion: reduce) {
//           .hero-marquee {
//             animation: none;
//           }
//         }
//       `}</style>
//         </>
//     )
// }
