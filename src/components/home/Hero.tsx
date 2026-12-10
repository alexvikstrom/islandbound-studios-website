import { Link } from "react-router";

import { ArrowRight, ArrowDown } from "lucide-react";

function Hero() {
    return (
        <section id="hero" className="relative w-full h-175 overflow-hidden">
            <img src="/Porsche-911-GT3-RS.jpg" alt="Hero background" className="absolute inset-0 w-full h-full object-cover" />
            <video src="/IMG_0710.mov" autoPlay muted loop playsInline preload="auto" className="absolute inset-0 w-full h-full object-cover"></video>
            <div className="absolute inset-0 bg-linear-to-t from-neutral-950 via bg-neutral-950/20 to-neutral-950/10" />
            <div className="absolute inset-0 flex flex-col justify-evenly px-7 pb-12 md:px-12 md:pb-16 2xl:px-40">
                <div></div>
                <div className="max-w-3xl">
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight">
                        <span>Creating worlds.</span>
                        <br />
                        <span>Building experiences.</span>
                    </h1>
                    <p className="text-stone-400 sm:text-lg mt-4 max-w-xl leading-relaxed">We are Islandbound Studios, an independent Roblox game studio creating unique experiences for players around the world.</p>
                    <div className="flex items-center gap-3 mt-7">
                        <Link to="/games">
                            <div className="group flex flex-row items-center gap-1 px-5.5 py-3 rounded-lg bg-white hover:bg-neutral-400 text-neutral-950 hover:text-neutral-800 duration-200 transition-all hover:-translate-y-0.5">
                                <p className="font-medium">View our games</p>
                                <ArrowRight size={18} className="transition-transform duration-200 group-hover:translate-x-0.5" />
                            </div>
                        </Link>
                        <a href="#about-us">
                            <div className="group flex flex-row items-center gap-1 px-5.5 py-3 rounded-lg bg-[#262626] hover:bg-[#1a1a1a] hover:text-stone-300 duration-200 transition-all hover:-translate-y-0.5">
                                <p className="font-medium">About us</p>
                                <ArrowDown size={18} className="transition-transform duration-200 group-hover:translate-y-0.5" />
                            </div>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Hero;