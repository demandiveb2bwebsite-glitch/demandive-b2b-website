import { ArrowRight, TrendingUp } from "lucide-react"
import { Link } from "react-router-dom"


export default function FeaturesGrid() {

    const pillars = [
        {
            title: 'Faster time to pipeline',
            desc: 'Rebuilt ICP and live multi-channel outbound running inside 14 days.',
            gradient: 'from-green-100/50 via-green-100/40 to-white',
            image: "https://i.pinimg.com/736x/a4/27/59/a42759a8daab9c2c11db2c0226e888a0.jpg",
            badge: 'Speed',
        },
        {
            title: 'Top power. Zero surprises.',
            desc: 'Rigorous vetting before meetings land on your calendar. Zero vanity volume.',

            gradient: 'from-emerald-50/20 via-white/20 to-slate-50/20',
            image: "https://i.pinimg.com/736x/30/cb/65/30cb655836dc5c01ab2c332fd832a98c.jpg",
            badge: 'Verified',
            highlight: true,
        },
        {
            title: 'Any CRM. Any workflow.',
            desc: 'Native operation in HubSpot, Salesforce, Apollo, and your existing sales stack.',
            // gradient: 'from-slate-50 via-white to-slate-50',
            image: "https://i.pinimg.com/736x/98/41/3e/98413e334a5e9126ef26eec5636b0af4.jpg",
            badge: 'Stack',
        },
        {
            title: 'Elastic. 99% show rate.',
            desc: 'Senior B2B operators managing outbound. Dedicated follow-up and reminder flows.',
            // gradient: 'from-slate-50 via-white to-blue-50/30',
            image: "https://i.pinimg.com/736x/0a/42/67/0a42671d92eb40ea81e8a810901dded3.jpg",
            badge: 'Guaranteed',
        },
    ]


    return (
        <>
            <div className="container-app pb-20">
                {/* 4 Feature Cards */}
                <div className="mt-12 md:mt-16">
                    <div className="mb-6">
                        <h2 className="text-xl md:text-2xl font-semibold tracking-tight text-slate-800">
                            From pipeline to revenue. On your terms.
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {pillars.map((p, idx) => (
                            <div
                                key={idx}
                                className="card card-hover group relative flex flex-col justify-between overflow-hidden p-6 md:p-7 border border-slate-200/90 rounded-2xl bg-white"
                            >
                                {/* 1. Background Image Layer */}
                                {p.image && (
                                    <img
                                        src={p.image}
                                        alt=""
                                        className="absolute inset-0 h-full w-full object-cover object-center opacity-50 transition-transform duration-500 group-hover:scale-105 pointer-events-none"
                                    />
                                )}

                                {/* 2. Gradient Overlay (keeps dark text readable) */}
                                <div
                                    className={`absolute inset-0 bg-gradient-to-b ${p.gradient} pointer-events-none`}
                                />

                                {/* Highlight Glow */}
                                {/* {p.highlight && (
                                    <div className="absolute top-0 right-0 w-28 h-28 bg-[#e0ff4f]/40 rounded-full blur-2xl pointer-events-none z-10" />
                                )} */}

                                {/* 3. Card Content (z-10 keeps it above the bg image) */}
                                <div className="relative z-10">
                                    <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                                        {p.badge}
                                    </span>
                                    <h3 className="mt-3 text-lg font-semibold text-slate-800 leading-snug">
                                        {p.title}
                                    </h3>
                                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                                        {p.desc}
                                    </p>
                                </div>

                                <div className="relative z-10 mt-6 pt-4 border-t border-slate-200/80 flex items-center justify-between text-xs font-semibold text-slate-600">
                                    <span>Targeted ICP</span>
                                    {/* <ArrowRight size={13} className="text-brand-600" /> */}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-8">
                    <div className="relative overflow-hidden rounded-[24px] md:rounded-[28px] border border-slate-200/90 bg-slate-50 p-7 md:p-10 shadow-sm">

                        {/* 1. Background Image Layer */}
                        <img
                            src="https://i.pinimg.com/1200x/0d/6d/90/0d6d90c76fb747b7f8b2bffb5ef5a0e8.jpg" // Replace with your image path
                            alt=""
                            className="absolute inset-0 h-full w-full object-cover opacity-15 pointer-events-none"
                        />

                        {/* 2. Directional Gradient Overlay (keeps left text crisp, lets right bg peek through) */}
                        {/* <div className="absolute inset-0 bg-gradient-to-r from-slate-50/95 via-slate-50/85 to-blue-50/50 pointer-events-none" /> */}

                        <div className="absolute inset-0 bg-emerald-500/50 pointer-events-none" />

                        {/* 3. Main Content (relative z-10 keeps it above the bg layers) */}
                        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                            <div className="lg:col-span-7">
                                {/* <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/95 border border-slate-200/80 text-slate-700 shadow-sm mb-4">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                    Live Metrics
                                </div> */}
                                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-white via-white/80 to-transparent text-slate-700 mb-6 animate-fade-up pointer-events-auto">
                                    Live Metrics
                                </div>
                                <h3 className="text-2xl md:text-3xl font-semibold tracking-tight text-slate-800">
                                    Predictable B2B Meeting Flow & Pipeline Value
                                </h3>
                                <p className="mt-3 text-sm md:text-base text-slate-600 leading-relaxed max-w-xl">
                                    Real-time visibility into qualified account reach, decision-maker verification, and show-up rates directly synced to your sales calendar.
                                </p>
                                <div className="mt-6 flex flex-wrap gap-3">
                                    <Link to="/contact" className="btn-dark px-6 py-2.5 text-sm font-medium rounded-xl">
                                        Schedule discovery
                                    </Link>
                                    <Link to="/case-studies" className="btn-secondary px-6 py-2.5 text-sm font-medium rounded-xl bg-white/90 backdrop-blur-sm">
                                        View client results
                                    </Link>
                                </div>
                            </div>

                            <div className="lg:col-span-5">
                                <div className="bg-white/95 backdrop-blur-md rounded-2xl border border-slate-200/90 p-5 md:p-6 shadow-sm">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <div className="text-xs uppercase font-semibold text-slate-400 tracking-wider">
                                                Pipeline Generated
                                            </div>
                                            <div className="text-2xl md:text-3xl font-semibold text-slate-800 mt-1">
                                                $2,480,000
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200/70">
                                                <TrendingUp size={12} /> +34% MoM
                                            </span>
                                            <div className="text-[11px] text-slate-400 mt-1">142 Qualified Calls</div>
                                        </div>
                                    </div>

                                    {/* Sparkline curve */}
                                    <div className="mt-5 h-16 w-full">
                                        <svg viewBox="0 0 300 70" fill="none" className="w-full h-full">
                                            <path
                                                d="M0,55 Q50,45 80,50 T160,35 T220,20 T300,10 L300,70 L0,70 Z"
                                                fill="url(#sparkGrad)"
                                                opacity="0.25"
                                            />
                                            <path
                                                d="M0,55 Q50,45 80,50 T160,35 T220,20 T300,10"
                                                stroke="#059669"
                                                strokeWidth="2.5"
                                                strokeLinecap="round"
                                            />
                                            <circle cx="300" cy="10" r="4" fill="#059669" />
                                            <defs>
                                                <linearGradient id="sparkGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                                                    <stop offset="0%" stopColor="#059669" stopOpacity="0.6" />
                                                    <stop offset="100%" stopColor="#059669" stopOpacity="0.0" />
                                                </linearGradient>
                                            </defs>
                                        </svg>
                                    </div>

                                    <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                                        <span>Avg. Deal Size: $42K</span>
                                        <span className="font-semibold text-slate-800">85% Show-Up Rate</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </>
    )
}
