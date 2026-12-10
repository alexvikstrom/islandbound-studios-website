import { ExternalLink } from "lucide-react";

function JoinOurCommunity() {
    return (
        <section id="join-our-community" className="flex flex-col gap-7">
            <div className="flex flex-col gap-1">
                <h2 className="text-4xl font-medium">Join Our Community</h2>
                <p className="text-lg text-stone-400">Connect with us and stay up to date</p>
            </div>

            <div className="lg:col-span-2 grid grid-cols-1 lg:grid-cols-2 gap-4">
                <a href="https://discord.com" target="_blank" rel="noopener noreferrer" className="group rounded-2xl bg-neutral-900/60 border border-neutral-800/70 p-6 flex flex-col gap-4 h-full transition-all duration-200 hover:-translate-y-1 hover:bg-white/10">
                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                        <img src="/Discord.png" alt="" className="aspect-square h-6" />
                    </div>
                    <div className="flex flex-col gap-1.5">
                        <h4 className="text-lg font-medium">Discord</h4>
                        <p className="text-sm text-stone-400 min-h-10 leading-relaxed">Chat with other players, share feedback and keep up with announcements.</p>
                    </div>
                    <div className="w-fit flex flex-row items-center gap-0.5 group-hover:text-stone-300 transition-colors duration-250">
                        <h5 className="font-medium">Join our Discord</h5>
                        <ExternalLink size={18} className="icon-rotate" />
                    </div>
                </a>

                <a href="https://www.roblox.com/communities/342645284" target="_blank" rel="noopener noreferrer" className="group rounded-2xl bg-neutral-900/60 border border-neutral-800/70 p-6 flex flex-col gap-4 h-full transition-all duration-200 hover:-translate-y-1 hover:bg-white/10">
                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                        <img src="/Islandbound-Studios.png" alt="" className="aspect-square h-6" />
                    </div>
                    <div className="flex flex-col gap-1.5">
                        <h4 className="text-lg font-medium">Roblox Group</h4>
                        <p className="text-sm text-stone-400 min-h-10 leading-relaxed">Follow our games, discover new releases and become part of our Roblox community.</p>
                    </div>
                    <div className="w-fit flex flex-row items-center gap-0.5 group-hover:text-stone-300 transition-colors duration-250">
                        <h5 className="font-medium">Join our Roblox group</h5>
                        <ExternalLink size={18} className="icon-rotate" />
                    </div>
                </a>
            </div>
        </section>
    );
}

export default JoinOurCommunity;