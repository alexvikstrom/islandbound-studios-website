import formatNumber from "../../utils/formatNumber";

import { Play, Users } from "lucide-react"

type AcrossOurGamesProps = {
    totalVisits: number;
    totalPlaying: number;
}

function AcrossOurGames({ totalVisits, totalPlaying }: AcrossOurGamesProps) {
    return (
        <div className="px-3.5 pt-10 pb-4 flex flex-col gap-7">
            <div className="flex flex-col gap-2">
                <h2 className="text-3xl font-medium">Across Our Games</h2>
                <h4 className="text-xl text-stone-400">Together, our games have reached millions of players</h4>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-neutral-900/60 border border-neutral-800/70 p-6 transition-all duration-200 hover:-translate-y-1 hover:bg-white/10">
                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mb-4">
                        <Play size={20} />
                    </div>
                    <div className="flex flex-col gap-1">
                        <h3 className="text-2xl sm:text-3xl font-semibold">
                            {formatNumber(totalVisits)}
                        </h3>
                        <p className="text-sm text-stone-400">Total Plays</p>
                    </div>
                </div>

                <div className="rounded-2xl bg-neutral-900/60 border border-neutral-800/70 p-6 transition-all duration-200 hover:-translate-y-1 hover:bg-white/10">
                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mb-4">
                        <Users size={20} />
                    </div>
                    <div className="flex flex-col gap-1">
                        <h3 className="text-2xl sm:text-3xl font-semibold">
                            {formatNumber(totalPlaying)}
                        </h3>
                        <p className="text-sm text-stone-400">Active Players</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AcrossOurGames;