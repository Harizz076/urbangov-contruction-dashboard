import { useContext, useState } from "react";
import PageShell from "../components/layout/PageShell";
import ProjectMap from "../components/map/ProjectMap";
import ProjectCard from "../components/projects/ProjectCard";
import ProjectDetail from "../components/projects/ProjectDetail";
import { ProjectContext } from "../context/ProjectContext";
import { Link } from "react-router-dom";

export default function HomePage() {
    const { projects } = useContext(ProjectContext);
    const [selectedProject, setSelectedProject] = useState(null);

    const recentProjects = projects.slice(0, 3);

    return (
        <PageShell>
            <div className="h-[600px] flex flex-col md:flex-row gap-6 border border-ink bg-paper p-1 md:p-2">
                <div className="w-full md:w-[60%] h-1/2 md:h-full relative border border-ink bg-grey-50">
                    <ProjectMap projects={projects} onSelectProject={setSelectedProject} />

                    {selectedProject && (
                        <ProjectDetail
                            project={selectedProject}
                            onClose={() => setSelectedProject(null)}
                        />
                    )}

                    <div className="absolute bottom-4 left-4 z-[900] bg-paper border border-ink border-l-4 border-l-ink p-2 font-mono text-[10px] hidden md:block">
                        <strong>LEGEND  (SEVERITY)</strong>
                        <div className="flex items-center gap-2 mt-1"><span className="w-4 h-4 rounded-full border-2 border-ink bg-paper inline-block"></span> High </div>
                        <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full border-2 border-ink bg-paper inline-block"></span> Med </div>
                        <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full border-2 border-ink bg-paper inline-block"></span> Low </div>
                    </div>
                </div>

                <div className="w-full md:w-[40%] h-1/2 md:h-full flex flex-col overflow-y-auto pr-2">
                    <div className="flex justify-between items-end mb-4 border-b border-ink pb-2">
                        <h2 className="font-mono font-bold text-xl">LIVE PROJECTS</h2>
                        <span className="font-mono text-xs opacity-60">Last updated: Just now</span>
                    </div>

                    <div className="flex-1 space-y-4">
                        {recentProjects.map(p => <ProjectCard key={p.id} project={p} />)}
                    </div>

                    <Link to="/projects" className="mt-6 block text-center font-mono border-t border-ink pt-4 hover:underline">
                        View all projects &rarr;
                    </Link>
                </div>
            </div>
        </PageShell>
    );
}
