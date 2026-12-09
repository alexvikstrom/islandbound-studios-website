import { ExternalLink } from "lucide-react";

import type { FeaturedGameData } from "../../types/game";

import formatNumber from "../../utils/formatNumber";

type FeaturedGameCardProps = {
    featuredGameCard: FeaturedGameData;
}

function FeaturedGameCard({ featuredGameCard }: FeaturedGameCardProps) {
    return (
        <li className="group flex-none w-lg max-w-[80vw] h-full">
            <div className="bg-neutral-950 transition-colors duration-250 hover:bg-white/10 rounded-2xl h-full">
                <a href={`https://www.roblox.com/games/${featuredGameCard.rootPlaceId}/`} target="_blank" rel="noopener noreferrer">
                    <div className="h-full flex flex-col gap-1.5 px-3.5 py-3.5">
                        <img src={featuredGameCard.thumbnail} alt="" className="aspect-video rounded-2xl" loading="lazy" />
                        <div className="flex flex-col gap-3 h-full">
                            <h3 className="text-xl font-medium">{featuredGameCard.name}</h3>
                            <p>{featuredGameCard.description}</p>
                            <div className="w-full flex flex-row justify-between gap-3 mt-auto">
                                <div className="flex flex-row gap-2.5">
                                    <div className="flex flex-row items-center gap-0.5">
                                        <img src="/Visits.png" alt="" className="max-h-4 aspect-square" />
                                        <h4 className="text-md">{formatNumber(featuredGameCard.visits)}</h4>
                                    </div>
                                    <div className="flex flex-row items-center gap-0.5">
                                        <img src="/ActivePlayers.png" alt="" className="max-h-4 aspect-square" />
                                        <h4 className="text-md">{formatNumber(featuredGameCard.playing)}</h4>
                                    </div>
                                </div>
                                <div className="flex flex-row items-center justify-center gap-0.5 group-hover:text-stone-300 transition-colors duration-250">
                                    <p>View on Roblox</p>
                                    <ExternalLink size={18} className="icon-rotate" />
                                </div>
                            </div>
                        </div>
                    </div>
                </a>
            </div>
        </li>
    );
}

export default FeaturedGameCard;