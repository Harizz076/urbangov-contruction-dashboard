import { Link } from "react-router-dom";

export default function TopBar() {
    return (
        <header className="border-b border-ink bg-paper py-4">
            <div className="max-w-7xl mx-auto px-4 md:px-6 flex justify-between items-center">
                <Link to="/" className="text-xl font-mono font-bold tracking-tight hover:underline focus:outline-none focus:ring-2 focus:ring-ink focus:ring-offset-2">
                    CIVIC<span className="font-serif italic font-normal">Watch</span>
                </Link>
                <nav className="flex gap-4">
                    <Link to="/projects" className="text-sm font-mono border border-ink px-3 py-1 hover:bg-ink hover:text-paper transition-colors focus:outline-none focus:ring-2 focus:ring-ink focus:ring-offset-2">
                        Projects
                    </Link>
                    <Link to="/subscribe" className="text-sm font-mono border border-ink px-3 py-1 hover:bg-ink hover:text-paper transition-colors focus:outline-none focus:ring-2 focus:ring-ink focus:ring-offset-2">
                        Subscribe
                    </Link>
                </nav>
            </div>
        </header>
    );
}
