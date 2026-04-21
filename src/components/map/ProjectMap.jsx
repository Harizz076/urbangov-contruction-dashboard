import { MapContainer, TileLayer } from "react-leaflet";
import ProjectMarker from "./ProjectMarker";

export default function ProjectMap({ projects, onSelectProject }) {
    const defaultCenter = [17.43, 78.41]; // Centered near Jubilee hills for mockup

    return (
        <div className="w-full h-full min-h-[400px] border border-ink relative z-0">
            <MapContainer center={defaultCenter} zoom={13} scrollWheelZoom={false} className="w-full h-full absolute inset-0 z-0">
                <TileLayer
                    attribution='&copy; <a href="https://carto.com/">CartoDB</a>'
                    url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
                />
                {projects.map((project) => (
                    <ProjectMarker
                        key={project.id}
                        project={project}
                        onClick={() => onSelectProject && onSelectProject(project)}
                    />
                ))}
            </MapContainer>
        </div>
    );
}
