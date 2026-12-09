import { useEffect, useState } from "react";
import type { FeaturedGameData, GameCardData } from "../../types/game";

import FeaturedGameCard from "./FeaturedGameCard";

import { featuredGames } from "../../data/featuredGames";

function FeaturedGames() {
    const [featuredGamesData, setFeaturedGamesData] = useState<FeaturedGameData[]>([]);

    useEffect(() => {
        async function fetchFeaturedGamesData() {
            try {
                const ids = featuredGames.map((game) => game.universeId).join(",");

                const [mainResponse, thumbnailResponse] = await Promise.all([
                    fetch(`/roblox-games/v1/games?universeIds=${ids}`),
                    fetch(`/roblox-thumbnails/v1/games/multiget/thumbnails?universeIds=${ids}&count=1&size=768x432&format=Png`)
                ]);

                if (!mainResponse.ok) throw new Error(`Game API error: ${mainResponse.status}`);

                if (!thumbnailResponse.ok) throw new Error(`Icon API error: ${thumbnailResponse.status}`);

                const [mainData, thumbnailData] = await Promise.all([
                    mainResponse.json(),
                    thumbnailResponse.json()
                ]);

                const Data: FeaturedGameData[] = mainData.data.map((game: any) => {
                    const featuredGame = featuredGames.find(
                        (featuredGame) => featuredGame.universeId === game.id
                    );

                    return {
                        rootPlaceId: String(game.rootPlaceId),
                        name: game.name,
                        thumbnail: thumbnailData.data.find((thumbnail: any) => thumbnail.universeId === game.id)?.thumbnails[0]?.imageUrl ?? "",
                        description: featuredGame?.description ?? "",
                        playing: game.playing,
                        visits: game.visits
                    }
                });

                setFeaturedGamesData(Data);
            } catch (error) {
                console.error(error)
            }
        }
        fetchFeaturedGamesData();
    }, [])

    useEffect(() => {
        console.log(featuredGamesData)
    }, [featuredGamesData])

    return (
        <section id="featured-games">
            <div className="flex flex-col gap-1 mb-6">
                <h2 className="text-4xl font-medium">Featured Games</h2>
                <p className="text-lg text-stone-400">Some of our most popular games</p>
            </div>
            <div className="w-full flex overflow-x-hidden">
                <ul className="flex items-center justify-center gap-2 spin-featured-games pr-2">
                    {featuredGamesData.map((featuredGame) => (
                        <FeaturedGameCard key={featuredGame.rootPlaceId} featuredGameCard={featuredGame} />
                    ))}
                </ul>
                <ul className="flex items-center justify-center gap-2 spin-featured-games pr-2">
                    {featuredGamesData.map((featuredGame) => (
                        <FeaturedGameCard key={featuredGame.rootPlaceId} featuredGameCard={featuredGame} />
                    ))}
                </ul>
            </div>
        </section>

    );
}

export default FeaturedGames;