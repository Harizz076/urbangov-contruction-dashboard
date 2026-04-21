import { useContext, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ProjectContext } from "../context/ProjectContext";
import PageShell from "../components/layout/PageShell";
import AlertBadge from "../components/alerts/AlertBadge";
import SubscribeModal from "../components/notifications/SubscribeModal";
import { MapContainer, TileLayer, Marker } from "react-leaflet";
import L from "leaflet";

const defaultIcon = L.divIcon({
    html: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#ffffff" stroke="#000000" stroke-width="4"/></svg>`,
    className: 'custom-leaflet-marker',
    iconSize: [20, 20],
    iconAnchor: [10, 10],
});

export default function ProjectPage() {
    const { id } = useParams();
    const { projects } = useContext(ProjectContext);
    const [modalOpen, setModalOpen] = useState(false);

    const project = projects.find(p => p.id === id);

    if (!project) {
        return (
            <PageShell>
                <div className="text-center py-20 font-mono border border-ink bg-grey-50">
                    <h1 className="text-2xl mb-4 font-bold">Project not found</h1>
                    <Link to="/projects" className="underline hover:text-grey-400">&larr; Back to Projects</Link>
                </div>
            </PageShell>
        );
    }

    return (
        <PageShell>
            <div className="mb-6 font-mono text-sm opacity-60">
                <Link to="/" className="hover:underline">Home</Link> / <Link to="/projects" className="hover:underline">Projects</Link> / {project.id}
            </div>

            <div className="mb-8 border-b border-ink pb-6">
                <div className="flex items-center gap-3 mb-2">
                    <span className="font-mono text-xs border border-ink px-1 uppercase">{project.id}</span>
                    <AlertBadge level={project.alertLevel} />
                </div>
                <h1 className="text-4xl md:text-5xl font-mono font-bold tracking-tight uppercase leading-none">{project.title}</h1>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-2 space-y-8">
                    <section>
                        <h2 className="text-xl font-mono font-bold border-b border-ink mb-4 pb-2">Metadata</h2>
                        <div className="grid grid-cols-2 gap-4 font-mono text-sm bg-grey-50 p-4 border border-ink">
                            <div><span className="block opacity-60">AGENCY</span>{project.agencyId.toUpperCase()}</div>
                            <div><span className="block opacity-60">STATUS</span><span className="font-bold border border-ink px-1 uppercase inline-block bg-paper">{project.status}</span></div>
                            <div><span className="block opacity-60">WARD</span>{project.ward}</div>
                            <div><span className="block opacity-60">REGION</span>{project.region}</div>
                            <div><span className="block opacity-60">START</span>{project.startDate}</div>
                            <div><span className="block opacity-60">END</span>{project.endDate}</div>
                            <div className="col-span-2"><span className="block opacity-60">SOURCE</span><a href={project.sourceUrl} target="_blank" rel="noreferrer" className="underline break-all">{project.sourceUrl}</a></div>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-xl font-mono font-bold border-b border-ink mb-4 pb-2">Description</h2>
                        <p className="font-serif leading-relaxed text-lg">{project.description}</p>
                        {project.affectedRoads && project.affectedRoads.length > 0 && (
                            <div className="mt-6 border-l-4 border-ink pl-4">
                                <span className="font-mono text-xs opacity-60 block mb-1">AFFECTED ROADS</span>
                                <ul className="list-disc list-inside font-serif space-y-1">
                                    {project.affectedRoads.map(r => <li key={r}>{r}</li>)}
                                </ul>
                            </div>
                        )}
                    </section>

                    <section>
                        <h2 className="text-xl font-mono font-bold border-b border-ink mb-4 pb-2">Timeline Updates</h2>
                        {project.updates && project.updates.length > 0 ? (
                            <div className="border border-ink p-4 space-y-4">
                                {project.updates.map((update, i) => (
                                    <div key={i} className="flex gap-4">
                                        <div className="font-mono border-r border-ink pr-4 opacity-60 w-32 flex-shrink-0">{update.date}</div>
                                        <div className="font-serif">{update.note}</div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="font-mono text-sm opacity-60 italic bg-grey-50 p-4 border border-dashed border-ink text-center">No updates reported yet.</p>
                        )}
                    </section>
                </div>

                <div>
                    <div className="border border-ink bg-paper p-1 h-64 mb-6 relative z-0">
                        <MapContainer center={[project.lat, project.lng]} zoom={15} scrollWheelZoom={false} className="w-full h-full absolute inset-0 z-0">
                            <TileLayer url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png" />
                            <Marker position={[project.lat, project.lng]} icon={defaultIcon} />
                        </MapContainer>
                    </div>

                    <div className="border border-ink p-6 text-center bg-grey-50">
                        <h3 className="font-mono font-bold text-lg mb-2">Affected by this?</h3>
                        <p className="font-serif text-sm mb-4">Get direct alerts on your phone whenever there is a major update.</p>
                        <button
                            onClick={() => setModalOpen(true)}
                            className="w-full bg-ink text-paper font-mono font-bold py-3 hover:bg-paper hover:text-ink border border-ink transition-colors focus:outline-none focus:ring-2 focus:ring-ink focus:ring-offset-2"
                        >
                            SUBSCRIBE FOR UPDATES
                        </button>
                    </div>
                </div>
            </div>

            <SubscribeModal
                isOpen={modalOpen}
                onClose={() => setModalOpen(false)}
                defaultArea={project.region}
            />
        </PageShell>
    );
}
