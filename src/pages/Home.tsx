import { useEffect } from "react";
import { Link } from "react-router";

import Header from "../components/header/Header";
import FeaturedGames from "../components/home/FeaturedGames";
import Divider from "../components/Divider";
import Footer from "../components/footer/Footer"

function Home() {
    useEffect(() => {
        document.title = "Home - Islandbound Studios"
    }, [])

    return (
        <div className="min-h-dvh bg-neutral-950 text-white">
            <Header />
            <main>
                <section id="hero-video" className="relative w-full h-175 overflow-hidden">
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
                                    <div className="flex items-center gap-2 px-6 py-3 rounded-lg bg-neutral-100 hover:bg-neutral-400 transition-colors duration-250">
                                        <p className="text-black font-medium">Explore our games</p>
                                    </div>
                                </Link>
                                <Link to="/#about-us">
                                    <div className="flex items-center gap-2 px-6 py-3 rounded-lg border border-white/40 bg-white/10 hover:bg-white/20 transition-colors duration-250">
                                        <p className="font-medium">About us</p>
                                    </div>
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>
                <div className="bg-neutral-950 px-4 pt-4 pb-8 md:px-8 md:pb-12 md:pt-8 2xl:px-40 flex flex-col gap-8 md:gap-12">
                    <Divider />
                    <FeaturedGames />
                </div>
                <div>
                    <div className="px-4 py-8 md:px-8 md:py-12 2xl:px-40">
                        <Divider />
                    </div>
                    <div className="px-4 pb-8 md:px-8 md:pb-12 2xl:px-40">

                        {/* About us */}
                        <section id="about-us" className="px-3.5 pt-12 pb-8">
                            <div className="flex flex-col gap-1 mb-7">
                                <h2 className="text-4xl font-medium">About Us</h2>
                                <p className="text-lg text-stone-400">A little bit about who we are.</p>
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                                <div className="lg:col-span-3 rounded-2xl bg-neutral-900/60 border border-neutral-800/70 p-6 sm:p-8 flex flex-col justify-between gap-8">
                                    <div>
                                        <h3 className="text-2xl sm:text-3xl font-medium">More than just games</h3>
                                        <p className="text-neutral-400 mt-4 leading-relaxed max-w-2xl">IslandBound Studios is an independent game development studio based in Finland.</p>
                                        <p className="text-neutral-400 mt-4 leading-relaxed max-w-2xl">We are focused on creating memorable Roblox experiences. We believe great games are built around creativity, attention to detail and a passion for making something players genuinely enjoy.</p>
                                        <p className="text-neutral-400 mt-4 leading-relaxed max-w-2xl">From the first idea to the final details, we strive to create worlds that bring people together and keep them coming back for more.</p>
                                    </div>

                                    <Link to="/games" className="inline-flex items-center gap-2 text-sm font-medium hover:text-neutral-300 transition-colors">Discover our games
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                                            <path d="M5 12h14m-6-6 6 6-6 6" />
                                        </svg>
                                    </Link>
                                </div>

                                {/* Studio values */}
                                <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">

                                    <div className="rounded-2xl bg-neutral-900/60 border border-neutral-800/70 p-6">
                                        <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mb-4">
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="w-5 h-5">
                                                <path d="M12 3 14.5 9.5 21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3Z" />
                                            </svg>
                                        </div>
                                        <h4 className="text-lg font-medium">
                                            Creativity
                                        </h4>
                                        <p className="text-sm text-neutral-400 mt-1 leading-relaxed">
                                            Bringing original ideas to life through unique experiences.
                                        </p>
                                    </div>

                                    <div className="rounded-2xl bg-neutral-900/60 border border-neutral-800/70 p-6">
                                        <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mb-4">
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="w-5 h-5">
                                                <path d="M12 3 19 6v5c0 4.5-3 7.5-7 10-4-2.5-7-5.5-7-10V6l7-3Z" />
                                                <path d="m9 12 2 2 4-4" />
                                            </svg>
                                        </div>
                                        <h4 className="text-lg font-medium">
                                            Quality
                                        </h4>
                                        <p className="text-sm text-neutral-400 mt-1 leading-relaxed">
                                            Paying attention to the little details that make a difference.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </section>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}

export default Home;