import { Play, Users, ExternalLink } from "lucide-react";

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
                            <p className="text-stone-400">{featuredGameCard.description}</p>
                            <div className="w-full flex flex-row justify-between gap-3 mt-auto">
                                <div className="flex flex-row gap-2.5">
                                    <div className="flex flex-row items-center gap-0.5 text-stone-300">
                                        <Play size={18} className="text-stone-400" />
                                        <h4 className="text-md font-medium">{formatNumber(featuredGameCard.visits)}</h4>
                                    </div>
                                    <div className="flex flex-row items-center gap-0.5 text-stone-300">
                                        <Users size={18} className="text-stone-400" />
                                        <h4 className="text-md font-medium">{formatNumber(featuredGameCard.playing)}</h4>
                                    </div>
                                </div>
                                <div className="flex flex-row items-center justify-center gap-0.5 text-stone-200 group-hover:text-white transition-colors duration-250">
                                    <h5 className="font-medium">View on Roblox</h5>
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