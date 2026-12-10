import { useEffect } from "react";

import Header from "../components/header/Header";
import Hero from "../components/home/Hero";
import Divider from "../components/Divider";
import FeaturedGames from "../components/home/FeaturedGames";
import AboutUs from "../components/home/AboutUs";
import JoinOurCommunity from "../components/home/JoinOurCommunity";
import Footer from "../components/footer/Footer";

function Home() {
    useEffect(() => {
        document.title = "Home - Islandbound Studios"
    }, [])

    return (
        <div className="min-h-dvh bg-neutral-950 text-white">
            <Header />
            <main>
                <Hero />
                <div className="bg-neutral-950 px-4 pt-4 pb-8 md:px-8 md:pb-12 md:pt-8 lg:px-14 2xl:px-40 flex flex-col gap-8 md:gap-12">
                    <Divider />
                    <FeaturedGames />
                </div>
                <div className="bg-neutral-950 px-4 pb-8 md:px-8 md:pb-12 lg:px-14 2xl:px-40 flex flex-col gap-8 md:gap-12">
                    <Divider />
                    <AboutUs />
                </div>
                <div className="bg-neutral-950 px-4 pb-8 md:px-8 md:pb-16 lg:px-14 2xl:px-40 flex flex-col gap-8 md:gap-12">
                    <Divider />
                    <JoinOurCommunity />
                </div>
            </main>
            <Footer />
        </div>
    );
}

export default Home;