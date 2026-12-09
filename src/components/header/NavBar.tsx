import { Link, useLocation } from "react-router";

function NavBar() {
    const location = useLocation();

    return (
        <nav>
            <div>
                <ul className="flex flex-row gap-2">
                    <li>
                        <Link to="/" className="group relative flex items-center px-3 py-2">
                            <h3 className={`text-xl font-medium transition-colors duration-250 ${location.pathname === "/" ? "text-white" : "text-stone-400 group-hover:text-stone-100"} `}>Home</h3>
                            <span className={`absolute bottom-0 left-1/2 h-0.5 w-full -translate-x-1/2 rounded-full transition-transform duration-250 ${location.pathname === "/" ? "scale-x-100 bg-white" : "scale-x-0 group-hover:scale-x-100 bg-neutral-300"}`}></span>
                        </Link>
                    </li>
                    <li>
                        <Link to="/games" className="group relative flex items-center px-3 py-2">
                            <h3 className={`text-xl font-medium transition-colors duration-250 ${location.pathname === "/games" ? "text-white" : "text-stone-400 group-hover:text-stone-100"} `}>Games</h3>
                            <span className={`absolute bottom-0 left-1/2 h-0.5 w-full -translate-x-1/2 rounded-full transition-transform duration-250 ${location.pathname === "/games" ? "scale-x-100 bg-white" : "scale-x-0 group-hover:scale-x-100 bg-neutral-300"}`}></span>
                        </Link>
                    </li>
                </ul>
            </div>
        </nav>
    );
}

export default NavBar;