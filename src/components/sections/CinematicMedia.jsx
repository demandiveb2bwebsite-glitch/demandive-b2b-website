import { ArrowRight, CheckCircle2 } from "lucide-react"
import heroBg from "../../assets/hero_bg.mov"
import heroBgMobile from "../../assets/hero_mobile_bg.mp4"
import heroBgPoster from "../../assets/hero_poster_bg.avif"
import { Link } from "react-router-dom"

export default function CinematicMedia() {

    return (
        <>
            {/* Cinematic Media / "Built by Builders" Card Section */}
            <section className="mb-12 md:mb-16">
                <div className="relative overflow-hidden bg-[#001A2B] text-white py-10 sm:py-20 md:py-24 border border-slate-800 shadow-nebius-card">
                    <div className="px-5 sm:px-6 lg:px-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                        {/* Video Preview Container */}
                        <div className="lg:col-span-7 relative rounded-2xl overflow-hidden bg-slate-900 aspect-video border border-slate-800 shadow-2xl">
                            <video
                                className="block sm:hidden h-full w-full object-cover"
                                autoPlay
                                muted
                                loop
                                playsInline
                                poster={heroBgPoster}
                            >
                                <source src={heroBgMobile} type="video/mp4" />
                            </video>
                            <video
                                className="hidden sm:block h-full w-full object-cover"
                                autoPlay
                                muted
                                loop
                                playsInline
                                poster={heroBgPoster}
                            >
                                <source src={heroBg} type="video/mp4" />
                            </video>
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent pointer-events-none" />
                            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-slate-300">
                                <span className="flex items-center gap-1.5 font-medium">
                                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                                    Live Outbound Operations
                                </span>
                                <span className="bg-slate-900/80 px-2.5 py-1 rounded-full border border-slate-700">Senior Team</span>
                            </div>
                        </div>

                        {/* Right bullet points */}
                        <div className="lg:col-span-5 space-y-6">
                            <div>
                                <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                                    Built by Senior Operators
                                </span>
                                <h3 className="mt-2 text-2xl md:text-3xl font-semibold tracking-tight text-white leading-tight">
                                    High-intent appointments engineered for revenue.
                                </h3>
                                <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                                    No junior handoffs or noisy scrapers. Every outbound sequence is tailored to your target accounts by experienced operators.
                                </p>
                            </div>

                            <div className="space-y-3.5">
                                {[
                                    'B2B software, fintech and enterprise ICP specialists',
                                    'Phone-verified and intent-qualified prospect vetting',
                                    'Full CRM synchronization with complete data ownership',
                                    'Clean handover after 6-month engine build',
                                ].map((feat, idx) => (
                                    <div key={idx} className="flex items-start gap-3 text-sm text-slate-200">
                                        <CheckCircle2 size={18} className="text-emerald-400 shrink-0 mt-0.5" />
                                        <span>{feat}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="pt-2">
                                <Link to="/about" className="btn-primary text-sm font-medium rounded-xl">
                                    Read our methodology <ArrowRight size={14} />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
