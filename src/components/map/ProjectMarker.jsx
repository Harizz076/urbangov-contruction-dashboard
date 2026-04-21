import { Marker, Tooltip } from "react-leaflet";
import L from "leaflet";
import AlertBadge from "../alerts/AlertBadge";

const createIcon = (severity) => {
    const size = severity === 'high' ? 24 : severity === 'medium' ? 18 : 14;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="10" fill="#ffffff" stroke="#000000" stroke-width="3"/>
  </svg>`;

    return L.divIcon({
        html: svg,
        className: 'custom-leaflet-marker',
        iconSize: [size, size],
        iconAnchor: [size / 2, size / 2],
    });
};

export default function ProjectMarker({ project, onClick }) {
    return (
        <Marker
            position={[project.lat, project.lng]}
            icon={createIcon(project.alertLevel)}
            eventHandlers={{ click: onClick }}
        >
            <Tooltip className="font-mono text-xs border border-ink bg-paper text-ink p-2 rounded-none shadow-none">
                <strong>{project.id}</strong><br />
                {project.title}
                {project.alertLevel && <div className="mt-1"><AlertBadge level={project.alertLevel} /></div>}
            </Tooltip>
        </Marker>
    );
}
