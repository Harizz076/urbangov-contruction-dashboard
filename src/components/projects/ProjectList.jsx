import ProjectCard from "./ProjectCard";

export default function ProjectList({ projects }) {
    if (projects.length === 0) {
        return (
            <div className="border border-ink border-dashed p-8 text-center font-mono text-grey-500">
                No projects match your filter criteria.
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map(project => (
                <ProjectCard key={project.id} project={project} />
            ))}
        </div>
    );
}
