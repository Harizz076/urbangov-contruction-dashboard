import { createContext, useState } from "react";
import { PROJECTS, AGENCIES } from "../data/mockData";

export const ProjectContext = createContext(null);

export function ProjectProvider({ children }) {
    const [projects, setProjects] = useState(PROJECTS.map(p => ({ ...p })));

    const updateProjectStatus = (id, newStatus) => {
        setProjects(prev => prev.map(p => p.id === id ? { ...p, status: newStatus } : p));
    };

    return (
        <ProjectContext.Provider value={{ projects, agencies: AGENCIES, updateProjectStatus }}>
            {children}
        </ProjectContext.Provider>
    );
}
