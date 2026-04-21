import { useState, useMemo, useContext } from "react";
import { ProjectContext } from "../context/ProjectContext";

export function useProjects(initialFilters = {}) {
    const { projects, agencies, updateProjectStatus } = useContext(ProjectContext);
    const [filters, setFilters] = useState({
        agencyId: initialFilters.agencyId || "",
        status: initialFilters.status || "all",
        search: initialFilters.search || "",
        startDate: initialFilters.startDate || "",
        endDate: initialFilters.endDate || "",
    });

    const filteredProjects = useMemo(() => {
        return projects.filter(p => {
            if (filters.agencyId && p.agencyId !== filters.agencyId) return false;
            if (filters.status !== "all" && p.status !== filters.status) return false;
            if (filters.search) {
                const q = filters.search.toLowerCase();
                if (!p.title.toLowerCase().includes(q) && !p.id.toLowerCase().includes(q) && !p.region.toLowerCase().includes(q)) return false;
            }
            if (filters.startDate && p.startDate < filters.startDate) return false;
            if (filters.endDate && p.endDate > filters.endDate) return false;
            return true;
        });
    }, [projects, filters]);

    return { projects: filteredProjects, allProjects: projects, agencies, filters, setFilters, updateProjectStatus };
}
