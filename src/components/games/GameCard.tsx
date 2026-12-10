import { Play, Users } from "lucide-react";

import type { GameCardData } from "../../types/game";

import formatNumber from "../../utils/formatNumber";

type GameCardProps = {
    gameCard: GameCardData;
}

function GameCard({ gameCard }: GameCardProps) {
    return (
        <li className="group">
            <div className="bg-neutral-950 transition-all duration-200 hover:-translate-y-1 hover:bg-white/10 rounded-2xl h-full">
                <a href={`https://www.roblox.com/games/${gameCard.rootPlaceId}/`} target="_blank" rel="noopener noreferrer">
                    <div className="h-full flex flex-col gap-1.5 px-3.5 py-3.5">
                        <img src={gameCard.icon} alt="" className="aspect-square rounded-2xl" loading="lazy" />
                        <div className="flex flex-col gap-3 h-full">
                            <h3 className="text-xl font-medium min-h-14">{gameCard.name}</h3>
                            <div className="flex flex-row gap-2.5">
                                <div className="flex flex-row items-center gap-0.5 text-stone-300">
                                    <Play size={16} className="text-stone-400" />
                                    <h4 className="text-md font-medium">{formatNumber(gameCard.visits)}</h4>
                                </div>
                                <div className="flex flex-row items-center gap-0.5 text-stone-300">
                                    <Users size={16} className="text-stone-400" />
                                    <h4 className="text-md font-medium">{formatNumber(gameCard.playing)}</h4>
                                </div>
                            </div>
                        </div>
                    </div>
                </a>
            </div>
        </li>
    );
}

export default GameCard;