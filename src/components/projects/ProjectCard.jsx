import { Link } from "react-router-dom";

export default function ProjectCard({ project }) {
    return (
        <Link to={`/projects/${project.id}`} className="block border border-ink bg-paper hover:bg-ink hover:text-paper transition-colors group p-4 focus:outline-none focus:ring-2 focus:ring-ink focus:ring-offset-2">
            <div className="flex justify-between items-start mb-2">
                <span className="font-mono text-xs border border-ink px-1 group-hover:border-paper">{project.id}</span>
                <span className="font-mono text-xs font-bold border border-ink px-1 uppercase group-hover:border-paper">{project.status}</span>
            </div>
            <h3 className="font-mono font-bold text-lg mb-1">{project.title}</h3>
            <p className="font-serif text-sm opacity-80 mb-3">{project.region} &middot; {project.ward}</p>

            <div className="mt-4 font-mono text-xs grid grid-cols-2 gap-2 opacity-80 group-hover:opacity-100">
                <div>
                    <span className="block opacity-60">AGENCY</span>
                    {project.agencyId.toUpperCase()}
                </div>
                <div>
                    <span className="block opacity-60">TIMELINE</span>
                    {project.startDate} &rarr;
                </div>
            </div>
        </Link>
    );
}
