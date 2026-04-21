import { Link } from "react-router-dom";
import AlertBadge from "../alerts/AlertBadge";

export default function ProjectDetail({ project, onClose }) {
    if (!project) return null;

    return (
        <div className="absolute top-0 right-0 h-full w-full max-w-sm bg-paper border-l border-ink z-[1000] flex flex-col transition-transform overflow-y-auto">
            <div className="border-b border-ink p-4 flex justify-between items-center sticky top-0 bg-paper z-10">
                <h2 className="font-mono font-bold text-lg">{project.id}</h2>
                <button
                    onClick={onClose}
                    className="font-mono text-xl hover:text-grey-400 focus:outline-none focus:ring-2 focus:ring-ink"
                    aria-label="Close panel"
                >
                    &times;
                </button>
            </div>

            <div className="p-4 flex-1">
                <div className="mb-4 flex items-center gap-2">
                    <AlertBadge level={project.alertLevel} />
                    <span className="font-mono text-xs border border-ink px-1 uppercase">{project.status}</span>
                </div>

                <h3 className="text-xl font-bold font-serif mb-2">{project.title}</h3>
                <p className="text-sm font-serif mb-6 leading-relaxed">{project.description}</p>

                <div className="space-y-4 font-mono text-xs mb-6 border border-ink p-3">
                    <div className="flex justify-between border-b border-ink pb-1">
                        <span className="opacity-60">AGENCY</span>
                        <span>{project.agencyId.toUpperCase()}</span>
                    </div>
                    <div className="flex justify-between border-b border-ink pb-1">
                        <span className="opacity-60">LOCATION</span>
                        <span>{project.region} ({project.ward})</span>
                    </div>
                    <div className="flex justify-between pb-1">
                        <span className="opacity-60">TIMELINE</span>
                        <span>{project.startDate} &mdash; {project.endDate}</span>
                    </div>
                </div>

                <Link
                    to={`/projects/${project.id}`}
                    className="block w-full text-center border border-ink bg-ink text-paper py-2 font-mono hover:bg-paper hover:text-ink transition-colors focus:outline-none focus:ring-2 focus:ring-ink focus:ring-offset-2"
                >
                    View Full Details &rarr;
                </Link>
            </div>
        </div>
    );
}
