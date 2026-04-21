import { useContext } from "react";
import PageShell from "../components/layout/PageShell";
import FilterBar from "../components/projects/FilterBar";
import ProjectList from "../components/projects/ProjectList";
import { useProjects } from "../hooks/useProjects";

export default function ProjectsPage() {
    const { projects, agencies, filters, setFilters } = useProjects();

    return (
        <PageShell>
            <div className="mb-6 border-b border-ink pb-4">
                <h1 className="text-3xl md:text-4xl font-mono font-bold tracking-tight">PROJECT DIRECTORY</h1>
                <p className="font-serif mt-2 opacity-80 max-w-2xl text-lg">Browse and filter through all government construction projects tracked by CivicWatch.</p>
            </div>

            <FilterBar filters={filters} setFilters={setFilters} agencies={agencies} />
            <ProjectList projects={projects} />
        </PageShell>
    );
}
