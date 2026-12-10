import { Link } from "react-router";

import { ArrowRight, Sparkle, ShieldCheck } from "lucide-react";

function AboutUs() {
    return (
        <section id="about-us" className="flex flex-col gap-7">
            <div className="flex flex-col gap-1">
                <h2 className="text-4xl font-medium">About Us</h2>
                <p className="text-lg text-stone-400">A little bit about who we are</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                <Link to="/games" className="group/discover lg:col-span-3 rounded-2xl bg-neutral-900/60 border border-neutral-800/70 p-6 sm:p-8 flex flex-col gap-8 transition-all duration-200 hover:-translate-y-1 hover:bg-white/10">
                    <div className="flex flex-col gap-4">
                        <h3 className="text-2xl sm:text-3xl font-medium">More than just games</h3>
                        <p className="text-stone-400 max-w-2xl leading-relaxed">IslandBound Studios is an independent game development studio based in Finland.</p>
                        <p className="text-stone-400 max-w-2xl leading-relaxed">We are focused on creating memorable Roblox experiences. We believe great games are built around creativity, attention to detail and a passion for making something players genuinely enjoy.</p>
                        <p className="text-stone-400 max-w-2xl leading-relaxed">From the first idea to the final details, we strive to create worlds that bring people together and keep them coming back for more.</p>
                    </div>

                    <div className="w-fit flex flex-row items-center gap-1 text-sm font-medium group-hover/discover:text-stone-300 transition-colors">
                        <p>Discover our games</p>
                        <ArrowRight size={18} className="transition-transform duration-200 group-hover/discover:translate-x-0.5" />
                    </div>
                </Link>

                <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                    <div className="rounded-2xl bg-neutral-900/60 border border-neutral-800/70 p-6 transition-all duration-200 hover:-translate-y-1 hover:bg-white/10">
                        <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mb-4">
                            <Sparkle size={20} />
                        </div>
                        <div className="flex flex-col gap-1.5">
                            <h4 className="text-lg font-medium">Creativity</h4>
                            <p className="text-sm text-stone-400">Bringing original ideas to life through unique experiences.</p>
                        </div>
                    </div>

                    <div className="rounded-2xl bg-neutral-900/60 border border-neutral-800/70 p-6 transition-all duration-200 hover:-translate-y-1 hover:bg-white/10">
                        <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mb-4">
                            <ShieldCheck size={20} />
                        </div>
                        <div className="flex flex-col gap-1.5">
                            <h4 className="text-lg font-medium">Quality</h4>
                            <p className="text-sm text-stone-400">Paying attention to the little details that make a difference.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default AboutUs;